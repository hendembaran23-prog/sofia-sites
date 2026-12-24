(()=>{var Xi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},qi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Xd=0,eh=1,qd=2;var go=1,Yd=2,ir=3,ti=0,Qt=1,vt=2,ps=0,sr=1,th=2,nh=3,ih=4,Jd=5;var ms=100,Kd=101,Zd=102,$d=103,jd=104,Qd=200,ef=201,tf=202,nf=203,sh=204,rh=205,sf=206,rf=207,of=208,af=209,lf=210,cf=211,hf=212,uf=213,df=214,ba=0,Ta=1,wa=2,ks=3,Aa=4,Ea=5,Ra=6,Ca=7,oh=0,ff=1,pf=2,Dn=0,ah=1,lh=2,ch=3,_o=4,hh=5,uh=6,dh=7,Bc="attached",mf="detached",fh=300,Ci=301,Yi=302,xo=303,yo=304,Zn=1e3,Cn=1001,zs=1002,Tt=1003,rr=1004;var vo=1005;var Wt=1006,Qa=1007;var ni=1008;var yn=1009,ph=1010,mh=1011,or=1012,el=1013,Hn=1014,cn=1015,Wn=1016,tl=1017,nl=1018,gs=1020,gh=35902,_h=35899,xh=1021,yh=1022,Nn=1023,$n=1026,ii=1027,il=1028,sl=1029,Ji=1030,rl=1031;var ol=1033,Mo=33776,So=33777,bo=33778,To=33779,al=35840,ll=35841,cl=35842,hl=35843,ul=36196,dl=37492,fl=37496,pl=37488,ml=37489,wo=37490,gl=37491,_l=37808,xl=37809,yl=37810,vl=37811,Ml=37812,Sl=37813,bl=37814,Tl=37815,wl=37816,Al=37817,El=37818,Rl=37819,Cl=37820,Pl=37821,Il=36492,Ll=36494,Dl=36495,Nl=36283,Ul=36284,Ao=36285,Fl=36286;var ls=2300,cs=2301,Ma=2302,kc=2303,zc=2400,Gc=2401,Vc=2402,gf=2500;var vh=0,Eo=1,ar=2,_f=3200;var Ol=0,xf=1,Pi="",Et="srgb",jt="srgb-linear",Or="linear",gt="srgb";var Sa=7680;var yf=519,vf=512,Mf=513,Sf=514,Mh=515,bf=516,Tf=517,Sh=518,bh=519,Th=35044;var wh="300 es",Pn=2e3,Gs=2001;function kp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var zp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(zp.Float16Array=Float16Array);function Gp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Vs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wf(){let i=Vs("canvas");return i.style.display="block",i}var Zu={},Hs=null;function Br(...i){let e="THREE."+i.shift();Hs?Hs("log",e,...i):console.log(e,...i)}function Af(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Fe(...i){i=Af(i);let e="THREE."+i.shift();if(Hs)Hs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function We(...i){i=Af(i);let e="THREE."+i.shift();if(Hs)Hs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function In(...i){let e=i.join(" ");e in Zu||(Zu[e]=!0,Fe(...i))}function Ef(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Rf={[ba]:ba,[wa]:Ra,[Aa]:Aa,[ks]:Ea,[Ta]:Ta,[Ra]:wa,[Ca]:Ca,[Ea]:ks},Vn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$u=1234567,Dr=Math.PI/180,hs=180/Math.PI;function Xn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function Ah(i,e){return(i%e+e)%e}function Vp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Hp(i,e,t){return i!==e?(t-i)/(e-i):0}function Nr(i,e,t){return(1-t)*i+t*e}function Wp(i,e,t,n){return Nr(i,e,1-Math.exp(-t*n))}function Xp(i,e=1){return e-Math.abs(Ah(i,e*2)-e)}function qp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Yp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Jp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Kp(i,e){return i+Math.random()*(e-i)}function Zp(i){return i*(.5-Math.random())}function $p(i){i!==void 0&&($u=i);let e=$u+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function jp(i){return i*Dr}function Qp(i){return i*hs}function e0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function t0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ro(i){return Math.pow(2,Math.floor(Math.log2(i)))}function n0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*f,a*h,a*c);break;default:Fe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Eh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Bl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Rh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Bl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var lr={DEG2RAD:Dr,RAD2DEG:hs,generateUUID:Xn,clamp:je,euclideanModulo:Ah,mapLinear:Vp,inverseLerp:Hp,lerp:Nr,damp:Wp,pingpong:Xp,smoothstep:qp,smootherstep:Yp,randInt:Jp,randFloat:Kp,randFloatSpread:Zp,seededRandom:$p,degToRad:jp,radToDeg:Qp,isPowerOfTwo:e0,ceilPowerOfTwo:t0,floorPowerOfTwo:Ro,setQuaternionFromProperEuler:n0,normalize:Rh,denormalize:Eh},se=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(u!==x||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let M=Math.acos(m),w=Math.sin(M);g=Math.sin(g*M)/w,a=Math.sin(a*M)/w,l=l*g+d*a,c=c*g+f*a,h=h*g+p*a,u=u*g+x*a}else{l=l*g+d*a,c=c*g+f*a,h=h*g+p*a,u=u*g+x*a;let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-a*f,e[t+2]=c*p+h*f+a*d-l*u,e[t+3]=h*p-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ju.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ju.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return cc.copy(this).projectOnVector(e),this.sub(cc)}reflect(e){return this.sub(cc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cc=new P,ju=new an,$e=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=s[0],m=s[3],g=s[6],M=s[1],w=s[4],v=s[7],E=s[2],b=s[5],_=s[8];return r[0]=o*x+a*M+l*E,r[3]=o*m+a*w+l*b,r[6]=o*g+a*v+l*_,r[1]=c*x+h*M+u*E,r[4]=c*m+h*w+u*b,r[7]=c*g+h*v+u*_,r[2]=d*x+f*M+p*E,r[5]=d*m+f*w+p*b,r[8]=d*g+f*v+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return In("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hc.makeScale(e,t)),this}rotate(e){return In("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hc.makeRotation(-e)),this}translate(e,t){return In("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hc=new $e,Qu=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ed=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function i0(){let i={enabled:!0,workingColorSpace:jt,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===gt&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gt&&(s.r=Bs(s.r),s.g=Bs(s.g),s.b=Bs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pi?Or:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[jt]:{primaries:e,whitePoint:n,transfer:Or,toXYZ:Qu,fromXYZ:ed,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:Qu,fromXYZ:ed,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),i}var tt=i0();function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ts,Pa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ts===void 0&&(Ts=Vs("canvas")),Ts.width=e.width,Ts.height=e.height;let s=Ts.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ts}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Vs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=mi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(mi(t[n]/255)*255):t[n]=mi(t[n]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},s0=0,Ws=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=Xn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(uc(s[o].image)):r.push(uc(s[o]))}else r=uc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function uc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}var r0=0,dc=new P,Xt=class i extends Vn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Cn,s=Cn,r=Wt,o=ni,a=Nn,l=yn,c=i.DEFAULT_ANISOTROPY,h=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=Xn(),this.name="",this.source=new Ws(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dc).x}get height(){return this.source.getSize(dc).y}get depth(){return this.source.getSize(dc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zn:e.x=e.x-Math.floor(e.x);break;case Cn:e.x=e.x<0?0:1;break;case zs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zn:e.y=e.y-Math.floor(e.y);break;case Cn:e.y=e.y<0?0:1;break;case zs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=fh;Xt.DEFAULT_ANISOTROPY=1;var dt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=je(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,v=(f+1)/2,E=(g+1)/2,b=(h+d)/4,_=(u+x)/4,T=(p+m)/4;return w>v&&w>E?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=b/n,r=_/n):v>E?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=T/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=_/r,s=T/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(u-x)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ia=class extends Vn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Xt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ws(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends Ia{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},kr=class extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var La=class extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ze=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,p,x,m)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ws.setFromMatrixColumn(e,0).length(),r=1/ws.setFromMatrixColumn(e,1).length(),o=1/ws.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d+x*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d-x*a,t[4]=-o*u,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=x-d*u,t[8]=p*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(o0,e,a0)}lookAt(e,t,n){let s=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Ni.crossVectors(n,Sn),Ni.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Ni.crossVectors(n,Sn)),Ni.normalize(),Ho.crossVectors(Sn,Ni),s[0]=Ni.x,s[4]=Ho.x,s[8]=Sn.x,s[1]=Ni.y,s[5]=Ho.y,s[9]=Sn.y,s[2]=Ni.z,s[6]=Ho.z,s[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],M=n[3],w=n[7],v=n[11],E=n[15],b=s[0],_=s[4],T=s[8],I=s[12],R=s[1],F=s[5],k=s[9],N=s[13],O=s[2],W=s[6],$=s[10],V=s[14],ee=s[3],K=s[7],ne=s[11],me=s[15];return r[0]=o*b+a*R+l*O+c*ee,r[4]=o*_+a*F+l*W+c*K,r[8]=o*T+a*k+l*$+c*ne,r[12]=o*I+a*N+l*V+c*me,r[1]=h*b+u*R+d*O+f*ee,r[5]=h*_+u*F+d*W+f*K,r[9]=h*T+u*k+d*$+f*ne,r[13]=h*I+u*N+d*V+f*me,r[2]=p*b+x*R+m*O+g*ee,r[6]=p*_+x*F+m*W+g*K,r[10]=p*T+x*k+m*$+g*ne,r[14]=p*I+x*N+m*V+g*me,r[3]=M*b+w*R+v*O+E*ee,r[7]=M*_+w*F+v*W+E*K,r[11]=M*T+w*k+v*$+E*ne,r[15]=M*I+w*N+v*V+E*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],x=e[7],m=e[11],g=e[15],M=l*f-c*d,w=a*f-c*u,v=a*d-l*u,E=o*f-c*h,b=o*d-l*h,_=o*u-a*h;return t*(x*M-m*w+g*v)-n*(p*M-m*E+g*b)+s*(p*w-x*E+g*_)-r*(p*v-x*b+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],x=e[13],m=e[14],g=e[15],M=t*a-n*o,w=t*l-s*o,v=t*c-r*o,E=n*l-s*a,b=n*c-r*a,_=s*c-r*l,T=h*x-u*p,I=h*m-d*p,R=h*g-f*p,F=u*m-d*x,k=u*g-f*x,N=d*g-f*m,O=M*N-w*k+v*F+E*R-b*I+_*T;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/O;return e[0]=(a*N-l*k+c*F)*W,e[1]=(s*k-n*N-r*F)*W,e[2]=(x*_-m*b+g*E)*W,e[3]=(d*b-u*_-f*E)*W,e[4]=(l*R-o*N-c*I)*W,e[5]=(t*N-s*R+r*I)*W,e[6]=(m*v-p*_-g*w)*W,e[7]=(h*_-d*v+f*w)*W,e[8]=(o*k-a*R+c*T)*W,e[9]=(n*R-t*k-r*T)*W,e[10]=(p*b-x*v+g*M)*W,e[11]=(u*v-h*b-f*M)*W,e[12]=(a*I-o*F-l*T)*W,e[13]=(t*F-n*I+s*T)*W,e[14]=(x*w-p*E-m*M)*W,e[15]=(h*E-u*w+d*M)*W,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,x=o*h,m=o*u,g=a*u,M=l*c,w=l*h,v=l*u,E=n.x,b=n.y,_=n.z;return s[0]=(1-(x+g))*E,s[1]=(f+v)*E,s[2]=(p-w)*E,s[3]=0,s[4]=(f-v)*b,s[5]=(1-(d+g))*b,s[6]=(m+M)*b,s[7]=0,s[8]=(p+w)*_,s[9]=(m-M)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=ws.set(s[0],s[1],s[2]).length(),a=ws.set(s[4],s[5],s[6]).length(),l=ws.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Bn.copy(this);let c=1/o,h=1/a,u=1/l;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=u,Bn.elements[9]*=u,Bn.elements[10]*=u,t.setFromRotationMatrix(Bn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Pn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Pn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Gs)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Pn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Pn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Gs)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ws=new P,Bn=new Ze,o0=new P(0,0,0),a0=new P(1,1,1),Ni=new P,Ho=new P,Sn=new P,td=new Ze,nd=new an,gi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return td.makeRotationFromQuaternion(e),this.setFromRotationMatrix(td,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nd.setFromEuler(this),this.setFromQuaternion(nd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var zr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},l0=0,id=new P,As=new an,ci=new Ze,Wo=new P,Sr=new P,c0=new P,h0=new an,sd=new P(1,0,0),rd=new P(0,1,0),od=new P(0,0,1),ad={type:"added"},u0={type:"removed"},Es={type:"childadded",child:null},fc={type:"childremoved",child:null},pc=!0,mc=!0,Bt=class i extends Vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new gi,n=new an,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new $e}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=pc,this.matrixWorldAutoUpdate=mc,this.matrixWorldNeedsUpdate=!1,this.layers=new zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.multiply(As),this}rotateOnWorldAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.premultiply(As),this}rotateX(e){return this.rotateOnAxis(sd,e)}rotateY(e){return this.rotateOnAxis(rd,e)}rotateZ(e){return this.rotateOnAxis(od,e)}translateOnAxis(e,t){return id.copy(e).applyQuaternion(this.quaternion),this.position.add(id.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sd,e)}translateY(e){return this.translateOnAxis(rd,e)}translateZ(e){return this.translateOnAxis(od,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wo.copy(e):Wo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(Sr,Wo,this.up):ci.lookAt(Wo,Sr,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),As.setFromRotationMatrix(ci),this.quaternion.premultiply(As.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ad),Es.child=e,this.dispatchEvent(Es),Es.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(u0),fc.child=e,this.dispatchEvent(fc),fc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ad),Es.child=e,this.dispatchEvent(Es),Es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,e,c0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,h0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return In('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){In('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return In('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){In('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mc=e}};Bt.DEFAULT_UP=new P(0,1,0);var Ht=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},d0={type:"move"},Xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(d0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},ns={h:0,s:0,l:0};function gc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=tt.workingColorSpace){if(e=Ah(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=gc(o,r,e+1/3),this.g=gc(o,r,e),this.b=gc(o,r,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t=Et){function n(r){r!==void 0&&parseFloat(r)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){let n=Cf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mi(e.r),this.g=mi(e.g),this.b=mi(e.b),this}copyLinearToSRGB(e){return this.r=Bs(e.r),this.g=Bs(e.g),this.b=Bs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return tt.workingToColorSpace(on.copy(this),e),Math.round(je(on.r*255,0,255))*65536+Math.round(je(on.g*255,0,255))*256+Math.round(je(on.b*255,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(on.copy(this),t);let n=on.r,s=on.g,r=on.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=Et){tt.workingToColorSpace(on.copy(this),e);let t=on.r,n=on.g,s=on.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(kn),this.setHSL(kn.h+e,kn.s+t,kn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(kn),e.getHSL(ns),kn.s===0&&(kn.h=ns.h),ns.s===0&&(ns.h=kn.h);let n=Nr(kn.h,ns.h,t),s=Nr(kn.s,ns.s,t),r=Nr(kn.l,ns.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new ke;ke.NAMES=Cf;var _i=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},zn=new P,hi=new P,_c=new P,ui=new P,Rs=new P,Cs=new P,ld=new P,xc=new P,yc=new P,vc=new P,Mc=new dt,Sc=new dt,bc=new dt,Gr=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),zn.subVectors(e,t),s.cross(zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){zn.subVectors(s,t),hi.subVectors(n,t),_c.subVectors(e,t);let o=zn.dot(zn),a=zn.dot(hi),l=zn.dot(_c),c=hi.dot(hi),h=hi.dot(_c),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(o,ui.y),l.addScaledVector(a,ui.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Mc.setScalar(0),Sc.setScalar(0),bc.setScalar(0),Mc.fromBufferAttribute(e,t),Sc.fromBufferAttribute(e,n),bc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Mc,r.x),o.addScaledVector(Sc,r.y),o.addScaledVector(bc,r.z),o}static isFrontFacing(e,t,n,s){return zn.subVectors(n,t),hi.subVectors(e,t),zn.cross(hi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),zn.cross(hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Rs.subVectors(s,n),Cs.subVectors(r,n),xc.subVectors(e,n);let l=Rs.dot(xc),c=Cs.dot(xc);if(l<=0&&c<=0)return t.copy(n);yc.subVectors(e,s);let h=Rs.dot(yc),u=Cs.dot(yc);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Rs,o);vc.subVectors(e,r);let f=Rs.dot(vc),p=Cs.dot(vc);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Cs,a);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return ld.subVectors(r,s),a=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(ld,a);let g=1/(m+x+d);return o=x*g,a=d*g,t.copy(n).addScaledVector(Rs,o).addScaledVector(Cs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ln=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Gn):Gn.fromBufferAttribute(r,o),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xo.copy(n.boundingBox)),Xo.applyMatrix4(e.matrixWorld),this.union(Xo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(br),qo.subVectors(this.max,br),Ps.subVectors(e.a,br),Is.subVectors(e.b,br),Ls.subVectors(e.c,br),!Tc(f0,Ps,Is,Ls,qo)))return!1;Ui.subVectors(Is,Ps),Fi.subVectors(Ls,Is),is.subVectors(Ps,Ls);let t=[0,-Ui.z,Ui.y,0,-Fi.z,Fi.y,0,-is.z,is.y,Ui.z,0,-Ui.x,Fi.z,0,-Fi.x,is.z,0,-is.x,-Ui.y,Ui.x,0,-Fi.y,Fi.x,0,-is.y,is.x,0];return Tc(t,Ps,Is,Ls,qo)?(Yo.crossVectors(Ui,Fi),t=[Yo.x,Yo.y,Yo.z],Tc(t,Ps,Is,Ls,qo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},di=[new P,new P,new P,new P,new P,new P,new P,new P],Gn=new P,Xo=new ln,Ps=new P,Is=new P,Ls=new P,Ui=new P,Fi=new P,is=new P,br=new P,qo=new P,Yo=new P,ss=new P,f0=[1,0,0,0,1,0,0,0,1];function Tc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ss.fromArray(i,r);let a=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),l=e.dot(ss),c=t.dot(ss),h=n.dot(ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var zt=new P,Jo=new se,p0=0,Ot=class extends Vn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:p0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Th,this.updateRanges=[],this.gpuType=cn,this.version=0,this._normalizationScale=e!==void 0?Bl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Jo.fromBufferAttribute(this,t),Jo.applyMatrix3(e),this.setXY(t,Jo.x,Jo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Eh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Rh(e,this.array)}};var qs=class extends Ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ys=class extends Ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var _t=class extends Ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},m0=new ln,Tr=new P,wc=new P,gn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):m0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tr.subVectors(e,this.center);let t=Tr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Tr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tr.copy(e.center).add(wc)),this.expandByPoint(Tr.copy(e.center).sub(wc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},g0=0,Rn=new Ze,Ac=new Bt,Ds=new P,bn=new ln,wr=new ln,Yn=new P,Ko=new P,Zo=new P,Rt=class i extends Vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kp(e)?Ys:qs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,n){return Rn.makeTranslation(e,t,n),this.applyMatrix4(Rn),this}scale(e,t,n){return Rn.makeScale(e,t,n),this.applyMatrix4(Rn),this}lookAt(e){return Ac.lookAt(e),Ac.updateMatrix(),this.applyMatrix4(Ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _t(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ko.addVectors(this.boundingBox.min,bn.min),Zo.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Ko),this.boundingBox.expandByPoint(Zo)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];wr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ko.addVectors(bn.min,wr.min),Zo.addVectors(bn.max,wr.max),bn.expandByPoint(Ko),bn.expandByPoint(Zo)):(bn.expandByPoint(wr.min),bn.expandByPoint(wr.max))}bn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Yn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Yn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Yn.fromBufferAttribute(a,c),l&&(Ds.fromBufferAttribute(e,c),Yn.add(Ds)),s=Math.max(s,n.distanceToSquared(Yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ot(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new P,l[I]=new P;let h=new P,u=new P,d=new P,f=new se,p=new se,x=new se,m=new P,g=new P;function M(I,R,F){c[I]=c[R]=c[F]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,F),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,F),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let k=1/(p.x*x.y-x.x*p.y);isFinite(k)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(k),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(k),a[I].add(m),a[R].add(m),a[F].add(m),l[I].add(g),l[R].add(g),l[F].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let I=0,R=w.length;I<R;++I){let F=w[I],k=F.start,N=F.count;for(let O=k,W=Math.min(e.count,k+N);O<W;O+=3)M(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let v=new P,E=new P,b=new P,_=new P;function T(I){b.fromBufferAttribute(s,I),_.copy(b);let R=a[I];v.copy(R),v.sub(b.multiplyScalar(b.dot(R))).normalize(),v.lengthSq()===0&&(Math.abs(_.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(_,v).normalize()),E.crossVectors(_,R);let k=E.dot(l[I])<0?-1:1;o.setXYZW(I,v.x,v.y,v.z,k)}for(let I=0,R=n.count;I<R;++I)c[I]&&T(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yn.fromBufferAttribute(e,t),Yn.normalize(),e.setXYZ(t,Yn.x,Yn.y,Yn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new Ot(d,h,u)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ki=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Th,this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=cd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=cd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function cd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Xn()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var dn=new P,zi=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Bl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Br("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Br("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Eh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Rh(e,this.data.array)}},Ec=new P,_0=new P,x0=new $e,Tn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ec.subVectors(n,t).cross(_0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ec),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||x0.getNormalMatrix(e),s=this.coplanarPoint(Ec).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},y0=0,_n=class extends Vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=Xn(),this.name="",this.type="Material",this.blending=sr,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sh,this.blendDst=rh,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sa,this.stencilZFail=Sa,this.stencilZPass=Sa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Tn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new se().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var fi=new P,Rc=new P,$o=new P,jo=new P,xi=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fi.copy(this.origin).addScaledVector(this.direction,t),fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Rc.copy(e).add(t).multiplyScalar(.5),$o.copy(t).sub(e).normalize(),jo.copy(this.origin).sub(Rc);let r=e.distanceTo(t)*.5,o=-this.direction.dot($o),a=jo.dot(this.direction),l=-jo.dot($o),c=jo.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Rc).addScaledVector($o,d),f}intersectSphere(e,t){if(e.radius<0)return null;fi.subVectors(e.center,this.origin);let n=fi.dot(this.direction),s=fi.dot(fi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,p=t.x-o.x,x=t.y-o.y,m=t.z-o.z,g=n.x-o.x,M=n.y-o.y,w=n.z-o.z,v=Math.abs(l),E=Math.abs(c),b=Math.abs(h),_,T,I,R,F,k,N,O,W,$,V,ee;if(v>=E&&v>=b?(I=l,k=u,W=p,ee=g,l>=0?(_=c,T=h,R=d,F=f,N=x,O=m,$=M,V=w):(_=h,T=c,R=f,F=d,N=m,O=x,$=w,V=M)):E>=b?(I=c,k=d,W=x,ee=M,c>=0?(_=h,T=l,R=f,F=u,N=m,O=p,$=w,V=g):(_=l,T=h,R=u,F=f,N=p,O=m,$=g,V=w)):(I=h,k=f,W=m,ee=w,h>=0?(_=l,T=c,R=u,F=d,N=p,O=x,$=g,V=M):(_=c,T=l,R=d,F=u,N=x,O=p,$=M,V=g)),I===0)return null;let K=_/I,ne=T/I,me=1/I,Ae=R-K*k,Je=F-ne*k,Q=N-K*W,ve=O-ne*W,Re=$-K*ee,Oe=V-ne*ee,_e=Re*ve-Oe*Q,Be=Ae*Oe-Je*Re,Ke=Q*Je-ve*Ae;if(s){if(_e<0||Be<0||Ke<0)return null}else if((_e<0||Be<0||Ke<0)&&(_e>0||Be>0||Ke>0))return null;let De=_e+Be+Ke;if(De===0)return null;let ze=me*(_e*k+Be*W+Ke*ee);return(De>0?ze<0:ze>0)?null:this.at(ze/De,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wn=class extends _n{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hd=new Ze,rs=new xi,Qo=new gn,ud=new P,ea=new P,ta=new P,na=new P,dd=new P,fd=new P,pd=new P,ia=new se,sa=new se,ra=new se,Cc=new dt,oa=new dt,md=new P,aa=new P,ft=class extends Bt{constructor(e=new Rt,t=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){oa.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Cc.fromBufferAttribute(o[c],t),a?oa.addScaledVector(Cc,u):oa.addScaledVector(Cc.sub(n),u))}n.add(oa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(r),rs.copy(e.ray).recast(e.near),!(Qo.containsPoint(rs.origin)===!1&&(rs.intersectSphere(Qo,ud)===null||rs.origin.distanceToSquared(ud)>(e.far-e.near)**2))&&(hd.copy(r).invert(),rs.copy(e.ray).applyMatrix4(hd),!(n.boundingBox!==null&&rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,rs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],M=Math.max(m.start,f.start),w=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,E=w;v<E;v+=3){let b=a.getX(v),_=a.getX(v+1),T=a.getX(v+2);s=la(this,g,e,n,c,h,u,b,_,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let M=a.getX(m),w=a.getX(m+1),v=a.getX(m+2);s=la(this,o,e,n,c,h,u,M,w,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],M=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,E=w;v<E;v+=3){let b=v,_=v+1,T=v+2;s=la(this,g,e,n,c,h,u,b,_,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let M=m,w=m+1,v=m+2;s=la(this,o,e,n,c,h,u,M,w,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function v0(i,e,t,n,s,r,o,a){let l;if(e.side===Qt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ti,a),l===null)return null;aa.copy(a),aa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(aa);return c<t.near||c>t.far?null:{distance:c,point:aa.clone(),object:i}}function la(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ea),i.getVertexAttribute("position",l,ta),i.getVertexAttribute("position",c,na);let h=v0(i,e,t,n,ea,ta,na,md);if(h){let u=new P;Gr.getBarycoord(md,ea,ta,na,u),s&&(i.getVertexAttribute("uv",a,ia),i.getVertexAttribute("uv",l,sa),i.getVertexAttribute("uv",c,ra),h.uv=new se().addScaledVector(ia,u.x).addScaledVector(sa,u.y).addScaledVector(ra,u.z)),r&&(i.getVertexAttribute("uv1",a,ia),i.getVertexAttribute("uv1",l,sa),i.getVertexAttribute("uv1",c,ra),h.uv1=new se().addScaledVector(ia,u.x).addScaledVector(sa,u.y).addScaledVector(ra,u.z)),o&&(i.getVertexAttribute("normal",a,dd),i.getVertexAttribute("normal",l,fd),i.getVertexAttribute("normal",c,pd),h.normal=new P().addScaledVector(dd,u.x).addScaledVector(fd,u.y).addScaledVector(pd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new P,materialIndex:0};Gr.getNormal(ea,ta,na,d.normal),h.face=d,h.barycoord=u}return h}var Ar=new dt,gd=new dt,_d=new dt,xd=new dt,Er=new dt,ca=new P,Pc=new gn,yd=new Ze,Ic=new xi,Vr=class extends ft{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Bc,this.bindMatrix=new Ze,this.bindMatrixInverse=new Ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ln),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ca),this.boundingBox.expandByPoint(ca)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new gn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ca),this.boundingSphere.expandByPoint(ca)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pc.copy(this.boundingSphere),Pc.applyMatrix4(s),e.ray.intersectsSphere(Pc)!==!1&&(yd.copy(s).invert(),Ic.copy(e.ray).applyMatrix4(yd),!(this.boundingBox!==null&&Ic.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ic)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Er.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Er),n.x=Er.x,n.y=Er.y,n.z=Er.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new dt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Bc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===mf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Fe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;gd.fromBufferAttribute(s.attributes.skinIndex,e),_d.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ar.copy(t),t.set(0,0,0,0)):(Ar.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ar.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=_d.getComponent(r);if(o!==0){let a=gd.getComponent(r);xd.copy(Ar).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(xd,o)}}return t.isVector4&&(t.w=Ar.w),t.applyMatrix4(this.bindMatrixInverse)}},Js=class extends Bt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ks=class extends Xt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Tt,h=Tt,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vd=new Ze,M0=new Ze,Hr=class i{constructor(e=[],t=[]){this.uuid=Xn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Fe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:M0;vd.multiplyMatrices(a,t[r]),vd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ks(t,e,e,Nn,cn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Fe("Skeleton: No bone found with UUID:",r),o=new Js),this.bones.push(o),this.boneInverses.push(new Ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},yi=class extends Ot{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ns=new Ze,Md=new Ze,ha=[],Sd=new ln,S0=new Ze,Rr=new ft,Cr=new gn,Wr=class extends ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,S0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ns),Sd.copy(e.boundingBox).applyMatrix4(Ns),this.boundingBox.union(Sd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ns),Cr.copy(e.boundingSphere).applyMatrix4(Ns),this.boundingSphere.union(Cr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Rr.geometry=this.geometry,Rr.material=this.material,Rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cr.copy(this.boundingSphere),Cr.applyMatrix4(n),e.ray.intersectsSphere(Cr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ns),Md.multiplyMatrices(n,Ns),Rr.matrixWorld=Md,Rr.raycast(e,ha);for(let o=0,a=ha.length;o<a;o++){let l=ha[o];l.instanceId=r,l.object=this,t.push(l)}ha.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new yi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ks(new Float32Array(s*this.count),s,this.count,il,cn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},os=new gn,b0=new se(.5,.5),ua=new P,Gi=class{constructor(e=new Tn,t=new Tn,n=new Tn,s=new Tn,r=new Tn,o=new Tn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],M=r[12],w=r[13],v=r[14],E=r[15];if(s[0].setComponents(c-o,f-h,g-p,E-M).normalize(),s[1].setComponents(c+o,f+h,g+p,E+M).normalize(),s[2].setComponents(c+a,f+u,g+x,E+w).normalize(),s[3].setComponents(c-a,f-u,g-x,E-w).normalize(),n)s[4].setComponents(l,d,m,v).normalize(),s[5].setComponents(c-l,f-d,g-m,E-v).normalize();else if(s[4].setComponents(c-l,f-d,g-m,E-v).normalize(),t===Pn)s[5].setComponents(c+l,f+d,g+m,E+v).normalize();else if(t===Gs)s[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(e){os.center.set(0,0,0);let t=b0.distanceTo(e.center);return os.radius=.7071067811865476+t,os.applyMatrix4(e.matrixWorld),this.intersectsSphere(os)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ua.x=s.normal.x>0?e.max.x:e.min.x,ua.y=s.normal.y>0?e.max.y:e.min.y,ua.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ua)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bd=new Ze,Da=class i{constructor(){this.coordinateSystem=Pn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];bd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Gi),n[s].setFromProjectionMatrix(bd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Gi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Zs=class extends _n{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Na=new P,Ua=new P,Td=new Ze,Pr=new xi,da=new gn,Lc=new P,wd=new P,us=class extends Bt{constructor(e=new Rt,t=new Zs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Na.fromBufferAttribute(t,s-1),Ua.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Na.distanceTo(Ua);e.setAttribute("lineDistance",new _t(n,1))}else Fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(s),da.radius+=r,e.ray.intersectsSphere(da)===!1)return;Td.copy(s).invert(),Pr.copy(e.ray).applyMatrix4(Td);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let g=h.getX(x),M=h.getX(x+1),w=fa(this,e,Pr,l,g,M,x);w&&t.push(w)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(f),g=fa(this,e,Pr,l,x,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let g=fa(this,e,Pr,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=fa(this,e,Pr,l,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function fa(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Na.fromBufferAttribute(a,s),Ua.fromBufferAttribute(a,r),t.distanceSqToSegment(Na,Ua,Lc,wd)>n)return;Lc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Lc);if(!(c<e.near||c>e.far))return{distance:c,point:wd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Ad=new P,Ed=new P,Xr=class extends us{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ad.fromBufferAttribute(t,s),Ed.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ad.distanceTo(Ed);e.setAttribute("lineDistance",new _t(n,1))}else Fe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},qr=class extends us{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},$s=class extends _n{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Rd=new Ze,Hc=new xi,pa=new gn,ma=new P,Yr=class extends Bt{constructor(e=new Rt,t=new $s){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(s),pa.radius+=r,e.ray.intersectsSphere(pa)===!1)return;Rd.copy(s).invert(),Hc.copy(e.ray).applyMatrix4(Rd);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,x=f;p<x;p++){let m=c.getX(p);ma.fromBufferAttribute(u,m),Cd(ma,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,x=f;p<x;p++)ma.fromBufferAttribute(u,p),Cd(ma,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Cd(i,e,t,n,s,r,o){let a=Hc.distanceSqToPoint(i);if(a<t){let l=new P;Hc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Jr=class extends Xt{constructor(e=[],t=Ci,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Kr=class extends Xt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vi=class extends Xt{constructor(e,t,n=Hn,s,r,o,a=Tt,l=Tt,c,h=$n,u=1){if(h!==$n&&h!==ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ws(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Zr=class extends vi{constructor(e,t=Hn,n=Ci,s,r,o=Tt,a=Tt,l,c=$n){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},$r=class extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Mi=class i extends Rt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(u,2));function p(x,m,g,M,w,v,E,b,_,T,I){let R=v/_,F=E/T,k=v/2,N=E/2,O=b/2,W=_+1,$=T+1,V=0,ee=0,K=new P;for(let ne=0;ne<$;ne++){let me=ne*F-N;for(let Ae=0;Ae<W;Ae++){let Je=Ae*R-k;K[x]=Je*M,K[m]=me*w,K[g]=O,c.push(K.x,K.y,K.z),K[x]=0,K[m]=0,K[g]=b>0?1:-1,h.push(K.x,K.y,K.z),u.push(Ae/_),u.push(1-ne/T),V+=1}}for(let ne=0;ne<T;ne++)for(let me=0;me<_;me++){let Ae=d+me+W*ne,Je=d+me+W*(ne+1),Q=d+(me+1)+W*(ne+1),ve=d+(me+1)+W*ne;l.push(Ae,Je,ve),l.push(Je,Q,ve),ee+=6}a.addGroup(f,ee,I),f+=ee,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ds=class i extends Rt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],m=n/2,g=0;M(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new _t(u,3)),this.setAttribute("normal",new _t(d,3)),this.setAttribute("uv",new _t(f,2));function M(){let v=new P,E=new P,b=0,_=(t-e)/n;for(let T=0;T<=r;T++){let I=[],R=T/r,F=R*(t-e)+e;for(let k=0;k<=s;k++){let N=k/s,O=N*l+a,W=Math.sin(O),$=Math.cos(O);E.x=F*W,E.y=-R*n+m,E.z=F*$,u.push(E.x,E.y,E.z),v.set(W,_,$).normalize(),d.push(v.x,v.y,v.z),f.push(N,1-R),I.push(p++)}x.push(I)}for(let T=0;T<s;T++)for(let I=0;I<r;I++){let R=x[I][T],F=x[I+1][T],k=x[I+1][T+1],N=x[I][T+1];(e>0||I!==0)&&(h.push(R,F,N),b+=3),(t>0||I!==r-1)&&(h.push(F,k,N),b+=3)}c.addGroup(g,b,0),g+=b}function w(v){let E=p,b=new se,_=new P,T=0,I=v===!0?e:t,R=v===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*R,0),d.push(0,R,0),f.push(.5,.5),p++;let F=p;for(let k=0;k<=s;k++){let O=k/s*l+a,W=Math.cos(O),$=Math.sin(O);_.x=I*$,_.y=m*R,_.z=I*W,u.push(_.x,_.y,_.z),d.push(0,R,0),b.x=W*.5+.5,b.y=$*.5*R+.5,f.push(b.x,b.y),p++}for(let k=0;k<s;k++){let N=E+k,O=F+k;v===!0?h.push(O,O+1,N):h.push(O+1,O,N),T+=3}c.addGroup(g,T,v===!0?1:2),g+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var An=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Fe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new se:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],r=[],o=[],a=new P,l=new Ze;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(je(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(je(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},js=class extends An{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new se){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Fa=class extends js{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ch(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Pd=new P,Id=new P,Dc=new Ch,Nc=new Ch,Uc=new Ch,Oa=class extends An{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Id.subVectors(s[0],s[1]).add(s[0]),c=Id);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Pd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Pd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Dc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,m),Nc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,m),Uc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Dc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Nc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Uc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Dc.calc(l),Nc.calc(l),Uc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ld(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function T0(i,e){let t=1-i;return t*t*e}function w0(i,e){return 2*(1-i)*i*e}function A0(i,e){return i*i*e}function Ur(i,e,t,n){return T0(i,e)+w0(i,t)+A0(i,n)}function E0(i,e){let t=1-i;return t*t*t*e}function R0(i,e){let t=1-i;return 3*t*t*i*e}function C0(i,e){return 3*(1-i)*i*i*e}function P0(i,e){return i*i*i*e}function Fr(i,e,t,n,s){return E0(i,e)+R0(i,t)+C0(i,n)+P0(i,s)}var jr=class extends An{constructor(e=new se,t=new se,n=new se,s=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new se){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fr(e,s.x,r.x,o.x,a.x),Fr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ba=class extends An{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fr(e,s.x,r.x,o.x,a.x),Fr(e,s.y,r.y,o.y,a.y),Fr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qr=class extends An{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ka=class extends An{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eo=class extends An{constructor(e=new se,t=new se,n=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ur(e,s.x,r.x,o.x),Ur(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},za=class extends An{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ur(e,s.x,r.x,o.x),Ur(e,s.y,r.y,o.y),Ur(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},to=class extends An{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Ld(a,l.x,c.x,h.x,u.x),Ld(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new se().fromArray(s))}return this}},Wc=Object.freeze({__proto__:null,ArcCurve:Fa,CatmullRomCurve3:Oa,CubicBezierCurve:jr,CubicBezierCurve3:Ba,EllipseCurve:js,LineCurve:Qr,LineCurve3:ka,QuadraticBezierCurve:eo,QuadraticBezierCurve3:za,SplineCurve:to}),Ga=class extends An{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Wc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},no=class extends Ga{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Qr(this.currentPoint.clone(),new se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new eo(this.currentPoint.clone(),new se(e,t),new se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new jr(this.currentPoint.clone(),new se(e,t),new se(n,s),new se(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new to(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new js(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Si=class extends no{constructor(e){super(e),this.uuid=Xn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new no().fromJSON(s))}return this}};function I0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Pf(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=F0(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return io(r,o,t,a,l,c,0),o}function Pf(i,e,t,n,s){let r;if(s===Y0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Dd(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Dd(o/n|0,i[o],i[o+1],r);return r&&Qs(r,r.next)&&(ro(r),r=r.next),r}function fs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Qs(t,t.next)||Pt(t.prev,t,t.next)===0)){if(ro(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function io(i,e,t,n,s,r,o){if(!i)return;!o&&r&&G0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?D0(i,n,s,r):L0(i)){e.push(l.i,i.i,c.i),ro(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=N0(fs(i),e),io(i,e,t,n,s,r,2)):o===2&&U0(i,e,t,n,s,r):io(fs(i),e,t,n,s,r,1);break}}}function L0(i){let e=i.prev,t=i,n=i.next;if(Pt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Ir(s,a,r,l,o,c,p.x,p.y)&&Pt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function D0(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Pt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(h,u,d),x=Math.max(a,l,c),m=Math.max(h,u,d),g=Xc(f,p,e,t,n),M=Xc(x,m,e,t,n),w=i.prevZ,v=i.nextZ;for(;w&&w.z>=g&&v&&v.z<=M;){if(w.x>=f&&w.x<=x&&w.y>=p&&w.y<=m&&w!==s&&w!==o&&Ir(a,h,l,u,c,d,w.x,w.y)&&Pt(w.prev,w,w.next)>=0||(w=w.prevZ,v.x>=f&&v.x<=x&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&Ir(a,h,l,u,c,d,v.x,v.y)&&Pt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;w&&w.z>=g;){if(w.x>=f&&w.x<=x&&w.y>=p&&w.y<=m&&w!==s&&w!==o&&Ir(a,h,l,u,c,d,w.x,w.y)&&Pt(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;v&&v.z<=M;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&Ir(a,h,l,u,c,d,v.x,v.y)&&Pt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function N0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Qs(n,s)&&Lf(n,t,t.next,s)&&so(n,s)&&so(s,n)&&(e.push(n.i,t.i,s.i),ro(t),ro(t.next),t=i=s),t=t.next}while(t!==i);return fs(t)}function U0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&W0(o,a)){let l=Df(o,a);o=fs(o,o.next),l=fs(l,l.next),io(o,e,t,n,s,r,0),io(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function F0(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Pf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(H0(c))}s.sort(O0);for(let r=0;r<s.length;r++)t=B0(s[r],t);return t}function O0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function B0(i,e){let t=k0(i,e);if(!t)return e;let n=Df(t,i);return fs(n,n.next),fs(t,t.next)}function k0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Qs(i,t))return t;do{if(Qs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&If(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);so(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&z0(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function z0(i,e){return Pt(i.prev,i,e.prev)<0&&Pt(e.next,i,i.next)<0}function G0(i,e,t,n){let s=i;do s.z===0&&(s.z=Xc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,V0(s)}function V0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Xc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function H0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function If(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Ir(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&If(i,e,t,n,s,r,o,a)}function W0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!X0(i,e)&&(so(i,e)&&so(e,i)&&q0(i,e)&&(Pt(i.prev,i,e.prev)||Pt(i,e.prev,e))||Qs(i,e)&&Pt(i.prev,i,i.next)>0&&Pt(e.prev,e,e.next)>0)}function Pt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Qs(i,e){return i.x===e.x&&i.y===e.y}function Lf(i,e,t,n){let s=_a(Pt(i,e,t)),r=_a(Pt(i,e,n)),o=_a(Pt(t,n,i)),a=_a(Pt(t,n,e));return!!(s!==r&&o!==a||s===0&&ga(i,t,e)||r===0&&ga(i,n,e)||o===0&&ga(t,i,n)||a===0&&ga(t,e,n))}function ga(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function _a(i){return i>0?1:i<0?-1:0}function X0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Lf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function so(i,e){return Pt(i.prev,i,i.next)<0?Pt(i,e,i.next)>=0&&Pt(i,i.prev,e)>=0:Pt(i,e,i.prev)<0||Pt(i,i.next,e)<0}function q0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Df(i,e){let t=qc(i.i,i.x,i.y),n=qc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Dd(i,e,t,n){let s=qc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ro(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function qc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Y0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Yc=class{static triangulate(e,t,n=2){return I0(e,t,n)}},as=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Nd(e),Ud(n,e);let o=e.length;t.forEach(Nd);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Ud(n,t[l]);let a=Yc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Nd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ud(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Vi=class i extends Rt{constructor(e=new Si([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new _t(s,3)),this.setAttribute("uv",new _t(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:J0,w,v=!1,E,b,_,T;if(g){w=g.getSpacedPoints(h),v=!0,d=!1;let te=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,te),b=new P,_=new P,T=new P}d||(m=0,f=0,p=0,x=0);let I=a.extractPoints(c),R=I.shape,F=I.holes;!as.isClockWise(R)&&(R=R.reverse());for(let te=0,pe=F.length;te<pe;te++){let de=F[te];as.isClockWise(de)&&(F[te]=de.reverse())}function N(te){let de=10000000000000001e-36,Ee=te[0];for(let he=1;he<=te.length;he++){let He=he%te.length,Pe=te[He],ot=Pe.x-Ee.x,it=Pe.y-Ee.y,ht=ot*ot+it*it,L=Math.max(Math.abs(Pe.x),Math.abs(Pe.y),Math.abs(Ee.x),Math.abs(Ee.y)),Ct=de*L*L;if(ht<=Ct){te.splice(He,1),he--;continue}Ee=Pe}}N(R),F.forEach(N);let O=F.length,W=R;for(let te=0;te<O;te++){let pe=F[te];R=R.concat(pe)}function $(te,pe,de){return pe||We("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(pe,de)}let V=R.length;function ee(te,pe,de){let Ee,he,He,Pe=te.x-pe.x,ot=te.y-pe.y,it=de.x-te.x,ht=de.y-te.y,L=Pe*Pe+ot*ot,Ct=Pe*ht-ot*it;if(Math.abs(Ct)>Number.EPSILON){let Qe=Math.sqrt(L),xt=Math.sqrt(it*it+ht*ht),fe=pe.x-ot/Qe,wt=pe.y+Pe/Qe,X=de.x-ht/xt,le=de.y+it/xt,A=((X-fe)*ht-(le-wt)*it)/(Pe*ht-ot*it);Ee=fe+Pe*A-te.x,he=wt+ot*A-te.y;let y=Ee*Ee+he*he;if(y<=2)return new se(Ee,he);He=Math.sqrt(y/2)}else{let Qe=!1;Pe>Number.EPSILON?it>Number.EPSILON&&(Qe=!0):Pe<-Number.EPSILON?it<-Number.EPSILON&&(Qe=!0):Math.sign(ot)===Math.sign(ht)&&(Qe=!0),Qe?(Ee=-ot,he=Pe,He=Math.sqrt(L)):(Ee=Pe,he=ot,He=Math.sqrt(L/2))}return new se(Ee/He,he/He)}let K=[];for(let te=0,pe=W.length,de=pe-1,Ee=te+1;te<pe;te++,de++,Ee++)de===pe&&(de=0),Ee===pe&&(Ee=0),K[te]=ee(W[te],W[de],W[Ee]);let ne=[],me,Ae=K.concat();for(let te=0,pe=O;te<pe;te++){let de=F[te];me=[];for(let Ee=0,he=de.length,He=he-1,Pe=Ee+1;Ee<he;Ee++,He++,Pe++)He===he&&(He=0),Pe===he&&(Pe=0),me[Ee]=ee(de[Ee],de[He],de[Pe]);ne.push(me),Ae=Ae.concat(me)}let Je;if(m===0)Je=as.triangulateShape(W,F);else{let te=[],pe=[];for(let de=0;de<m;de++){let Ee=de/m,he=f*Math.cos(Ee*Math.PI/2),He=p*Math.sin(Ee*Math.PI/2)+x;for(let Pe=0,ot=W.length;Pe<ot;Pe++){let it=$(W[Pe],K[Pe],He);Be(it.x,it.y,-he),Ee===0&&te.push(it)}for(let Pe=0,ot=O;Pe<ot;Pe++){let it=F[Pe];me=ne[Pe];let ht=[];for(let L=0,Ct=it.length;L<Ct;L++){let Qe=$(it[L],me[L],He);Be(Qe.x,Qe.y,-he),Ee===0&&ht.push(Qe)}Ee===0&&pe.push(ht)}}Je=as.triangulateShape(te,pe)}let Q=Je.length,ve=p+x;for(let te=0;te<V;te++){let pe=d?$(R[te],Ae[te],ve):R[te];v?(_.copy(E.normals[0]).multiplyScalar(pe.x),b.copy(E.binormals[0]).multiplyScalar(pe.y),T.copy(w[0]).add(_).add(b),Be(T.x,T.y,T.z)):Be(pe.x,pe.y,0)}for(let te=1;te<=h;te++)for(let pe=0;pe<V;pe++){let de=d?$(R[pe],Ae[pe],ve):R[pe];v?(_.copy(E.normals[te]).multiplyScalar(de.x),b.copy(E.binormals[te]).multiplyScalar(de.y),T.copy(w[te]).add(_).add(b),Be(T.x,T.y,T.z)):Be(de.x,de.y,u/h*te)}for(let te=m-1;te>=0;te--){let pe=te/m,de=f*Math.cos(pe*Math.PI/2),Ee=p*Math.sin(pe*Math.PI/2)+x;for(let he=0,He=W.length;he<He;he++){let Pe=$(W[he],K[he],Ee);Be(Pe.x,Pe.y,u+de)}for(let he=0,He=F.length;he<He;he++){let Pe=F[he];me=ne[he];for(let ot=0,it=Pe.length;ot<it;ot++){let ht=$(Pe[ot],me[ot],Ee);v?Be(ht.x,ht.y+w[h-1].y,w[h-1].x+de):Be(ht.x,ht.y,u+de)}}}Re(),Oe();function Re(){let te=s.length/3;if(d){let pe=0,de=V*pe;for(let Ee=0;Ee<Q;Ee++){let he=Je[Ee];Ke(he[2]+de,he[1]+de,he[0]+de)}pe=h+m*2,de=V*pe;for(let Ee=0;Ee<Q;Ee++){let he=Je[Ee];Ke(he[0]+de,he[1]+de,he[2]+de)}}else{for(let pe=0;pe<Q;pe++){let de=Je[pe];Ke(de[2],de[1],de[0])}for(let pe=0;pe<Q;pe++){let de=Je[pe];Ke(de[0]+V*h,de[1]+V*h,de[2]+V*h)}}n.addGroup(te,s.length/3-te,0)}function Oe(){let te=s.length/3,pe=0;_e(W,pe),pe+=W.length;for(let de=0,Ee=F.length;de<Ee;de++){let he=F[de];_e(he,pe),pe+=he.length}n.addGroup(te,s.length/3-te,1)}function _e(te,pe){let de=te.length;for(;--de>=0;){let Ee=de,he=de-1;he<0&&(he=te.length-1);for(let He=0,Pe=h+m*2;He<Pe;He++){let ot=V*He,it=V*(He+1),ht=pe+Ee+ot,L=pe+he+ot,Ct=pe+he+it,Qe=pe+Ee+it;De(ht,L,Ct,Qe)}}}function Be(te,pe,de){l.push(te),l.push(pe),l.push(de)}function Ke(te,pe,de){ze(te),ze(pe),ze(de);let Ee=s.length/3,he=M.generateTopUV(n,s,Ee-3,Ee-2,Ee-1);nt(he[0]),nt(he[1]),nt(he[2])}function De(te,pe,de,Ee){ze(te),ze(pe),ze(Ee),ze(pe),ze(de),ze(Ee);let he=s.length/3,He=M.generateSideWallUV(n,s,he-6,he-3,he-2,he-1);nt(He[0]),nt(He[1]),nt(He[3]),nt(He[1]),nt(He[2]),nt(He[3])}function ze(te){s.push(l[te*3+0]),s.push(l[te*3+1]),s.push(l[te*3+2])}function nt(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return K0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Wc[s.type]().fromJSON(s)),new i(n,e.options)}},J0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new se(r,o),new se(a,l),new se(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new se(o,1-l),new se(c,1-u),new se(d,1-p),new se(x,1-g)]:[new se(a,1-l),new se(h,1-u),new se(f,1-p),new se(m,1-g)]}};function K0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var oo=class i extends Rt{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=je(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new P,d=new se,f=new P,p=new P,x=new P,m=0,g=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,g=e[M+1].y-e[M].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=e[M+1].x-e[M].x,g=e[M+1].y-e[M].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let M=0;M<=t;M++){let w=n+M*h*s,v=Math.sin(w),E=Math.cos(w);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*v,u.y=e[b].y,u.z=e[b].x*E,o.push(u.x,u.y,u.z),d.x=M/t,d.y=b/(e.length-1),a.push(d.x,d.y);let _=l[3*b+0]*v,T=l[3*b+1],I=l[3*b+0]*E;c.push(_,T,I)}}for(let M=0;M<t;M++)for(let w=0;w<e.length-1;w++){let v=w+M*e.length,E=v,b=v+e.length,_=v+e.length+1,T=v+1;r.push(E,b,T),r.push(_,T,b)}this.setIndex(r),this.setAttribute("position",new _t(o,3)),this.setAttribute("uv",new _t(a,2)),this.setAttribute("normal",new _t(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Hi=class i extends Rt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let M=g*d-o;for(let w=0;w<c;w++){let v=w*u-r;p.push(v,-M,0),x.push(0,0,1),m.push(w/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<a;M++){let w=M+c*g,v=M+c*(g+1),E=M+1+c*(g+1),b=M+1+c*g;f.push(w,v,b),f.push(v,E,b)}this.setIndex(f),this.setAttribute("position",new _t(p,3)),this.setAttribute("normal",new _t(x,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function _s(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Fd(s))s.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Fd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function hn(i){let e={};for(let t=0;t<i.length;t++){let n=_s(i[t]);for(let s in n)e[s]=n[s]}return e}function Fd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Z0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ph(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var Co={clone:_s,merge:hn},$0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,j0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends _n{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$0,this.fragmentShader=j0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_s(e.uniforms),this.uniformsGroups=Z0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ke().setHex(s.value);break;case"v2":this.uniforms[n].value=new se().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new dt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ze().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Va=class extends pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$t=class extends _n{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ol,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Dt=class extends $t{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return In('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){In('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ha=class extends _n{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_f,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wa=class extends _n{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Bi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Lr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Q0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Od(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function em(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var jn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xa=class extends jn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zc,endingEnd:zc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gc:r=e,a=2*t-n;break;case Vc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Gc:o=e,l=2*n-t;break;case Vc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,M=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,w=(-1-f)*m+(1.5+f)*x+.5*p,v=f*m-f*x;for(let E=0;E!==a;++E)r[E]=g*o[h+E]+M*o[c+E]+w*o[l+E]+v*o[u+E];return r}},qa=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Ya=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ja=class extends jn{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let d=a*2,f=e-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=f*d+p*2,M=u[g],w=u[g+1],v=e*d+p*2,E=h[v],b=h[v+1],_=nm(n,t,M,E,s);r[p]=Nf(_,x,w,b,m)}return r}};function Nf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function tm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function nm(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Nf(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=tm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var xn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Bi(t,this.TimeBufferType),this.values=Bi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Bi(e.times,Array),values:Bi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Lr(e.settings)&&(n.settings={inTangents:Bi(e.settings.inTangents,Array),outTangents:Bi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ja(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ls:t=this.InterpolantFactoryMethodDiscrete;break;case cs:t=this.InterpolantFactoryMethodLinear;break;case Ma:t=this.InterpolantFactoryMethodSmooth;break;case kc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Fe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ls;case this.InterpolantFactoryMethodLinear:return cs;case this.InterpolantFactoryMethodSmooth:return Ma;case this.InterpolantFactoryMethodBezier:return kc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Lr(this.settings)&&(Bd(this.settings.inTangents,e),Bd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Lr(this.settings)&&(kd(this.settings.inTangents,e),kd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){We("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){We("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Gp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ma,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Lr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Bd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function kd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=cs;var bi=class extends xn{constructor(e,t,n){super(e,t,n)}};bi.prototype.ValueTypeName="bool";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=ls;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var ao=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}};ao.prototype.ValueTypeName="color";var Ti=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}};Ti.prototype.ValueTypeName="number";var Ka=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)an.slerpFlat(r,0,o,c-a,o,c,l);return r}},wi=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ka(this.times,this.values,this.getValueSize(),e)}};wi.prototype.ValueTypeName="quaternion";wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends xn{constructor(e,t,n){super(e,t,n)}};Ai.prototype.ValueTypeName="string";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=ls;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}};Wi.prototype.ValueTypeName="vector";var lo=class{constructor(e="",t=-1,n=[],s=gf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Xn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(sm(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(xn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=Q0(l);l=Od(l,1,h),c=Od(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ti(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function im(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ti;case"vector":case"vector2":case"vector3":case"vector4":return Wi;case"color":return ao;case"quaternion":return wi;case"bool":case"boolean":return bi;case"string":return Ai}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function sm(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=im(i.type);if(i.times===void 0){let n=[],s=[];em(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Lr(i.settings)&&(t.settings={inTangents:Bi(i.settings.inTangents,Float32Array),outTangents:Bi(i.settings.outTangents,Float32Array)}),t}var Kn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(zd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!zd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function zd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Za=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Uf=new Za,Ln=class{constructor(e){this.manager=e!==void 0?e:Uf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ln.DEFAULT_MATERIAL_NAME="__DEFAULT";var pi={},Jc=class extends Error{constructor(e,t){super(e),this.response=t}},Ei=class extends Ln{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Kn.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(pi[e]!==void 0){pi[e].push({onLoad:t,onProgress:n,onError:s});return}pi[e]=[],pi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Fe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=pi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,m=new ReadableStream({start(g){M();function M(){u.read().then(({done:w,value:v})=>{if(w)g.close();else{x+=v.byteLength;let E=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let b=0,_=h.length;b<_;b++){let T=h[b];T.onProgress&&T.onProgress(E)}g.enqueue(v),M()}},w=>{g.error(w)})}}});return new Response(m)}else throw new Jc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Kn.add(`file:${e}`,c);let h=pi[e];delete pi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=pi[e];if(h===void 0)throw this.manager.itemError(e),c;delete pi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Us=new WeakMap,$a=class extends Ln{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Kn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Us.get(o);u===void 0&&(u=[],Us.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Vs("img");function l(){h(),t&&t(this);let u=Us.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Us.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Kn.remove(`image:${e}`);let d=Us.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}Us.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Kn.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var co=class extends Ln{constructor(e){super(e)}load(e,t,n,s){let r=new Xt,o=new $a(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},er=class extends Bt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Fc=new Ze,Gd=new P,Vd=new P,tr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gi,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Gd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gd),Vd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Fc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Fc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Gs||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Fc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},xa=new P,ya=new an,Jn=new P,ho=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(xa,ya,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xa,ya,Jn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(xa,ya,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xa,ya,Jn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Oi=new P,Hd=new se,Wd=new se,Ft=class extends ho{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Dr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hs*2*Math.atan(Math.tan(Dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z)}getViewSize(e,t){return this.getViewBounds(e,Hd,Wd),t.subVectors(Wd,Hd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Dr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Kc=class extends tr{constructor(){super(new Ft(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=hs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},uo=class extends er{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Kc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Zc=class extends tr{constructor(){super(new Ft(90,1,.5,500)),this.isPointLightShadow=!0}},fo=class extends er{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Zc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Qn=class extends ho{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$c=class extends tr{constructor(){super(new Qn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ri=class extends er{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new $c}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var En=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Oc=new WeakMap,po=class extends Ln{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Fe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Fe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Kn.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{Oc.has(o)===!0?(s&&s(Oc.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Kn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Oc.set(l,c),Kn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Kn.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Fs=-90,Os=1,nr=class extends Bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ft(Fs,Os,e,t);s.layers=this.layers,this.add(s);let r=new Ft(Fs,Os,e,t);r.layers=this.layers,this.add(r);let o=new Ft(Fs,Os,e,t);o.layers=this.layers,this.add(o);let a=new Ft(Fs,Os,e,t);a.layers=this.layers,this.add(a);let l=new Ft(Fs,Os,e,t);l.layers=this.layers,this.add(l);let c=new Ft(Fs,Os,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ja=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ih="\\[\\]\\.:\\/",rm=new RegExp("["+Ih+"]","g"),Lh="[^"+Ih+"]",om="[^"+Ih.replace("\\.","")+"]",am=/((?:WC+[\/:])*)/.source.replace("WC",Lh),lm=/(WCOD+)?/.source.replace("WCOD",om),cm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lh),hm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lh),um=new RegExp("^"+am+lm+cm+hm+"$"),dm=["material","materials","bones","map"],va=["__proto__","constructor","prototype"],jc=class{constructor(e,t,n){let s=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(rm,"")}static parseTrackName(e){let t=um.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);dm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(va.includes(n)||va.includes(t.objectIndex)||va.includes(s)||va.includes(r)){We("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){We("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=jc;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Kx=new Float32Array(1);var ei=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Qc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var mo=class extends Vn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Dh(i,e,t,n){let s=fm(n);switch(t){case xh:return i*e;case il:return i*e/s.components*s.byteLength;case sl:return i*e/s.components*s.byteLength;case Ji:return i*e*2/s.components*s.byteLength;case rl:return i*e*2/s.components*s.byteLength;case yh:return i*e*3/s.components*s.byteLength;case Nn:return i*e*4/s.components*s.byteLength;case ol:return i*e*4/s.components*s.byteLength;case Mo:case So:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case bo:case To:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ll:case hl:return Math.max(i,16)*Math.max(e,8)/4;case al:case cl:return Math.max(i,8)*Math.max(e,8)/2;case ul:case dl:case pl:case ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fl:case wo:case gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case vl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case bl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case wl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Al:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case El:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Cl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Pl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Il:case Ll:case Dl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Nl:case Ul:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ao:case Fl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fm(i){switch(i){case yn:case ph:return{byteLength:1,components:1};case or:case mh:case Wn:return{byteLength:2,components:1};case tl:case nl:return{byteLength:2,components:4};case Hn:case el:case cn:return{byteLength:4,components:1};case gh:case _h:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ip(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function mm(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let x=d[f],m=d[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let m=d[p];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var gm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_m=`#ifdef USE_ALPHAHASH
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
#endif`,xm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ym=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sm=`#ifdef USE_AOMAP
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
#endif`,bm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tm=`#ifdef USE_BATCHING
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
#endif`,wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Am=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Em=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cm=`#ifdef USE_IRIDESCENCE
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
#endif`,Pm=`#ifdef USE_BUMPMAP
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
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,km=`#define PI 3.141592653589793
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
} // validated`,zm=`vec3 transformedNormal = objectNormal;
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
#endif`,Gm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xm="gl_FragColor = linearToOutputTexel( gl_FragColor );",qm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ym=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Km=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$m=`#ifdef USE_ENVMAP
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
#endif`,jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,eg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ng=`#ifdef USE_GRADIENTMAP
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
}`,ig=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,og=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ag=`#ifdef USE_ANISOTROPY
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
#endif`,lg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dg=`PhysicalMaterial material;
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
#endif`,fg=`uniform sampler2D dfgLUT;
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
}`,pg=`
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
#endif`,mg=`#if defined( RE_IndirectDiffuse )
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
#endif`,gg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_g=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wg=`#if defined( USE_POINTS_UV )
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
#endif`,Ag=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Eg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Pg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ig=`#ifdef USE_MORPHTARGETS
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
#endif`,Lg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ng=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Og=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Bg=`#ifdef USE_NORMALMAP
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
#endif`,kg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,e1=`float getShadowMask() {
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
}`,t1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n1=`#ifdef USE_SKINNING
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
#endif`,i1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,s1=`#ifdef USE_SKINNING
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
#endif`,r1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,a1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,l1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,c1=`#ifdef USE_TRANSMISSION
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
#endif`,h1=`#ifdef USE_TRANSMISSION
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
#endif`,u1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,m1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,g1=`uniform sampler2D t2D;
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
}`,_1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x1=`uniform float backgroundBlurriness;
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
}`,y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M1=`#include <common>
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
}`,S1=`#if DEPTH_PACKING == 3200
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
}`,b1=`#define DISTANCE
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
}`,T1=`#define DISTANCE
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
}`,w1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E1=`uniform float scale;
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
}`,R1=`uniform vec3 diffuse;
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
}`,C1=`#include <common>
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
}`,P1=`uniform vec3 diffuse;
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
}`,I1=`#define LAMBERT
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
}`,L1=`#define LAMBERT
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
}`,D1=`#define MATCAP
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
}`,N1=`#define MATCAP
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
}`,U1=`#define NORMAL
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
}`,F1=`#define NORMAL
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
}`,O1=`#define PHONG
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
}`,B1=`#define PHONG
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
}`,k1=`#define STANDARD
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
}`,z1=`#define STANDARD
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
}`,G1=`#define TOON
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
}`,V1=`#define TOON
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
}`,H1=`uniform float size;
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
}`,W1=`uniform vec3 diffuse;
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
}`,X1=`#include <common>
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
}`,q1=`uniform vec3 color;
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
}`,Y1=`uniform float rotation;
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
}`,J1=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:gm,alphahash_pars_fragment:_m,alphamap_fragment:xm,alphamap_pars_fragment:ym,alphatest_fragment:vm,alphatest_pars_fragment:Mm,aomap_fragment:Sm,aomap_pars_fragment:bm,batching_pars_vertex:Tm,batching_vertex:wm,begin_vertex:Am,beginnormal_vertex:Em,bsdfs:Rm,iridescence_fragment:Cm,bumpmap_pars_fragment:Pm,clipping_planes_fragment:Im,clipping_planes_pars_fragment:Lm,clipping_planes_pars_vertex:Dm,clipping_planes_vertex:Nm,color_fragment:Um,color_pars_fragment:Fm,color_pars_vertex:Om,color_vertex:Bm,common:km,defaultnormal_vertex:zm,displacementmap_pars_vertex:Gm,displacementmap_vertex:Vm,emissivemap_fragment:Hm,emissivemap_pars_fragment:Wm,colorspace_fragment:Xm,colorspace_pars_fragment:qm,envmap_fragment:Ym,envmap_common_pars_fragment:Jm,envmap_pars_fragment:Km,envmap_pars_vertex:Zm,envmap_physical_pars_fragment:ag,envmap_vertex:$m,fog_vertex:jm,fog_pars_vertex:Qm,fog_fragment:eg,fog_pars_fragment:tg,gradientmap_pars_fragment:ng,lightmap_pars_fragment:ig,lights_lambert_fragment:sg,lights_lambert_pars_fragment:rg,lights_pars_begin:og,lights_toon_fragment:lg,lights_toon_pars_fragment:cg,lights_phong_fragment:hg,lights_phong_pars_fragment:ug,lights_physical_fragment:dg,lights_physical_pars_fragment:fg,lights_fragment_begin:pg,lights_fragment_maps:mg,lights_fragment_end:gg,lightprobes_pars_fragment:_g,logdepthbuf_fragment:xg,logdepthbuf_pars_fragment:yg,logdepthbuf_pars_vertex:vg,logdepthbuf_vertex:Mg,map_fragment:Sg,map_pars_fragment:bg,map_particle_fragment:Tg,map_particle_pars_fragment:wg,metalnessmap_fragment:Ag,metalnessmap_pars_fragment:Eg,morphinstance_vertex:Rg,morphcolor_vertex:Cg,morphnormal_vertex:Pg,morphtarget_pars_vertex:Ig,morphtarget_vertex:Lg,normal_fragment_begin:Dg,normal_fragment_maps:Ng,normal_pars_fragment:Ug,normal_pars_vertex:Fg,normal_vertex:Og,normalmap_pars_fragment:Bg,clearcoat_normal_fragment_begin:kg,clearcoat_normal_fragment_maps:zg,clearcoat_pars_fragment:Gg,iridescence_pars_fragment:Vg,opaque_fragment:Hg,packing:Wg,premultiplied_alpha_fragment:Xg,project_vertex:qg,dithering_fragment:Yg,dithering_pars_fragment:Jg,roughnessmap_fragment:Kg,roughnessmap_pars_fragment:Zg,shadowmap_pars_fragment:$g,shadowmap_pars_vertex:jg,shadowmap_vertex:Qg,shadowmask_pars_fragment:e1,skinbase_vertex:t1,skinning_pars_vertex:n1,skinning_vertex:i1,skinnormal_vertex:s1,specularmap_fragment:r1,specularmap_pars_fragment:o1,tonemapping_fragment:a1,tonemapping_pars_fragment:l1,transmission_fragment:c1,transmission_pars_fragment:h1,uv_pars_fragment:u1,uv_pars_vertex:d1,uv_vertex:f1,worldpos_vertex:p1,background_vert:m1,background_frag:g1,backgroundCube_vert:_1,backgroundCube_frag:x1,cube_vert:y1,cube_frag:v1,depth_vert:M1,depth_frag:S1,distance_vert:b1,distance_frag:T1,equirect_vert:w1,equirect_frag:A1,linedashed_vert:E1,linedashed_frag:R1,meshbasic_vert:C1,meshbasic_frag:P1,meshlambert_vert:I1,meshlambert_frag:L1,meshmatcap_vert:D1,meshmatcap_frag:N1,meshnormal_vert:U1,meshnormal_frag:F1,meshphong_vert:O1,meshphong_frag:B1,meshphysical_vert:k1,meshphysical_frag:z1,meshtoon_vert:G1,meshtoon_frag:V1,points_vert:H1,points_frag:W1,shadow_vert:X1,shadow_frag:q1,sprite_vert:Y1,sprite_frag:J1},Lo=class extends fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Jr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mi(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:_s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:ps});r.uniforms.tEquirect.value=t;let o=new ft(s,r),a=t.minFilter;return t.minFilter===ni&&(t.minFilter=Wt),new nr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Gl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new nr(1,10,null),this._boxMesh=new ft(new Mi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ci||e.mapping===Yi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Of(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ff(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Of(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ff(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Vl(i,e,t){return new Lo(i,{minFilter:ni,generateMipmaps:e,type:Wn,colorSpace:jt,depthBuffer:t})}function ur(i,e,t){return new pn({name:i,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:Qt,blending:ps,depthTest:!1,depthWrite:!1})}function Ff(i){return ur(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Of(i){return ur(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var K1=256,Bf=256,Z1=512,Fh=class{constructor(e){this._cubeMapGenerator=new Gl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ro(6/r),16),K1),a=Math.min(2*o,Bf),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Vl(o,!1,!1),n.texture.minFilter=Wt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=$1());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ci||e.mapping===Yi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ro(s),Bf),Z1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Vl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function $1(){return ur("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Te={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},ri={basic:{uniforms:hn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:hn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:hn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:hn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:hn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new ke(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:hn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:hn([Te.points,Te.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:hn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:hn([Te.common,Te.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:hn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:hn([Te.sprite,Te.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:hn([Te.common,Te.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:hn([Te.lights,Te.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};ri.physical={uniforms:hn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var kl={r:0,b:0,g:0},j1=new Ze,sp=new $e;sp.set(-1,0,0,0,1,0,0,0,1);function Q1(i,e,t,n,s,r){let o=new ke(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function x(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){let _=b.mapping;(_===Ci||_===Yi||_===xo||_===yo)&&E.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(E):b=e.get(b)}return b}function m(E){let b=E.background,_=f.get(E);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(E,_));let T=E.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==T){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new Fh(i)),_.renderTarget=p.fromTexture(b,T,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=T}return _.renderTarget.texture}function g(E){let b=!1,_=x(E);_===null?w(o,a):_&&_.isColor&&(w(_,1),b=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(E,b){let _=x(b);_&&_.isCubeTexture?(c===void 0&&(c=new ft(new Mi(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:_s(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(j1.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(sp),c.material.toneMapped=tt.getTransfer(_.colorSpace)!==gt,(h!==_||u!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ft(new Hi(2,2),new pn({name:"BackgroundMaterial",uniforms:_s(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=tt.getTransfer(_.colorSpace)!==gt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function w(E,b){E.getRGB(kl,Ph(i)),t.buffers.color.setClear(kl.r,kl.g,kl.b,b,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(E,b=1){o.set(E),a=b,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,w(o,a)},render:g,addToRenderList:M,dispose:v}}function e_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(F,k,N,O,W){let $=!1,V=u(F,O,N,k);r!==V&&(r=V,c(r.object)),$=f(F,O,N,W),$&&p(F,O,N,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,v(F,k,N,O),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function u(F,k,N,O){let W=O.wireframe===!0,$=n[k.id];$===void 0&&($={},n[k.id]=$);let V=F.isInstancedMesh===!0?F.id:0,ee=$[V];ee===void 0&&(ee={},$[V]=ee);let K=ee[N.id];K===void 0&&(K={},ee[N.id]=K);let ne=K[W];return ne===void 0&&(ne=d(l()),K[W]=ne),ne}function d(F){let k=[],N=[],O=[];for(let W=0;W<t;W++)k[W]=0,N[W]=0,O[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:N,attributeDivisors:O,object:F,attributes:{},index:null}}function f(F,k,N,O){let W=r.attributes,$=k.attributes,V=0,ee=N.getAttributes();for(let K in ee)if(ee[K].location>=0){let me=W[K],Ae=$[K];if(Ae===void 0&&(K==="instanceMatrix"&&F.instanceMatrix&&(Ae=F.instanceMatrix),K==="instanceColor"&&F.instanceColor&&(Ae=F.instanceColor)),me===void 0||me.attribute!==Ae||Ae&&me.data!==Ae.data)return!0;V++}return r.attributesNum!==V||r.index!==O}function p(F,k,N,O){let W={},$=k.attributes,V=0,ee=N.getAttributes();for(let K in ee)if(ee[K].location>=0){let me=$[K];me===void 0&&(K==="instanceMatrix"&&F.instanceMatrix&&(me=F.instanceMatrix),K==="instanceColor"&&F.instanceColor&&(me=F.instanceColor));let Ae={};Ae.attribute=me,me&&me.data&&(Ae.data=me.data),W[K]=Ae,V++}r.attributes=W,r.attributesNum=V,r.index=O}function x(){let F=r.newAttributes;for(let k=0,N=F.length;k<N;k++)F[k]=0}function m(F){g(F,0)}function g(F,k){let N=r.newAttributes,O=r.enabledAttributes,W=r.attributeDivisors;N[F]=1,O[F]===0&&(i.enableVertexAttribArray(F),O[F]=1),W[F]!==k&&(i.vertexAttribDivisor(F,k),W[F]=k)}function M(){let F=r.newAttributes,k=r.enabledAttributes;for(let N=0,O=k.length;N<O;N++)k[N]!==F[N]&&(i.disableVertexAttribArray(N),k[N]=0)}function w(F,k,N,O,W,$,V){V===!0?i.vertexAttribIPointer(F,k,N,W,$):i.vertexAttribPointer(F,k,N,O,W,$)}function v(F,k,N,O){x();let W=O.attributes,$=N.getAttributes(),V=k.defaultAttributeValues;for(let ee in $){let K=$[ee];if(K.location>=0){let ne=W[ee];if(ne===void 0&&(ee==="instanceMatrix"&&F.instanceMatrix&&(ne=F.instanceMatrix),ee==="instanceColor"&&F.instanceColor&&(ne=F.instanceColor)),ne!==void 0){let me=ne.normalized,Ae=ne.itemSize,Je=e.get(ne);if(Je===void 0)continue;let Q=Je.buffer,ve=Je.type,Re=Je.bytesPerElement,Oe=ve===i.INT||ve===i.UNSIGNED_INT||ne.gpuType===el;if(ne.isInterleavedBufferAttribute){let _e=ne.data,Be=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,Ke=ne.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let De=0;De<K.locationSize;De++)g(K.location+De,_e.meshPerAttribute);F.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let De=0;De<K.locationSize;De++)m(K.location+De);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let De=0;De<K.locationSize;De++)w(K.location+De,Ae/K.locationSize,ve,me,Be*Re,(Ke+Ae/K.locationSize*De)*Re,Oe)}else{if(ne.isInstancedBufferAttribute){for(let _e=0;_e<K.locationSize;_e++)g(K.location+_e,ne.meshPerAttribute);F.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let _e=0;_e<K.locationSize;_e++)m(K.location+_e);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let _e=0;_e<K.locationSize;_e++)w(K.location+_e,Ae/K.locationSize,ve,me,Ae*Re,Ae/K.locationSize*_e*Re,Oe)}}else if(V!==void 0){let me=V[ee];if(me!==void 0)switch(me.length){case 2:i.vertexAttrib2fv(K.location,me);break;case 3:i.vertexAttrib3fv(K.location,me);break;case 4:i.vertexAttrib4fv(K.location,me);break;default:i.vertexAttrib1fv(K.location,me)}}}}M()}function E(){I();for(let F in n){let k=n[F];for(let N in k){let O=k[N];for(let W in O){let $=O[W];for(let V in $)h($[V].object),delete $[V];delete O[W]}}delete n[F]}}function b(F){if(n[F.id]===void 0)return;let k=n[F.id];for(let N in k){let O=k[N];for(let W in O){let $=O[W];for(let V in $)h($[V].object),delete $[V];delete O[W]}}delete n[F.id]}function _(F){for(let k in n){let N=n[k];for(let O in N){let W=N[O];if(W[F.id]===void 0)continue;let $=W[F.id];for(let V in $)h($[V].object),delete $[V];delete W[F.id]}}}function T(F){for(let k in n){let N=n[k],O=F.isInstancedMesh===!0?F.id:0,W=N[O];if(W!==void 0){for(let $ in W){let V=W[$];for(let ee in V)h(V[ee].object),delete V[ee];delete W[$]}delete N[O],Object.keys(N).length===0&&delete n[k]}}}function I(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function t_(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function n_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Nn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let T=_===Wn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==yn&&_!==cn&&!T&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Fe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:v,maxSamples:E,samples:b}}function i_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Tn,a=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,w=M*4,v=g.clippingState||null;l.value=v,v=h(p,d,w,f);for(let E=0;E!==w;++E)v[E]=t[E];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,v=f;w!==x;++w,v+=4)o.copy(u[w]).applyMatrix4(M,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var kf=256,s_=3,r_=20,rp=256,op=16,o_=3,a_=new P,l_=new ke,hr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Gl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=a_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(l_));let m=new nr(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(kf,Ro(e))}_fromTexture(e,t){e.mapping===Ci||e.mapping===Yi?this._setSize(e.image.length===0?kf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Vl(e,!1,!1),n=Math.log2(e)-s_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=c_(),this._integrationMaterial=h_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/op);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-o_)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(rp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=u_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function c_(){return ur("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rp}u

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
	`)}function h_(){return ur("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:op}},`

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
	`)}function u_(){return ur("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${r_}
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
	`)}function d_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===xo||f===yo)if(e.has(d)){let p=e.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Lo(p.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===xo||f===yo,x=f===Ci||f===Yi;if(p||x){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new hr(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let M=d.image;return p&&M&&M.height>0||x&&M&&l(M)?(n===null&&(n=new hr(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===xo?d.mapping=Ci:f===yo&&(d.mapping=Yi),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function f_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&In("WebGLRenderer: "+n+" extension not supported."),s}}}function p_(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let M=x!==null?x.count:m.count-1,w=m.count>=65535?Ys:qs,v=new w(Math.ceil(M/3)*6,1),E=v.array;if(x!==null){let _=x.array;g=x.version;for(let T=0,I=0;T<M;T+=3){let R=_[T+0],F=_[T+1],k=_[T+2];E[I++]=R,E[I++]=F,E[I++]=F,E[I++]=k,E[I++]=k,E[I++]=R}}else{g=m.version;for(let _=0,T=0;_<M;_+=3){let I=_+0,R=_+1,F=_+2;E[T++]=I,E[T++]=R,E[T++]=R,E[T++]=F,E[T++]=F,E[T++]=I}}v.version=g;let b=r.get(p);b&&e.remove(b),r.set(p,v)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function m_(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function g_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:We("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function __(i,e,t){let n=new WeakMap,s=new dt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let I=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],w=0;f===!0&&(w=1),p===!0&&(w=2),x===!0&&(w=3);let v=a.attributes.position.count*w,E=1;v>e.maxTextureSize&&(E=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let b=new Float32Array(v*E*4*u),_=new kr(b,v,E,u);_.type=cn,_.needsUpdate=!0;let T=w*4;for(let R=0;R<u;R++){let F=m[R],k=g[R],N=M[R],O=v*E*4*R;for(let W=0;W<F.count;W++){let $=W*T;f===!0&&(s.fromBufferAttribute(F,W),b[O+$+0]=s.x,b[O+$+1]=s.y,b[O+$+2]=s.z,b[O+$+3]=0),p===!0&&(s.fromBufferAttribute(k,W),b[O+$+4]=s.x,b[O+$+5]=s.y,b[O+$+6]=s.z,b[O+$+7]=0),x===!0&&(s.fromBufferAttribute(N,W),b[O+$+8]=s.x,b[O+$+9]=s.y,b[O+$+10]=s.z,b[O+$+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new se(v,E)},n.set(a,d),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function x_(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var y_={[ah]:"LINEAR_TONE_MAPPING",[lh]:"REINHARD_TONE_MAPPING",[ch]:"CINEON_TONE_MAPPING",[_o]:"ACES_FILMIC_TONE_MAPPING",[uh]:"AGX_TONE_MAPPING",[dh]:"NEUTRAL_TONE_MAPPING",[hh]:"CUSTOM_TONE_MAPPING"};function v_(i,e,t,n,s,r){let o=new fn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Rt;h.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new _t([0,2,0,0,2,0],2));let u=new Va({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ft(h,u),f=new Qn(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,M=null,w=[],v=!1,E=performance.now();this.setSize=function(b,_){o.setSize(b,_),a!==null&&a.setSize(b,_),l!==null&&l.setSize(b,_);for(let T=0;T<w.length;T++){let I=w[T];I.setSize&&I.setSize(b,_)}},this.setEffects=function(b){w=b,v=w.length>0&&w[0].isRenderPass===!0;let _=o.width,T=o.height;w.length>0&&a===null&&(a=new fn(_,T,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),l=new fn(_,T,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&w.some(R=>R.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&c===null&&(c=new vi(_,T),r===!0&&(c.format=ii,c.type=gs)),o.dispose(),o.depthTexture=I?c:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let R=0;R<w.length;R++){let F=w[R];F.setSize&&F.setSize(_,T),I&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(b,_){if(m||b.toneMapping===Dn&&w.length===0)return!1;if(M=_,_!==null){let T=_.width,I=_.height;(o.width!==T||o.height!==I)&&this.setSize(T,I)}return v===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=Dn,!0},this.hasRenderPass=function(){return v},this.end=function(b){b.toneMapping=g,m=!0;let _=performance.now(),T=(_-E)/1e3;E=_;let I=o,R=a;for(let F=0;F<w.length;F++){let k=w[F];k.enabled!==!1&&(k.render(b,R,I,T),k.needsSwap!==!1&&(I=R,R=R===a?l:a))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,u.defines={},tt.getTransfer(p)===gt&&(u.defines.SRGB_TRANSFER="");let F=y_[x];F&&(u.defines[F]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(M),b.render(d,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var ap=new Xt,lp=new vi(1,1),cp=new Zr(1),hp=new kr,up=new La,dp=new Jr,zf=[],Gf=[],Vf=new Float32Array(16),Hf=new Float32Array(9),Wf=new Float32Array(4);function dr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=zf[s];if(r===void 0&&(r=new Float32Array(s),zf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Wl(i,e){let t=Gf[e];t===void 0&&(t=new Int32Array(e),Gf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function M_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function S_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2fv(this.addr,e),Yt(t,e)}}function b_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;i.uniform3fv(this.addr,e),Yt(t,e)}}function T_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4fv(this.addr,e),Yt(t,e)}}function w_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;Wf.set(n),i.uniformMatrix2fv(this.addr,!1,Wf),Yt(t,n)}}function A_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;Hf.set(n),i.uniformMatrix3fv(this.addr,!1,Hf),Yt(t,n)}}function E_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;Vf.set(n),i.uniformMatrix4fv(this.addr,!1,Vf),Yt(t,n)}}function R_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function C_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2iv(this.addr,e),Yt(t,e)}}function P_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3iv(this.addr,e),Yt(t,e)}}function I_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4iv(this.addr,e),Yt(t,e)}}function L_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function D_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2uiv(this.addr,e),Yt(t,e)}}function N_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3uiv(this.addr,e),Yt(t,e)}}function U_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4uiv(this.addr,e),Yt(t,e)}}function Xl(i){return i.version===0&&(i.compareFunction=bh,i.needsUpdate=!0),i}function F_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Xl(lp):r=ap,t.setTexture2D(e||r,s)}function O_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||up,s)}function B_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Xl(cp):r=dp,t.setTextureCube(e||r,s)}function k_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||hp,s)}function z_(i){switch(i){case 5126:return M_;case 35664:return S_;case 35665:return b_;case 35666:return T_;case 35674:return w_;case 35675:return A_;case 35676:return E_;case 5124:case 35670:return R_;case 35667:case 35671:return C_;case 35668:case 35672:return P_;case 35669:case 35673:return I_;case 5125:return L_;case 36294:return D_;case 36295:return N_;case 36296:return U_;case 35678:case 36198:case 36298:case 36306:case 35682:return F_;case 35679:case 36299:case 36307:return O_;case 35680:case 36300:case 36308:case 36293:return B_;case 36289:case 36303:case 36311:case 36292:return k_}}function G_(i,e){i.uniform1fv(this.addr,e)}function V_(i,e){let t=dr(e,this.size,2);i.uniform2fv(this.addr,t)}function H_(i,e){let t=dr(e,this.size,3);i.uniform3fv(this.addr,t)}function W_(i,e){let t=dr(e,this.size,4);i.uniform4fv(this.addr,t)}function X_(i,e){let t=dr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function q_(i,e){let t=dr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Y_(i,e){let t=dr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function J_(i,e){i.uniform1iv(this.addr,e)}function K_(i,e){i.uniform2iv(this.addr,e)}function Z_(i,e){i.uniform3iv(this.addr,e)}function $_(i,e){i.uniform4iv(this.addr,e)}function j_(i,e){i.uniform1uiv(this.addr,e)}function Q_(i,e){i.uniform2uiv(this.addr,e)}function e2(i,e){i.uniform3uiv(this.addr,e)}function t2(i,e){i.uniform4uiv(this.addr,e)}function n2(i,e,t){let n=this.cache,s=e.length,r=Wl(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Xl(lp):o=ap;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function i2(i,e,t){let n=this.cache,s=e.length,r=Wl(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||up,r[o])}function s2(i,e,t){let n=this.cache,s=e.length,r=Wl(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Xl(cp):o=dp;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function r2(i,e,t){let n=this.cache,s=e.length,r=Wl(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||hp,r[o])}function o2(i){switch(i){case 5126:return G_;case 35664:return V_;case 35665:return H_;case 35666:return W_;case 35674:return X_;case 35675:return q_;case 35676:return Y_;case 5124:case 35670:return J_;case 35667:case 35671:return K_;case 35668:case 35672:return Z_;case 35669:case 35673:return $_;case 5125:return j_;case 36294:return Q_;case 36295:return e2;case 36296:return t2;case 35678:case 36198:case 36298:case 36306:case 35682:return n2;case 35679:case 36299:case 36307:return i2;case 35680:case 36300:case 36308:case 36293:return s2;case 36289:case 36303:case 36311:case 36292:return r2}}var Oh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=z_(t.type)}},Bh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=o2(t.type)}},kh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Nh=/(\w+)(\])?(\[|\.)?/g;function Xf(i,e){i.seq.push(e),i.map[e.id]=e}function a2(i,e,t){let n=i.name,s=n.length;for(Nh.lastIndex=0;;){let r=Nh.exec(n),o=Nh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Xf(t,c===void 0?new Oh(a,i,e):new Bh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new kh(a),Xf(t,u)),t=u}}}var cr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);a2(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function qf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var l2=37297,c2=0;function h2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Yf=new $e;function u2(i){tt._getMatrix(Yf,tt.workingColorSpace,i);let e=`mat3( ${Yf.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case Or:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Jf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+h2(i.getShaderSource(e),a)}else return r}function d2(i,e){let t=u2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var f2={[ah]:"Linear",[lh]:"Reinhard",[ch]:"Cineon",[_o]:"ACESFilmic",[uh]:"AgX",[dh]:"Neutral",[hh]:"Custom"};function p2(i,e){let t=f2[e];return t===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var zl=new P;function m2(){tt.getLuminanceCoefficients(zl);let i=zl.x.toFixed(4),e=zl.y.toFixed(4),t=zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function g2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Io).join(`
`)}function _2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function x2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Io(i){return i!==""}function Kf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Zf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var y2=/^[ \t]*#include +<([\w\d./]+)>/gm;function zh(i){return i.replace(y2,v2)}function v2(i,e){let t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return zh(t)}var M2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $f(i){return i.replace(M2,S2)}function S2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jf(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var b2={[go]:"SHADOWMAP_TYPE_PCF",[ir]:"SHADOWMAP_TYPE_VSM"};function T2(i){return b2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var w2={[Yi]:"ENVMAP_MODE_REFRACTION"};function A2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":w2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var E2={[oh]:"ENVMAP_BLENDING_MULTIPLY",[ff]:"ENVMAP_BLENDING_MIX",[pf]:"ENVMAP_BLENDING_ADD"};function R2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":E2[i.combine]||"ENVMAP_BLENDING_NONE"}function C2(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=T2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=A2(t),u=R2(t),d=g2(t),f=_2(r),p=s.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Io).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Io).join(`
`),m.length>0&&(m+=`
`)):(x=[jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Io).join(`
`),m=[jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Dn?"#define TONE_MAPPING":"",t.toneMapping!==Dn?rt.tonemapping_pars_fragment:"",t.toneMapping!==Dn?p2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,d2("linearToOutputTexel",t.outputColorSpace),m2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Io).join(`
`)),o=zh(o),o=Kf(o,t),o=Zf(o,t),a=zh(a),a=Kf(a,t),a=Zf(a,t),o=$f(o),a=$f(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=g+x+o,w=g+m+a,v=qf(s,s.VERTEX_SHADER,M),E=qf(s,s.FRAGMENT_SHADER,w);s.attachShader(p,v),s.attachShader(p,E),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(R){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(p)||"",k=s.getShaderInfoLog(v)||"",N=s.getShaderInfoLog(E)||"",O=F.trim(),W=k.trim(),$=N.trim(),V=!0,ee=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,E);else{let K=Jf(s,v,"vertex"),ne=Jf(s,E,"fragment");We("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+K+`
`+ne)}else O!==""?Fe("WebGLProgram: Program Info Log:",O):(W===""||$==="")&&(ee=!1);ee&&(R.diagnostics={runnable:V,programLog:O,vertexShader:{log:W,prefix:x},fragmentShader:{log:$,prefix:m}})}s.deleteShader(v),s.deleteShader(E),_=new cr(s,p),T=x2(s,p)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let T;this.getAttributes=function(){return T===void 0&&b(this),T};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,l2)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=c2++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=E,this}var P2=0,Gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Vh(e),t.set(e,n)),n}},Vh=class{constructor(e){this.id=P2++,this.code=e,this.usedTimes=0}};function I2(i){return i===Ji||i===wo||i===Ao}function L2(i,e,t,n,s,r){let o=new zr,a=new Gh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,T,I,R,F,k){let N=R.fog,O=F.geometry,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,V=e.get(_.envMap||W,$),ee=d[_.type],K=n.precision;_.precision!==null&&(K=n.getMaxPrecision(_.precision),K!==_.precision&&Fe("WebGLProgram.getParameters:",_.precision,"not supported, using",K,"instead."));let ne=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,me=ne!==void 0?ne.length:0,Ae=0;O.morphAttributes.position!==void 0&&(Ae=1),O.morphAttributes.normal!==void 0&&(Ae=2),O.morphAttributes.color!==void 0&&(Ae=3);let Je,Q,ve,Re;if(ee){let be=ri[ee];Je=be.vertexShader,Q=be.fragmentShader}else{Je=_.vertexShader,Q=_.fragmentShader;let be=a.getVertexShaderStage(_),st=a.getFragmentShaderStage(_);a.update(_,be,st),ve=be.id,Re=st.id}let Oe=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),Be=F.isInstancedMesh===!0,Ke=F.isBatchedMesh===!0,De=!!_.map,ze=!!_.matcap,nt=!!V,te=nt&&V.isPMREMTexture===!0,pe=!!_.aoMap,de=!!_.lightMap,Ee=!!_.bumpMap&&_.wireframe===!1,he=!!_.normalMap,He=!!_.displacementMap,Pe=!!_.emissiveMap,ot=!!_.metalnessMap,it=!!_.roughnessMap,ht=_.anisotropy>0,L=_.clearcoat>0,Ct=_.diffuseRoughness>0,Qe=_.dispersion>0,xt=_.retroreflectivity>0,fe=_.iridescence>0,wt=_.sheen>0,X=_.transmission>0,le=ht&&!!_.anisotropyMap,A=L&&!!_.clearcoatMap,y=L&&!!_.clearcoatNormalMap,U=L&&!!_.clearcoatRoughnessMap,B=Ct&&!!_.diffuseRoughnessMap,G=fe&&!!_.iridescenceMap,ie=fe&&!!_.iridescenceThicknessMap,ae=wt&&!!_.sheenColorMap,q=wt&&!!_.sheenRoughnessMap,J=!!_.specularMap,ce=!!_.specularColorMap,Se=!!_.specularIntensityMap,C=X&&!!_.transmissionMap,Z=X&&!!_.thicknessMap,re=!!_.gradientMap,ue=!!_.alphaMap,ge=_.alphaTest>0,Me=!!_.alphaHash,Xe=!!_.extensions,oe=Dn;_.toneMapped&&(Oe===null||Oe.isXRRenderTarget===!0)&&(oe=i.toneMapping);let et=te?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ue={shaderID:ee,shaderType:_.type,shaderName:_.name,vertexShader:Je,fragmentShader:Q,defines:_.defines,customVertexShaderID:ve,customFragmentShaderID:Re,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:K,batching:Ke,batchingColor:Ke&&F._colorsTexture!==null,instancing:Be,instancingColor:Be&&F.instanceColor!==null,instancingMorph:Be&&F.morphTexture!==null,outputColorSpace:Oe===null?i.outputColorSpace:Oe.isXRRenderTarget===!0?Oe.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:De,matcap:ze,envMap:nt,envMapMode:nt&&V.mapping,envMapPMREM:te,envMapMaxLod:te?et.length-1:null,envMapSize:te?et[0].width:null,aoMap:pe,lightMap:de,bumpMap:Ee,normalMap:he,displacementMap:He,emissiveMap:Pe,normalMapObjectSpace:he&&_.normalMapType===xf,normalMapTangentSpace:he&&_.normalMapType===Ol,packedNormalMap:he&&_.normalMapType===Ol&&I2(_.normalMap.format),metalnessMap:ot,roughnessMap:it,anisotropy:ht,anisotropyMap:le,clearcoat:L,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:U,diffuseRoughness:Ct,diffuseRoughnessMap:B,dispersion:Qe,retroreflection:xt,iridescence:fe,iridescenceMap:G,iridescenceThicknessMap:ie,sheen:wt,sheenColorMap:ae,sheenRoughnessMap:q,specularMap:J,specularColorMap:ce,specularIntensityMap:Se,transmission:X,transmissionMap:C,thicknessMap:Z,gradientMap:re,opaque:_.transparent===!1&&_.blending===sr&&_.alphaToCoverage===!1,alphaMap:ue,alphaTest:ge,alphaHash:Me,combine:_.combine,mapUv:De&&f(_.map.channel),aoMapUv:pe&&f(_.aoMap.channel),lightMapUv:de&&f(_.lightMap.channel),bumpMapUv:Ee&&f(_.bumpMap.channel),normalMapUv:he&&f(_.normalMap.channel),displacementMapUv:He&&f(_.displacementMap.channel),emissiveMapUv:Pe&&f(_.emissiveMap.channel),metalnessMapUv:ot&&f(_.metalnessMap.channel),roughnessMapUv:it&&f(_.roughnessMap.channel),anisotropyMapUv:le&&f(_.anisotropyMap.channel),clearcoatMapUv:A&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:B&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:G&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:q&&f(_.sheenRoughnessMap.channel),specularMapUv:J&&f(_.specularMap.channel),specularColorMapUv:ce&&f(_.specularColorMap.channel),specularIntensityMapUv:Se&&f(_.specularIntensityMap.channel),transmissionMapUv:C&&f(_.transmissionMap.channel),thicknessMapUv:Z&&f(_.thicknessMap.channel),alphaMapUv:ue&&f(_.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(he||ht),vertexNormals:!!O.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!O.attributes.uv&&(De||ue),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||O.attributes.normal===void 0&&he===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_e,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Ae,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:De&&_.map.isVideoTexture===!0&&tt.getTransfer(_.map.colorSpace)===gt,decodeVideoTextureEmissive:Pe&&_.emissiveMap.isVideoTexture===!0&&tt.getTransfer(_.emissiveMap.colorSpace)===gt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===vt,flipSided:_.side===Qt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Xe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&_.extensions.multiDraw===!0||Ke)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function x(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)T.push(I),T.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(m(T,_),g(T,_)),T.push(_.customProgramCacheKey),T.join()}function m(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function g(_,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function M(_){let T=d[_.type],I;if(T){let R=ri[T];I=Co.clone(R.uniforms)}else I=_.uniforms;return I}function w(_,T){let I=h.get(T);return I!==void 0?++I.usedTimes:(I=new C2(i,T,_,s),c.push(I),h.set(T,I)),I}function v(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){a.remove(_)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:M,acquireProgram:w,releaseProgram:v,releaseShaderCache:E,programs:c,dispose:b}}function D2(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function N2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Qf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ep(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,x,m,g){let M=i[e];return M===void 0?(M={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},i[e]=M):(M.id=d.id,M.object=d,M.geometry=f,M.material=p,M.materialVariant=o(d),M.groupOrder=x,M.renderOrder=d.renderOrder,M.z=m,M.group=g),e++,M}function l(d,f,p,x,m,g,M){M.reversedDepth===!0&&(m=-m);let w=a(d,f,p,x,m,g);p.transmission>0?n.push(w):p.transparent===!0?s.push(w):t.push(w)}function c(d,f,p,x,m,g){let M=a(d,f,p,x,m,g);p.transmission>0?n.unshift(M):p.transparent===!0?s.unshift(M):t.unshift(M)}function h(d,f){t.length>1&&t.sort(d||N2),n.length>1&&n.sort(f||Qf),s.length>1&&s.sort(f||Qf)}function u(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function U2(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new ep,i.set(n,[o])):s>=r.length?(o=new ep,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function F2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new ke};break;case"SpotLight":t={position:new P,direction:new P,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function O2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var B2=0;function k2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function z2(i){let e=new F2,t=O2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new Ze,o=new Ze;function a(c){let h=0,u=0,d=0,f=0,p=0,x=0,m=0,g=0,M=0,w=0,v=0,E=0,b=0,_=0,T=0,I=0;c.sort(k2);for(let F=0,k=c.length;F<k;F++){let N=c[F],O=N.color,W=N.intensity,$=N.distance,V=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Ji?V=N.shadow.map.texture:V=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=O.r*W,u+=O.g*W,d+=O.b*W;else if(N.isSunLight){let ee=e.get(N);if(ee.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let K=N.shadow,ne=t.get(N);ne.shadowIntensity=K.intensity,ne.shadowBias=K.bias,ne.shadowNormalBias=K.normalBias,ne.shadowRadius=K.radius,ne.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[p]=ne,n.sunShadowMap[p]=V;let me=K.getViewportCount();for(let Ae=0;Ae<me;Ae++)n.sunShadowMatrix[x+Ae]=K.getMatrix(Ae),n.sunShadowCascade[x+Ae]=K._cascadeData[Ae];x+=me,p++}n.sun[f]=ee,f++}else if(N.isDirectionalLight){let ee=e.get(N);if(ee.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let K=N.shadow,ne=t.get(N);ne.shadowIntensity=K.intensity,ne.shadowBias=K.bias,ne.shadowNormalBias=K.normalBias,ne.shadowRadius=K.radius,ne.shadowMapSize=K.mapSize,n.directionalShadow[m]=ne,n.directionalShadowMap[m]=V,n.directionalShadowMatrix[m]=N.shadow.matrix,E++}n.directional[m]=ee,m++}else if(N.isSpotLight){let ee=e.get(N);ee.position.setFromMatrixPosition(N.matrixWorld),ee.color.copy(O).multiplyScalar(W),ee.distance=$,ee.coneCos=Math.cos(N.angle),ee.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),ee.decay=N.decay,n.spot[M]=ee;let K=N.shadow;if(N.map&&(n.spotLightMap[T]=N.map,T++,K.updateMatrices(N),N.castShadow&&I++),n.spotLightMatrix[M]=K.matrix,N.castShadow){let ne=t.get(N);ne.shadowIntensity=K.intensity,ne.shadowBias=K.bias,ne.shadowNormalBias=K.normalBias,ne.shadowRadius=K.radius,ne.shadowMapSize=K.mapSize,n.spotShadow[M]=ne,n.spotShadowMap[M]=V,_++}M++}else if(N.isRectAreaLight){let ee=e.get(N);ee.color.copy(O).multiplyScalar(W),ee.halfWidth.set(N.width*.5,0,0),ee.halfHeight.set(0,N.height*.5,0),n.rectArea[w]=ee,w++}else if(N.isPointLight){let ee=e.get(N);if(ee.color.copy(N.color).multiplyScalar(N.intensity),ee.distance=N.distance,ee.decay=N.decay,N.castShadow){let K=N.shadow,ne=t.get(N);ne.shadowIntensity=K.intensity,ne.shadowBias=K.bias,ne.shadowNormalBias=K.normalBias,ne.shadowRadius=K.radius,ne.shadowMapSize=K.mapSize,ne.shadowCameraNear=K.camera.near,ne.shadowCameraFar=K.camera.far,n.pointShadow[g]=ne,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=N.shadow.matrix,b++}n.point[g]=ee,g++}else if(N.isHemisphereLight){let ee=e.get(N);ee.skyColor.copy(N.color).multiplyScalar(W),ee.groundColor.copy(N.groundColor).multiplyScalar(W),n.hemi[v]=ee,v++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==M||R.rectAreaLength!==w||R.hemiLength!==v||R.numSunShadows!==p||R.numDirectionalShadows!==E||R.numPointShadows!==b||R.numSpotShadows!==_||R.numSpotMaps!==T)&&(n.sun.length=f,n.directional.length=m,n.spot.length=M,n.rectArea.length=w,n.point.length=g,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+T-I,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=I,R.sunLength=f,R.directionalLength=m,R.pointLength=g,R.spotLength=M,R.rectAreaLength=w,R.hemiLength=v,R.numSunShadows=p,R.numDirectionalShadows=E,R.numPointShadows=b,R.numSpotShadows=_,R.numSpotMaps=T,n.version=B2++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let M=0,w=c.length;M<w;M++){let v=c[M];if(v.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(g),u++}else if(v.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),d++}else if(v.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function tp(i){let e=new z2(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function G2(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new tp(i),e.set(s,[a])):r>=o.length?(a=new tp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var V2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H2=`uniform sampler2D shadow_pass;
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
}`,W2=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],X2=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],np=new Ze,Po=new P,Uh=new P;function q2(i,e,t){let n=new Gi,s=new se,r=new se,o=new dt,a=new Ha,l=new Wa,c={},h=t.maxTextureSize,u={[ti]:Qt,[Qt]:ti,[vt]:vt},d=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:V2,fragmentShader:H2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Rt;p.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ft(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=go;let g=this.type;this.render=function(b,_,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Yd&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=go);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),k=i.state;k.setBlending(ps),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let N=g!==this.type;N&&_.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(W=>W.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,W=b.length;O<W;O++){let $=b[O],V=$.shadow;if(V===void 0){Fe("WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ee=V.getFrameExtents();s.multiply(ee),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,V.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=K,V.map===null||N===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===ir){if($.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new fn(s.x,s.y,{format:Ji,type:Wn,minFilter:Wt,magFilter:Wt,generateMipmaps:!1}),V.map.texture.name=$.name+".shadowMap",V.map.depthTexture=new vi(s.x,s.y,cn),V.map.depthTexture.name=$.name+".shadowMapDepth",V.map.depthTexture.format=$n,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Tt,V.map.depthTexture.magFilter=Tt}else $.isPointLight?(V.map=new Lo(s.x),V.map.depthTexture=new Zr(s.x,Hn)):(V.map=new fn(s.x,s.y),V.map.depthTexture=new vi(s.x,s.y,Hn)),V.map.depthTexture.name=$.name+".shadowMap",V.map.depthTexture.format=$n,this.type===go?(V.map.depthTexture.compareFunction=K?Sh:Mh,V.map.depthTexture.minFilter=Wt,V.map.depthTexture.magFilter=Wt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Tt,V.map.depthTexture.magFilter=Tt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let ne=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();$.isPointLight!==!0&&V.updateMatrices($,T);let me=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:T.layers;for(let Ae=0;Ae<ne;Ae++){let Je=V.getCamera(Ae);if($.isPointLight){let Q=V.camera,ve=V.matrix,Re=$.distance||Q.far;Re!==Q.far&&(Q.far=Re,Q.updateProjectionMatrix()),Po.setFromMatrixPosition($.matrixWorld),Q.position.copy(Po),Uh.copy(Q.position),Uh.add(W2[Ae]),Q.up.copy(X2[Ae]),Q.lookAt(Uh),Q.updateMatrixWorld(),ve.makeTranslation(-Po.x,-Po.y,-Po.z),np.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),V._frustum.setFromProjectionMatrix(np,Q.coordinateSystem,Q.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,Ae),i.clear();else{Ae===0&&(i.setRenderTarget(V.map),i.clear());let Q=V.getViewport(Ae);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),k.viewport(o)}n=V.getFrustum(Ae),v(_,T,Je,$,me,this.type)}V.isPointLightShadow!==!0&&this.type===ir&&M(V,T),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(I,R,F)};function M(b,_){let T=e.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new fn(s.x,s.y,{format:Ji,type:Wn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(_,null,T,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(_,null,T,f,x,null)}function w(b,_,T,I){let R=null,F=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(F!==void 0)R=F;else if(R=T.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let k=R.uuid,N=_.uuid,O=c[k];O===void 0&&(O={},c[k]=O);let W=O[N];W===void 0&&(W=R.clone(),O[N]=W,_.addEventListener("dispose",E)),R=W}if(R.visible=_.visible,R.wireframe=_.wireframe,I===ir?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:u[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let k=i.properties.get(R);k.light=T}return R}function v(b,_,T,I,R,F){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&F===ir)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let O=e.update(b),W=b.material;if(Array.isArray(W)){let $=O.groups;for(let V=0,ee=$.length;V<ee;V++){let K=$[V],ne=W[K.materialIndex];if(ne&&ne.visible){let me=w(b,ne,I,F);b.onBeforeShadow(i,b,_,T,O,me,K),i.renderBufferDirect(T,null,O,me,b,K),b.onAfterShadow(i,b,_,T,O,me,K)}}}else if(W.visible){let $=w(b,W,I,F);b.onBeforeShadow(i,b,_,T,O,$,null),i.renderBufferDirect(T,null,O,$,b,null),b.onAfterShadow(i,b,_,T,O,$,null)}}let N=b.children;for(let O=0,W=N.length;O<W;O++)v(N[O],_,T,I,R,F)}function E(b){b.target.removeEventListener("dispose",E);for(let T in c){let I=c[T],R=b.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function Y2(i,e){function t(){let C=!1,Z=new dt,re=null,ue=new dt(0,0,0,0);return{setMask:function(ge){re!==ge&&!C&&(i.colorMask(ge,ge,ge,ge),re=ge)},setLocked:function(ge){C=ge},setClear:function(ge,Me,Xe,oe,et){et===!0&&(ge*=oe,Me*=oe,Xe*=oe),Z.set(ge,Me,Xe,oe),ue.equals(Z)===!1&&(i.clearColor(ge,Me,Xe,oe),ue.copy(Z))},reset:function(){C=!1,re=null,ue.set(-1,0,0,0)}}}function n(){let C=!1,Z=!1,re=null,ue=null,ge=null;return{setReversed:function(Me){if(Z!==Me){let Xe=e.get("EXT_clip_control");Me?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),Z=Me;let oe=ge;ge=null,this.setClear(oe)}},getReversed:function(){return Z},setTest:function(Me){Me?_e(i.DEPTH_TEST):Be(i.DEPTH_TEST)},setMask:function(Me){re!==Me&&!C&&(i.depthMask(Me),re=Me)},setFunc:function(Me){if(Z&&(Me=Rf[Me]),ue!==Me){switch(Me){case ba:i.depthFunc(i.NEVER);break;case Ta:i.depthFunc(i.ALWAYS);break;case wa:i.depthFunc(i.LESS);break;case ks:i.depthFunc(i.LEQUAL);break;case Aa:i.depthFunc(i.EQUAL);break;case Ea:i.depthFunc(i.GEQUAL);break;case Ra:i.depthFunc(i.GREATER);break;case Ca:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ue=Me}},setLocked:function(Me){C=Me},setClear:function(Me){ge!==Me&&(ge=Me,Z&&(Me=1-Me),i.clearDepth(Me))},reset:function(){C=!1,re=null,ue=null,ge=null,Z=!1}}}function s(){let C=!1,Z=null,re=null,ue=null,ge=null,Me=null,Xe=null,oe=null,et=null;return{setTest:function(Ue){C||(Ue?_e(i.STENCIL_TEST):Be(i.STENCIL_TEST))},setMask:function(Ue){Z!==Ue&&!C&&(i.stencilMask(Ue),Z=Ue)},setFunc:function(Ue,be,st){(re!==Ue||ue!==be||ge!==st)&&(i.stencilFunc(Ue,be,st),re=Ue,ue=be,ge=st)},setOp:function(Ue,be,st){(Me!==Ue||Xe!==be||oe!==st)&&(i.stencilOp(Ue,be,st),Me=Ue,Xe=be,oe=st)},setLocked:function(Ue){C=Ue},setClear:function(Ue){et!==Ue&&(i.clearStencil(Ue),et=Ue)},reset:function(){C=!1,Z=null,re=null,ue=null,ge=null,Me=null,Xe=null,oe=null,et=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,M=null,w=null,v=null,E=null,b=null,_=null,T=new ke(0,0,0),I=0,R=!1,F=null,k=null,N=null,O=null,W=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,ee=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(K)[1]),V=ee>=1):K.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),V=ee>=2);let ne=null,me={},Ae=i.getParameter(i.SCISSOR_BOX),Je=i.getParameter(i.VIEWPORT),Q=new dt().fromArray(Ae),ve=new dt().fromArray(Je);function Re(C,Z,re,ue){let ge=new Uint8Array(4),Me=i.createTexture();i.bindTexture(C,Me),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<re;Xe++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,ue,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(Z+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return Me}let Oe={};Oe[i.TEXTURE_2D]=Re(i.TEXTURE_2D,i.TEXTURE_2D,1),Oe[i.TEXTURE_CUBE_MAP]=Re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Oe[i.TEXTURE_2D_ARRAY]=Re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Oe[i.TEXTURE_3D]=Re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_e(i.DEPTH_TEST),o.setFunc(ks),he(!1),He(eh),_e(i.CULL_FACE),de(ps);function _e(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Be(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function Ke(C,Z){return C===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===Z&&d[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),d[i.DRAW_FRAMEBUFFER]=Z,d[i.READ_FRAMEBUFFER]=Z,!0):d[C]===Z?!1:(i.bindFramebuffer(C,Z),d[C]=Z,!0)}function De(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),d[C]||null}function ze(C,Z){let re=p,ue=!1;if(C){re=f.get(Z),re===void 0&&(re=[],f.set(Z,re));let ge=C.textures;if(re.length!==ge.length||re[0]!==i.COLOR_ATTACHMENT0){for(let Me=0,Xe=ge.length;Me<Xe;Me++)re[Me]=i.COLOR_ATTACHMENT0+Me;re.length=ge.length,ue=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,ue=!0);ue&&i.drawBuffers(re)}function nt(C){return x!==C?(i.useProgram(C),x=C,!0):!1}let te={[ms]:i.FUNC_ADD,[Kd]:i.FUNC_SUBTRACT,[Zd]:i.FUNC_REVERSE_SUBTRACT};te[$d]=i.MIN,te[jd]=i.MAX;let pe={[Qd]:i.ZERO,[ef]:i.ONE,[tf]:i.SRC_COLOR,[sh]:i.SRC_ALPHA,[lf]:i.SRC_ALPHA_SATURATE,[of]:i.DST_COLOR,[sf]:i.DST_ALPHA,[nf]:i.ONE_MINUS_SRC_COLOR,[rh]:i.ONE_MINUS_SRC_ALPHA,[af]:i.ONE_MINUS_DST_COLOR,[rf]:i.ONE_MINUS_DST_ALPHA,[cf]:i.CONSTANT_COLOR,[hf]:i.ONE_MINUS_CONSTANT_COLOR,[uf]:i.CONSTANT_ALPHA,[df]:i.ONE_MINUS_CONSTANT_ALPHA};function de(C,Z,re,ue,ge,Me,Xe,oe,et,Ue){if(C===ps){m===!0&&(Be(i.BLEND),m=!1);return}if(m===!1&&(_e(i.BLEND),m=!0),C!==Jd){if(C!==g||Ue!==R){if((M!==ms||E!==ms)&&(i.blendEquation(i.FUNC_ADD),M=ms,E=ms),Ue)switch(C){case sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case th:i.blendFunc(i.ONE,i.ONE);break;case nh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ih:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:We("WebGLState: Invalid blending: ",C);break}else switch(C){case sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case th:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nh:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ih:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",C);break}w=null,v=null,b=null,_=null,T.set(0,0,0),I=0,g=C,R=Ue}return}ge=ge||Z,Me=Me||re,Xe=Xe||ue,(Z!==M||ge!==E)&&(i.blendEquationSeparate(te[Z],te[ge]),M=Z,E=ge),(re!==w||ue!==v||Me!==b||Xe!==_)&&(i.blendFuncSeparate(pe[re],pe[ue],pe[Me],pe[Xe]),w=re,v=ue,b=Me,_=Xe),(oe.equals(T)===!1||et!==I)&&(i.blendColor(oe.r,oe.g,oe.b,et),T.copy(oe),I=et),g=C,R=!1}function Ee(C,Z){C.side===vt?Be(i.CULL_FACE):_e(i.CULL_FACE);let re=C.side===Qt;Z&&(re=!re),he(re),C.blending===sr&&C.transparent===!1?de(ps):de(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),r.setMask(C.colorWrite);let ue=C.stencilWrite;a.setTest(ue),ue&&(a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),ot(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?_e(i.SAMPLE_ALPHA_TO_COVERAGE):Be(i.SAMPLE_ALPHA_TO_COVERAGE)}function he(C){F!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),F=C)}function He(C){C!==Xd?(_e(i.CULL_FACE),C!==k&&(C===eh?i.cullFace(i.BACK):C===qd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Be(i.CULL_FACE),k=C}function Pe(C){C!==N&&(V&&i.lineWidth(C),N=C)}function ot(C,Z,re){C?(_e(i.POLYGON_OFFSET_FILL),(O!==Z||W!==re)&&(O=Z,W=re,o.getReversed()&&(Z=-Z,re=-re),i.polygonOffset(Z,re))):Be(i.POLYGON_OFFSET_FILL)}function it(C){C?_e(i.SCISSOR_TEST):Be(i.SCISSOR_TEST)}function ht(C){C===void 0&&(C=i.TEXTURE0+$-1),ne!==C&&(i.activeTexture(C),ne=C)}function L(C,Z,re){re===void 0&&(ne===null?re=i.TEXTURE0+$-1:re=ne);let ue=me[re];ue===void 0&&(ue={type:void 0,texture:void 0},me[re]=ue),(ue.type!==C||ue.texture!==Z)&&(ne!==re&&(i.activeTexture(re),ne=re),i.bindTexture(C,Z||Oe[C]),ue.type=C,ue.texture=Z)}function Ct(){let C=me[ne];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Qe(){try{i.compressedTexImage2D(...arguments)}catch(C){We("WebGLState:",C)}}function xt(){try{i.compressedTexImage3D(...arguments)}catch(C){We("WebGLState:",C)}}function fe(){try{i.texSubImage2D(...arguments)}catch(C){We("WebGLState:",C)}}function wt(){try{i.texSubImage3D(...arguments)}catch(C){We("WebGLState:",C)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(C){We("WebGLState:",C)}}function le(){try{i.compressedTexSubImage3D(...arguments)}catch(C){We("WebGLState:",C)}}function A(){try{i.texStorage2D(...arguments)}catch(C){We("WebGLState:",C)}}function y(){try{i.texStorage3D(...arguments)}catch(C){We("WebGLState:",C)}}function U(){try{i.texImage2D(...arguments)}catch(C){We("WebGLState:",C)}}function B(){try{i.texImage3D(...arguments)}catch(C){We("WebGLState:",C)}}function G(C){return u[C]!==void 0?u[C]:i.getParameter(C)}function ie(C,Z){u[C]!==Z&&(i.pixelStorei(C,Z),u[C]=Z)}function ae(C){Q.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),Q.copy(C))}function q(C){ve.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),ve.copy(C))}function J(C,Z){let re=c.get(Z);re===void 0&&(re=new WeakMap,c.set(Z,re));let ue=re.get(C);ue===void 0&&(ue=i.getUniformBlockIndex(Z,C.name),i.uniformBlockBinding(Z,ue,ue),re.set(C,ue))}function ce(C,Z,re){let ge=c.get(Z).get(C);l[ge]!==re&&(i.bindBufferBase(i.UNIFORM_BUFFER,ge,re),l[ge]=re)}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},ne=null,me={},d={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,M=null,w=null,v=null,E=null,b=null,_=null,T=new ke(0,0,0),I=0,R=!1,F=null,k=null,N=null,O=null,W=null,Q.set(0,0,i.canvas.width,i.canvas.height),ve.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:_e,disable:Be,bindFramebuffer:Ke,getBoundFramebuffer:De,drawBuffers:ze,useProgram:nt,setBlending:de,setMaterial:Ee,setFlipSided:he,setCullFace:He,setLineWidth:Pe,setPolygonOffset:ot,setScissorTest:it,activeTexture:ht,bindTexture:L,unbindTexture:Ct,compressedTexImage2D:Qe,compressedTexImage3D:xt,texImage2D:U,texImage3D:B,pixelStorei:ie,getParameter:G,updateUBOMapping:J,uniformBlockBinding:ce,texStorage2D:A,texStorage3D:y,texSubImage2D:fe,texSubImage3D:wt,compressedTexSubImage2D:X,compressedTexSubImage3D:le,scissor:ae,viewport:q,reset:Se}}function J2(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,y){return m?new OffscreenCanvas(A,y):Vs("canvas")}function M(A,y,U){let B=1,G=le(A);if((G.width>U||G.height>U)&&(B=U/Math.max(G.width,G.height)),B<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ie=Math.floor(B*G.width),ae=Math.floor(B*G.height);d===void 0&&(d=g(ie,ae));let q=y?g(ie,ae):d;return q.width=ie,q.height=ae,q.getContext("2d").drawImage(A,0,0,ie,ae),Fe("WebGLRenderer: Texture has been resized from ("+G.width+"x"+G.height+") to ("+ie+"x"+ae+")."),q}else return"data"in A&&Fe("WebGLRenderer: Image in DataTexture is too big ("+G.width+"x"+G.height+")."),A;return A}function w(A){return A.type===cn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function v(A){i.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(A,y,U,B,G,ie=!1){if(A!==null){if(i[A]!==void 0)return i[A];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ae;B&&(ae=e.get("EXT_texture_norm16"),ae||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=y;if(y===i.RED&&(U===i.FLOAT&&(q=i.R32F),U===i.HALF_FLOAT&&(q=i.R16F),U===i.UNSIGNED_BYTE&&(q=i.R8),U===i.UNSIGNED_SHORT&&ae&&(q=ae.R16_EXT),U===i.SHORT&&ae&&(q=ae.R16_SNORM_EXT)),y===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(q=i.R8UI),U===i.UNSIGNED_SHORT&&(q=i.R16UI),U===i.UNSIGNED_INT&&(q=i.R32UI),U===i.BYTE&&(q=i.R8I),U===i.SHORT&&(q=i.R16I),U===i.INT&&(q=i.R32I)),y===i.RG&&(U===i.FLOAT&&(q=i.RG32F),U===i.HALF_FLOAT&&(q=i.RG16F),U===i.UNSIGNED_BYTE&&(q=i.RG8),U===i.UNSIGNED_SHORT&&ae&&(q=ae.RG16_EXT),U===i.SHORT&&ae&&(q=ae.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(q=i.RG8UI),U===i.UNSIGNED_SHORT&&(q=i.RG16UI),U===i.UNSIGNED_INT&&(q=i.RG32UI),U===i.BYTE&&(q=i.RG8I),U===i.SHORT&&(q=i.RG16I),U===i.INT&&(q=i.RG32I)),y===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(q=i.RGB8UI),U===i.UNSIGNED_SHORT&&(q=i.RGB16UI),U===i.UNSIGNED_INT&&(q=i.RGB32UI),U===i.BYTE&&(q=i.RGB8I),U===i.SHORT&&(q=i.RGB16I),U===i.INT&&(q=i.RGB32I)),y===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),U===i.UNSIGNED_INT&&(q=i.RGBA32UI),U===i.BYTE&&(q=i.RGBA8I),U===i.SHORT&&(q=i.RGBA16I),U===i.INT&&(q=i.RGBA32I)),y===i.RGB&&(U===i.UNSIGNED_SHORT&&ae&&(q=ae.RGB16_EXT),U===i.SHORT&&ae&&(q=ae.RGB16_SNORM_EXT),U===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),y===i.RGBA){let J=ie?Or:tt.getTransfer(G);U===i.FLOAT&&(q=i.RGBA32F),U===i.HALF_FLOAT&&(q=i.RGBA16F),U===i.UNSIGNED_BYTE&&(q=J===gt?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT&&ae&&(q=ae.RGBA16_EXT),U===i.SHORT&&ae&&(q=ae.RGBA16_SNORM_EXT),U===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function _(A,y){let U;return A?y===null||y===Hn||y===gs?U=i.DEPTH24_STENCIL8:y===cn?U=i.DEPTH32F_STENCIL8:y===or&&(U=i.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Hn||y===gs?U=i.DEPTH_COMPONENT24:y===cn?U=i.DEPTH_COMPONENT32F:y===or&&(U=i.DEPTH_COMPONENT16),U}function T(A,y){return w(A)===!0||A.isFramebufferTexture&&A.minFilter!==Tt&&A.minFilter!==Wt?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function I(A){let y=new WeakRef(A);n.get(A).__ref=y,p.add(y),x.register(A,y,y)}function R(A){let y=n.get(A).__ref;y!==void 0&&(p.delete(y),x.unregister(y))}function F(A){N(A.target)}function k(A){O(A.target)}function N(A){A.removeEventListener("dispose",F),R(A),$(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function O(A){A.removeEventListener("dispose",k),R(A),ee(A)}function W(){for(let A of p){let y=A.deref();y!==void 0&&(y.isRenderTarget===!0?O(y):N(y))}p.clear(),u.clear()}function $(A){let y=n.get(A);if(y.__webglInit===void 0)return;let U=A.source,B=f.get(U);if(B){let G=B[y.__cacheKey];G.usedTimes--,G.usedTimes===0&&V(A),Object.keys(B).length===0&&f.delete(U)}n.remove(A)}function V(A){let y=n.get(A);i.deleteTexture(y.__webglTexture);let U=A.source,B=f.get(U);delete B[y.__cacheKey],o.memory.textures--}function ee(A){let y=n.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();let U=A.depthTexture;if(U&&U.renderTarget===A&&N(U),A.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(y.__webglFramebuffer[G]))for(let ie=0;ie<y.__webglFramebuffer[G].length;ie++)i.deleteFramebuffer(y.__webglFramebuffer[G][ie]);else i.deleteFramebuffer(y.__webglFramebuffer[G]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[G])}else{if(Array.isArray(y.__webglFramebuffer))for(let G=0;G<y.__webglFramebuffer.length;G++)i.deleteFramebuffer(y.__webglFramebuffer[G]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let G=0;G<y.__webglColorRenderbuffer.length;G++)y.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[G]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let B=A.textures;for(let G=0,ie=B.length;G<ie;G++){let ae=n.get(B[G]);ae.__webglTexture&&(i.deleteTexture(ae.__webglTexture),o.memory.textures--),n.remove(B[G])}n.remove(A)}let K=0;function ne(){K=0}function me(){return K}function Ae(A){K=A}function Je(){let A=K;return A>=s.maxTextures&&Fe("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,A}function Q(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function ve(A,y){let U=n.get(A);if(A.isVideoTexture&&wt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&U.__version!==A.version){let B=A.image;if(B===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(B.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{de(U,A,y);return}}else A.isExternalTexture&&(U.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+y)}function Re(A,y){let U=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&U.__version!==A.version){de(U,A,y);return}else A.isExternalTexture&&(U.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+y)}function Oe(A,y){let U=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&U.__version!==A.version){de(U,A,y);return}t.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+y)}function _e(A,y){let U=n.get(A);if(A.version>0&&U.__version!==A.version){Ee(U,A,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+y)}let Be={[Zn]:i.REPEAT,[Cn]:i.CLAMP_TO_EDGE,[zs]:i.MIRRORED_REPEAT},Ke={[Tt]:i.NEAREST,[rr]:i.NEAREST_MIPMAP_NEAREST,[vo]:i.NEAREST_MIPMAP_LINEAR,[Wt]:i.LINEAR,[Qa]:i.LINEAR_MIPMAP_NEAREST,[ni]:i.LINEAR_MIPMAP_LINEAR},De={[vf]:i.NEVER,[bh]:i.ALWAYS,[Mf]:i.LESS,[Mh]:i.LEQUAL,[Sf]:i.EQUAL,[Sh]:i.GEQUAL,[bf]:i.GREATER,[Tf]:i.NOTEQUAL};function ze(A,y){let U=y.magFilter,B=y.minFilter;if(y.type===cn&&y.format!==$n&&y.format!==ii&&e.has("OES_texture_float_linear")===!1&&((U!==Tt||B!==Tt&&B!==rr)&&In("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),U=Tt,B=B!==Tt&&B!==Wt&&y.mipmaps.length>0?rr:Tt),i.texParameteri(A,i.TEXTURE_WRAP_S,Be[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Be[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Be[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Ke[U]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Ke[B]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,De[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Tt||y.minFilter!==vo&&y.minFilter!==ni||y.type===cn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function nt(A,y){let U=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",F),I(y));let B=y.source,G=f.get(B);G===void 0&&(G={},f.set(B,G));let ie=Q(y);if(ie!==A.__cacheKey){G[ie]===void 0&&(G[ie]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,U=!0),G[ie].usedTimes++;let ae=G[A.__cacheKey];ae!==void 0&&(G[A.__cacheKey].usedTimes--,ae.usedTimes===0&&V(y)),A.__cacheKey=ie,A.__webglTexture=G[ie].texture}return U}function te(A,y,U){return Math.floor(Math.floor(A/U)/y)}function pe(A,y,U,B){let ie=A.updateRanges;if(ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,U,B,y.data);else{ie.sort((Se,C)=>Se.start-C.start);let ae=0;for(let Se=1;Se<ie.length;Se++){let C=ie[ae],Z=ie[Se],re=C.start+C.count,ue=te(Z.start,y.width,4),ge=te(C.start,y.width,4);Z.start<=re+1&&ue===ge&&te(Z.start+Z.count-1,y.width,4)===ue?C.count=Math.max(C.count,Z.start+Z.count-C.start):(++ae,ie[ae]=Z)}ie.length=ae+1;let q=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Se=0,C=ie.length;Se<C;Se++){let Z=ie[Se],re=Math.floor(Z.start/4),ue=Math.ceil(Z.count/4),ge=re%y.width,Me=Math.floor(re/y.width),Xe=ue,oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me),t.texSubImage2D(i.TEXTURE_2D,0,ge,Me,Xe,oe,U,B,y.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce)}}function de(A,y,U){let B=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(B=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(B=i.TEXTURE_3D);let G=nt(A,y),ie=y.source;t.bindTexture(B,A.__webglTexture,i.TEXTURE0+U);let ae=n.get(ie);if(ie.version!==ae.__version||G===!0){if(t.activeTexture(i.TEXTURE0+U),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let oe=tt.getPrimaries(tt.workingColorSpace),et=y.colorSpace===Pi?null:tt.getPrimaries(y.colorSpace),Ue=y.colorSpace===Pi||oe===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let J=M(y.image,!1,s.maxTextureSize);J=X(y,J);let ce=r.convert(y.format,y.colorSpace),Se=r.convert(y.type),C=b(y.internalFormat,ce,Se,y.normalized,y.colorSpace,y.isVideoTexture);ze(B,y);let Z,re=y.mipmaps,ue=y.isVideoTexture!==!0,ge=ae.__version===void 0||G===!0,Me=ie.dataReady,Xe=T(y,J);if(y.isDepthTexture)C=_(y.format===ii,y.type),ge&&(ue?t.texStorage2D(i.TEXTURE_2D,1,C,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,C,J.width,J.height,0,ce,Se,null));else if(y.isDataTexture)if(re.length>0){ue&&ge&&t.texStorage2D(i.TEXTURE_2D,Xe,C,re[0].width,re[0].height);for(let oe=0,et=re.length;oe<et;oe++)Z=re[oe],ue?Me&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Z.width,Z.height,ce,Se,Z.data):t.texImage2D(i.TEXTURE_2D,oe,C,Z.width,Z.height,0,ce,Se,Z.data);y.generateMipmaps=!1}else ue?(ge&&t.texStorage2D(i.TEXTURE_2D,Xe,C,J.width,J.height),Me&&pe(y,J,ce,Se)):t.texImage2D(i.TEXTURE_2D,0,C,J.width,J.height,0,ce,Se,J.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ue&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,C,re[0].width,re[0].height,J.depth);for(let oe=0,et=re.length;oe<et;oe++)if(Z=re[oe],y.format!==Nn)if(ce!==null)if(ue){if(Me)if(y.layerUpdates.size>0){let Ue=Dh(Z.width,Z.height,y.format,y.type);for(let be of y.layerUpdates){let st=Z.data.subarray(be*Ue/Z.data.BYTES_PER_ELEMENT,(be+1)*Ue/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,be,Z.width,Z.height,1,ce,st)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Z.width,Z.height,J.depth,ce,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,C,Z.width,Z.height,J.depth,0,Z.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Z.width,Z.height,J.depth,ce,Se,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,C,Z.width,Z.height,J.depth,0,ce,Se,Z.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ue&&ge&&t.texStorage2D(i.TEXTURE_2D,Xe,C,re[0].width,re[0].height);for(let oe=0,et=re.length;oe<et;oe++)Z=re[oe],y.format!==Nn?ce!==null?ue?Me&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,Z.width,Z.height,ce,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,C,Z.width,Z.height,0,Z.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Me&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Z.width,Z.height,ce,Se,Z.data):t.texImage2D(i.TEXTURE_2D,oe,C,Z.width,Z.height,0,ce,Se,Z.data)}else if(y.isDataArrayTexture)if(ue){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,C,J.width,J.height,J.depth),Me)if(y.layerUpdates.size>0){let oe=Dh(J.width,J.height,y.format,y.type);for(let et of y.layerUpdates){let Ue=J.data.subarray(et*oe/J.data.BYTES_PER_ELEMENT,(et+1)*oe/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,J.width,J.height,1,ce,Se,Ue)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ce,Se,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,C,J.width,J.height,J.depth,0,ce,Se,J.data);else if(y.isData3DTexture)ue?(ge&&t.texStorage3D(i.TEXTURE_3D,Xe,C,J.width,J.height,J.depth),Me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ce,Se,J.data)):t.texImage3D(i.TEXTURE_3D,0,C,J.width,J.height,J.depth,0,ce,Se,J.data);else if(y.isFramebufferTexture){if(ge)if(ue)t.texStorage2D(i.TEXTURE_2D,Xe,C,J.width,J.height);else{let oe=J.width,et=J.height;for(let Ue=0;Ue<Xe;Ue++)t.texImage2D(i.TEXTURE_2D,Ue,C,oe,et,0,ce,Se,null),oe>>=1,et>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let oe=i.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==oe){oe.appendChild(J),u.add(y),oe.onpaint=st=>{let kt=st.changedElements;for(let Fn of u)kt.includes(Fn.image)&&(Fn.needsUpdate=!0)},oe.requestPaint();return}let et;try{et=oe.getElementImageDefaultSize(J)}catch(st){if(st.name!=="InvalidStateError")throw st;oe.requestPaint();return}let Ue=Math.ceil(et.width),be=Math.ceil(et.height);if(Ue===0||be===0)return;(ge||A.__width!==Ue||A.__height!==be)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ue,be,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Ue,A.__height=be),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Ue,height:be}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(re.length>0){if(ue&&ge){let oe=le(re[0]);t.texStorage2D(i.TEXTURE_2D,Xe,C,oe.width,oe.height)}for(let oe=0,et=re.length;oe<et;oe++)Z=re[oe],ue?Me&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,ce,Se,Z):t.texImage2D(i.TEXTURE_2D,oe,C,ce,Se,Z);y.generateMipmaps=!1}else if(ue){if(ge){let oe=le(J);t.texStorage2D(i.TEXTURE_2D,Xe,C,oe.width,oe.height)}Me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,Se,J)}else t.texImage2D(i.TEXTURE_2D,0,C,ce,Se,J);w(y)&&y.mipmapsAutoUpdate===!0&&v(B),ae.__version=ie.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Ee(A,y,U){if(y.image.length!==6)return;let B=nt(A,y),G=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+U);let ie=n.get(G);if(G.version!==ie.__version||B===!0){t.activeTexture(i.TEXTURE0+U);let ae=tt.getPrimaries(tt.workingColorSpace),q=y.colorSpace===Pi?null:tt.getPrimaries(y.colorSpace),J=y.colorSpace===Pi||ae===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ce=y.isCompressedTexture||y.image[0].isCompressedTexture,Se=y.image[0]&&y.image[0].isDataTexture,C=[];for(let be=0;be<6;be++)!ce&&!Se?C[be]=M(y.image[be],!0,s.maxCubemapSize):C[be]=Se?y.image[be].image:y.image[be],C[be]=X(y,C[be]);let Z=C[0],re=r.convert(y.format,y.colorSpace),ue=r.convert(y.type),ge=b(y.internalFormat,re,ue,y.normalized,y.colorSpace),Me=y.isVideoTexture!==!0,Xe=ie.__version===void 0||B===!0,oe=G.dataReady,et=T(y,Z);ze(i.TEXTURE_CUBE_MAP,y);let Ue;if(y.isDepthTexture){if(ge=_(y.format===ii,y.type),Xe)if(Me)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ge,Z.width,Z.height);else for(let be=0;be<6;be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ge,Z.width,Z.height,0,re,ue,null)}else if(ce){Me&&Xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,et,ge,Z.width,Z.height);for(let be=0;be<6;be++){Ue=C[be].mipmaps;for(let st=0;st<Ue.length;st++){let kt=Ue[st];y.format!==Nn?re!==null?Me?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,st,0,0,kt.width,kt.height,re,kt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,st,ge,kt.width,kt.height,0,kt.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,st,0,0,kt.width,kt.height,re,ue,kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,st,ge,kt.width,kt.height,0,re,ue,kt.data)}}}else{if(Ue=y.mipmaps,Me&&Xe){Ue.length>0&&et++;let be=le(C[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,et,ge,be.width,be.height)}for(let be=0;be<6;be++)if(Se){Me?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,C[be].width,C[be].height,re,ue,C[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ge,C[be].width,C[be].height,0,re,ue,C[be].data);for(let st=0;st<Ue.length;st++){let Fn=Ue[st].image[be].image;Me?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,st+1,0,0,Fn.width,Fn.height,re,ue,Fn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,st+1,ge,Fn.width,Fn.height,0,re,ue,Fn.data)}}else{Me?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,re,ue,C[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ge,re,ue,C[be]);for(let st=0;st<Ue.length;st++){let kt=Ue[st];Me?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,st+1,0,0,re,ue,kt.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,st+1,ge,re,ue,kt.image[be])}}}w(y)&&y.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),ie.__version=G.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function he(A,y,U,B,G,ie){let ae=r.convert(U.format,U.colorSpace),q=r.convert(U.type),J=b(U.internalFormat,ae,q,U.normalized,U.colorSpace),ce=n.get(y),Se=n.get(U);if(Se.__renderTarget=y,!ce.__hasExternalTextures){let C=Math.max(1,y.width>>ie),Z=Math.max(1,y.height>>ie);G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?t.texImage3D(G,ie,J,C,Z,y.depth,0,ae,q,null):t.texImage2D(G,ie,J,C,Z,0,ae,q,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),fe(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,B,G,Se.__webglTexture,0,xt(y)):(G===i.TEXTURE_2D||G>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&G<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,B,G,Se.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function He(A,y,U){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){let B=y.depthTexture,G=B&&B.isDepthTexture?B.type:null,ie=_(y.stencilBuffer,G),ae=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;fe(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt(y),ie,y.width,y.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt(y),ie,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ie,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,A)}else{let B=y.textures;for(let G=0;G<B.length;G++){let ie=B[G],ae=r.convert(ie.format,ie.colorSpace),q=r.convert(ie.type),J=b(ie.internalFormat,ae,q,ie.normalized,ie.colorSpace);fe(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt(y),J,y.width,y.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt(y),J,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,J,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(A,y,U){let B=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let G=n.get(y.depthTexture);G.__renderTarget=y;let ie=B?y.depthTexture.image[0]:y.depthTexture.image;(!G.__webglTexture||ie.width!==y.width||ie.height!==y.height)&&(ie.width=y.width,ie.height=y.height,y.depthTexture.needsUpdate=!0),B?_e(y.depthTexture,0):ve(y.depthTexture,0);let ae=G.__webglTexture,q=xt(y),J=B?i.TEXTURE_CUBE_MAP_POSITIVE_X+U:i.TEXTURE_2D,ce=y.depthTexture.format===ii?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===$n)fe(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,J,ae,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,ce,J,ae,0);else if(y.depthTexture.format===ii)fe(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,J,ae,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,ce,J,ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ot(A){let y=n.get(A),U=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let B=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),B){let G=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,B.removeEventListener("dispose",G)};B.addEventListener("dispose",G),y.__depthDisposeCallback=G}y.__boundDepthTexture=B}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(U)for(let B=0;B<6;B++)Pe(y.__webglFramebuffer[B],A,B);else A.texture.mipmaps.length>0?Pe(y.__webglFramebuffer[0],A,0):Pe(y.__webglFramebuffer,A,0);else if(U){y.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[B]),y.__webglDepthbuffer[B]===void 0)y.__webglDepthbuffer[B]=i.createRenderbuffer(),He(y.__webglDepthbuffer[B],A,!1);else{let G=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=y.__webglDepthbuffer[B];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,ie)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),He(y.__webglDepthbuffer,A,!1);else{let G=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function it(A,y,U){let B=n.get(A);y!==void 0&&he(B.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&ot(A)}function ht(A){let y=A.texture,U=n.get(A),B=n.get(y);A.addEventListener("dispose",k),I(A);let G=A.textures,ie=A.isWebGLCubeRenderTarget===!0,ae=G.length>1;if(ae||(B.__webglTexture===void 0&&(B.__webglTexture=i.createTexture()),B.__version=y.version,o.memory.textures++),ie){U.__webglFramebuffer=[];for(let q=0;q<6;q++)if(y.mipmaps.length>0){U.__webglFramebuffer[q]=[];for(let J=0;J<y.mipmaps.length;J++)U.__webglFramebuffer[q][J]=i.createFramebuffer()}else U.__webglFramebuffer[q]=i.createFramebuffer()}else{if(y.mipmaps.length>0){U.__webglFramebuffer=[];for(let q=0;q<y.mipmaps.length;q++)U.__webglFramebuffer[q]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(ae)for(let q=0,J=G.length;q<J;q++){let ce=n.get(G[q]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&fe(A)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let q=0;q<G.length;q++){let J=G[q];U.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[q]);let ce=r.convert(J.format,J.colorSpace),Se=r.convert(J.type),C=b(J.internalFormat,ce,Se,J.normalized,J.colorSpace,A.isXRRenderTarget===!0),Z=xt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,C,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,U.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),He(U.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture),ze(i.TEXTURE_CUBE_MAP,y);for(let q=0;q<6;q++)if(y.mipmaps.length>0)for(let J=0;J<y.mipmaps.length;J++)he(U.__webglFramebuffer[q][J],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,J);else he(U.__webglFramebuffer[q],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);w(y)?v(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(ae){for(let q=0,J=G.length;q<J;q++){let ce=G[q],Se=n.get(ce),C=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(C=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(C,Se.__webglTexture),ze(C,ce),he(U.__webglFramebuffer,A,ce,i.COLOR_ATTACHMENT0+q,C,0),w(ce)&&v(C)}t.unbindTexture()}else{let q=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(q=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(q,B.__webglTexture),ze(q,y),y.mipmaps.length>0)for(let J=0;J<y.mipmaps.length;J++)he(U.__webglFramebuffer[J],A,y,i.COLOR_ATTACHMENT0,q,J);else he(U.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,q,0);w(y)?v(q):y.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&ot(A)}function L(A){let y=A.textures;for(let U=0,B=y.length;U<B;U++){let G=y[U];if(w(G)&&G.mipmapsAutoUpdate===!0){let ie=E(A),ae=n.get(G).__webglTexture;t.bindTexture(ie,ae),v(ie),t.unbindTexture()}}}let Ct=[];function Qe(A){if(A.samples>0){if(fe(A)===!1){let y=A.textures,U=A.width,B=A.height,G=i.COLOR_BUFFER_BIT,ie=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=n.get(A),q=y.length>1;if(q)for(let ce=0;ce<y.length;ce++)t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let ce=0;ce<y.length;ce++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(G|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(G|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ae.__webglColorRenderbuffer[ce]);let Se=n.get(y[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Se,0)}i.blitFramebuffer(0,0,U,B,0,0,U,B,G,i.NEAREST),l===!0&&(Ct.length=0,Ct.push(i.COLOR_ATTACHMENT0+ce),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Ct.push(ie),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ct))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let ce=0;ce<y.length;ce++){t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,ae.__webglColorRenderbuffer[ce]);let Se=n.get(y[ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,Se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function xt(A){return Math.min(s.maxSamples,A.samples)}function fe(A){let y=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function wt(A){let y=o.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function X(A,y){let U=A.colorSpace,B=A.format,G=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||U!==jt&&U!==Pi&&(tt.getTransfer(U)===gt?(B!==Nn||G!==yn)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",U)),y}function le(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Je,this.resetTextureUnits=ne,this.getTextureUnits=me,this.setTextureUnits=Ae,this.setTexture2D=ve,this.setTexture2DArray=Re,this.setTexture3D=Oe,this.setTextureCube=_e,this.rebindTextures=it,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=he,this.useMultisampledRTT=fe,this.dispose=W}function K2(i,e){function t(n,s=Pi){let r,o=tt.getTransfer(s);if(n===yn)return i.UNSIGNED_BYTE;if(n===tl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_h)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ph)return i.BYTE;if(n===mh)return i.SHORT;if(n===or)return i.UNSIGNED_SHORT;if(n===el)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===cn)return i.FLOAT;if(n===Wn)return i.HALF_FLOAT;if(n===xh)return i.ALPHA;if(n===yh)return i.RGB;if(n===Nn)return i.RGBA;if(n===$n)return i.DEPTH_COMPONENT;if(n===ii)return i.DEPTH_STENCIL;if(n===il)return i.RED;if(n===sl)return i.RED_INTEGER;if(n===Ji)return i.RG;if(n===rl)return i.RG_INTEGER;if(n===ol)return i.RGBA_INTEGER;if(n===Mo||n===So||n===bo||n===To)if(o===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===al||n===ll||n===cl||n===hl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ul||n===dl||n===fl||n===pl||n===ml||n===wo||n===gl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ul||n===dl)return o===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===pl)return r.COMPRESSED_R11_EAC;if(n===ml)return r.COMPRESSED_SIGNED_R11_EAC;if(n===wo)return r.COMPRESSED_RG11_EAC;if(n===gl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_l||n===xl||n===yl||n===vl||n===Ml||n===Sl||n===bl||n===Tl||n===wl||n===Al||n===El||n===Rl||n===Cl||n===Pl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_l)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ml)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Al)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===El)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Il||n===Ll||n===Dl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Il)return o===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nl||n===Ul||n===Ao||n===Fl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Nl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ao)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Z2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$2=`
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

}`,Hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new $r(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pn({vertexShader:Z2,fragmentShader:$2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new Hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wh=class extends Vn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new Hh,g={},M=t.getContextAttributes(),w=null,v=null,E=[],b=[],_=new se,T=null,I=null,R=new Ft;R.viewport=new dt;let F=new Ft;F.viewport=new dt;let k=[R,F],N=new ja,O=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ve=E[Q];return ve===void 0&&(ve=new Xs,E[Q]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(Q){let ve=E[Q];return ve===void 0&&(ve=new Xs,E[Q]=ve),ve.getGripSpace()},this.getHand=function(Q){let ve=E[Q];return ve===void 0&&(ve=new Xs,E[Q]=ve),ve.getHandSpace()};function $(Q){let ve=b.indexOf(Q.inputSource);if(ve===-1)return;let Re=E[ve];Re!==void 0&&(Re.update(Q.inputSource,Q.frame,c||o),Re.dispatchEvent({type:Q.type,data:Q.inputSource}))}function V(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",ee);for(let Q=0;Q<E.length;Q++){let ve=b[Q];ve!==null&&(b[Q]=null,E[Q].disconnect(ve))}O=null,W=null,m.reset();for(let Q in g)delete g[Q];if(e.setRenderTarget(w),f=null,d=null,u=null,s=null,v=null,Je.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(_.width,_.height,!1),I!==null){let Q=I.camera;Q.fov=I.fov,Q.zoom=I.zoom,Q.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",V),s.addEventListener("inputsourceschange",ee),M.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Oe=null,_e=null;M.depth&&(_e=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=M.stencil?ii:$n,Oe=M.stencil?gs:Hn);let Be={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Be),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new fn(d.textureWidth,d.textureHeight,{format:Nn,type:yn,depthTexture:new vi(d.textureWidth,d.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Re={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Re),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new fn(f.framebufferWidth,f.framebufferHeight,{format:Nn,type:yn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Je.setContext(s),Je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ee(Q){for(let ve=0;ve<Q.removed.length;ve++){let Re=Q.removed[ve],Oe=b.indexOf(Re);Oe>=0&&(b[Oe]=null,E[Oe].disconnect(Re))}for(let ve=0;ve<Q.added.length;ve++){let Re=Q.added[ve],Oe=b.indexOf(Re);if(Oe===-1){for(let Be=0;Be<E.length;Be++)if(Be>=b.length){b.push(Re),Oe=Be;break}else if(b[Be]===null){b[Be]=Re,Oe=Be;break}if(Oe===-1)break}let _e=E[Oe];_e&&_e.connect(Re)}}function K(Q,ve){ve===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ve.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ve=Q.near,Re=Q.far;m.texture!==null&&(m.depthNear>0&&(ve=m.depthNear),m.depthFar>0&&(Re=m.depthFar)),N.near=F.near=R.near=ve,N.far=F.far=R.far=Re,(O!==N.near||W!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),O=N.near,W=N.far),N.layers.mask=Q.layers.mask|6,R.layers.mask=N.layers.mask&-5,F.layers.mask=N.layers.mask&-3;let Oe=Q.parent,_e=N.cameras;K(N,Oe);for(let Be=0;Be<_e.length;Be++)K(_e[Be],Oe);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&Q.isPerspectiveCamera&&(I={camera:Q,fov:Q.fov,zoom:Q.zoom}),ne(Q,N,Oe)};function ne(Q,ve,Re){Re===null?Q.matrix.copy(ve.matrixWorld):(Q.matrix.copy(Re.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ve.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ve.projectionMatrix),Q.projectionMatrixInverse.copy(ve.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=hs*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(Q){return g[Q]};let me=null;function Ae(Q,ve){if(h=ve.getViewerPose(c||o),p=ve,h!==null){let Re=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let Oe=!1;Re.length!==N.cameras.length&&(N.cameras.length=0,Oe=!0);for(let De=0;De<Re.length;De++){let ze=Re[De],nt=null;if(f!==null)nt=f.getViewport(ze);else{let pe=u.getViewSubImage(d,ze);nt=pe.viewport,De===0&&(e.setRenderTargetTextures(v,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(v))}let te=k[De];te===void 0&&(te=new Ft,te.layers.enable(De),te.viewport=new dt,k[De]=te),te.matrix.fromArray(ze.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(ze.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(nt.x,nt.y,nt.width,nt.height),De===0&&(N.matrix.copy(te.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Oe===!0&&N.cameras.push(te)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let De=u.getDepthInformation(Re[0]);De&&De.isValid&&De.texture&&m.init(De,s.renderState)}if(_e&&_e.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let De=0;De<Re.length;De++){let ze=Re[De].camera;if(ze){let nt=g[ze];nt||(nt=new $r,g[ze]=nt);let te=u.getCameraImage(ze);nt.sourceTexture=te}}}}for(let Re=0;Re<E.length;Re++){let Oe=b[Re],_e=E[Re];Oe!==null&&_e!==void 0&&_e.update(Oe,ve,c||o)}me&&me(Q,ve),ve.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ve}),p=null}let Je=new ip;Je.setAnimationLoop(Ae),this.setAnimationLoop=function(Q){me=Q},this.dispose=function(){}}},j2=new Ze,fp=new $e;fp.set(-1,0,0,0,1,0,0,0,1);function Q2(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Ph(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,M,w,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,M,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Qt&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Qt&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let M=e.get(g),w=M.envMap,v=M.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(j2.makeRotationFromEuler(v)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(fp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=w*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Qt&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let M=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ex(i,e,t,n){let s={},r={};function o(M,w){let v=w.program;n.uniformBlockBinding(M,v,s[M.id])}function a(M,w){let v=s[M.id];v===void 0&&(p(M),v=l(M),s[M.id]=v,M.addEventListener("dispose",m));let E=w.program;n.updateUBOMapping(M,E);let b=e.render.frame;r[M.id]!==b&&(c(M),r[M.id]=b)}function l(M){let w=i.createBuffer(),v=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,v,E),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(M){let w=s[M.id],v=M.uniforms,E=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let b=0,_=v.length;b<_;b++){let T=v[b];if(Array.isArray(T))for(let I=0,R=T.length;I<R;I++)h(T[I],b,I,E);else h(T,b,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,w,v,E){if(d(M,w,v,E)===!0){let b=M.__offset,_=M.value;if(Array.isArray(_)){let T=0;for(let I=0;I<_.length;I++){let R=_[I],F=x(R,!0);u(R,M.__data,T),T+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,M.__data)}}function u(M,w,v){typeof M=="number"||typeof M=="boolean"?w[v]=M:M.isMatrix3?(w[v]=M.elements[0],w[v+1]=M.elements[1],w[v+2]=M.elements[2],w[v+3]=0,w[v+4]=M.elements[3],w[v+5]=M.elements[4],w[v+6]=M.elements[5],w[v+7]=0,w[v+8]=M.elements[6],w[v+9]=M.elements[7],w[v+10]=M.elements[8],w[v+11]=0):ArrayBuffer.isView(M)?w.set(M.subarray(0,w.length-v),v):M.toArray(w,v)}function d(M,w,v,E){let b=M.value,_=w+"_"+v;if(Array.isArray(b)){E[_]===void 0&&(E[_]=[]);let T=E[_],I=!1;for(let R=0;R<b.length;R++)f(b[R],T,R)===!0&&(I=!0);return I}return f(b,E,_)}function f(M,w,v){if(w[v]===void 0)return typeof M=="number"||typeof M=="boolean"?w[v]=M:ArrayBuffer.isView(M)?w[v]=M.slice():w[v]=M.clone(),!0;{let E=w[v];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return w[v]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(E.equals(M)===!1)return E.copy(M),!0}}return!1}function p(M){let w=M.uniforms,v=0,E=16;for(let _=0,T=w.length;_<T;_++){let I=Array.isArray(w[_])?w[_]:[w[_]];for(let R=0,F=I.length;R<F;R++){let k=I[R],N=Array.isArray(k.value)?k.value:[k.value],O=Array.isArray(w[_])||Array.isArray(k.value),W=v;for(let V=0,ee=N.length;V<ee;V++){let K=N[V],ne=x(K,O),me=v%E,Ae=me%ne.boundary,Je=me+Ae;v+=Ae,Je!==0&&E-Je<ne.storage&&(v+=E-Je),V===0&&(W=v),v+=ne.storage}let $=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new $((v-W)/Float32Array.BYTES_PER_ELEMENT),k.__offset=W}}let b=v%E;return b>0&&(v+=E-b),M.__size=v,M.__cache={},this}function x(M,w){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=16,v.storage=48):M.isMatrix4?(v.boundary=16,v.storage=64):M.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(v.boundary=16,v.storage=M.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",M),w===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(M){let w=M.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:g}}var tx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),si=null;function nx(){return si===null&&(si=new Ks(tx,16,16,Ji,Wn),si.name="DFG_LUT",si.minFilter=Wt,si.magFilter=Wt,si.wrapS=Cn,si.wrapT=Cn,si.generateMipmaps=!1,si.needsUpdate=!0),si}var Hl=class{constructor(e={}){let{canvas:t=wf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=yn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=f,m=new Set([ol,rl,sl]),g=new Set([yn,Hn,or,gs,tl,nl]),M=new Uint32Array(4),w=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,b=null,_=[],T=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Dn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,F=!1,k=null,N=null,O=null,W=null;this._outputColorSpace=Et;let $=0,V=0,ee=null,K=-1,ne=null,me=new dt,Ae=new dt,Je=null,Q=new ke(0),ve=0,Re=t.width,Oe=t.height,_e=1,Be=null,Ke=null,De=new dt(0,0,Re,Oe),ze=new dt(0,0,Re,Oe),nt=!1,te=new Gi,pe=new Da,de=!1,Ee=!1,he=new Ze,He=new P,Pe=new dt,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function ht(){return ee===null?_e:1}let L=n;function Ct(S,D){return t.getContext(S,D)}let Qe,xt,fe,wt,X,le,A,y,U,B,G,ie,ae,q,J,ce,Se,C,Z,re,ue,ge,Me;try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",et,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",be,!1),L===null){let D="webgl2";if(L=Ct(D,S),L===null)throw Ct(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(S){throw t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",be,!1),We("WebGLRenderer: "+S.message),S}function Xe(){Qe=new f_(L),Qe.init(),ue=new K2(L,Qe),xt=new n_(L,Qe,e,ue),fe=new Y2(L,Qe),xt.reversedDepthBuffer&&d&&fe.buffers.depth.setReversed(!0),N=L.createFramebuffer(),O=L.createFramebuffer(),W=L.createFramebuffer(),wt=new g_(L),X=new D2,le=new J2(L,Qe,fe,X,xt,ue,wt),A=new d_(R),y=new mm(L),ge=new e_(L,y),U=new p_(L,y,wt,ge),B=new x_(L,U,y,ge,wt),C=new __(L,xt,le),J=new i_(X),G=new L2(R,A,Qe,xt,ge,J),ie=new Q2(R,X),ae=new U2,q=new G2(Qe),Se=new Q1(R,A,fe,B,p,l),ce=new q2(R,B,xt),Me=new ex(L,wt,xt,fe),Z=new t_(L,Qe,wt),re=new m_(L,Qe,wt),wt.programs=G.programs,R.capabilities=xt,R.extensions=Qe,R.properties=X,R.renderLists=ae,R.shadowMap=ce,R.state=fe,R.info=wt}x!==yn&&(I=new v_(x,t.width,t.height,a,s,r));let oe=new Wh(R,L);this.xr=oe,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let S=Qe.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Qe.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(S){S===void 0||S===_e||(_e=S,this.setSize(Re,Oe,!1))},this.getSize=function(S){return S.set(Re,Oe)},this.setSize=function(S,D,Y=!0){if(oe.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=S,Oe=D,t.width=Math.floor(S*_e),t.height=Math.floor(D*_e),Y===!0&&(t.style.width=S+"px",t.style.height=D+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,S,D)},this.getDrawingBufferSize=function(S){return S.set(Re*_e,Oe*_e).floor()},this.setDrawingBufferSize=function(S,D,Y){Re=S,Oe=D,_e=Y,t.width=Math.floor(S*Y),t.height=Math.floor(D*Y),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,S,D)},this.setEffects=function(S){if(x===yn){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let D=0;D<S.length;D++)if(S[D].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(me)},this.getViewport=function(S){return S.copy(De)},this.setViewport=function(S,D,Y,z){S.isVector4?De.set(S.x,S.y,S.z,S.w):De.set(S,D,Y,z),fe.viewport(me.copy(De).multiplyScalar(ht()).round())},this.getScissor=function(S){return S.copy(ze)},this.setScissor=function(S,D,Y,z){S.isVector4?ze.set(S.x,S.y,S.z,S.w):ze.set(S,D,Y,z),fe.scissor(Ae.copy(ze).multiplyScalar(ht()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(S){fe.setScissorTest(nt=S)},this.setOpaqueSort=function(S){Be=S},this.setTransparentSort=function(S){Ke=S},this.getClearColor=function(S){return S.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(S=!0,D=!0,Y=!0){let z=0;if(S){let H=!1;if(ee!==null){let xe=ee.texture.format;H=m.has(xe)}if(H){let xe=ee.texture.type,Ie=g.has(xe),ye=Se.getClearColor(),we=Se.getClearAlpha(),Ge=ye.r,qe=ye.g,ct=ye.b;Ie?(M[0]=Ge,M[1]=qe,M[2]=ct,M[3]=we,L.clearBufferuiv(L.COLOR,0,M)):(w[0]=Ge,w[1]=qe,w[2]=ct,w[3]=we,L.clearBufferiv(L.COLOR,0,w))}else z|=L.COLOR_BUFFER_BIT}D&&(z|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(z|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&L.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),k=S},this.dispose=function(){t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",be,!1),I!==null&&I.dispose(),Se.dispose(),ae.dispose(),q.dispose(),le.dispose(),X.dispose(),A.dispose(),B.dispose(),U.dispose(),ge.dispose(),Me.dispose(),G.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",zu),oe.removeEventListener("sessionend",Gu),Qi.stop()};function et(S){S.preventDefault(),Br("WebGLRenderer: Context Lost."),F=!0}function Ue(){Br("WebGLRenderer: Context Restored."),F=!1;let S=wt.autoReset,D=ce.enabled,Y=ce.autoUpdate,z=ce.needsUpdate,H=ce.type;Xe(),wt.autoReset=S,ce.enabled=D,ce.autoUpdate=Y,ce.needsUpdate=z,ce.type=H}function be(S){We("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function st(S){let D=S.target;D.removeEventListener("dispose",st),kt(D)}function kt(S){Fn(S),X.remove(S)}function Fn(S){let D=X.get(S).programs;D!==void 0&&(D.forEach(function(Y){G.releaseProgram(Y)}),(S.isShaderMaterial||S.isNodeMaterial)&&G.releaseShaderCache(S))}this.renderBufferDirect=function(S,D,Y,z,H,xe){D===null&&(D=ot);let Ie=H.isMesh&&H.matrixWorld.determinantAffine()<0,ye=Fp(S,D,Y,z,H);fe.setMaterial(z,Ie);let we=Y.index,Ge=1;if(z.wireframe===!0){if(we=U.getWireframeAttribute(Y),we===void 0)return;Ge=2}let qe=Y.drawRange,ct=Y.attributes.position,Ne=qe.start*Ge,lt=(qe.start+qe.count)*Ge;xe!==null&&(Ne=Math.max(Ne,xe.start*Ge),lt=Math.min(lt,(xe.start+xe.count)*Ge)),we!==null?(Ne=Math.max(Ne,0),lt=Math.min(lt,we.count)):ct!=null&&(Ne=Math.max(Ne,0),lt=Math.min(lt,ct.count));let Lt=lt-Ne;if(Lt<0||Lt===1/0)return;ge.setup(H,z,ye,Y,we);let bt,Mt=Z;if(we!==null&&(bt=y.get(we),Mt=re,Mt.setIndex(bt)),H.isMesh)z.wireframe===!0?(fe.setLineWidth(z.wireframeLinewidth*ht()),Mt.setMode(L.LINES)):Mt.setMode(L.TRIANGLES);else if(H.isLine){let nn=z.linewidth;nn===void 0&&(nn=1),fe.setLineWidth(nn*ht()),H.isLineSegments?Mt.setMode(L.LINES):H.isLineLoop?Mt.setMode(L.LINE_LOOP):Mt.setMode(L.LINE_STRIP)}else H.isPoints?Mt.setMode(L.POINTS):H.isSprite&&Mt.setMode(L.TRIANGLES);if(H.isBatchedMesh)if(Qe.get("WEBGL_multi_draw"))Mt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let nn=H._multiDrawStarts,Le=H._multiDrawCounts,un=H._multiDrawCount,pt=we?y.get(we).bytesPerElement:1,es=X.get(z).currentProgram.getUniforms();for(let sn=0;sn<un;sn++)es.setValue(L,"_gl_DrawID",sn),Mt.render(nn[sn]/pt,Le[sn])}else if(H.isInstancedMesh)Mt.renderInstances(Ne,Lt,H.count);else if(Y.isInstancedBufferGeometry){let nn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Le=Math.min(Y.instanceCount,nn);Mt.renderInstances(Ne,Lt,Le)}else Mt.render(Ne,Lt)};function ku(S,D,Y,z){k!==null&&S.isNodeMaterial&&k.setObject(z,S),de===!0&&J.setState(S,Y,!1),S.transparent===!0&&S.side===vt&&S.forceSinglePass===!1?(S.side=Qt,S.needsUpdate=!0,Mr(S,D,z),S.side=ti,S.needsUpdate=!0,Mr(S,D,z),S.side=vt):Mr(S,D,z)}this.compile=function(S,D,Y=null){Y===null&&(Y=S),k!==null&&k.renderStart(S,D,Y),b=q.get(Y),b.init(D),T.push(b),Y.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),S!==Y&&S.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),b.setupLights(),k!==null&&k.updateLights(b.state.lightsArray),Ee=this.localClippingEnabled,de=J.init(this.clippingPlanes,Ee),de===!0&&J.setGlobalState(this.clippingPlanes,D),k!==null&&ce.render(b.state.shadowsArray,Y,D);let z=new Set;return S.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let xe=H.material;if(xe)if(Array.isArray(xe))for(let Ie=0;Ie<xe.length;Ie++){let ye=xe[Ie];ku(ye,Y,D,H),z.add(ye)}else ku(xe,Y,D,H),z.add(xe)}),b=T.pop(),k!==null&&k.renderEnd(),z},this.compileAsync=function(S,D,Y=null){let z=this.compile(S,D,Y);return new Promise(H=>{function xe(){if(z.forEach(function(Ie){let we=X.get(Ie).currentProgram;(we===void 0||we.isReady())&&z.delete(Ie)}),z.size===0){H(S);return}setTimeout(xe,10)}Qe.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let ac=null;function Np(S){ac&&ac(S)}function zu(){Qi.stop()}function Gu(){Qi.start()}let Qi=new ip;Qi.setAnimationLoop(Np),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(S){ac=S,oe.setAnimationLoop(S),S===null?Qi.stop():Qi.start()},oe.addEventListener("sessionstart",zu),oe.addEventListener("sessionend",Gu),this.render=function(S,D){if(D!==void 0&&D.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;k!==null&&k.renderStart(S,D);let Y=oe.enabled===!0&&oe.isPresenting===!0,z=I!==null&&(ee===null||Y)&&I.begin(R,ee);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(D),D=oe.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,D,ee),b=q.get(S,T.length),b.init(D),b.state.textureUnits=le.getTextureUnits(),T.push(b),he.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?pe.setFromArrayCamera(D):te.setFromProjectionMatrix(he,Pn,D.reversedDepth),Ee=this.localClippingEnabled,de=J.init(this.clippingPlanes,Ee),E=ae.get(S,_.length),E.init(),_.push(E),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Ie=R.xr.getDepthSensingMesh();Ie!==null&&lc(Ie,D,-1/0,R.sortObjects)}lc(S,D,0,R.sortObjects),E.finish(),k!==null&&k.updateLights(b.state.lightsArray),R.sortObjects===!0&&E.sort(Be,Ke),it=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,it&&Se.addToRenderList(E,S),this.info.autoReset===!0&&this.info.reset(),de===!0&&J.beginShadows();let H=b.state.shadowsArray;if(ce.render(H,S,D),de===!0&&J.endShadows(),(z&&I.hasRenderPass())===!1){let Ie=E.opaque,ye=E.transmissive;if(b.setupLights(),D.isArrayCamera){let we=D.cameras;if(ye.length>0)for(let Ge=0,qe=we.length;Ge<qe;Ge++){let ct=we[Ge];Hu(Ie,ye,S,ct)}it&&Se.render(S);for(let Ge=0,qe=we.length;Ge<qe;Ge++){let ct=we[Ge];Vu(E,S,ct,ct.viewport)}}else ye.length>0&&Hu(Ie,ye,S,D),it&&Se.render(S),Vu(E,S,D)}ee!==null&&V===0&&(le.updateMultisampleRenderTarget(ee),le.updateRenderTargetMipmap(ee)),z&&I.end(R),S.isScene===!0&&S.onAfterRender(R,S,D),ge.resetDefaultState(),K=-1,ne=null,T.pop(),T.length>0?(b=T[T.length-1],le.setTextureUnits(b.state.textureUnits),de===!0&&J.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,k!==null&&k.renderEnd()};function lc(S,D,Y,z){if(S.visible===!1)return;if(S.layers.test(D.layers)){if(S.isGroup)Y=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(D);else if(S.isLight)b.pushLight(S),S.castShadow&&b.pushShadow(S);else if(S.isSprite){let Ie=D.isArrayCamera?pe:te;if(!S.frustumCulled||S.intersectsFrustum(Ie)){z&&Pe.setFromMatrixPosition(S.matrixWorld).applyMatrix4(he);let ye=B.update(S),we=S.material;we.visible&&E.push(S,ye,we,Y,Pe.z,null,D)}}else if(S.isMesh||S.isLine||S.isPoints){let Ie=D.isArrayCamera?pe:te;if(!S.frustumCulled||S.intersectsFrustum(Ie)){let ye=B.update(S),we=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Pe.copy(S.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Pe.copy(ye.boundingSphere.center)),Pe.applyMatrix4(S.matrixWorld).applyMatrix4(he)),Array.isArray(we)){let Ge=ye.groups;for(let qe=0,ct=Ge.length;qe<ct;qe++){let Ne=Ge[qe],lt=we[Ne.materialIndex];lt&&lt.visible&&E.push(S,ye,lt,Y,Pe.z,Ne,D)}}else we.visible&&E.push(S,ye,we,Y,Pe.z,null,D)}}}let xe=S.children;for(let Ie=0,ye=xe.length;Ie<ye;Ie++)lc(xe[Ie],D,Y,z)}function Vu(S,D,Y,z){let{opaque:H,transmissive:xe,transparent:Ie}=S;b.setupLightsView(Y),de===!0&&J.setGlobalState(R.clippingPlanes,Y),z&&fe.viewport(me.copy(z)),H.length>0&&Go(H,D,Y),xe.length>0&&Go(xe,D,Y),Ie.length>0&&Go(Ie,D,Y),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Hu(S,D,Y,z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[z.id]===void 0){let Ne=Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[z.id]=new fn(1,1,{generateMipmaps:!0,type:Ne?Wn:yn,minFilter:ni,samples:Math.max(4,xt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}let xe=b.state.transmissionRenderTarget[z.id],Ie=z.viewport||me;xe.setSize(Ie.z*R.transmissionResolutionScale,Ie.w*R.transmissionResolutionScale);let ye=R.getRenderTarget(),we=R.getActiveCubeFace(),Ge=R.getActiveMipmapLevel();R.setRenderTarget(xe),R.getClearColor(Q),ve=R.getClearAlpha(),ve<1&&R.setClearColor(16777215,.5),R.clear(),it&&Se.render(Y);let qe=R.toneMapping;R.toneMapping=Dn;let ct=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),b.setupLightsView(z),de===!0&&J.setGlobalState(R.clippingPlanes,z),Go(S,Y,z),le.updateMultisampleRenderTarget(xe),le.updateRenderTargetMipmap(xe),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let lt=0,Lt=D.length;lt<Lt;lt++){let bt=D[lt],{object:Mt,geometry:nn,material:Le,group:un}=bt;if(Le.side===vt&&Mt.layers.test(z.layers)){let pt=Le.side;Le.side=Qt,Le.needsUpdate=!0,Wu(Mt,Y,z,nn,Le,un),Le.side=pt,Le.needsUpdate=!0,Ne=!0}}Ne===!0&&(le.updateMultisampleRenderTarget(xe),le.updateRenderTargetMipmap(xe))}R.setRenderTarget(ye,we,Ge),R.setClearColor(Q,ve),ct!==void 0&&(z.viewport=ct),R.toneMapping=qe}function Go(S,D,Y){let z=D.isScene===!0?D.overrideMaterial:null;for(let H=0,xe=S.length;H<xe;H++){let Ie=S[H],{object:ye,geometry:we,group:Ge}=Ie,qe=Ie.material;qe.allowOverride===!0&&z!==null&&(qe=z),ye.layers.test(Y.layers)&&Wu(ye,D,Y,we,qe,Ge)}}function Wu(S,D,Y,z,H,xe){k!==null&&H.isNodeMaterial&&k.setObject(S,H),S.onBeforeRender(R,D,Y,z,H,xe),S.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),H.onBeforeRender(R,D,Y,z,S,xe),H.transparent===!0&&H.side===vt&&H.forceSinglePass===!1?(H.side=Qt,H.needsUpdate=!0,R.renderBufferDirect(Y,D,z,H,S,xe),H.side=ti,H.needsUpdate=!0,R.renderBufferDirect(Y,D,z,H,S,xe),H.side=vt):R.renderBufferDirect(Y,D,z,H,S,xe),S.onAfterRender(R,D,Y,z,H,xe)}function Xu(S){let D=0;for(let Y of S)Y.texture!==null&&D++;return D}function Mr(S,D,Y){D.isScene!==!0&&(D=ot);let z=X.get(S),H=b.state.lights,xe=b.state.shadowsArray,Ie=H.state.version,ye=G.getParameters(S,H.state,xe,D,Y,b.state.lightProbeGridArray),we=G.getProgramCacheKey(ye),Ge=z.programs;z.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?D.environment:null,z.fog=D.fog;let qe=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;z.envMap=A.get(S.envMap||z.environment,qe),z.envMapRotation=z.environment!==null&&S.envMap===null?D.environmentRotation:S.envMapRotation,Ge===void 0&&(S.addEventListener("dispose",st),Ge=new Map,z.programs=Ge,z.programVariants=new Map);let ct=Ge.get(we);if(ct!==void 0){if(z.currentProgram===ct&&z.lightsStateVersion===Ie)return Yu(S,ye),ct}else ye.uniforms=G.getUniforms(S),k!==null&&S.isNodeMaterial&&k.build(S,Y,ye),S.onBeforeCompile(ye,R),ct=G.acquireProgram(ye,we),Ge.set(we,ct),z.uniforms=ye.uniforms;let Ne=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ne.clippingPlanes=J.uniform),Yu(S,ye),z.needsLights=Bp(S),z.lightsStateVersion=Ie,z.needsLights&&(Ne.ambientLightColor.value=H.state.ambient,Ne.sunLights.value=H.state.sun,Ne.sunLightShadows.value=H.state.sunShadow,Ne.directionalLights.value=H.state.directional,Ne.directionalLightShadows.value=H.state.directionalShadow,Ne.spotLights.value=H.state.spot,Ne.spotLightShadows.value=H.state.spotShadow,Ne.rectAreaLights.value=H.state.rectArea,Ne.ltc_1.value=H.state.rectAreaLTC1,Ne.ltc_2.value=H.state.rectAreaLTC2,Ne.pointLights.value=H.state.point,Ne.pointLightShadows.value=H.state.pointShadow,Ne.hemisphereLights.value=H.state.hemi,Ne.sunShadowMatrix.value=H.state.sunShadowMatrix,Ne.sunShadowCascade.value=H.state.sunShadowCascade,Ne.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ne.spotLightMatrix.value=H.state.spotLightMatrix,Ne.spotLightMap.value=H.state.spotLightMap,Ne.pointShadowMatrix.value=H.state.pointShadowMatrix),z.numLightProbeGrids=Xu(b.state.lightProbeGridArray),z.currentProgram=ct,z.uniformsList=null,ct}function Up(S,D,Y,z,H){let xe=X.get(S),Ie=xe.currentProgram.id+","+z+","+H,ye=xe.programVariants.get(Ie);return ye===void 0?(ye=Mr(S,D,Y),xe.programVariants.set(Ie,ye)):(xe.currentProgram=ye,xe.uniformsList=null,xe.outputColorSpace=z,xe.toneMapping=H),ye}function qu(S){if(S.uniformsList===null){let D=S.currentProgram.getUniforms();S.uniformsList=cr.seqWithValue(D.seq,S.uniforms)}return S.uniformsList}function Yu(S,D){let Y=X.get(S);Y.outputColorSpace=D.outputColorSpace,Y.batching=D.batching,Y.batchingColor=D.batchingColor,Y.instancing=D.instancing,Y.instancingColor=D.instancingColor,Y.instancingMorph=D.instancingMorph,Y.skinning=D.skinning,Y.morphTargets=D.morphTargets,Y.morphNormals=D.morphNormals,Y.morphColors=D.morphColors,Y.morphTargetsCount=D.morphTargetsCount,Y.numClippingPlanes=D.numClippingPlanes,Y.numIntersection=D.numClipIntersection,Y.vertexAlphas=D.vertexAlphas,Y.vertexTangents=D.vertexTangents,Y.toneMapping=D.toneMapping}function Fp(S,D,Y,z,H){D.isScene!==!0&&(D=ot),le.resetTextureUnits();let xe=D.fog,Ie=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?D.environment:null,ye=ee===null?R.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:tt.workingColorSpace,we=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ge=A.get(z.envMap||Ie,we),qe=z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ct=!!Y.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ne=!!Y.morphAttributes.position,lt=!!Y.morphAttributes.normal,Lt=!!Y.morphAttributes.color,bt=Dn;z.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(bt=R.toneMapping);let Mt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,nn=Mt!==void 0?Mt.length:0,Le=X.get(z),un=b.state.lights;if(de===!0&&(Ee===!0||S!==ne)){let At=S===ne&&z.id===K;J.setState(z,S,At)}let pt=!1,es=!1;z.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==un.state.version||H.isBatchedMesh&&Le.batching===!1||!H.isBatchedMesh&&Le.batching===!0||H.isBatchedMesh&&Le.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Le.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Le.instancing===!1||!H.isInstancedMesh&&Le.instancing===!0||H.isSkinnedMesh&&Le.skinning===!1||!H.isSkinnedMesh&&Le.skinning===!0||H.isInstancedMesh&&Le.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Le.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Le.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Le.instancingMorph===!1&&H.morphTexture!==null||Le.envMap!==Ge||z.fog===!0&&Le.fog!==xe||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==J.numPlanes||Le.numIntersection!==J.numIntersection)||Le.vertexAlphas!==qe||Le.vertexTangents!==ct||Le.morphTargets!==Ne||Le.morphNormals!==lt||Le.morphColors!==Lt||Le.morphTargetsCount!==nn||Le.numLightProbeGrids!==Xu(b.state.lightProbeGridArray)?pt=!0:(Le.outputColorSpace!==ye||Le.toneMapping!==bt)&&(es=!0):(pt=!0,Le.__version=z.version);let sn=Le.currentProgram;(pt===!0||es===!0)&&(sn=es===!0?Up(z,D,H,ye,bt):Mr(z,D,H),k&&z.isNodeMaterial&&k.onUpdateProgram(z,sn,Le));let Vo=!1,Di=!1,ts=!1,ut=sn.getUniforms(),Zt=Le.uniforms;if(fe.useProgram(sn.program)&&(Vo=!0,Di=!0,ts=!0),z.id!==K&&(K=z.id,Di=!0),Vo||ne!==S){fe.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ut.setValue(L,"projectionMatrix",S.projectionMatrix),ut.setValue(L,"viewMatrix",S.matrixWorldInverse);let Vt=ut.map.cameraPosition;Vt!==void 0&&Vt.setValue(L,He.setFromMatrixPosition(S.matrixWorld)),xt.logarithmicDepthBuffer&&ut.setValue(L,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ut.setValue(L,"isOrthographic",S.isOrthographicCamera===!0),ne!==S&&(ne=S,Di=!0,ts=!0)}if(Le.needsLights&&(un.state.sunShadowMap.length>0&&ut.setValue(L,"sunShadowMap",un.state.sunShadowMap,le),un.state.directionalShadowMap.length>0&&ut.setValue(L,"directionalShadowMap",un.state.directionalShadowMap,le),un.state.spotShadowMap.length>0&&ut.setValue(L,"spotShadowMap",un.state.spotShadowMap,le),un.state.pointShadowMap.length>0&&ut.setValue(L,"pointShadowMap",un.state.pointShadowMap,le)),H.isSkinnedMesh){ut.setOptional(L,H,"bindMatrix"),ut.setOptional(L,H,"bindMatrixInverse");let At=H.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),ut.setValue(L,"boneTexture",At.boneTexture,le))}H.isBatchedMesh&&(ut.setOptional(L,H,"batchingTexture"),ut.setValue(L,"batchingTexture",H._matricesTexture,le),ut.setOptional(L,H,"batchingIdTexture"),ut.setValue(L,"batchingIdTexture",H._indirectTexture,le),ut.setOptional(L,H,"batchingColorTexture"),H._colorsTexture!==null&&ut.setValue(L,"batchingColorTexture",H._colorsTexture,le));let On=Y.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&C.update(H,Y,sn),(Di||Le.receiveShadow!==H.receiveShadow)&&(Le.receiveShadow=H.receiveShadow,ut.setValue(L,"receiveShadow",H.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&D.environment!==null&&(Zt.envMapIntensity.value=D.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=nx()),Di){if(ut.setValue(L,"toneMappingExposure",R.toneMappingExposure),Le.needsLights&&Op(Zt,ts),xe&&z.fog===!0&&ie.refreshFogUniforms(Zt,xe),ie.refreshMaterialUniforms(Zt,z,_e,Oe,b.state.transmissionRenderTarget[S.id]),Le.needsLights&&Le.numLightProbeGrids>0){let At=v,Vt=0;for(let qn of b.state.lightProbeGridArray)qn.texture!==null&&(At.textures[Vt]=qn.texture,At.min[Vt]=qn.boundingBox.min,At.max[Vt]=qn.boundingBox.max,At.resolution[Vt]=qn.resolution,At.intensity[Vt]=qn.intensity,Vt++);for(let qn in At)At[qn].length=Vt;Zt.probesSH.value=At.textures,Zt.probesMin.value=At.min,Zt.probesMax.value=At.max,Zt.probesResolution.value=At.resolution,Zt.probesIntensity.value=At.intensity}cr.upload(L,qu(Le),Zt,le)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(cr.upload(L,qu(Le),Zt,le),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ut.setValue(L,"center",H.center),ut.setValue(L,"modelViewMatrix",H.modelViewMatrix),ut.setValue(L,"normalMatrix",H.normalMatrix),ut.setValue(L,"modelMatrix",H.matrixWorld),z.uniformsGroups!==void 0){let At=z.uniformsGroups;for(let Vt=0,qn=At.length;Vt<qn;Vt++){let Ku=At[Vt];Me.update(Ku,sn),Me.bind(Ku,sn)}}return sn}function Op(S,D){S.ambientLightColor.needsUpdate=D,S.sunLights.needsUpdate=D,S.sunLightShadows.needsUpdate=D,S.directionalLights.needsUpdate=D,S.directionalLightShadows.needsUpdate=D,S.pointLights.needsUpdate=D,S.pointLightShadows.needsUpdate=D,S.spotLights.needsUpdate=D,S.spotLightShadows.needsUpdate=D,S.rectAreaLights.needsUpdate=D,S.hemisphereLights.needsUpdate=D}function Bp(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(S,D,Y){let z=X.get(S);z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),X.get(S.texture).__webglTexture=D,X.get(S.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:Y,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,D){let Y=X.get(S);Y.__webglFramebuffer=D,Y.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(S,D=0,Y=0){ee=S,$=D,V=Y;let z=null,H=!1,xe=!1;if(S){let ye=X.get(S);if(ye.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(L.FRAMEBUFFER,ye.__webglFramebuffer),me.copy(S.viewport),Ae.copy(S.scissor),Je=S.scissorTest,fe.viewport(me),fe.scissor(Ae),fe.setScissorTest(Je),K=-1;return}else if(ye.__webglFramebuffer===void 0)le.setupRenderTarget(S);else if(ye.__hasExternalTextures)le.rebindTextures(S,X.get(S.texture).__webglTexture,X.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let qe=S.depthTexture;if(ye.__boundDepthTexture!==qe){if(qe!==null&&X.has(qe)&&(S.width!==qe.image.width||S.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(S)}}let we=S.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(xe=!0);let Ge=X.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ge[D])?z=Ge[D][Y]:z=Ge[D],H=!0):S.samples>0&&le.useMultisampledRTT(S)===!1?z=X.get(S).__webglMultisampledFramebuffer:Array.isArray(Ge)?z=Ge[Y]:z=Ge,me.copy(S.viewport),Ae.copy(S.scissor),Je=S.scissorTest}else me.copy(De).multiplyScalar(_e).round(),Ae.copy(ze).multiplyScalar(_e).round(),Je=nt;if(Y!==0&&(z=N),fe.bindFramebuffer(L.FRAMEBUFFER,z)&&fe.drawBuffers(S,z),fe.viewport(me),fe.scissor(Ae),fe.setScissorTest(Je),H){let ye=X.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+D,ye.__webglTexture,Y)}else if(xe){let ye=D;for(let we=0;we<S.textures.length;we++){let Ge=X.get(S.textures[we]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+we,Ge.__webglTexture,Y,ye)}}else if(S!==null&&Y!==0){let ye=X.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ye.__webglTexture,Y)}K=-1};function Ju(S){let D=X.get(S);return(D.__readFormat!==S.format||D.__readType!==S.type)&&(D.__readFormat=S.format,D.__readType=S.type,D.__formatReadable=xt.textureFormatReadable(S.format),D.__typeReadable=xt.textureTypeReadable(S.type)),D}this.readRenderTargetPixels=function(S,D,Y,z,H,xe,Ie,ye=0){if(!(S&&S.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=X.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ie!==void 0&&(we=we[Ie]),Array.isArray(we)&&(we=we[0]),we){let Ge=fe.getBoundFramebuffer(L.READ_FRAMEBUFFER);fe.bindFramebuffer(L.READ_FRAMEBUFFER,we);try{let qe=S.textures[ye],ct=qe.format,Ne=qe.type;S.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ye);let lt=Ju(qe);if(lt.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(lt.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=S.width-z&&Y>=0&&Y<=S.height-H&&L.readPixels(D,Y,z,H,ue.convert(ct),ue.convert(Ne),xe)}finally{fe.bindFramebuffer(L.READ_FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(S,D,Y,z,H,xe,Ie,ye=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=X.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ie!==void 0&&(we=we[Ie]),Array.isArray(we)&&(we=we[0]),we)if(D>=0&&D<=S.width-z&&Y>=0&&Y<=S.height-H){let Ge=fe.getBoundFramebuffer(L.READ_FRAMEBUFFER);fe.bindFramebuffer(L.READ_FRAMEBUFFER,we);let qe=S.textures[ye],ct=qe.format,Ne=qe.type;S.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ye);let lt=Ju(qe);if(lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Lt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Lt),L.bufferData(L.PIXEL_PACK_BUFFER,xe.byteLength,L.STREAM_READ),L.readPixels(D,Y,z,H,ue.convert(ct),ue.convert(Ne),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(L.READ_FRAMEBUFFER,Ge);let bt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Ef(L,bt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Lt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,xe),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Lt),L.deleteSync(bt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,D=null,Y=0){let z=Math.pow(2,-Y),H=Math.floor(S.image.width*z),xe=Math.floor(S.image.height*z),Ie=D!==null?D.x:0,ye=D!==null?D.y:0;le.setTexture2D(S,0),fe.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,Y,0,0,Ie,ye,H,xe),fe.unbindTexture()},this.copyTextureToTexture=function(S,D,Y=null,z=null,H=0,xe=0){let Ie,ye,we,Ge,qe,ct,Ne,lt,Lt,bt=S.isCompressedTexture?S.mipmaps[xe]:S.image;if(Y!==null)Ie=Y.max.x-Y.min.x,ye=Y.max.y-Y.min.y,we=Y.isBox3?Y.max.z-Y.min.z:1,Ge=Y.min.x,qe=Y.min.y,ct=Y.isBox3?Y.min.z:0;else{let ut=Math.pow(2,-H);Ie=Math.floor(S.width*ut),ye=Math.floor(S.height*ut),S.isDataArrayTexture?we=bt.depth:S.isData3DTexture?we=Math.floor(bt.depth*ut):we=1,Ge=0,qe=0,ct=0}z!==null?(Ne=z.x,lt=z.y,Lt=z.z):(Ne=0,lt=0,Lt=0);let Mt=ue.convert(D.format),nn=ue.convert(D.type),Le;D.isData3DTexture?(le.setTexture3D(D,0),Le=L.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(le.setTexture2DArray(D,0),Le=L.TEXTURE_2D_ARRAY):(le.setTexture2D(D,0),Le=L.TEXTURE_2D),fe.activeTexture(L.TEXTURE0),fe.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,D.flipY),fe.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),fe.pixelStorei(L.UNPACK_ALIGNMENT,D.unpackAlignment);let un=fe.getParameter(L.UNPACK_ROW_LENGTH),pt=fe.getParameter(L.UNPACK_IMAGE_HEIGHT),es=fe.getParameter(L.UNPACK_SKIP_PIXELS),sn=fe.getParameter(L.UNPACK_SKIP_ROWS),Vo=fe.getParameter(L.UNPACK_SKIP_IMAGES);fe.pixelStorei(L.UNPACK_ROW_LENGTH,bt.width),fe.pixelStorei(L.UNPACK_IMAGE_HEIGHT,bt.height),fe.pixelStorei(L.UNPACK_SKIP_PIXELS,Ge),fe.pixelStorei(L.UNPACK_SKIP_ROWS,qe),fe.pixelStorei(L.UNPACK_SKIP_IMAGES,ct);let Di=S.isDataArrayTexture||S.isData3DTexture,ts=D.isDataArrayTexture||D.isData3DTexture;if(S.isDepthTexture){let ut=X.get(S),Zt=X.get(D),On=X.get(ut.__renderTarget),At=X.get(Zt.__renderTarget);fe.bindFramebuffer(L.READ_FRAMEBUFFER,On.__webglFramebuffer),fe.bindFramebuffer(L.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Vt=0;Vt<we;Vt++)Di&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,X.get(S).__webglTexture,H,ct+Vt),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,X.get(D).__webglTexture,xe,Lt+Vt)),L.blitFramebuffer(Ge,qe,Ge+Ie,qe+ye,Ne,lt,Ne+Ie,lt+ye,L.DEPTH_BUFFER_BIT,L.NEAREST);fe.bindFramebuffer(L.READ_FRAMEBUFFER,null),fe.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(H!==0||S.isRenderTargetTexture||X.has(S)){let ut=X.get(S),Zt=X.get(D);fe.bindFramebuffer(L.READ_FRAMEBUFFER,O),fe.bindFramebuffer(L.DRAW_FRAMEBUFFER,W);for(let On=0;On<we;On++)Di?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ut.__webglTexture,H,ct+On):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ut.__webglTexture,H),ts?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Zt.__webglTexture,xe,Lt+On):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Zt.__webglTexture,xe),H!==0?L.blitFramebuffer(Ge,qe,Ge+Ie,qe+ye,Ne,lt,Ne+Ie,lt+ye,L.COLOR_BUFFER_BIT,L.NEAREST):ts?L.copyTexSubImage3D(Le,xe,Ne,lt,Lt+On,Ge,qe,Ie,ye):L.copyTexSubImage2D(Le,xe,Ne,lt,Ge,qe,Ie,ye);fe.bindFramebuffer(L.READ_FRAMEBUFFER,null),fe.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ts?S.isDataTexture||S.isData3DTexture?L.texSubImage3D(Le,xe,Ne,lt,Lt,Ie,ye,we,Mt,nn,bt.data):D.isCompressedArrayTexture?L.compressedTexSubImage3D(Le,xe,Ne,lt,Lt,bt.width,bt.height,we,Mt,bt.data):L.texSubImage3D(Le,xe,Ne,lt,Lt,Ie,ye,we,Mt,nn,bt):S.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,xe,Ne,lt,Ie,ye,Mt,nn,bt.data):S.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,xe,Ne,lt,bt.width,bt.height,Mt,bt.data):L.texSubImage2D(L.TEXTURE_2D,xe,Ne,lt,Ie,ye,Mt,nn,bt);fe.pixelStorei(L.UNPACK_ROW_LENGTH,un),fe.pixelStorei(L.UNPACK_IMAGE_HEIGHT,pt),fe.pixelStorei(L.UNPACK_SKIP_PIXELS,es),fe.pixelStorei(L.UNPACK_SKIP_ROWS,sn),fe.pixelStorei(L.UNPACK_SKIP_IMAGES,Vo),xe===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&L.generateMipmap(Le),fe.unbindTexture()},this.initRenderTarget=function(S){X.get(S).__webglFramebuffer===void 0&&le.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?le.setTextureCube(S,0):S.isData3DTexture?le.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?le.setTexture2DArray(S,0):le.setTexture2D(S,0),fe.unbindTexture()},this.resetState=function(){$=0,V=0,ee=null,fe.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};function fr(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Rt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=pp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let p=pp(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function pp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?cn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Ot(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let x=h.getComponent(d,p);a.setComponent(d+u,p,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var sx=new Float64Array(1),OM=new Int32Array(sx.buffer);function Xh(i,e){if(e===vh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ar||e===Eo){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===ar)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function mp(i){let e=new Map,t=new Map,n=i.clone();return gp(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function gp(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)gp(i.children[n],e.children[n],t)}var ql=class extends Ln{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new jh(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new iu(t)}),this.register(function(t){return new su(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new tu(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new Yl(t,at.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Yl(t,at.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new du(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=En.extractUrlBase(e);o=En.resolveURL(c,this.path)}else o=En.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Ei(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Mp){try{o[at.KHR_BINARY_GLTF]=new fu(e)}catch(u){s&&s(u);return}r=JSON.parse(o[at.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new vu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case at.KHR_MATERIALS_UNLIT:o[u]=new Zh;break;case at.KHR_DRACO_MESH_COMPRESSION:o[u]=new pu(r,this.dracoLoader);break;case at.KHR_TEXTURE_TRANSFORM:o[u]=new mu;break;case at.KHR_MESH_QUANTIZATION:o[u]=new gu;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function rx(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function It(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var at={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Kh=class{constructor(e){this.parser=e,this.name=at.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new ke(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],jt);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ri(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new fo(h),c.distance=u;break;case"spot":c=new uo(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),oi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Zh=class{constructor(){this.name=at.KHR_MATERIALS_UNLIT}getMaterialType(){return wn}extendParams(e,t,n){let s=[];e.color=new ke(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],jt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Et))}return Promise.all(s)}},$h=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},jh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return It(this.parser,e,this.name)!==null?Dt:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new se(r,r)}return Promise.all(s)}},Qh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return It(this.parser,e,this.name)!==null?Dt:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},eu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DISPERSION}getMaterialType(e){return It(this.parser,e,this.name)!==null?Dt:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},tu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return It(this.parser,e,this.name)!==null?Dt:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},nu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SHEEN}getMaterialType(e){return It(this.parser,e,this.name)!==null?Dt:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new ke(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],jt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Et)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},iu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return It(this.parser,e,this.name)!==null?Dt:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},su=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_VOLUME}getMaterialType(e){return It(this.parser,e,this.name)!==null?Dt:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new ke().setRGB(r[0],r[1],r[2],jt),Promise.all(s)}},ru=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IOR}getMaterialType(e){return It(this.parser,e,this.name)!==null?Dt:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},ou=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SPECULAR}getMaterialType(e){return It(this.parser,e,this.name)!==null?Dt:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new ke().setRGB(r[0],r[1],r[2],jt),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Et)),Promise.all(s)}},au=class{constructor(e){this.parser=e,this.name=at.EXT_MATERIALS_BUMP}getMaterialType(e){return It(this.parser,e,this.name)!==null?Dt:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},lu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return It(this.parser,e,this.name)!==null?Dt:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},cu=class{constructor(e){this.parser=e,this.name=at.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},hu=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},uu=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Yl=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},du=class{constructor(e){this.name=at.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Un.TRIANGLES&&c.mode!==Un.TRIANGLE_STRIP&&c.mode!==Un.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let p of u){let x=new Ze,m=new P,g=new an,M=new P(1,1,1),w=new Wr(p.geometry,p.material,d);for(let E=0;E<d;E++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,E),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,E),l.SCALE&&M.fromBufferAttribute(l.SCALE,E),w.setMatrixAt(E,x.compose(m,g,M));let v=null;for(let E in l)if(E==="_COLOR_0"){let b=l[E];w.instanceColor=new yi(b.array,b.itemSize,b.normalized)}else if(E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"){if(v===null){let _=w.geometry;v=new Rt,v.name=_.name;for(let T in _.attributes)v.setAttribute(T,_.attributes[T]);for(let T in _.morphAttributes)v.morphAttributes[T]=_.morphAttributes[T];_.index!==null&&v.setIndex(_.index),v.morphTargetsRelative=_.morphTargetsRelative;for(let T of _.groups)v.addGroup(T.start,T.count,T.materialIndex);_.boundingBox!==null&&(v.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(v.boundingSphere=_.boundingSphere.clone()),v.drawRange.start=_.drawRange.start,v.drawRange.count=_.drawRange.count,v.userData=Object.assign({},_.userData),w.geometry=v}let b=l[E];v.setAttribute(E,new yi(b.array,b.itemSize,b.normalized))}Bt.prototype.copy.call(w,p),this.parser.assignFinalMaterial(w),f.push(w)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Mp="glTF",Do=12,_p={JSON:1313821514,BIN:5130562},fu=class{constructor(e){this.name=at.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Do),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Mp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Do,r=new DataView(e,Do),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===_p.JSON){let c=new Uint8Array(e,Do+o,a);this.content=n.decode(c)}else if(l===_p.BIN){let c=Do+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},pu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=at.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=xu[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=xu[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=pr[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let p in f.attributes){let x=f.attributes[p],m=l[p];m!==void 0&&(x.normalized=m)}u(f)},a,c,jt,d)})})}},mu=class{constructor(){this.name=at.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},gu=class{constructor(){this.name=at.KHR_MESH_QUANTIZATION}},Jl=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,p=e*c,x=p-c,m=-2*f+3*d,g=f-d,M=1-m,w=g-d+u;for(let v=0;v!==a;v++){let E=o[x+v+a],b=o[x+v+l]*h,_=o[p+v+a],T=o[p+v]*h;r[v]=M*E+w*b+m*_+g*T}return r}},ox=new an,_u=class extends Jl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return ox.fromArray(r).normalize().toArray(r),r}},Un={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},pr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},xp={9728:Tt,9729:Wt,9984:rr,9985:Qa,9986:vo,9987:ni},yp={33071:Cn,33648:zs,10497:Zn},qh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},xu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ki={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ax={CUBICSPLINE:void 0,LINEAR:cs,STEP:ls},Yh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function lx(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new $t({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ti})),i.DefaultMaterial}function xs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function oi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function cx(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function hx(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ux(i){let e,t=i.extensions&&i.extensions[at.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Jh(t.attributes):e=i.indices+":"+Jh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Jh(i.targets[n]);return e}function Jh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function yu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function dx(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var fx=new Ze,vu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new rx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new co(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new po(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ei(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return xs(r,a,s),oi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[at.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(En.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=qh[s.type],a=pr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Ot(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=qh[s.type],c=pr[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,m;if(f&&f!==u){let g=Math.floor(d/f),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,w=t.cache.get(M);w||(x=new c(a,g*f,s.count*f/h),w=new ki(x,f/h),t.cache.add(M,w)),m=new zi(w,l,d%f/h,p)}else a===null?x=new c(s.count*l):x=new c(a,d,s.count*l),m=new Ot(x,l,p);if(s.sparse!==void 0){let g=qh.SCALAR,M=pr[s.sparse.indices.componentType],w=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,E=new M(o[1],w,s.sparse.count*g),b=new c(o[2],v,s.sparse.count*l);a!==null&&(m=new Ot(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let _=0,T=E.length;_<T;_++){let I=E[_];if(m.setX(I,b[_*l]),l>=2&&m.setY(I,b[_*l+1]),l>=3&&m.setZ(I,b[_*l+2]),l>=4&&m.setW(I,b[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=xp[d.magFilter]||Wt,h.minFilter=xp[d.minFilter]||ni,h.wrapS=yp[d.wrapS]||Zn,h.wrapT=yp[d.wrapT]||Zn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Tt&&h.minFilter!==Wt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let x=f;t.isImageBitmapLoader===!0&&(x=function(m){let g=new Xt(m);g.needsUpdate=!0,f(g)}),t.load(En.resolveURL(d,r.path),x,void 0,p)})})}let u=h.then(function(d){return c===!0&&a.revokeObjectURL(l),oi(d,o),d.userData.mimeType=o.mimeType||dx(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[at.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[at.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[at.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new $s,_n.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Zs,_n.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return $t}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[at.KHR_MATERIALS_UNLIT]){let u=s[at.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new ke(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],jt),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Et)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=vt);let h=r.alphaMode||Yh.OPAQUE;if(h===Yh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Yh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==wn&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new se(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==wn&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==wn){let u=r.emissiveFactor;a.emissive=new ke().setRGB(u[0],u[1],u[2],jt)}return r.emissiveTexture!==void 0&&o!==wn&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Et)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),oi(u,r),t.associations.set(u,{materials:e}),r.extensions&&xs(s,u,r),u})}createUniqueName(e){let t=St.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[at.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return vp(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=ux(c),u=s[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[at.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=vp(new Rt,c,t),c.mode===Un.TRIANGLE_STRIP?d=d.then(f=>Xh(f,Eo)):c.mode===Un.TRIANGLE_FAN&&(d=d.then(f=>Xh(f,ar))),s[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?lx(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let x=h[f],m=o[f],g,M=c[f];if(m.mode===Un.TRIANGLES||m.mode===Un.TRIANGLE_STRIP||m.mode===Un.TRIANGLE_FAN||m.mode===void 0){let w=r.isSkinnedMesh===!0,v=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");w&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=w&&v?new Vr(x,M):new ft(x,M),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===Un.LINES)g=new Xr(x,M);else if(m.mode===Un.LINE_STRIP)g=new us(x,M);else if(m.mode===Un.LINE_LOOP)g=new qr(x,M);else if(m.mode===Un.POINTS)g=new Yr(x,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&hx(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),oi(g,r),m.extensions&&xs(s,g,m),t.assignFinalMaterial(g),u.push(g)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&xs(s,u[0],r),u[0];let d=new Ht;r.extensions&&xs(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ft(lr.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Qn(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),oi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new Ze;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Hr(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],p=s.samplers[f.sampler],x=f.target,m=x.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,M=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",M)),c.push(p),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],x=u[3],m=u[4],g=[];for(let w=0,v=d.length;w<v;w++){let E=d[w],b=f[w],_=p[w],T=x[w],I=m[w];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let R=n._createAnimationTracks(E,b,_,T,I);if(R)for(let F=0;F<R.length;F++)g.push(R[F])}let M=new lo(r,void 0,g);return oi(M,s),M})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,fx)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,p=u[0];h.pivot=new P().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Js:c.length>1?h=new Ht:c.length===1?h=c[0]:h=new Bt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),oi(h,r),r.extensions&&xs(n,h,r),r.matrix!==void 0){let u=new Ze;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Ht;n.name&&(r.name=s.createUniqueName(n.name)),oi(r,n),n.extensions&&xs(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(mp(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof _n||d instanceof Xt)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Ki[r.path]===Ki.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(Ki[r.path]){case Ki.weights:h=Ti;break;case Ki.rotation:h=wi;break;case Ki.translation:case Ki.scale:h=Wi;break;default:n.itemSize===1?h=Ti:h=Wi;break}let u=s.interpolation!==void 0?ax[s.interpolation]:cs,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let x=new h(l[f]+"."+Ki[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=yu(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof wi?_u:Jl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function px(i,e,t){let n=e.attributes,s=new ln;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),a.normalized){let h=yu(pr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new P,l=new P;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let x=yu(pr[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new gn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function vp(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=xu[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return tt.workingColorSpace!==jt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${tt.workingColorSpace}" not supported.`),oi(i,e),px(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?cx(i,e.targets,t):i})}var Mu=new WeakMap,mx=new URL("../libs/draco/draco_decoder.wasm",document.baseURI).toString(),gx=new URL("../libs/draco/draco_wasm_wrapper.js",document.baseURI).toString(),_x=new URL("../libs/draco/draco_decoder.js",document.baseURI).toString(),XM={js:new URL("../libs/draco/gltf/draco_wasm_wrapper.js",document.baseURI).toString(),wasm:new URL("../libs/draco/gltf/draco_decoder.wasm",document.baseURI).toString()},Kl=class extends Ln{constructor(e){super(e),this.decoderPaths={js:gx,wasm:mx,dep_js:_x},this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){let{decoderPaths:t}=this;return typeof e=="object"?(t.js=e.js,t.wasm=e.wasm,t.dep_js=null):(t.js=En.resolveURL("draco_wasm_wrapper.js",e),t.wasm=En.resolveURL("draco_decoder.wasm",e),t.dep_js=En.resolveURL("draco_decoder.js",e)),this}setDecoderConfig(e){return console.warn("THREE.DRACOLoader: setDecoderConfig to has been deprecated and will be removed in r194."),this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,s){let r=new Ei(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(e,o=>{this.parse(o,t,s)},n,s)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,Et,n).catch(n)}decodeDracoFile(e,t,n,s,r=jt,o=()=>{}){let a={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:s||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:r};return this.decodeGeometry(e,a).then(t).catch(o)}decodeGeometry(e,t){let n=JSON.stringify(t);if(Mu.has(e)){let l=Mu.get(e);if(l.key===n)return l.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let s,r=this.workerNextTaskID++,o=e.byteLength,a=this._getWorker(r,o).then(l=>(s=l,new Promise((c,h)=>{s._callbacks[r]={resolve:c,reject:h},s.postMessage({type:"decode",id:r,taskConfig:t,buffer:e},[e])}))).then(l=>this._createGeometry(l.geometry));return a.catch(()=>!0).then(()=>{s&&r&&this._releaseTask(s,r)}),Mu.set(e,{key:n,promise:a}),a}_createGeometry(e){let t=new Rt;e.index&&t.setIndex(new Ot(e.index.array,1));for(let n=0;n<e.attributes.length;n++){let{name:s,array:r,itemSize:o,stride:a,vertexColorSpace:l}=e.attributes[n],c;if(o===a)c=new Ot(r,o);else{let h=new ki(r,a);c=new zi(h,o,0)}s==="color"&&(this._assignVertexColorSpace(c,l),c.normalized=!(r instanceof Float32Array)),t.setAttribute(s,c)}return t}_assignVertexColorSpace(e,t){if(t!==Et)return;let n=new ke;for(let s=0,r=e.count;s<r;s++)n.fromBufferAttribute(e,s),tt.colorSpaceToWorking(n,Et),e.setXYZ(s,n.r,n.g,n.b)}_loadLibrary(e,t){let n=new Ei(this.manager);return n.setPriority(this.priority),n.setCache(this.cache),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((s,r)=>{n.load(e,s,void 0,r)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;let e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[],{decoderPaths:n}=this;if(e){if(n.dep_js===null)throw new Error("THREE.DRACOLoader: WebAssembly is required when using a custom decoder paths.");t.push(this._loadLibrary(n.dep_js,"text"))}else t.push(this._loadLibrary(n.js,"text")),t.push(this._loadLibrary(n.wasm,"arraybuffer"));return this.decoderPending=Promise.all(t).then(s=>{let r=s[0];e||(this.decoderConfig.wasmBinary=s[1]);let o=xx.toString(),a=["/* draco decoder */",r,"","/* worker */",o.substring(o.indexOf("{")+1,o.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([a]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){let s=new Worker(this.workerSourceURL);s._callbacks={},s._taskCosts={},s._taskLoad=0,s.postMessage({type:"init",decoderConfig:this.decoderConfig}),s.onmessage=function(r){let o=r.data;switch(o.type){case"decode":s._callbacks[o.id].resolve(o);break;case"error":s._callbacks[o.id].reject(o);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+o.type+'"')}},this.workerPool.push(s)}else this.workerPool.sort(function(s,r){return s._taskLoad>r._taskLoad?-1:1});let n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}};function xx(){let i,e;onmessage=function(o){let a=o.data;switch(a.type){case"init":i=a.decoderConfig,e=new Promise(function(h){i.onModuleLoaded=function(u){h({draco:u})},DracoDecoderModule(i)});break;case"decode":let l=a.buffer,c=a.taskConfig;e.then(h=>{let u=h.draco,d=new u.Decoder;try{let f=t(u,d,new Int8Array(l),c),p=f.attributes.map(x=>x.array.buffer);f.index&&p.push(f.index.array.buffer),self.postMessage({type:"decode",id:a.id,geometry:f},p)}catch(f){console.error(f),self.postMessage({type:"error",id:a.id,error:f.message})}finally{u.destroy(d)}});break}};function t(o,a,l,c){let h=c.attributeIDs,u=c.attributeTypes,d,f,p=a.GetEncodedGeometryType(l);if(p===o.TRIANGULAR_MESH)d=new o.Mesh,f=a.DecodeArrayToMesh(l,l.byteLength,d);else if(p===o.POINT_CLOUD)d=new o.PointCloud,f=a.DecodeArrayToPointCloud(l,l.byteLength,d);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||d.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());let x={index:null,attributes:[]};for(let m in h){let g=self[u[m]],M,w;if(c.useUniqueIDs)w=h[m],M=a.GetAttributeByUniqueId(d,w);else{if(w=a.GetAttributeId(d,o[h[m]]),w===-1)continue;M=a.GetAttribute(d,w)}let v=s(o,a,d,m,g,M);m==="color"&&(v.vertexColorSpace=c.vertexColorSpace),x.attributes.push(v)}return p===o.TRIANGULAR_MESH&&(x.index=n(o,a,d)),o.destroy(d),x}function n(o,a,l){let h=l.num_faces()*3,u=h*4,d=o._malloc(u);a.GetTrianglesUInt32Array(l,u,d);let f=new Uint32Array(o.HEAPF32.buffer,d,h).slice();return o._free(d),{array:f,itemSize:1}}function s(o,a,l,c,h,u){let d=l.num_points(),f=u.num_components(),p=r(o,h),x=f*h.BYTES_PER_ELEMENT,m=Math.ceil(x/4)*4,g=m/h.BYTES_PER_ELEMENT,M=d*x,w=d*m,v=o._malloc(M);a.GetAttributeDataArrayForAllPoints(l,u,p,M,v);let E=new h(o.HEAPF32.buffer,v,M/h.BYTES_PER_ELEMENT),b;if(x===m)b=E.slice();else{b=new h(w/h.BYTES_PER_ELEMENT);let _=0;for(let T=0;T<d;T++){for(let I=0;I<f;I++)b[_+I]=E[T*f+I];_+=g}}return o._free(v),{name:c,count:d,itemSize:f,array:b,stride:g}}function r(o,a){switch(a){case Float32Array:return o.DT_FLOAT32;case Int8Array:return o.DT_INT8;case Int16Array:return o.DT_INT16;case Int32Array:return o.DT_INT32;case Uint8Array:return o.DT_UINT8;case Uint16Array:return o.DT_UINT16;case Uint32Array:return o.DT_UINT32}}}var Sp={type:"change"},bu={type:"start"},Tp={type:"end"},Zl=new xi,bp=new Tn,yx=Math.cos(70*lr.DEG2RAD),Jt=new P,vn=2*Math.PI,mt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Su=1e-6,$l=class extends mo{constructor(e,t=null){super(e,t),this.state=mt.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Xi.ROTATE,MIDDLE:Xi.DOLLY,RIGHT:Xi.PAN},this.touches={ONE:qi.ROTATE,TWO:qi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new an,this._lastTargetPosition=new P,this._quat=new an().setFromUnitVectors(e.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ei,this._sphericalDelta=new ei,this._scale=1,this._panOffset=new P,this._rotateStart=new se,this._rotateEnd=new se,this._rotateDelta=new se,this._panStart=new se,this._panEnd=new se,this._panDelta=new se,this._dollyStart=new se,this._dollyEnd=new se,this._dollyDelta=new se,this._dollyDirection=new P,this._mouse=new se,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Mx.bind(this),this._onPointerDown=vx.bind(this),this._onPointerUp=Sx.bind(this),this._onContextMenu=Cx.bind(this),this._onMouseWheel=wx.bind(this),this._onKeyDown=Ax.bind(this),this._onTouchStart=Ex.bind(this),this._onTouchMove=Rx.bind(this),this._onMouseDown=bx.bind(this),this._onMouseMove=Tx.bind(this),this._interceptControlDown=Px.bind(this),this._interceptControlUp=Ix.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=mt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Sp),this.update(),this.state=mt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Jt.copy(t).sub(this.target),Jt.applyQuaternion(this._quat),this._spherical.setFromVector3(Jt),this.autoRotate&&this.state===mt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=vn:n>Math.PI&&(n-=vn),s<-Math.PI?s+=vn:s>Math.PI&&(s-=vn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Jt.setFromSpherical(this._spherical),Jt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Jt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Jt.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new P(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new P(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Jt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Zl.origin.copy(this.object.position),Zl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Zl.direction))<yx?this.object.lookAt(this.target):(bp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Zl.intersectPlane(bp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Su||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Su||this._lastTargetPosition.distanceToSquared(this.target)>Su?(this.dispatchEvent(Sp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?vn/60*this.autoRotateSpeed*e:vn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Jt.setFromMatrixColumn(t,0),Jt.multiplyScalar(-e),this._panOffset.add(Jt)}_panUp(e,t){this.screenSpacePanning===!0?Jt.setFromMatrixColumn(t,1):(Jt.setFromMatrixColumn(t,0),Jt.crossVectors(this.object.up,Jt)),Jt.multiplyScalar(e),this._panOffset.add(Jt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Jt.copy(s).sub(this.target);let r=Jt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new se,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function vx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Mx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Sx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Tp),this.state=mt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function bx(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Xi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=mt.DOLLY;break;case Xi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=mt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=mt.ROTATE}break;case Xi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=mt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=mt.PAN}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent(bu)}function Tx(i){switch(this.state){case mt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case mt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case mt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function wx(i){this.enabled===!1||this.enableZoom===!1||this.state!==mt.NONE||(i.preventDefault(),this.dispatchEvent(bu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Tp))}function Ax(i){this.enabled!==!1&&this._handleKeyDown(i)}function Ex(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case qi.ROTATE:if(this.enableRotate===!1){this.state=mt.NONE;break}this._handleTouchStartRotate(i),this.state=mt.TOUCH_ROTATE;break;case qi.PAN:if(this.enablePan===!1){this.state=mt.NONE;break}this._handleTouchStartPan(i),this.state=mt.TOUCH_PAN;break;default:this.state=mt.NONE}break;case 2:switch(this.touches.TWO){case qi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=mt.TOUCH_DOLLY_PAN;break;case qi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=mt.TOUCH_DOLLY_ROTATE;break;default:this.state=mt.NONE}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent(bu)}function Rx(i){switch(this._trackPointer(i),this.state){case mt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case mt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case mt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case mt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=mt.NONE}}function Cx(i){this.enabled!==!1&&i.preventDefault()}function Px(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ix(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Tu={name:"HorizontalBlurShader",uniforms:{tDiffuse:{value:null},h:{value:.001953125}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform float h;

		varying vec2 vUv;

		void main() {

			vec4 sum = vec4( 0.0 );

			sum += texture2D( tDiffuse, vec2( vUv.x - 4.0 * h, vUv.y ) ) * 0.051;
			sum += texture2D( tDiffuse, vec2( vUv.x - 3.0 * h, vUv.y ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x - 2.0 * h, vUv.y ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x - 1.0 * h, vUv.y ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
			sum += texture2D( tDiffuse, vec2( vUv.x + 1.0 * h, vUv.y ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x + 2.0 * h, vUv.y ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x + 3.0 * h, vUv.y ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x + 4.0 * h, vUv.y ) ) * 0.051;

			gl_FragColor = sum;

		}`};var wu={name:"VerticalBlurShader",uniforms:{tDiffuse:{value:null},v:{value:.001953125}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform float v;

		varying vec2 vUv;

		void main() {

			vec4 sum = vec4( 0.0 );

			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 4.0 * v ) ) * 0.051;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 3.0 * v ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 2.0 * v ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 1.0 * v ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 1.0 * v ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 2.0 * v ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 3.0 * v ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 4.0 * v ) ) * 0.051;

			gl_FragColor = sum;

		}`};var ai={m5:{f:{y:.14,p:[[1.9852,.9076],[2.0025,.9058],[2.0253,.9011],[2.0508,.8929],[2.0769,.882],[2.1028,.8692],[2.1284,.8555],[2.1538,.8412],[2.1789,.8266],[2.2037,.8114],[2.2279,.7954],[2.2515,.7785],[2.2741,.7604],[2.2953,.7408],[2.3149,.7197],[2.3325,.697],[2.3481,.6727],[2.3619,.6473],[2.3744,.6211],[2.386,.5945],[2.3972,.5677],[2.4081,.5407],[2.4188,.5136],[2.4294,.4865],[2.4396,.4592],[2.4494,.4319],[2.4583,.4042],[2.4659,.3762],[2.4721,.3479],[2.477,.3193],[2.4807,.2905],[2.4838,.2616],[2.4863,.2326],[2.4886,.2036],[2.4906,.1745],[2.4922,.1455],[2.4934,.1164],[2.4943,.0873],[2.495,.0582],[2.4955,.0291],[2.4956,0],[2.4955,-.0291],[2.495,-.0582],[2.4943,-.0873],[2.4934,-.1164],[2.4922,-.1455],[2.4906,-.1745],[2.4886,-.2036],[2.4863,-.2326],[2.4838,-.2616],[2.4807,-.2905],[2.477,-.3193],[2.4721,-.3479],[2.4659,-.3762],[2.4583,-.4042],[2.4494,-.4319],[2.4396,-.4592],[2.4294,-.4865],[2.4188,-.5136],[2.4081,-.5407],[2.3972,-.5677],[2.386,-.5945],[2.3744,-.6211],[2.3619,-.6473],[2.3481,-.6727],[2.3325,-.697],[2.3149,-.7197],[2.2953,-.7408],[2.2741,-.7604],[2.2515,-.7785],[2.2279,-.7954],[2.2037,-.8114],[2.1789,-.8266],[2.1538,-.8412],[2.1284,-.8555],[2.1028,-.8692],[2.0769,-.882],[2.0508,-.8929],[2.0253,-.9011],[2.0025,-.9058],[1.9852,-.9076]]},r:{y:.23,p:[[-2.0508,.8477],[-2.0675,.8442],[-2.0897,.8394],[-2.1149,.8339],[-2.1412,.8279],[-2.1676,.8214],[-2.1938,.8139],[-2.2194,.8051],[-2.2442,.7945],[-2.2675,.7815],[-2.2891,.7659],[-2.3089,.7479],[-2.3275,.7282],[-2.3454,.7077],[-2.3629,.6868],[-2.3794,.6654],[-2.3941,.643],[-2.406,.6192],[-2.4152,.5941],[-2.4225,.568],[-2.4287,.5415],[-2.4345,.5148],[-2.4403,.4881],[-2.4461,.4614],[-2.4518,.4347],[-2.4576,.4079],[-2.4631,.3812],[-2.4682,.3544],[-2.4725,.3275],[-2.4758,.3004],[-2.478,.2732],[-2.4796,.2459],[-2.4809,.2186],[-2.482,.1913],[-2.4829,.164],[-2.4836,.1367],[-2.4842,.1093],[-2.4846,.082],[-2.485,.0547],[-2.4853,.0273],[-2.4854,0],[-2.4853,-.0273],[-2.485,-.0547],[-2.4846,-.082],[-2.4842,-.1093],[-2.4836,-.1367],[-2.4829,-.164],[-2.482,-.1913],[-2.4809,-.2186],[-2.4796,-.2459],[-2.478,-.2732],[-2.4758,-.3004],[-2.4725,-.3275],[-2.4682,-.3544],[-2.4631,-.3812],[-2.4576,-.4079],[-2.4518,-.4347],[-2.4461,-.4614],[-2.4403,-.4881],[-2.4345,-.5148],[-2.4287,-.5415],[-2.4225,-.568],[-2.4152,-.5941],[-2.406,-.6192],[-2.3941,-.643],[-2.3794,-.6654],[-2.3629,-.6868],[-2.3454,-.7077],[-2.3275,-.7282],[-2.3089,-.7479],[-2.2891,-.7659],[-2.2675,-.7815],[-2.2442,-.7945],[-2.2194,-.8051],[-2.1938,-.8139],[-2.1676,-.8214],[-2.1412,-.8279],[-2.1149,-.8339],[-2.0897,-.8394],[-2.0675,-.8442],[-2.0508,-.8477]]},s:{y:.185,x:[-.93,-.887,-.844,-.8,-.757,-.714,-.671,-.628,-.584,-.541,-.498,-.455,-.412,-.369,-.325,-.282,-.239,-.196,-.153,-.109,-.066,-.023,.02,.063,.107,.15,.193,.236,.279,.323,.366,.409,.452,.495,.539,.582,.625,.668,.711,.754,.798,.841,.884,.927,.97,1.014,1.057,1.1],z:[.8984,.8978,.897,.8965,.8965,.897,.8978,.8987,.8998,.9008,.902,.9032,.9045,.906,.9076,.9091,.9108,.913,.916,.9199,.9241,.9277,.9302,.9313,.9315,.9312,.9306,.93,.9293,.9286,.9279,.9271,.9261,.9251,.9239,.9226,.9212,.9198,.9183,.9168,.915,.9132,.9112,.9092,.9073,.9057,.9044,.9038]},t:[[-2.42,1.0773,1.0483],[-2.42,1.0765,1.0482],[-2.42,1.0764,1.0482],[-2.42,1.0768,1.0482],[-2.41,1.0753,1.0485],[-2.41,1.0769,1.0481],[-2.41,1.0763,1.0475],[-2.4,1.0746,1.0475],[-2.41,1.0848,1.0462],[-2.4,1.0786,1.0456],[-2.4,1.0805,1.0446],[-2.39,1.0766,1.0437],[-2.38,1.0734,1.0428],[-2.36,1.064,1.0423],[-2.35,1.0608,1.0404],[-2.34,1.0178,1.0378]],m:{R:.35,Rr:.35,ax:[1.59,-1.38],wz:[.15,.15],h:1.47,c:"#0b0c0f",m:.35,r:.3,tx:.1,ry:.262,sy:.262}},rs6:{f:{y:.165,p:[[1.9674,.9439],[1.9859,.9401],[2.0102,.9341],[2.0377,.9264],[2.0664,.9176],[2.0951,.9083],[2.1236,.8981],[2.1514,.8866],[2.1779,.8729],[2.2028,.8566],[2.2255,.8374],[2.246,.8156],[2.2647,.7921],[2.2824,.7676],[2.2997,.7426],[2.3167,.7174],[2.3337,.6922],[2.3506,.667],[2.3673,.6416],[2.3838,.6161],[2.4001,.5905],[2.4157,.5646],[2.4301,.5381],[2.4425,.5108],[2.4523,.4825],[2.4597,.4534],[2.4655,.4237],[2.4703,.3938],[2.4744,.3637],[2.4779,.3335],[2.4808,.3033],[2.4833,.273],[2.4856,.2428],[2.4876,.2124],[2.4895,.1821],[2.4912,.1518],[2.4927,.1214],[2.494,.0911],[2.4949,.0607],[2.4955,.0304],[2.4956,0],[2.4955,-.0304],[2.4949,-.0607],[2.494,-.0911],[2.4927,-.1214],[2.4912,-.1518],[2.4895,-.1821],[2.4876,-.2124],[2.4856,-.2428],[2.4833,-.273],[2.4808,-.3033],[2.4779,-.3335],[2.4744,-.3637],[2.4703,-.3938],[2.4655,-.4237],[2.4597,-.4534],[2.4523,-.4825],[2.4425,-.5108],[2.4301,-.5381],[2.4157,-.5646],[2.4001,-.5905],[2.3838,-.6161],[2.3673,-.6416],[2.3506,-.667],[2.3337,-.6922],[2.3167,-.7174],[2.2997,-.7426],[2.2824,-.7676],[2.2647,-.7921],[2.246,-.8156],[2.2255,-.8374],[2.2028,-.8566],[2.1779,-.8729],[2.1514,-.8866],[2.1236,-.8981],[2.0951,-.9083],[2.0664,-.9176],[2.0377,-.9264],[2.0102,-.9341],[1.9859,-.9401],[1.9674,-.9439]]},r:{y:.25,p:[[-2.2201,.848],[-2.2333,.8417],[-2.2505,.8328],[-2.2689,.8214],[-2.2863,.8074],[-2.3012,.7907],[-2.3135,.7717],[-2.324,.7511],[-2.3336,.7298],[-2.3428,.7081],[-2.3516,.6863],[-2.3602,.6644],[-2.3686,.6424],[-2.3769,.6204],[-2.3851,.5983],[-2.3934,.5762],[-2.4016,.5542],[-2.4098,.5321],[-2.418,.51],[-2.4262,.488],[-2.4343,.4659],[-2.442,.4437],[-2.4489,.4213],[-2.4545,.3987],[-2.4587,.3757],[-2.4617,.3524],[-2.4641,.329],[-2.4663,.3056],[-2.4684,.2821],[-2.4705,.2587],[-2.4725,.2352],[-2.4743,.2117],[-2.4759,.1882],[-2.4771,.1647],[-2.4781,.1412],[-2.4789,.1177],[-2.4796,.0941],[-2.4803,.0706],[-2.4809,.0471],[-2.4814,.0235],[-2.4816,0],[-2.4814,-.0235],[-2.4809,-.0471],[-2.4803,-.0706],[-2.4796,-.0941],[-2.4789,-.1177],[-2.4781,-.1412],[-2.4771,-.1647],[-2.4759,-.1882],[-2.4743,-.2117],[-2.4725,-.2352],[-2.4705,-.2587],[-2.4684,-.2821],[-2.4663,-.3056],[-2.4641,-.329],[-2.4617,-.3524],[-2.4587,-.3757],[-2.4545,-.3987],[-2.4489,-.4213],[-2.442,-.4437],[-2.4343,-.4659],[-2.4262,-.488],[-2.418,-.51],[-2.4098,-.5321],[-2.4016,-.5542],[-2.3934,-.5762],[-2.3851,-.5983],[-2.3769,-.6204],[-2.3686,-.6424],[-2.3602,-.6644],[-2.3516,-.6863],[-2.3428,-.7081],[-2.3336,-.7298],[-2.324,-.7511],[-2.3135,-.7717],[-2.3012,-.7907],[-2.2863,-.8074],[-2.2689,-.8214],[-2.2505,-.8328],[-2.2333,-.8417],[-2.2201,-.848]]},s:{y:.18,x:[-.93,-.887,-.844,-.8,-.757,-.714,-.671,-.628,-.584,-.541,-.498,-.455,-.412,-.369,-.325,-.282,-.239,-.196,-.153,-.109,-.066,-.023,.02,.063,.107,.15,.193,.236,.279,.323,.366,.409,.452,.495,.539,.582,.625,.668,.711,.754,.798,.841,.884,.927,.97,1.014,1.057,1.1],z:[.9343,.9337,.9329,.932,.931,.9295,.9278,.9262,.925,.9245,.9246,.9251,.9256,.926,.926,.9255,.9245,.9231,.9216,.9204,.9198,.92,.9212,.9232,.9259,.9286,.9309,.9326,.9336,.9341,.9343,.9343,.934,.9334,.9325,.9312,.9297,.9281,.9269,.9264,.9267,.9278,.9292,.9308,.9326,.935,.9374,.9391]},t:[[-1.88,1.3723,1.387],[-1.88,1.371,1.387],[-1.87,1.3769,1.3875],[-1.87,1.3748,1.3864],[-1.88,1.3737,1.3862],[-1.88,1.3812,1.3881],[-1.88,1.3766,1.3858],[-1.87,1.3762,1.3838],[-1.86,1.3736,1.3811],[-1.85,1.371,1.379],[-1.83,1.3688,1.3764],[-1.82,1.3639,1.372],[-1.8,1.3611,1.3678],[-1.78,1.3532,1.3625],[-1.77,1.308,1.3347],[-1.62,1.304,1.3184]],m:{R:.35,Rr:.35,ax:[1.59,-1.38],wz:[.15,.15],h:1.47,c:"#0d1c5c",m:.6,r:.3,tx:.1,ry:.285,sy:.27}},x6:{f:{y:.23,p:[[2.0427,.932],[2.0668,.9231],[2.0939,.9087],[2.1149,.8875],[2.123,.8593],[2.1178,.8253],[2.1035,.7876],[2.0849,.7483],[2.065,.7086],[2.0452,.6693],[2.0269,.6322],[2.0131,.6014],[2.008,.583],[2.0148,.5815],[2.0331,.596],[2.0589,.6213],[2.0883,.6516],[2.119,.6835],[2.1498,.7149],[2.1805,.7433],[2.2107,.7636],[2.2396,.7696],[2.2667,.758],[2.2915,.7318],[2.3142,.6969],[2.335,.6581],[2.3539,.6177],[2.3705,.5763],[2.3845,.534],[2.3956,.4909],[2.404,.4471],[2.4103,.4028],[2.4152,.3583],[2.419,.3136],[2.4222,.2689],[2.4249,.2241],[2.4272,.1793],[2.4292,.1345],[2.4306,.0897],[2.4316,.0448],[2.4319,0],[2.4316,-.0448],[2.4306,-.0897],[2.4292,-.1345],[2.4272,-.1793],[2.4249,-.2241],[2.4222,-.2689],[2.419,-.3136],[2.4152,-.3583],[2.4103,-.4028],[2.404,-.4471],[2.3956,-.4909],[2.3845,-.534],[2.3705,-.5763],[2.3539,-.6177],[2.335,-.6581],[2.3142,-.6969],[2.2915,-.7318],[2.2667,-.758],[2.2396,-.7696],[2.2107,-.7636],[2.1805,-.7433],[2.1498,-.7149],[2.119,-.6835],[2.0883,-.6516],[2.0589,-.6213],[2.0331,-.596],[2.0148,-.5815],[2.008,-.583],[2.0131,-.6014],[2.0269,-.6322],[2.0452,-.6693],[2.065,-.7086],[2.0849,-.7483],[2.1035,-.7876],[2.1178,-.8253],[2.123,-.8593],[2.1149,-.8875],[2.0939,-.9087],[2.0668,-.9231],[2.0427,-.932]]},r:{y:.28,p:[[-1.9952,.916],[-2.0125,.9115],[-2.0355,.9054],[-2.0615,.898],[-2.0885,.8897],[-2.1156,.8806],[-2.1423,.8706],[-2.1682,.8592],[-2.1929,.8456],[-2.2159,.8294],[-2.237,.8109],[-2.2563,.7902],[-2.2739,.7679],[-2.2901,.7445],[-2.3055,.7204],[-2.3202,.6958],[-2.3343,.671],[-2.3477,.6458],[-2.3599,.62],[-2.3707,.5936],[-2.3802,.5667],[-2.3889,.5394],[-2.3969,.512],[-2.404,.4843],[-2.4101,.4564],[-2.4149,.4283],[-2.4188,.4],[-2.4223,.3715],[-2.4256,.3431],[-2.4288,.3146],[-2.4318,.2861],[-2.4345,.2576],[-2.4366,.2291],[-2.4378,.2005],[-2.4384,.1719],[-2.4386,.1433],[-2.4386,.1146],[-2.4386,.086],[-2.4386,.0573],[-2.4386,.0287],[-2.4386,0],[-2.4386,-.0287],[-2.4386,-.0573],[-2.4386,-.086],[-2.4386,-.1146],[-2.4386,-.1433],[-2.4384,-.1719],[-2.4378,-.2005],[-2.4366,-.2291],[-2.4345,-.2576],[-2.4318,-.2861],[-2.4288,-.3146],[-2.4256,-.3431],[-2.4223,-.3715],[-2.4188,-.4],[-2.4149,-.4283],[-2.4101,-.4564],[-2.404,-.4843],[-2.3969,-.512],[-2.3889,-.5394],[-2.3802,-.5667],[-2.3707,-.5936],[-2.3599,-.62],[-2.3477,-.6458],[-2.3343,-.671],[-2.3202,-.6958],[-2.3055,-.7204],[-2.2901,-.7445],[-2.2739,-.7679],[-2.2563,-.7902],[-2.237,-.8109],[-2.2159,-.8294],[-2.1929,-.8456],[-2.1682,-.8592],[-2.1423,-.8706],[-2.1156,-.8806],[-2.0885,-.8897],[-2.0615,-.898],[-2.0355,-.9054],[-2.0125,-.9115],[-1.9952,-.916]]},s:{y:.255,x:[-.93,-.887,-.844,-.8,-.757,-.714,-.671,-.628,-.584,-.541,-.498,-.455,-.412,-.369,-.325,-.282,-.239,-.196,-.153,-.109,-.066,-.023,.02,.063,.107,.15,.193,.236,.279,.323,.366,.409,.452,.495,.539,.582,.625,.668,.711,.754,.798,.841,.884,.927,.97,1.014,1.057,1.1],z:[.945,.9448,.9446,.9448,.9456,.9471,.9491,.9511,.9529,.9544,.9554,.9562,.9565,.9566,.9563,.9556,.9547,.9536,.9525,.9513,.9502,.9492,.9482,.9473,.9464,.9453,.9441,.9428,.9413,.9396,.9378,.9361,.9345,.9333,.9323,.9314,.9303,.929,.9277,.9266,.9258,.9251,.9247,.9244,.9241,.9239,.9237,.9236]},t:[[-2.41,1.1707,1.2572],[-2.41,1.1701,1.2572],[-2.41,1.1681,1.2573],[-2.41,1.1652,1.2578],[-2.41,1.1628,1.2585],[-2.4,1.173,1.2538],[-2.4,1.1675,1.2572],[-2.39,1.1746,1.2539],[-2.39,1.1664,1.2568],[-2.38,1.1712,1.2528],[-2.38,1.1615,1.2536],[-2.37,1.1635,1.2498],[-2.36,1.1647,1.2463],[-2.35,1.1639,1.2427],[-2.34,1.1593,1.2398],[-2.33,1.1488,1.2358]],m:{R:.35,Rr:.35,ax:[1.59,-1.38],wz:[.15,.15],h:1.47,c:"#101216",m:.45,r:.32,tx:.08,ry:.315,sy:.33,own:1}},golf75:{f:{y:.221,p:[[1.6293,.8386],[1.6458,.8362],[1.6675,.8318],[1.6916,.8249],[1.716,.8152],[1.7394,.803],[1.7616,.7884],[1.7828,.7721],[1.8033,.7547],[1.8234,.7368],[1.8434,.7187],[1.8633,.7005],[1.883,.6822],[1.9026,.6636],[1.922,.6449],[1.941,.6258],[1.9598,.6065],[1.9784,.587],[1.9966,.5671],[2.0142,.5469],[2.0306,.5258],[2.045,.5036],[2.0566,.48],[2.0654,.455],[2.0721,.4291],[2.0773,.4028],[2.0818,.3762],[2.0857,.3496],[2.0892,.3229],[2.0923,.2961],[2.095,.2693],[2.0973,.2424],[2.0992,.2155],[2.1007,.1886],[2.102,.1617],[2.103,.1348],[2.1039,.1078],[2.1044,.0809],[2.1048,.0539],[2.105,.027],[2.1051,0],[2.105,-.027],[2.1048,-.0539],[2.1044,-.0809],[2.1039,-.1078],[2.103,-.1348],[2.102,-.1617],[2.1007,-.1886],[2.0992,-.2155],[2.0973,-.2424],[2.095,-.2693],[2.0923,-.2961],[2.0892,-.3229],[2.0857,-.3496],[2.0818,-.3762],[2.0773,-.4028],[2.0721,-.4291],[2.0654,-.455],[2.0566,-.48],[2.045,-.5036],[2.0306,-.5258],[2.0142,-.5469],[1.9966,-.5671],[1.9784,-.587],[1.9598,-.6065],[1.941,-.6258],[1.922,-.6449],[1.9026,-.6636],[1.883,-.6822],[1.8633,-.7005],[1.8434,-.7187],[1.8234,-.7368],[1.8033,-.7547],[1.7828,-.7721],[1.7616,-.7884],[1.7394,-.803],[1.716,-.8152],[1.6916,-.8249],[1.6675,-.8318],[1.6458,-.8362],[1.6293,-.8386]]},r:{y:.291,p:[[-1.7295,.8334],[-1.7448,.8292],[-1.7649,.8229],[-1.7874,.8147],[-1.8103,.8046],[-1.8329,.793],[-1.8548,.7801],[-1.8761,.7661],[-1.8967,.7513],[-1.9167,.7356],[-1.9359,.7189],[-1.9541,.7012],[-1.9713,.6824],[-1.9874,.6628],[-2.0025,.6423],[-2.0163,.6211],[-2.0287,.599],[-2.0396,.5761],[-2.0489,.5525],[-2.0568,.5283],[-2.0637,.5038],[-2.07,.4791],[-2.0761,.4543],[-2.0821,.4295],[-2.088,.4047],[-2.0938,.3798],[-2.0992,.3549],[-2.1041,.3299],[-2.1086,.3048],[-2.1126,.2796],[-2.1164,.2543],[-2.1198,.2291],[-2.1228,.2037],[-2.1255,.1784],[-2.1278,.153],[-2.1296,.1275],[-2.131,.102],[-2.132,.0765],[-2.1328,.051],[-2.1332,.0255],[-2.1333,0],[-2.1332,-.0255],[-2.1328,-.051],[-2.132,-.0765],[-2.131,-.102],[-2.1296,-.1275],[-2.1278,-.153],[-2.1255,-.1784],[-2.1228,-.2037],[-2.1198,-.2291],[-2.1164,-.2543],[-2.1126,-.2796],[-2.1086,-.3048],[-2.1041,-.3299],[-2.0992,-.3549],[-2.0938,-.3798],[-2.088,-.4047],[-2.0821,-.4295],[-2.0761,-.4543],[-2.07,-.4791],[-2.0637,-.5038],[-2.0568,-.5283],[-2.0489,-.5525],[-2.0396,-.5761],[-2.0287,-.599],[-2.0163,-.6211],[-2.0025,-.6423],[-1.9874,-.6628],[-1.9713,-.6824],[-1.9541,-.7012],[-1.9359,-.7189],[-1.9167,-.7356],[-1.8967,-.7513],[-1.8761,-.7661],[-1.8548,-.7801],[-1.8329,-.793],[-1.8103,-.8046],[-1.7874,-.8147],[-1.7649,-.8229],[-1.7448,-.8292],[-1.7295,-.8334]]},s:{y:.235,x:[-.969,-.9312,-.8933,-.8555,-.8177,-.7799,-.742,-.7042,-.6664,-.6285,-.5907,-.5529,-.515,-.4772,-.4394,-.4016,-.3637,-.3259,-.2881,-.2502,-.2124,-.1746,-.1367,-.0989,-.0611,-.0233,.0146,.0524,.0902,.1281,.1659,.2037,.2416,.2794,.3172,.355,.3929,.4307,.4685,.5064,.5442,.582,.6199,.6577,.6955,.7333,.7712,.809],z:[.8354,.8358,.8364,.8369,.8374,.8379,.8384,.8387,.839,.8393,.8395,.8398,.8403,.8408,.8415,.8422,.8429,.8435,.844,.8443,.8445,.8446,.8446,.8445,.8443,.8441,.8439,.8436,.8433,.8431,.8429,.8427,.8427,.8427,.8427,.8428,.8429,.8431,.8434,.8437,.8442,.8447,.8453,.8461,.8468,.8476,.8481,.8485]},t:[[-1.784,1.2636,1.3832],[-1.7834,1.2639,1.3832],[-1.781,1.2639,1.3831],[-1.7764,1.2639,1.3828],[-1.7715,1.2645,1.3823],[-1.7664,1.2655,1.3816],[-1.761,1.2664,1.3803],[-1.7534,1.267,1.3788],[-1.744,1.2671,1.3772],[-1.7346,1.2666,1.3753],[-1.7276,1.2635,1.372],[-1.7246,1.255,1.3619],[-1.7242,1.2354,1.3315],[-1.7263,1.207,1.2844],[-1.736,1.1853,1.2506],[-1.752,1.1721,1.2332]],m:{c:"#8d9196",m:.6,r:.3,tx:-.05,R:.321,Rr:.321,ax:[1.23,-1.36],ry:.321,sy:.311,wz:[.09899999999999998,.09899999999999998],zo:[.849,.849],b:"hatch",h:1.491,own:0}},rs3:{f:{y:.226,p:[[1.701,.8867],[1.7184,.8836],[1.7413,.8783],[1.7668,.8707],[1.793,.8611],[1.819,.8499],[1.8447,.8377],[1.8701,.8247],[1.8949,.8108],[1.9193,.7961],[1.943,.7805],[1.9657,.7635],[1.9869,.745],[2.0063,.7246],[2.0239,.7026],[2.0399,.6792],[2.0549,.655],[2.0694,.6305],[2.0837,.6058],[2.0979,.5811],[2.112,.5563],[2.1257,.5314],[2.1385,.5061],[2.1497,.4801],[2.1587,.4534],[2.1655,.426],[2.1707,.3981],[2.1748,.3699],[2.1784,.3417],[2.1813,.3133],[2.1837,.2849],[2.1858,.2565],[2.1875,.228],[2.189,.1995],[2.1903,.1711],[2.1913,.1426],[2.1922,.1141],[2.1928,.0855],[2.1932,.057],[2.1935,.0285],[2.1936,0],[2.1935,-.0285],[2.1932,-.057],[2.1928,-.0855],[2.1922,-.1141],[2.1913,-.1426],[2.1903,-.1711],[2.189,-.1995],[2.1875,-.228],[2.1858,-.2565],[2.1837,-.2849],[2.1813,-.3133],[2.1784,-.3417],[2.1748,-.3699],[2.1707,-.3981],[2.1655,-.426],[2.1587,-.4534],[2.1497,-.4801],[2.1385,-.5061],[2.1257,-.5314],[2.112,-.5563],[2.0979,-.5811],[2.0837,-.6058],[2.0694,-.6305],[2.0549,-.655],[2.0399,-.6792],[2.0239,-.7026],[2.0063,-.7246],[1.9869,-.745],[1.9657,-.7635],[1.943,-.7805],[1.9193,-.7961],[1.8949,-.8108],[1.8701,-.8247],[1.8447,-.8377],[1.819,-.8499],[1.793,-.8611],[1.7668,-.8707],[1.7413,-.8783],[1.7184,-.8836],[1.701,-.8867]]},r:{y:.276,p:[[-1.7441,.8347],[-1.7633,.8276],[-1.7821,.815],[-1.7923,.7955],[-1.79,.7692],[-1.7776,.7381],[-1.76,.7048],[-1.7413,.6718],[-1.7249,.6425],[-1.7148,.622],[-1.7148,.6156],[-1.726,.6248],[-1.7457,.6459],[-1.7701,.6733],[-1.7962,.7025],[-1.823,.7304],[-1.8507,.7534],[-1.8798,.7666],[-1.9102,.7668],[-1.9412,.7544],[-1.9718,.7334],[-2.0018,.708],[-2.0308,.6805],[-2.0588,.6517],[-2.0851,.6216],[-2.1087,.5897],[-2.1284,.5558],[-2.1432,.5196],[-2.1534,.4815],[-2.1602,.4422],[-2.1648,.4024],[-2.1684,.3623],[-2.1715,.3221],[-2.1744,.2819],[-2.1769,.2417],[-2.1791,.2014],[-2.181,.1612],[-2.1823,.1209],[-2.1833,.0806],[-2.1838,.0403],[-2.184,0],[-2.1838,-.0403],[-2.1833,-.0806],[-2.1823,-.1209],[-2.181,-.1612],[-2.1791,-.2014],[-2.1769,-.2417],[-2.1744,-.2819],[-2.1715,-.3221],[-2.1684,-.3623],[-2.1648,-.4024],[-2.1602,-.4422],[-2.1534,-.4815],[-2.1432,-.5196],[-2.1284,-.5558],[-2.1087,-.5897],[-2.0851,-.6216],[-2.0588,-.6517],[-2.0308,-.6805],[-2.0018,-.708],[-1.9718,-.7334],[-1.9412,-.7544],[-1.9102,-.7668],[-1.8798,-.7666],[-1.8507,-.7534],[-1.823,-.7304],[-1.7962,-.7025],[-1.7701,-.6733],[-1.7457,-.6459],[-1.726,-.6248],[-1.7148,-.6156],[-1.7148,-.622],[-1.7249,-.6425],[-1.7413,-.6718],[-1.76,-.7048],[-1.7776,-.7381],[-1.79,-.7692],[-1.7923,-.7955],[-1.7821,-.815],[-1.7633,-.8276],[-1.7441,-.8347]]},s:{y:.205,x:[-.944,-.9057,-.8674,-.8292,-.7909,-.7526,-.7143,-.6761,-.6378,-.5995,-.5612,-.523,-.4847,-.4464,-.4081,-.3699,-.3316,-.2933,-.255,-.2167,-.1785,-.1402,-.1019,-.0636,-.0254,.0129,.0512,.0895,.1277,.166,.2043,.2426,.2809,.3191,.3574,.3957,.434,.4722,.5105,.5488,.5871,.6253,.6636,.7019,.7402,.7784,.8167,.855],z:[.8502,.8514,.8532,.8557,.8587,.8618,.8648,.8676,.87,.8722,.8742,.876,.8776,.879,.88,.8807,.8813,.8817,.882,.8823,.8825,.8828,.883,.8832,.8834,.8836,.8838,.884,.8841,.8841,.8839,.8836,.8831,.8825,.8817,.881,.8802,.8794,.8786,.8779,.8771,.8764,.8759,.8756,.8758,.8765,.8774,.8784]},t:[[-1.8045,1.1318,1.1794],[-1.8045,1.1317,1.1794],[-1.8045,1.1316,1.1793],[-1.8045,1.1312,1.179],[-1.8045,1.1308,1.1787],[-1.8039,1.1304,1.1784],[-1.8015,1.13,1.178],[-1.7969,1.1298,1.1778],[-1.792,1.1298,1.1776],[-1.7869,1.1298,1.1771],[-1.7808,1.13,1.1759],[-1.7703,1.1298,1.1745],[-1.7545,1.1292,1.1735],[-1.7387,1.1291,1.1728],[-1.7288,1.1294,1.171],[-1.7252,1.129,1.1681]],m:{c:"#4d5a2f",m:.4,r:.3,tx:0,R:.338,Rr:.338,ax:[1.293,-1.352],ry:.306,sy:.296,wz:[.1380796594619751,.1393431148529053],zo:[.9131593189239502,.8576862297058105],b:"hatch",h:1.459,own:0}},m3g80:{f:{y:.151,p:[[1.9334,.9444],[1.9512,.9416],[1.9746,.9371],[2.0009,.9307],[2.0277,.9223],[2.0535,.9114],[2.0775,.8972],[2.099,.8796],[2.1182,.8591],[2.1358,.8367],[2.1525,.8133],[2.1686,.7894],[2.1843,.7653],[2.1998,.741],[2.2149,.7164],[2.2297,.6917],[2.2442,.6667],[2.2583,.6416],[2.2718,.6162],[2.2847,.5904],[2.2967,.5643],[2.3077,.5377],[2.3178,.5107],[2.327,.4834],[2.3355,.4559],[2.3432,.4281],[2.3503,.4002],[2.3567,.3721],[2.3625,.3439],[2.3678,.3155],[2.3727,.2871],[2.377,.2586],[2.3808,.2301],[2.3841,.2014],[2.387,.1727],[2.3893,.144],[2.3912,.1152],[2.3927,.0865],[2.3938,.0576],[2.3945,.0288],[2.3947,0],[2.3945,-.0288],[2.3938,-.0576],[2.3927,-.0865],[2.3912,-.1152],[2.3893,-.144],[2.387,-.1727],[2.3841,-.2014],[2.3808,-.2301],[2.377,-.2586],[2.3727,-.2871],[2.3678,-.3155],[2.3625,-.3439],[2.3567,-.3721],[2.3503,-.4002],[2.3432,-.4281],[2.3355,-.4559],[2.327,-.4834],[2.3178,-.5107],[2.3077,-.5377],[2.2967,-.5643],[2.2847,-.5904],[2.2718,-.6162],[2.2583,-.6416],[2.2442,-.6667],[2.2297,-.6917],[2.2149,-.7164],[2.1998,-.741],[2.1843,-.7653],[2.1686,-.7894],[2.1525,-.8133],[2.1358,-.8367],[2.1182,-.8591],[2.099,-.8796],[2.0775,-.8972],[2.0535,-.9114],[2.0277,-.9223],[2.0009,-.9307],[1.9746,-.9371],[1.9512,-.9416],[1.9334,-.9444]]},r:{y:.246,p:[[-1.9072,.8778],[-1.9251,.8755],[-1.9489,.8724],[-1.9759,.8688],[-2.004,.8645],[-2.0321,.8589],[-2.0596,.8513],[-2.0861,.8412],[-2.1115,.8284],[-2.1358,.8133],[-2.1592,.7966],[-2.1818,.7787],[-2.2035,.7598],[-2.2241,.7397],[-2.2432,.7183],[-2.261,.6957],[-2.2777,.6722],[-2.2934,.648],[-2.3083,.6233],[-2.3221,.5981],[-2.3342,.5722],[-2.3443,.5454],[-2.3523,.5179],[-2.3585,.4898],[-2.3631,.4614],[-2.3664,.4328],[-2.369,.4041],[-2.3712,.3753],[-2.3734,.3464],[-2.3754,.3176],[-2.3775,.2888],[-2.3796,.2599],[-2.3815,.2311],[-2.3831,.2023],[-2.3843,.1734],[-2.385,.1445],[-2.3853,.1156],[-2.3854,.0867],[-2.3854,.0578],[-2.3854,.0289],[-2.3854,0],[-2.3854,-.0289],[-2.3854,-.0578],[-2.3854,-.0867],[-2.3853,-.1156],[-2.385,-.1445],[-2.3843,-.1734],[-2.3831,-.2023],[-2.3815,-.2311],[-2.3796,-.2599],[-2.3775,-.2888],[-2.3754,-.3176],[-2.3734,-.3464],[-2.3712,-.3753],[-2.369,-.4041],[-2.3664,-.4328],[-2.3631,-.4614],[-2.3585,-.4898],[-2.3523,-.5179],[-2.3443,-.5454],[-2.3342,-.5722],[-2.3221,-.5981],[-2.3083,-.6233],[-2.2934,-.648],[-2.2777,-.6722],[-2.261,-.6957],[-2.2432,-.7183],[-2.2241,-.7397],[-2.2035,-.7598],[-2.1818,-.7787],[-2.1592,-.7966],[-2.1358,-.8133],[-2.1115,-.8284],[-2.0861,-.8412],[-2.0596,-.8513],[-2.0321,-.8589],[-2.004,-.8645],[-1.9759,-.8688],[-1.9489,-.8724],[-1.9251,-.8755],[-1.9072,-.8778]]},s:{y:.155,x:[-.919,-.8763,-.8336,-.7908,-.7481,-.7054,-.6627,-.6199,-.5772,-.5345,-.4918,-.449,-.4063,-.3636,-.3209,-.2781,-.2354,-.1927,-.15,-.1073,-.0645,-.0218,.0209,.0636,.1064,.1491,.1918,.2345,.2773,.32,.3627,.4054,.4481,.4909,.5336,.5763,.619,.6618,.7045,.7472,.7899,.8327,.8754,.9181,.9608,1.0036,1.0463,1.089],z:[.8905,.8895,.8895,.8908,.893,.8954,.8973,.8987,.8995,.9001,.9003,.9005,.9005,.9004,.9003,.9002,.9001,.8999,.8997,.8994,.8991,.8988,.8985,.8981,.8977,.8973,.8969,.8964,.896,.8955,.8951,.8946,.8941,.8936,.8932,.8927,.8922,.8917,.8912,.8907,.8902,.8898,.8897,.8903,.8921,.8952,.8993,.9033]},t:[[-2.337,1.0411,1.0143],[-2.3364,1.041,1.0141],[-2.334,1.041,1.0133],[-2.33,1.0412,1.012],[-2.3275,1.0423,1.0106],[-2.3264,1.0441,1.0094],[-2.3234,1.0453,1.0089],[-2.3169,1.0455,1.0086],[-2.3094,1.0444,1.0079],[-2.301,1.0414,1.0067],[-2.2894,1.0376,1.0051],[-2.2769,1.0349,1.003],[-2.2629,1.0325,1.0002],[-2.2446,1.029,.9975],[-2.2272,1.024,.9955],[-2.2188,1.018,.9941]],m:{c:"#0c3a2c",m:.55,r:.3,tx:.05,R:.332,Rr:.334,ax:[1.521,-1.323],ry:.276,sy:.266,wz:[.1299852998256683,.14189631009101866],zo:[.9369705996513367,.9367926201820373],b:"sedan",h:1.432,own:0}},c63:{f:{y:.156,p:[[1.8226,.8704],[1.8248,.863],[1.8325,.8575],[1.848,.8575],[1.8705,.8634],[1.8971,.8723],[1.9252,.8802],[1.9535,.8837],[1.9811,.8805],[2.0074,.8702],[2.0317,.854],[2.0539,.8337],[2.0745,.8109],[2.094,.7869],[2.113,.7623],[2.1312,.7372],[2.1488,.7116],[2.1655,.6855],[2.1816,.6589],[2.1968,.6319],[2.2108,.6043],[2.2228,.576],[2.2328,.5469],[2.2409,.517],[2.2479,.4868],[2.2544,.4565],[2.2608,.4261],[2.2672,.3956],[2.2736,.3652],[2.28,.3348],[2.2863,.3044],[2.2927,.2739],[2.2991,.2435],[2.3054,.2131],[2.3118,.1827],[2.3182,.1522],[2.3245,.1218],[2.3307,.0914],[2.3363,.0609],[2.3405,.0305],[2.342,0],[2.3405,-.0305],[2.3363,-.0609],[2.3307,-.0914],[2.3245,-.1218],[2.3182,-.1522],[2.3118,-.1827],[2.3054,-.2131],[2.2991,-.2435],[2.2927,-.2739],[2.2863,-.3044],[2.28,-.3348],[2.2736,-.3652],[2.2672,-.3956],[2.2608,-.4261],[2.2544,-.4565],[2.2479,-.4868],[2.2409,-.517],[2.2328,-.5469],[2.2228,-.576],[2.2108,-.6043],[2.1968,-.6319],[2.1816,-.6589],[2.1655,-.6855],[2.1488,-.7116],[2.1312,-.7372],[2.113,-.7623],[2.094,-.7869],[2.0745,-.8109],[2.0539,-.8337],[2.0317,-.854],[2.0074,-.8702],[1.9811,-.8805],[1.9535,-.8837],[1.9252,-.8802],[1.8971,-.8723],[1.8705,-.8634],[1.848,-.8575],[1.8325,-.8575],[1.8248,-.863],[1.8226,-.8704]]},r:{y:.266,p:[[-1.8969,.8375],[-1.9131,.8314],[-1.9344,.8232],[-1.9586,.8136],[-1.9838,.8035],[-2.0094,.7932],[-2.0349,.7829],[-2.0605,.7725],[-2.0861,.7622],[-2.1116,.7518],[-2.1371,.7413],[-2.1622,.7302],[-2.1868,.718],[-2.2104,.7043],[-2.2324,.6884],[-2.2524,.6703],[-2.2697,.6499],[-2.2838,.6272],[-2.2944,.6026],[-2.3017,.5767],[-2.3065,.5499],[-2.31,.5226],[-2.3129,.4952],[-2.3156,.4678],[-2.3183,.4403],[-2.3209,.4129],[-2.3236,.3854],[-2.3261,.358],[-2.3286,.3305],[-2.3308,.303],[-2.3328,.2755],[-2.3345,.248],[-2.3361,.2205],[-2.3375,.1929],[-2.3388,.1654],[-2.34,.1378],[-2.3409,.1103],[-2.3417,.0827],[-2.3423,.0551],[-2.3428,.0276],[-2.343,0],[-2.3428,-.0276],[-2.3423,-.0551],[-2.3417,-.0827],[-2.3409,-.1103],[-2.34,-.1378],[-2.3388,-.1654],[-2.3375,-.1929],[-2.3361,-.2205],[-2.3345,-.248],[-2.3328,-.2755],[-2.3308,-.303],[-2.3286,-.3305],[-2.3261,-.358],[-2.3236,-.3854],[-2.3209,-.4129],[-2.3183,-.4403],[-2.3156,-.4678],[-2.3129,-.4952],[-2.31,-.5226],[-2.3065,-.5499],[-2.3017,-.5767],[-2.2944,-.6026],[-2.2838,-.6272],[-2.2697,-.6499],[-2.2524,-.6703],[-2.2324,-.6884],[-2.2104,-.7043],[-2.1868,-.718],[-2.1622,-.7302],[-2.1371,-.7413],[-2.1116,-.7518],[-2.0861,-.7622],[-2.0605,-.7725],[-2.0349,-.7829],[-2.0094,-.7932],[-1.9838,-.8035],[-1.9586,-.8136],[-1.9344,-.8232],[-1.9131,-.8314],[-1.8969,-.8375]]},s:{y:.165,x:[-.893,-.8523,-.8117,-.771,-.7304,-.6897,-.649,-.6084,-.5677,-.5271,-.4864,-.4457,-.4051,-.3644,-.3238,-.2831,-.2424,-.2018,-.1611,-.1205,-.0798,-.0391,.0015,.0422,.0828,.1235,.1641,.2048,.2455,.2861,.3268,.3674,.4081,.4488,.4894,.5301,.5707,.6114,.6521,.6927,.7334,.774,.8147,.8554,.896,.9367,.9773,1.018],z:[.8764,.8754,.8752,.8761,.878,.8802,.8826,.8849,.8874,.89,.8926,.895,.8968,.8976,.8976,.8968,.8955,.8939,.892,.89,.8879,.8859,.8839,.8821,.8807,.8795,.8785,.8776,.8765,.8752,.8737,.8721,.8703,.8683,.8663,.8643,.8622,.8602,.8583,.8564,.8548,.8532,.8519,.8511,.8511,.8526,.8555,.8591]},t:[[-2.2235,1.0334,1.0375],[-2.2229,1.0337,1.0374],[-2.2205,1.0325,1.037],[-2.2159,1.0306,1.0364],[-2.211,1.0288,1.0353],[-2.2059,1.0266,1.0339],[-2.2005,1.0236,1.0324],[-2.1929,1.021,1.0307],[-2.1834,1.0187,1.029],[-2.1729,1.0162,1.0271],[-2.1605,1.0137,1.025],[-2.1465,1.0108,1.0226],[-2.1335,1.0065,1.0199],[-2.1212,1.002,1.0174],[-2.1101,.9991,1.0156],[-2.1047,.9976,1.0142]],m:{c:"#e6e7e6",m:.1,r:.3,tx:-.45,R:.326,Rr:.326,ax:[1.444,-1.289],ry:.296,sy:.286,wz:[.126,.126],zo:[.907,.907],b:"coupe",h:1.398,own:0}},m4f82:{f:{y:.076,p:[[1.9233,.8861],[1.9387,.8812],[1.9587,.8736],[1.981,.8636],[2.0036,.8516],[2.0255,.838],[2.0461,.8227],[2.065,.8055],[2.0821,.7863],[2.0977,.7658],[2.1123,.7443],[2.1261,.7222],[2.1392,.6997],[2.1518,.6769],[2.1638,.6538],[2.1754,.6304],[2.1865,.6069],[2.1973,.5832],[2.2077,.5593],[2.2176,.5352],[2.2272,.5109],[2.2366,.4866],[2.2458,.4622],[2.2548,.4378],[2.2632,.4132],[2.2705,.3884],[2.2764,.3632],[2.2808,.3376],[2.2843,.3119],[2.2874,.286],[2.2902,.2601],[2.293,.2342],[2.2956,.2082],[2.2979,.1823],[2.2998,.1563],[2.3012,.1303],[2.3022,.1042],[2.303,.0782],[2.3038,.0521],[2.3043,.0261],[2.3045,0],[2.3043,-.0261],[2.3038,-.0521],[2.303,-.0782],[2.3022,-.1042],[2.3012,-.1303],[2.2998,-.1563],[2.2979,-.1823],[2.2956,-.2082],[2.293,-.2342],[2.2902,-.2601],[2.2874,-.286],[2.2843,-.3119],[2.2808,-.3376],[2.2764,-.3632],[2.2705,-.3884],[2.2632,-.4132],[2.2548,-.4378],[2.2458,-.4622],[2.2366,-.4866],[2.2272,-.5109],[2.2176,-.5352],[2.2077,-.5593],[2.1973,-.5832],[2.1865,-.6069],[2.1754,-.6304],[2.1638,-.6538],[2.1518,-.6769],[2.1392,-.6997],[2.1261,-.7222],[2.1123,-.7443],[2.0977,-.7658],[2.0821,-.7863],[2.065,-.8055],[2.0461,-.8227],[2.0255,-.838],[2.0036,-.8516],[1.981,-.8636],[1.9587,-.8736],[1.9387,-.8812],[1.9233,-.8861]]},r:{y:.191,p:[[-1.8399,.8674],[-1.8573,.8627],[-1.8805,.8565],[-1.9068,.8492],[-1.9342,.8415],[-1.962,.8334],[-1.9897,.8252],[-2.0173,.8167],[-2.0448,.8078],[-2.0721,.7984],[-2.099,.7882],[-2.1253,.7769],[-2.1499,.7636],[-2.1716,.7472],[-2.1897,.727],[-2.2041,.7034],[-2.2161,.6778],[-2.2267,.6511],[-2.2367,.624],[-2.2463,.5967],[-2.2555,.5693],[-2.2644,.5418],[-2.2729,.5142],[-2.2812,.4865],[-2.2892,.4587],[-2.2967,.4308],[-2.3034,.4028],[-2.3091,.3745],[-2.3137,.346],[-2.3174,.3174],[-2.3204,.2886],[-2.323,.2599],[-2.3253,.231],[-2.3273,.2022],[-2.329,.1733],[-2.3305,.1445],[-2.3316,.1156],[-2.3326,.0867],[-2.3333,.0578],[-2.3339,.0289],[-2.3341,0],[-2.3339,-.0289],[-2.3333,-.0578],[-2.3326,-.0867],[-2.3316,-.1156],[-2.3305,-.1445],[-2.329,-.1733],[-2.3273,-.2022],[-2.3253,-.231],[-2.323,-.2599],[-2.3204,-.2886],[-2.3174,-.3174],[-2.3137,-.346],[-2.3091,-.3745],[-2.3034,-.4028],[-2.2967,-.4308],[-2.2892,-.4587],[-2.2812,-.4865],[-2.2729,-.5142],[-2.2644,-.5418],[-2.2555,-.5693],[-2.2463,-.5967],[-2.2367,-.624],[-2.2267,-.6511],[-2.2161,-.6778],[-2.2041,-.7034],[-2.1897,-.727],[-2.1716,-.7472],[-2.1499,-.7636],[-2.1253,-.7769],[-2.099,-.7882],[-2.0721,-.7984],[-2.0448,-.8078],[-2.0173,-.8167],[-1.9897,-.8252],[-1.962,-.8334],[-1.9342,-.8415],[-1.9068,-.8492],[-1.8805,-.8565],[-1.8573,-.8627],[-1.8399,-.8674]]},s:{y:.085,x:[-.885,-.8428,-.8007,-.7585,-.7163,-.6741,-.632,-.5898,-.5476,-.5055,-.4633,-.4211,-.379,-.3368,-.2946,-.2524,-.2103,-.1681,-.1259,-.0838,-.0416,6e-4,.0427,.0849,.1271,.1693,.2114,.2536,.2958,.3379,.3801,.4223,.4644,.5066,.5488,.591,.6331,.6753,.7175,.7596,.8018,.844,.8861,.9283,.9705,1.0127,1.0548,1.097],z:[.8993,.8969,.8944,.8923,.8911,.8907,.891,.8917,.8925,.8933,.8941,.8948,.8954,.8957,.8958,.8957,.8955,.8952,.895,.8947,.8944,.8939,.8932,.8922,.8911,.8899,.8887,.8874,.8862,.885,.8837,.8823,.8808,.8792,.8777,.8764,.8753,.8746,.8741,.8737,.8735,.8734,.8735,.8742,.8756,.8777,.8801,.8824]},t:[[-2.2655,.9497,.9415],[-2.2649,.9497,.9413],[-2.2625,.9492,.9409],[-2.2585,.9482,.9403],[-2.2555,.947,.9395],[-2.2525,.9453,.9382],[-2.2479,.9427,.9364],[-2.2425,.9391,.9342],[-2.2349,.9356,.9317],[-2.2254,.9317,.9289],[-2.2149,.9272,.926],[-2.2025,.9226,.9229],[-2.188,.9176,.9198],[-2.1737,.9128,.9169],[-2.1622,.9089,.9147],[-2.1567,.9055,.9127]],m:{c:"#c08a1e",m:.6,r:.3,tx:-.45,R:.331,Rr:.337,ax:[1.528,-1.292],ry:.221,sy:.211,wz:[.10889973926544189,.13684451985359192],zo:[.845,.885],b:"coupe",h:1.301,own:0}},g63:{f:{y:.406,p:[[2.0029,.8941],[2.0177,.8977],[2.0384,.8987],[2.0626,.8958],[2.088,.8888],[2.1125,.8781],[2.135,.8639],[2.1549,.8461],[2.1724,.8255],[2.1885,.8032],[2.2038,.78],[2.2189,.7567],[2.234,.7332],[2.2491,.7098],[2.2642,.6863],[2.2792,.6629],[2.2943,.6395],[2.3094,.616],[2.3244,.5926],[2.3394,.5691],[2.3541,.5455],[2.368,.5215],[2.3802,.4969],[2.3899,.4713],[2.3967,.4448],[2.4009,.4176],[2.4032,.39],[2.4042,.3623],[2.4046,.3344],[2.4047,.3066],[2.4047,.2787],[2.4047,.2508],[2.4047,.223],[2.4047,.1951],[2.4047,.1672],[2.4047,.1393],[2.4047,.1115],[2.4047,.0836],[2.4047,.0557],[2.4047,.0279],[2.4047,0],[2.4047,-.0279],[2.4047,-.0557],[2.4047,-.0836],[2.4047,-.1115],[2.4047,-.1393],[2.4047,-.1672],[2.4047,-.1951],[2.4047,-.223],[2.4047,-.2508],[2.4047,-.2787],[2.4047,-.3066],[2.4046,-.3344],[2.4042,-.3623],[2.4032,-.39],[2.4009,-.4176],[2.3967,-.4448],[2.3899,-.4713],[2.3802,-.4969],[2.368,-.5215],[2.3541,-.5455],[2.3394,-.5691],[2.3244,-.5926],[2.3094,-.616],[2.2943,-.6395],[2.2792,-.6629],[2.2642,-.6863],[2.2491,-.7098],[2.234,-.7332],[2.2189,-.7567],[2.2038,-.78],[2.1885,-.8032],[2.1724,-.8255],[2.1549,-.8461],[2.135,-.8639],[2.1125,-.8781],[2.088,-.8888],[2.0626,-.8958],[2.0384,-.8987],[2.0177,-.8977],[2.0029,-.8941]]},r:{y:.426,p:[[-1.8358,.942],[-1.8552,.9426],[-1.8808,.9431],[-1.9101,.9431],[-1.9406,.9425],[-1.9715,.9413],[-2.0023,.9391],[-2.0327,.9352],[-2.0623,.9286],[-2.0903,.9184],[-2.1155,.904],[-2.1365,.8849],[-2.152,.8612],[-2.1624,.834],[-2.1689,.8045],[-2.1731,.7741],[-2.1759,.7433],[-2.178,.7125],[-2.1797,.6815],[-2.181,.6506],[-2.1822,.6196],[-2.1832,.5886],[-2.184,.5577],[-2.1848,.5267],[-2.1856,.4957],[-2.1863,.4647],[-2.1869,.4338],[-2.1875,.4028],[-2.1879,.3718],[-2.1882,.3408],[-2.1884,.3098],[-2.1885,.2789],[-2.1885,.2479],[-2.1885,.2169],[-2.1885,.1859],[-2.1885,.1549],[-2.1885,.1239],[-2.1885,.093],[-2.1885,.062],[-2.1885,.031],[-2.1885,0],[-2.1885,-.031],[-2.1885,-.062],[-2.1885,-.093],[-2.1885,-.1239],[-2.1885,-.1549],[-2.1885,-.1859],[-2.1885,-.2169],[-2.1885,-.2479],[-2.1885,-.2789],[-2.1884,-.3098],[-2.1882,-.3408],[-2.1879,-.3718],[-2.1875,-.4028],[-2.1869,-.4338],[-2.1863,-.4647],[-2.1856,-.4957],[-2.1848,-.5267],[-2.184,-.5577],[-2.1832,-.5886],[-2.1822,-.6196],[-2.181,-.6506],[-2.1797,-.6815],[-2.178,-.7125],[-2.1759,-.7433],[-2.1731,-.7741],[-2.1689,-.8045],[-2.1624,-.834],[-2.152,-.8612],[-2.1365,-.8849],[-2.1155,-.904],[-2.0903,-.9184],[-2.0623,-.9286],[-2.0327,-.9352],[-2.0023,-.9391],[-1.9715,-.9413],[-1.9406,-.9425],[-1.9101,-.9431],[-1.8808,-.9431],[-1.8552,-.9426],[-1.8358,-.942]]},s:{y:.42,x:[-.855,-.8157,-.7764,-.7371,-.6978,-.6585,-.6192,-.5799,-.5406,-.5013,-.462,-.4227,-.3834,-.3441,-.3048,-.2655,-.2262,-.1869,-.1476,-.1083,-.069,-.0297,.0096,.0489,.0881,.1274,.1667,.206,.2453,.2846,.3239,.3632,.4025,.4418,.4811,.5204,.5597,.599,.6383,.6776,.7169,.7562,.7955,.8348,.8741,.9134,.9527,.992],z:[.9646,.9715,.9773,.9809,.9827,.9833,.9834,.9834,.9833,.9833,.9832,.9831,.9831,.983,.9829,.9829,.9828,.9827,.9827,.9826,.9825,.9825,.9824,.9824,.9823,.9822,.9822,.9821,.982,.982,.9819,.9818,.9818,.9817,.9816,.9816,.9815,.9814,.9813,.9813,.9812,.9812,.9814,.9819,.9829,.9844,.9862,.9878]},t:[[-1.9665,1.9198,1.9767],[-1.9665,1.9198,1.9766],[-1.9665,1.9198,1.9764],[-1.9665,1.9198,1.9762],[-1.9665,1.9197,1.9759],[-1.9665,1.9197,1.9757],[-1.9665,1.9196,1.9754],[-1.9665,1.9196,1.975],[-1.9665,1.9195,1.9743],[-1.9665,1.9195,1.9735],[-1.9665,1.9194,1.9727],[-1.9665,1.9193,1.9719],[-1.9665,1.9193,1.9712],[-1.9665,1.9192,1.9706],[-1.9665,1.9192,1.9701],[-1.9665,1.9191,1.9698]],m:{c:"#0c0d0f",m:.35,r:.3,tx:.35,R:.43,Rr:.43,ax:[1.522,-1.355],ry:.456,sy:.446,wz:[.16149999999999998,.16149999999999998],zo:[.96,.96],b:"suv",h:1.989,own:0}},amggt:{f:{y:.166,p:[[1.799,.9034],[1.8149,.8978],[1.8354,.8891],[1.8581,.8777],[1.8809,.864],[1.9028,.8483],[1.9234,.831],[1.9428,.8121],[1.9614,.7923],[1.9794,.772],[1.9971,.7513],[2.0144,.7302],[2.031,.7087],[2.0471,.6868],[2.0624,.6643],[2.0772,.6414],[2.0914,.6182],[2.1051,.5947],[2.1184,.571],[2.1315,.5471],[2.1445,.5231],[2.1573,.4991],[2.1701,.475],[2.1826,.4508],[2.1945,.4264],[2.2053,.4016],[2.2144,.3762],[2.2218,.3501],[2.2281,.3237],[2.2337,.2971],[2.239,.2704],[2.2441,.2436],[2.2488,.2168],[2.2531,.1899],[2.2567,.1629],[2.2598,.1359],[2.2622,.1088],[2.2641,.0816],[2.2654,.0544],[2.2662,.0272],[2.2665,0],[2.2662,-.0272],[2.2654,-.0544],[2.2641,-.0816],[2.2622,-.1088],[2.2598,-.1359],[2.2567,-.1629],[2.2531,-.1899],[2.2488,-.2168],[2.2441,-.2436],[2.239,-.2704],[2.2337,-.2971],[2.2281,-.3237],[2.2218,-.3501],[2.2144,-.3762],[2.2053,-.4016],[2.1945,-.4264],[2.1826,-.4508],[2.1701,-.475],[2.1573,-.4991],[2.1445,-.5231],[2.1315,-.5471],[2.1184,-.571],[2.1051,-.5947],[2.0914,-.6182],[2.0772,-.6414],[2.0624,-.6643],[2.0471,-.6868],[2.031,-.7087],[2.0144,-.7302],[1.9971,-.7513],[1.9794,-.772],[1.9614,-.7923],[1.9428,-.8121],[1.9234,-.831],[1.9028,-.8483],[1.8809,-.864],[1.8581,-.8777],[1.8354,-.8891],[1.8149,-.8978],[1.799,-.9034]]},r:{y:.246,p:[[-1.7794,.8937],[-1.7953,.8872],[-1.8163,.8784],[-1.84,.8682],[-1.8647,.857],[-1.8894,.8452],[-1.9136,.8325],[-1.9371,.8186],[-1.9597,.8033],[-1.9812,.7867],[-2.0013,.7685],[-2.0196,.7486],[-2.0362,.7271],[-2.0514,.7045],[-2.0655,.6811],[-2.0789,.6572],[-2.0918,.633],[-2.1042,.6086],[-2.1162,.5839],[-2.1275,.5589],[-2.1382,.5337],[-2.1484,.5082],[-2.1582,.4826],[-2.1677,.4569],[-2.1769,.4311],[-2.1857,.4051],[-2.1941,.379],[-2.2019,.3527],[-2.2089,.3263],[-2.215,.2996],[-2.2204,.2727],[-2.2252,.2457],[-2.2294,.2186],[-2.2331,.1915],[-2.2362,.1642],[-2.2386,.1369],[-2.2406,.1096],[-2.2422,.0822],[-2.2435,.0548],[-2.2443,.0274],[-2.2446,0],[-2.2443,-.0274],[-2.2435,-.0548],[-2.2422,-.0822],[-2.2406,-.1096],[-2.2386,-.1369],[-2.2362,-.1642],[-2.2331,-.1915],[-2.2294,-.2186],[-2.2252,-.2457],[-2.2204,-.2727],[-2.215,-.2996],[-2.2089,-.3263],[-2.2019,-.3527],[-2.1941,-.379],[-2.1857,-.4051],[-2.1769,-.4311],[-2.1677,-.4569],[-2.1582,-.4826],[-2.1484,-.5082],[-2.1382,-.5337],[-2.1275,-.5589],[-2.1162,-.5839],[-2.1042,-.6086],[-2.0918,-.633],[-2.0789,-.6572],[-2.0655,-.6811],[-2.0514,-.7045],[-2.0362,-.7271],[-2.0196,-.7486],[-2.0013,-.7685],[-1.9812,-.7867],[-1.9597,-.8033],[-1.9371,-.8186],[-1.9136,-.8325],[-1.8894,-.8452],[-1.8647,-.857],[-1.84,-.8682],[-1.8163,-.8784],[-1.7953,-.8872],[-1.7794,-.8937]]},s:{y:.16,x:[-.829,-.7913,-.7537,-.716,-.6784,-.6407,-.603,-.5654,-.5277,-.4901,-.4524,-.4147,-.3771,-.3394,-.3018,-.2641,-.2264,-.1888,-.1511,-.1135,-.0758,-.0381,-5e-4,.0372,.0748,.1125,.1501,.1878,.2255,.2631,.3008,.3384,.3761,.4138,.4514,.4891,.5267,.5644,.6021,.6397,.6774,.715,.7527,.7904,.828,.8657,.9033,.941],z:[.9694,.9687,.968,.9674,.967,.9667,.9666,.9665,.9664,.9664,.9663,.9661,.9659,.9657,.9654,.9651,.9648,.9645,.9641,.9637,.9633,.9629,.9625,.9621,.9617,.9613,.9609,.9605,.9601,.9597,.9593,.9588,.9583,.9578,.9572,.9566,.956,.9554,.955,.9548,.9549,.9552,.956,.957,.9582,.9595,.9606,.9615]},t:[[-2.163,.8546,.8852],[-2.163,.8542,.885],[-2.163,.8531,.8843],[-2.1624,.8516,.8833],[-2.16,.8502,.8823],[-2.1554,.8486,.8815],[-2.1505,.8467,.8805],[-2.1454,.8447,.8795],[-2.14,.8425,.8783],[-2.1329,.8404,.877],[-2.1247,.8378,.8749],[-2.1134,.8344,.8723],[-2.0949,.8316,.8704],[-2.0748,.8307,.8693],[-2.0603,.8308,.8688],[-2.0543,.8304,.8685]],m:{c:"#b7a010",m:.5,r:.3,tx:-.7,R:.345,Rr:.356,ax:[1.386,-1.255],ry:.276,sy:.266,wz:[.1325,.15699999999999997],zo:[.965,.981],b:"coupe",h:1.294,own:0}}};var Ut=Math.PI,ji=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Ce=(i,e,t)=>i+(e-i)*t,yt=(i,e,t)=>(t=ji((t-i)/(e-i)),t*t*(3-2*t)),li=i=>ai[i].m,$i=class{constructor(e,t){this.y=t,this.p=e.map(s=>new se(s[0],s[1]));let n=this.p.length;this.d=[0];for(let s=1;s<n;s++)this.d.push(this.d[s-1]+this.p[s].distanceTo(this.p[s-1]));this.len=this.d[n-1]}at(e){let t=ji(e)*this.len,n=1;for(;n<this.d.length-1&&this.d[n]<t;)n++;let s=(t-this.d[n-1])/(this.d[n]-this.d[n-1]||1),r=this.p[n-1],o=this.p[n];return{x:Ce(r.x,o.x,s),z:Ce(r.y,o.y,s)}}frame(e){let n=this.at(e-.004),s=this.at(e+.004),r=this.at(e),o=s.z-n.z,a=-(s.x-n.x),l=Math.hypot(o,a)||1;return o/=l,a/=l,(o*this.sx+a*Math.sign(r.z||1)*(this.side?1:0)<0||this.side&&a*this.side<0)&&(o=-o,a=-a),{x:r.x,z:r.z,nx:o,nz:a}}};function Nt(i,e,t,n,s){let r=[],o=[],a=[],l=0,c=[];for(let u=0;u<=n;u++){let d=Ce(e,t,u/n),f=i.frame(d),p=s(d,(d-e)/(t-e));l=p.length,c.push(p.map(([x,m])=>[f.x+f.nx*x,i.y+m,f.z+f.nz*x]))}for(let u=0;u<l;u++){let d=(u+1)%l,f=r.length/3,p=0;for(let x=0;x<=n;x++){let m=c[x][u],g=c[x][d];r.push(...m,...g);let M=Ce(e,t,x/n)*i.len;p=Math.hypot(m[0]-g[0],m[1]-g[1],m[2]-g[2]),o.push(M*8,0,M*8,p*8)}for(let x=0;x<n;x++){let m=f+x*2;a.push(m,m+1,m+2,m+1,m+3,m+2)}}for(let u of[0,n]){let d=r.length/3;for(let f of c[u])r.push(...f),o.push(0,0);for(let f=1;f<l-1;f++)u?a.push(d,d+f+1,d+f):a.push(d,d+f,d+f+1)}let h=new Rt;return h.setAttribute("position",new _t(r,3)),h.setAttribute("uv",new _t(o,2)),h.setIndex(a),h.computeVertexNormals(),h}function Ii(i,e,t,n){let s=new Si(i.map(a=>new se(...a))),r=new Vi(s,{depth:e,bevelEnabled:!0,bevelSize:.0015,bevelThickness:.0015,bevelSegments:1});r.translate(0,0,-e/2);let o=new Ze().makeBasis(new P(t.nx,0,t.nz),new P(0,1,0),new P(-t.nz,0,t.nx)).setPosition(t.x,n,t.z);return o.determinant()<0&&o.makeBasis(new P(t.nx,0,t.nz),new P(0,1,0),new P(t.nz,0,-t.nx)).setPosition(t.x,n,t.z),r.applyMatrix4(o),r.setAttribute("uv",r.attributes.uv),r.index?r.toNonIndexed():r}var Gt=i=>fr(i.map(e=>{e=e.index?e.toNonIndexed():e;for(let t in e.attributes)/position|normal|uv$/.test(t)||e.deleteAttribute(t);return e})),en=(i,e)=>{let t=ai[i][e],n=new $i(t.p||t.x.map((s,r)=>[s,t.z[r]]),e=="r"?li(i).ry:t.y);return n.sx=e=="r"?-1:1,n},Mn=(i,e,t=.01,n=.07)=>[[-n,-t],[i-.012,-t],[i,-t*.4],[i+.004,e],[i-.004,e],[i-.012,.002],[-n,.002]],Zi={lip1:i=>{let e=en(i,"f");return Gt([Nt(e,.03,.97,90,t=>{let n=Math.min(t,1-t),s=yt(.03,.16,n),r=yt(.18,.42,n);return Mn(Ce(.012,.055,s)-.01*r,Ce(.03,.01,s))})])},lip2:i=>{let e=en(i,"f"),t=[Nt(e,.02,.98,90,s=>{let r=Math.min(s,1-s),o=yt(.02,.14,r),a=yt(.2,.44,r);return Mn(Ce(.016,.078,o)-.014*a,Ce(.045,.012,o),.01)})],n=en(i,"f");n.y+=.03;for(let[s,r]of[[.06,.3],[.7,.94]])t.push(Nt(n,s,r,26,(o,a)=>{let l=Math.sin(Ut*a);return Mn(.022+.03*Math.pow(l,.6),.008,.007,.03)}));for(let s of[.13,.21,.79,.87])t.push(Ii([[-.01,-.03],[.058,-.03],[.048,.004],[-.01,.004]],.006,e.frame(s),e.y+.03));return Gt(t)},lip3:i=>{let e=en(i,"f"),t=[Nt(e,.02,.98,90,n=>{let s=Math.min(n,1-n),r=yt(.02,.12,s),o=yt(.3,.48,s);return Mn(Ce(.014,.066,r)-.028*o,Ce(.05,.008,r),.012)})];for(let n of[.2,.27,.34,.66,.73,.8])t.push(Ii([[-.02,0],[.052,0],[.04,.028],[-.02,.04]],.006,e.frame(n),e.y));return Gt(t)},skirt1:i=>Gt([1,-1].map(e=>{let t=ai[i].s,n=new $i(t.x.map((s,r)=>[s,t.z[r]*e]),t.y);return n.sx=0,n.side=e,Nt(n,0,1,46,s=>{let r=Math.min(s,1-s),o=yt(0,.1,r);return Mn(Ce(.004,.046,o),Ce(.004,.012,o),.01,.1)})})),skirt2:i=>Gt([1,-1].flatMap(e=>{let t=ai[i].s,n=new $i(t.x.map((r,o)=>[r,t.z[o]*e]),t.y);n.sx=0,n.side=e;let s=[Nt(n,0,1,46,r=>{let o=yt(0,.08,Math.min(r,1-r)),a=yt(.3,.02,r);return Mn(Ce(.004,.052,o)+.014*a*o,Ce(.004,.012,o)+.04*a*o,.01,.1)})];for(let r of[.1,.17,.24])s.push(Ii([[-.02,0],[.052,0],[.056,.034],[-.02,.06]],.006,n.frame(r),n.y));return s})),diff:i=>{let e=en(i,"r"),t=[Nt(e,.24,.76,50,n=>{let s=Math.min(n-.24,.76-n),r=yt(0,.05,s);return[[-.16,-.006],[Ce(-.02,.036,r),.01],[Ce(-.02,.04,r),.022],[-.16,.006]]})];for(let n of[.34,.4,.46,.54,.6,.66])t.push(Ii([[-.16,-.03],[.03,-.022],[.044,.02],[.01,.075],[-.16,.06]],.007,e.frame(n),e.y));return Gt(t)},rsplit:i=>{let e=en(i,"r"),t=[Nt(e,.3,.7,40,n=>{let s=yt(0,.05,Math.min(n-.3,.7-n));return[[-.14,-.004],[Ce(-.02,.052,s),.004],[Ce(-.02,.055,s),.016],[-.14,.008]]})];for(let n of[.42,.473,.527,.58])t.push(Ii([[-.12,-.012],[.04,-.01],[.052,.014],[.018,.052],[-.12,.05]],.006,e.frame(n),e.y));return Gt(t)},rsplit0:i=>{let e=en(i,"r");return Gt([Nt(e,.33,.67,40,t=>{let n=yt(0,.05,Math.min(t-.33,.67-t));return Mn(Ce(-.01,.045,n),.008,.01,.12)})])},rside:i=>{let e=en(i,"r");return e.y=li(i).sy,Gt([[.05,.26],[.74,.95]].map(([t,n])=>Nt(e,t,n,26,(s,r)=>{let o=t<.5?r:1-r,a=yt(0,.18,Math.min(r,1-r));return Mn(Ce(0,.042,a),Ce(.004,.034*(1-o)+.01,a),.01,.06)})))},cap:(i,e=.03,t=.022)=>{let n=ai[i].t,s=x=>n.map(m=>m),r=[...n.map((x,m)=>[x,-m/(n.length-1)*1]).reverse(),...n.slice(1).map((x,m)=>[x,(m+1)/(n.length-1)])],o=.6,a=[],l=[],c=[],h=r.map(([x,m])=>{let g=m*o,M=yt(1,.74,Math.abs(m)),[w,v,E]=x;return{x:w,y:Math.max(v,E-.02),z:g,e:M}});for(let x=0;x<3;x++)for(let m=1;m<h.length-1;m++)h[m].x=(h[m-1].x+2*h[m].x+h[m+1].x)/4,h[m].y=(h[m-1].y+2*h[m].y+h[m+1].y)/4;let u=x=>[[.085,.004],[.03,.01+e*.28*x.e],[-t*x.e-.006,.012+e*x.e],[-t*x.e-.01,.004+e*x.e],[-.004,-.01],[.085,-.006]],d=h.map(x=>u(x).map(([m,g])=>[x.x+m,x.y+g,x.z])),f=6;for(let x=0;x<f;x++){let m=(x+1)%f,g=a.length/3;d.forEach((M,w)=>{a.push(...M[x],...M[m]),l.push(h[w].z*8,0,h[w].z*8,Math.hypot(M[x][0]-M[m][0],M[x][1]-M[m][1])*8)});for(let M=0;M<d.length-1;M++){let w=g+M*2;c.push(w,w+2,w+1,w+1,w+2,w+3)}}let p=new Rt;return p.setAttribute("position",new _t(a,3)),p.setAttribute("uv",new _t(l,2)),p.setIndex(c),p.computeVertexNormals(),p},cap2:i=>Zi.cap(i,.022,.04),cap3:i=>Zi.cap(i,.042,.014),cap4:i=>Zi.cap(i,.046,.034),kick:i=>Zi.cap(i,.056,.036),duck:i=>Zi.cap(i,.086,.03),thin:i=>Zi.cap(i,.016,.012),lip4:i=>{let e=en(i,"f");return Gt([Nt(e,.02,.98,90,t=>{let n=Math.min(t,1-t),s=yt(.02,.12,n),r=yt(.22,.46,n);return Mn(Ce(.014,.07,s)-.022*r,Ce(.06,.006,yt(.02,.1,n)),.009)})])},lip5:i=>{let e=en(i,"f");return Gt([Nt(e,.04,.96,90,t=>{let n=Math.min(t,1-t),s=yt(.04,.12,n);return[[-.07,-.02],[Ce(.004,.04,s),-.02],[Ce(.006,.046,s),-.01],[Ce(.006,.044,s),.004],[Ce(0,.03,s),.012],[-.07,.012]]})])},lip6:i=>{let e=en(i,"f"),t=[Nt(e,.02,.98,90,n=>{let s=Math.min(n,1-n),r=yt(.02,.1,s),o=yt(.3,.48,s);return Mn(Ce(.014,.085,r)-.03*o,.008,.01)})];for(let[n,s]of[[.02,.16],[.84,.98]])t.push(Nt(e,n,s,18,(r,o)=>{let a=n<.5?1-o:o,l=Ce(.06,.03,a);return[[l,0],[l+.006,0],[l+.004,Ce(.018,.085,a)],[l-.002,Ce(.018,.085,a)]]}));return Gt(t)},lip7:i=>{let e=en(i,"f"),t=[Nt(e,.02,.98,90,n=>{let s=Math.min(n,1-n),r=yt(.02,.1,s);return Mn(Ce(.018,.105,r),.003,.012)})];for(let n of[.3,.4,.6,.7]){let s=e.frame(n),r=new ds(.004,.004,.13,8);r.rotateZ(0);let o=new Ze().makeBasis(new P(s.nx*.8,.6,s.nz*.8).normalize(),new P(-s.nx*.6,.8,-s.nz*.6).normalize(),new P(-s.nz,0,s.nx)).setPosition(s.x+s.nx*.045,e.y+.052,s.z+s.nz*.045);r.applyMatrix4(o),t.push(r)}return Gt(t)},canard:i=>{let e=en(i,"f"),t=[];for(let[n,s]of[[.13,.12],[.21,.1]]){let r=en(i,"f");r.y+=n;for(let[o,a]of[[.035,.035+s],[1-.035-s,1-.035]])t.push(Nt(r,o,a,20,(l,c)=>{let u=.055*(o<.5?1-c:c);return[[-.03,u-.004],[Ce(.004,.05,yt(0,.35,Math.min(c,1-c)*1.4)),u+.004],[Ce(.004,.05,yt(0,.35,Math.min(c,1-c)*1.4)),u+.009],[-.03,u+.003]]}))}return Gt(t)},skirt3:i=>Gt([1,-1].flatMap(e=>{let t=ai[i].s,n=new $i(t.x.map((r,o)=>[r,t.z[o]*e]),t.y);n.sx=0,n.side=e;let s=[Nt(n,0,1,46,r=>{let o=Math.min(r,1-r),a=yt(0,.08,o);return Mn(Ce(.004,.054,a),.006,.01,.1)})];for(let r of[.05,.94])s.push(Ii([[-.01,0],[.056,0],[.05,r<.5?.075:.035],[.01,r<.5?.075:.03]],.006,n.frame(r),n.y));return s})),skirt4:i=>Gt([1,-1].flatMap(e=>{let t=ai[i].s,n=new $i(t.x.map((o,a)=>[o,t.z[a]*e]),t.y);n.sx=0,n.side=e;let s=[Nt(n,0,1,46,o=>{let a=Math.min(o,1-o),l=yt(0,.08,a);return Mn(Ce(.004,.06,l),Ce(.004,.02,l),.012,.1)})],r=new $i(t.x.map((o,a)=>[o,t.z[a]*e]),t.y+.045);return r.sx=0,r.side=e,s.push(Nt(r,.02,.26,18,(o,a)=>{let l=Math.pow(1-a,.8);return[[-.02,-.004],[Ce(.002,.046,l),.02*l],[Ce(.002,.048,l),.026*l],[-.02,.003]]})),s})),diff2:i=>{let e=en(i,"r"),t=[Nt(e,.22,.78,50,n=>{let s=yt(0,.06,Math.min(n-.22,.78-n));return[[-.18,-.012],[Ce(-.02,.05,s),.006],[Ce(-.02,.056,s),.02],[-.18,.004]]})];for(let n of[.36,.43,.5,.57,.64])t.push(Ii([[-.18,-.05],[.046,-.036],[.06,.014],[.016,.06],[-.18,.05]],.008,e.frame(n),e.y));return Gt(t)},diff3:i=>{let e=en(i,"r"),t=[Nt(e,.16,.84,60,n=>{let s=yt(0,.05,Math.min(n-.16,.84-n));return[[-.2,-.02],[Ce(-.02,.075,s),0],[Ce(-.02,.082,s),.014],[-.2,-.004]]})];for(let n of[.3,.37,.435,.5,.565,.63,.7])t.push(Ii([[-.2,-.075],[.055,-.06],[.082,.01],[.02,.055],[-.2,.04]],.007,e.frame(n),e.y));return Gt(t)},rside2:i=>{let e=en(i,"r");return e.y=li(i).sy,Gt([[.04,.24],[.76,.96]].flatMap(([t,n])=>{let s=[Nt(e,t,n,26,(r,o)=>{let a=t<.5?o:1-o,l=yt(0,.18,Math.min(o,1-o));return Mn(Ce(0,.058,l),Ce(.004,.012,l),.01,.06)})];for(let r of[.18,.42])s.push(Ii([[-.01,0],[.056,0],[.05,.05],[0,.058]],.006,e.frame(t<.5?Ce(t,n,r):Ce(n,t,r)),e.y));return s}))},wing:i=>{let e=li(i),t=ai[i].t,n=/hatch|suv|estate/.test(e.b||(i=="rs6"?"estate":"")),s=n?.1:.25,r=t[0][0]+(n?.02:.1),o=t[2][1],a=n?.6:.74,l=[],c=[],h=16,u=.25;for(let m=0;m<=h;m++){let g=m/h;c.push([g*u,.012+.03*Math.sqrt(g)*(1-g)*2.2-.05*(1-g)])}let d=c,f=c.map(([m,g])=>[m,g-.022*Math.sin(Ut*Math.min(1,m/u*.9+.05))-.003]).reverse(),p=new Si([...d,...f].map(m=>new se(...m))),x=new Vi(p,{depth:a*2,bevelEnabled:!1,steps:1});x.translate(r-.1,o+s,-a),l.push(x);for(let m of[1,-1]){let g=new Vi(new Si([[-.02,-.09],[.27,-.05],[.27,.055],[.02,.05]].map(b=>new se(...b))),{depth:.006,bevelEnabled:!0,bevelSize:.002,bevelThickness:.001,bevelSegments:1});g.translate(r-.1,o+s,m*a-.003),l.push(g);let M=m*(n?.32:.42),w=Math.min(15,Math.round(Math.abs(M)/.6*15)),v=t[w][1]-.012,E=new Vi(new Si([[.02,0],[.14,0],[.13,o+s-v-.004],[.05,o+s-v-.012]].map(b=>new se(...b))),{depth:.01,bevelEnabled:!0,bevelSize:.002,bevelThickness:.001,bevelSegments:1});E.translate(r-.02,v,M-.005),l.push(E)}return Gt(l)}};function Dx(i,e,t,n,s,r,o=14){let a=[],l=[],c=[];for(let u=0;u<=o;u++){let d=Ce(s,r,u/o),f=.002,p=i(d),x=(i(d+f)-i(d-f))/(2*f),m=Math.cos(p)-d*Math.sin(p)*x,g=Math.sin(p)+d*Math.cos(p)*x,M=Math.hypot(m,g),w=-g/M,v=m/M,E=e(d),b=t(d),_=n(d),T=Math.min(.006,E*.45),I=d*Math.cos(p),R=d*Math.sin(p);c.push([[-E*.8,b-_],[-E,b-T],[-E+T,b],[E-T,b],[E,b-T],[E*.8,b-_]].map(([F,k])=>[I+w*F,R+v*F,k]))}for(let u=0;u<6;u++){let d=(u+1)%6,f=a.length/3;for(let p of c)a.push(...p[u],...p[d]);for(let p=0;p<o;p++){let x=f+p*2;l.push(x,x+2,x+1,x+1,x+2,x+3)}}let h=new Rt;return h.setAttribute("position",new _t(a,3)),h.setIndex(l),h.computeVertexNormals(),h.toNonIndexed()}var Ru=(i,e=72)=>{let t=new oo(i.map(s=>new se(s[0],s[1])),e);t.rotateX(Ut/2);let n=t.toNonIndexed();return n.deleteAttribute("uv"),n};var ys=(i,e=72)=>fr(i.slice(1).map((t,n)=>Ru([i[n],t],e))),Nx=(i,e,t)=>n=>.15-.012-e*(1-Math.pow(ji((n-.045)/(i-.045)),t));function Ux(i,e,t){let n=e-t,s=[],r=i.w||1,o=i.wo||1.15,a=i.c,l=t>.02,c=Nx(n,a,1),h=g=>c(g)-(l?.03:0),u=g=>Ce(.04,.022,yt(.06,e,g)),d=.044,f=g=>ji((g-.05)/(n-.05)),p=g=>(i.t||0)*Math.pow(f(g),1.1),x=.0126*r,m=(g,M,w=d,v=n,E=16)=>s.push(Dx(g,M,h,u,w,v,E));for(let g=0;g<i.N;g++){let M=g*2*Ut/i.N;if(i.k=="s"&&m(w=>M+p(w)+(i.cv||0)*Math.sin(Ut*f(w)),w=>x*Ce(1,o,f(w))),i.k=="v")for(let w of[1,-1])m(v=>M+p(v)+w*(Ce(i.i,i.o,f(v))-(i.cv||0)*Math.sin(Ut*f(v)))+w*.006/Math.max(v,.06),v=>x*.8*Ce(1,1.05,f(v)));if(i.k=="mesh")for(let w of[1,-1])m(v=>M+w*Ce(-i.i,i.o,f(v)),v=>x*Ce(.8,.62,f(v)));if(i.k=="net"){for(let w of[1,-1])m(v=>M+w*Ce(-.12,.42,f(v)),v=>.0032,.05,n*.82,12);m(w=>M,w=>.0085,n*.8,n,4)}if(i.k=="y"||i.k=="fork"){let w=Ce(.05,n,i.s);for(let v of[1,-1])m(E=>{let b=ji((E-w)/(n-w));return M+p(E)+v*(i.p*Math.pow(b,.92)+Ce(i.a||0,0,f(E))*0+.0055*(1-b)/Math.max(E,.06))},E=>x*Ce(.86,.8,f(E)),d,n,20);if(i.k=="fork"){let v=Ce(.05,n,.72);for(let E of[1,-1])m(b=>M+p(b)+E*(i.p*Math.pow(ji((v-w)/(n-w)),.92)-(b-v)/(n-v)*i.p*.62),b=>x*.6,v,n,8)}}}return{o:s,z0:h(.045)}}var Au={};function wp(i,e){let t=JSON.stringify(i)+e;if(Au[t])return Au[t];let n=.15,s=i.lip||.004,r=Ux(i,e-.002,s),o=r.o,a=r.z0,l=x=>(x=x.index?x.toNonIndexed():x,x.deleteAttribute("uv"),x);o.push(ys([[0,a+.004],[.05,a+.004],[.066,a-.004],[.07,a-.03],[.06,a-.06],[0,a-.06]],40));let c=e-s,h=s>.02;i.ring&&o.push(ys([[e*.8,n-.045],[e*.8,n-.03],[e*.84,n-.03],[e*.84,n-.045]],80));let u=h?[[c-.006,n-.05],[c-.004,n-.036],[c+.004,n-.034],[e-.006,n-.012],[e-.003,n-.002],[e+.004,n],[e+.012,n-.003],[e+.012,n-.018]]:[[e-.012,n-.022],[e-.006,n-.004],[e+.004,n],[e+.012,n-.003],[e+.012,n-.018]],d=ys([[e+.012,n-.018],[e-.003,n-.03],[e-.008,n-.1],[e-.012,-n+.02],[e+.01,-n],[e+.012,-n]],80);h&&o.push(ys([[c-.012,n-.05],[c-.012,n-.04],[c+.002,n-.036],[c+.002,n-.055]],80));let f=Ru([[0,a+.0085],[.026,a+.0085],[.031,a+.004]],36),p=[];for(let x=0;x<5;x++){let m=x*2*Ut/5+.31,g=new ds(.0085,.0085,.012,6).rotateX(Ut/2).toNonIndexed();g.deleteAttribute("uv"),g.translate(Math.cos(m)*.048,Math.sin(m)*.048,a+.002),p.push(g)}for(let x=0;x<(i.b||0);x++){let m=x*2*Ut/i.b,g=new ds(.0034,.0034,.006,8).rotateX(Ut/2).toNonIndexed();g.deleteAttribute("uv"),g.translate(Math.cos(m)*(c+.006),Math.sin(m)*(c+.006),n-.03),p.push(g)}return Au[t]={face:fr(o.map(l)),lip:l(ys(u,96)),barrel:l(d),cap:fr([l(f),...p])}}var Eu={};function Fx(i){if(Eu[i])return Eu[i];let e=.15,t=.35,n=t-i,s=[[i+.006,e-.012],[i+.012,e+.002],[i+n*.35,e+.01],[i+n*.7,e+.006],[t-.012,e-.01],[t-.003,e-.028]],r=[],o=[.095,.036,-.036,-.095],a=e-.028;for(let c of o)r.push([t,c+.006],[t-.007,c+.005],[t-.007,c-.005],[t,c-.006]);let l=s.map(([c,h])=>[c,-h]).reverse();return Eu[i]=Ru([...s,...r,...l],96)}var Ox=(()=>{let i;return()=>i||(i=fr([ys([[.085,.012],[.19,.012],[.19,-.012],[.085,-.012]],64),ys([[0,.04],[.08,.04],[.085,.012]],40)]))})();function Bx(){let i=[],s=[];for(let l=0;l<=16;l++){let c=l/16,h=Ce(-.62,.62,c),u=Math.pow(Math.sin(Ut*ji(c,.001,.999)),.35),d=.118,f=Ce(.17,.213,u),p=Ce(.03,.043,u);s.push([[d,-p],[d,p*.86],[d+.012,p],[f-.02,p],[f,p*.72],[f,-p]].map(([x,m])=>[Math.cos(h)*x,Math.sin(h)*x,m]))}let r=[],o=[];for(let l=0;l<6;l++){let c=(l+1)%6,h=r.length/3;for(let u of s)r.push(...u[l],...u[c]);for(let u=0;u<16;u++){let d=h+u*2;o.push(d,d+2,d+1,d+1,d+2,d+3)}}for(let l of[0,16]){let c=r.length/3;for(let h of s[l])r.push(...h);for(let h=1;h<5;h++)l?o.push(c,c+h,c+h+1):o.push(c,c+h+1,c+h)}let a=new Rt;return a.setAttribute("position",new _t(r,3)),a.setIndex(o),a.computeVertexNormals(),a}function kx(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d");for(let n=0;n<4;n++)for(let s=0;s<4;s++){let r=(n+s)%4<2,o=e.createLinearGradient(n*16,s*16,r?n*16+16:n*16,r?s*16:s*16+16);o.addColorStop(0,"#0c0d0f"),o.addColorStop(.5,r?"#3b3e44":"#24262a"),o.addColorStop(1,"#0c0d0f"),e.fillStyle=o,e.fillRect(n*16,s*16,16,16)}let t=new Kr(i);return t.wrapS=t.wrapT=Zn,t.colorSpace=Et,t.anisotropy=8,t}var Ap=i=>ai[i].m;function Ep(i,e={}){let t=Math.min(innerWidth,innerHeight)<620,n=new Hl({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1});n.toneMapping=_o,n.toneMappingExposure=1.05,n.setClearColor(0,0);let s=new _i,r=new Ft(30,1,.1,60),o=new $l(r,i);o.enableDamping=!0,o.dampingFactor=.08,o.enablePan=!1,o.minPolarAngle=.55,o.maxPolarAngle=1.555,o.rotateSpeed=.75;let a=new hr(n),l=(X,le)=>{let A=new _i,y=new ft(new Mi(26,13,26),new wn({color:le,side:Qt}));y.position.y=5.4,A.add(y);for(let[U,B,G,ie,ae,q,J,ce]of X){let Se=new ft(new Mi(ie,ae,q),new wn({color:new ke(J).multiplyScalar(ce)}));Se.position.set(U,B,G),A.add(Se)}return a.fromScene(A,.03,.1,60).texture},c={day:l([[0,-1,0,26,.1,26,"#c9c8c4",.75],[0,11.6,-3.2,22,.2,1.5,"#ffffff",9],[0,11.6,0,22,.2,1.5,"#ffffff",9],[0,11.6,3.2,22,.2,1.5,"#ffffff",9],[-12.8,5,0,.2,6,16,"#fff4e2",2],[12.8,5,0,.2,6,16,"#e6efff",1.7],[0,4.2,12.8,18,2.2,.2,"#ffffff",2.3],[0,4.2,-12.8,18,2.2,.2,"#ffffff",2.3]],"#6f6e6b"),night:l([[0,-1,0,26,.1,26,"#141519",1],[0,11.6,-2.6,20,.2,.5,"#ffffff",26],[0,11.6,2.6,20,.2,.5,"#ffffff",26],[-12.8,3,0,.2,.5,18,"#ffb45c",9],[12.8,3,0,.2,.5,18,"#7db2ff",9],[0,2.6,12.8,16,.5,.2,"#ffffff",9],[0,2.6,-12.8,16,.5,.2,"#ffffff",9]],"#17181d")};s.environment=c.day;let h=new Ri("#fff6ea",.9);h.position.set(3,8,5),s.add(h);let u=new Ht,d=new Ht,f=new Ht,p=new Ht;s.add(u),u.add(d,f),d.add(p);let x={value:0},m={value:-.15},g=new Dt({color:"#0b0c0f",metalness:.4,roughness:.3,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:.85,side:vt}),M={paint:g,glass:new Dt({color:"#0a0c0e",metalness:0,roughness:.04,transparent:!0,opacity:.62,depthWrite:!1,side:vt,envMapIntensity:1.1}),red:new $t({color:"#5a0305",emissive:"#ff1408",emissiveIntensity:.22,metalness:.1,roughness:.12,transparent:!0,opacity:.92}),tail:new $t({color:"#a00808",emissive:"#ff2010",emissiveIntensity:.6,roughness:.3}),lamp:new $t({color:"#fff",emissive:"#dfeaff",emissiveIntensity:1}),gloss:new $t({vertexColors:!0,roughness:.2,side:vt}),matte:new $t({vertexColors:!0,roughness:.72,side:vt}),metal:new $t({vertexColors:!0,roughness:.32,metalness:1,side:vt}),chrome:new $t({vertexColors:!0,roughness:.14,metalness:1,side:vt})};M.red.onBeforeCompile=X=>{X.vertexShader=X.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),X.fragmentShader=X.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <opaque_fragment>",`if(vO.x>0.)outgoingLight=vec3(dot(outgoingLight,vec3(.33)))*.8;
#include <opaque_fragment>`)},M.glass.onBeforeCompile=X=>{X.uniforms.uTint=x,X.uniforms.uTx=m,X.vertexShader=X.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),X.fragmentShader=X.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;uniform float uTint,uTx;`).replace("#include <opaque_fragment>",`float rear=smoothstep(uTx+.02,uTx-.02,vO.x);diffuseColor.a=mix(diffuseColor.a,.985,uTint*rear);outgoingLight*=1.-uTint*rear*.35;
#include <opaque_fragment>`)};let w={value:new ke("#c00")},v={value:0};M.matte.onBeforeCompile=X=>{X.uniforms.uCal=w,X.uniforms.uCalOn=v,X.fragmentShader=X.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uCal;uniform float uCalOn;`).replace("#include <color_fragment>",`#include <color_fragment>
if(uCalOn>.5&&vColor.r>.3&&vColor.g<.05)diffuseColor.rgb=uCal;`)};let E=new Dt({color:"#050506",roughness:.42,clearcoat:.55,clearcoatRoughness:.16,envMapIntensity:.7,side:vt}),b=new Dt({map:kx(),roughness:.35,clearcoat:1,clearcoatRoughness:.04,side:vt}),_=new Dt({color:"#0a0b0c",metalness:.7,roughness:.26,clearcoat:.8,clearcoatRoughness:.08,side:vt}),T=_.clone(),I=_.clone(),R=new $t({color:"#1c1d20",metalness:.8,roughness:.3,side:vt}),F=new $t({color:"#17181a",roughness:.82,side:vt}),k=new $t({color:"#6e7175",metalness:1,roughness:.42,side:vt}),N=new Dt({color:"#c00",roughness:.3,clearcoat:1,side:vt}),O=new pn({transparent:!0,depthWrite:!1,uniforms:{uN:{value:0},uS:{value:null},uA:{value:new ke("#0d1c5c")}},vertexShader:"varying vec3 vP;void main(){vP=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}",fragmentShader:`varying vec3 vP;uniform float uN;uniform sampler2D uS;uniform vec3 uA;float ln(float d,float w){float a=fwidth(d);return smoothstep(w+a,w-a,abs(d));}
  void main(){vec2 p=vP.xz;float r=length(p*vec2(.82,1.));vec3 base=mix(vec3(.80,.80,.785),vec3(.075,.078,.088),uN);vec3 c=base;float al=smoothstep(6.4,2.2,r);
   vec2 b=vec2(3.05,1.62);float box=max(abs(p.x)-b.x,abs(p.y)-b.y);float edge=ln(box,.028);float gap=step(.55,abs(p.x))*step(.62,abs(p.y));vec3 pc=mix(uA,vec3(.95),uN*.0);c=mix(c,pc,edge*gap*.92);
   for(int i=0;i<2;i++){float x=i==0?1.59:-1.38;for(int j=0;j<2;j++){float z=j==0?.8:-.8;vec2 q=abs(p-vec2(x,z))-vec2(.40,.30);float f=max(q.x,q.y);c=mix(c,pc,ln(f,.007)*.55);}}
   vec2 uv=vec2(p.x/7.+.5,p.y/4.+.5);float s=(uv.x>0.&&uv.x<1.&&uv.y>0.&&uv.y<1.)?texture2D(uS,uv).r:0.;c*=1.-s*mix(.80,.88,uN);float a=max(al,s);gl_FragColor=vec4(c,a);}`}),W=new ft(new Hi(16,16).rotateX(-Ut/2),O);W.position.y=.001,W.renderOrder=-5,s.add(W);let $=t?384:640,V=[0,1].map(()=>new fn($,Math.round($*4/7))),ee=new Qn(-3.5,3.5,2,-2,0,.62);ee.position.set(0,0,0),ee.up.set(0,0,1),ee.lookAt(0,1,0),ee.updateMatrixWorld();let K=new pn({side:vt,vertexShader:"varying float vD;void main(){vec4 p=modelViewMatrix*vec4(position,1.);vD=-p.z/.62;gl_Position=projectionMatrix*p;}",fragmentShader:"varying float vD;void main(){float s=pow(1.-clamp(vD,0.,1.),1.35);gl_FragColor=vec4(vec3(s),1.);}"}),ne=new ft(new Hi(2,2)),me=new _i,Ae=new Qn(-1,1,1,-1,0,1);ne.frustumCulled=!1,me.add(ne);let Je=new pn({...Tu,uniforms:Co.clone(Tu.uniforms)}),Q=new pn({...wu,uniforms:Co.clone(wu.uniforms)});function ve(){W.visible=!1;let X=s.environment;s.overrideMaterial=K;let le=n.toneMapping;n.toneMapping=Dn,n.setRenderTarget(V[0]),n.setClearColor(0,1),n.clear(),n.render(s,ee),s.overrideMaterial=null;for(let A of[7,3.2])for(let[y,U,B,G]of[[Je,0,1,$],[Q,1,0,$*4/7]])y.uniforms.tDiffuse.value=V[U].texture,(y.uniforms.h||y.uniforms.v).value=A/G/4,ne.material=y,n.setRenderTarget(V[B]),n.render(me,Ae);n.setRenderTarget(null),n.setClearColor(0,0),n.toneMapping=le,W.visible=!0,O.uniforms.uS.value=V[0].texture}let Re=new Kl;Re.setDecoderPath("m/d/");let Oe=new ql;Oe.setDRACOLoader(Re);let _e={},Be=X=>_e[X]||(_e[X]=new Promise((le,A)=>Oe.load(`m/${X}${t?"_m":""}.glb`,y=>{let U={g:y.scene,w:[],cal:[]};y.scene.traverse(B=>{if(!B.isMesh)return;let G=B.material.name;M[G]?B.material=M[G]:(B.material.side=vt,/logo/i.test(G)&&(B.material.metalness=0,B.material.roughness=.35),/caliper/i.test(G)&&(U.cal.push(B),U.cm=B.material,B.material=B.material.clone()),/LightEmissive/.test(G)&&(B.material.emissive=new ke("#e6efff"),B.material.emissiveMap=B.material.map,B.material.emissiveIntensity=.7)),B.material===M.glass&&(B.renderOrder=5),B.material===M.red&&(B.renderOrder=4)});for(let B of[...y.scene.children])/^w\d$/.test(B.name)&&U.w.push(B);for(let B of U.w){let G=new ln().setFromObject(B);B.userData.c=G.getCenter(new P)}le(U)},void 0,y=>{delete _e[X],A(y)}))),Ke={k:null,cfg:{},low:0,lowT:0,stock:!1},De=null,ze=2,nt=!0;function te(){if(!De)return;let X=Ke.stock?{}:Ke.cfg,le=Ke.k,A=li(le),y=X.paint||A;g.color.set(y.c),X.paint&&g.color.multiplyScalar(y.matte?.72:.62),g.metalness=y.m,g.roughness=y.r,g.clearcoat=y.matte?0:1,g.clearcoatRoughness=y.satin?.35:.06,O.uniforms.uA.value.set(y.ui||y.c),p.clear();for(let G of X.parts||[]){let ie=le+G,ae=de[ie]||(de[ie]=Zi[G](le));p.add(new ft(ae,X.kf==2?g:X.kf==1||(X.cb||[]).includes(G)?b:E))}x.value=X.tint||0,Ke.lowT=(X.low||0)/1e3;let U=X.cal;v.value=U?1:0,U&&(w.value.set(U),N.color.set(U));for(let G of De.cal)G.material.color.set(U||"#ffffff"),G.userData.map||(G.userData.map=G.material.map),G.material.map=U?null:G.userData.map,G.material.roughness=U?.3:.5,G.material.metalness=0,G.material.needsUpdate=!0;f.clear();let B=X.wheel;for(let G of De.w){G.visible=!B;let ie=G.userData.c,ae=Math.sign(ie.z);if(B){let q=new Ht,J=ie.x>0?0:1,ce=li(le),Se=J?ce.Rr:ce.R,C=Se/.35,Z=Math.min(1.02,ce.wz[J]/.15);q.position.set(ie.x,Se,ae*((ce.zo?ce.zo[J]:Math.abs(ie.z)+.15)-.15*Z)),q.scale.set(C,C,Z),ae<0&&(q.rotation.y=Ut);let re=Math.min(.3,(B.inch*.0127+.008)/C),ue=wp(B.s,re);_.color.set(B.c),_.metalness=B.m??.7,_.roughness=B.ro??.26,_.clearcoat=B.m>.92?.2:.8,T.color.set(B.c).multiplyScalar(.75),I.color.set(B.lc||B.c),I.metalness=B.lc?B.lm:_.metalness,I.roughness=B.lc?B.lr:_.roughness;let ge=new Ht;ge.rotation.z=ie.x>0?.12:.5,ge.add(new ft(ue.face,_),new ft(ue.lip,I),new ft(ue.barrel,T),new ft(ue.cap,R),new ft(Fx(re),F));let Me=new ft(Ox(),k);Me.position.z=.01,q.add(ge,Me),f.add(q)}if((B||U)&&(B||li(le).own||!De.cal.length)){let q=new ft(pe||(pe=Bx()),U?N:R),J=ie.x>0,ce=li(le),Se=J?ce.R:ce.Rr;q.position.set(ie.x,Se,(ce.zo?ae*(ce.zo[J?0:1]-.15):ie.z)+ae*(B?.018:0)),q.rotation.z=J?Ut-.15:.15,ae<0&&(q.rotation.y=Ut,q.rotation.z=J?.15:Ut-.15),q.scale.setScalar(Se/.35),f.add(q)}}nt=!0,ze=2}let pe=null,de={},Ee={all:[36,77,6.7,0,.62,0],wheel:[52,80,4.6,.85,.45,.3],lip:[16,83,4.9,1.3,.42,0],skirt:[80,82,6.4,0,.4,0],diff:[196,82,5,-1.3,.48,0],spoiler:[212,68,5.2,-1.2,.85,0],low:[90,86,7.3,0,.55,0],cal:[62,84,3.2,1.5,.38,.7],tint:[132,74,6.2,-.3,.85,0],paint:[36,75,6.6,0,.62,0]},he=null,He=1,Pe=1,ot=[0,0];function it(X){let le=He/Pe;return X*(le<1.45?Math.pow(1.45/le,.93):1)}function ht(X){let[le,A,y,U,B,G]=X,ie=le*Ut/180,ae=A*Ut/180,q=it(y),J=new P(U,B,G);return{t:J,p:new P(J.x+q*Math.sin(ae)*Math.cos(ie),J.y+q*Math.cos(ae),J.z+q*Math.sin(ae)*Math.sin(ie))}}function L(X,le=900){let A=ht(Ee[X]||Ee.all);if(Ke.v=X,!le){r.position.copy(A.p),o.target.copy(A.t),o.update(),ze=2;return}let y=new ei().setFromVector3(r.position.clone().sub(o.target)),U=new ei().setFromVector3(A.p.clone().sub(A.t)),B=U.theta-y.theta;for(;B>Ut;)B-=2*Ut;for(;B<-Ut;)B+=2*Ut;he={t0:performance.now(),ms:le,s0:y,s1:U,dt:B,a:o.target.clone(),b:A.t}}function Ct(){let X=i.clientWidth,le=i.clientHeight;if(!X||!le)return;let A=X!=He||le!=Pe;He=X,Pe=le,n.setPixelRatio(Math.min(devicePixelRatio||1,t?1.8:2,Math.sqrt(34e5/(X*le)))),n.setSize(X,le,!1),r.aspect=X/le,r.updateProjectionMatrix(),o.minDistance=it(2.8),o.maxDistance=it(9),A&&!he&&L(Ke.v||"all",0),ze=2}new ResizeObserver(Ct).observe(i),o.addEventListener("change",()=>ze=Math.max(ze,1)),o.addEventListener("start",()=>{he=null,e.touch&&e.touch()});let Qe=new P;function xt(X,le,A){return Qe.set(X,le,A).project(r),[(Qe.x*.5+.5)*He,(-Qe.y*.5+.5)*Pe]}function fe(){if(he){let X=ji((performance.now()-he.t0)/he.ms),le=X<.5?4*X*X*X:1-Math.pow(-2*X+2,3)/2,A=new ei(Ce(he.s0.radius,he.s1.radius,le),Ce(he.s0.phi,he.s1.phi,le),he.s0.theta+he.dt*le);o.target.lerpVectors(he.a,he.b,le),r.position.setFromSpherical(A).add(o.target),X>=1&&(he=null),ze=2}o.update(),Math.abs(Ke.low-Ke.lowT)>2e-4?(Ke.low+=(Ke.lowT-Ke.low)*.14,ze=2,nt=!0):Ke.low=Ke.lowT,d.position.y=-Ke.low,De&&De.g.children.forEach(X=>{/^w\d$/.test(X.name)||(X.position.y=(X.userData.y??(X.userData.y=X.position.y))-Ke.low)}),p.position.y=0,!(!ze||!De)&&(ze--,nt&&(ve(),nt=!1),n.render(s,r),e.draw&&e.draw(wt))}let wt={st:Ke,ax:()=>li(Ke.k).ax[0],view:L,project:xt,size:Ct,load:Be,refresh(){nt=!0,ze=3},async car(X){let le=await Be(X);De&&u.remove(De.g),De=le,Ke.k=X,m.value=li(X).tx,u.add(le.g),te();try{await n.compileAsync(s,r)}catch{}return ze=3,le},set(X){Ke.cfg=X,te()},stock(X){Ke.stock=X,te()},night(X){s.environment=X?c.night:c.day,h.intensity=X?.15:.9,O.uniforms.uN.value=X?1:0,n.toneMappingExposure=X?1.4:1.05,M.lamp.emissiveIntensity=X?3:1,M.red.emissiveIntensity=X?.8:.22,ze=3},shot(X,le,A){let y=n.getPixelRatio(),U=r.aspect,B=r.position.clone();n.setPixelRatio(1),n.setSize(X,le,!1),r.aspect=X/le,r.updateProjectionMatrix(),n.render(s,r);let G=document.createElement("canvas");G.width=X,G.height=le;let ie=G.getContext("2d");return ie.fillStyle=A,ie.fillRect(0,0,X,le),ie.drawImage(i,0,0,X,le),n.setPixelRatio(y),n.setSize(He,Pe,!1),r.aspect=U,r.updateProjectionMatrix(),ze=2,G},render(){ze=2,fe()},thumb(X,le){let A=new _i;A.environment=c.day;let y=wp(X.s,.275);_.color.set(X.c),_.metalness=X.m,_.roughness=X.ro,T.color.set(X.c).multiplyScalar(.6),I.color.set(X.lc||X.c),I.metalness=X.lc?X.lm:X.m,I.roughness=X.lc?X.lr:X.ro;let U=new Ht;U.add(new ft(y.face,_),new ft(y.lip,I),new ft(y.barrel,T),new ft(y.cap,R)),U.rotation.y=-.42,A.add(U);let B=new Ri("#fff",1.4);B.position.set(2,3,4),A.add(B);let G=new Ft(20,1,.1,10);return G.position.set(0,0,1.95),G.lookAt(.01,0,.05),n.setPixelRatio(1),n.setSize(le,le,!1),n.setClearColor(0,0),n.render(A,G),n.domElement.toDataURL("image/png")},partThumb(X,le,A){let y=new _i;y.environment=c.day;let U=new ft(Zi[le](X),A?b:E);y.add(U);let B=new ln().setFromObject(U),G=B.getCenter(new P),ie=B.getSize(new P),ae=/lip|canard/.test(le)?1:/skirt/.test(le)?0:-1,q=new Ft(20,2,.1,30),J=Math.max(ie.x,ie.z,ie.y*2)*(ae?1.75:1.62),ce=(ae>0?new P(1,.42,.55):ae<0?new P(-1,.45,.5):new P(.25,.35,1)).normalize();q.position.copy(G).addScaledVector(ce,J),q.lookAt(G);let Se=new Ri("#fff",3);return Se.position.set(2*ae,5,3),y.add(Se),n.setPixelRatio(1),n.setSize(320,160,!1),n.setClearColor(0,0),n.render(y,q),n.domElement.toDataURL("image/png")},frame:fe,r:n,sc:s,cam:r,ctl:o};return e.manual||n.setAnimationLoop(fe),Ct(),L("all",0),wt}var No=[{id:"CVR1",b:"Concaver",t:"CVR1",p:489,s:{k:"mesh",N:10,i:.16,o:.24,c:.075},f:"bronze",l:0,only:0},{id:"CVR2",b:"Concaver",t:"CVR2",p:489,s:{k:"y",N:5,s:.3,p:.3,a:.05,w:1.15,c:.08},f:"bronze",l:0,only:0},{id:"CVR3",b:"Concaver",t:"CVR3",p:489,s:{k:"y",N:5,s:.45,p:.24,a:.07,w:1.2,c:.08},f:"graph",l:0,only:0},{id:"CVR4",b:"Concaver",t:"CVR4",p:489,s:{k:"v",N:7,i:.05,o:.17,c:.075},f:"graph",l:0,only:0},{id:"CVR5",b:"Concaver",t:"CVR5",p:489,s:{k:"y",N:5,s:.55,p:.26,a:.03,w:1.5,c:.08},f:"graph",l:0,only:0},{id:"CVR6",b:"Concaver",t:"CVR6",p:489,s:{k:"mesh",N:8,i:.18,o:.26,w:1.15,c:.07},f:"black",l:0,only:0},{id:"CVR7",b:"Concaver",t:"CVR7",p:489,s:{k:"v",N:10,i:.04,o:.11,c:.075},f:"bronze",l:0,only:0},{id:"CVR8",b:"Concaver",t:"CVR8",p:489,s:{k:"s",N:10,w:.95,lip:.022,c:.075},f:"black",l:"chrome",only:0},{id:"CVR9",b:"Concaver",t:"CVR9",p:489,s:{k:"s",N:5,w:1.1,lip:.026,c:.085},f:"silver",l:"chrome",only:0},{id:"JR10",b:"Japan Racing",t:"JR10",p:182,s:{k:"mesh",N:15,i:.1,o:.16,w:.8,lip:.034,b:30,c:.03},f:"graph",l:"bronze",only:0},{id:"JR11",b:"Japan Racing",t:"JR11",p:188,s:{k:"s",N:10,w:.95,c:.06},f:"silver",l:0,only:0},{id:"JR12",b:"Japan Racing",t:"JR12",p:188,s:{k:"s",N:6,w:1.75,lip:.038,c:.03},f:"graph",l:"chrome",only:0},{id:"JR14",b:"Japan Racing",t:"JR14",p:194,s:{k:"net",N:18,lip:.016,c:.025},f:"bronze",l:0,only:0},{id:"JR15",b:"Japan Racing",t:"JR15",p:194,s:{k:"s",N:5,w:2.3,t:.45,lip:.026,c:.035},f:"silver",l:"chrome",only:0},{id:"JR18",b:"Japan Racing",t:"JR18",p:207,s:{k:"y",N:8,s:.38,p:.3,a:0,c:.05},f:"graph",l:0,only:0},{id:"JR19",b:"Japan Racing",t:"JR19",p:182,s:{k:"s",N:8,w:1.1,wo:1.9,lip:.046,c:.075},f:"bronze",l:"bronze",only:0},{id:"JR20",b:"Japan Racing",t:"JR20",p:313,s:{k:"s",N:7,w:1,wo:2,c:.07},f:"silver",l:0,only:0},{id:"JR21",b:"Japan Racing",t:"JR21",p:232,s:{k:"v",N:5,i:.16,o:.31,c:.06},f:"blue",l:0,only:0},{id:"JR22",b:"Japan Racing",t:"JR22",p:238,s:{k:"s",N:12,w:.85,c:.045},f:"red",l:0,only:0},{id:"JR23",b:"Japan Racing",t:"JR23",p:213,s:{k:"mesh",N:10,i:.14,o:.3,lip:.034,b:20,c:.03},f:"graph",l:"chrome",only:0},{id:"JR25",b:"Japan Racing",t:"JR25",p:313,s:{k:"y",N:5,s:.35,p:.32,a:.1,w:1.35,c:.06},f:"bronze",l:0,only:0},{id:"JR26",b:"Japan Racing",t:"JR26",p:213,s:{k:"s",N:9,w:1.15,t:.3,lip:.04,b:27,c:.03},f:"gold",l:"chrome",only:0},{id:"JR28",b:"Japan Racing",t:"JR28",p:188,s:{k:"mesh",N:12,i:.02,o:.4,c:.05},f:"black",l:0,only:0},{id:"JR29",b:"Japan Racing",t:"JR29",p:188,s:{k:"v",N:5,i:.1,o:.36,w:1.1,cv:.14,c:.045},f:"graph",l:0,only:0},{id:"JR3",b:"Japan Racing",t:"JR3",p:182,s:{k:"s",N:6,w:1.6,wo:1.45,c:.045},f:"graph",l:0,only:0},{id:"JR30",b:"Japan Racing",t:"JR30",p:257,s:{k:"v",N:7,i:.07,o:.24,c:.06},f:"red",l:0,only:0},{id:"JR31",b:"Japan Racing",t:"JR31",p:188,s:{k:"mesh",N:8,i:.1,o:.16,w:1.1,lip:.052,b:24,c:.025},f:"black",l:"chrome",only:0},{id:"JR32",b:"Japan Racing",t:"JR32",p:300,s:{k:"s",N:5,w:1.9,wo:1.9,cv:.12,c:.085},f:"gold",l:0,only:0},{id:"JR33",b:"Japan Racing",t:"JR33",p:363,s:{k:"y",N:5,s:.42,p:.3,a:.04,t:.26,w:1.2,c:.07},f:"graph",l:0,only:0},{id:"JR34",b:"Japan Racing",t:"JR34",p:313,s:{k:"y",N:5,s:.48,p:.34,a:.05,w:1.05,c:.075},f:"bronze",l:0,only:0},{id:"JR35",b:"Japan Racing",t:"JR35",p:369,s:{k:"y",N:5,s:.4,p:.36,a:.08,w:1.1,t:.1,c:.075},f:"graph",l:0,only:0},{id:"JR36",b:"Japan Racing",t:"JR36",p:307,s:{k:"s",N:10,w:1.05,t:.3,c:.06},f:"bronze",l:0,only:0},{id:"JR37",b:"Japan Racing",t:"JR37",p:194,s:{k:"s",N:10,w:1.1,wo:1.25,c:.065},f:"silver",l:0,only:0},{id:"JR38",b:"Japan Racing",t:"JR38",p:319,s:{k:"v",N:10,i:.02,o:.12,w:.8,c:.055},f:"silver",l:0,only:0},{id:"JR39",b:"Japan Racing",t:"JR39",p:380,s:{k:"y",N:10,s:.45,p:.12,a:0,lip:.036,b:37,c:.05},f:"black",l:"chrome",only:0},{id:"JR40",b:"Japan Racing",t:"JR40",p:351,s:{k:"v",N:8,i:.02,o:.15,w:.85,lip:.034,b:31,c:.045},f:"silver",l:"chrome",only:0},{id:"JR41",b:"Japan Racing",t:"JR41",p:351,s:{k:"s",N:10,w:.95,lip:.04,b:31,c:.06},f:"black",l:"chrome",only:0},{id:"JR42",b:"Japan Racing",t:"JR42",p:351,s:{k:"y",N:10,s:.35,p:.15,a:0,c:.05},f:"graph",l:0,only:0},{id:"JR43",b:"Japan Racing",t:"JR43",p:380,s:{k:"s",N:6,w:1.35,wo:.9,lip:.038,b:37,c:.055},f:"silver",l:"chrome",only:0},{id:"JR44",b:"Japan Racing",t:"JR44",p:338,s:{k:"v",N:6,i:.1,o:.25,c:.07},f:"black",l:0,only:0},{id:"JR45",b:"Japan Racing",t:"JR45",p:319,s:{k:"s",N:10,w:1.05,t:.05,ring:1,c:.06},f:"black",l:0,only:0},{id:"JR46",b:"Japan Racing",t:"JR46",p:338,s:{k:"fork",N:9,s:.42,p:.19,c:.055},f:"silver",l:0,only:0},{id:"JR47",b:"Japan Racing",t:"JR47",p:380,s:{k:"s",N:8,w:1.2,wo:1,lip:.038,b:37,c:.06},f:"silver",l:"chrome",only:0},{id:"JR48",b:"Japan Racing",t:"JR48",p:319,s:{k:"fork",N:10,s:.38,p:.17,c:.06},f:"graph",l:0,only:0},{id:"JR49",b:"Japan Racing",t:"JR49",p:188,s:{k:"fork",N:8,s:.45,p:.22,w:1.1,c:.05},f:"black",l:0,only:0},{id:"JR50",b:"Japan Racing",t:"JR50",p:325,s:{k:"y",N:8,s:.5,p:.17,a:.02,c:.065},f:"bronze",l:0,only:0},{id:"JR51",b:"Japan Racing",t:"JR51",p:319,s:{k:"fork",N:9,s:.32,p:.21,c:.055},f:"black",l:0,only:0},{id:"JR52",b:"Japan Racing",t:"JR52",p:319,s:{k:"v",N:10,i:.05,o:.09,w:.95,c:.045},f:"black",l:0,only:0},{id:"JR5",b:"Japan Racing",t:"JR5",p:182,s:{k:"s",N:10,w:.9,cv:.03,c:.05},f:"bronze",l:0,only:0},{id:"JR6",b:"Japan Racing",t:"JR6",p:188,s:{k:"s",N:5,w:2.6,wo:.75,lip:.044,b:25,c:.02},f:"gold",l:"chrome",only:0},{id:"JR7",b:"Japan Racing",t:"JR7",p:182,s:{k:"v",N:7,i:.1,o:.13,w:.85,c:.035},f:"black",l:0,only:0},{id:"JR9",b:"Japan Racing",t:"JR9",p:182,s:{k:"mesh",N:20,i:.1,o:.2,w:.65,lip:.034,b:26,c:.02},f:"black",l:"chrome",only:0},{id:"SL01",b:"Japan Racing",t:"SL01",p:288,s:{k:"v",N:5,i:.12,o:.34,w:1.1,c:.075},f:"bronze",l:0,only:0},{id:"SL02",b:"Japan Racing",t:"SL02",p:363,s:{k:"s",N:12,w:1,c:.07},f:"graph",l:0,only:0},{id:"SL03",b:"Japan Racing",t:"SL03",p:307,s:{k:"s",N:6,w:1.6,wo:1.3,c:.075},f:"graph",l:0,only:0},{id:"SL04",b:"Japan Racing",t:"SL04",p:207,s:{k:"s",N:10,w:.95,wo:1.2,c:.05},f:"silver",l:0,only:0},{id:"SL05",b:"Japan Racing",t:"SL05",p:357,s:{k:"s",N:20,w:.75,c:.06},f:"black",l:0,only:0},{id:"JRX3",b:"Japan Racing",t:"JRX3",p:282,s:{k:"s",N:7,w:1.5,c:.035},f:"black",l:0,only:"suv"},{id:"JRX5",b:"Japan Racing",t:"JRX5",p:345,s:{k:"s",N:5,w:2.2,wo:1.5,c:.03},f:"black",l:0,only:"suv"},{id:"JRX6",b:"Japan Racing",t:"JRX6",p:345,s:{k:"s",N:6,w:1.9,c:.03},f:"black",l:0,only:"suv"},{id:"JRX9",b:"Japan Racing",t:"JRX9",p:363,s:{k:"y",N:6,s:.42,p:.27,a:.03,w:1.2,c:.03},f:"black",l:0,only:"suv"},{id:"JRX11",b:"Japan Racing",t:"JRX11",p:363,s:{k:"y",N:8,s:.5,p:.2,a:.02,w:1.3,c:.03},f:"black",l:0,only:"suv"},{id:"JRX12",b:"Japan Racing",t:"JRX12",p:466,s:{k:"mesh",N:12,i:.06,o:.26,w:.9,c:.04},f:"black",l:0,only:"suv"}],Rp={m5:{lip:[["lip1","\u041F\u0440\u0435\u0434\u0435\u043D \u0441\u043F\u043E\u0439\u043B\u0435\u0440 V.1|Front splitter V.1","Maxton Design",249,0],["lip2","\u041F\u0440\u0435\u0434\u0435\u043D \u0441\u043F\u043E\u0439\u043B\u0435\u0440 V.2|Front splitter V.2","Maxton Design",349,0],["lip3","\u041F\u0440\u0435\u0434\u0435\u043D \u0441\u043F\u043E\u0439\u043B\u0435\u0440 V.3|Front splitter V.3","Maxton Design",249,0],["lip7","\u0421\u044A\u0441\u0442\u0435\u0437\u0430\u0442\u0435\u043B\u0435\u043D \u0441\u043F\u043B\u0438\u0442\u0435\u0440 \u0441 \u043E\u043F\u043E\u0440\u0438|Race splitter with rods","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",c:1,v:1}],["canard","\u041A\u0430\u043D\u0430\u0440\u0434\u0438 \u043D\u0430 \u0431\u0440\u043E\u043D\u044F\u0442\u0430|Bumper canards","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",c:1,x:1,v:1}]],skirt:[["skirt1","\u0414\u043E\u0431\u0430\u0432\u043A\u0438 \u0437\u0430 \u043F\u0440\u0430\u0433\u043E\u0432\u0435|Side skirt extensions","Maxton Design",249,0],["skirt4","\u041F\u0440\u0430\u0433\u043E\u0432\u0435 \u0441 \u043A\u0440\u0438\u043B\u0446\u0430|Skirts with winglets","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}]],diff:[["diff","Street Pro \u0434\u0438\u0444\u0443\u0437\u044C\u043E\u0440|Street Pro diffuser","Maxton Design",212,0],["rsplit","\u0417\u0430\u0434\u0435\u043D \u0441\u043F\u043B\u0438\u0442\u0435\u0440 \u0441 \u0440\u0435\u0431\u0440\u0430|Rear splitter with vertical bars","Maxton Design",223,0],["rsplit0","\u0417\u0430\u0434\u0435\u043D \u0441\u043F\u043B\u0438\u0442\u0435\u0440|Rear splitter","Maxton Design",112,0],["rside","\u0417\u0430\u0434\u043D\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0447\u043D\u0438 \u0441\u043F\u043B\u0438\u0442\u0435\u0440\u0438 V.1|Rear side splitters V.1","Maxton Design",112,{x:1}],["rside2","\u0417\u0430\u0434\u043D\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0447\u043D\u0438 \u0441\u043F\u043B\u0438\u0442\u0435\u0440\u0438 V.2|Rear side splitters V.2","Maxton Design",112,{x:1}],["diff3","\u0421\u044A\u0441\u0442\u0435\u0437\u0430\u0442\u0435\u043B\u0435\u043D \u0434\u0438\u0444\u0443\u0437\u044C\u043E\u0440|Race diffuser","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",c:1,v:1}]],spoiler:[["kick","\u041A\u0430\u0440\u0431\u043E\u043D\u043E\u0432 \u0441\u043F\u043E\u0439\u043B\u0435\u0440|Carbon spoiler","Maxton Carbon",3619,{c:1}],["cap","\u0421\u043F\u043E\u0439\u043B\u0435\u0440 \u043D\u0430 \u0440\u044A\u0431\u0430|Edge spoiler","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}],["wing","GT \u043A\u0440\u0438\u043B\u043E \u043D\u0430 \u0441\u0442\u043E\u0439\u043A\u0438|GT wing on stands","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",c:1,v:1}],["duck","\u0414\u044A\u043A\u0442\u0435\u0439\u043B|Ducktail","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}],["thin","\u0422\u044A\u043D\u044A\u043A lip \u0441\u043F\u043E\u0439\u043B\u0435\u0440|Slim lip spoiler","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}]],low:[[30,"\u041F\u0440\u0443\u0436\u0438\u043D\u0438 \u221230 \u043C\u043C|Springs \u221230 mm","H&R",477]]},rs6:{lip:[["lip1","\u041F\u0440\u0435\u0434\u0435\u043D \u0441\u043F\u043E\u0439\u043B\u0435\u0440 V.1|Front splitter V.1","Maxton Design",274,0],["lip2","\u041F\u0440\u0435\u0434\u0435\u043D \u0441\u043F\u043E\u0439\u043B\u0435\u0440 V.2|Front splitter V.2","Maxton Design",274,0],["lip3","\u041F\u0440\u0435\u0434\u0435\u043D \u0441\u043F\u043E\u0439\u043B\u0435\u0440 V.3|Front splitter V.3","Maxton Design",274,0],["lip4","\u041A\u0430\u0440\u0431\u043E\u043D\u043E\u0432 \u043F\u0440\u0435\u0434\u0435\u043D \u0441\u043F\u043E\u0439\u043B\u0435\u0440|Carbon front splitter","Maxton Carbon",934,{c:1}],["lip7","\u0421\u044A\u0441\u0442\u0435\u0437\u0430\u0442\u0435\u043B\u0435\u043D \u0441\u043F\u043B\u0438\u0442\u0435\u0440 \u0441 \u043E\u043F\u043E\u0440\u0438|Race splitter with rods","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",c:1,v:1}],["canard","\u041A\u0430\u043D\u0430\u0440\u0434\u0438 \u043D\u0430 \u0431\u0440\u043E\u043D\u044F\u0442\u0430|Bumper canards","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",c:1,x:1,v:1}]],skirt:[["skirt1","\u0414\u043E\u0431\u0430\u0432\u043A\u0438 \u0437\u0430 \u043F\u0440\u0430\u0433\u043E\u0432\u0435 V.1|Side skirt extensions V.1","Maxton Design",274,0],["skirt2","\u0414\u043E\u0431\u0430\u0432\u043A\u0438 \u0437\u0430 \u043F\u0440\u0430\u0433\u043E\u0432\u0435 V.2|Side skirt extensions V.2","Maxton Design",274,0],["skirt4","\u041F\u0440\u0430\u0433\u043E\u0432\u0435 \u0441 \u043A\u0440\u0438\u043B\u0446\u0430|Skirts with winglets","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}]],diff:[["diff","\u0414\u043E\u0431\u0430\u0432\u043A\u0430 \u0437\u0430 \u0437\u0430\u0434\u043D\u0430 \u0431\u0440\u043E\u043D\u044F|Rear valance","Maxton Design",243,0],["rsplit","Street Pro \u0434\u0438\u0444\u0443\u0437\u044C\u043E\u0440|Street Pro diffuser","Maxton Design",212,0],["rsplit0","\u0417\u0430\u0434\u0435\u043D \u0441\u043F\u043B\u0438\u0442\u0435\u0440|Rear splitter","Maxton Design",112,0],["diff2","\u041A\u0430\u0440\u0431\u043E\u043D\u043E\u0432 \u0434\u0438\u0444\u0443\u0437\u044C\u043E\u0440|Carbon diffuser","Maxton Carbon",1539,{c:1}],["rside","\u0417\u0430\u0434\u043D\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0447\u043D\u0438 \u0441\u043F\u043B\u0438\u0442\u0435\u0440\u0438 V.1|Rear side splitters V.1","Maxton Design",112,{x:1}],["rside2","\u0417\u0430\u0434\u043D\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0447\u043D\u0438 \u0441\u043F\u043B\u0438\u0442\u0435\u0440\u0438 V.2|Rear side splitters V.2","Maxton Design",112,{x:1}],["diff3","\u0421\u044A\u0441\u0442\u0435\u0437\u0430\u0442\u0435\u043B\u0435\u043D \u0434\u0438\u0444\u0443\u0437\u044C\u043E\u0440|Race diffuser","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",c:1,v:1}]],spoiler:[["cap","\u0414\u043E\u0431\u0430\u0432\u043A\u0430 \u0437\u0430 \u0441\u043F\u043E\u0439\u043B\u0435\u0440 V.1|Spoiler cap V.1","Maxton Design",218,0],["cap2","\u0414\u043E\u0431\u0430\u0432\u043A\u0430 \u0437\u0430 \u0441\u043F\u043E\u0439\u043B\u0435\u0440 V.2|Spoiler cap V.2","Maxton Design",218,0],["kick","\u041A\u0430\u0440\u0431\u043E\u043D\u043E\u0432 \u0441\u043F\u043E\u0439\u043B\u0435\u0440|Carbon spoiler","Maxton Carbon",1044,{c:1}],["wing","GT \u043A\u0440\u0438\u043B\u043E \u043D\u0430 \u0441\u0442\u043E\u0439\u043A\u0438|GT wing on stands","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",c:1,v:1}],["duck","\u0414\u044A\u043A\u0442\u0435\u0439\u043B|Ducktail","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}],["thin","\u0422\u044A\u043D\u044A\u043A lip \u0441\u043F\u043E\u0439\u043B\u0435\u0440|Slim lip spoiler","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}]],low:[[35,"\u041F\u0440\u0443\u0436\u0438\u043D\u0438 \u221235 \u043C\u043C|Springs \u221235 mm","H&R",406]]},x6:{lip:[["lip1","\u041F\u0440\u0435\u0434\u0435\u043D \u0441\u043F\u043E\u0439\u043B\u0435\u0440 V.1|Front splitter V.1","Maxton Design",249,0],["lip2","\u041F\u0440\u0435\u0434\u0435\u043D \u0441\u043F\u043E\u0439\u043B\u0435\u0440 V.2|Front splitter V.2","Maxton Design",249,0],["lip3","\u0428\u0438\u0440\u043E\u043A \u043F\u0440\u0435\u0434\u0435\u043D \u0441\u043F\u043E\u0439\u043B\u0435\u0440|Wide front splitter","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}],["lip7","\u0421\u044A\u0441\u0442\u0435\u0437\u0430\u0442\u0435\u043B\u0435\u043D \u0441\u043F\u043B\u0438\u0442\u0435\u0440 \u0441 \u043E\u043F\u043E\u0440\u0438|Race splitter with rods","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",c:1,v:1}],["canard","\u041A\u0430\u043D\u0430\u0440\u0434\u0438 \u043D\u0430 \u0431\u0440\u043E\u043D\u044F\u0442\u0430|Bumper canards","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",c:1,x:1,v:1}]],skirt:[["skirt1","\u0414\u043E\u0431\u0430\u0432\u043A\u0438 \u0437\u0430 \u043F\u0440\u0430\u0433\u043E\u0432\u0435 V.1|Side skirt extensions V.1","Maxton Design",274,0],["skirt2","\u0414\u043E\u0431\u0430\u0432\u043A\u0438 \u0437\u0430 \u043F\u0440\u0430\u0433\u043E\u0432\u0435 V.2|Side skirt extensions V.2","Maxton Design",249,0],["skirt3","\u0414\u043E\u0431\u0430\u0432\u043A\u0438 \u0437\u0430 \u043F\u0440\u0430\u0433\u043E\u0432\u0435 V.4|Side skirt extensions V.4","Maxton Design",249,0],["skirt4","\u041F\u0440\u0430\u0433\u043E\u0432\u0435 \u0441 \u043A\u0440\u0438\u043B\u0446\u0430|Skirts with winglets","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}]],diff:[["rsplit","\u0417\u0430\u0434\u0435\u043D \u0441\u043F\u043B\u0438\u0442\u0435\u0440 \u0441 \u0440\u0435\u0431\u0440\u0430|Rear splitter with vertical bars","Maxton Design",312,0],["diff","\u0414\u0438\u0444\u0443\u0437\u044C\u043E\u0440 \u0441 \u0440\u0435\u0431\u0440\u0430|Diffuser with fins","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}],["rside","\u0417\u0430\u0434\u043D\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0447\u043D\u0438 \u0441\u043F\u043B\u0438\u0442\u0435\u0440\u0438|Rear side splitters","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1,x:1}],["diff3","\u0421\u044A\u0441\u0442\u0435\u0437\u0430\u0442\u0435\u043B\u0435\u043D \u0434\u0438\u0444\u0443\u0437\u044C\u043E\u0440|Race diffuser","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",c:1,v:1}]],spoiler:[["cap","\u0414\u043E\u0431\u0430\u0432\u043A\u0430 \u0437\u0430 \u0441\u043F\u043E\u0439\u043B\u0435\u0440|Spoiler cap","Maxton Design",180,0],["wing","GT \u043A\u0440\u0438\u043B\u043E \u043D\u0430 \u0441\u0442\u043E\u0439\u043A\u0438|GT wing on stands","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",c:1,v:1}],["duck","\u0414\u044A\u043A\u0442\u0435\u0439\u043B|Ducktail","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}],["thin","\u0422\u044A\u043D\u044A\u043A lip \u0441\u043F\u043E\u0439\u043B\u0435\u0440|Slim lip spoiler","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}]],low:[[35,"\u0420\u0435\u0433\u0443\u043B\u0438\u0440\u0443\u0435\u043C\u0438 \u043F\u0440\u0443\u0436\u0438\u043D\u0438|Adjustable springs","H&R",1352]]},golf75:{lip:[["lip1","\u041F\u0440\u0435\u0434\u0435\u043D \u0441\u043F\u043E\u0439\u043B\u0435\u0440 V.1|Front splitter V.1","Maxton Design",249,0],["lip2","\u041F\u0440\u0435\u0434\u0435\u043D \u0441\u043F\u043E\u0439\u043B\u0435\u0440 V.2|Front splitter V.2","Maxton Design",249,0],["lip3","\u041F\u0440\u0435\u0434\u0435\u043D \u0441\u043F\u043E\u0439\u043B\u0435\u0440 V.3|Front splitter V.3","Maxton Design",249,0],["lip4","\u041F\u0440\u0435\u0434\u0435\u043D \u0441\u043F\u043E\u0439\u043B\u0435\u0440 V.4|Front splitter V.4","Maxton Design",249,0],["lip5","\u041F\u0440\u0435\u0434\u0435\u043D \u0441\u043F\u043E\u0439\u043B\u0435\u0440 V.5|Front splitter V.5","Maxton Design",249,0],["lip7","Racing \u043F\u0440\u0435\u0434\u0435\u043D \u0441\u043F\u043B\u0438\u0442\u0435\u0440 V.2|Racing front splitter V.2","Maxton Design",212,0],["canard","\u041A\u0430\u043D\u0430\u0440\u0434\u0438 \u043D\u0430 \u0431\u0440\u043E\u043D\u044F\u0442\u0430|Bumper canards","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",c:1,x:1,v:1}]],skirt:[["skirt1","\u0414\u043E\u0431\u0430\u0432\u043A\u0438 \u0437\u0430 \u043F\u0440\u0430\u0433\u043E\u0432\u0435 V.1|Side skirt extensions V.1","Maxton Design",249,0],["skirt2","\u0414\u043E\u0431\u0430\u0432\u043A\u0438 \u0437\u0430 \u043F\u0440\u0430\u0433\u043E\u0432\u0435 V.2|Side skirt extensions V.2","Maxton Design",249,0],["skirt4","\u041F\u0440\u0430\u0433\u043E\u0432\u0435 \u0441 \u043A\u0440\u0438\u043B\u0446\u0430|Skirts with winglets","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}]],diff:[["diff","\u0417\u0430\u0434\u0435\u043D \u0434\u0438\u0444\u0443\u0437\u044C\u043E\u0440|Rear diffuser","Maxton Design",212,0],["rsplit","\u0414\u043E\u0431\u0430\u0432\u043A\u0430 \u0437\u0430 \u0437\u0430\u0434\u043D\u0430 \u0431\u0440\u043E\u043D\u044F|Rear valance","Maxton Design",199,0],["rside","\u0417\u0430\u0434\u043D\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0447\u043D\u0438 \u0441\u043F\u043B\u0438\u0442\u0435\u0440\u0438|Rear side splitters","Maxton Design",112,{x:1}],["diff3","\u0421\u044A\u0441\u0442\u0435\u0437\u0430\u0442\u0435\u043B\u0435\u043D \u0434\u0438\u0444\u0443\u0437\u044C\u043E\u0440|Race diffuser","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",c:1,v:1}]],spoiler:[["cap","\u0414\u043E\u0431\u0430\u0432\u043A\u0430 \u0437\u0430 \u0441\u043F\u043E\u0439\u043B\u0435\u0440 V.1|Spoiler cap V.1","Maxton Design",180,0],["cap2","\u0414\u043E\u0431\u0430\u0432\u043A\u0430 \u0437\u0430 \u0441\u043F\u043E\u0439\u043B\u0435\u0440 V.2|Spoiler cap V.2","Maxton Design",180,0],["cap3","\u0414\u043E\u0431\u0430\u0432\u043A\u0430 \u0437\u0430 \u0441\u043F\u043E\u0439\u043B\u0435\u0440 V.3|Spoiler cap V.3","Maxton Design",180,0],["cap4","\u0414\u043E\u0431\u0430\u0432\u043A\u0430 \u0437\u0430 \u0441\u043F\u043E\u0439\u043B\u0435\u0440 3D|Spoiler cap 3D","Maxton Design",205,0],["wing","GT \u043A\u0440\u0438\u043B\u043E \u043D\u0430 \u0441\u0442\u043E\u0439\u043A\u0438|GT wing on stands","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",c:1,v:1}],["duck","\u0414\u044A\u043A\u0442\u0435\u0439\u043B|Ducktail","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}],["thin","\u0422\u044A\u043D\u044A\u043A lip \u0441\u043F\u043E\u0439\u043B\u0435\u0440|Slim lip spoiler","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}]],low:[[30,"\u041F\u0440\u0443\u0436\u0438\u043D\u0438 \u221230 \u043C\u043C|Springs \u221230 mm","\u0412\u0438\u0437\u0438\u044F|Look",null]]},rs3:{lip:[["lip1","\u041F\u0440\u0435\u0434\u0435\u043D \u0441\u043F\u043E\u0439\u043B\u0435\u0440 V.1|Front splitter V.1","Maxton Design",249,0],["lip2","\u041F\u0440\u0435\u0434\u0435\u043D \u0441\u043F\u043E\u0439\u043B\u0435\u0440 V.2|Front splitter V.2","Maxton Design",249,0],["lip5","Street Pro \u043F\u0440\u0435\u0434\u0435\u043D \u0441\u043F\u043E\u0439\u043B\u0435\u0440|Street Pro front splitter","Maxton Design",212,0],["lip4","\u041A\u0430\u0440\u0431\u043E\u043D\u043E\u0432 \u043F\u0440\u0435\u0434\u0435\u043D \u0441\u043F\u043E\u0439\u043B\u0435\u0440|Carbon front splitter","Maxton Carbon",879,{c:1}],["lip7","\u0421\u044A\u0441\u0442\u0435\u0437\u0430\u0442\u0435\u043B\u0435\u043D \u0441\u043F\u043B\u0438\u0442\u0435\u0440 \u0441 \u043E\u043F\u043E\u0440\u0438|Race splitter with rods","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",c:1,v:1}],["canard","\u041A\u0430\u043D\u0430\u0440\u0434\u0438 \u043D\u0430 \u0431\u0440\u043E\u043D\u044F\u0442\u0430|Bumper canards","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",c:1,x:1,v:1}]],skirt:[["skirt1","\u0414\u043E\u0431\u0430\u0432\u043A\u0438 \u0437\u0430 \u043F\u0440\u0430\u0433\u043E\u0432\u0435|Side skirt extensions","Maxton Design",249,0],["skirt3","Street Pro \u043F\u0440\u0430\u0433\u043E\u0432\u0435 \u0441 \u043A\u0440\u0438\u043B\u0446\u0430|Street Pro skirts with flaps","Maxton Design",285,0],["skirt2","\u041A\u0430\u0440\u0431\u043E\u043D\u043E\u0432\u0438 \u043F\u0440\u0430\u0433\u043E\u0432\u0435|Carbon side skirts","Maxton Carbon",989,{c:1}],["skirt4","\u041F\u0440\u0430\u0433\u043E\u0432\u0435 \u0441 \u043A\u0440\u0438\u043B\u0446\u0430|Skirts with winglets","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}]],diff:[["diff","\u0414\u043E\u0431\u0430\u0432\u043A\u0430 \u0437\u0430 \u0437\u0430\u0434\u043D\u0430 \u0431\u0440\u043E\u043D\u044F|Rear valance","Maxton Design",243,0],["rsplit","Street Pro \u0434\u0438\u0444\u0443\u0437\u044C\u043E\u0440|Street Pro diffuser","Maxton Design",212,0],["rside","\u0417\u0430\u0434\u043D\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0447\u043D\u0438 \u0441\u043F\u043B\u0438\u0442\u0435\u0440\u0438 V.1|Rear side splitters V.1","Maxton Design",112,{x:1}],["rside2","\u0417\u0430\u0434\u043D\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0447\u043D\u0438 \u0441\u043F\u043B\u0438\u0442\u0435\u0440\u0438 V.2|Rear side splitters V.2","Maxton Design",112,{x:1}],["diff3","\u0421\u044A\u0441\u0442\u0435\u0437\u0430\u0442\u0435\u043B\u0435\u043D \u0434\u0438\u0444\u0443\u0437\u044C\u043E\u0440|Race diffuser","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",c:1,v:1}]],spoiler:[["cap","\u0414\u043E\u0431\u0430\u0432\u043A\u0430 \u0437\u0430 \u0441\u043F\u043E\u0439\u043B\u0435\u0440 V.1|Spoiler cap V.1","Maxton Design",180,0],["cap2","\u0414\u043E\u0431\u0430\u0432\u043A\u0430 \u0437\u0430 \u0441\u043F\u043E\u0439\u043B\u0435\u0440 V.2|Spoiler cap V.2","Maxton Design",180,0],["cap4","\u0414\u043E\u0431\u0430\u0432\u043A\u0430 \u0437\u0430 \u0441\u043F\u043E\u0439\u043B\u0435\u0440 3D|Spoiler cap 3D","Maxton Design",205,0],["kick","\u041A\u0430\u0440\u0431\u043E\u043D\u043E\u0432 \u0441\u043F\u043E\u0439\u043B\u0435\u0440|Carbon spoiler","Maxton Carbon",1022,{c:1}],["wing","GT \u043A\u0440\u0438\u043B\u043E \u043D\u0430 \u0441\u0442\u043E\u0439\u043A\u0438|GT wing on stands","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",c:1,v:1}],["duck","\u0414\u044A\u043A\u0442\u0435\u0439\u043B|Ducktail","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}],["thin","\u0422\u044A\u043D\u044A\u043A lip \u0441\u043F\u043E\u0439\u043B\u0435\u0440|Slim lip spoiler","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}]],low:[[30,"\u041F\u0440\u0443\u0436\u0438\u043D\u0438 \u221230 \u043C\u043C|Springs \u221230 mm","\u0412\u0438\u0437\u0438\u044F|Look",null]]},m3g80:{lip:[["lip1","\u041F\u0440\u0435\u0434\u0435\u043D \u0441\u043F\u043E\u0439\u043B\u0435\u0440 V.1|Front splitter V.1","Maxton Design",249,0],["lip2","\u041F\u0440\u0435\u0434\u0435\u043D \u0441\u043F\u043E\u0439\u043B\u0435\u0440 V.2|Front splitter V.2","Maxton Design",249,0],["lip3","\u041F\u0440\u0435\u0434\u0435\u043D \u0441\u043F\u043E\u0439\u043B\u0435\u0440 V.3|Front splitter V.3","Maxton Design",249,0],["lip6","\u041F\u0440\u0435\u0434\u0435\u043D \u0441\u043F\u043E\u0439\u043B\u0435\u0440 V.4 CSL look|Front splitter V.4 CSL look","Maxton Design",249,0],["lip5","Street Pro \u043F\u0440\u0435\u0434\u0435\u043D \u0441\u043F\u043E\u0439\u043B\u0435\u0440|Street Pro front splitter","Maxton Design",212,0],["lip4","\u041A\u0430\u0440\u0431\u043E\u043D\u043E\u0432 \u043F\u0440\u0435\u0434\u0435\u043D \u0441\u043F\u043E\u0439\u043B\u0435\u0440 V.1|Carbon front splitter V.1","Maxton Carbon",879,{c:1}],["lip7","\u0421\u044A\u0441\u0442\u0435\u0437\u0430\u0442\u0435\u043B\u0435\u043D \u0441\u043F\u043B\u0438\u0442\u0435\u0440 \u0441 \u043E\u043F\u043E\u0440\u0438|Race splitter with rods","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",c:1,v:1}],["canard","\u041A\u0430\u043D\u0430\u0440\u0434\u0438 \u043D\u0430 \u0431\u0440\u043E\u043D\u044F\u0442\u0430|Bumper canards","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",c:1,x:1,v:1}]],skirt:[["skirt1","\u0414\u043E\u0431\u0430\u0432\u043A\u0438 \u0437\u0430 \u043F\u0440\u0430\u0433\u043E\u0432\u0435 V.1|Side skirt extensions V.1","Maxton Design",274,0],["skirt3","\u0414\u043E\u0431\u0430\u0432\u043A\u0438 \u0437\u0430 \u043F\u0440\u0430\u0433\u043E\u0432\u0435 V.3 CSL look|Side skirt extensions V.3 CSL look","Maxton Design",249,0],["skirt4","\u041F\u0440\u0430\u0433\u043E\u0432\u0435 \u0441 \u043A\u0440\u0438\u043B\u0446\u0430|Skirts with winglets","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}]],diff:[["diff","\u0414\u043E\u0431\u0430\u0432\u043A\u0430 \u0437\u0430 \u0437\u0430\u0434\u043D\u0430 \u0431\u0440\u043E\u043D\u044F|Rear valance","Maxton Design",243,0],["rsplit","Street Pro \u0434\u0438\u0444\u0443\u0437\u044C\u043E\u0440|Street Pro diffuser","Maxton Design",212,0],["diff2","\u041A\u0430\u0440\u0431\u043E\u043D\u043E\u0432 \u0434\u0438\u0444\u0443\u0437\u044C\u043E\u0440|Carbon diffuser","Maxton Carbon",1209,{c:1}],["rside","\u0417\u0430\u0434\u043D\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0447\u043D\u0438 \u0441\u043F\u043B\u0438\u0442\u0435\u0440\u0438 V.1|Rear side splitters V.1","Maxton Design",112,{x:1}],["rside2","\u0417\u0430\u0434\u043D\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0447\u043D\u0438 \u0441\u043F\u043B\u0438\u0442\u0435\u0440\u0438 V.4 CSL look|Rear side splitters V.4 CSL look","Maxton Design",112,{x:1}],["diff3","\u0421\u044A\u0441\u0442\u0435\u0437\u0430\u0442\u0435\u043B\u0435\u043D \u0434\u0438\u0444\u0443\u0437\u044C\u043E\u0440|Race diffuser","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",c:1,v:1}]],spoiler:[["cap","\u0414\u043E\u0431\u0430\u0432\u043A\u0430 \u0437\u0430 \u0441\u043F\u043E\u0439\u043B\u0435\u0440|Spoiler cap","Maxton Design",180,0],["cap4","\u0414\u043E\u0431\u0430\u0432\u043A\u0430 \u0437\u0430 \u0441\u043F\u043E\u0439\u043B\u0435\u0440 3D|Spoiler cap 3D","Maxton Design",205,0],["kick","\u041A\u0430\u0440\u0431\u043E\u043D\u043E\u0432 \u0441\u043F\u043E\u0439\u043B\u0435\u0440|Carbon spoiler","Maxton Carbon",1022,{c:1}],["wing","GT \u043A\u0440\u0438\u043B\u043E \u043D\u0430 \u0441\u0442\u043E\u0439\u043A\u0438|GT wing on stands","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",c:1,v:1}],["duck","\u0414\u044A\u043A\u0442\u0435\u0439\u043B|Ducktail","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}],["thin","\u0422\u044A\u043D\u044A\u043A lip \u0441\u043F\u043E\u0439\u043B\u0435\u0440|Slim lip spoiler","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}]],low:[[30,"\u041F\u0440\u0443\u0436\u0438\u043D\u0438 \u221230 \u043C\u043C|Springs \u221230 mm","\u0412\u0438\u0437\u0438\u044F|Look",null]]},c63:{lip:[["lip2","\u041F\u0440\u0435\u0434\u0435\u043D \u0441\u043F\u043E\u0439\u043B\u0435\u0440 \u0441 \u043A\u0440\u0438\u043B\u0446\u0430|Front splitter with flaps","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}],["lip3","\u0428\u0438\u0440\u043E\u043A \u043F\u0440\u0435\u0434\u0435\u043D \u0441\u043F\u043E\u0439\u043B\u0435\u0440|Wide front splitter","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}],["lip7","\u0421\u044A\u0441\u0442\u0435\u0437\u0430\u0442\u0435\u043B\u0435\u043D \u0441\u043F\u043B\u0438\u0442\u0435\u0440 \u0441 \u043E\u043F\u043E\u0440\u0438|Race splitter with rods","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",c:1,v:1}]],skirt:[["skirt1","\u041F\u043B\u043E\u0441\u043A\u0438 \u043F\u0440\u0430\u0433\u043E\u0432\u0435|Flat skirts","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}],["skirt4","\u041F\u0440\u0430\u0433\u043E\u0432\u0435 \u0441 \u043A\u0440\u0438\u043B\u0446\u0430|Skirts with winglets","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}]],diff:[["diff","\u0414\u0438\u0444\u0443\u0437\u044C\u043E\u0440 \u0441 \u0440\u0435\u0431\u0440\u0430|Diffuser with fins","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}],["rside","\u0417\u0430\u0434\u043D\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0447\u043D\u0438 \u0441\u043F\u043B\u0438\u0442\u0435\u0440\u0438|Rear side splitters","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1,x:1}],["diff3","\u0421\u044A\u0441\u0442\u0435\u0437\u0430\u0442\u0435\u043B\u0435\u043D \u0434\u0438\u0444\u0443\u0437\u044C\u043E\u0440|Race diffuser","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",c:1,v:1}]],spoiler:[["cap","\u0421\u043F\u043E\u0439\u043B\u0435\u0440 \u043D\u0430 \u0440\u044A\u0431\u0430|Edge spoiler","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}],["wing","GT \u043A\u0440\u0438\u043B\u043E \u043D\u0430 \u0441\u0442\u043E\u0439\u043A\u0438|GT wing on stands","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",c:1,v:1}],["duck","\u0414\u044A\u043A\u0442\u0435\u0439\u043B|Ducktail","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}],["thin","\u0422\u044A\u043D\u044A\u043A lip \u0441\u043F\u043E\u0439\u043B\u0435\u0440|Slim lip spoiler","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}]],low:[[30,"\u041F\u0440\u0443\u0436\u0438\u043D\u0438 \u221230 \u043C\u043C|Springs \u221230 mm","\u0412\u0438\u0437\u0438\u044F|Look",null]]},m4f82:{lip:[["lip1","\u041F\u0440\u0435\u0434\u0435\u043D \u0441\u043F\u043E\u0439\u043B\u0435\u0440|Front splitter","Maxton Design",249,0],["lip2","\u041F\u0440\u0435\u0434\u0435\u043D \u0441\u043F\u043E\u0439\u043B\u0435\u0440 \u0441 \u043A\u0440\u0438\u043B\u0446\u0430|Front splitter with flaps","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}],["lip3","\u0428\u0438\u0440\u043E\u043A \u043F\u0440\u0435\u0434\u0435\u043D \u0441\u043F\u043E\u0439\u043B\u0435\u0440|Wide front splitter","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}],["lip7","\u0421\u044A\u0441\u0442\u0435\u0437\u0430\u0442\u0435\u043B\u0435\u043D \u0441\u043F\u043B\u0438\u0442\u0435\u0440 \u0441 \u043E\u043F\u043E\u0440\u0438|Race splitter with rods","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",c:1,v:1}],["canard","\u041A\u0430\u043D\u0430\u0440\u0434\u0438 \u043D\u0430 \u0431\u0440\u043E\u043D\u044F\u0442\u0430|Bumper canards","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",c:1,x:1,v:1}]],skirt:[["skirt1","\u0414\u043E\u0431\u0430\u0432\u043A\u0438 \u0437\u0430 \u043F\u0440\u0430\u0433\u043E\u0432\u0435 V.1|Side skirt extensions V.1","Maxton Design",249,0],["skirt2","\u0414\u043E\u0431\u0430\u0432\u043A\u0438 \u0437\u0430 \u043F\u0440\u0430\u0433\u043E\u0432\u0435 V.2|Side skirt extensions V.2","Maxton Design",249,0],["skirt4","\u041F\u0440\u0430\u0433\u043E\u0432\u0435 \u0441 \u043A\u0440\u0438\u043B\u0446\u0430|Skirts with winglets","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}]],diff:[["diff","\u0414\u043E\u0431\u0430\u0432\u043A\u0430 \u0437\u0430 \u0437\u0430\u0434\u043D\u0430 \u0431\u0440\u043E\u043D\u044F|Rear valance","Maxton Design",243,0],["rsplit","Street Pro \u0434\u0438\u0444\u0443\u0437\u044C\u043E\u0440|Street Pro diffuser","Maxton Design",212,0],["rside","\u0417\u0430\u0434\u043D\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0447\u043D\u0438 \u0441\u043F\u043B\u0438\u0442\u0435\u0440\u0438 V.1|Rear side splitters V.1","Maxton Design",112,{x:1}],["rside2","\u0417\u0430\u0434\u043D\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0447\u043D\u0438 \u0441\u043F\u043B\u0438\u0442\u0435\u0440\u0438 V.3|Rear side splitters V.3","Maxton Design",112,{x:1}],["diff3","\u0421\u044A\u0441\u0442\u0435\u0437\u0430\u0442\u0435\u043B\u0435\u043D \u0434\u0438\u0444\u0443\u0437\u044C\u043E\u0440|Race diffuser","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",c:1,v:1}]],spoiler:[["cap","\u0421\u043F\u043E\u0439\u043B\u0435\u0440 \u043D\u0430 \u0440\u044A\u0431\u0430|Edge spoiler","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}],["wing","GT \u043A\u0440\u0438\u043B\u043E \u043D\u0430 \u0441\u0442\u043E\u0439\u043A\u0438|GT wing on stands","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",c:1,v:1}],["duck","\u0414\u044A\u043A\u0442\u0435\u0439\u043B|Ducktail","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}],["thin","\u0422\u044A\u043D\u044A\u043A lip \u0441\u043F\u043E\u0439\u043B\u0435\u0440|Slim lip spoiler","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}]],low:[[30,"\u041F\u0440\u0443\u0436\u0438\u043D\u0438 \u221230 \u043C\u043C|Springs \u221230 mm","\u0412\u0438\u0437\u0438\u044F|Look",null]]},g63:{lip:[["lip2","\u041F\u0440\u0435\u0434\u0435\u043D \u0441\u043F\u043E\u0439\u043B\u0435\u0440 \u0441 \u043A\u0440\u0438\u043B\u0446\u0430|Front splitter with flaps","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}],["lip3","\u0428\u0438\u0440\u043E\u043A \u043F\u0440\u0435\u0434\u0435\u043D \u0441\u043F\u043E\u0439\u043B\u0435\u0440|Wide front splitter","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}],["lip7","\u0421\u044A\u0441\u0442\u0435\u0437\u0430\u0442\u0435\u043B\u0435\u043D \u0441\u043F\u043B\u0438\u0442\u0435\u0440 \u0441 \u043E\u043F\u043E\u0440\u0438|Race splitter with rods","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",c:1,v:1}],["canard","\u041A\u0430\u043D\u0430\u0440\u0434\u0438 \u043D\u0430 \u0431\u0440\u043E\u043D\u044F\u0442\u0430|Bumper canards","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",c:1,x:1,v:1}]],skirt:[["skirt1","\u041F\u043B\u043E\u0441\u043A\u0438 \u043F\u0440\u0430\u0433\u043E\u0432\u0435|Flat skirts","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}],["skirt4","\u041F\u0440\u0430\u0433\u043E\u0432\u0435 \u0441 \u043A\u0440\u0438\u043B\u0446\u0430|Skirts with winglets","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}]],diff:[["diff","\u0414\u0438\u0444\u0443\u0437\u044C\u043E\u0440 \u0441 \u0440\u0435\u0431\u0440\u0430|Diffuser with fins","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}],["rside","\u0417\u0430\u0434\u043D\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0447\u043D\u0438 \u0441\u043F\u043B\u0438\u0442\u0435\u0440\u0438|Rear side splitters","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1,x:1}],["diff3","\u0421\u044A\u0441\u0442\u0435\u0437\u0430\u0442\u0435\u043B\u0435\u043D \u0434\u0438\u0444\u0443\u0437\u044C\u043E\u0440|Race diffuser","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",c:1,v:1}]],spoiler:[["cap","\u0421\u043F\u043E\u0439\u043B\u0435\u0440 \u043D\u0430 \u0440\u044A\u0431\u0430|Edge spoiler","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}],["wing","GT \u043A\u0440\u0438\u043B\u043E \u043D\u0430 \u0441\u0442\u043E\u0439\u043A\u0438|GT wing on stands","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",c:1,v:1}]],low:[[30,"\u041F\u0440\u0443\u0436\u0438\u043D\u0438 \u221230 \u043C\u043C|Springs \u221230 mm","\u0412\u0438\u0437\u0438\u044F|Look",null]]},amggt:{lip:[["lip1","\u041F\u0440\u0435\u0434\u0435\u043D \u0441\u043F\u043E\u0439\u043B\u0435\u0440|Front splitter","Maxton Design",249,0],["lip2","\u041F\u0440\u0435\u0434\u0435\u043D \u0441\u043F\u043E\u0439\u043B\u0435\u0440 \u0441 \u043A\u0440\u0438\u043B\u0446\u0430|Front splitter with flaps","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}],["lip3","\u0428\u0438\u0440\u043E\u043A \u043F\u0440\u0435\u0434\u0435\u043D \u0441\u043F\u043E\u0439\u043B\u0435\u0440|Wide front splitter","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}],["lip7","\u0421\u044A\u0441\u0442\u0435\u0437\u0430\u0442\u0435\u043B\u0435\u043D \u0441\u043F\u043B\u0438\u0442\u0435\u0440 \u0441 \u043E\u043F\u043E\u0440\u0438|Race splitter with rods","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",c:1,v:1}],["canard","\u041A\u0430\u043D\u0430\u0440\u0434\u0438 \u043D\u0430 \u0431\u0440\u043E\u043D\u044F\u0442\u0430|Bumper canards","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",c:1,x:1,v:1}]],skirt:[["skirt1","\u0414\u043E\u0431\u0430\u0432\u043A\u0438 \u0437\u0430 \u043F\u0440\u0430\u0433\u043E\u0432\u0435|Side skirt extensions","Maxton Design",249,0],["skirt4","\u041F\u0440\u0430\u0433\u043E\u0432\u0435 \u0441 \u043A\u0440\u0438\u043B\u0446\u0430|Skirts with winglets","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}]],diff:[["diff","\u0414\u043E\u0431\u0430\u0432\u043A\u0430 \u0437\u0430 \u0437\u0430\u0434\u043D\u0430 \u0431\u0440\u043E\u043D\u044F|Rear valance","Maxton Design",243,0],["rside","\u0417\u0430\u0434\u043D\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0447\u043D\u0438 \u0441\u043F\u043B\u0438\u0442\u0435\u0440\u0438|Rear side splitters","Maxton Design",112,{x:1}],["diff3","\u0421\u044A\u0441\u0442\u0435\u0437\u0430\u0442\u0435\u043B\u0435\u043D \u0434\u0438\u0444\u0443\u0437\u044C\u043E\u0440|Race diffuser","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",c:1,v:1}]],spoiler:[["cap","\u0414\u043E\u0431\u0430\u0432\u043A\u0430 \u0437\u0430 \u0441\u043F\u043E\u0439\u043B\u0435\u0440|Spoiler cap","Maxton Design",180,0],["wing","GT \u043A\u0440\u0438\u043B\u043E \u043D\u0430 \u0441\u0442\u043E\u0439\u043A\u0438|GT wing on stands","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",c:1,v:1}],["duck","\u0414\u044A\u043A\u0442\u0435\u0439\u043B|Ducktail","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}],["thin","\u0422\u044A\u043D\u044A\u043A lip \u0441\u043F\u043E\u0439\u043B\u0435\u0440|Slim lip spoiler","\u0412\u0438\u0437\u0438\u044F|Look",null,{b:"\u0412\u0438\u0437\u0438\u044F|Look",v:1}]],low:[[30,"\u041F\u0440\u0443\u0436\u0438\u043D\u0438 \u221230 \u043C\u043C|Springs \u221230 mm","\u0412\u0438\u0437\u0438\u044F|Look",null]]}},Uo={wrap:1650,cal:[35,35,35,37,40,43,43],tint:{a:188,b:207}};var Oo=[["black","\u0427\u0435\u0440\u043D\u043E|Black","#0a0b0c",.7,.26],["graph","\u0413\u0440\u0430\u0444\u0438\u0442|Graphite","#3a3d42",.8,.3],["silver","\u0421\u0440\u0435\u0431\u0440\u043E|Silver","#b9bdc2",.95,.24],["bronze","\u0411\u0440\u043E\u043D\u0437|Bronze","#5f4227",.85,.34],["gold","\u0417\u043B\u0430\u0442\u043E|Gold","#b88a32",.9,.3],["white","\u0411\u044F\u043B\u043E|White","#e6e6e2",.1,.3],["red","\u0427\u0435\u0440\u0432\u0435\u043D\u043E|Red","#9a0c14",.55,.28],["blue","\u0421\u0438\u043D\u044C\u043E|Blue","#0f3aa8",.6,.26],["chrome","\u041F\u043E\u043B\u0438\u0440\u0430\u043D|Polished","#e4e7ea",1,.07]],zx={golf75:["VW Golf 7.5 GTI","5G","hatch",19,1],m3g80:["BMW M3","G80","sedan",20,0],m4f82:["BMW M4","F82","coupe",19,0],m5:["BMW M5","F90","sedan",20,0],x6:["BMW X6 M","F96","suv",21,1],rs3:["Audi RS3 Sportback","8Y","hatch",19,1],rs6:["Audi RS6 Avant","C8","estate",21,1],c63:["Mercedes C63 AMG","C204","coupe",19,0],amggt:["Mercedes-AMG GT","C190","coupe",20,0],g63:["Mercedes-AMG G63","W463A","suv",22,1]},jl={};for(let[i,[e,t,n,s,r]]of Object.entries(zx))jl[i]={n:e,g:t,b:n,inch:s,ui:Ap(i).c,tint:r?Uo.tint.b:Uo.tint.a,...Rp[i]};var Cu=Uo.wrap,Li=[["#1c6fd1","GT \u0441\u0438\u043D\u044C\u043E|GT Blue"],["#c4140c","Racing \u0447\u0435\u0440\u0432\u0435\u043D\u043E|Racing Rosso"],["#e4f01c","\u041D\u0435\u043E\u043D\u043E\u0432\u043E \u0436\u044A\u043B\u0442\u043E|Neon Yellow"],["#12a5a0","\u0422\u044E\u0440\u043A\u043E\u0430\u0437|Turquoise"],["#f2f2ee","\u0411\u044F\u043B\u043E|White"],["#b58a2a","\u0417\u043B\u0430\u0442\u043E|Gold"],["#4c5056","\u0422\u044A\u043C\u043D\u043E \u0441\u0438\u0432\u043E|Dark grey"]].map((i,e)=>[...i,Uo.cal[e]]),mn=(i,e,t)=>({c:i,n:e,m:.35,r:.3,ui:t}),Fo=(i,e,t)=>({c:i,n:e,m:.1,r:.62,matte:1,ui:t}),vs=(i,e,t)=>({c:i,n:e,m:.45,r:.42,satin:1,ui:t}),gr=[mn("#0b0c0f","\u0427\u0435\u0440\u0435\u043D \u0433\u043B\u0430\u043D\u0446|Gloss black"),Fo("#101113","\u0427\u0435\u0440\u0435\u043D \u043C\u0430\u0442|Matt black"),mn("#e9eae8","\u0411\u044F\u043B \u0433\u043B\u0430\u043D\u0446|Gloss white","#8f9396"),vs("#8b8f92","\u0421\u0430\u0442\u0435\u043D \u0441\u0440\u0435\u0431\u0440\u043E|Satin silver"),Fo("#4c5052","\u041C\u0430\u0442 \u0433\u0440\u0430\u0444\u0438\u0442|Matt graphite"),mn("#6f7a80","Nardo \u0441\u0438\u0432\u043E|Nardo grey"),mn("#8e0a10","\u0427\u0435\u0440\u0432\u0435\u043D \u0433\u043B\u0430\u043D\u0446|Gloss red"),vs("#4a0610","\u0421\u0430\u0442\u0435\u043D \u0431\u043E\u0440\u0434\u043E|Satin burgundy"),mn("#0d2f9a","\u0421\u0438\u043D \u0433\u043B\u0430\u043D\u0446|Gloss blue"),vs("#0a3a57","\u0421\u0430\u0442\u0435\u043D \u043F\u0435\u0442\u0440\u043E\u043B|Satin petrol"),Fo("#33402a","\u041C\u0430\u0442 \u043C\u0430\u0441\u043B\u0438\u043D\u0430|Matt olive"),mn("#0c3b22","\u0422\u044A\u043C\u043D\u043E\u0437\u0435\u043B\u0435\u043D \u0433\u043B\u0430\u043D\u0446|Gloss dark green"),mn("#c9a400","\u0416\u044A\u043B\u0442 \u0433\u043B\u0430\u043D\u0446|Gloss yellow"),vs("#b4470c","\u0421\u0430\u0442\u0435\u043D \u043E\u0440\u0430\u043D\u0436|Satin orange"),vs("#3b1a5c","\u0421\u0430\u0442\u0435\u043D \u043B\u0438\u043B\u0430\u0432\u043E|Satin purple"),mn("#14181c","\u0427\u0435\u0440\u0435\u043D \u043C\u0435\u0442\u0430\u043B\u0438\u043A|Metallic black"),mn("#27313a","\u0421\u0438\u043D\u044C\u043E-\u0441\u0438\u0432 \u0433\u043B\u0430\u043D\u0446|Slate gloss"),mn("#7fa3b5","\u041B\u0435\u0434\u0435\u043D \u0441\u0438\u043D|Ice blue","#4d7488"),mn("#0f6b6a","\u0422\u044E\u0440\u043A\u043E\u0430\u0437 \u0433\u043B\u0430\u043D\u0446|Gloss teal"),vs("#7a1f2b","\u0421\u0430\u0442\u0435\u043D \u0432\u0438\u0448\u043D\u0430|Satin cherry"),mn("#c23a7a","\u0420\u043E\u0437\u043E\u0432 \u0433\u043B\u0430\u043D\u0446|Gloss pink"),Fo("#6b5a45","\u041C\u0430\u0442 \u043F\u044F\u0441\u044A\u043A|Matt sand"),mn("#8a5a2b","\u041C\u0435\u0434\u0435\u043D \u043C\u0435\u0442\u0430\u043B\u0438\u043A|Copper metallic"),vs("#c9c4b4","\u0421\u0430\u0442\u0435\u043D \u043A\u0440\u0435\u043C|Satin cream","#8f8a78"),mn("#2fae3e","\u0417\u0435\u043B\u0435\u043D \u043D\u0435\u043E\u043D|Vivid green"),mn("#5a2ea6","\u0423\u043B\u0442\u0440\u0430\u0432\u0438\u043E\u043B\u0435\u0442|Ultraviolet"),Fo("#1d2a44","\u041C\u0430\u0442 \u043D\u043E\u0449\u043D\u043E \u0441\u0438\u043D\u044C\u043E|Matt midnight")],mr=(i,e)=>e.split(";").map(t=>{let[n,s,r,o]=t.split("|");return{b:i,n,c:s,y:r,k:o}}),Bo=[...mr("BMW","M5|F90|2017\u20132020|m5;X6 M|F96|2020\u20132023|x6;1 \u0421\u0435\u0440\u0438\u044F|E81 E82 E87 E88|2004\u20132013;1 \u0421\u0435\u0440\u0438\u044F|F20 F21|2011\u20132019;1 \u0421\u0435\u0440\u0438\u044F|F40|2019\u20132024;1 \u0421\u0435\u0440\u0438\u044F|F70|2024\u2013;2 \u0421\u0435\u0440\u0438\u044F|F22 F23|2014\u20132021;M2|F87|2016\u20132021;2 Active / Gran Tourer|F45 F46|2014\u20132022;2 Gran Coupe|F44|2020\u20132024;2 Coupe|G42|2021\u2013;M2|G87|2023\u2013;2 Active Tourer|U06|2022\u2013;2 Gran Coupe|F74|2024\u2013;3 \u0421\u0435\u0440\u0438\u044F|E90 E91 E92 E93|2005\u20132013;3 \u0421\u0435\u0440\u0438\u044F|F30 F31 F34|2012\u20132019;M3|F80|2014\u20132018;3 \u0421\u0435\u0440\u0438\u044F|G20 G21|2019\u2013;M3|G80 G81|2021\u2013|m3g80;4 \u0421\u0435\u0440\u0438\u044F|F32 F33 F36|2013\u20132020;M4|F82 F83|2014\u20132020|m4f82;4 \u0421\u0435\u0440\u0438\u044F|G22 G23 G26|2020\u2013;M4|G82 G83|2021\u2013;5 \u0421\u0435\u0440\u0438\u044F|E60 E61|2003\u20132010;5 \u0421\u0435\u0440\u0438\u044F|F10 F11 F07|2010\u20132017;5 \u0421\u0435\u0440\u0438\u044F|G30 G31|2017\u20132023;5 \u0421\u0435\u0440\u0438\u044F|G60 G61|2023\u2013;6 \u0421\u0435\u0440\u0438\u044F|E63 E64|2003\u20132010;6 \u0421\u0435\u0440\u0438\u044F|F06 F12 F13|2011\u20132018;6 \u0421\u0435\u0440\u0438\u044F GT|G32|2017\u20132023;7 \u0421\u0435\u0440\u0438\u044F|F01 F02|2008\u20132015;7 \u0421\u0435\u0440\u0438\u044F|G11 G12|2015\u20132022;7 \u0421\u0435\u0440\u0438\u044F|G70|2022\u2013;8 \u0421\u0435\u0440\u0438\u044F|G14 G15 G16|2018\u20132025;X1|E84|2009\u20132015;X1|F48|2015\u20132022;X1|U11|2022\u2013;X2|F39|2018\u20132023;X2|U10|2024\u2013;X3|E83|2003\u20132010;X3|F25|2010\u20132017;X3|G01|2017\u20132024;X3|G45|2024\u2013;X4|F26|2014\u20132018;X4|G02|2018\u20132025;X5|E70|2007\u20132013;X5|F15|2013\u20132018;X5|G05|2018\u2013;X6|E71|2008\u20132014;X6|F16|2014\u20132019;X6|G06|2019\u2013;X7|G07|2019\u2013;Z4|E89|2009\u20132016;Z4|G29|2018\u2013;i3|I01|2013\u20132022;i4|G26|2021\u2013;iX|I20|2021\u2013"),...mr("Mercedes-Benz","C63 AMG Black Series|C204|2012\u20132013|c63;A-Class|W169|2004\u20132012;A-Class|W176|2012\u20132018;A-Class|W177 V177|2018\u2013;B-Class|W245|2005\u20132011;B-Class|W246|2011\u20132018;B-Class|W247|2019\u2013;C-Class|W204 S204 C204|2007\u20132014;C-Class|W205 S205 C205 A205|2014\u20132021;C-Class|W206 S206|2021\u2013;E-Class|W212 S212 C207 A207|2009\u20132016;E-Class|W213 S213 C238 A238|2016\u20132023;E-Class|W214 S214|2023\u2013;S-Class|W221|2005\u20132013;S-Class|W222 C217 A217|2013\u20132020;S-Class|W223|2020\u2013;CLA|C117 X117|2013\u20132019;CLA|C118 X118|2019\u20132025;CLA|C178|2025\u2013;CLS|C218 X218|2011\u20132018;CLS|C257|2018\u20132023;GLA|X156|2013\u20132019;GLA|H247|2020\u2013;GLB|X247|2019\u2013;GLK|X204|2008\u20132015;GLC|X253 C253|2015\u20132022;GLC|X254 C254|2022\u2013;ML / GLE|W166 C292|2011\u20132019;GLE|V167 C167|2019\u2013;GL / GLS|X166|2012\u20132019;GLS|X167|2019\u2013;G-Class|W463|1990\u20132018;G63 AMG|W463A|2018\u2013|g63;G-Class|W463A|2018\u2013;SLK / SLC|R172|2011\u20132020;SL|R231|2012\u20132020;SL|R232|2021\u2013;AMG GT|C190 R190|2014\u20132021|amggt;EQA|H243|2021\u2013;EQB|X243|2021\u2013;EQC|N293|2019\u20132023;EQE|V295|2021\u2013;EQS|V297|2021\u2013"),...mr("Audi","RS6 Avant|C8|2019\u20132023|rs6;RS3 Sportback|8Y|2021\u2013|rs3;A1|8X|2010\u20132018;A1|GB|2018\u2013;A3|8P|2003\u20132013;A3|8V|2012\u20132020;A3|8Y|2020\u2013;A4|B8 8K|2007\u20132015;A4|B9 8W|2015\u20132024;A5|B8 8T|2007\u20132016;A5|B9 F5|2016\u20132024;A5|B10|2024\u2013;A6|C6 4F|2004\u20132011;A6|C7 4G|2011\u20132018;A6|C8 4A|2018\u2013;A7|4G|2010\u20132018;A7|4K|2018\u2013;A8|D4|2010\u20132017;A8|D5|2017\u2013;Q2|GA|2016\u2013;Q3|8U|2011\u20132018;Q3|F3|2018\u20132025;Q3|3|2025\u2013;Q5|8R|2008\u20132017;Q5|FY|2017\u20132024;Q5|3|2024\u2013;Q7|4L|2005\u20132015;Q7|4M|2015\u2013;Q8|4M|2018\u2013;TT|8J|2006\u20132014;TT|8S|2014\u20132023;R8|42|2006\u20132015;R8|4S|2015\u20132024;e-tron / Q8 e-tron|GE|2018\u20132025;Q4 e-tron|F4|2021\u2013;e-tron GT|F8|2021\u2013;Q6 / A6 e-tron|PPE|2024\u2013"),...mr("VW","Golf 6|5K|2008\u20132012;Golf 6 Variant|AJ5|2009\u20132013;Golf 6 Cabrio|1K|2011\u20132016;Golf 7|5G|2012\u20132017;Golf 7.5 GTI|5G|2017\u20132020|golf75;Golf 8|CD|2019\u20132024;Golf 8.5|CD|2024\u2013;Passat B6|3C|2005\u20132010;Passat CC|35|2008\u20132012;CC|35|2012\u20132016;Passat B7|36|2010\u20132015;Passat B8|3G|2014\u20132019;Passat B8 \u0444\u0435\u0439\u0441\u043B\u0438\u0444\u0442|3G|2019\u20132023;Passat B9|CJ|2023\u2013"),...mr("\u0160koda","Citigo|NF|2011\u20132020;Fabia II|5J|2007\u20132014;Fabia III|NJ|2014\u20132021;Fabia IV|PJ|2021\u2013;Roomster|5J|2006\u20132015;Rapid|NH|2012\u20132019;Scala|NW|2019\u2013;Kamiq|NW4|2019\u2013;Octavia II|1Z|2004\u20132013;Octavia III|5E|2013\u20132020;Octavia IV|NX|2020\u2013;Superb II|3T|2008\u20132015;Superb III|3V|2015\u20132024;Superb IV|3Y|2024\u2013;Yeti|5L|2009\u20132017;Karoq|NU|2017\u2013;Kodiaq|NS|2016\u20132024;Kodiaq|PS|2024\u2013;Enyaq|5A|2020\u2013;Elroq|NY|2024\u2013"),...mr("Honda","Jazz|GE|2008\u20132015;Jazz|GK|2015\u20132020;Jazz|GR|2020\u2013;Civic 8|FK FN|2006\u20132011;Civic 9|FK|2011\u20132017;Civic Type R|FK2|2015\u20132017;Civic 10|FK7|2017\u20132022;Civic Type R|FK8|2017\u20132021;Civic 11|FL|2022\u2013;Civic Type R|FL5|2022\u2013;Accord 8|CU CW|2008\u20132015;Insight|ZE2|2009\u20132014;CR-Z|ZF1|2010\u20132016;CR-V 3|RE|2006\u20132012;CR-V 4|RM|2012\u20132018;CR-V 5|RW|2018\u20132023;CR-V 6|RS|2023\u2013;HR-V|RU|2015\u20132021;HR-V|RV|2021\u2013;ZR-V|RZ|2023\u2013;Honda e|ZC7|2020\u20132024")];var Ye=i=>document.querySelector(i),tc=i=>[...document.querySelectorAll(i)],Ss=!1,Ve=i=>{let e=i.split("|");return Ss&&e[1]||e[0]},Ms=i=>(Number.isInteger(i)?i.toLocaleString("bg-BG").replace(/[\s\u00a0]/g,"\u2009"):i.toFixed(2).replace(".",Ss?".":",").replace(/\B(?=(\d{3})+(?!\d))/g,"\u2009"))+"\xA0\u20AC",_r=[["paint","\u0426\u0432\u044F\u0442|Colour"],["wheel","\u0414\u0436\u0430\u043D\u0442\u0438|Wheels"],["lip","\u041B\u0438\u043F|Front lip"],["skirt","\u041F\u0440\u0430\u0433\u043E\u0432\u0435|Skirts"],["diff","\u0414\u0438\u0444\u0443\u0437\u044C\u043E\u0440|Diffuser"],["spoiler","\u0421\u043F\u043E\u0439\u043B\u0435\u0440|Spoiler"],["low","\u041E\u043A\u0430\u0447\u0432\u0430\u043D\u0435|Ride height"],["cal","\u0421\u043F\u0438\u0440\u0430\u0447\u043A\u0438|Calipers"],["tint","\u0421\u0442\u044A\u043A\u043B\u0430|Windows"]],Gx={paint:"\u0426\u0435\u043D\u0430\u0442\u0430 \u0435 \u043E\u0440\u0438\u0435\u043D\u0442\u0438\u0440\u043E\u0432\u044A\u0447\u043D\u0430, \u0437\u0430 \u0446\u044F\u043B\u043E\u0441\u0442\u043D\u043E \u043E\u0431\u043B\u0435\u043F\u044F\u043D\u0435 \u0441 \u0444\u043E\u043B\u0438\u043E. \u041F\u0440\u0438 \u0441\u043C\u044F\u043D\u0430 \u043D\u0430 \u043E\u0441\u043D\u043E\u0432\u043D\u0438\u044F \u0446\u0432\u044F\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u0438 \u0434\u0430\u043B\u0438 \u0442\u0440\u044F\u0431\u0432\u0430 \u0434\u0430 \u0441\u0435 \u043E\u0442\u0440\u0430\u0437\u0438 \u0432 \u0442\u0430\u043B\u043E\u043D\u0430.|A guide price for a full colour wrap. If the main colour changes, check whether the registration must be updated.",wheel:"\u0426\u0435\u043D\u0430\u0442\u0430 \u0435 \u0437\u0430 \u043D\u0430\u0439-\u043C\u0430\u043B\u043A\u0438\u044F \u0440\u0430\u0437\u043C\u0435\u0440, \u043A\u0440\u0430\u0439\u043D\u0430\u0442\u0430 \u0437\u0430\u0432\u0438\u0441\u0438 \u043E\u0442 \u0440\u0430\u0437\u043C\u0435\u0440\u0430. \u041F\u0440\u0435\u0434\u0438 \u043F\u043E\u0440\u044A\u0447\u043A\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u0432\u0430\u043C\u0435 \u0431\u043E\u043B\u0442\u043E\u0432\u0435, ET, \u0446\u0435\u043D\u0442\u0440\u0430\u043B\u0435\u043D \u043E\u0442\u0432\u043E\u0440 \u0438 \u0442\u043E\u0432\u0430\u0440 \u0437\u0430 \u0442\u0432\u043E\u044F\u0442\u0430 \u043A\u043E\u043B\u0430. \u0424\u043E\u0440\u043C\u0430\u0442\u0430 \u0432 3D \u0435 \u043F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u0435\u043B\u043D\u0430.|The price is for the smallest size, the final one depends on size. Before ordering we check bolt pattern, offset, bore and load rating for your car. The 3D shape is approximate.",lip:"\u0424\u043E\u0440\u043C\u0430\u0442\u0430 \u0432 3D \u0435 \u043F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u0435\u043B\u043D\u0430. \u201E\u0412\u0438\u0437\u0438\u044F\u201C \u0437\u043D\u0430\u0447\u0438, \u0447\u0435 \u043E\u0449\u0435 \u043D\u044F\u043C\u0430 \u0446\u0435\u043D\u0430: \u043F\u0440\u043E\u0431\u0432\u0430\u0439 \u043A\u0430\u043A \u0441\u0442\u043E\u0438 \u0438 \u043F\u0438\u0442\u0430\u0439 \u0437\u0430 \u043E\u0444\u0435\u0440\u0442\u0430.|The 3D shape is approximate. \u201CLook\u201D means there is no price yet: try it on and ask for a quote.",skirt:"\u041C\u043E\u043D\u0442\u0438\u0440\u0430\u0442 \u0441\u0435 \u043F\u043E\u0434 \u0444\u0430\u0431\u0440\u0438\u0447\u043D\u0438\u0442\u0435 \u043F\u0440\u0430\u0433\u043E\u0432\u0435.|Fitted under the factory skirts.",diff:"\u0421\u0442\u0440\u0430\u043D\u0438\u0447\u043D\u0438\u0442\u0435 \u0441\u043F\u043B\u0438\u0442\u0435\u0440\u0438 \u0432\u044A\u0440\u0432\u044F\u0442 \u0438 \u0437\u0430\u0435\u0434\u043D\u043E \u0441 \u0434\u0438\u0444\u0443\u0437\u044C\u043E\u0440.|Side splitters can be combined with a diffuser.",spoiler:"\u041C\u043E\u043D\u0442\u0430\u0436\u044A\u0442 \u043D\u0430 \u043A\u0430\u0440\u0431\u043E\u043D \u0435 \u043D\u0430\u0439-\u0434\u043E\u0431\u0440\u0435 \u0434\u0430 \u0433\u043E \u043D\u0430\u043F\u0440\u0430\u0432\u0438 \u0441\u0435\u0440\u0432\u0438\u0437. \u0413\u043E\u043B\u044F\u043C\u043E \u043A\u0440\u0438\u043B\u043E \u043C\u043E\u0436\u0435 \u0434\u0430 \u0438\u0441\u043A\u0430 \u043E\u0434\u043E\u0431\u0440\u0435\u043D\u0438\u0435.|Carbon parts are best fitted by a workshop. A large wing may need approval.",low:"\u041F\u0440\u043E\u043C\u044F\u043D\u0430 \u043D\u0430 \u043E\u043A\u0430\u0447\u0432\u0430\u043D\u0435\u0442\u043E \u043C\u043E\u0436\u0435 \u0434\u0430 \u0438\u0441\u043A\u0430 \u043E\u0434\u043E\u0431\u0440\u0435\u043D\u0438\u0435. \u041F\u0438\u0442\u0430\u0439 \u043F\u0443\u043D\u043A\u0442\u0430 \u0437\u0430 \u0413\u0422\u041F \u043F\u0440\u0435\u0434\u0438 \u043C\u043E\u043D\u0442\u0430\u0436.|Suspension changes may need approval. Ask your inspection station before fitting.",cal:"\u041A\u043E\u043C\u043F\u043B\u0435\u043A\u0442 \u0431\u043E\u044F \u0437\u0430 \u0447\u0435\u0442\u0438\u0440\u0438 \u0430\u043F\u0430\u0440\u0430\u0442\u0430, \u0441 \u0432\u0442\u0432\u044A\u0440\u0434\u0438\u0442\u0435\u043B \u0438 \u043F\u043E\u0447\u0438\u0441\u0442\u0432\u0430\u043D\u0435.|Paint kit for four calipers, with hardener and cleaner.",tint:"\u0421\u0430\u043C\u043E \u0437\u0430\u0434\u043D\u0438\u0442\u0435 \u0441\u0442\u044A\u043A\u043B\u0430. \u041F\u0440\u0435\u0434\u043D\u0438\u0442\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0447\u043D\u0438 \u0438 \u0447\u0435\u043B\u043D\u043E\u0442\u043E \u0442\u0440\u044F\u0431\u0432\u0430 \u0434\u0430 \u043F\u0440\u043E\u043F\u0443\u0441\u043A\u0430\u0442 \u043F\u043E\u043D\u0435 70% \u0441\u0432\u0435\u0442\u043B\u0438\u043D\u0430.|Rear windows only. The windscreen and front side windows must let at least 70% of light through."},Vx=[["\u0427\u0435\u0440\u0435\u043D \u0433\u043B\u0430\u043D\u0446|Gloss black"],["\u041A\u0430\u0440\u0431\u043E\u043D|Carbon"],["\u0426\u0432\u044F\u0442 \u043D\u0430 \u043A\u043E\u043B\u0430\u0442\u0430|Body colour"]],ko=["lip","skirt","diff","spoiler"],Nu=()=>({paint:null,wheel:null,fin:null,inch:null,lip:null,skirt:null,diff:null,spoiler:null,ex:[],kf:0,low:0,spring:null,cal:null,tint:!1}),j={car:"golf75",cat:"paint",night:!1,...Nu()},tn,xr=!1,Kt=()=>jl[j.car],Uu=(i,e)=>Kt()[i].find(t=>t[0]==e),bs=i=>i[4]&&i[4].x,Fu=i=>{if(i==null)return null;if(typeof i=="number")return gr[i];let[e,t]=i.split("/");return{c:e,n:"\u0422\u0432\u043E\u0439 \u0446\u0432\u044F\u0442|Your colour",m:t=="m"?.1:.4,r:t=="m"?.62:t=="s"?.42:.3,matte:t=="m"?1:0,satin:t=="s"?1:0}},yr=()=>No.filter(i=>!i.only||i.only==Kt().b),Ou=()=>j.wheel&&No.find(i=>i.id==j.wheel);function nc(){let i=Ou(),e=i&&Oo.find(r=>r[0]==(j.fin||i.f)),t=i&&i.l&&Oo.find(r=>r[0]==i.l),n=[],s=[];for(let r of ko){let o=j[r]&&Uu(r,j[r]);o&&(n.push(o[0]),o[4]&&o[4].c&&s.push(o[0]));for(let a of Kt()[r])bs(a)&&j.ex.includes(a[0])&&(n.push(a[0]),a[4].c&&s.push(a[0]))}return{paint:Fu(j.paint),wheel:i?{s:i.s,inch:j.inch||Kt().inch,c:e[2],m:e[3],ro:e[4],...t?{lc:t[2],lm:t[3],lr:t[4]}:{}}:null,parts:n,cb:s,kf:j.kf,low:j.low,cal:j.cal!=null?Li[j.cal][0]:null,tint:j.tint?1:0}}function sc(){let i=[],e=Kt();j.paint!=null&&i.push({k:"paint",t:Fu(j.paint).n,b:"\u0424\u043E\u043B\u0438\u043E, \u0446\u044F\u043B\u0430 \u043A\u043E\u043B\u0430|Full wrap",p:Cu,from:1});let t=Ou();t&&i.push({k:"wheel",t:t.b+" "+t.t,b:`4 \u0431\u0440. \xB7 ${j.inch||e.inch}\u2033|4 pcs \xB7 ${j.inch||e.inch}\u2033`,p:t.p*4,from:1});let n=(s,r)=>i.push({k:s,id:r[0],t:r[1],b:r[2],p:r[3]});for(let s of ko){let r=j[s]&&Uu(s,j[s]);r&&n(s,r);for(let o of e[s])bs(o)&&j.ex.includes(o[0])&&n("ex",o)}if(j.spring!=null){let s=e.low[j.spring];i.push({k:"spring",t:s[1],b:s[2],p:s[3]})}return j.cal!=null&&i.push({k:"cal",t:"\u0411\u043E\u044F \u0437\u0430 \u0430\u043F\u0430\u0440\u0430\u0442\u0438, |Caliper paint, ".split("|").map((s,r)=>s+Li[j.cal][1].split("|")[r]).join("|"),b:"4 \u0431\u0440.|4 pcs",p:Li[j.cal][2]}),j.tint&&i.push({k:"tint",t:"\u0417\u0430\u0442\u044A\u043C\u043D\u044F\u0432\u0430\u043D\u0435|Window tint",b:"\u0417\u0430\u0434\u043D\u0438 \u0441\u0442\u044A\u043A\u043B\u0430, \u0441 \u043C\u043E\u043D\u0442\u0430\u0436|Rear windows, fitted",p:e.tint}),i}var Pp=i=>i.reduce((e,t)=>e+(t.p||0),0),Hx=["paint","wheel","fin","inch","lip","skirt","diff","spoiler","ex","kf","low","spring","cal","tint"];function ic(){let i=[j.car];for(let e of Hx){let t=j[e];e=="ex"&&(t=t.join("-")),!(t==null||t===""||t===0&&e!="paint"&&e!="cal"&&e!="spring"||t===!1)&&i.push(e+"="+encodeURIComponent(t===!0?1:t))}history.replaceState(null,"","#"+i.join("&"))}function Wx(){let[i,...e]=location.hash.slice(1).split("&");if(!jl[i])return;j.car=i;let t=Object.fromEntries(e.map(s=>{let r=s.indexOf("="),o="";try{o=decodeURIComponent(s.slice(r+1))}catch{}return[s.slice(0,r),o]})),n=(s,r,o)=>/^\d+$/.test(t[s]||"")&&+t[s]>=r&&+t[s]<o?+t[s]:null;j.paint=/^#[0-9a-f]{6}\/[gsm]$/i.test(t.paint||"")?t.paint:n("paint",0,gr.length),j.wheel=yr().some(s=>s.id==t.wheel)?t.wheel:null,j.fin=Oo.some(s=>s[0]==t.fin)?t.fin:null,j.inch=n("inch",17,24);for(let s of ko){let r=Uu(s,t[s]);j[s]=r&&!bs(r)?t[s]:null}j.ex=(t.ex||"").split("-").filter(s=>ko.some(r=>Kt()[r].some(o=>o[0]==s&&bs(o)))),j.kf=n("kf",0,3)||0,j.low=n("low",0,81)||0,j.spring=n("spring",0,Kt().low.length),j.cal=n("cal",0,Li.length),j.tint=t.tint=="1"}var Pu=(i,e=1,t)=>i==null?`<em>${Ve("\u0426\u0435\u043D\u0430 \u043F\u043E \u0437\u0430\u043F\u0438\u0442\u0432\u0430\u043D\u0435|Price on request")}</em>`:(t?`<small>${Ve("\u043E\u0442|from")}</small> `:"")+Ms(i*e),Iu=(i,e,t,n,s,r="")=>`<li class="cd${i?" on":""}"><button type="button" aria-pressed="${i}" data-a="${e}"><b>${Ve(t)}</b><span class="s">${Ve(n)}</span>${r?`<span class="x">${Ve(r)}</span>`:""}<span class="p">${s}</span><span class="mk" aria-hidden="true"></span></button></li>`,Ql=(i,e,t,n)=>`<div class="ch" role="group" aria-label="${Ve(n)}">${i.map(([s,r,o])=>`<button type="button" aria-pressed="${s==e}" data-a="${t}:${s}">${o?`<i style="--c:${o}"></i>`:""}${Ve(r)}</button>`).join("")}</div>`;function zo(){let i=Kt(),e=j.cat,t="";if(e=="paint"){let o=typeof j.paint=="string",[a,l]=o?j.paint.split("/"):["#1f6f8b","g"];t=`<div class="ow${o?" on":""}"><label><input type="color" id="oc" value="${a}"><b>${Ve("\u0422\u0432\u043E\u0439 \u0446\u0432\u044F\u0442|Your own colour")}</b><span>${Ve("\u0418\u0437\u0431\u0435\u0440\u0438 \u0432\u0441\u0435\u043A\u0438 \u0446\u0432\u044F\u0442|Pick any colour")}</span></label>${Ql([["g","\u0413\u043B\u0430\u043D\u0446|Gloss"],["s","\u0421\u0430\u0442\u0435\u043D|Satin"],["m","\u041C\u0430\u0442|Matt"]],o?l:"","of","\u041F\u043E\u043A\u0440\u0438\u0442\u0438\u0435|Finish")}</div><div class="sw">${[-1,...gr.keys()].map(c=>{let h=gr[c],u=c<0?j.paint==null:j.paint===c;return`<button type="button" class="${h?h.matte?"mt":h.satin?"st":"":"fx"}" style="--c:${h?h.c:"#888"}" aria-pressed="${u}" data-a="paint:${c}"><i></i><span>${Ve(h?h.n:"\u0424\u0430\u0431\u0440\u0438\u0447\u0435\u043D|Factory")}</span></button>`}).join("")}</div><p class="pr">${Ve("\u041E\u0431\u043B\u0435\u043F\u044F\u043D\u0435 \u0441 \u0444\u043E\u043B\u0438\u043E \u043E\u0442|Wrap from")} <b>${Ms(Cu)}</b></p>`}if(e=="wheel"){let o=Ou(),a=i.inch;t=`<p class="hd">${Ve("\u0420\u0430\u0437\u043C\u0435\u0440|Size")}</p>${Ql([a-1,a,a+1,a+2].map(l=>[l,l+"\u2033"]),j.inch||a,"inch","\u0420\u0430\u0437\u043C\u0435\u0440|Size")}${o?`<p class="hd">${Ve("\u0426\u0432\u044F\u0442 \u043D\u0430 \u0434\u0436\u0430\u043D\u0442\u0430\u0442\u0430|Wheel colour")}</p>${Ql(Oo.map(l=>[l[0],l[1],l[2]]),j.fin||o.f,"fin","\u0426\u0432\u044F\u0442|Colour")}`:""}<p class="hd">${yr().length} ${Ve("\u043C\u043E\u0434\u0435\u043B\u0430|designs")}</p><ul class="wg">${yr().map(l=>{let c=No.indexOf(l),h=j.wheel==l.id;return`<li class="cd${h?" on":""}"><button type="button" aria-pressed="${h}" data-a="wheel:${l.id}"><i style="background-position:${c%9*12.5}% ${(c/9|0)*(100/6)}%"></i><b>${l.t}</b><span class="s">${l.b}</span><span class="p">${Pu(l.p,1,1)}</span></button></li>`}).join("")}</ul>`}ko.includes(e)&&(t=`<p class="hd">${Ve("\u0418\u0437\u0440\u0430\u0431\u043E\u0442\u043A\u0430 \u043D\u0430 \u0447\u0430\u0441\u0442\u0438\u0442\u0435|Finish of the parts")}</p>${Ql(Vx.map((o,a)=>[a,o[0]]),j.kf,"kf","\u0418\u0437\u0440\u0430\u0431\u043E\u0442\u043A\u0430|Finish")}<ul>${i[e].map(o=>Iu(bs(o)?j.ex.includes(o[0]):j[e]==o[0],(bs(o)?"ex:":e+":")+o[0],o[1],o[2],Pu(o[3]))).join("")}</ul>`),e=="low"&&(t=`<label class="rg"><span>${Ve("\u041F\u0440\u043E\u0431\u0432\u0430\u0439 \u0432\u0438\u0441\u043E\u0447\u0438\u043D\u0430\u0442\u0430|Try the height")}</span><output>${j.low?"\u2212"+j.low:0} ${Ve("\u043C\u043C|mm")}</output><input type="range" min="0" max="80" step="5" value="${j.low}"></label><ul>${i.low.map((o,a)=>Iu(j.spring==a,"spring:"+a,o[1],o[2],Pu(o[3]))).join("")}</ul>`),e=="cal"&&(t=`<div class="sw">${[-1,...Li.keys()].map(o=>{let a=Li[o];return`<button type="button" class="${a?"":"fx"}" style="--c:${a?a[0]:"#888"}" aria-pressed="${o<0?j.cal==null:j.cal==o}" data-a="cal:${o}"><i></i><span>${Ve(a?a[1]:"\u0424\u0430\u0431\u0440\u0438\u0447\u043D\u0438|Factory")}</span></button>`}).join("")}</div>${j.cal!=null?`<p class="pr">${Ve("\u041A\u043E\u043C\u043F\u043B\u0435\u043A\u0442|Kit")} <b>${Ms(Li[j.cal][2])}</b></p>`:""}`),e=="tint"&&(t=`<ul>${Iu(j.tint,"tint:1","\u0417\u0430\u0442\u044A\u043C\u043D\u0435\u043D\u0438 \u0437\u0430\u0434\u043D\u0438 \u0441\u0442\u044A\u043A\u043B\u0430|Tinted rear windows","\u0421 \u043C\u043E\u043D\u0442\u0430\u0436|Fitted",Ms(i.tint))}</ul>`);let n=Ye("#pn"),s=n.dataset.k==e?n.scrollTop:0;n.innerHTML=t+`<p class="nt">${Ve(Gx[e])}</p>`,n.dataset.k=e,n.scrollTop=s;let r=o=>o=="paint"?j.paint!=null:o=="wheel"?j.wheel!=null:o=="low"?j.low>0:o=="cal"?j.cal!=null:o=="tint"?j.tint:j[o]!=null||i[o].some(a=>j.ex.includes(a[0]));Ye("#tb").innerHTML=_r.map(([o,a])=>`<button type="button" role="tab" id="t-${o}" aria-controls="pn" aria-selected="${o==e}" tabindex="${o==e?0:-1}" data-c="${o}" class="${r(o)?"has":""}">${Ve(a)}</button>`).join(""),Lu()}function Lu(){let i=sc(),e=Pp(i);Ye("#sum").innerHTML=i.length?`<b>${Ms(e)}</b><span>${i.length} ${i.length==1?Ve("\u0447\u0430\u0441\u0442|part"):Ve("\u0447\u0430\u0441\u0442\u0438|parts")}</span>`:`<b>0\xA0\u20AC</b><span>${Ve("\u043E\u0449\u0435 \u043D\u0438\u0449\u043E|nothing yet")}</span>`,Ye("#old").disabled=!i.length&&!j.low,Ye("#go").disabled=!i.length;let t=Fu(j.paint),n=t?t.ui||t.c:Kt().ui;document.documentElement.style.setProperty("--ac",n);let s=[1,3,5].map(r=>parseInt(n.slice(r,r+2),16)/255);document.documentElement.style.setProperty("--on",s[0]*.3+s[1]*.59+s[2]*.11>.5?"#111":"#fff")}function Bu(i){ic(),zo(),tn&&xr&&tn.set(nc()),i&&tn&&tn.view(i)}function Xx(i){let e=i.indexOf(":"),t=i.slice(0,e),n=i.slice(e+1),s=+n;t=="paint"||t=="cal"?j[t]=s<0?null:s:t=="of"?j.paint=(typeof j.paint=="string"?j.paint.split("/")[0]:Ye("#oc").value)+"/"+n:t=="fin"?j.fin=n:t=="kf"?j.kf=s:t=="inch"?(j.inch=s,j.wheel||(j.wheel=yr()[0].id)):t=="ex"?j.ex=j.ex.includes(n)?j.ex.filter(r=>r!=n):[...j.ex,n]:t=="tint"?j.tint=!j.tint:t=="spring"?j.spring==s?(j.spring=null,j.low=0):(j.spring=s,j.low=Kt().low[s][0]):(t=="wheel"&&(j.fin=null),j[t]=j[t]==n?null:n),Bu()}function Ip(i,e){j.cat=i,zo();let t=Ye("#t-"+i);t.scrollIntoView({block:"nearest",inline:"center",behavior:"smooth"}),e&&t.focus({preventScroll:!0}),Ye("#pn").scrollTop=0,tn&&tn.view(i)}var qx={\u0431\u043C\u0432:"bmw",\u043C\u0435\u0440\u0446\u0435\u0434\u0435\u0441:"mercedes",\u0430\u0443\u0434\u0438:"audi",\u0445\u043E\u043D\u0434\u0430:"honda",\u0448\u043A\u043E\u0434\u0430:"\u0161koda",\u0444\u043E\u043B\u043A\u0441\u0432\u0430\u0433\u0435\u043D:"vw",\u0433\u043E\u043B\u0444:"golf",\u043F\u0430\u0441\u0430\u0442:"passat",\u043E\u043A\u0442\u0430\u0432\u0438\u044F:"octavia",\u0441\u0443\u043F\u0435\u0440\u0431:"superb",\u0444\u0430\u0431\u0438\u044F:"fabia",\u0441\u0438\u0432\u0438\u043A:"civic",\u0441\u0435\u0440\u0438\u044F:"\u0441\u0435\u0440\u0438\u044F",\u0434\u0436\u0430\u0437:"jazz",\u0430\u043A\u043E\u0440\u0434:"accord",volkswagen:"vw",skoda:"\u0161koda",series:"\u0441\u0435\u0440\u0438\u044F",\u0442\u0443\u0430\u0440\u0435\u0433:"touareg"},ec="";function Du(){let i=Ye("#q").value.toLowerCase().trim().split(/\s+/).filter(Boolean).map(r=>qx[r]||r),e=Bo.filter(r=>(!ec||r.b==ec)&&i.every(o=>{let a=(r.b+" "+r.n+" "+r.c).toLowerCase();if(/^(19|20)\d\d$/.test(o)){let[l,c]=r.y.split("\u2013");return+o>=+l&&+o<=+(c||2026)}return a.includes(o)})).sort((r,o)=>(o.k?1:0)-(r.k?1:0));Ye("#br").innerHTML=["",...new Set(Bo.map(r=>r.b))].map(r=>`<button type="button" aria-pressed="${r==ec}" data-b="${r}">${r||Ve("\u0412\u0441\u0438\u0447\u043A\u0438|All")} <i>${r?Bo.filter(o=>o.b==r).length:Bo.length}</i></button>`).join("");let t=r=>{let o=Ss?r.n.replace("\u0421\u0435\u0440\u0438\u044F","Series").replace("\u0444\u0435\u0439\u0441\u043B\u0438\u0444\u0442","facelift"):r.n;return`<li><button type="button" ${r.k?`data-k="${r.k}" class="r3"`:'data-soon="1" class="so"'}><b>${r.b} ${o}</b><span>${r.c}</span><span>${r.y}</span><em>${r.k?Ve("\u0418\u0437\u0431\u0435\u0440\u0438|Choose"):Ve("\u0421\u043A\u043E\u0440\u043E|Soon")}</em></button></li>`},n=e.filter(r=>r.k),s=e.filter(r=>!r.k);Ye("#cl").innerHTML=e.length?(n.length?`<li class="gh">${Ve("\u0413\u043E\u0442\u043E\u0432\u0438 \u0432 3D|Ready in 3D")}</li>`+n.map(t).join(""):"")+(s.length?`<li class="gh">${Ve("\u041E\u0449\u0435 \u0431\u0435\u0437 3D \u043C\u043E\u0434\u0435\u043B|No 3D model yet")}</li>`+s.map(t).join(""):""):`<li class="no">${Ve("\u041D\u044F\u043C\u0430 \u0442\u0430\u043A\u0430\u0432\u0430 \u043A\u043E\u043B\u0430 \u0432 \u0441\u043F\u0438\u0441\u044A\u043A\u0430. \u041E\u043F\u0438\u0442\u0430\u0439 \u0441 \u043A\u043E\u0434, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 F30 \u0438\u043B\u0438 W205.|No such car on the list. Try a chassis code such as F30 or W205.")}</li>`}async function Lp(i,e){if(i!=j.car||e){if(!e){let t=j.wheel,n=j.paint,s=j.fin;Object.assign(j,Nu(),{paint:n,cal:j.cal,tint:j.tint}),j.car=i,yr().some(r=>r.id==t)&&(j.wheel=t,j.fin=s)}j.car=i,Ye("#cn").innerHTML=`<b>${Kt().n}</b> <span>${Kt().g}</span>`,document.body.classList.add("ld"),xr=!1,zo(),ic();try{if(await tn.car(i),j.car!=i)return;xr=!0,tn.set(nc()),tn.view(e?"all":j.cat,e?0:900)}catch{Ye("#er").hidden=!1,Ye("#er").textContent=Ve("\u041A\u043E\u043B\u0430\u0442\u0430 \u043D\u0435 \u0441\u0435 \u0437\u0430\u0440\u0435\u0434\u0438. \u041F\u0440\u043E\u0432\u0435\u0440\u0438 \u0432\u0440\u044A\u0437\u043A\u0430\u0442\u0430 \u0438 \u043E\u043F\u0438\u0442\u0430\u0439 \u043F\u0430\u043A.|The car did not load. Check your connection and try again.")}document.body.classList.remove("ld")}}function Cp(){let i=sc();Ye("#bl").innerHTML=i.map(e=>`<li><div><b>${Ve(e.t)}</b><span>${Ve(e.b)}</span></div><p>${e.p==null?Ve("\u043F\u043E \u0437\u0430\u043F\u0438\u0442\u0432\u0430\u043D\u0435|on request"):(e.from?Ve("\u043E\u0442 |from "):"")+Ms(e.p)}</p><button type="button" data-x="${e.k}" data-i="${e.id||""}" aria-label="${Ve("\u041C\u0430\u0445\u043D\u0438|Remove")} ${Ve(e.t)}"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></li>`).join(""),Ye("#bt").textContent=Ms(Pp(i)),Ye("#bs").textContent=i.some(e=>e.p==null)?Ve("\u0427\u0430\u0441\u0442\u0438\u0442\u0435 \u201E\u043F\u043E \u0437\u0430\u043F\u0438\u0442\u0432\u0430\u043D\u0435\u201C \u043D\u0435 \u0441\u0430 \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u0438 \u0432 \u0441\u0443\u043C\u0430\u0442\u0430.|Parts priced on request are not in the total."):"",Ye("#bh").textContent=`${Kt().n} ${Kt().g}`}function Yx(){let t=tn.shot(1600,1e3,j.night?"#16171b":"#cfcfca"),n=t.getContext("2d"),s=sc();return n.fillStyle=j.night?"#f1f1ee":"#15181a",n.font="800 46px Tektur",n.fillText("\u0421\u0422\u041E\u0419\u041A\u0410",56,86),n.font="700 34px Tektur",n.fillText(Kt().n+" "+Kt().g,56,916),n.font='500 24px "Golos Text"',n.fillText(s.map(r=>Ve(r.t)).join("  \xB7  ").slice(0,110),56,954),t}var rc=(i,e)=>{let t=Ye("#ts");(e&&e.open?e:document.body).append(t),t.textContent=i,t.classList.add("on"),clearTimeout(t._),t._=setTimeout(()=>t.classList.remove("on"),2600)};function Dp(){document.documentElement.lang=Ss?"en":"bg",tc("[data-t]").forEach(i=>i.textContent=Ve(i.dataset.t)),tc("[data-l]").forEach(i=>i.setAttribute("aria-label",Ve(i.dataset.l))),Ye("#q").placeholder=Ve("\u041D\u0430\u043F\u0438\u0448\u0438 \u043A\u043E\u043B\u0430\u0442\u0430 \u0441\u0438: F30, Golf 7, W205 2016\u2026|Type your car: F30, Golf 7, W205 2016\u2026"),Ye("#lg").textContent=Ss?"\u0411\u0413":"EN",zo()}Wx();Dp();document.addEventListener("click",i=>{let e=i.target.closest("button");if(!e)return;let t=e.dataset;if(t.a)return Xx(t.a);if(t.c)return Ip(t.c);if(t.o){t.o=="bd"&&Cp(),t.o=="cd"&&Du(),Ye("#"+t.o).showModal(),t.o=="cd"&&matchMedia("(pointer:fine)").matches&&Ye("#q").focus();return}if(t.z!==void 0)return e.closest("dialog").close();if(t.b!==void 0)return ec=t.b,Du();if(t.k)return Ye("#cd").close(),Lp(t.k);if(t.soon)return rc(Ve("\u0422\u0430\u0437\u0438 \u043A\u043E\u043B\u0430 \u043E\u0449\u0435 \u043D\u044F\u043C\u0430 3D \u043C\u043E\u0434\u0435\u043B. \u0418\u0437\u0431\u0435\u0440\u0438 \u043E\u0442 \u201E\u0413\u043E\u0442\u043E\u0432\u0438 \u0432 3D\u201C.|This car has no 3D model yet. Pick one from \u201CReady in 3D\u201D."),Ye("#cd"));if(t.x){let n=t.x;n=="ex"?j.ex=j.ex.filter(s=>s!=t.i):n=="tint"?j.tint=!1:n=="spring"?(j.spring=null,j.low=0):j[n]=null,Bu(),Cp(),sc().length||Ye("#bd").close()}});document.addEventListener("keydown",i=>{let e=i.target.closest&&i.target.closest("[role=tab]");if(e&&/^Arrow|Home|End/.test(i.key)){let t=_r.findIndex(s=>s[0]==e.dataset.c),n=/Right|Down/.test(i.key)?t+1:/Left|Up/.test(i.key)?t-1:i.key=="Home"?0:_r.length-1;Ip(_r[(n+_r.length)%_r.length][0],1),i.preventDefault()}});tc("dialog").forEach(i=>i.addEventListener("click",e=>{e.target==i&&i.close()}));Ye("#q").addEventListener("input",Du);Ye("#pn").addEventListener("change",i=>{i.target.id=="oc"&&zo()});Ye("#pn").addEventListener("input",i=>{if(i.target.id=="oc"){j.paint=i.target.value+"/"+(typeof j.paint=="string"?j.paint.split("/")[1]:"g"),ic(),Lu(),i.target.closest(".ow").classList.add("on"),xr&&tn.set(nc());return}i.target.type=="range"&&(j.low=+i.target.value,j.spring=null,i.target.previousElementSibling.textContent=(j.low?"\u2212"+j.low:0)+" "+Ve("\u043C\u043C|mm"),ic(),Lu(),tc("#pn .on").forEach(e=>{e.classList.remove("on"),e.firstElementChild.setAttribute("aria-pressed",!1)}),xr&&tn.set(nc()))});var oc=i=>{xr&&(tn.stock(i),Ye("#old").classList.toggle("on",i))},vr=Ye("#old");vr.addEventListener("pointerdown",i=>{vr.setPointerCapture(i.pointerId),oc(!0)});for(let i of["pointerup","pointercancel","blur"])vr.addEventListener(i,()=>oc(!1));vr.addEventListener("keydown",i=>{(i.key==" "||i.key=="Enter")&&(i.preventDefault(),i.repeat||oc(!0))});vr.addEventListener("keyup",()=>oc(!1));vr.addEventListener("contextmenu",i=>i.preventDefault());Ye("#nt").onclick=()=>{j.night=!j.night,document.documentElement.dataset.m=j.night?"night":"day",Ye("#nt").setAttribute("aria-pressed",j.night),tn.night(j.night)};Ye("#lg").onclick=()=>{Ss=!Ss,Dp()};Ye("#al").onclick=()=>tn.view("all");Ye("#rn").onclick=()=>{let i=n=>n[Math.floor(Math.random()*n.length)],e=Kt(),t=n=>i(e[n].filter(s=>!bs(s)))[0];Object.assign(j,Nu(),{paint:i([...gr.keys()]),wheel:i(yr()).id,lip:t("lip"),skirt:t("skirt"),diff:t("diff"),spoiler:Math.random()<.7?t("spoiler"):null,kf:i([0,0,1,1,2]),spring:0,low:e.low[0][0],cal:i([...Li.keys()]),tint:Math.random()<.5}),Bu("all")};Ye("#sv").onclick=()=>Yx().toBlob(i=>{let e=document.createElement("a");e.href=URL.createObjectURL(i),e.download=`stoyka-${j.car}.jpg`,e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),4e3)},"image/jpeg",.92);Ye("#ln").onclick=async()=>{let i=location.href;if(navigator.share&&matchMedia("(pointer:coarse)").matches){try{await navigator.share({title:"\u0421\u0422\u041E\u0419\u041A\u0410 \xB7 "+Kt().n,url:i})}catch{}return}try{await navigator.clipboard.writeText(i),rc(Ve("\u041B\u0438\u043D\u043A\u044A\u0442 \u0435 \u043A\u043E\u043F\u0438\u0440\u0430\u043D|Link copied"))}catch{prompt("",i)}};Ye("#of").onsubmit=i=>{i.preventDefault(),rc(Ve("\u041F\u0440\u043E\u0442\u043E\u0442\u0438\u043F: \u043F\u043E\u0440\u044A\u0447\u043A\u0438\u0442\u0435 \u043E\u0449\u0435 \u043D\u0435 \u0441\u0430 \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u0438, \u043D\u0438\u0449\u043E \u043D\u0435 \u0435 \u0438\u0437\u043F\u0440\u0430\u0442\u0435\u043D\u043E|Prototype: ordering is not on yet, nothing was sent"),Ye("#bd"))};Ye("#sb").onclick=()=>rc(Ve("\u041F\u0440\u043E\u0442\u043E\u0442\u0438\u043F: \u043F\u043B\u0430\u0449\u0430\u043D\u0435\u0442\u043E \u043E\u0449\u0435 \u043D\u0435 \u0435 \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u043E|Prototype: payment is not switched on yet"),Ye("#sd"));try{tn=window.G=Ep(Ye("#cv"),{draw(i){let e=Ye("#mm"),t=j.cat=="low"&&i.st.low>.001&&!i.st.stock;if(e.hidden=!t,t){let[n,s]=i.project(i.ax(),.755-i.st.low,.95);e.classList.toggle("l",n>Ye("#sg").clientWidth-150),e.style.transform=`translate(${n}px,${s}px)`,e.lastElementChild.textContent="\u2212"+Math.round(i.st.low*1e3)+" "+Ve("\u043C\u043C|mm")}},touch(){document.body.classList.add("tc")}})}catch{document.body.classList.add("in"),document.body.classList.remove("ld"),Ye("#cn").innerHTML=`<b>${Kt().n}</b>`,Ye("#er").hidden=!1,Ye("#er").textContent=Ve("\u0422\u043E\u0437\u0438 \u0431\u0440\u0430\u0443\u0437\u044A\u0440 \u043D\u0435 \u043F\u043E\u043A\u0430\u0437\u0432\u0430 3D. \u041E\u0442\u0432\u043E\u0440\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430\u0442\u0430 \u0432 Chrome \u0438\u043B\u0438 Safari.|This browser cannot show 3D. Open the page in Chrome or Safari.")}var Jx=performance.now();tn&&Lp(j.car,1).then(()=>{setTimeout(()=>{document.body.classList.add("in")},Math.max(0,1500-(performance.now()-Jx)))});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
