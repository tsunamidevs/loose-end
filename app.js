var Ud=0,Zh=1,Nd=2;var ar=1,Od=2,ho=3,Qs=0,Bn=1,nn=2,cr=0,uo=1,fo=2,jh=3,$h=4,Gd=5;var lr=100,kd=101,zd=102,Vd=103,Jd=104,Yd=200,Xd=201,Kd=202,Wd=203,tu=204,eu=205,qd=206,Zd=207,jd=208,$d=209,tp=210,ep=211,np=212,ip=213,sp=214,qc=0,Zc=1,jc=2,Xr=3,$c=4,tl=5,el=6,nl=7,Pl=0,rp=1,op=2,$i=0,nu=1,iu=2,su=3,xa=4,ru=5,ou=6,au=7;var cu=300,ms=301,Ls=302,Ba=303,va=304,il=1e3,Ji=1001,sl=1002,Xe=1003,Fl=1004;var lu=1005;var Un=1006,ap=1007;var Ar=1008;var Kn=1009,Au=1010,hu=1011,po=1012,Ql=1013,Pi=1014,On=1015,Fi=1016,Ll=1017,Hl=1018,hr=1020,uu=35902,fu=35899,du=1021,pu=1022,Qi=1023,Xi=1026,ts=1027,Ul=1028,Nl=1029,Hs=1030,Ol=1031;var Gl=1033,Ca=33776,ya=33777,Sa=33778,_a=33779,kl=35840,zl=35841,Vl=35842,Jl=35843,Yl=36196,Xl=37492,Kl=37496,Wl=37488,ql=37489,Da=37490,Zl=37491,jl=37808,$l=37809,tA=37810,eA=37811,nA=37812,iA=37813,sA=37814,rA=37815,oA=37816,aA=37817,cA=37818,lA=37819,AA=37820,hA=37821,uA=36492,fA=36494,dA=36495,pA=36283,gA=36284,Ia=36285,mA=36286;var Wo=2300,rl=2301,Kc=2302,Gh=2303,kh=2400,zh=2401,Vh=2402;var cp=3200;var ba=0,lp=1,ws="",fn="srgb",qo="srgb-linear",Zo="linear",Re="srgb";var Wc=7680;var Ap=519,hp=512,up=513,fp=514,gu=515,dp=516,pp=517,mu=518,wu=519,Eu=35044,wA=35048;var Mu="300 es",hi=2e3,Kr=2001;function Um(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Nm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Nm.Float16Array=Float16Array);function Om(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function jo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gp(){let i=jo("canvas");return i.style.display="block",i}var $f={},Wr=null;function $o(...i){let t="THREE."+i.shift();Wr?Wr("log",t,...i):console.log(t,...i)}function mp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Kt(...i){i=mp(i);let t="THREE."+i.shift();if(Wr)Wr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Xt(...i){i=mp(i);let t="THREE."+i.shift();if(Wr)Wr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Yi(...i){let t=i.join(" ");t in $f||($f[t]=!0,Kt(...i))}function wp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ep={[qc]:qc,[jc]:el,[$c]:$c,[Xr]:tl,[Zc]:Zc,[el]:jc,[nl]:nl,[tl]:Xr},Ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],td=1234567,Jo=Math.PI/180,qr=180/Math.PI;function Us(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]+"-"+Dn[t&255]+Dn[t>>8&255]+"-"+Dn[t>>16&15|64]+Dn[t>>24&255]+"-"+Dn[e&63|128]+Dn[e>>8&255]+"-"+Dn[e>>16&255]+Dn[e>>24&255]+Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function xu(i,t){return(i%t+t)%t}function Gm(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function km(i,t,e){return i!==t?(e-i)/(t-i):0}function Yo(i,t,e){return(1-e)*i+e*t}function zm(i,t,e,n){return Yo(i,t,1-Math.exp(-e*n))}function Vm(i,t=1){return t-Math.abs(xu(i,t*2)-t)}function Jm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ym(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Xm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Km(i,t){return i+Math.random()*(t-i)}function Wm(i){return i*(.5-Math.random())}function qm(i){i!==void 0&&(td=i);let t=td+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Zm(i){return i*Jo}function jm(i){return i*qr}function $m(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function t0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ta(i){return Math.pow(2,Math.floor(Math.log2(i)))}function e0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),A=o((t+n)/2),h=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*A,c*h,c*u,a*l);break;case"YZY":i.set(c*u,a*A,c*h,a*l);break;case"ZXZ":i.set(c*h,c*u,a*A,a*l);break;case"XZX":i.set(a*A,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*A,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*A,a*l);break;default:Kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function EA(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=EA(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function vu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=EA(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ra={DEG2RAD:Jo,RAD2DEG:qr,generateUUID:Us,clamp:fe,euclideanModulo:xu,mapLinear:Gm,inverseLerp:km,lerp:Yo,damp:zm,pingpong:Vm,smoothstep:Jm,smootherstep:Ym,randInt:Xm,randFloat:Km,randFloatSpread:Wm,seededRandom:qm,degToRad:Zm,radToDeg:jm,isPowerOfTwo:$m,ceilPowerOfTwo:t0,floorPowerOfTwo:Ta,setQuaternionFromProperEuler:e0,normalize:vu,denormalize:Bu},Iu=class Iu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Iu.prototype.isVector2=!0;var xt=Iu,an=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],A=n[s+2],h=n[s+3],u=r[o+0],f=r[o+1],g=r[o+2],w=r[o+3];if(h!==w||c!==u||l!==f||A!==g){let p=c*u+l*f+A*g+h*w;p<0&&(u=-u,f=-f,g=-g,w=-w,p=-p);let d=1-a;if(p<.9995){let E=Math.acos(p),M=Math.sin(E);d=Math.sin(d*E)/M,a=Math.sin(a*E)/M,c=c*d+u*a,l=l*d+f*a,A=A*d+g*a,h=h*d+w*a}else{c=c*d+u*a,l=l*d+f*a,A=A*d+g*a,h=h*d+w*a;let E=1/Math.sqrt(c*c+l*l+A*A+h*h);c*=E,l*=E,A*=E,h*=E}}t[e]=c,t[e+1]=l,t[e+2]=A,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],A=n[s+3],h=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+A*h+c*f-l*u,t[e+1]=c*g+A*u+l*h-a*f,t[e+2]=l*g+A*f+a*u-c*h,t[e+3]=A*g-a*h-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),A=a(s/2),h=a(r/2),u=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*A*h+l*f*g,this._y=l*f*h-u*A*g,this._z=l*A*g+u*f*h,this._w=l*A*h-u*f*g;break;case"YXZ":this._x=u*A*h+l*f*g,this._y=l*f*h-u*A*g,this._z=l*A*g-u*f*h,this._w=l*A*h+u*f*g;break;case"ZXY":this._x=u*A*h-l*f*g,this._y=l*f*h+u*A*g,this._z=l*A*g+u*f*h,this._w=l*A*h-u*f*g;break;case"ZYX":this._x=u*A*h-l*f*g,this._y=l*f*h+u*A*g,this._z=l*A*g-u*f*h,this._w=l*A*h+u*f*g;break;case"YZX":this._x=u*A*h+l*f*g,this._y=l*f*h+u*A*g,this._z=l*A*g-u*f*h,this._w=l*A*h-u*f*g;break;case"XZY":this._x=u*A*h-l*f*g,this._y=l*f*h-u*A*g,this._z=l*A*g+u*f*h,this._w=l*A*h+u*f*g;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],A=e[6],h=e[10],u=n+a+h;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(A-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(A-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+A)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+A)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,A=e._w;return this._x=n*A+o*a+s*l-r*c,this._y=s*A+o*c+r*a-n*l,this._z=r*A+o*l+n*c-s*a,this._w=o*A-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),A=Math.sin(l);c=Math.sin(c*l)/A,e=Math.sin(e*l)/A,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},bu=class bu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ed.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ed.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),A=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*A,this.y=n+c*A+a*l-r*h,this.z=s+c*h+r*A-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ph.copy(this).projectOnVector(t),this.sub(ph)}reflect(t){return this.sub(ph.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};bu.prototype.isVector3=!0;var F=bu,ph=new F,ed=new an,Tu=class Tu{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let A=this.elements;return A[0]=t,A[1]=s,A[2]=a,A[3]=e,A[4]=r,A[5]=c,A[6]=n,A[7]=o,A[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],A=n[4],h=n[7],u=n[2],f=n[5],g=n[8],w=s[0],p=s[3],d=s[6],E=s[1],M=s[4],x=s[7],S=s[2],B=s[5],m=s[8];return r[0]=o*w+a*E+c*S,r[3]=o*p+a*M+c*B,r[6]=o*d+a*x+c*m,r[1]=l*w+A*E+h*S,r[4]=l*p+A*M+h*B,r[7]=l*d+A*x+h*m,r[2]=u*w+f*E+g*S,r[5]=u*p+f*M+g*B,r[8]=u*d+f*x+g*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],A=t[8];return e*o*A-e*a*l-n*r*A+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],A=t[8],h=A*o-a*l,u=a*c-A*r,f=l*r-o*c,g=e*h+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/g;return t[0]=h*w,t[1]=(s*l-A*n)*w,t[2]=(a*n-s*o)*w,t[3]=u*w,t[4]=(A*e-s*c)*w,t[5]=(s*r-a*e)*w,t[6]=f*w,t[7]=(n*c-l*e)*w,t[8]=(o*e-n*r)*w,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Yi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gh.makeScale(t,e)),this}rotate(t){return Yi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gh.makeRotation(-t)),this}translate(t,e){return Yi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Tu.prototype.isMatrix3=!0;var te=Tu,gh=new te,nd=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),id=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function n0(){let i={enabled:!0,workingColorSpace:qo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Re&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Re&&(s.r=Yr(s.r),s.g=Yr(s.g),s.b=Yr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ws?Zo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qo]:{primaries:t,whitePoint:n,transfer:Zo,toXYZ:nd,fromXYZ:id,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:t,whitePoint:n,transfer:Re,toXYZ:nd,fromXYZ:id,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),i}var xe=n0();function ds(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Yr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Dr,ol=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Dr===void 0&&(Dr=jo("canvas")),Dr.width=t.width,Dr.height=t.height;let s=Dr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Dr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=jo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ds(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ds(e[n]/255)*255):e[n]=ds(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},i0=0,Zr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=Us(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(mh(s[o].image)):r.push(mh(s[o]))}else r=mh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function mh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ol.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var s0=0,wh=new F,Nn=class i extends Ki{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ji,s=Ji,r=Un,o=Ar,a=Qi,c=Kn,l=i.DEFAULT_ANISOTROPY,A=ws){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=Us(),this.name="",this.source=new Zr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=A,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wh).x}get height(){return this.source.getSize(wh).y}get depth(){return this.source.getSize(wh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case il:t.x=t.x-Math.floor(t.x);break;case Ji:t.x=t.x<0?0:1;break;case sl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case il:t.y=t.y-Math.floor(t.y);break;case Ji:t.y=t.y<0?0:1;break;case sl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=cu;Nn.DEFAULT_ANISOTROPY=1;var Ru=class Ru{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=fe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],A=c[4],h=c[8],u=c[1],f=c[5],g=c[9],w=c[2],p=c[6],d=c[10];if(Math.abs(A-u)<.01&&Math.abs(h-w)<.01&&Math.abs(g-p)<.01){if(Math.abs(A+u)<.1&&Math.abs(h+w)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,x=(f+1)/2,S=(d+1)/2,B=(A+u)/4,m=(h+w)/4,v=(g+p)/4;return M>x&&M>S?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=B/n,r=m/n):x>S?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=B/s,r=v/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=m/r,s=v/r),this.set(n,s,r,e),this}let E=Math.sqrt((p-g)*(p-g)+(h-w)*(h-w)+(u-A)*(u-A));return Math.abs(E)<.001&&(E=1),this.x=(p-g)/E,this.y=(h-w)/E,this.z=(u-A)/E,this.w=Math.acos((l+f+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ru.prototype.isVector4=!0;var Qe=Ru,al=class extends Ki{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Qe(0,0,t,e),this.scissorTest=!1,this.viewport=new Qe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Nn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ni=class extends al{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ta=class extends Nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var cl=class extends Nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Rl=class Rl{constructor(t,e,n,s,r,o,a,c,l,A,h,u,f,g,w,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,A,h,u,f,g,w,p)}set(t,e,n,s,r,o,a,c,l,A,h,u,f,g,w,p){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=A,d[10]=h,d[14]=u,d[3]=f,d[7]=g,d[11]=w,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Rl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ir.setFromMatrixColumn(t,0).length(),r=1/Ir.setFromMatrixColumn(t,1).length(),o=1/Ir.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),A=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=o*A,f=o*h,g=a*A,w=a*h;e[0]=c*A,e[4]=-c*h,e[8]=l,e[1]=f+g*l,e[5]=u-w*l,e[9]=-a*c,e[2]=w-u*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*A,f=c*h,g=l*A,w=l*h;e[0]=u+w*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*h,e[5]=o*A,e[9]=-a,e[2]=f*a-g,e[6]=w+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*A,f=c*h,g=l*A,w=l*h;e[0]=u-w*a,e[4]=-o*h,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*A,e[9]=w-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*A,f=o*h,g=a*A,w=a*h;e[0]=c*A,e[4]=g*l-f,e[8]=u*l+w,e[1]=c*h,e[5]=w*l+u,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,f=o*l,g=a*c,w=a*l;e[0]=c*A,e[4]=w-u*h,e[8]=g*h+f,e[1]=h,e[5]=o*A,e[9]=-a*A,e[2]=-l*A,e[6]=f*h+g,e[10]=u-w*h}else if(t.order==="XZY"){let u=o*c,f=o*l,g=a*c,w=a*l;e[0]=c*A,e[4]=-h,e[8]=l*A,e[1]=u*h+w,e[5]=o*A,e[9]=f*h-g,e[2]=g*h-f,e[6]=a*A,e[10]=w*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(r0,t,o0)}lookAt(t,e,n){let s=this.elements;return ti.subVectors(t,e),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),_s.crossVectors(n,ti),_s.lengthSq()===0&&(Math.abs(n.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),_s.crossVectors(n,ti)),_s.normalize(),mc.crossVectors(ti,_s),s[0]=_s.x,s[4]=mc.x,s[8]=ti.x,s[1]=_s.y,s[5]=mc.y,s[9]=ti.y,s[2]=_s.z,s[6]=mc.z,s[10]=ti.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],A=n[1],h=n[5],u=n[9],f=n[13],g=n[2],w=n[6],p=n[10],d=n[14],E=n[3],M=n[7],x=n[11],S=n[15],B=s[0],m=s[4],v=s[8],I=s[12],_=s[1],b=s[5],R=s[9],T=s[13],L=s[2],G=s[6],W=s[10],Q=s[14],N=s[3],O=s[7],q=s[11],nt=s[15];return r[0]=o*B+a*_+c*L+l*N,r[4]=o*m+a*b+c*G+l*O,r[8]=o*v+a*R+c*W+l*q,r[12]=o*I+a*T+c*Q+l*nt,r[1]=A*B+h*_+u*L+f*N,r[5]=A*m+h*b+u*G+f*O,r[9]=A*v+h*R+u*W+f*q,r[13]=A*I+h*T+u*Q+f*nt,r[2]=g*B+w*_+p*L+d*N,r[6]=g*m+w*b+p*G+d*O,r[10]=g*v+w*R+p*W+d*q,r[14]=g*I+w*T+p*Q+d*nt,r[3]=E*B+M*_+x*L+S*N,r[7]=E*m+M*b+x*G+S*O,r[11]=E*v+M*R+x*W+S*q,r[15]=E*I+M*T+x*Q+S*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],A=t[2],h=t[6],u=t[10],f=t[14],g=t[3],w=t[7],p=t[11],d=t[15],E=c*f-l*u,M=a*f-l*h,x=a*u-c*h,S=o*f-l*A,B=o*u-c*A,m=o*h-a*A;return e*(w*E-p*M+d*x)-n*(g*E-p*S+d*B)+s*(g*M-w*S+d*m)-r*(g*x-w*B+p*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],A=t[10];return e*(o*A-a*l)-n*(r*A-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],A=t[8],h=t[9],u=t[10],f=t[11],g=t[12],w=t[13],p=t[14],d=t[15],E=e*a-n*o,M=e*c-s*o,x=e*l-r*o,S=n*c-s*a,B=n*l-r*a,m=s*l-r*c,v=A*w-h*g,I=A*p-u*g,_=A*d-f*g,b=h*p-u*w,R=h*d-f*w,T=u*d-f*p,L=E*T-M*R+x*b+S*_-B*I+m*v;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/L;return t[0]=(a*T-c*R+l*b)*G,t[1]=(s*R-n*T-r*b)*G,t[2]=(w*m-p*B+d*S)*G,t[3]=(u*B-h*m-f*S)*G,t[4]=(c*_-o*T-l*I)*G,t[5]=(e*T-s*_+r*I)*G,t[6]=(p*x-g*m-d*M)*G,t[7]=(A*m-u*x+f*M)*G,t[8]=(o*R-a*_+l*v)*G,t[9]=(n*_-e*R-r*v)*G,t[10]=(g*B-w*x+d*E)*G,t[11]=(h*x-A*B-f*E)*G,t[12]=(a*I-o*b-c*v)*G,t[13]=(e*b-n*I+s*v)*G,t[14]=(w*M-g*S-p*E)*G,t[15]=(A*S-h*M+u*E)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,A=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,A*a+n,A*c-s*o,0,l*c-s*a,A*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,A=o+o,h=a+a,u=r*l,f=r*A,g=r*h,w=o*A,p=o*h,d=a*h,E=c*l,M=c*A,x=c*h,S=n.x,B=n.y,m=n.z;return s[0]=(1-(w+d))*S,s[1]=(f+x)*S,s[2]=(g-M)*S,s[3]=0,s[4]=(f-x)*B,s[5]=(1-(u+d))*B,s[6]=(p+E)*B,s[7]=0,s[8]=(g+M)*m,s[9]=(p-E)*m,s[10]=(1-(u+w))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ir.set(s[0],s[1],s[2]).length(),a=Ir.set(s[4],s[5],s[6]).length(),c=Ir.set(s[8],s[9],s[10]).length();r<0&&(o=-o),yi.copy(this);let l=1/o,A=1/a,h=1/c;return yi.elements[0]*=l,yi.elements[1]*=l,yi.elements[2]*=l,yi.elements[4]*=A,yi.elements[5]*=A,yi.elements[6]*=A,yi.elements[8]*=h,yi.elements[9]*=h,yi.elements[10]*=h,e.setFromRotationMatrix(yi),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=hi,c=!1){let l=this.elements,A=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),g,w;if(c)g=r/(o-r),w=o*r/(o-r);else if(a===hi)g=-(o+r)/(o-r),w=-2*o*r/(o-r);else if(a===Kr)g=-o/(o-r),w=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=A,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=w,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=hi,c=!1){let l=this.elements,A=2/(e-t),h=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),g,w;if(c)g=1/(o-r),w=o/(o-r);else if(a===hi)g=-2/(o-r),w=-(o+r)/(o-r);else if(a===Kr)g=-1/(o-r),w=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=A,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=w,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Rl.prototype.isMatrix4=!0;var me=Rl,Ir=new F,yi=new me,r0=new F(0,0,0),o0=new F(1,1,1),_s=new F,mc=new F,ti=new F,sd=new me,rd=new an,Mn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],A=s[9],h=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-A,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(A,-1,1)),Math.abs(A)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(fe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-A,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-A,f),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return sd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rd.setFromEuler(this),this.setFromQuaternion(rd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var jr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},a0=0,od=new F,br=new an,ls=new me,wc=new F,Lo=new F,c0=new F,l0=new an,ad=new F(1,0,0),cd=new F(0,1,0),ld=new F(0,0,1),Ad={type:"added"},A0={type:"removed"},Tr={type:"childadded",child:null},Eh={type:"childremoved",child:null},Mh=!0,xh=!0,mn=class i extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=Us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new Mn,n=new an,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new te}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=Mh,this.matrixWorldAutoUpdate=xh,this.matrixWorldNeedsUpdate=!1,this.layers=new jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.multiply(br),this}rotateOnWorldAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.premultiply(br),this}rotateX(t){return this.rotateOnAxis(ad,t)}rotateY(t){return this.rotateOnAxis(cd,t)}rotateZ(t){return this.rotateOnAxis(ld,t)}translateOnAxis(t,e){return od.copy(t).applyQuaternion(this.quaternion),this.position.add(od.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ad,t)}translateY(t){return this.translateOnAxis(cd,t)}translateZ(t){return this.translateOnAxis(ld,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ls.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wc.copy(t):wc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ls.lookAt(Lo,wc,this.up):ls.lookAt(wc,Lo,this.up),this.quaternion.setFromRotationMatrix(ls),s&&(ls.extractRotation(s.matrixWorld),br.setFromRotationMatrix(ls),this.quaternion.premultiply(br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ad),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(A0),Eh.child=t,this.dispatchEvent(Eh),Eh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ls.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ls.multiply(t.parent.matrixWorld)),t.applyMatrix4(ls),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ad),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,t,c0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,l0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,A=c.length;l<A;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),A=o(t.images),h=o(t.shapes),u=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),A.length>0&&(n.images=A),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let A=a[l];delete A.metadata,c.push(A)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xh=t}};mn.DEFAULT_UP=new F(0,1,0);var re=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},h0={type:"move"},$r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let w of t.hand.values()){let p=e.getJointPose(w,n),d=this._getHandJoint(l,w);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let A=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=A.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(h0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new re;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Mp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},tr={h:0,s:0,l:0};function Bh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=xu(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Bh(o,r,t+1/3),this.g=Bh(o,r,t),this.b=Bh(o,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=fn){function n(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fn){let n=Mp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}copyLinearToSRGB(t){return this.r=Yr(t.r),this.g=Yr(t.g),this.b=Yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fn){return xe.workingToColorSpace(In.copy(this),t),Math.round(fe(In.r*255,0,255))*65536+Math.round(fe(In.g*255,0,255))*256+Math.round(fe(In.b*255,0,255))}getHexString(t=fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(In.copy(this),e);let n=In.r,s=In.g,r=In.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,A=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=A<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=A,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(In.copy(this),e),t.r=In.r,t.g=In.g,t.b=In.b,t}getStyle(t=fn){xe.workingToColorSpace(In.copy(this),t);let e=In.r,n=In.g,s=In.b;return t!==fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Si),this.setHSL(Si.h+t,Si.s+e,Si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Si),t.getHSL(tr),Si.s===0&&(Si.h=tr.h),tr.s===0&&(tr.h=Si.h);let n=Yo(Si.h,tr.h,e),s=Yo(Si.s,tr.s,e),r=Yo(Si.l,tr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new It;It.NAMES=Mp;var ea=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new It(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},na=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},_i=new F,As=new F,vh=new F,hs=new F,Rr=new F,Pr=new F,hd=new F,Ch=new F,yh=new F,Sh=new F,_h=new Qe,Dh=new Qe,Ih=new Qe,to=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),_i.subVectors(t,e),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){_i.subVectors(s,e),As.subVectors(n,e),vh.subVectors(t,e);let o=_i.dot(_i),a=_i.dot(As),c=_i.dot(vh),l=As.dot(As),A=As.dot(vh),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let u=1/h,f=(l*c-a*A)*u,g=(o*A-a*c)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,hs)===null?!1:hs.x>=0&&hs.y>=0&&hs.x+hs.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,hs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,hs.x),c.addScaledVector(o,hs.y),c.addScaledVector(a,hs.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return _h.setScalar(0),Dh.setScalar(0),Ih.setScalar(0),_h.fromBufferAttribute(t,e),Dh.fromBufferAttribute(t,n),Ih.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(_h,r.x),o.addScaledVector(Dh,r.y),o.addScaledVector(Ih,r.z),o}static isFrontFacing(t,e,n,s){return _i.subVectors(n,e),As.subVectors(t,e),_i.cross(As).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _i.subVectors(this.c,this.b),As.subVectors(this.a,this.b),_i.cross(As).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Rr.subVectors(s,n),Pr.subVectors(r,n),Ch.subVectors(t,n);let c=Rr.dot(Ch),l=Pr.dot(Ch);if(c<=0&&l<=0)return e.copy(n);yh.subVectors(t,s);let A=Rr.dot(yh),h=Pr.dot(yh);if(A>=0&&h<=A)return e.copy(s);let u=c*h-A*l;if(u<=0&&c>=0&&A<=0&&c-A>0)return o=c/(c-A),e.copy(n).addScaledVector(Rr,o);Sh.subVectors(t,r);let f=Rr.dot(Sh),g=Pr.dot(Sh);if(g>=0&&f<=g)return e.copy(r);let w=f*l-c*g;if(w<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Pr,a);let p=A*g-f*h;if(p<=0&&h-A>=0&&f-g>=0)return hd.subVectors(r,s),a=(h-A)/(h-A+(f-g)),e.copy(s).addScaledVector(hd,a);let d=1/(p+w+u);return o=w*d,a=u*d,e.copy(n).addScaledVector(Rr,o).addScaledVector(Pr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wi=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Di):Di.fromBufferAttribute(r,o),Di.applyMatrix4(t.matrixWorld),this.expandByPoint(Di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ec.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ec.copy(n.boundingBox)),Ec.applyMatrix4(t.matrixWorld),this.union(Ec)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Di),Di.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ho),Mc.subVectors(this.max,Ho),Fr.subVectors(t.a,Ho),Qr.subVectors(t.b,Ho),Lr.subVectors(t.c,Ho),!bh(u0,Fr,Qr,Lr,Mc)))return!1;Ds.subVectors(Qr,Fr),Is.subVectors(Lr,Qr),er.subVectors(Fr,Lr);let e=[0,-Ds.z,Ds.y,0,-Is.z,Is.y,0,-er.z,er.y,Ds.z,0,-Ds.x,Is.z,0,-Is.x,er.z,0,-er.x,-Ds.y,Ds.x,0,-Is.y,Is.x,0,-er.y,er.x,0];return bh(e,Fr,Qr,Lr,Mc)?(xc.crossVectors(Ds,Is),e=[xc.x,xc.y,xc.z],bh(e,Fr,Qr,Lr,Mc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(us[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),us[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),us[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),us[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),us[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),us[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),us[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),us[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(us),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},us=[new F,new F,new F,new F,new F,new F,new F,new F],Di=new F,Ec=new Wi,Fr=new F,Qr=new F,Lr=new F,Ds=new F,Is=new F,er=new F,Ho=new F,Mc=new F,xc=new F,nr=new F,u0=[1,0,0,0,1,0,0,0,1];function bh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){nr.fromArray(i,r);let a=s.x*Math.abs(nr.x)+s.y*Math.abs(nr.y)+s.z*Math.abs(nr.z),c=t.dot(nr),l=e.dot(nr),A=n.dot(nr);if(Math.max(-Math.max(c,l,A),Math.min(c,l,A))>a)return!1}return!0}var on=new F,Bc=new xt,f0=0,Ne=class extends Ki{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:f0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Eu,this.updateRanges=[],this.gpuType=On,this.version=0,this._normalizationScale=t!==void 0?EA(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Bc.fromBufferAttribute(this,e),Bc.applyMatrix3(t),this.setXY(e,Bc.x,Bc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix3(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Bu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):vu(t,this.array)}};var eo=class extends Ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var no=class extends Ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Wt=class extends Ne{constructor(t,e,n){super(new Float32Array(t),e,n)}},d0=new Wi,Uo=new F,Th=new F,ui=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):d0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Uo.subVectors(t,this.center);let e=Uo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Uo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Th.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Uo.copy(t.center).add(Th)),this.expandByPoint(Uo.copy(t.center).sub(Th))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},p0=0,Ai=new me,Rh=new mn,Hr=new F,ei=new Wi,No=new Wi,zi=new F,vc=new F,Cc=new F,De=class i extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=Us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Um(t)?no:eo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ai.makeRotationFromQuaternion(t),this.applyMatrix4(Ai),this}rotateX(t){return Ai.makeRotationX(t),this.applyMatrix4(Ai),this}rotateY(t){return Ai.makeRotationY(t),this.applyMatrix4(Ai),this}rotateZ(t){return Ai.makeRotationZ(t),this.applyMatrix4(Ai),this}translate(t,e,n){return Ai.makeTranslation(t,e,n),this.applyMatrix4(Ai),this}scale(t,e,n){return Ai.makeScale(t,e,n),this.applyMatrix4(Ai),this}lookAt(t){return Rh.lookAt(t),Rh.updateMatrix(),this.applyMatrix4(Rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(vc.addVectors(this.boundingBox.min,ei.min),Cc.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(vc),this.boundingBox.expandByPoint(Cc)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(ei.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];No.setFromBufferAttribute(a),this.morphTargetsRelative?(vc.addVectors(ei.min,No.min),Cc.addVectors(ei.max,No.max),ei.expandByPoint(vc),ei.expandByPoint(Cc)):(ei.expandByPoint(No.min),ei.expandByPoint(No.max))}ei.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)zi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(zi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,A=a.count;l<A;l++)zi.fromBufferAttribute(a,l),c&&(Hr.fromBufferAttribute(t,l),zi.add(Hr)),s=Math.max(s,n.distanceToSquared(zi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ne(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new F,c[I]=new F;let A=new F,h=new F,u=new F,f=new xt,g=new xt,w=new xt,p=new F,d=new F;function E(I,_,b){l[I]=l[_]=l[b]=1,A.fromBufferAttribute(n,I),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,I),g.fromBufferAttribute(r,_),w.fromBufferAttribute(r,b),h.sub(A),u.sub(A),g.sub(f),w.sub(f);let R=1/(g.x*w.y-w.x*g.y);isFinite(R)&&(p.copy(h).multiplyScalar(w.y).addScaledVector(u,-g.y).multiplyScalar(R),d.copy(u).multiplyScalar(g.x).addScaledVector(h,-w.x).multiplyScalar(R),a[I].add(p),a[_].add(p),a[b].add(p),c[I].add(d),c[_].add(d),c[b].add(d))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,_=M.length;I<_;++I){let b=M[I],R=b.start,T=b.count;for(let L=R,G=Math.min(t.count,R+T);L<G;L+=3)E(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let x=new F,S=new F,B=new F,m=new F;function v(I){B.fromBufferAttribute(s,I),m.copy(B);let _=a[I];x.copy(_),x.sub(B.multiplyScalar(B.dot(_))).normalize(),x.lengthSq()===0&&(Math.abs(m.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(m,x).normalize()),S.crossVectors(m,_);let R=S.dot(c[I])<0?-1:1;o.setXYZW(I,x.x,x.y,x.z,R)}for(let I=0,_=n.count;I<_;++I)l[I]&&v(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new F,r=new F,o=new F,a=new F,c=new F,l=new F,A=new F,h=new F;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),w=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,w),o.fromBufferAttribute(e,p),A.subVectors(o,r),h.subVectors(s,r),A.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,w),l.fromBufferAttribute(n,p),a.add(A),c.add(A),l.add(A),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(w,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),A.subVectors(o,r),h.subVectors(s,r),A.cross(h),n.setXYZ(u+0,A.x,A.y,A.z),n.setXYZ(u+1,A.x,A.y,A.z),n.setXYZ(u+2,A.x,A.y,A.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)zi.fromBufferAttribute(t,e),zi.normalize(),t.setXYZ(e,zi.x,zi.y,zi.z)}toNonIndexed(){function t(a,c){let l=a.array,A=a.itemSize,h=a.normalized,u=new l.constructor(c.length*A),f=0,g=0;for(let w=0,p=c.length;w<p;w++){a.isInterleavedBufferAttribute?f=c[w]*a.data.stride+a.offset:f=c[w]*A;for(let d=0;d<A;d++)u[g++]=l[f++]}return new Ne(u,A,h)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let A=0,h=l.length;A<h;A++){let u=l[A],f=t(u,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],A=[];for(let h=0,u=l.length;h<u;h++){let f=l[h];A.push(f.toJSON(t.data))}A.length>0&&(s[c]=A,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let A=s[l];this.setAttribute(l,A.clone(e))}let r=t.morphAttributes;for(let l in r){let A=[],h=r[l];for(let u=0,f=h.length;u<f;u++)A.push(h[u].clone(e));this.morphAttributes[l]=A}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,A=o.length;l<A;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ia=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Eu,this.updateRanges=[],this.version=0,this.uuid=Us()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ud(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ud(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ud(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Us()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Hn=new F,io=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?EA(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Hn.fromBufferAttribute(this,e),Hn.applyMatrix4(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Hn.fromBufferAttribute(this,e),Hn.applyNormalMatrix(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Hn.fromBufferAttribute(this,e),Hn.transformDirection(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){$o("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ne(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){$o("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Bu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):vu(t,this.data.array)}},Ph=new F,g0=new F,m0=new te,Ii=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ph.subVectors(n,e).cross(g0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Ph),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||m0.getNormalMatrix(t),s=this.coplanarPoint(Ph).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},w0=0,bi=class extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=Us(),this.name="",this.type="Material",this.blending=uo,this.side=Qs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tu,this.blendDst=eu,this.blendEquation=lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ap,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wc,this.stencilZFail=Wc,this.stencilZPass=Wc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new It().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ii().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},so=class extends bi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ur,Oo=new F,Nr=new F,Or=new F,Gr=new xt,Go=new xt,xp=new me,yc=new F,ko=new F,Sc=new F,fd=new xt,Fh=new xt,dd=new xt,sa=class extends mn{constructor(t=new so){if(super(),this.isSprite=!0,this.type="Sprite",Ur===void 0){Ur=new De;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ia(e,5);Ur.setIndex([0,1,2,0,2,3]),Ur.setAttribute("position",new io(n,3,0,!1)),Ur.setAttribute("uv",new io(n,2,3,!1))}this.geometry=Ur,this.material=t,this.center=new xt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Xt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Nr.setFromMatrixScale(this.matrixWorld),xp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Or.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Nr.multiplyScalar(-Or.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;_c(yc.set(-.5,-.5,0),Or,o,Nr,s,r),_c(ko.set(.5,-.5,0),Or,o,Nr,s,r),_c(Sc.set(.5,.5,0),Or,o,Nr,s,r),fd.set(0,0),Fh.set(1,0),dd.set(1,1);let a=t.ray.intersectTriangle(yc,ko,Sc,!1,Oo);if(a===null&&(_c(ko.set(-.5,.5,0),Or,o,Nr,s,r),Fh.set(0,1),a=t.ray.intersectTriangle(yc,Sc,ko,!1,Oo),a===null))return;let c=t.ray.origin.distanceTo(Oo);c<t.near||c>t.far||e.push({distance:c,point:Oo.clone(),uv:to.getInterpolation(Oo,yc,ko,Sc,fd,Fh,dd,new xt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function _c(i,t,e,n,s,r){Gr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Go.x=r*Gr.x-s*Gr.y,Go.y=s*Gr.x+r*Gr.y):Go.copy(Gr),i.copy(t),i.x+=Go.x,i.y+=Go.y,i.applyMatrix4(xp)}var fs=new F,Qh=new F,Dc=new F,Ic=new F,ro=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fs.copy(this.origin).addScaledVector(this.direction,e),fs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Qh.copy(t).add(e).multiplyScalar(.5),Dc.copy(e).sub(t).normalize(),Ic.copy(this.origin).sub(Qh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Dc),a=Ic.dot(this.direction),c=-Ic.dot(Dc),l=Ic.lengthSq(),A=Math.abs(1-o*o),h,u,f,g;if(A>0)if(h=o*c-a,u=o*a-c,g=r*A,h>=0)if(u>=-g)if(u<=g){let w=1/A;h*=w,u*=w,f=h*(h+o*u+2*a)+u*(o*h+u+2*c)+l}else u=r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*c)+l;else u=-r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*c)+l;else u<=-g?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+l):u<=g?(h=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+l);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Qh).addScaledVector(Dc,u),f}intersectSphere(t,e){if(t.radius<0)return null;fs.subVectors(t.center,this.origin);let n=fs.dot(this.direction),s=fs.dot(fs)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,A=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),A>=0?(r=(t.min.y-u.y)*A,o=(t.max.y-u.y)*A):(r=(t.max.y-u.y)*A,o=(t.min.y-u.y)*A),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,fs)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,A=a.z,h=t.x-o.x,u=t.y-o.y,f=t.z-o.z,g=e.x-o.x,w=e.y-o.y,p=e.z-o.z,d=n.x-o.x,E=n.y-o.y,M=n.z-o.z,x=Math.abs(c),S=Math.abs(l),B=Math.abs(A),m,v,I,_,b,R,T,L,G,W,Q,N;if(x>=S&&x>=B?(I=c,R=h,G=g,N=d,c>=0?(m=l,v=A,_=u,b=f,T=w,L=p,W=E,Q=M):(m=A,v=l,_=f,b=u,T=p,L=w,W=M,Q=E)):S>=B?(I=l,R=u,G=w,N=E,l>=0?(m=A,v=c,_=f,b=h,T=p,L=g,W=M,Q=d):(m=c,v=A,_=h,b=f,T=g,L=p,W=d,Q=M)):(I=A,R=f,G=p,N=M,A>=0?(m=c,v=l,_=h,b=u,T=g,L=w,W=d,Q=E):(m=l,v=c,_=u,b=h,T=w,L=g,W=E,Q=d)),I===0)return null;let O=m/I,q=v/I,nt=1/I,ut=_-O*R,St=b-q*R,J=T-O*G,lt=L-q*G,vt=W-O*N,Ft=Q-q*N,at=vt*lt-Ft*J,Ot=ut*Ft-St*vt,Ce=J*St-lt*ut;if(s){if(at<0||Ot<0||Ce<0)return null}else if((at<0||Ot<0||Ce<0)&&(at>0||Ot>0||Ce>0))return null;let Ht=at+Ot+Ce;if(Ht===0)return null;let ye=nt*(at*R+Ot*G+Ce*N);return(Ht>0?ye<0:ye>0)?null:this.at(ye/Ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fi=class extends bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},pd=new me,ir=new ro,bc=new ui,gd=new F,Tc=new F,Rc=new F,Pc=new F,md=new F,wd=new F,Ed=new F,Fc=new xt,Qc=new xt,Lc=new xt,Lh=new Qe,Hc=new Qe,Md=new F,Uc=new F,Gt=class extends mn{constructor(t=new De,e=new fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(o&&c){Hc.setScalar(0);for(let l=0,A=o.length;l<A;l++){let h=c[l];h!==0&&(Lh.fromBufferAttribute(o[l],e),a?Hc.addScaledVector(Lh,h):Hc.addScaledVector(Lh.sub(n),h))}n.add(Hc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bc.copy(n.boundingSphere),bc.applyMatrix4(r),ir.copy(t.ray).recast(t.near),!(bc.containsPoint(ir.origin)===!1&&(ir.intersectSphere(bc,gd)===null||ir.origin.distanceToSquared(gd)>(t.far-t.near)**2))&&(pd.copy(r).invert(),ir.copy(t.ray).applyMatrix4(pd),!(n.boundingBox!==null&&ir.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ir)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,A=r.attributes.uv1,h=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,w=u.length;g<w;g++){let p=u[g],d=o[p.materialIndex],E=Math.max(p.start,f.start),M=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let x=E,S=M;x<S;x+=3){let B=a.getX(x),m=a.getX(x+1),v=a.getX(x+2);s=Nc(this,d,t,n,l,A,h,B,m,v),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),w=Math.min(a.count,f.start+f.count);for(let p=g,d=w;p<d;p+=3){let E=a.getX(p),M=a.getX(p+1),x=a.getX(p+2);s=Nc(this,o,t,n,l,A,h,E,M,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,w=u.length;g<w;g++){let p=u[g],d=o[p.materialIndex],E=Math.max(p.start,f.start),M=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let x=E,S=M;x<S;x+=3){let B=x,m=x+1,v=x+2;s=Nc(this,d,t,n,l,A,h,B,m,v),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),w=Math.min(c.count,f.start+f.count);for(let p=g,d=w;p<d;p+=3){let E=p,M=p+1,x=p+2;s=Nc(this,o,t,n,l,A,h,E,M,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function E0(i,t,e,n,s,r,o,a){let c;if(t.side===Bn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Qs,a),c===null)return null;Uc.copy(a),Uc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Uc);return l<e.near||l>e.far?null:{distance:l,point:Uc.clone(),object:i}}function Nc(i,t,e,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,Tc),i.getVertexAttribute("position",c,Rc),i.getVertexAttribute("position",l,Pc);let A=E0(i,t,e,n,Tc,Rc,Pc,Md);if(A){let h=new F;to.getBarycoord(Md,Tc,Rc,Pc,h),s&&(i.getVertexAttribute("uv",a,Fc),i.getVertexAttribute("uv",c,Qc),i.getVertexAttribute("uv",l,Lc),A.uv=new xt().addScaledVector(Fc,h.x).addScaledVector(Qc,h.y).addScaledVector(Lc,h.z)),r&&(i.getVertexAttribute("uv1",a,Fc),i.getVertexAttribute("uv1",c,Qc),i.getVertexAttribute("uv1",l,Lc),A.uv1=new xt().addScaledVector(Fc,h.x).addScaledVector(Qc,h.y).addScaledVector(Lc,h.z)),o&&(i.getVertexAttribute("normal",a,md),i.getVertexAttribute("normal",c,wd),i.getVertexAttribute("normal",l,Ed),A.normal=new F().addScaledVector(md,h.x).addScaledVector(wd,h.y).addScaledVector(Ed,h.z),A.normal.dot(n.direction)>0&&A.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new F,materialIndex:0};to.getNormal(Tc,Rc,Pc,u.normal),A.face=u,A.barycoord=h}return A}var ra=class extends Nn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Xe,A=Xe,h,u){super(null,o,a,c,l,A,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var oo=class extends Ne{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},kr=new me,xd=new me,Oc=[],Bd=new Wi,M0=new me,zo=new Gt,Vo=new ui,xn=class extends Gt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new oo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,M0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,kr),Bd.copy(t.boundingBox).applyMatrix4(kr),this.boundingBox.union(Bd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,kr),Vo.copy(t.boundingSphere).applyMatrix4(kr),this.boundingSphere.union(Vo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(zo.geometry=this.geometry,zo.material=this.material,zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vo.copy(this.boundingSphere),Vo.applyMatrix4(n),t.ray.intersectsSphere(Vo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,kr),xd.multiplyMatrices(n,kr),zo.matrixWorld=xd,zo.raycast(t,Oc);for(let o=0,a=Oc.length;o<a;o++){let c=Oc[o];c.instanceId=r,c.object=this,e.push(c)}Oc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new oo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ra(new Float32Array(s*this.count),s,this.count,Ul,On));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},sr=new ui,x0=new xt(.5,.5),Gc=new F,Ts=class{constructor(t=new Ii,e=new Ii,n=new Ii,s=new Ii,r=new Ii,o=new Ii){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],A=r[4],h=r[5],u=r[6],f=r[7],g=r[8],w=r[9],p=r[10],d=r[11],E=r[12],M=r[13],x=r[14],S=r[15];if(s[0].setComponents(l-o,f-A,d-g,S-E).normalize(),s[1].setComponents(l+o,f+A,d+g,S+E).normalize(),s[2].setComponents(l+a,f+h,d+w,S+M).normalize(),s[3].setComponents(l-a,f-h,d-w,S-M).normalize(),n)s[4].setComponents(c,u,p,x).normalize(),s[5].setComponents(l-c,f-u,d-p,S-x).normalize();else if(s[4].setComponents(l-c,f-u,d-p,S-x).normalize(),e===hi)s[5].setComponents(l+c,f+u,d+p,S+x).normalize();else if(e===Kr)s[5].setComponents(c,u,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(t){sr.center.set(0,0,0);let e=x0.distanceTo(t.center);return sr.radius=.7071067811865476+e,sr.applyMatrix4(t.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Gc.x=s.normal.x>0?t.max.x:t.min.x,Gc.y=s.normal.y>0?t.max.y:t.min.y,Gc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Gc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vd=new me,ll=class i{constructor(){this.coordinateSystem=hi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];vd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ts),n[s].setFromProjectionMatrix(vd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ts),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var rr=class extends bi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Cd=new me,Jh=new ro,kc=new ui,zc=new F,ao=class extends mn{constructor(t=new De,e=new rr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kc.copy(n.boundingSphere),kc.applyMatrix4(s),kc.radius+=r,t.ray.intersectsSphere(kc)===!1)return;Cd.copy(s).invert(),Jh.copy(t.ray).applyMatrix4(Cd);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=u,w=f;g<w;g++){let p=l.getX(g);zc.fromBufferAttribute(h,p),yd(zc,p,c,s,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=u,w=f;g<w;g++)zc.fromBufferAttribute(h,g),yd(zc,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function yd(i,t,e,n,s,r,o){let a=Jh.distanceSqToPoint(i);if(a<e){let c=new F;Jh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var oa=class extends Nn{constructor(t=[],e=ms,n,s,r,o,a,c,l,A){super(t,e,n,s,r,o,a,c,l,A),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},co=class extends Nn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ps=class extends Nn{constructor(t,e,n=Pi,s,r,o,a=Xe,c=Xe,l,A=Xi,h=1){if(A!==Xi&&A!==ts)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,s,r,o,a,c,A,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},aa=class extends ps{constructor(t,e=Pi,n=ms,s,r,o=Xe,a=Xe,c,l=Xi){let A={width:t,height:t,depth:1},h=[A,A,A,A,A,A];super(t,t,e,n,s,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ca=class extends Nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},qi=class i extends De{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],A=[],h=[],u=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(A,3)),this.setAttribute("uv",new Wt(h,2));function g(w,p,d,E,M,x,S,B,m,v,I){let _=x/m,b=S/v,R=x/2,T=S/2,L=B/2,G=m+1,W=v+1,Q=0,N=0,O=new F;for(let q=0;q<W;q++){let nt=q*b-T;for(let ut=0;ut<G;ut++){let St=ut*_-R;O[w]=St*E,O[p]=nt*M,O[d]=L,l.push(O.x,O.y,O.z),O[w]=0,O[p]=0,O[d]=B>0?1:-1,A.push(O.x,O.y,O.z),h.push(ut/m),h.push(1-q/v),Q+=1}}for(let q=0;q<v;q++)for(let nt=0;nt<m;nt++){let ut=u+nt+G*q,St=u+nt+G*(q+1),J=u+(nt+1)+G*(q+1),lt=u+(nt+1)+G*q;c.push(ut,St,lt),c.push(St,J,lt),N+=6}a.addGroup(f,N,I),f+=N,u+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var di=class i extends De{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let A=[],h=[],u=[],f=[],g=0,w=[],p=n/2,d=0;E(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(A),this.setAttribute("position",new Wt(h,3)),this.setAttribute("normal",new Wt(u,3)),this.setAttribute("uv",new Wt(f,2));function E(){let x=new F,S=new F,B=0,m=(e-t)/n;for(let v=0;v<=r;v++){let I=[],_=v/r,b=_*(e-t)+t;for(let R=0;R<=s;R++){let T=R/s,L=T*c+a,G=Math.sin(L),W=Math.cos(L);S.x=b*G,S.y=-_*n+p,S.z=b*W,h.push(S.x,S.y,S.z),x.set(G,m,W).normalize(),u.push(x.x,x.y,x.z),f.push(T,1-_),I.push(g++)}w.push(I)}for(let v=0;v<s;v++)for(let I=0;I<r;I++){let _=w[I][v],b=w[I+1][v],R=w[I+1][v+1],T=w[I][v+1];(t>0||I!==0)&&(A.push(_,b,T),B+=3),(e>0||I!==r-1)&&(A.push(b,R,T),B+=3)}l.addGroup(d,B,0),d+=B}function M(x){let S=g,B=new xt,m=new F,v=0,I=x===!0?t:e,_=x===!0?1:-1;for(let R=1;R<=s;R++)h.push(0,p*_,0),u.push(0,_,0),f.push(.5,.5),g++;let b=g;for(let R=0;R<=s;R++){let L=R/s*c+a,G=Math.cos(L),W=Math.sin(L);m.x=I*W,m.y=p*_,m.z=I*G,h.push(m.x,m.y,m.z),u.push(0,_,0),B.x=G*.5+.5,B.y=W*.5*_+.5,f.push(B.x,B.y),g++}for(let R=0;R<s;R++){let T=S+R,L=b+R;x===!0?A.push(L,L+1,T):A.push(L+1,L,T),v+=3}l.addGroup(d,v,x===!0?1:2),d+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Al=class i extends De{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),A(),this.setAttribute("position",new Wt(r,3)),this.setAttribute("normal",new Wt(r.slice(),3)),this.setAttribute("uv",new Wt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let M=new F,x=new F,S=new F;for(let B=0;B<e.length;B+=3)f(e[B+0],M),f(e[B+1],x),f(e[B+2],S),c(M,x,S,E)}function c(E,M,x,S){let B=S+1,m=[];for(let v=0;v<=B;v++){m[v]=[];let I=E.clone().lerp(x,v/B),_=M.clone().lerp(x,v/B),b=B-v;for(let R=0;R<=b;R++)R===0&&v===B?m[v][R]=I:m[v][R]=I.clone().lerp(_,R/b)}for(let v=0;v<B;v++)for(let I=0;I<2*(B-v)-1;I++){let _=Math.floor(I/2);I%2===0?(u(m[v][_+1]),u(m[v+1][_]),u(m[v][_])):(u(m[v][_+1]),u(m[v+1][_+1]),u(m[v+1][_]))}}function l(E){let M=new F;for(let x=0;x<r.length;x+=3)M.x=r[x+0],M.y=r[x+1],M.z=r[x+2],M.normalize().multiplyScalar(E),r[x+0]=M.x,r[x+1]=M.y,r[x+2]=M.z}function A(){let E=new F;for(let M=0;M<r.length;M+=3){E.x=r[M+0],E.y=r[M+1],E.z=r[M+2];let x=p(E)/2/Math.PI+.5,S=d(E)/Math.PI+.5;o.push(x,1-S)}g(),h()}function h(){for(let E=0;E<o.length;E+=6){let M=o[E+0],x=o[E+2],S=o[E+4],B=Math.max(M,x,S),m=Math.min(M,x,S);B>.9&&m<.1&&(M<.2&&(o[E+0]+=1),x<.2&&(o[E+2]+=1),S<.2&&(o[E+4]+=1))}}function u(E){r.push(E.x,E.y,E.z)}function f(E,M){let x=E*3;M.x=t[x+0],M.y=t[x+1],M.z=t[x+2]}function g(){let E=new F,M=new F,x=new F,S=new F,B=new xt,m=new xt,v=new xt;for(let I=0,_=0;I<r.length;I+=9,_+=6){E.set(r[I+0],r[I+1],r[I+2]),M.set(r[I+3],r[I+4],r[I+5]),x.set(r[I+6],r[I+7],r[I+8]),B.set(o[_+0],o[_+1]),m.set(o[_+2],o[_+3]),v.set(o[_+4],o[_+5]),S.copy(E).add(M).add(x).divideScalar(3);let b=p(S);w(B,_+0,E,b),w(m,_+2,M,b),w(v,_+4,x,b)}}function w(E,M,x,S){S<0&&E.x===1&&(o[M]=E.x-1),x.x===0&&x.z===0&&(o[M]=S/2/Math.PI+.5)}function p(E){return Math.atan2(E.z,-E.x)}function d(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let A=n[s],u=n[s+1]-A,f=(o-A)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new xt:new F);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],o=[],a=new F,c=new me;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new F)}r[0]=new F,o[0]=new F;let l=Number.MAX_VALUE,A=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);A<=l&&(l=A,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(fe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(fe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},la=class extends Yn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new xt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let A=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*A-f*h+this.aX,l=u*h+f*A+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},hl=class extends la{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Cu(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,A,h){let u=(o-r)/l-(a-r)/(l+A)+(a-o)/A,f=(a-o)/A-(c-o)/(A+h)+(c-a)/h;u*=A,f*=A,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Sd=new F,_d=new F,Hh=new Cu,Uh=new Cu,Nh=new Cu,Ti=class extends Yn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,A;this.closed||a>0?l=s[(a-1)%r]:(_d.subVectors(s[0],s[1]).add(s[0]),l=_d);let h=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?A=s[(a+2)%r]:(Sd.subVectors(s[r-1],s[r-2]).add(s[r-1]),A=Sd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),f),w=Math.pow(h.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(A),f);w<1e-4&&(w=1),g<1e-4&&(g=w),p<1e-4&&(p=w),Hh.initNonuniformCatmullRom(l.x,h.x,u.x,A.x,g,w,p),Uh.initNonuniformCatmullRom(l.y,h.y,u.y,A.y,g,w,p),Nh.initNonuniformCatmullRom(l.z,h.z,u.z,A.z,g,w,p)}else this.curveType==="catmullrom"&&(Hh.initCatmullRom(l.x,h.x,u.x,A.x,this.tension),Uh.initCatmullRom(l.y,h.y,u.y,A.y,this.tension),Nh.initCatmullRom(l.z,h.z,u.z,A.z,this.tension));return n.set(Hh.calc(c),Uh.calc(c),Nh.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Dd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function B0(i,t){let e=1-i;return e*e*t}function v0(i,t){return 2*(1-i)*i*t}function C0(i,t){return i*i*t}function Xo(i,t,e,n){return B0(i,t)+v0(i,e)+C0(i,n)}function y0(i,t){let e=1-i;return e*e*e*t}function S0(i,t){let e=1-i;return 3*e*e*i*t}function _0(i,t){return 3*(1-i)*i*i*t}function D0(i,t){return i*i*i*t}function Ko(i,t,e,n,s){return y0(i,t)+S0(i,e)+_0(i,n)+D0(i,s)}var ul=class extends Yn{constructor(t=new xt,e=new xt,n=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ko(t,s.x,r.x,o.x,a.x),Ko(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fl=class extends Yn{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ko(t,s.x,r.x,o.x,a.x),Ko(t,s.y,r.y,o.y,a.y),Ko(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},dl=class extends Yn{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pl=class extends Yn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gl=class extends Yn{constructor(t=new xt,e=new xt,n=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Xo(t,s.x,r.x,o.x),Xo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},or=class extends Yn{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Xo(t,s.x,r.x,o.x),Xo(t,s.y,r.y,o.y),Xo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ml=class extends Yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],A=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Dd(a,c.x,l.x,A.x,h.x),Dd(a,c.y,l.y,A.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new xt().fromArray(s))}return this}},I0=Object.freeze({__proto__:null,ArcCurve:hl,CatmullRomCurve3:Ti,CubicBezierCurve:ul,CubicBezierCurve3:fl,EllipseCurve:la,LineCurve:dl,LineCurve3:pl,QuadraticBezierCurve:gl,QuadraticBezierCurve3:or,SplineCurve:ml});var Aa=class i extends Al{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ri=class i extends De{constructor(t=[new xt(0,-.5),new xt(.5,0),new xt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=fe(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],A=1/e,h=new F,u=new xt,f=new F,g=new F,w=new F,p=0,d=0;for(let E=0;E<=t.length-1;E++)switch(E){case 0:p=t[E+1].x-t[E].x,d=t[E+1].y-t[E].y,f.x=d*1,f.y=-p,f.z=d*0,w.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:w.normalize(),c.push(w.x,w.y,w.z);break;default:p=t[E+1].x-t[E].x,d=t[E+1].y-t[E].y,f.x=d*1,f.y=-p,f.z=d*0,g.copy(f),f.x+=w.x,f.y+=w.y,f.z+=w.z,f.normalize(),c.push(f.x,f.y,f.z),w.copy(g)}for(let E=0;E<=e;E++){let M=n+E*A*s,x=Math.sin(M),S=Math.cos(M);for(let B=0;B<=t.length-1;B++){h.x=t[B].x*x,h.y=t[B].y,h.z=t[B].x*S,o.push(h.x,h.y,h.z),u.x=E/e,u.y=B/(t.length-1),a.push(u.x,u.y);let m=c[3*B+0]*x,v=c[3*B+1],I=c[3*B+0]*S;l.push(m,v,I)}}for(let E=0;E<e;E++)for(let M=0;M<t.length-1;M++){let x=M+E*t.length,S=x,B=x+t.length,m=x+t.length+1,v=x+1;r.push(S,B,v),r.push(m,v,B)}this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("uv",new Wt(a,2)),this.setAttribute("normal",new Wt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Zi=class i extends De{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,A=c+1,h=t/a,u=e/c,f=[],g=[],w=[],p=[];for(let d=0;d<A;d++){let E=d*u-o;for(let M=0;M<l;M++){let x=M*h-r;g.push(x,-E,0),w.push(0,0,1),p.push(M/a),p.push(1-d/c)}}for(let d=0;d<c;d++)for(let E=0;E<a;E++){let M=E+l*d,x=E+l*(d+1),S=E+1+l*(d+1),B=E+1+l*d;f.push(M,x,B),f.push(x,S,B)}this.setIndex(f),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(w,3)),this.setAttribute("uv",new Wt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Pe=class i extends De{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,A=[],h=new F,u=new F,f=[],g=[],w=[],p=[];for(let d=0;d<=n;d++){let E=[],M=d/n,x=o+M*a,S=t*Math.cos(x),B=Math.sqrt(t*t-S*S),m=0;d===0&&o===0?m=.5/e:d===n&&c===Math.PI&&(m=-.5/e);for(let v=0;v<=e;v++){let I=v/e,_=s+I*r;h.x=-B*Math.cos(_),h.y=S,h.z=B*Math.sin(_),g.push(h.x,h.y,h.z),u.copy(h).normalize(),w.push(u.x,u.y,u.z),p.push(I+m,1-M),E.push(l++)}A.push(E)}for(let d=0;d<n;d++)for(let E=0;E<e;E++){let M=A[d][E+1],x=A[d][E],S=A[d+1][E],B=A[d+1][E+1];(d!==0||o>0)&&f.push(M,x,B),(d!==n-1||c<Math.PI)&&f.push(x,S,B)}this.setIndex(f),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(w,3)),this.setAttribute("uv",new Wt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ji=class i extends De{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],A=[],h=[],u=new F,f=new F,g=new F;for(let w=0;w<=n;w++){let p=o+w/n*a;for(let d=0;d<=s;d++){let E=d/s*r;f.x=(t+e*Math.cos(p))*Math.cos(E),f.y=(t+e*Math.cos(p))*Math.sin(E),f.z=e*Math.sin(p),l.push(f.x,f.y,f.z),u.x=t*Math.cos(E),u.y=t*Math.sin(E),g.subVectors(f,u).normalize(),A.push(g.x,g.y,g.z),h.push(d/s),h.push(w/n)}}for(let w=1;w<=n;w++)for(let p=1;p<=s;p++){let d=(s+1)*w+p-1,E=(s+1)*(w-1)+p-1,M=(s+1)*(w-1)+p,x=(s+1)*w+p;c.push(d,E,x),c.push(E,M,x)}this.setIndex(c),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(A,3)),this.setAttribute("uv",new Wt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var gs=class i extends De{constructor(t=new or(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,c=new F,l=new xt,A=new F,h=[],u=[],f=[],g=[];w(),this.setIndex(g),this.setAttribute("position",new Wt(h,3)),this.setAttribute("normal",new Wt(u,3)),this.setAttribute("uv",new Wt(f,2));function w(){for(let M=0;M<e;M++)p(M);p(r===!1?e:0),E(),d()}function p(M){A=t.getPointAt(M/e,A);let x=o.normals[M],S=o.binormals[M];for(let B=0;B<=s;B++){let m=B/s*Math.PI*2,v=Math.sin(m),I=-Math.cos(m);c.x=I*x.x+v*S.x,c.y=I*x.y+v*S.y,c.z=I*x.z+v*S.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=A.x+n*c.x,a.y=A.y+n*c.y,a.z=A.z+n*c.z,h.push(a.x,a.y,a.z)}}function d(){for(let M=1;M<=e;M++)for(let x=1;x<=s;x++){let S=(s+1)*(M-1)+(x-1),B=(s+1)*M+(x-1),m=(s+1)*M+x,v=(s+1)*(M-1)+x;g.push(S,B,v),g.push(B,m,v)}}function E(){for(let M=0;M<=e;M++)for(let x=0;x<=s;x++)l.x=M/e,l.y=x/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new I0[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ur(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Id(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Id(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Tn(i){let t={};for(let e=0;e<i.length;e++){let n=ur(i[e]);for(let s in n)t[s]=n[s]}return t}function Id(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function b0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function yu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var Bp={clone:ur,merge:Tn},T0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,R0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xn=class extends bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=T0,this.fragmentShader=R0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ur(t.uniforms),this.uniformsGroups=b0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new It().setHex(s.value);break;case"v2":this.uniforms[n].value=new xt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Qe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new me().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},wl=class extends Xn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ha=class extends bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ba,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ua=class extends bi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ba,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Pl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},El=class extends bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ml=class extends bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function zr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Vc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Rs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xl=class extends Rs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kh,endingEnd:kh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case zh:r=t,a=2*e-n;break;case Vh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case zh:o=t,c=2*n-e;break;case Vh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,A=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*A,this._offsetNext=o*A}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,A=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),w=g*g,p=w*g,d=-u*p+2*u*w-u*g,E=(1+u)*p+(-1.5-2*u)*w+(-.5+u)*g+1,M=(-1-f)*p+(1.5+f)*w+.5*g,x=f*p-f*w;for(let S=0;S!==a;++S)r[S]=d*o[A+S]+E*o[l+S]+M*o[c+S]+x*o[h+S];return r}},Bl=class extends Rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,A=(n-e)/(s-e),h=1-A;for(let u=0;u!==a;++u)r[u]=o[l+u]*h+o[c+u]*A;return r}},vl=class extends Rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Cl=class extends Rs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,A=this.inTangents,h=this.outTangents;if(!A||!h){let g=(n-e)/(s-e),w=1-g;for(let p=0;p!==a;++p)r[p]=o[l+p]*w+o[c+p]*g;return r}let u=a*2,f=t-1;for(let g=0;g!==a;++g){let w=o[l+g],p=o[c+g],d=f*u+g*2,E=h[d],M=h[d+1],x=t*u+g*2,S=A[x],B=A[x+1],m=F0(n,e,E,S,s);r[g]=vp(m,w,M,B,p)}return r}};function vp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function P0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function F0(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=vp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=P0(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var ii=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=zr(e,this.TimeBufferType),this.values=zr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:zr(t.times,Array),values:zr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Vc(t.settings)&&(n.settings={inTangents:zr(t.settings.inTangents,Array),outTangents:zr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Cl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Wo:e=this.InterpolantFactoryMethodDiscrete;break;case rl:e=this.InterpolantFactoryMethodLinear;break;case Kc:e=this.InterpolantFactoryMethodSmooth;break;case Gh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wo;case this.InterpolantFactoryMethodLinear:return rl;case this.InterpolantFactoryMethodSmooth:return Kc;case this.InterpolantFactoryMethodBezier:return Gh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Vc(this.settings)&&(bd(this.settings.inTangents,t),bd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Vc(this.settings)&&(Td(this.settings.inTangents,t),Td(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Xt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Xt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Om(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Xt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Kc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],A=t[a+1];if(l!==A&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*n,u=h-n,f=h+n;for(let g=0;g!==n;++g){let w=e[h+g];if(w!==e[u+g]||w!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Vc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function bd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Td(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=rl;var Ps=class extends ii{constructor(t,e,n){super(t,e,n)}};Ps.prototype.ValueTypeName="bool";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Wo;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}};yl.prototype.ValueTypeName="color";var Sl=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}};Sl.prototype.ValueTypeName="number";var _l=class extends Rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let A=l+a;l!==A;l+=4)an.slerpFlat(r,0,o,l-a,o,l,c);return r}},fa=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new _l(this.times,this.values,this.getValueSize(),t)}};fa.prototype.ValueTypeName="quaternion";fa.prototype.InterpolantFactoryMethodSmooth=void 0;var Fs=class extends ii{constructor(t,e,n){super(t,e,n)}};Fs.prototype.ValueTypeName="string";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=Wo;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Dl=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}};Dl.prototype.ValueTypeName="vector";var Il=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(A){a++,r===!1&&s.onStart!==void 0&&s.onStart(A,o,a),r=!0},this.itemEnd=function(A){o++,s.onProgress!==void 0&&s.onProgress(A,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(A){s.onError!==void 0&&s.onError(A)},this.resolveURL=function(A){return A=A.normalize("NFC"),c?c(A):A},this.setURLModifier=function(A){return c=A,this},this.addHandler=function(A,h){return l.push(A,h),this},this.removeHandler=function(A){let h=l.indexOf(A);return h!==-1&&l.splice(h,2),this},this.getHandler=function(A){for(let h=0,u=l.length;h<u;h+=2){let f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(A))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cp=new Il,bl=class{constructor(t){this.manager=t!==void 0?t:Cp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};bl.DEFAULT_MATERIAL_NAME="__DEFAULT";var lo=class extends mn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},da=class extends lo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Oh=new me,Rd=new F,Pd=new F,pa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ts,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Rd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Rd),Pd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Oh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Oh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Kr||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Oh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Jc=new F,Yc=new an,Vi=new F,ga=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Jc,Yc,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jc,Yc,Vi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Jc,Yc,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jc,Yc,Vi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},bs=new F,Fd=new xt,Qd=new xt,bn=class extends ga{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Jo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qr*2*Math.atan(Math.tan(Jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bs.x,bs.y).multiplyScalar(-t/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bs.x,bs.y).multiplyScalar(-t/bs.z)}getViewSize(t,e){return this.getViewBounds(t,Fd,Qd),e.subVectors(Qd,Fd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Jo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Yh=class extends pa{constructor(){super(new bn(90,1,.5,500)),this.isPointLightShadow=!0}},ma=class extends lo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Yh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},wa=class extends ga{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,A=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=A*this.view.offsetY,c=a-A*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Xh=class extends pa{constructor(){super(new wa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ea=class extends lo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new Xh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Vr=-90,Jr=1,Ao=class extends mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bn(Vr,Jr,t,e);s.layers=this.layers,this.add(s);let r=new bn(Vr,Jr,t,e);r.layers=this.layers,this.add(r);let o=new bn(Vr,Jr,t,e);o.layers=this.layers,this.add(o);let a=new bn(Vr,Jr,t,e);a.layers=this.layers,this.add(a);let c=new bn(Vr,Jr,t,e);c.layers=this.layers,this.add(c);let l=new bn(Vr,Jr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,A]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let w=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=w,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,A),t.setRenderTarget(h,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Tl=class extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Su="\\[\\]\\.:\\/",Q0=new RegExp("["+Su+"]","g"),_u="[^"+Su+"]",L0="[^"+Su.replace("\\.","")+"]",H0=/((?:WC+[\/:])*)/.source.replace("WC",_u),U0=/(WCOD+)?/.source.replace("WCOD",L0),N0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_u),O0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_u),G0=new RegExp("^"+H0+U0+N0+O0+"$"),k0=["material","materials","bones","map"],Xc=["__proto__","constructor","prototype"],Kh=class{constructor(t,e,n){let s=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Q0,"")}static parseTrackName(t){let e=G0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);k0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Xc.includes(n)||Xc.includes(e.objectIndex)||Xc.includes(s)||Xc.includes(r)){Xt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let A=0;A<t.length;A++)if(t[A].name===l){l=A;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Xt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=Kh;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qv=new Float32Array(1);var Ld=new me,Ma=class{constructor(t,e,n=0,s=1/0){this.ray=new ro(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new jr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Xt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ld.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ld),this}intersectObject(t,e=!0,n=[]){return Wh(t,this,n,e),n.sort(Hd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Wh(t[s],this,n,e);return n.sort(Hd),n}};function Hd(i,t){return i.distance-t.distance}function Wh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Wh(r[o],t,e,!0)}}var Pu=class Pu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Pu.prototype.isMatrix2=!0;var qh=Pu;function Du(i,t,e,n){let s=z0(n);switch(e){case du:return i*t;case Ul:return i*t/s.components*s.byteLength;case Nl:return i*t/s.components*s.byteLength;case Hs:return i*t*2/s.components*s.byteLength;case Ol:return i*t*2/s.components*s.byteLength;case pu:return i*t*3/s.components*s.byteLength;case Qi:return i*t*4/s.components*s.byteLength;case Gl:return i*t*4/s.components*s.byteLength;case Ca:case ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sa:case _a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zl:case Jl:return Math.max(i,16)*Math.max(t,8)/4;case kl:case Vl:return Math.max(i,8)*Math.max(t,8)/2;case Yl:case Xl:case Wl:case ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Kl:case Da:case Zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $l:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case tA:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case eA:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case nA:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case iA:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case sA:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case rA:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case oA:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case aA:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case cA:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case lA:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case AA:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case hA:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case uA:case fA:case dA:return Math.ceil(i/4)*Math.ceil(t/4)*16;case pA:case gA:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ia:case mA:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function z0(i){switch(i){case Kn:case Au:return{byteLength:1,components:1};case po:case hu:case Fi:return{byteLength:2,components:1};case Ll:case Hl:return{byteLength:2,components:4};case Pi:case Ql:case On:return{byteLength:4,components:1};case uu:case fu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Yp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function K0(i){let t=new WeakMap;function e(c,l){let A=c.array,h=c.usage,u=A.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,A,h),c.onUploadCallback();let g;if(A instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&A instanceof Float16Array)g=i.HALF_FLOAT;else if(A instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(A instanceof Int16Array)g=i.SHORT;else if(A instanceof Uint32Array)g=i.UNSIGNED_INT;else if(A instanceof Int32Array)g=i.INT;else if(A instanceof Int8Array)g=i.BYTE;else if(A instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(A instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+A);return{buffer:f,type:g,bytesPerElement:A.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,A){let h=l.array,u=l.updateRanges;if(i.bindBuffer(A,c),u.length===0)i.bufferSubData(A,0,h);else{u.sort(s);let f=0;for(let g=1;g<u.length;g++){let w=u[f],p=u[g];p.start<=w.start+w.count+1?w.count=Math.max(w.count,p.start+p.count-w.start):(++f,u[f]=p)}u.length=f+1;for(let g=0,w=u.length;g<w;g++){let p=u[g];i.bufferSubData(A,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=t.get(c);(!h||h.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let A=t.get(c);if(A===void 0)t.set(c,e(c,l));else if(A.version<c.version){if(A.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(A.buffer,c,l),A.version=c.version}}return{get:r,remove:o,update:a}}var W0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,q0=`#ifdef USE_ALPHAHASH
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
#endif`,Z0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,j0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ew=`#ifdef USE_AOMAP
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
#endif`,nw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,iw=`#ifdef USE_BATCHING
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
#endif`,sw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ow=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,aw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cw=`#ifdef USE_IRIDESCENCE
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
#endif`,lw=`#ifdef USE_BUMPMAP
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
#endif`,Aw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,uw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ww=`#define PI 3.141592653589793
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
} // validated`,Ew=`vec3 transformedNormal = objectNormal;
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
#endif`,Mw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cw="gl_FragColor = linearToOutputTexel( gl_FragColor );",yw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sw=`#ifdef USE_ENVMAP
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
#endif`,_w=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Dw=`#ifdef USE_ENVMAP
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
#endif`,Iw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bw=`#ifdef USE_ENVMAP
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
#endif`,Tw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qw=`#ifdef USE_GRADIENTMAP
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
}`,Lw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Uw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nw=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ow=`#ifdef USE_ANISOTROPY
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
#endif`,Gw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jw=`PhysicalMaterial material;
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
#endif`,Yw=`uniform sampler2D dfgLUT;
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
}`,Xw=`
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
#endif`,Kw=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ww=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qw=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Zw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$w=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,iE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sE=`#if defined( USE_POINTS_UV )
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
#endif`,rE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,oE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,aE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cE=`#if defined( USE_MORPHCOLORS )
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
#endif`,lE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,AE=`#ifdef USE_MORPHTARGETS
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
#endif`,hE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mE=`#ifdef USE_NORMALMAP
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
#endif`,wE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,EE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ME=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,BE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,CE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,SE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_E=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,DE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,IE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,TE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,RE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,PE=`float getShadowMask() {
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
}`,FE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,QE=`#ifdef USE_SKINNING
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
#endif`,LE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,HE=`#ifdef USE_SKINNING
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
#endif`,UE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,NE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,OE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,GE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kE=`#ifdef USE_TRANSMISSION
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
#endif`,zE=`#ifdef USE_TRANSMISSION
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
#endif`,VE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,JE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,YE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,KE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,WE=`uniform sampler2D t2D;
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
}`,qE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ZE=`uniform float backgroundBlurriness;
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
}`,jE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$E=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tM=`#include <common>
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
}`,eM=`#if DEPTH_PACKING == 3200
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
}`,nM=`#define DISTANCE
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
}`,iM=`#define DISTANCE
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
}`,sM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oM=`uniform float scale;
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
}`,aM=`uniform vec3 diffuse;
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
}`,cM=`#include <common>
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
}`,lM=`uniform vec3 diffuse;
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
}`,AM=`#define LAMBERT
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
}`,hM=`#define LAMBERT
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
}`,uM=`#define MATCAP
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
}`,fM=`#define MATCAP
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
}`,dM=`#define NORMAL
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
}`,pM=`#define NORMAL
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
}`,gM=`#define PHONG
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
}`,mM=`#define PHONG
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
}`,wM=`#define STANDARD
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
}`,EM=`#define STANDARD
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
}`,MM=`#define TOON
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
}`,xM=`#define TOON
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
}`,BM=`uniform float size;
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
}`,vM=`uniform vec3 diffuse;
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
}`,CM=`#include <common>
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
}`,yM=`uniform vec3 color;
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
}`,SM=`uniform float rotation;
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
}`,_M=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:W0,alphahash_pars_fragment:q0,alphamap_fragment:Z0,alphamap_pars_fragment:j0,alphatest_fragment:$0,alphatest_pars_fragment:tw,aomap_fragment:ew,aomap_pars_fragment:nw,batching_pars_vertex:iw,batching_vertex:sw,begin_vertex:rw,beginnormal_vertex:ow,bsdfs:aw,iridescence_fragment:cw,bumpmap_pars_fragment:lw,clipping_planes_fragment:Aw,clipping_planes_pars_fragment:hw,clipping_planes_pars_vertex:uw,clipping_planes_vertex:fw,color_fragment:dw,color_pars_fragment:pw,color_pars_vertex:gw,color_vertex:mw,common:ww,defaultnormal_vertex:Ew,displacementmap_pars_vertex:Mw,displacementmap_vertex:xw,emissivemap_fragment:Bw,emissivemap_pars_fragment:vw,colorspace_fragment:Cw,colorspace_pars_fragment:yw,envmap_fragment:Sw,envmap_common_pars_fragment:_w,envmap_pars_fragment:Dw,envmap_pars_vertex:Iw,envmap_physical_pars_fragment:Ow,envmap_vertex:bw,fog_vertex:Tw,fog_pars_vertex:Rw,fog_fragment:Pw,fog_pars_fragment:Fw,gradientmap_pars_fragment:Qw,lightmap_pars_fragment:Lw,lights_lambert_fragment:Hw,lights_lambert_pars_fragment:Uw,lights_pars_begin:Nw,lights_toon_fragment:Gw,lights_toon_pars_fragment:kw,lights_phong_fragment:zw,lights_phong_pars_fragment:Vw,lights_physical_fragment:Jw,lights_physical_pars_fragment:Yw,lights_fragment_begin:Xw,lights_fragment_maps:Kw,lights_fragment_end:Ww,lightprobes_pars_fragment:qw,logdepthbuf_fragment:Zw,logdepthbuf_pars_fragment:jw,logdepthbuf_pars_vertex:$w,logdepthbuf_vertex:tE,map_fragment:eE,map_pars_fragment:nE,map_particle_fragment:iE,map_particle_pars_fragment:sE,metalnessmap_fragment:rE,metalnessmap_pars_fragment:oE,morphinstance_vertex:aE,morphcolor_vertex:cE,morphnormal_vertex:lE,morphtarget_pars_vertex:AE,morphtarget_vertex:hE,normal_fragment_begin:uE,normal_fragment_maps:fE,normal_pars_fragment:dE,normal_pars_vertex:pE,normal_vertex:gE,normalmap_pars_fragment:mE,clearcoat_normal_fragment_begin:wE,clearcoat_normal_fragment_maps:EE,clearcoat_pars_fragment:ME,iridescence_pars_fragment:xE,opaque_fragment:BE,packing:vE,premultiplied_alpha_fragment:CE,project_vertex:yE,dithering_fragment:SE,dithering_pars_fragment:_E,roughnessmap_fragment:DE,roughnessmap_pars_fragment:IE,shadowmap_pars_fragment:bE,shadowmap_pars_vertex:TE,shadowmap_vertex:RE,shadowmask_pars_fragment:PE,skinbase_vertex:FE,skinning_pars_vertex:QE,skinning_vertex:LE,skinnormal_vertex:HE,specularmap_fragment:UE,specularmap_pars_fragment:NE,tonemapping_fragment:OE,tonemapping_pars_fragment:GE,transmission_fragment:kE,transmission_pars_fragment:zE,uv_pars_fragment:VE,uv_pars_vertex:JE,uv_vertex:YE,worldpos_vertex:XE,background_vert:KE,background_frag:WE,backgroundCube_vert:qE,backgroundCube_frag:ZE,cube_vert:jE,cube_frag:$E,depth_vert:tM,depth_frag:eM,distance_vert:nM,distance_frag:iM,equirect_vert:sM,equirect_frag:rM,linedashed_vert:oM,linedashed_frag:aM,meshbasic_vert:cM,meshbasic_frag:lM,meshlambert_vert:AM,meshlambert_frag:hM,meshmatcap_vert:uM,meshmatcap_frag:fM,meshnormal_vert:dM,meshnormal_frag:pM,meshphong_vert:gM,meshphong_frag:mM,meshphysical_vert:wM,meshphysical_frag:EM,meshtoon_vert:MM,meshtoon_frag:xM,points_vert:BM,points_frag:vM,shadow_vert:CM,shadow_frag:yM,sprite_vert:SM,sprite_frag:_M},Qa=class extends ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new oa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qi(5,5,5),r=new Xn({name:"CubemapFromEquirect",uniforms:ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bn,blending:cr});r.uniforms.tEquirect.value=e;let o=new Gt(s,r),a=e.minFilter;return e.minFilter===Ar&&(e.minFilter=Un),new Ao(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},BA=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ao(1,10,null),this._boxMesh=new Gt(new qi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ms||t.mapping===Ls?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function vA(i,t,e){return new Qa(i,{minFilter:Ar,generateMipmaps:t,type:Fi,colorSpace:qo,depthBuffer:e})}function mo(i,t,e){return new Xn({name:i,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:Bn,blending:cr,depthTest:!1,depthWrite:!1})}function yp(i){return mo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Sp(i){return mo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var DM=256,_p=256,IM=512,Lu=class{constructor(t){this._cubeMapGenerator=new BA(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ta(6/r),16),DM),a=Math.min(2*o,_p),c=2/a,l=2/o,A=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=vA(o,!1,!1),n.texture.minFilter=Un);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=bM());let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(A*A),u.level.value=Math.log2(h.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*A/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ms||t.mapping===Ls?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ta(s),_p),IM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=vA(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function bM(){return mo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _t={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},ns={basic:{uniforms:Tn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:Tn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new It(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:Tn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:Tn([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:Tn([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new It(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:Tn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:Tn([_t.points,_t.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:Tn([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:Tn([_t.common,_t.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:Tn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:Tn([_t.sprite,_t.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:Tn([_t.common,_t.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:Tn([_t.lights,_t.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};ns.physical={uniforms:Tn([ns.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var MA={r:0,b:0,g:0},TM=new me,Xp=new te;Xp.set(-1,0,0,0,1,0,0,0,1);function RM(i,t,e,n,s,r){let o=new It(0),a=s===!0?0:1,c,l,A=null,h=0,u=null,f=new WeakMap,g=null;function w(S){let B=S.isScene===!0?S.background:null;if(B&&B.isTexture){let m=B.mapping;(m===ms||m===Ls||m===Ba||m===va)&&S.backgroundBlurriness>0&&B.isPMREMTexture===!1?B=p(S):B=t.get(B)}return B}function p(S){let B=S.background,m=f.get(S);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(S,m));let v=S.backgroundBlurriness;if(m.texture!==B||m.version!==B.pmremVersion||m.blurriness!==v){let I=B.image;if(!(I&&(B.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new Lu(i)),m.renderTarget=g.fromTexture(B,v,m.renderTarget),m.texture!==B&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),B.addEventListener("dispose",m.onTextureDispose),m.texture=B),m.version=B.pmremVersion,m.blurriness=v}return m.renderTarget.texture}function d(S){let B=!1,m=w(S);m===null?M(o,a):m&&m.isColor&&(M(m,1),B=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||B)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(S,B){let m=w(B);m&&m.isCubeTexture?(l===void 0&&(l=new Gt(new qi(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:ur(ns.backgroundCube.uniforms),vertexShader:ns.backgroundCube.vertexShader,fragmentShader:ns.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(v,I,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=B.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(TM.makeRotationFromEuler(B.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Xp),l.material.toneMapped=xe.getTransfer(m.colorSpace)!==Re,(A!==m||h!==m.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,A=m,h=m.version,u=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(c===void 0&&(c=new Gt(new Zi(2,2),new Xn({name:"BackgroundMaterial",uniforms:ur(ns.background.uniforms),vertexShader:ns.background.vertexShader,fragmentShader:ns.background.fragmentShader,side:Qs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=m,c.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,c.material.toneMapped=xe.getTransfer(m.colorSpace)!==Re,m.matrixAutoUpdate===!0&&m.updateMatrix(),c.material.uniforms.uvTransform.value.copy(m.matrix),(A!==m||h!==m.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,A=m,h=m.version,u=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function M(S,B){S.getRGB(MA,yu(i)),e.buffers.color.setClear(MA.r,MA.g,MA.b,B,r)}function x(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(S,B=1){o.set(S),a=B,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,M(o,a)},render:d,addToRenderList:E,dispose:x}}function PM(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(b,R,T,L,G){let W=!1,Q=h(b,L,T,R);r!==Q&&(r=Q,l(r.object)),W=f(b,L,T,G),W&&g(b,L,T,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,x(b,R,T,L),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function A(b){return i.deleteVertexArray(b)}function h(b,R,T,L){let G=L.wireframe===!0,W=n[R.id];W===void 0&&(W={},n[R.id]=W);let Q=b.isInstancedMesh===!0?b.id:0,N=W[Q];N===void 0&&(N={},W[Q]=N);let O=N[T.id];O===void 0&&(O={},N[T.id]=O);let q=O[G];return q===void 0&&(q=u(c()),O[G]=q),q}function u(b){let R=[],T=[],L=[];for(let G=0;G<e;G++)R[G]=0,T[G]=0,L[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:T,attributeDivisors:L,object:b,attributes:{},index:null}}function f(b,R,T,L){let G=r.attributes,W=R.attributes,Q=0,N=T.getAttributes();for(let O in N)if(N[O].location>=0){let nt=G[O],ut=W[O];if(ut===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(ut=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(ut=b.instanceColor)),nt===void 0||nt.attribute!==ut||ut&&nt.data!==ut.data)return!0;Q++}return r.attributesNum!==Q||r.index!==L}function g(b,R,T,L){let G={},W=R.attributes,Q=0,N=T.getAttributes();for(let O in N)if(N[O].location>=0){let nt=W[O];nt===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(nt=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(nt=b.instanceColor));let ut={};ut.attribute=nt,nt&&nt.data&&(ut.data=nt.data),G[O]=ut,Q++}r.attributes=G,r.attributesNum=Q,r.index=L}function w(){let b=r.newAttributes;for(let R=0,T=b.length;R<T;R++)b[R]=0}function p(b){d(b,0)}function d(b,R){let T=r.newAttributes,L=r.enabledAttributes,G=r.attributeDivisors;T[b]=1,L[b]===0&&(i.enableVertexAttribArray(b),L[b]=1),G[b]!==R&&(i.vertexAttribDivisor(b,R),G[b]=R)}function E(){let b=r.newAttributes,R=r.enabledAttributes;for(let T=0,L=R.length;T<L;T++)R[T]!==b[T]&&(i.disableVertexAttribArray(T),R[T]=0)}function M(b,R,T,L,G,W,Q){Q===!0?i.vertexAttribIPointer(b,R,T,G,W):i.vertexAttribPointer(b,R,T,L,G,W)}function x(b,R,T,L){w();let G=L.attributes,W=T.getAttributes(),Q=R.defaultAttributeValues;for(let N in W){let O=W[N];if(O.location>=0){let q=G[N];if(q===void 0&&(N==="instanceMatrix"&&b.instanceMatrix&&(q=b.instanceMatrix),N==="instanceColor"&&b.instanceColor&&(q=b.instanceColor)),q!==void 0){let nt=q.normalized,ut=q.itemSize,St=t.get(q);if(St===void 0)continue;let J=St.buffer,lt=St.type,vt=St.bytesPerElement,Ft=lt===i.INT||lt===i.UNSIGNED_INT||q.gpuType===Ql;if(q.isInterleavedBufferAttribute){let at=q.data,Ot=at.isInterleavedBuffer===!0?at.stride:at.itemSize,Ce=q.offset;if(at.isInstancedInterleavedBuffer||at.isInstancedBufferAttribute){for(let Ht=0;Ht<O.locationSize;Ht++)d(O.location+Ht,at.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Ht=0;Ht<O.locationSize;Ht++)p(O.location+Ht);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Ht=0;Ht<O.locationSize;Ht++)M(O.location+Ht,ut/O.locationSize,lt,nt,Ot*vt,(Ce+ut/O.locationSize*Ht)*vt,Ft)}else{if(q.isInstancedBufferAttribute){for(let at=0;at<O.locationSize;at++)d(O.location+at,q.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let at=0;at<O.locationSize;at++)p(O.location+at);i.bindBuffer(i.ARRAY_BUFFER,J);for(let at=0;at<O.locationSize;at++)M(O.location+at,ut/O.locationSize,lt,nt,ut*vt,ut/O.locationSize*at*vt,Ft)}}else if(Q!==void 0){let nt=Q[N];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(O.location,nt);break;case 3:i.vertexAttrib3fv(O.location,nt);break;case 4:i.vertexAttrib4fv(O.location,nt);break;default:i.vertexAttrib1fv(O.location,nt)}}}}E()}function S(){I();for(let b in n){let R=n[b];for(let T in R){let L=R[T];for(let G in L){let W=L[G];for(let Q in W)A(W[Q].object),delete W[Q];delete L[G]}}delete n[b]}}function B(b){if(n[b.id]===void 0)return;let R=n[b.id];for(let T in R){let L=R[T];for(let G in L){let W=L[G];for(let Q in W)A(W[Q].object),delete W[Q];delete L[G]}}delete n[b.id]}function m(b){for(let R in n){let T=n[R];for(let L in T){let G=T[L];if(G[b.id]===void 0)continue;let W=G[b.id];for(let Q in W)A(W[Q].object),delete W[Q];delete G[b.id]}}}function v(b){for(let R in n){let T=n[R],L=b.isInstancedMesh===!0?b.id:0,G=T[L];if(G!==void 0){for(let W in G){let Q=G[W];for(let N in Q)A(Q[N].object),delete Q[N];delete G[W]}delete T[L],Object.keys(T).length===0&&delete n[R]}}}function I(){_(),o=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:_,dispose:S,releaseStatesOfGeometry:B,releaseStatesOfObject:v,releaseStatesOfProgram:m,initAttributes:w,enableAttribute:p,disableUnusedAttributes:E}}function FM(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,A){A!==0&&(i.drawArraysInstanced(n,c,l,A),e.update(l,n,A))}function a(c,l,A){if(A===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,A);let u=0;for(let f=0;f<A;f++)u+=l[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function QM(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==Qi&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let v=m===Fi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Kn&&m!==On&&!v&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",A=c(l);A!==l&&(Kt("WebGLRenderer:",l,"not supported, using",A,"instead."),l=A);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),B=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:w,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:E,maxVaryings:M,maxFragmentUniforms:x,maxSamples:S,samples:B}}function LM(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ii,a=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||n!==0||s;return s=u,n=h.length,f},this.beginShadows=function(){r=!0,A(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=A(h,u,0)},this.setState=function(h,u,f){let g=h.clippingPlanes,w=h.clipIntersection,p=h.clipShadows,d=i.get(h);if(!s||g===null||g.length===0||r&&!p)r?A(null):l();else{let E=r?0:n,M=E*4,x=d.clippingState||null;c.value=x,x=A(g,u,M,f);for(let S=0;S!==M;++S)x[S]=e[S];d.clippingState=x,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function A(h,u,f,g){let w=h!==null?h.length:0,p=null;if(w!==0){if(p=c.value,g!==!0||p===null){let d=f+w*4,E=u.matrixWorldInverse;a.getNormalMatrix(E),(p===null||p.length<d)&&(p=new Float32Array(d));for(let M=0,x=f;M!==w;++M,x+=4)o.copy(h[M]).applyMatrix4(E,a),o.normal.toArray(p,x),p[x+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,p}}var Dp=256,HM=3,UM=20,Kp=256,Wp=16,NM=3,OM=new F,GM=new It,CA=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new BA(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=OM}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),A=this._getSourceTarget(!0);e>0&&(A.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,w=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,w===null&&(t.background=c.getClearColor(GM));let p=new Ao(n,s,A);return p.position.copy(a),p.update(c,t),c.autoClear=h,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=g,t.background=w,e>0&&(A.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Dp,Ta(t))}_fromTexture(t,e){t.mapping===ms||t.mapping===Ls?this._setSize(t.image.length===0?Dp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=vA(t,!1,!1),n=Math.log2(t)-HM;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=vA(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=kM(),this._integrationMaterial=zM());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Wp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-NM)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Kp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=VM());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function kM(){return mo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kp}u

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
	`)}function zM(){return mo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wp}},`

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
	`)}function VM(){return mo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${UM}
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
	`)}function JM(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Ba||f===va)if(t.has(u)){let g=t.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let w=new Qa(g.height);return w.fromEquirectangularTexture(i,u),t.set(u,w),u.addEventListener("dispose",l),a(w.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===Ba||f===va,w=f===ms||f===Ls;if(g||w){let p=e.get(u),d=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new CA(i)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let E=u.image;return g&&E&&E.height>0||w&&E&&c(E)?(n===null&&(n=new CA(i)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",A),p.texture):null}}}return u}function a(u,f){return f===Ba?u.mapping=ms:f===va&&(u.mapping=Ls),u}function c(u){let f=0,g=6;for(let w=0;w<g;w++)u[w]!==void 0&&f++;return f===g}function l(u){let f=u.target;f.removeEventListener("dispose",l);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function A(u){let f=u.target;f.removeEventListener("dispose",A);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function YM(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Yi("WebGLRenderer: "+n+" extension not supported."),s}}}function XM(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let w=r.get(g);w&&(t.remove(w),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,w){return s[w.id]!==void 0||(w.addEventListener("dispose",a),s[w.id]=new WeakRef(w),o.register(w,w.id,w),e.memory.geometries++),w}function A(g){let w=g.attributes;for(let p in w)t.update(w[p],i.ARRAY_BUFFER)}function h(g){let w=g.index,p=g.attributes.position,d=0;if(p===void 0)return;let E=w!==null?w.count:p.count-1,M=p.count>=65535?no:eo,x=new M(Math.ceil(E/3)*6,1),S=x.array;if(w!==null){let m=w.array;d=w.version;for(let v=0,I=0;v<E;v+=3){let _=m[v+0],b=m[v+1],R=m[v+2];S[I++]=_,S[I++]=b,S[I++]=b,S[I++]=R,S[I++]=R,S[I++]=_}}else{d=p.version;for(let m=0,v=0;m<E;m+=3){let I=m+0,_=m+1,b=m+2;S[v++]=I,S[v++]=_,S[v++]=_,S[v++]=b,S[v++]=b,S[v++]=I}}x.version=d;let B=r.get(g);B&&t.remove(B),r.set(g,x)}function u(g){let w=r.get(g);if(w){let p=g.index;p!==null&&w.version<p.version&&h(g)}else h(g);return r.get(g)}function f(){for(let g in s){let w=s[g].deref();w!==void 0&&c(w)}}return{get:l,update:A,getWireframeAttribute:u,dispose:f}}function KM(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,u){i.drawElements(n,u,r,h*o),e.update(u,n,1)}function l(h,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,h*o,f),e.update(u,n,f))}function A(h,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,h,0,f);let w=0;for(let p=0;p<f;p++)w+=u[p];e.update(w,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=A}function WM(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Xt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function qM(i,t,e){let n=new WeakMap,s=new Qe;function r(o,a,c){let l=o.morphTargetInfluences,A=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=A!==void 0?A.length:0,u=n.get(a);if(u===void 0||u.count!==h){let I=function(){m.dispose(),n.delete(a),a.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,w=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),w===!0&&(M=3);let x=a.attributes.position.count*M,S=1;x>t.maxTextureSize&&(S=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let B=new Float32Array(x*S*4*h),m=new ta(B,x,S,h);m.type=On,m.needsUpdate=!0;let v=M*4;for(let _=0;_<h;_++){let b=p[_],R=d[_],T=E[_],L=x*S*4*_;for(let G=0;G<b.count;G++){let W=G*v;f===!0&&(s.fromBufferAttribute(b,G),B[L+W+0]=s.x,B[L+W+1]=s.y,B[L+W+2]=s.z,B[L+W+3]=0),g===!0&&(s.fromBufferAttribute(R,G),B[L+W+4]=s.x,B[L+W+5]=s.y,B[L+W+6]=s.z,B[L+W+7]=0),w===!0&&(s.fromBufferAttribute(T,G),B[L+W+8]=s.x,B[L+W+9]=s.y,B[L+W+10]=s.z,B[L+W+11]=T.itemSize===4?s.w:1)}}u={count:h,texture:m,size:new xt(x,S)},n.set(a,u),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let w=0;w<l.length;w++)f+=l[w];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function ZM(i,t,e,n,s){let r=new WeakMap;function o(l){let A=s.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==A&&(t.update(u),r.set(u,A)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==A&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,A))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==A&&(f.update(),r.set(f,A))}return u}function a(){r=new WeakMap}function c(l){let A=l.target;A.removeEventListener("dispose",c),n.releaseStatesOfObject(A),e.remove(A.instanceMatrix),A.instanceColor!==null&&e.remove(A.instanceColor)}return{update:o,dispose:a}}var jM={[nu]:"LINEAR_TONE_MAPPING",[iu]:"REINHARD_TONE_MAPPING",[su]:"CINEON_TONE_MAPPING",[xa]:"ACES_FILMIC_TONE_MAPPING",[ou]:"AGX_TONE_MAPPING",[au]:"NEUTRAL_TONE_MAPPING",[ru]:"CUSTOM_TONE_MAPPING"};function $M(i,t,e,n,s,r){let o=new ni(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,A=new De;A.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),A.setAttribute("uv",new Wt([0,2,0,0,2,0],2));let h=new wl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Gt(A,h),f=new wa(-1,1,1,-1,0,1),g=null,w=null,p=!1,d,E=null,M=[],x=!1,S=performance.now();this.setSize=function(B,m){o.setSize(B,m),a!==null&&a.setSize(B,m),c!==null&&c.setSize(B,m);for(let v=0;v<M.length;v++){let I=M[v];I.setSize&&I.setSize(B,m)}},this.setEffects=function(B){M=B,x=M.length>0&&M[0].isRenderPass===!0;let m=o.width,v=o.height;M.length>0&&a===null&&(a=new ni(m,v,{type:Fi,depthBuffer:!1,stencilBuffer:!1}),c=new ni(m,v,{type:Fi,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&M.some(_=>_.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&l===null&&(l=new ps(m,v),r===!0&&(l.format=ts,l.type=hr)),o.dispose(),o.depthTexture=I?l:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let _=0;_<M.length;_++){let b=M[_];b.setSize&&b.setSize(m,v),I&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(l)}},this.begin=function(B,m){if(p||B.toneMapping===$i&&M.length===0)return!1;if(E=m,m!==null){let v=m.width,I=m.height;(o.width!==v||o.height!==I)&&this.setSize(v,I)}return x===!1&&B.setRenderTarget(o),d=B.toneMapping,B.toneMapping=$i,!0},this.hasRenderPass=function(){return x},this.end=function(B){B.toneMapping=d,p=!0;let m=performance.now(),v=(m-S)/1e3;S=m;let I=o,_=a;for(let b=0;b<M.length;b++){let R=M[b];R.enabled!==!1&&(R.render(B,_,I,v),R.needsSwap!==!1&&(I=_,_=_===a?c:a))}if(g!==B.outputColorSpace||w!==B.toneMapping){g=B.outputColorSpace,w=B.toneMapping,h.defines={},xe.getTransfer(g)===Re&&(h.defines.SRGB_TRANSFER="");let b=jM[w];b&&(h.defines[b]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=I.texture,B.setRenderTarget(E),B.render(u,f),E=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),A.dispose(),h.dispose()}}var qp=new Nn,Zp=new ps(1,1),jp=new aa(1),$p=new ta,tg=new cl,eg=new oa,Ip=[],bp=[],Tp=new Float32Array(16),Rp=new Float32Array(9),Pp=new Float32Array(4);function wo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ip[s];if(r===void 0&&(r=new Float32Array(s),Ip[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function dn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function pn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function SA(i,t){let e=bp[t];e===void 0&&(e=new Int32Array(t),bp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function tx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;i.uniform2fv(this.addr,t),pn(e,t)}}function nx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(dn(e,t))return;i.uniform3fv(this.addr,t),pn(e,t)}}function ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;i.uniform4fv(this.addr,t),pn(e,t)}}function sx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,n))return;Pp.set(n),i.uniformMatrix2fv(this.addr,!1,Pp),pn(e,n)}}function rx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,n))return;Rp.set(n),i.uniformMatrix3fv(this.addr,!1,Rp),pn(e,n)}}function ox(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,n))return;Tp.set(n),i.uniformMatrix4fv(this.addr,!1,Tp),pn(e,n)}}function ax(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;i.uniform2iv(this.addr,t),pn(e,t)}}function lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;i.uniform3iv(this.addr,t),pn(e,t)}}function Ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;i.uniform4iv(this.addr,t),pn(e,t)}}function hx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;i.uniform2uiv(this.addr,t),pn(e,t)}}function fx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;i.uniform3uiv(this.addr,t),pn(e,t)}}function dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;i.uniform4uiv(this.addr,t),pn(e,t)}}function _A(i){return i.version===0&&(i.compareFunction=wu,i.needsUpdate=!0),i}function px(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=_A(Zp):r=qp,e.setTexture2D(t||r,s)}function gx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||tg,s)}function mx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=_A(jp):r=eg,e.setTextureCube(t||r,s)}function wx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||$p,s)}function Ex(i){switch(i){case 5126:return tx;case 35664:return ex;case 35665:return nx;case 35666:return ix;case 35674:return sx;case 35675:return rx;case 35676:return ox;case 5124:case 35670:return ax;case 35667:case 35671:return cx;case 35668:case 35672:return lx;case 35669:case 35673:return Ax;case 5125:return hx;case 36294:return ux;case 36295:return fx;case 36296:return dx;case 35678:case 36198:case 36298:case 36306:case 35682:return px;case 35679:case 36299:case 36307:return gx;case 35680:case 36300:case 36308:case 36293:return mx;case 36289:case 36303:case 36311:case 36292:return wx}}function Mx(i,t){i.uniform1fv(this.addr,t)}function xx(i,t){let e=wo(t,this.size,2);i.uniform2fv(this.addr,e)}function Bx(i,t){let e=wo(t,this.size,3);i.uniform3fv(this.addr,e)}function vx(i,t){let e=wo(t,this.size,4);i.uniform4fv(this.addr,e)}function Cx(i,t){let e=wo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function yx(i,t){let e=wo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Sx(i,t){let e=wo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function _x(i,t){i.uniform1iv(this.addr,t)}function Dx(i,t){i.uniform2iv(this.addr,t)}function Ix(i,t){i.uniform3iv(this.addr,t)}function bx(i,t){i.uniform4iv(this.addr,t)}function Tx(i,t){i.uniform1uiv(this.addr,t)}function Rx(i,t){i.uniform2uiv(this.addr,t)}function Px(i,t){i.uniform3uiv(this.addr,t)}function Fx(i,t){i.uniform4uiv(this.addr,t)}function Qx(i,t,e){let n=this.cache,s=t.length,r=SA(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=_A(Zp):o=qp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Lx(i,t,e){let n=this.cache,s=t.length,r=SA(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||tg,r[o])}function Hx(i,t,e){let n=this.cache,s=t.length,r=SA(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=_A(jp):o=eg;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Ux(i,t,e){let n=this.cache,s=t.length,r=SA(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||$p,r[o])}function Nx(i){switch(i){case 5126:return Mx;case 35664:return xx;case 35665:return Bx;case 35666:return vx;case 35674:return Cx;case 35675:return yx;case 35676:return Sx;case 5124:case 35670:return _x;case 35667:case 35671:return Dx;case 35668:case 35672:return Ix;case 35669:case 35673:return bx;case 5125:return Tx;case 36294:return Rx;case 36295:return Px;case 36296:return Fx;case 35678:case 36198:case 36298:case 36306:case 35682:return Qx;case 35679:case 36299:case 36307:return Lx;case 35680:case 36300:case 36308:case 36293:return Hx;case 36289:case 36303:case 36311:case 36292:return Ux}}var Hu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ex(e.type)}},Uu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Nx(e.type)}},Nu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Fu=/(\w+)(\])?(\[|\.)?/g;function Fp(i,t){i.seq.push(t),i.map[t.id]=t}function Ox(i,t,e){let n=i.name,s=n.length;for(Fu.lastIndex=0;;){let r=Fu.exec(n),o=Fu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Fp(e,l===void 0?new Hu(a,i,t):new Uu(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Nu(a),Fp(e,h)),e=h}}}var go=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);Ox(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Qp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Gx=37297,kx=0;function zx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Lp=new te;function Vx(i){xe._getMatrix(Lp,xe.workingColorSpace,i);let t=`mat3( ${Lp.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case Zo:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Hp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+zx(i.getShaderSource(t),a)}else return r}function Jx(i,t){let e=Vx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Yx={[nu]:"Linear",[iu]:"Reinhard",[su]:"Cineon",[xa]:"ACESFilmic",[ou]:"AgX",[au]:"Neutral",[ru]:"Custom"};function Xx(i,t){let e=Yx[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var xA=new F;function Kx(){xe.getLuminanceCoefficients(xA);let i=xA.x.toFixed(4),t=xA.y.toFixed(4),e=xA.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fa).join(`
`)}function qx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Zx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Fa(i){return i!==""}function Up(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Np(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var jx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ou(i){return i.replace(jx,$x)}function $x(i,t){let e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ou(e)}var tB=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Op(i){return i.replace(tB,eB)}function eB(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var nB={[ar]:"SHADOWMAP_TYPE_PCF",[ho]:"SHADOWMAP_TYPE_VSM"};function iB(i){return nB[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var sB={[Ls]:"ENVMAP_MODE_REFRACTION"};function rB(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":sB[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var oB={[Pl]:"ENVMAP_BLENDING_MULTIPLY",[rp]:"ENVMAP_BLENDING_MIX",[op]:"ENVMAP_BLENDING_ADD"};function aB(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":oB[i.combine]||"ENVMAP_BLENDING_NONE"}function cB(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=iB(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",A=rB(e),h=aB(e),u=Wx(e),f=qx(r),g=s.createProgram(),w,p,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(w=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Fa).join(`
`),w.length>0&&(w+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Fa).join(`
`),p.length>0&&(p+=`
`)):(w=[Gp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+A:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fa).join(`
`),p=[Gp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+A:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$i?"#define TONE_MAPPING":"",e.toneMapping!==$i?le.tonemapping_pars_fragment:"",e.toneMapping!==$i?Xx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,Jx("linearToOutputTexel",e.outputColorSpace),Kx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fa).join(`
`)),o=Ou(o),o=Up(o,e),o=Np(o,e),a=Ou(a),a=Up(a,e),a=Np(a,e),o=Op(o),a=Op(a),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,w=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,p=["#define varying in",e.glslVersion===Mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let E=d+w+o,M=d+p+a,x=Qp(s,s.VERTEX_SHADER,E),S=Qp(s,s.FRAGMENT_SHADER,M);s.attachShader(g,x),s.attachShader(g,S),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function B(_){if(i.debug.checkShaderErrors){let b=s.getProgramInfoLog(g)||"",R=s.getShaderInfoLog(x)||"",T=s.getShaderInfoLog(S)||"",L=b.trim(),G=R.trim(),W=T.trim(),Q=!0,N=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,x,S);else{let O=Hp(s,x,"vertex"),q=Hp(s,S,"fragment");Xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+_.name+`
Material Type: `+_.type+`

Program Info Log: `+L+`
`+O+`
`+q)}else L!==""?Kt("WebGLProgram: Program Info Log:",L):(G===""||W==="")&&(N=!1);N&&(_.diagnostics={runnable:Q,programLog:L,vertexShader:{log:G,prefix:w},fragmentShader:{log:W,prefix:p}})}s.deleteShader(x),s.deleteShader(S),m=new go(s,g),v=Zx(s,g)}let m;this.getUniforms=function(){return m===void 0&&B(this),m};let v;this.getAttributes=function(){return v===void 0&&B(this),v};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,Gx)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=kx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=S,this}var lB=0,Gu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ku(t),e.set(t,n)),n}},ku=class{constructor(t){this.id=lB++,this.code=t,this.usedTimes=0}};function AB(i){return i===Hs||i===Da||i===Ia}function hB(i,t,e,n,s,r){let o=new jr,a=new Gu,c=new Set,l=[],A=new Map,h=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return c.add(m),m===0?"uv":`uv${m}`}function g(m,v,I,_,b,R){let T=_.fog,L=b.geometry,G=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?_.environment:null,W=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,Q=t.get(m.envMap||G,W),N=u[m.type],O=n.precision;m.precision!==null&&(O=n.getMaxPrecision(m.precision),O!==m.precision&&Kt("WebGLProgram.getParameters:",m.precision,"not supported, using",O,"instead."));let q=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,nt=q!==void 0?q.length:0,ut=0;L.morphAttributes.position!==void 0&&(ut=1),L.morphAttributes.normal!==void 0&&(ut=2),L.morphAttributes.color!==void 0&&(ut=3);let St,J,lt,vt;if(N){let yt=ns[N];St=yt.vertexShader,J=yt.fragmentShader}else{St=m.vertexShader,J=m.fragmentShader;let yt=a.getVertexShaderStage(m),ue=a.getFragmentShaderStage(m);a.update(m,yt,ue),lt=yt.id,vt=ue.id}let Ft=i.getRenderTarget(),at=i.state.buffers.depth.getReversed(),Ot=b.isInstancedMesh===!0,Ce=b.isBatchedMesh===!0,Ht=!!m.map,ye=!!m.matcap,Yt=!!Q,pe=Yt&&Q.isPMREMTexture===!0,en=!!m.aoMap,He=!!m.lightMap,oi=!!m.bumpMap&&m.wireframe===!1,Ve=!!m.normalMap,Bi=!!m.displacementMap,En=!!m.emissiveMap,$n=!!m.metalnessMap,ai=!!m.roughnessMap,ci=m.anisotropy>0,U=m.clearcoat>0,li=m.diffuseRoughness>0,Je=m.dispersion>0,Ye=m.retroreflectivity>0,gt=m.iridescence>0,hn=m.sheen>0,qt=m.transmission>0,se=ci&&!!m.anisotropyMap,D=U&&!!m.clearcoatMap,C=U&&!!m.clearcoatNormalMap,k=U&&!!m.clearcoatRoughnessMap,st=li&&!!m.diffuseRoughnessMap,tt=gt&&!!m.iridescenceMap,ft=gt&&!!m.iridescenceThicknessMap,mt=hn&&!!m.sheenColorMap,j=hn&&!!m.sheenRoughnessMap,$=!!m.specularMap,dt=!!m.specularColorMap,Pt=!!m.specularIntensityMap,P=qt&&!!m.transmissionMap,Z=qt&&!!m.thicknessMap,rt=!!m.gradientMap,ht=!!m.alphaMap,Bt=m.alphaTest>0,Ct=!!m.alphaHash,Zt=!!m.extensions,ot=$i;m.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(ot=i.toneMapping);let he=pe?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,Nt={shaderID:N,shaderType:m.type,shaderName:m.name,vertexShader:St,fragmentShader:J,defines:m.defines,customVertexShaderID:lt,customFragmentShaderID:vt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:O,batching:Ce,batchingColor:Ce&&b._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&b.instanceColor!==null,instancingMorph:Ot&&b.morphTexture!==null,outputColorSpace:Ft===null?i.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Ht,matcap:ye,envMap:Yt,envMapMode:Yt&&Q.mapping,envMapPMREM:pe,envMapMaxLod:pe?he.length-1:null,envMapSize:pe?he[0].width:null,aoMap:en,lightMap:He,bumpMap:oi,normalMap:Ve,displacementMap:Bi,emissiveMap:En,normalMapObjectSpace:Ve&&m.normalMapType===lp,normalMapTangentSpace:Ve&&m.normalMapType===ba,packedNormalMap:Ve&&m.normalMapType===ba&&AB(m.normalMap.format),metalnessMap:$n,roughnessMap:ai,anisotropy:ci,anisotropyMap:se,clearcoat:U,clearcoatMap:D,clearcoatNormalMap:C,clearcoatRoughnessMap:k,diffuseRoughness:li,diffuseRoughnessMap:st,dispersion:Je,retroreflection:Ye,iridescence:gt,iridescenceMap:tt,iridescenceThicknessMap:ft,sheen:hn,sheenColorMap:mt,sheenRoughnessMap:j,specularMap:$,specularColorMap:dt,specularIntensityMap:Pt,transmission:qt,transmissionMap:P,thicknessMap:Z,gradientMap:rt,opaque:m.transparent===!1&&m.blending===uo&&m.alphaToCoverage===!1,alphaMap:ht,alphaTest:Bt,alphaHash:Ct,combine:m.combine,mapUv:Ht&&f(m.map.channel),aoMapUv:en&&f(m.aoMap.channel),lightMapUv:He&&f(m.lightMap.channel),bumpMapUv:oi&&f(m.bumpMap.channel),normalMapUv:Ve&&f(m.normalMap.channel),displacementMapUv:Bi&&f(m.displacementMap.channel),emissiveMapUv:En&&f(m.emissiveMap.channel),metalnessMapUv:$n&&f(m.metalnessMap.channel),roughnessMapUv:ai&&f(m.roughnessMap.channel),anisotropyMapUv:se&&f(m.anisotropyMap.channel),clearcoatMapUv:D&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:C&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(m.sheenRoughnessMap.channel),specularMapUv:$&&f(m.specularMap.channel),specularColorMapUv:dt&&f(m.specularColorMap.channel),specularIntensityMapUv:Pt&&f(m.specularIntensityMap.channel),transmissionMapUv:P&&f(m.transmissionMap.channel),thicknessMapUv:Z&&f(m.thicknessMap.channel),alphaMapUv:ht&&f(m.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Ve||ci),vertexNormals:!!L.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!L.attributes.uv&&(Ht||ht),fog:!!T,useFog:m.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||L.attributes.normal===void 0&&Ve===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:at,skinning:b.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:ut,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(yt=>yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:Ht&&m.map.isVideoTexture===!0&&xe.getTransfer(m.map.colorSpace)===Re,decodeVideoTextureEmissive:En&&m.emissiveMap.isVideoTexture===!0&&xe.getTransfer(m.emissiveMap.colorSpace)===Re,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===nn,flipSided:m.side===Bn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Zt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&m.extensions.multiDraw===!0||Ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Nt.vertexUv1s=c.has(1),Nt.vertexUv2s=c.has(2),Nt.vertexUv3s=c.has(3),c.clear(),Nt}function w(m){let v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(let I in m.defines)v.push(I),v.push(m.defines[I]);return m.isRawShaderMaterial===!1&&(p(v,m),d(v,m)),v.push(m.customProgramCacheKey),v.join()}function p(m,v){m.push(v.precision),m.push(v.outputColorSpace),m.push(v.envMapMode),m.push(v.envMapPMREM),m.push(v.envMapMaxLod),m.push(v.envMapSize),m.push(v.mapUv),m.push(v.alphaMapUv),m.push(v.lightMapUv),m.push(v.aoMapUv),m.push(v.bumpMapUv),m.push(v.normalMapUv),m.push(v.displacementMapUv),m.push(v.emissiveMapUv),m.push(v.metalnessMapUv),m.push(v.roughnessMapUv),m.push(v.anisotropyMapUv),m.push(v.clearcoatMapUv),m.push(v.clearcoatNormalMapUv),m.push(v.clearcoatRoughnessMapUv),m.push(v.diffuseRoughnessMapUv),m.push(v.iridescenceMapUv),m.push(v.iridescenceThicknessMapUv),m.push(v.sheenColorMapUv),m.push(v.sheenRoughnessMapUv),m.push(v.specularMapUv),m.push(v.specularColorMapUv),m.push(v.specularIntensityMapUv),m.push(v.transmissionMapUv),m.push(v.thicknessMapUv),m.push(v.combine),m.push(v.fogExp2),m.push(v.sizeAttenuation),m.push(v.morphTargetsCount),m.push(v.numSunLights),m.push(v.numDirLights),m.push(v.numPointLights),m.push(v.numSpotLights),m.push(v.numSpotLightMaps),m.push(v.numHemiLights),m.push(v.numRectAreaLights),m.push(v.numSunLightShadows),m.push(v.numDirLightShadows),m.push(v.numPointLightShadows),m.push(v.numSpotLightShadows),m.push(v.numSpotLightShadowsWithMaps),m.push(v.numLightProbeGrids),m.push(v.shadowMapType),m.push(v.toneMapping),m.push(v.numClippingPlanes),m.push(v.numClipIntersection),m.push(v.depthPacking)}function d(m,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function E(m){let v=u[m.type],I;if(v){let _=ns[v];I=Bp.clone(_.uniforms)}else I=m.uniforms;return I}function M(m,v){let I=A.get(v);return I!==void 0?++I.usedTimes:(I=new cB(i,v,m,s),l.push(I),A.set(v,I)),I}function x(m){if(--m.usedTimes===0){let v=l.indexOf(m);l[v]=l[l.length-1],l.pop(),A.delete(m.cacheKey),m.destroy()}}function S(m){a.remove(m)}function B(){a.dispose()}return{getParameters:g,getProgramCacheKey:w,getUniforms:E,acquireProgram:M,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:B}}function uB(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function fB(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function kp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function zp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,g,w,p,d){let E=i[t];return E===void 0?(E={id:u.id,object:u,geometry:f,material:g,materialVariant:o(u),groupOrder:w,renderOrder:u.renderOrder,z:p,group:d},i[t]=E):(E.id=u.id,E.object=u,E.geometry=f,E.material=g,E.materialVariant=o(u),E.groupOrder=w,E.renderOrder=u.renderOrder,E.z=p,E.group=d),t++,E}function c(u,f,g,w,p,d,E){E.reversedDepth===!0&&(p=-p);let M=a(u,f,g,w,p,d);g.transmission>0?n.push(M):g.transparent===!0?s.push(M):e.push(M)}function l(u,f,g,w,p,d){let E=a(u,f,g,w,p,d);g.transmission>0?n.unshift(E):g.transparent===!0?s.unshift(E):e.unshift(E)}function A(u,f){e.length>1&&e.sort(u||fB),n.length>1&&n.sort(f||kp),s.length>1&&s.sort(f||kp)}function h(){for(let u=t,f=i.length;u<f;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:A}}function dB(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new zp,i.set(n,[o])):s>=r.length?(o=new zp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function pB(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new It};break;case"SpotLight":e={position:new F,direction:new F,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function gB(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var mB=0;function wB(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function EB(i){let t=new pB,e=gB(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new me,o=new me;function a(l){let A=0,h=0,u=0,f=0,g=0,w=0,p=0,d=0,E=0,M=0,x=0,S=0,B=0,m=0,v=0,I=0;l.sort(wB);for(let b=0,R=l.length;b<R;b++){let T=l[b],L=T.color,G=T.intensity,W=T.distance,Q=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===Hs?Q=T.shadow.map.texture:Q=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)A+=L.r*G,h+=L.g*G,u+=L.b*G;else if(T.isSunLight){let N=t.get(T);if(N.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let O=T.shadow,q=e.get(T);q.shadowIntensity=O.intensity,q.shadowBias=O.bias,q.shadowNormalBias=O.normalBias,q.shadowRadius=O.radius,q.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[g]=q,n.sunShadowMap[g]=Q;let nt=O.getViewportCount();for(let ut=0;ut<nt;ut++)n.sunShadowMatrix[w+ut]=O.getMatrix(ut),n.sunShadowCascade[w+ut]=O._cascadeData[ut];w+=nt,g++}n.sun[f]=N,f++}else if(T.isDirectionalLight){let N=t.get(T);if(N.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let O=T.shadow,q=e.get(T);q.shadowIntensity=O.intensity,q.shadowBias=O.bias,q.shadowNormalBias=O.normalBias,q.shadowRadius=O.radius,q.shadowMapSize=O.mapSize,n.directionalShadow[p]=q,n.directionalShadowMap[p]=Q,n.directionalShadowMatrix[p]=T.shadow.matrix,S++}n.directional[p]=N,p++}else if(T.isSpotLight){let N=t.get(T);N.position.setFromMatrixPosition(T.matrixWorld),N.color.copy(L).multiplyScalar(G),N.distance=W,N.coneCos=Math.cos(T.angle),N.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),N.decay=T.decay,n.spot[E]=N;let O=T.shadow;if(T.map&&(n.spotLightMap[v]=T.map,v++,O.updateMatrices(T),T.castShadow&&I++),n.spotLightMatrix[E]=O.matrix,T.castShadow){let q=e.get(T);q.shadowIntensity=O.intensity,q.shadowBias=O.bias,q.shadowNormalBias=O.normalBias,q.shadowRadius=O.radius,q.shadowMapSize=O.mapSize,n.spotShadow[E]=q,n.spotShadowMap[E]=Q,m++}E++}else if(T.isRectAreaLight){let N=t.get(T);N.color.copy(L).multiplyScalar(G),N.halfWidth.set(T.width*.5,0,0),N.halfHeight.set(0,T.height*.5,0),n.rectArea[M]=N,M++}else if(T.isPointLight){let N=t.get(T);if(N.color.copy(T.color).multiplyScalar(T.intensity),N.distance=T.distance,N.decay=T.decay,T.castShadow){let O=T.shadow,q=e.get(T);q.shadowIntensity=O.intensity,q.shadowBias=O.bias,q.shadowNormalBias=O.normalBias,q.shadowRadius=O.radius,q.shadowMapSize=O.mapSize,q.shadowCameraNear=O.camera.near,q.shadowCameraFar=O.camera.far,n.pointShadow[d]=q,n.pointShadowMap[d]=Q,n.pointShadowMatrix[d]=T.shadow.matrix,B++}n.point[d]=N,d++}else if(T.isHemisphereLight){let N=t.get(T);N.skyColor.copy(T.color).multiplyScalar(G),N.groundColor.copy(T.groundColor).multiplyScalar(G),n.hemi[x]=N,x++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=A,n.ambient[1]=h,n.ambient[2]=u;let _=n.hash;(_.sunLength!==f||_.directionalLength!==p||_.pointLength!==d||_.spotLength!==E||_.rectAreaLength!==M||_.hemiLength!==x||_.numSunShadows!==g||_.numDirectionalShadows!==S||_.numPointShadows!==B||_.numSpotShadows!==m||_.numSpotMaps!==v)&&(n.sun.length=f,n.directional.length=p,n.spot.length=E,n.rectArea.length=M,n.point.length=d,n.hemi.length=x,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=w,n.sunShadowCascade.length=w,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=B,n.pointShadowMap.length=B,n.pointShadowMatrix.length=B,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+v-I,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=I,_.sunLength=f,_.directionalLength=p,_.pointLength=d,_.spotLength=E,_.rectAreaLength=M,_.hemiLength=x,_.numSunShadows=g,_.numDirectionalShadows=S,_.numPointShadows=B,_.numSpotShadows=m,_.numSpotMaps=v,n.version=mB++)}function c(l,A){let h=0,u=0,f=0,g=0,w=0,p=0,d=A.matrixWorldInverse;for(let E=0,M=l.length;E<M;E++){let x=l[E];if(x.isSunLight){let S=n.sun[h];S.direction.setFromMatrixPosition(x.matrixWorld),S.direction.transformDirection(d),h++}else if(x.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(d),u++}else if(x.isSpotLight){let S=n.spot[g];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(d),S.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(d),g++}else if(x.isRectAreaLight){let S=n.rectArea[w];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(d),o.identity(),r.copy(x.matrixWorld),r.premultiply(d),o.extractRotation(r),S.halfWidth.set(x.width*.5,0,0),S.halfHeight.set(0,x.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),w++}else if(x.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(d),f++}else if(x.isHemisphereLight){let S=n.hemi[p];S.direction.setFromMatrixPosition(x.matrixWorld),S.direction.transformDirection(d),p++}}}return{setup:a,setupView:c,state:n}}function Vp(i){let t=new EB(i),e=[],n=[],s=[];function r(h){A.camera=h,e.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){n.push(h)}function c(){t.setup(e),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function l(h){t.setupView(e,h)}let A={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:A,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function MB(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Vp(i),t.set(s,[a])):r>=o.length?(a=new Vp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var xB=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,BB=`uniform sampler2D shadow_pass;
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
}`,vB=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],CB=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Jp=new me,Pa=new F,Qu=new F;function yB(i,t,e){let n=new Ts,s=new xt,r=new xt,o=new Qe,a=new El,c=new Ml,l={},A=e.maxTextureSize,h={[Qs]:Bn,[Bn]:Qs,[nn]:nn},u=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:xB,fragmentShader:BB}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new De;g.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new Gt(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ar;let d=this.type;this.render=function(B,m,v){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||B.length===0)return;this.type===Od&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ar);let I=i.getRenderTarget(),_=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),R=i.state;R.setBlending(cr),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let T=d!==this.type;T&&m.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(G=>G.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,G=B.length;L<G;L++){let W=B[L],Q=W.shadow;if(Q===void 0){Kt("WebGLShadowMap:",W,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let N=Q.getFrameExtents();s.multiply(N),r.copy(Q.mapSize),(s.x>A||s.y>A)&&(s.x>A&&(r.x=Math.floor(A/N.x),s.x=r.x*N.x,Q.mapSize.x=r.x),s.y>A&&(r.y=Math.floor(A/N.y),s.y=r.y*N.y,Q.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=O,Q.map===null||T===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===ho){if(W.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new ni(s.x,s.y,{format:Hs,type:Fi,minFilter:Un,magFilter:Un,generateMipmaps:!1}),Q.map.texture.name=W.name+".shadowMap",Q.map.depthTexture=new ps(s.x,s.y,On),Q.map.depthTexture.name=W.name+".shadowMapDepth",Q.map.depthTexture.format=Xi,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Xe,Q.map.depthTexture.magFilter=Xe}else W.isPointLight?(Q.map=new Qa(s.x),Q.map.depthTexture=new aa(s.x,Pi)):(Q.map=new ni(s.x,s.y),Q.map.depthTexture=new ps(s.x,s.y,Pi)),Q.map.depthTexture.name=W.name+".shadowMap",Q.map.depthTexture.format=Xi,this.type===ar?(Q.map.depthTexture.compareFunction=O?mu:gu,Q.map.depthTexture.minFilter=Un,Q.map.depthTexture.magFilter=Un):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Xe,Q.map.depthTexture.magFilter=Xe);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==s.x||Q.map.height!==s.y)&&Q.map.setSize(s.x,s.y);let q=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();W.isPointLight!==!0&&Q.updateMatrices(W,v);let nt=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:v.layers;for(let ut=0;ut<q;ut++){let St=Q.getCamera(ut);if(W.isPointLight){let J=Q.camera,lt=Q.matrix,vt=W.distance||J.far;vt!==J.far&&(J.far=vt,J.updateProjectionMatrix()),Pa.setFromMatrixPosition(W.matrixWorld),J.position.copy(Pa),Qu.copy(J.position),Qu.add(vB[ut]),J.up.copy(CB[ut]),J.lookAt(Qu),J.updateMatrixWorld(),lt.makeTranslation(-Pa.x,-Pa.y,-Pa.z),Jp.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(Jp,J.coordinateSystem,J.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)i.setRenderTarget(Q.map,ut),i.clear();else{ut===0&&(i.setRenderTarget(Q.map),i.clear());let J=Q.getViewport(ut);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),R.viewport(o)}n=Q.getFrustum(ut),x(m,v,St,W,nt,this.type)}Q.isPointLightShadow!==!0&&this.type===ho&&E(Q,v),Q.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(I,_,b)};function E(B,m){let v=t.update(w);u.defines.VSM_SAMPLES!==B.blurSamples&&(u.defines.VSM_SAMPLES=B.blurSamples,f.defines.VSM_SAMPLES=B.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),B.mapPass===null?B.mapPass=new ni(s.x,s.y,{format:Hs,type:Fi}):(B.mapPass.width!==B.map.width||B.mapPass.height!==B.map.height)&&B.mapPass.setSize(B.map.width,B.map.height),u.uniforms.shadow_pass.value=B.map.depthTexture,u.uniforms.resolution.value.set(B.map.width,B.map.height),u.uniforms.radius.value=B.radius,i.setRenderTarget(B.mapPass),i.clear(),i.renderBufferDirect(m,null,v,u,w,null),f.uniforms.shadow_pass.value=B.mapPass.texture,f.uniforms.resolution.value.set(B.map.width,B.map.height),f.uniforms.radius.value=B.radius,i.setRenderTarget(B.map),i.clear(),i.renderBufferDirect(m,null,v,f,w,null)}function M(B,m,v,I){let _=null,b=v.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(b!==void 0)_=b;else if(_=v.isPointLight===!0?c:a,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let R=_.uuid,T=m.uuid,L=l[R];L===void 0&&(L={},l[R]=L);let G=L[T];G===void 0&&(G=_.clone(),L[T]=G,m.addEventListener("dispose",S)),_=G}if(_.visible=m.visible,_.wireframe=m.wireframe,I===ho?_.side=m.shadowSide!==null?m.shadowSide:m.side:_.side=m.shadowSide!==null?m.shadowSide:h[m.side],_.alphaMap=m.alphaMap,_.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,_.map=m.map,_.clipShadows=m.clipShadows,_.clippingPlanes=m.clippingPlanes,_.clipIntersection=m.clipIntersection,_.displacementMap=m.displacementMap,_.displacementScale=m.displacementScale,_.displacementBias=m.displacementBias,_.wireframeLinewidth=m.wireframeLinewidth,_.linewidth=m.linewidth,v.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let R=i.properties.get(_);R.light=v}return _}function x(B,m,v,I,_,b){if(B.visible===!1)return;if(B.layers.test(_)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&b===ho)&&(!B.frustumCulled||B.intersectsFrustum(n))){B.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,B.matrixWorld);let L=t.update(B),G=B.material;if(Array.isArray(G)){let W=L.groups;for(let Q=0,N=W.length;Q<N;Q++){let O=W[Q],q=G[O.materialIndex];if(q&&q.visible){let nt=M(B,q,I,b);B.onBeforeShadow(i,B,m,v,L,nt,O),i.renderBufferDirect(v,null,L,nt,B,O),B.onAfterShadow(i,B,m,v,L,nt,O)}}}else if(G.visible){let W=M(B,G,I,b);B.onBeforeShadow(i,B,m,v,L,W,null),i.renderBufferDirect(v,null,L,W,B,null),B.onAfterShadow(i,B,m,v,L,W,null)}}let T=B.children;for(let L=0,G=T.length;L<G;L++)x(T[L],m,v,I,_,b)}function S(B){B.target.removeEventListener("dispose",S);for(let v in l){let I=l[v],_=B.target.uuid;_ in I&&(I[_].dispose(),delete I[_])}}}function SB(i,t){function e(){let P=!1,Z=new Qe,rt=null,ht=new Qe(0,0,0,0);return{setMask:function(Bt){rt!==Bt&&!P&&(i.colorMask(Bt,Bt,Bt,Bt),rt=Bt)},setLocked:function(Bt){P=Bt},setClear:function(Bt,Ct,Zt,ot,he){he===!0&&(Bt*=ot,Ct*=ot,Zt*=ot),Z.set(Bt,Ct,Zt,ot),ht.equals(Z)===!1&&(i.clearColor(Bt,Ct,Zt,ot),ht.copy(Z))},reset:function(){P=!1,rt=null,ht.set(-1,0,0,0)}}}function n(){let P=!1,Z=!1,rt=null,ht=null,Bt=null;return{setReversed:function(Ct){if(Z!==Ct){let Zt=t.get("EXT_clip_control");Ct?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),Z=Ct;let ot=Bt;Bt=null,this.setClear(ot)}},getReversed:function(){return Z},setTest:function(Ct){Ct?at(i.DEPTH_TEST):Ot(i.DEPTH_TEST)},setMask:function(Ct){rt!==Ct&&!P&&(i.depthMask(Ct),rt=Ct)},setFunc:function(Ct){if(Z&&(Ct=Ep[Ct]),ht!==Ct){switch(Ct){case qc:i.depthFunc(i.NEVER);break;case Zc:i.depthFunc(i.ALWAYS);break;case jc:i.depthFunc(i.LESS);break;case Xr:i.depthFunc(i.LEQUAL);break;case $c:i.depthFunc(i.EQUAL);break;case tl:i.depthFunc(i.GEQUAL);break;case el:i.depthFunc(i.GREATER);break;case nl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=Ct}},setLocked:function(Ct){P=Ct},setClear:function(Ct){Bt!==Ct&&(Bt=Ct,Z&&(Ct=1-Ct),i.clearDepth(Ct))},reset:function(){P=!1,rt=null,ht=null,Bt=null,Z=!1}}}function s(){let P=!1,Z=null,rt=null,ht=null,Bt=null,Ct=null,Zt=null,ot=null,he=null;return{setTest:function(Nt){P||(Nt?at(i.STENCIL_TEST):Ot(i.STENCIL_TEST))},setMask:function(Nt){Z!==Nt&&!P&&(i.stencilMask(Nt),Z=Nt)},setFunc:function(Nt,yt,ue){(rt!==Nt||ht!==yt||Bt!==ue)&&(i.stencilFunc(Nt,yt,ue),rt=Nt,ht=yt,Bt=ue)},setOp:function(Nt,yt,ue){(Ct!==Nt||Zt!==yt||ot!==ue)&&(i.stencilOp(Nt,yt,ue),Ct=Nt,Zt=yt,ot=ue)},setLocked:function(Nt){P=Nt},setClear:function(Nt){he!==Nt&&(i.clearStencil(Nt),he=Nt)},reset:function(){P=!1,Z=null,rt=null,ht=null,Bt=null,Ct=null,Zt=null,ot=null,he=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,A={},h={},u={},f=new WeakMap,g=[],w=null,p=!1,d=null,E=null,M=null,x=null,S=null,B=null,m=null,v=new It(0,0,0),I=0,_=!1,b=null,R=null,T=null,L=null,G=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,N=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(O)[1]),Q=N>=1):O.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),Q=N>=2);let q=null,nt={},ut=i.getParameter(i.SCISSOR_BOX),St=i.getParameter(i.VIEWPORT),J=new Qe().fromArray(ut),lt=new Qe().fromArray(St);function vt(P,Z,rt,ht){let Bt=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(P,Ct),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<rt;Zt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,Bt):i.texImage2D(Z+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Bt);return Ct}let Ft={};Ft[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ft[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ft[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),at(i.DEPTH_TEST),o.setFunc(Xr),Ve(!1),Bi(Zh),at(i.CULL_FACE),He(cr);function at(P){A[P]!==!0&&(i.enable(P),A[P]=!0)}function Ot(P){A[P]!==!1&&(i.disable(P),A[P]=!1)}function Ce(P,Z){return P===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Z&&u[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),u[i.DRAW_FRAMEBUFFER]=Z,u[i.READ_FRAMEBUFFER]=Z,!0):u[P]===Z?!1:(i.bindFramebuffer(P,Z),u[P]=Z,!0)}function Ht(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),u[P]||null}function ye(P,Z){let rt=g,ht=!1;if(P){rt=f.get(Z),rt===void 0&&(rt=[],f.set(Z,rt));let Bt=P.textures;if(rt.length!==Bt.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,Zt=Bt.length;Ct<Zt;Ct++)rt[Ct]=i.COLOR_ATTACHMENT0+Ct;rt.length=Bt.length,ht=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,ht=!0);ht&&i.drawBuffers(rt)}function Yt(P){return w!==P?(i.useProgram(P),w=P,!0):!1}let pe={[lr]:i.FUNC_ADD,[kd]:i.FUNC_SUBTRACT,[zd]:i.FUNC_REVERSE_SUBTRACT};pe[Vd]=i.MIN,pe[Jd]=i.MAX;let en={[Yd]:i.ZERO,[Xd]:i.ONE,[Kd]:i.SRC_COLOR,[tu]:i.SRC_ALPHA,[tp]:i.SRC_ALPHA_SATURATE,[jd]:i.DST_COLOR,[qd]:i.DST_ALPHA,[Wd]:i.ONE_MINUS_SRC_COLOR,[eu]:i.ONE_MINUS_SRC_ALPHA,[$d]:i.ONE_MINUS_DST_COLOR,[Zd]:i.ONE_MINUS_DST_ALPHA,[ep]:i.CONSTANT_COLOR,[np]:i.ONE_MINUS_CONSTANT_COLOR,[ip]:i.CONSTANT_ALPHA,[sp]:i.ONE_MINUS_CONSTANT_ALPHA};function He(P,Z,rt,ht,Bt,Ct,Zt,ot,he,Nt){if(P===cr){p===!0&&(Ot(i.BLEND),p=!1);return}if(p===!1&&(at(i.BLEND),p=!0),P!==Gd){if(P!==d||Nt!==_){if((E!==lr||S!==lr)&&(i.blendEquation(i.FUNC_ADD),E=lr,S=lr),Nt)switch(P){case uo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fo:i.blendFunc(i.ONE,i.ONE);break;case jh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $h:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xt("WebGLState: Invalid blending: ",P);break}else switch(P){case uo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case jh:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $h:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",P);break}M=null,x=null,B=null,m=null,v.set(0,0,0),I=0,d=P,_=Nt}return}Bt=Bt||Z,Ct=Ct||rt,Zt=Zt||ht,(Z!==E||Bt!==S)&&(i.blendEquationSeparate(pe[Z],pe[Bt]),E=Z,S=Bt),(rt!==M||ht!==x||Ct!==B||Zt!==m)&&(i.blendFuncSeparate(en[rt],en[ht],en[Ct],en[Zt]),M=rt,x=ht,B=Ct,m=Zt),(ot.equals(v)===!1||he!==I)&&(i.blendColor(ot.r,ot.g,ot.b,he),v.copy(ot),I=he),d=P,_=!1}function oi(P,Z){P.side===nn?Ot(i.CULL_FACE):at(i.CULL_FACE);let rt=P.side===Bn;Z&&(rt=!rt),Ve(rt),P.blending===uo&&P.transparent===!1?He(cr):He(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let ht=P.stencilWrite;a.setTest(ht),ht&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),$n(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):Ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(P){b!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),b=P)}function Bi(P){P!==Ud?(at(i.CULL_FACE),P!==R&&(P===Zh?i.cullFace(i.BACK):P===Nd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ot(i.CULL_FACE),R=P}function En(P){P!==T&&(Q&&i.lineWidth(P),T=P)}function $n(P,Z,rt){P?(at(i.POLYGON_OFFSET_FILL),(L!==Z||G!==rt)&&(L=Z,G=rt,o.getReversed()&&(Z=-Z,rt=-rt),i.polygonOffset(Z,rt))):Ot(i.POLYGON_OFFSET_FILL)}function ai(P){P?at(i.SCISSOR_TEST):Ot(i.SCISSOR_TEST)}function ci(P){P===void 0&&(P=i.TEXTURE0+W-1),q!==P&&(i.activeTexture(P),q=P)}function U(P,Z,rt){rt===void 0&&(q===null?rt=i.TEXTURE0+W-1:rt=q);let ht=nt[rt];ht===void 0&&(ht={type:void 0,texture:void 0},nt[rt]=ht),(ht.type!==P||ht.texture!==Z)&&(q!==rt&&(i.activeTexture(rt),q=rt),i.bindTexture(P,Z||Ft[P]),ht.type=P,ht.texture=Z)}function li(){let P=nt[q];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Je(){try{i.compressedTexImage2D(...arguments)}catch(P){Xt("WebGLState:",P)}}function Ye(){try{i.compressedTexImage3D(...arguments)}catch(P){Xt("WebGLState:",P)}}function gt(){try{i.texSubImage2D(...arguments)}catch(P){Xt("WebGLState:",P)}}function hn(){try{i.texSubImage3D(...arguments)}catch(P){Xt("WebGLState:",P)}}function qt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Xt("WebGLState:",P)}}function se(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Xt("WebGLState:",P)}}function D(){try{i.texStorage2D(...arguments)}catch(P){Xt("WebGLState:",P)}}function C(){try{i.texStorage3D(...arguments)}catch(P){Xt("WebGLState:",P)}}function k(){try{i.texImage2D(...arguments)}catch(P){Xt("WebGLState:",P)}}function st(){try{i.texImage3D(...arguments)}catch(P){Xt("WebGLState:",P)}}function tt(P){return h[P]!==void 0?h[P]:i.getParameter(P)}function ft(P,Z){h[P]!==Z&&(i.pixelStorei(P,Z),h[P]=Z)}function mt(P){J.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),J.copy(P))}function j(P){lt.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),lt.copy(P))}function $(P,Z){let rt=l.get(Z);rt===void 0&&(rt=new WeakMap,l.set(Z,rt));let ht=rt.get(P);ht===void 0&&(ht=i.getUniformBlockIndex(Z,P.name),i.uniformBlockBinding(Z,ht,ht),rt.set(P,ht))}function dt(P,Z,rt){let Bt=l.get(Z).get(P);c[Bt]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Bt,rt),c[Bt]=rt)}function Pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),A={},h={},q=null,nt={},u={},c={},f=new WeakMap,g=[],w=null,p=!1,d=null,E=null,M=null,x=null,S=null,B=null,m=null,v=new It(0,0,0),I=0,_=!1,b=null,R=null,T=null,L=null,G=null,J.set(0,0,i.canvas.width,i.canvas.height),lt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:at,disable:Ot,bindFramebuffer:Ce,getBoundFramebuffer:Ht,drawBuffers:ye,useProgram:Yt,setBlending:He,setMaterial:oi,setFlipSided:Ve,setCullFace:Bi,setLineWidth:En,setPolygonOffset:$n,setScissorTest:ai,activeTexture:ci,bindTexture:U,unbindTexture:li,compressedTexImage2D:Je,compressedTexImage3D:Ye,texImage2D:k,texImage3D:st,pixelStorei:ft,getParameter:tt,updateUBOMapping:$,uniformBlockBinding:dt,texStorage2D:D,texStorage3D:C,texSubImage2D:gt,texSubImage3D:hn,compressedTexSubImage2D:qt,compressedTexSubImage3D:se,scissor:mt,viewport:j,reset:Pt}}function _B(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xt,A=new WeakMap,h=new Set,u,f=new WeakMap,g=new Set,w=new FinalizationRegistry(D=>g.delete(D)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(D,C){return p?new OffscreenCanvas(D,C):jo("canvas")}function E(D,C,k){let st=1,tt=se(D);if((tt.width>k||tt.height>k)&&(st=k/Math.max(tt.width,tt.height)),st<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ft=Math.floor(st*tt.width),mt=Math.floor(st*tt.height);u===void 0&&(u=d(ft,mt));let j=C?d(ft,mt):u;return j.width=ft,j.height=mt,j.getContext("2d").drawImage(D,0,0,ft,mt),Kt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ft+"x"+mt+")."),j}else return"data"in D&&Kt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),D;return D}function M(D){return D.type===On&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function x(D){i.generateMipmap(D)}function S(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function B(D,C,k,st,tt,ft=!1){if(D!==null){if(i[D]!==void 0)return i[D];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let mt;st&&(mt=t.get("EXT_texture_norm16"),mt||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=C;if(C===i.RED&&(k===i.FLOAT&&(j=i.R32F),k===i.HALF_FLOAT&&(j=i.R16F),k===i.UNSIGNED_BYTE&&(j=i.R8),k===i.UNSIGNED_SHORT&&mt&&(j=mt.R16_EXT),k===i.SHORT&&mt&&(j=mt.R16_SNORM_EXT)),C===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.R8UI),k===i.UNSIGNED_SHORT&&(j=i.R16UI),k===i.UNSIGNED_INT&&(j=i.R32UI),k===i.BYTE&&(j=i.R8I),k===i.SHORT&&(j=i.R16I),k===i.INT&&(j=i.R32I)),C===i.RG&&(k===i.FLOAT&&(j=i.RG32F),k===i.HALF_FLOAT&&(j=i.RG16F),k===i.UNSIGNED_BYTE&&(j=i.RG8),k===i.UNSIGNED_SHORT&&mt&&(j=mt.RG16_EXT),k===i.SHORT&&mt&&(j=mt.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.RG8UI),k===i.UNSIGNED_SHORT&&(j=i.RG16UI),k===i.UNSIGNED_INT&&(j=i.RG32UI),k===i.BYTE&&(j=i.RG8I),k===i.SHORT&&(j=i.RG16I),k===i.INT&&(j=i.RG32I)),C===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.RGB8UI),k===i.UNSIGNED_SHORT&&(j=i.RGB16UI),k===i.UNSIGNED_INT&&(j=i.RGB32UI),k===i.BYTE&&(j=i.RGB8I),k===i.SHORT&&(j=i.RGB16I),k===i.INT&&(j=i.RGB32I)),C===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),k===i.UNSIGNED_INT&&(j=i.RGBA32UI),k===i.BYTE&&(j=i.RGBA8I),k===i.SHORT&&(j=i.RGBA16I),k===i.INT&&(j=i.RGBA32I)),C===i.RGB&&(k===i.UNSIGNED_SHORT&&mt&&(j=mt.RGB16_EXT),k===i.SHORT&&mt&&(j=mt.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),C===i.RGBA){let $=ft?Zo:xe.getTransfer(tt);k===i.FLOAT&&(j=i.RGBA32F),k===i.HALF_FLOAT&&(j=i.RGBA16F),k===i.UNSIGNED_BYTE&&(j=$===Re?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&mt&&(j=mt.RGBA16_EXT),k===i.SHORT&&mt&&(j=mt.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function m(D,C){let k;return D?C===null||C===Pi||C===hr?k=i.DEPTH24_STENCIL8:C===On?k=i.DEPTH32F_STENCIL8:C===po&&(k=i.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Pi||C===hr?k=i.DEPTH_COMPONENT24:C===On?k=i.DEPTH_COMPONENT32F:C===po&&(k=i.DEPTH_COMPONENT16),k}function v(D,C){return M(D)===!0||D.isFramebufferTexture&&D.minFilter!==Xe&&D.minFilter!==Un?Math.log2(Math.max(C.width,C.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?C.mipmaps.length:1}function I(D){let C=new WeakRef(D);n.get(D).__ref=C,g.add(C),w.register(D,C,C)}function _(D){let C=n.get(D).__ref;C!==void 0&&(g.delete(C),w.unregister(C))}function b(D){T(D.target)}function R(D){L(D.target)}function T(D){D.removeEventListener("dispose",b),_(D),W(D),D.isVideoTexture&&A.delete(D),D.isHTMLTexture&&h.delete(D)}function L(D){D.removeEventListener("dispose",R),_(D),N(D)}function G(){for(let D of g){let C=D.deref();C!==void 0&&(C.isRenderTarget===!0?L(C):T(C))}g.clear(),h.clear()}function W(D){let C=n.get(D);if(C.__webglInit===void 0)return;let k=D.source,st=f.get(k);if(st){let tt=st[C.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&Q(D),Object.keys(st).length===0&&f.delete(k)}n.remove(D)}function Q(D){let C=n.get(D);i.deleteTexture(C.__webglTexture);let k=D.source,st=f.get(k);delete st[C.__cacheKey],o.memory.textures--}function N(D){let C=n.get(D);C.__depthDisposeCallback&&C.__depthDisposeCallback();let k=D.depthTexture;if(k&&k.renderTarget===D&&T(k),D.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(C.__webglFramebuffer[tt]))for(let ft=0;ft<C.__webglFramebuffer[tt].length;ft++)i.deleteFramebuffer(C.__webglFramebuffer[tt][ft]);else i.deleteFramebuffer(C.__webglFramebuffer[tt]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[tt])}else{if(Array.isArray(C.__webglFramebuffer))for(let tt=0;tt<C.__webglFramebuffer.length;tt++)i.deleteFramebuffer(C.__webglFramebuffer[tt]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let tt=0;tt<C.__webglColorRenderbuffer.length;tt++)C.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[tt]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let st=D.textures;for(let tt=0,ft=st.length;tt<ft;tt++){let mt=n.get(st[tt]);mt.__webglTexture&&(i.deleteTexture(mt.__webglTexture),o.memory.textures--),n.remove(st[tt])}n.remove(D)}let O=0;function q(){O=0}function nt(){return O}function ut(D){O=D}function St(){let D=O;return D>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,D}function J(D){let C=[];return C.push(D.wrapS),C.push(D.wrapT),C.push(D.wrapR||0),C.push(D.magFilter),C.push(D.minFilter),C.push(D.anisotropy),C.push(D.internalFormat),C.push(D.format),C.push(D.type),C.push(D.generateMipmaps),C.push(D.mipmapsAutoUpdate),C.push(D.premultiplyAlpha),C.push(D.flipY),C.push(D.unpackAlignment),C.push(D.colorSpace),C.join()}function lt(D,C){let k=n.get(D);if(D.isVideoTexture&&hn(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&k.__version!==D.version){let st=D.image;if(st===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{He(k,D,C);return}}else D.isExternalTexture&&(k.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+C)}function vt(D,C){let k=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&k.__version!==D.version){He(k,D,C);return}else D.isExternalTexture&&(k.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+C)}function Ft(D,C){let k=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&k.__version!==D.version){He(k,D,C);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+C)}function at(D,C){let k=n.get(D);if(D.version>0&&k.__version!==D.version){oi(k,D,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+C)}let Ot={[il]:i.REPEAT,[Ji]:i.CLAMP_TO_EDGE,[sl]:i.MIRRORED_REPEAT},Ce={[Xe]:i.NEAREST,[Fl]:i.NEAREST_MIPMAP_NEAREST,[lu]:i.NEAREST_MIPMAP_LINEAR,[Un]:i.LINEAR,[ap]:i.LINEAR_MIPMAP_NEAREST,[Ar]:i.LINEAR_MIPMAP_LINEAR},Ht={[hp]:i.NEVER,[wu]:i.ALWAYS,[up]:i.LESS,[gu]:i.LEQUAL,[fp]:i.EQUAL,[mu]:i.GEQUAL,[dp]:i.GREATER,[pp]:i.NOTEQUAL};function ye(D,C){let k=C.magFilter,st=C.minFilter;if(C.type===On&&C.format!==Xi&&C.format!==ts&&t.has("OES_texture_float_linear")===!1&&((k!==Xe||st!==Xe&&st!==Fl)&&Yi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Xe,st=st!==Xe&&st!==Un&&C.mipmaps.length>0?Fl:Xe),i.texParameteri(D,i.TEXTURE_WRAP_S,Ot[C.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Ot[C.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Ot[C.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Ce[k]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Ce[st]),C.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Ht[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Xe||C.minFilter!==lu&&C.minFilter!==Ar||C.type===On&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Yt(D,C){let k=!1;D.__webglInit===void 0&&(D.__webglInit=!0,C.addEventListener("dispose",b),I(C));let st=C.source,tt=f.get(st);tt===void 0&&(tt={},f.set(st,tt));let ft=J(C);if(ft!==D.__cacheKey){tt[ft]===void 0&&(tt[ft]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),tt[ft].usedTimes++;let mt=tt[D.__cacheKey];mt!==void 0&&(tt[D.__cacheKey].usedTimes--,mt.usedTimes===0&&Q(C)),D.__cacheKey=ft,D.__webglTexture=tt[ft].texture}return k}function pe(D,C,k){return Math.floor(Math.floor(D/k)/C)}function en(D,C,k,st){let ft=D.updateRanges;if(ft.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,k,st,C.data);else{ft.sort((Pt,P)=>Pt.start-P.start);let mt=0;for(let Pt=1;Pt<ft.length;Pt++){let P=ft[mt],Z=ft[Pt],rt=P.start+P.count,ht=pe(Z.start,C.width,4),Bt=pe(P.start,C.width,4);Z.start<=rt+1&&ht===Bt&&pe(Z.start+Z.count-1,C.width,4)===ht?P.count=Math.max(P.count,Z.start+Z.count-P.start):(++mt,ft[mt]=Z)}ft.length=mt+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),$=e.getParameter(i.UNPACK_SKIP_PIXELS),dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let Pt=0,P=ft.length;Pt<P;Pt++){let Z=ft[Pt],rt=Math.floor(Z.start/4),ht=Math.ceil(Z.count/4),Bt=rt%C.width,Ct=Math.floor(rt/C.width),Zt=ht,ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Bt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(i.TEXTURE_2D,0,Bt,Ct,Zt,ot,k,st,C.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,$),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt)}}function He(D,C,k){let st=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(st=i.TEXTURE_3D);let tt=Yt(D,C),ft=C.source;e.bindTexture(st,D.__webglTexture,i.TEXTURE0+k);let mt=n.get(ft);if(ft.version!==mt.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let ot=xe.getPrimaries(xe.workingColorSpace),he=C.colorSpace===ws?null:xe.getPrimaries(C.colorSpace),Nt=C.colorSpace===ws||ot===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let $=E(C.image,!1,s.maxTextureSize);$=qt(C,$);let dt=r.convert(C.format,C.colorSpace),Pt=r.convert(C.type),P=B(C.internalFormat,dt,Pt,C.normalized,C.colorSpace,C.isVideoTexture);ye(st,C);let Z,rt=C.mipmaps,ht=C.isVideoTexture!==!0,Bt=mt.__version===void 0||tt===!0,Ct=ft.dataReady,Zt=v(C,$);if(C.isDepthTexture)P=m(C.format===ts,C.type),Bt&&(ht?e.texStorage2D(i.TEXTURE_2D,1,P,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,P,$.width,$.height,0,dt,Pt,null));else if(C.isDataTexture)if(rt.length>0){ht&&Bt&&e.texStorage2D(i.TEXTURE_2D,Zt,P,rt[0].width,rt[0].height);for(let ot=0,he=rt.length;ot<he;ot++)Z=rt[ot],ht?Ct&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Z.width,Z.height,dt,Pt,Z.data):e.texImage2D(i.TEXTURE_2D,ot,P,Z.width,Z.height,0,dt,Pt,Z.data);C.generateMipmaps=!1}else ht?(Bt&&e.texStorage2D(i.TEXTURE_2D,Zt,P,$.width,$.height),Ct&&en(C,$,dt,Pt)):e.texImage2D(i.TEXTURE_2D,0,P,$.width,$.height,0,dt,Pt,$.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ht&&Bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,P,rt[0].width,rt[0].height,$.depth);for(let ot=0,he=rt.length;ot<he;ot++)if(Z=rt[ot],C.format!==Qi)if(dt!==null)if(ht){if(Ct)if(C.layerUpdates.size>0){let Nt=Du(Z.width,Z.height,C.format,C.type);for(let yt of C.layerUpdates){let ue=Z.data.subarray(yt*Nt/Z.data.BYTES_PER_ELEMENT,(yt+1)*Nt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,yt,Z.width,Z.height,1,dt,ue)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,Z.width,Z.height,$.depth,dt,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,P,Z.width,Z.height,$.depth,0,Z.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?Ct&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,Z.width,Z.height,$.depth,dt,Pt,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,P,Z.width,Z.height,$.depth,0,dt,Pt,Z.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{ht&&Bt&&e.texStorage2D(i.TEXTURE_2D,Zt,P,rt[0].width,rt[0].height);for(let ot=0,he=rt.length;ot<he;ot++)Z=rt[ot],C.format!==Qi?dt!==null?ht?Ct&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,Z.width,Z.height,dt,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,P,Z.width,Z.height,0,Z.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?Ct&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Z.width,Z.height,dt,Pt,Z.data):e.texImage2D(i.TEXTURE_2D,ot,P,Z.width,Z.height,0,dt,Pt,Z.data)}else if(C.isDataArrayTexture)if(ht){if(Bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,P,$.width,$.height,$.depth),Ct)if(C.layerUpdates.size>0){let ot=Du($.width,$.height,C.format,C.type);for(let he of C.layerUpdates){let Nt=$.data.subarray(he*ot/$.data.BYTES_PER_ELEMENT,(he+1)*ot/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,$.width,$.height,1,dt,Pt,Nt)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,dt,Pt,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,$.width,$.height,$.depth,0,dt,Pt,$.data);else if(C.isData3DTexture)ht?(Bt&&e.texStorage3D(i.TEXTURE_3D,Zt,P,$.width,$.height,$.depth),Ct&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,dt,Pt,$.data)):e.texImage3D(i.TEXTURE_3D,0,P,$.width,$.height,$.depth,0,dt,Pt,$.data);else if(C.isFramebufferTexture){if(Bt)if(ht)e.texStorage2D(i.TEXTURE_2D,Zt,P,$.width,$.height);else{let ot=$.width,he=$.height;for(let Nt=0;Nt<Zt;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,P,ot,he,0,dt,Pt,null),ot>>=1,he>>=1}}else if(C.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ot=i.canvas;if(ot.getAttribute("content")!=="drawable"&&ot.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==ot){ot.appendChild($),h.add(C),ot.onpaint=ue=>{let rn=ue.changedElements;for(let vi of h)rn.includes(vi.image)&&(vi.needsUpdate=!0)},ot.requestPaint();return}let he;try{he=ot.getElementImageDefaultSize($)}catch(ue){if(ue.name!=="InvalidStateError")throw ue;ot.requestPaint();return}let Nt=Math.ceil(he.width),yt=Math.ceil(he.height);if(Nt===0||yt===0)return;(Bt||D.__width!==Nt||D.__height!==yt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Nt,yt,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Nt,D.__height=yt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:Nt,height:yt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ht&&Bt){let ot=se(rt[0]);e.texStorage2D(i.TEXTURE_2D,Zt,P,ot.width,ot.height)}for(let ot=0,he=rt.length;ot<he;ot++)Z=rt[ot],ht?Ct&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,dt,Pt,Z):e.texImage2D(i.TEXTURE_2D,ot,P,dt,Pt,Z);C.generateMipmaps=!1}else if(ht){if(Bt){let ot=se($);e.texStorage2D(i.TEXTURE_2D,Zt,P,ot.width,ot.height)}Ct&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,Pt,$)}else e.texImage2D(i.TEXTURE_2D,0,P,dt,Pt,$);M(C)&&C.mipmapsAutoUpdate===!0&&x(st),mt.__version=ft.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function oi(D,C,k){if(C.image.length!==6)return;let st=Yt(D,C),tt=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+k);let ft=n.get(tt);if(tt.version!==ft.__version||st===!0){e.activeTexture(i.TEXTURE0+k);let mt=xe.getPrimaries(xe.workingColorSpace),j=C.colorSpace===ws?null:xe.getPrimaries(C.colorSpace),$=C.colorSpace===ws||mt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let dt=C.isCompressedTexture||C.image[0].isCompressedTexture,Pt=C.image[0]&&C.image[0].isDataTexture,P=[];for(let yt=0;yt<6;yt++)!dt&&!Pt?P[yt]=E(C.image[yt],!0,s.maxCubemapSize):P[yt]=Pt?C.image[yt].image:C.image[yt],P[yt]=qt(C,P[yt]);let Z=P[0],rt=r.convert(C.format,C.colorSpace),ht=r.convert(C.type),Bt=B(C.internalFormat,rt,ht,C.normalized,C.colorSpace),Ct=C.isVideoTexture!==!0,Zt=ft.__version===void 0||st===!0,ot=tt.dataReady,he=v(C,Z);ye(i.TEXTURE_CUBE_MAP,C);let Nt;if(C.isDepthTexture){if(Bt=m(C.format===ts,C.type),Zt)if(Ct)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Bt,Z.width,Z.height);else for(let yt=0;yt<6;yt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Bt,Z.width,Z.height,0,rt,ht,null)}else if(dt){Ct&&Zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,he,Bt,Z.width,Z.height);for(let yt=0;yt<6;yt++){Nt=P[yt].mipmaps;for(let ue=0;ue<Nt.length;ue++){let rn=Nt[ue];C.format!==Qi?rt!==null?Ct?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ue,0,0,rn.width,rn.height,rt,rn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ue,Bt,rn.width,rn.height,0,rn.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ue,0,0,rn.width,rn.height,rt,ht,rn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ue,Bt,rn.width,rn.height,0,rt,ht,rn.data)}}}else{if(Nt=C.mipmaps,Ct&&Zt){Nt.length>0&&he++;let yt=se(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,he,Bt,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(Pt){Ct?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,P[yt].width,P[yt].height,rt,ht,P[yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Bt,P[yt].width,P[yt].height,0,rt,ht,P[yt].data);for(let ue=0;ue<Nt.length;ue++){let vi=Nt[ue].image[yt].image;Ct?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ue+1,0,0,vi.width,vi.height,rt,ht,vi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ue+1,Bt,vi.width,vi.height,0,rt,ht,vi.data)}}else{Ct?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,rt,ht,P[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Bt,rt,ht,P[yt]);for(let ue=0;ue<Nt.length;ue++){let rn=Nt[ue];Ct?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ue+1,0,0,rt,ht,rn.image[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ue+1,Bt,rt,ht,rn.image[yt])}}}M(C)&&C.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),ft.__version=tt.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function Ve(D,C,k,st,tt,ft){let mt=r.convert(k.format,k.colorSpace),j=r.convert(k.type),$=B(k.internalFormat,mt,j,k.normalized,k.colorSpace),dt=n.get(C),Pt=n.get(k);if(Pt.__renderTarget=C,!dt.__hasExternalTextures){let P=Math.max(1,C.width>>ft),Z=Math.max(1,C.height>>ft);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,ft,$,P,Z,C.depth,0,mt,j,null):e.texImage2D(tt,ft,$,P,Z,0,mt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),gt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,tt,Pt.__webglTexture,0,Ye(C)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,tt,Pt.__webglTexture,ft),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Bi(D,C,k){if(i.bindRenderbuffer(i.RENDERBUFFER,D),C.depthBuffer){let st=C.depthTexture,tt=st&&st.isDepthTexture?st.type:null,ft=m(C.stencilBuffer,tt),mt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;gt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ye(C),ft,C.width,C.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ye(C),ft,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,ft,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,D)}else{let st=C.textures;for(let tt=0;tt<st.length;tt++){let ft=st[tt],mt=r.convert(ft.format,ft.colorSpace),j=r.convert(ft.type),$=B(ft.internalFormat,mt,j,ft.normalized,ft.colorSpace);gt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ye(C),$,C.width,C.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ye(C),$,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,$,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function En(D,C,k){let st=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(C.depthTexture);tt.__renderTarget=C;let ft=st?C.depthTexture.image[0]:C.depthTexture.image;(!tt.__webglTexture||ft.width!==C.width||ft.height!==C.height)&&(ft.width=C.width,ft.height=C.height,C.depthTexture.needsUpdate=!0),st?at(C.depthTexture,0):lt(C.depthTexture,0);let mt=tt.__webglTexture,j=Ye(C),$=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,dt=C.depthTexture.format===ts?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===Xi)gt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,$,mt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,dt,$,mt,0);else if(C.depthTexture.format===ts)gt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,$,mt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,dt,$,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $n(D){let C=n.get(D),k=D.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==D.depthTexture){let st=D.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),st){let tt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,st.removeEventListener("dispose",tt)};st.addEventListener("dispose",tt),C.__depthDisposeCallback=tt}C.__boundDepthTexture=st}if(D.depthTexture&&!C.__autoAllocateDepthBuffer)if(k)for(let st=0;st<6;st++)En(C.__webglFramebuffer[st],D,st);else D.texture.mipmaps.length>0?En(C.__webglFramebuffer[0],D,0):En(C.__webglFramebuffer,D,0);else if(k){C.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[st]),C.__webglDepthbuffer[st]===void 0)C.__webglDepthbuffer[st]=i.createRenderbuffer(),Bi(C.__webglDepthbuffer[st],D,!1);else{let tt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=C.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,ft)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),Bi(C.__webglDepthbuffer,D,!1);else{let tt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ai(D,C,k){let st=n.get(D);C!==void 0&&Ve(st.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&$n(D)}function ci(D){let C=D.texture,k=n.get(D),st=n.get(C);D.addEventListener("dispose",R),I(D);let tt=D.textures,ft=D.isWebGLCubeRenderTarget===!0,mt=tt.length>1;if(mt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=C.version,o.memory.textures++),ft){k.__webglFramebuffer=[];for(let j=0;j<6;j++)if(C.mipmaps.length>0){k.__webglFramebuffer[j]=[];for(let $=0;$<C.mipmaps.length;$++)k.__webglFramebuffer[j][$]=i.createFramebuffer()}else k.__webglFramebuffer[j]=i.createFramebuffer()}else{if(C.mipmaps.length>0){k.__webglFramebuffer=[];for(let j=0;j<C.mipmaps.length;j++)k.__webglFramebuffer[j]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(mt)for(let j=0,$=tt.length;j<$;j++){let dt=n.get(tt[j]);dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&gt(D)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let j=0;j<tt.length;j++){let $=tt[j];k.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[j]);let dt=r.convert($.format,$.colorSpace),Pt=r.convert($.type),P=B($.internalFormat,dt,Pt,$.normalized,$.colorSpace,D.isXRRenderTarget===!0),Z=Ye(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,P,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,k.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Bi(k.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ft){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),ye(i.TEXTURE_CUBE_MAP,C);for(let j=0;j<6;j++)if(C.mipmaps.length>0)for(let $=0;$<C.mipmaps.length;$++)Ve(k.__webglFramebuffer[j][$],D,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,$);else Ve(k.__webglFramebuffer[j],D,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);M(C)?x(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let j=0,$=tt.length;j<$;j++){let dt=tt[j],Pt=n.get(dt),P=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(P=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,Pt.__webglTexture),ye(P,dt),Ve(k.__webglFramebuffer,D,dt,i.COLOR_ATTACHMENT0+j,P,0),M(dt)&&x(P)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(j=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,st.__webglTexture),ye(j,C),C.mipmaps.length>0)for(let $=0;$<C.mipmaps.length;$++)Ve(k.__webglFramebuffer[$],D,C,i.COLOR_ATTACHMENT0,j,$);else Ve(k.__webglFramebuffer,D,C,i.COLOR_ATTACHMENT0,j,0);M(C)?x(j):C.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&$n(D)}function U(D){let C=D.textures;for(let k=0,st=C.length;k<st;k++){let tt=C[k];if(M(tt)&&tt.mipmapsAutoUpdate===!0){let ft=S(D),mt=n.get(tt).__webglTexture;e.bindTexture(ft,mt),x(ft),e.unbindTexture()}}}let li=[];function Je(D){if(D.samples>0){if(gt(D)===!1){let C=D.textures,k=D.width,st=D.height,tt=i.COLOR_BUFFER_BIT,ft=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=n.get(D),j=C.length>1;if(j)for(let dt=0;dt<C.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let dt=0;dt<C.length;dt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,mt.__webglColorRenderbuffer[dt]);let Pt=n.get(C[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pt,0)}i.blitFramebuffer(0,0,k,st,0,0,k,st,tt,i.NEAREST),c===!0&&(li.length=0,li.push(i.COLOR_ATTACHMENT0+dt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&li.push(ft),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,li))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let dt=0;dt<C.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,mt.__webglColorRenderbuffer[dt]);let Pt=n.get(C[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,Pt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&c){let C=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Ye(D){return Math.min(s.maxSamples,D.samples)}function gt(D){let C=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function hn(D){let C=o.render.frame;A.get(D)!==C&&(A.set(D,C),D.update())}function qt(D,C){let k=D.colorSpace,st=D.format,tt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||k!==qo&&k!==ws&&(xe.getTransfer(k)===Re?(st!==Qi||tt!==Kn)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",k)),C}function se(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=St,this.resetTextureUnits=q,this.getTextureUnits=nt,this.setTextureUnits=ut,this.setTexture2D=lt,this.setTexture2DArray=vt,this.setTexture3D=Ft,this.setTextureCube=at,this.rebindTextures=ai,this.setupRenderTarget=ci,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=$n,this.setupFrameBufferTexture=Ve,this.useMultisampledRTT=gt,this.dispose=G}function DB(i,t){function e(n,s=ws){let r,o=xe.getTransfer(s);if(n===Kn)return i.UNSIGNED_BYTE;if(n===Ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Hl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Au)return i.BYTE;if(n===hu)return i.SHORT;if(n===po)return i.UNSIGNED_SHORT;if(n===Ql)return i.INT;if(n===Pi)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===Fi)return i.HALF_FLOAT;if(n===du)return i.ALPHA;if(n===pu)return i.RGB;if(n===Qi)return i.RGBA;if(n===Xi)return i.DEPTH_COMPONENT;if(n===ts)return i.DEPTH_STENCIL;if(n===Ul)return i.RED;if(n===Nl)return i.RED_INTEGER;if(n===Hs)return i.RG;if(n===Ol)return i.RG_INTEGER;if(n===Gl)return i.RGBA_INTEGER;if(n===Ca||n===ya||n===Sa||n===_a)if(o===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kl||n===zl||n===Vl||n===Jl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yl||n===Xl||n===Kl||n===Wl||n===ql||n===Da||n===Zl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yl||n===Xl)return o===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Kl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wl)return r.COMPRESSED_R11_EAC;if(n===ql)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Da)return r.COMPRESSED_RG11_EAC;if(n===Zl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===jl||n===$l||n===tA||n===eA||n===nA||n===iA||n===sA||n===rA||n===oA||n===aA||n===cA||n===lA||n===AA||n===hA)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===jl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$l)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tA)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===eA)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nA)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===iA)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sA)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===rA)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===oA)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===aA)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cA)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===lA)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===AA)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hA)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===uA||n===fA||n===dA)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===uA)return o===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fA)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dA)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pA||n===gA||n===Ia||n===mA)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===pA)return r.COMPRESSED_RED_RGTC1_EXT;if(n===gA)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mA)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var IB=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bB=`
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

}`,zu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ca(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Xn({vertexShader:IB,fragmentShader:bB,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Gt(new Zi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vu=class extends Ki{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,A=null,h=null,u=null,f=null,g=null,w=typeof XRWebGLBinding<"u",p=new zu,d={},E=e.getContextAttributes(),M=null,x=null,S=[],B=[],m=new xt,v=null,I=null,_=new bn;_.viewport=new Qe;let b=new bn;b.viewport=new Qe;let R=[_,b],T=new Tl,L=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let lt=S[J];return lt===void 0&&(lt=new $r,S[J]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(J){let lt=S[J];return lt===void 0&&(lt=new $r,S[J]=lt),lt.getGripSpace()},this.getHand=function(J){let lt=S[J];return lt===void 0&&(lt=new $r,S[J]=lt),lt.getHandSpace()};function W(J){let lt=B.indexOf(J.inputSource);if(lt===-1)return;let vt=S[lt];vt!==void 0&&(vt.update(J.inputSource,J.frame,l||o),vt.dispatchEvent({type:J.type,data:J.inputSource}))}function Q(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",N);for(let J=0;J<S.length;J++){let lt=B[J];lt!==null&&(B[J]=null,S[J].disconnect(lt))}L=null,G=null,p.reset();for(let J in d)delete d[J];if(t.setRenderTarget(M),f=null,u=null,h=null,s=null,x=null,St.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(m.width,m.height,!1),I!==null){let J=I.camera;J.fov=I.fov,J.zoom=I.zoom,J.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&w&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",N),E.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(m),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Ft=null,at=null;E.depth&&(at=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=E.stencil?ts:Xi,Ft=E.stencil?hr:Pi);let Ot={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(Ot),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new ni(u.textureWidth,u.textureHeight,{format:Qi,type:Kn,depthTexture:new ps(u.textureWidth,u.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let vt={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new ni(f.framebufferWidth,f.framebufferHeight,{format:Qi,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),St.setContext(s),St.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function N(J){for(let lt=0;lt<J.removed.length;lt++){let vt=J.removed[lt],Ft=B.indexOf(vt);Ft>=0&&(B[Ft]=null,S[Ft].disconnect(vt))}for(let lt=0;lt<J.added.length;lt++){let vt=J.added[lt],Ft=B.indexOf(vt);if(Ft===-1){for(let Ot=0;Ot<S.length;Ot++)if(Ot>=B.length){B.push(vt),Ft=Ot;break}else if(B[Ot]===null){B[Ot]=vt,Ft=Ot;break}if(Ft===-1)break}let at=S[Ft];at&&at.connect(vt)}}function O(J,lt){lt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(lt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let lt=J.near,vt=J.far;p.texture!==null&&(p.depthNear>0&&(lt=p.depthNear),p.depthFar>0&&(vt=p.depthFar)),T.near=b.near=_.near=lt,T.far=b.far=_.far=vt,(L!==T.near||G!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),L=T.near,G=T.far),T.layers.mask=J.layers.mask|6,_.layers.mask=T.layers.mask&-5,b.layers.mask=T.layers.mask&-3;let Ft=J.parent,at=T.cameras;O(T,Ft);for(let Ot=0;Ot<at.length;Ot++)O(at[Ot],Ft);T.projectionMatrix.copy(_.projectionMatrix),T.projectionMatrixInverse.copy(_.projectionMatrixInverse),I===null&&J.isPerspectiveCamera&&(I={camera:J,fov:J.fov,zoom:J.zoom}),q(J,T,Ft)};function q(J,lt,vt){vt===null?J.matrix.copy(lt.matrixWorld):(J.matrix.copy(vt.matrixWorld),J.matrix.invert(),J.matrix.multiply(lt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(lt.projectionMatrix),J.projectionMatrixInverse.copy(lt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=qr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(J){c=J,u!==null&&(u.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(T)},this.getCameraTexture=function(J){return d[J]};let nt=null;function ut(J,lt){if(A=lt.getViewerPose(l||o),g=lt,A!==null){let vt=A.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let Ft=!1;vt.length!==T.cameras.length&&(T.cameras.length=0,Ft=!0);for(let Ht=0;Ht<vt.length;Ht++){let ye=vt[Ht],Yt=null;if(f!==null)Yt=f.getViewport(ye);else{let en=h.getViewSubImage(u,ye);Yt=en.viewport,Ht===0&&(t.setRenderTargetTextures(x,en.colorTexture,en.depthStencilTexture),t.setRenderTarget(x))}let pe=R[Ht];pe===void 0&&(pe=new bn,pe.layers.enable(Ht),pe.viewport=new Qe,R[Ht]=pe),pe.matrix.fromArray(ye.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(ye.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),Ht===0&&(T.matrix.copy(pe.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),Ft===!0&&T.cameras.push(pe)}let at=s.enabledFeatures;if(at&&at.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&w){h=n.getBinding();let Ht=h.getDepthInformation(vt[0]);Ht&&Ht.isValid&&Ht.texture&&p.init(Ht,s.renderState)}if(at&&at.includes("camera-access")&&w){t.state.unbindTexture(),h=n.getBinding();for(let Ht=0;Ht<vt.length;Ht++){let ye=vt[Ht].camera;if(ye){let Yt=d[ye];Yt||(Yt=new ca,d[ye]=Yt);let pe=h.getCameraImage(ye);Yt.sourceTexture=pe}}}}for(let vt=0;vt<S.length;vt++){let Ft=B[vt],at=S[vt];Ft!==null&&at!==void 0&&at.update(Ft,lt,l||o)}nt&&nt(J,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),g=null}let St=new Yp;St.setAnimationLoop(ut),this.setAnimationLoop=function(J){nt=J},this.dispose=function(){}}},TB=new me,ng=new te;ng.set(-1,0,0,0,1,0,0,0,1);function RB(i,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,yu(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,E,M,x){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(p,d):d.isMeshLambertMaterial?(r(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(p,d),h(p,d)):d.isMeshPhongMaterial?(r(p,d),A(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(p,d),u(p,d),d.isMeshPhysicalMaterial&&f(p,d,x)):d.isMeshMatcapMaterial?(r(p,d),g(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),w(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?c(p,d,E,M):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Bn&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Bn&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let E=t.get(d),M=E.envMap,x=E.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(TB.makeRotationFromEuler(x)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(ng),p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,E,M){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*E,p.scale.value=M*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function A(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function h(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function u(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function f(p,d,E){p.ior.value=d.ior,d.diffuseRoughness>0&&(p.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Bn&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.retroreflectivity>0&&(p.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function w(p,d){let E=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function PB(i,t,e,n){let s={},r={};function o(E,M){let x=M.program;n.uniformBlockBinding(E,x,s[E.id])}function a(E,M){let x=s[E.id];x===void 0&&(g(E),x=c(E),s[E.id]=x,E.addEventListener("dispose",p));let S=M.program;n.updateUBOMapping(E,S);let B=t.render.frame;r[E.id]!==B&&(l(E),r[E.id]=B)}function c(E){let M=i.createBuffer(),x=E.__size,S=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,x,S),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function l(E){let M=s[E.id],x=E.uniforms,S=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let B=0,m=x.length;B<m;B++){let v=x[B];if(Array.isArray(v))for(let I=0,_=v.length;I<_;I++)A(v[I],B,I,S);else A(v,B,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function A(E,M,x,S){if(u(E,M,x,S)===!0){let B=E.__offset,m=E.value;if(Array.isArray(m)){let v=0;for(let I=0;I<m.length;I++){let _=m[I],b=w(_,!0);h(_,E.__data,v),v+=b.storage/Float32Array.BYTES_PER_ELEMENT}}else h(m,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,B,E.__data)}}function h(E,M,x){typeof E=="number"||typeof E=="boolean"?M[x]=E:E.isMatrix3?(M[x]=E.elements[0],M[x+1]=E.elements[1],M[x+2]=E.elements[2],M[x+3]=0,M[x+4]=E.elements[3],M[x+5]=E.elements[4],M[x+6]=E.elements[5],M[x+7]=0,M[x+8]=E.elements[6],M[x+9]=E.elements[7],M[x+10]=E.elements[8],M[x+11]=0):ArrayBuffer.isView(E)?M.set(E.subarray(0,M.length-x),x):E.toArray(M,x)}function u(E,M,x,S){let B=E.value,m=M+"_"+x;if(Array.isArray(B)){S[m]===void 0&&(S[m]=[]);let v=S[m],I=!1;for(let _=0;_<B.length;_++)f(B[_],v,_)===!0&&(I=!0);return I}return f(B,S,m)}function f(E,M,x){if(M[x]===void 0)return typeof E=="number"||typeof E=="boolean"?M[x]=E:ArrayBuffer.isView(E)?M[x]=E.slice():M[x]=E.clone(),!0;{let S=M[x];if(typeof E=="number"||typeof E=="boolean"){if(S!==E)return M[x]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(S.equals(E)===!1)return S.copy(E),!0}}return!1}function g(E){let M=E.uniforms,x=0,S=16;for(let m=0,v=M.length;m<v;m++){let I=Array.isArray(M[m])?M[m]:[M[m]];for(let _=0,b=I.length;_<b;_++){let R=I[_],T=Array.isArray(R.value)?R.value:[R.value],L=Array.isArray(M[m])||Array.isArray(R.value),G=x;for(let Q=0,N=T.length;Q<N;Q++){let O=T[Q],q=w(O,L),nt=x%S,ut=nt%q.boundary,St=nt+ut;x+=ut,St!==0&&S-St<q.storage&&(x+=S-St),Q===0&&(G=x),x+=q.storage}let W=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new W((x-G)/Float32Array.BYTES_PER_ELEMENT),R.__offset=G}}let B=x%S;return B>0&&(x+=S-B),E.__size=x,E.__cache={},this}function w(E,M){let x={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(x.boundary=4,x.storage=4):E.isVector2?(x.boundary=8,x.storage=8):E.isVector3||E.isColor?(x.boundary=16,x.storage=12):E.isVector4?(x.boundary=16,x.storage=16):E.isMatrix3?(x.boundary=16,x.storage=48):E.isMatrix4?(x.boundary=16,x.storage=64):E.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(x.boundary=16,x.storage=E.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",E),M===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function p(E){let M=E.target;M.removeEventListener("dispose",p),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function d(){for(let E in s)i.deleteBuffer(s[E]);s={},r={}}return{bind:o,update:a,dispose:d}}var FB=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),es=null;function QB(){return es===null&&(es=new ra(FB,16,16,Hs,Fi),es.name="DFG_LUT",es.minFilter=Un,es.magFilter=Un,es.wrapS=Ji,es.wrapT=Ji,es.generateMipmaps=!1,es.needsUpdate=!0),es}var yA=class{constructor(t={}){let{canvas:e=gp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:A="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Kn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let w=f,p=new Set([Gl,Ol,Nl]),d=new Set([Kn,Pi,po,hr,Ll,Hl]),E=new Uint32Array(4),M=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,B=null,m=[],v=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,b=!1,R=null,T=null,L=null,G=null;this._outputColorSpace=fn;let W=0,Q=0,N=null,O=-1,q=null,nt=new Qe,ut=new Qe,St=null,J=new It(0),lt=0,vt=e.width,Ft=e.height,at=1,Ot=null,Ce=null,Ht=new Qe(0,0,vt,Ft),ye=new Qe(0,0,vt,Ft),Yt=!1,pe=new Ts,en=new ll,He=!1,oi=!1,Ve=new me,Bi=new F,En=new Qe,$n={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ai=!1;function ci(){return N===null?at:1}let U=n;function li(y,H){return e.getContext(y,H)}let Je,Ye,gt,hn,qt,se,D,C,k,st,tt,ft,mt,j,$,dt,Pt,P,Z,rt,ht,Bt,Ct;try{let y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:A,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",he,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),U===null){let H="webgl2";if(U=li(H,y),U===null)throw li(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(y){throw e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Xt("WebGLRenderer: "+y.message),y}function Zt(){Je=new YM(U),Je.init(),ht=new DB(U,Je),Ye=new QM(U,Je,t,ht),gt=new SB(U,Je),Ye.reversedDepthBuffer&&u&&gt.buffers.depth.setReversed(!0),T=U.createFramebuffer(),L=U.createFramebuffer(),G=U.createFramebuffer(),hn=new WM(U),qt=new uB,se=new _B(U,Je,gt,qt,Ye,ht,hn),D=new JM(_),C=new K0(U),Bt=new PM(U,C),k=new XM(U,C,hn,Bt),st=new ZM(U,k,C,Bt,hn),P=new qM(U,Ye,se),$=new LM(qt),tt=new hB(_,D,Je,Ye,Bt,$),ft=new RB(_,qt),mt=new dB,j=new MB(Je),Pt=new RM(_,D,gt,st,g,c),dt=new yB(_,st,Ye),Ct=new PB(U,hn,Ye,gt),Z=new FM(U,Je,hn),rt=new KM(U,Je,hn),hn.programs=tt.programs,_.capabilities=Ye,_.extensions=Je,_.properties=qt,_.renderLists=mt,_.shadowMap=dt,_.state=gt,_.info=hn}w!==Kn&&(I=new $M(w,e.width,e.height,a,s,r));let ot=new Vu(_,U);this.xr=ot,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let y=Je.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Je.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(y){y===void 0||y===at||(at=y,this.setSize(vt,Ft,!1))},this.getSize=function(y){return y.set(vt,Ft)},this.setSize=function(y,H,X=!0){if(ot.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=y,Ft=H,e.width=Math.floor(y*at),e.height=Math.floor(H*at),X===!0&&(e.style.width=y+"px",e.style.height=H+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,y,H)},this.getDrawingBufferSize=function(y){return y.set(vt*at,Ft*at).floor()},this.setDrawingBufferSize=function(y,H,X){vt=y,Ft=H,at=X,e.width=Math.floor(y*X),e.height=Math.floor(H*X),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,y,H)},this.setEffects=function(y){if(w===Kn){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let H=0;H<y.length;H++)if(y[H].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(nt)},this.getViewport=function(y){return y.copy(Ht)},this.setViewport=function(y,H,X,z){y.isVector4?Ht.set(y.x,y.y,y.z,y.w):Ht.set(y,H,X,z),gt.viewport(nt.copy(Ht).multiplyScalar(ci()).round())},this.getScissor=function(y){return y.copy(ye)},this.setScissor=function(y,H,X,z){y.isVector4?ye.set(y.x,y.y,y.z,y.w):ye.set(y,H,X,z),gt.scissor(ut.copy(ye).multiplyScalar(ci()).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(y){gt.setScissorTest(Yt=y)},this.setOpaqueSort=function(y){Ot=y},this.setTransparentSort=function(y){Ce=y},this.getClearColor=function(y){return y.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(y=!0,H=!0,X=!0){let z=0;if(y){let V=!1;if(N!==null){let wt=N.texture.format;V=p.has(wt)}if(V){let wt=N.texture.type,Qt=d.has(wt),Et=Pt.getClearColor(),Dt=Pt.getClearAlpha(),kt=Et.r,$t=Et.g,Me=Et.b;Qt?(E[0]=kt,E[1]=$t,E[2]=Me,E[3]=Dt,U.clearBufferuiv(U.COLOR,0,E)):(M[0]=kt,M[1]=$t,M[2]=Me,M[3]=Dt,U.clearBufferiv(U.COLOR,0,M))}else z|=U.COLOR_BUFFER_BIT}H&&(z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&U.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),R=y},this.dispose=function(){e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),I!==null&&I.dispose(),Pt.dispose(),mt.dispose(),j.dispose(),se.dispose(),qt.dispose(),D.dispose(),st.dispose(),k.dispose(),Bt.dispose(),Ct.dispose(),tt.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",zf),ot.removeEventListener("sessionend",Vf),Zs.stop()};function he(y){y.preventDefault(),$o("WebGLRenderer: Context Lost."),b=!0}function Nt(){$o("WebGLRenderer: Context Restored."),b=!1;let y=hn.autoReset,H=dt.enabled,X=dt.autoUpdate,z=dt.needsUpdate,V=dt.type;Zt(),hn.autoReset=y,dt.enabled=H,dt.autoUpdate=X,dt.needsUpdate=z,dt.type=V}function yt(y){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function ue(y){let H=y.target;H.removeEventListener("dispose",ue),rn(H)}function rn(y){vi(y),qt.remove(y)}function vi(y){let H=qt.get(y).programs;H!==void 0&&(H.forEach(function(X){tt.releaseProgram(X)}),(y.isShaderMaterial||y.isNodeMaterial)&&tt.releaseShaderCache(y))}this.renderBufferDirect=function(y,H,X,z,V,wt){H===null&&(H=$n);let Qt=V.isMesh&&V.matrixWorld.determinantAffine()<0,Et=Qm(y,H,X,z,V);gt.setMaterial(z,Qt);let Dt=X.index,kt=1;if(z.wireframe===!0){if(Dt=k.getWireframeAttribute(X),Dt===void 0)return;kt=2}let $t=X.drawRange,Me=X.attributes.position,Ut=$t.start*kt,ge=($t.start+$t.count)*kt;wt!==null&&(Ut=Math.max(Ut,wt.start*kt),ge=Math.min(ge,(wt.start+wt.count)*kt)),Dt!==null?(Ut=Math.max(Ut,0),ge=Math.min(ge,Dt.count)):Me!=null&&(Ut=Math.max(Ut,0),ge=Math.min(ge,Me.count));let Ze=ge-Ut;if(Ze<0||Ze===1/0)return;Bt.setup(V,z,Et,X,Dt);let Ue,Fe=Z;if(Dt!==null&&(Ue=C.get(Dt),Fe=rt,Fe.setIndex(Ue)),V.isMesh)z.wireframe===!0?(gt.setLineWidth(z.wireframeLinewidth*ci()),Fe.setMode(U.LINES)):Fe.setMode(U.TRIANGLES);else if(V.isLine){let Sn=z.linewidth;Sn===void 0&&(Sn=1),gt.setLineWidth(Sn*ci()),V.isLineSegments?Fe.setMode(U.LINES):V.isLineLoop?Fe.setMode(U.LINE_LOOP):Fe.setMode(U.LINE_STRIP)}else V.isPoints?Fe.setMode(U.POINTS):V.isSprite&&Fe.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(Je.get("WEBGL_multi_draw"))Fe.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Sn=V._multiDrawStarts,Lt=V._multiDrawCounts,Ln=V._multiDrawCount,Ie=Dt?C.get(Dt).bytesPerElement:1,js=qt.get(z).currentProgram.getUniforms();for(let _n=0;_n<Ln;_n++)js.setValue(U,"_gl_DrawID",_n),Fe.render(Sn[_n]/Ie,Lt[_n])}else if(V.isInstancedMesh)Fe.renderInstances(Ut,Ze,V.count);else if(X.isInstancedBufferGeometry){let Sn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Lt=Math.min(X.instanceCount,Sn);Fe.renderInstances(Ut,Ze,Lt)}else Fe.render(Ut,Ze)};function kf(y,H,X,z){R!==null&&y.isNodeMaterial&&R.setObject(z,y),He===!0&&$.setState(y,X,!1),y.transparent===!0&&y.side===nn&&y.forceSinglePass===!1?(y.side=Bn,y.needsUpdate=!0,Qo(y,H,z),y.side=Qs,y.needsUpdate=!0,Qo(y,H,z),y.side=nn):Qo(y,H,z)}this.compile=function(y,H,X=null){X===null&&(X=y),R!==null&&R.renderStart(y,H,X),B=j.get(X),B.init(H),v.push(B),X.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(B.pushLight(V),V.castShadow&&B.pushShadow(V))}),y!==X&&y.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(B.pushLight(V),V.castShadow&&B.pushShadow(V))}),B.setupLights(),R!==null&&R.updateLights(B.state.lightsArray),oi=this.localClippingEnabled,He=$.init(this.clippingPlanes,oi),He===!0&&$.setGlobalState(this.clippingPlanes,H),R!==null&&dt.render(B.state.shadowsArray,X,H);let z=new Set;return y.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let wt=V.material;if(wt)if(Array.isArray(wt))for(let Qt=0;Qt<wt.length;Qt++){let Et=wt[Qt];kf(Et,X,H,V),z.add(Et)}else kf(wt,X,H,V),z.add(wt)}),B=v.pop(),R!==null&&R.renderEnd(),z},this.compileAsync=function(y,H,X=null){let z=this.compile(y,H,X);return new Promise(V=>{function wt(){if(z.forEach(function(Qt){let Dt=qt.get(Qt).currentProgram;(Dt===void 0||Dt.isReady())&&z.delete(Qt)}),z.size===0){V(y);return}setTimeout(wt,10)}Je.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let fh=null;function Pm(y){fh&&fh(y)}function zf(){Zs.stop()}function Vf(){Zs.start()}let Zs=new Yp;Zs.setAnimationLoop(Pm),typeof self<"u"&&Zs.setContext(self),this.setAnimationLoop=function(y){fh=y,ot.setAnimationLoop(y),y===null?Zs.stop():Zs.start()},ot.addEventListener("sessionstart",zf),ot.addEventListener("sessionend",Vf),this.render=function(y,H){if(H!==void 0&&H.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;R!==null&&R.renderStart(y,H);let X=ot.enabled===!0&&ot.isPresenting===!0,z=I!==null&&(N===null||X)&&I.begin(_,N);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(H),H=ot.getCamera()),y.isScene===!0&&y.onBeforeRender(_,y,H,N),B=j.get(y,v.length),B.init(H),B.state.textureUnits=se.getTextureUnits(),v.push(B),Ve.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?en.setFromArrayCamera(H):pe.setFromProjectionMatrix(Ve,hi,H.reversedDepth),oi=this.localClippingEnabled,He=$.init(this.clippingPlanes,oi),S=mt.get(y,m.length),S.init(),m.push(S),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Qt=_.xr.getDepthSensingMesh();Qt!==null&&dh(Qt,H,-1/0,_.sortObjects)}dh(y,H,0,_.sortObjects),S.finish(),R!==null&&R.updateLights(B.state.lightsArray),_.sortObjects===!0&&S.sort(Ot,Ce),ai=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,ai&&Pt.addToRenderList(S,y),this.info.autoReset===!0&&this.info.reset(),He===!0&&$.beginShadows();let V=B.state.shadowsArray;if(dt.render(V,y,H),He===!0&&$.endShadows(),(z&&I.hasRenderPass())===!1){let Qt=S.opaque,Et=S.transmissive;if(B.setupLights(),H.isArrayCamera){let Dt=H.cameras;if(Et.length>0)for(let kt=0,$t=Dt.length;kt<$t;kt++){let Me=Dt[kt];Yf(Qt,Et,y,Me)}ai&&Pt.render(y);for(let kt=0,$t=Dt.length;kt<$t;kt++){let Me=Dt[kt];Jf(S,y,Me,Me.viewport)}}else Et.length>0&&Yf(Qt,Et,y,H),ai&&Pt.render(y),Jf(S,y,H)}N!==null&&Q===0&&(se.updateMultisampleRenderTarget(N),se.updateRenderTargetMipmap(N)),z&&I.end(_),y.isScene===!0&&y.onAfterRender(_,y,H),Bt.resetDefaultState(),O=-1,q=null,v.pop(),v.length>0?(B=v[v.length-1],se.setTextureUnits(B.state.textureUnits),He===!0&&$.setGlobalState(_.clippingPlanes,B.state.camera)):B=null,m.pop(),m.length>0?S=m[m.length-1]:S=null,R!==null&&R.renderEnd()};function dh(y,H,X,z){if(y.visible===!1)return;if(y.layers.test(H.layers)){if(y.isGroup)X=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(H);else if(y.isLight)B.pushLight(y),y.castShadow&&B.pushShadow(y);else if(y.isSprite){let Qt=H.isArrayCamera?en:pe;if(!y.frustumCulled||y.intersectsFrustum(Qt)){z&&En.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Ve);let Et=st.update(y),Dt=y.material;Dt.visible&&S.push(y,Et,Dt,X,En.z,null,H)}}else if(y.isMesh||y.isLine||y.isPoints){let Qt=H.isArrayCamera?en:pe;if(!y.frustumCulled||y.intersectsFrustum(Qt)){let Et=st.update(y),Dt=y.material;if(z&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),En.copy(y.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),En.copy(Et.boundingSphere.center)),En.applyMatrix4(y.matrixWorld).applyMatrix4(Ve)),Array.isArray(Dt)){let kt=Et.groups;for(let $t=0,Me=kt.length;$t<Me;$t++){let Ut=kt[$t],ge=Dt[Ut.materialIndex];ge&&ge.visible&&S.push(y,Et,ge,X,En.z,Ut,H)}}else Dt.visible&&S.push(y,Et,Dt,X,En.z,null,H)}}}let wt=y.children;for(let Qt=0,Et=wt.length;Qt<Et;Qt++)dh(wt[Qt],H,X,z)}function Jf(y,H,X,z){let{opaque:V,transmissive:wt,transparent:Qt}=y;B.setupLightsView(X),He===!0&&$.setGlobalState(_.clippingPlanes,X),z&&gt.viewport(nt.copy(z)),V.length>0&&pc(V,H,X),wt.length>0&&pc(wt,H,X),Qt.length>0&&pc(Qt,H,X),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Yf(y,H,X,z){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(B.state.transmissionRenderTarget[z.id]===void 0){let Ut=Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float");B.state.transmissionRenderTarget[z.id]=new ni(1,1,{generateMipmaps:!0,type:Ut?Fi:Kn,minFilter:Ar,samples:Math.max(4,Ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let wt=B.state.transmissionRenderTarget[z.id],Qt=z.viewport||nt;wt.setSize(Qt.z*_.transmissionResolutionScale,Qt.w*_.transmissionResolutionScale);let Et=_.getRenderTarget(),Dt=_.getActiveCubeFace(),kt=_.getActiveMipmapLevel();_.setRenderTarget(wt),_.getClearColor(J),lt=_.getClearAlpha(),lt<1&&_.setClearColor(16777215,.5),_.clear(),ai&&Pt.render(X);let $t=_.toneMapping;_.toneMapping=$i;let Me=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),B.setupLightsView(z),He===!0&&$.setGlobalState(_.clippingPlanes,z),pc(y,X,z),se.updateMultisampleRenderTarget(wt),se.updateRenderTargetMipmap(wt),Je.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let ge=0,Ze=H.length;ge<Ze;ge++){let Ue=H[ge],{object:Fe,geometry:Sn,material:Lt,group:Ln}=Ue;if(Lt.side===nn&&Fe.layers.test(z.layers)){let Ie=Lt.side;Lt.side=Bn,Lt.needsUpdate=!0,Xf(Fe,X,z,Sn,Lt,Ln),Lt.side=Ie,Lt.needsUpdate=!0,Ut=!0}}Ut===!0&&(se.updateMultisampleRenderTarget(wt),se.updateRenderTargetMipmap(wt))}_.setRenderTarget(Et,Dt,kt),_.setClearColor(J,lt),Me!==void 0&&(z.viewport=Me),_.toneMapping=$t}function pc(y,H,X){let z=H.isScene===!0?H.overrideMaterial:null;for(let V=0,wt=y.length;V<wt;V++){let Qt=y[V],{object:Et,geometry:Dt,group:kt}=Qt,$t=Qt.material;$t.allowOverride===!0&&z!==null&&($t=z),Et.layers.test(X.layers)&&Xf(Et,H,X,Dt,$t,kt)}}function Xf(y,H,X,z,V,wt){R!==null&&V.isNodeMaterial&&R.setObject(y,V),y.onBeforeRender(_,H,X,z,V,wt),y.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),V.onBeforeRender(_,H,X,z,y,wt),V.transparent===!0&&V.side===nn&&V.forceSinglePass===!1?(V.side=Bn,V.needsUpdate=!0,_.renderBufferDirect(X,H,z,V,y,wt),V.side=Qs,V.needsUpdate=!0,_.renderBufferDirect(X,H,z,V,y,wt),V.side=nn):_.renderBufferDirect(X,H,z,V,y,wt),y.onAfterRender(_,H,X,z,V,wt)}function Kf(y){let H=0;for(let X of y)X.texture!==null&&H++;return H}function Qo(y,H,X){H.isScene!==!0&&(H=$n);let z=qt.get(y),V=B.state.lights,wt=B.state.shadowsArray,Qt=V.state.version,Et=tt.getParameters(y,V.state,wt,H,X,B.state.lightProbeGridArray),Dt=tt.getProgramCacheKey(Et),kt=z.programs;z.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?H.environment:null,z.fog=H.fog;let $t=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;z.envMap=D.get(y.envMap||z.environment,$t),z.envMapRotation=z.environment!==null&&y.envMap===null?H.environmentRotation:y.envMapRotation,kt===void 0&&(y.addEventListener("dispose",ue),kt=new Map,z.programs=kt,z.programVariants=new Map);let Me=kt.get(Dt);if(Me!==void 0){if(z.currentProgram===Me&&z.lightsStateVersion===Qt)return qf(y,Et),Me}else Et.uniforms=tt.getUniforms(y),R!==null&&y.isNodeMaterial&&R.build(y,X,Et),y.onBeforeCompile(Et,_),Me=tt.acquireProgram(Et,Dt),kt.set(Dt,Me),z.uniforms=Et.uniforms;let Ut=z.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ut.clippingPlanes=$.uniform),qf(y,Et),z.needsLights=Hm(y),z.lightsStateVersion=Qt,z.needsLights&&(Ut.ambientLightColor.value=V.state.ambient,Ut.sunLights.value=V.state.sun,Ut.sunLightShadows.value=V.state.sunShadow,Ut.directionalLights.value=V.state.directional,Ut.directionalLightShadows.value=V.state.directionalShadow,Ut.spotLights.value=V.state.spot,Ut.spotLightShadows.value=V.state.spotShadow,Ut.rectAreaLights.value=V.state.rectArea,Ut.ltc_1.value=V.state.rectAreaLTC1,Ut.ltc_2.value=V.state.rectAreaLTC2,Ut.pointLights.value=V.state.point,Ut.pointLightShadows.value=V.state.pointShadow,Ut.hemisphereLights.value=V.state.hemi,Ut.sunShadowMatrix.value=V.state.sunShadowMatrix,Ut.sunShadowCascade.value=V.state.sunShadowCascade,Ut.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ut.spotLightMatrix.value=V.state.spotLightMatrix,Ut.spotLightMap.value=V.state.spotLightMap,Ut.pointShadowMatrix.value=V.state.pointShadowMatrix),z.numLightProbeGrids=Kf(B.state.lightProbeGridArray),z.currentProgram=Me,z.uniformsList=null,Me}function Fm(y,H,X,z,V){let wt=qt.get(y),Qt=wt.currentProgram.id+","+z+","+V,Et=wt.programVariants.get(Qt);return Et===void 0?(Et=Qo(y,H,X),wt.programVariants.set(Qt,Et)):(wt.currentProgram=Et,wt.uniformsList=null,wt.outputColorSpace=z,wt.toneMapping=V),Et}function Wf(y){if(y.uniformsList===null){let H=y.currentProgram.getUniforms();y.uniformsList=go.seqWithValue(H.seq,y.uniforms)}return y.uniformsList}function qf(y,H){let X=qt.get(y);X.outputColorSpace=H.outputColorSpace,X.batching=H.batching,X.batchingColor=H.batchingColor,X.instancing=H.instancing,X.instancingColor=H.instancingColor,X.instancingMorph=H.instancingMorph,X.skinning=H.skinning,X.morphTargets=H.morphTargets,X.morphNormals=H.morphNormals,X.morphColors=H.morphColors,X.morphTargetsCount=H.morphTargetsCount,X.numClippingPlanes=H.numClippingPlanes,X.numIntersection=H.numClipIntersection,X.vertexAlphas=H.vertexAlphas,X.vertexTangents=H.vertexTangents,X.toneMapping=H.toneMapping}function Qm(y,H,X,z,V){H.isScene!==!0&&(H=$n),se.resetTextureUnits();let wt=H.fog,Qt=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?H.environment:null,Et=N===null?_.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:xe.workingColorSpace,Dt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,kt=D.get(z.envMap||Qt,Dt),$t=z.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Me=!!X.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ut=!!X.morphAttributes.position,ge=!!X.morphAttributes.normal,Ze=!!X.morphAttributes.color,Ue=$i;z.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Ue=_.toneMapping);let Fe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Sn=Fe!==void 0?Fe.length:0,Lt=qt.get(z),Ln=B.state.lights;if(He===!0&&(oi===!0||y!==q)){let ke=y===q&&z.id===O;$.setState(z,y,ke)}let Ie=!1,js=!1;z.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==Ln.state.version||V.isBatchedMesh&&Lt.batching===!1||!V.isBatchedMesh&&Lt.batching===!0||V.isBatchedMesh&&Lt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Lt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Lt.instancing===!1||!V.isInstancedMesh&&Lt.instancing===!0||V.isSkinnedMesh&&Lt.skinning===!1||!V.isSkinnedMesh&&Lt.skinning===!0||V.isInstancedMesh&&Lt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Lt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Lt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Lt.instancingMorph===!1&&V.morphTexture!==null||Lt.envMap!==kt||z.fog===!0&&Lt.fog!==wt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==$.numPlanes||Lt.numIntersection!==$.numIntersection)||Lt.vertexAlphas!==$t||Lt.vertexTangents!==Me||Lt.morphTargets!==Ut||Lt.morphNormals!==ge||Lt.morphColors!==Ze||Lt.morphTargetsCount!==Sn||Lt.numLightProbeGrids!==Kf(B.state.lightProbeGridArray)?Ie=!0:(Lt.outputColorSpace!==Et||Lt.toneMapping!==Ue)&&(js=!0):(Ie=!0,Lt.__version=z.version);let _n=Lt.currentProgram;(Ie===!0||js===!0)&&(_n=js===!0?Fm(z,H,V,Et,Ue):Qo(z,H,V),R&&z.isNodeMaterial&&R.onUpdateProgram(z,_n,Lt));let gc=!1,Ss=!1,$s=!1,_e=_n.getUniforms(),gn=Lt.uniforms;if(gt.useProgram(_n.program)&&(gc=!0,Ss=!0,$s=!0),z.id!==O&&(O=z.id,Ss=!0),gc||q!==y){gt.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),_e.setValue(U,"projectionMatrix",y.projectionMatrix),_e.setValue(U,"viewMatrix",y.matrixWorldInverse);let un=_e.map.cameraPosition;un!==void 0&&un.setValue(U,Bi.setFromMatrixPosition(y.matrixWorld)),Ye.logarithmicDepthBuffer&&_e.setValue(U,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&_e.setValue(U,"isOrthographic",y.isOrthographicCamera===!0),q!==y&&(q=y,Ss=!0,$s=!0)}if(Lt.needsLights&&(Ln.state.sunShadowMap.length>0&&_e.setValue(U,"sunShadowMap",Ln.state.sunShadowMap,se),Ln.state.directionalShadowMap.length>0&&_e.setValue(U,"directionalShadowMap",Ln.state.directionalShadowMap,se),Ln.state.spotShadowMap.length>0&&_e.setValue(U,"spotShadowMap",Ln.state.spotShadowMap,se),Ln.state.pointShadowMap.length>0&&_e.setValue(U,"pointShadowMap",Ln.state.pointShadowMap,se)),V.isSkinnedMesh){_e.setOptional(U,V,"bindMatrix"),_e.setOptional(U,V,"bindMatrixInverse");let ke=V.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),_e.setValue(U,"boneTexture",ke.boneTexture,se))}V.isBatchedMesh&&(_e.setOptional(U,V,"batchingTexture"),_e.setValue(U,"batchingTexture",V._matricesTexture,se),_e.setOptional(U,V,"batchingIdTexture"),_e.setValue(U,"batchingIdTexture",V._indirectTexture,se),_e.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&_e.setValue(U,"batchingColorTexture",V._colorsTexture,se));let Ci=X.morphAttributes;if((Ci.position!==void 0||Ci.normal!==void 0||Ci.color!==void 0)&&P.update(V,X,_n),(Ss||Lt.receiveShadow!==V.receiveShadow)&&(Lt.receiveShadow=V.receiveShadow,_e.setValue(U,"receiveShadow",V.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&H.environment!==null&&(gn.envMapIntensity.value=H.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=QB()),Ss){if(_e.setValue(U,"toneMappingExposure",_.toneMappingExposure),Lt.needsLights&&Lm(gn,$s),wt&&z.fog===!0&&ft.refreshFogUniforms(gn,wt),ft.refreshMaterialUniforms(gn,z,at,Ft,B.state.transmissionRenderTarget[y.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){let ke=x,un=0;for(let ki of B.state.lightProbeGridArray)ki.texture!==null&&(ke.textures[un]=ki.texture,ke.min[un]=ki.boundingBox.min,ke.max[un]=ki.boundingBox.max,ke.resolution[un]=ki.resolution,ke.intensity[un]=ki.intensity,un++);for(let ki in ke)ke[ki].length=un;gn.probesSH.value=ke.textures,gn.probesMin.value=ke.min,gn.probesMax.value=ke.max,gn.probesResolution.value=ke.resolution,gn.probesIntensity.value=ke.intensity}go.upload(U,Wf(Lt),gn,se)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(go.upload(U,Wf(Lt),gn,se),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&_e.setValue(U,"center",V.center),_e.setValue(U,"modelViewMatrix",V.modelViewMatrix),_e.setValue(U,"normalMatrix",V.normalMatrix),_e.setValue(U,"modelMatrix",V.matrixWorld),z.uniformsGroups!==void 0){let ke=z.uniformsGroups;for(let un=0,ki=ke.length;un<ki;un++){let jf=ke[un];Ct.update(jf,_n),Ct.bind(jf,_n)}}return _n}function Lm(y,H){y.ambientLightColor.needsUpdate=H,y.sunLights.needsUpdate=H,y.sunLightShadows.needsUpdate=H,y.directionalLights.needsUpdate=H,y.directionalLightShadows.needsUpdate=H,y.pointLights.needsUpdate=H,y.pointLightShadows.needsUpdate=H,y.spotLights.needsUpdate=H,y.spotLightShadows.needsUpdate=H,y.rectAreaLights.needsUpdate=H,y.hemisphereLights.needsUpdate=H}function Hm(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(y,H,X){let z=qt.get(y);z.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),qt.get(y.texture).__webglTexture=H,qt.get(y.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:X,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,H){let X=qt.get(y);X.__webglFramebuffer=H,X.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(y,H=0,X=0){N=y,W=H,Q=X;let z=null,V=!1,wt=!1;if(y){let Et=qt.get(y);if(Et.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(U.FRAMEBUFFER,Et.__webglFramebuffer),nt.copy(y.viewport),ut.copy(y.scissor),St=y.scissorTest,gt.viewport(nt),gt.scissor(ut),gt.setScissorTest(St),O=-1;return}else if(Et.__webglFramebuffer===void 0)se.setupRenderTarget(y);else if(Et.__hasExternalTextures)se.rebindTextures(y,qt.get(y.texture).__webglTexture,qt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let $t=y.depthTexture;if(Et.__boundDepthTexture!==$t){if($t!==null&&qt.has($t)&&(y.width!==$t.image.width||y.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(y)}}let Dt=y.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(wt=!0);let kt=qt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(kt[H])?z=kt[H][X]:z=kt[H],V=!0):y.samples>0&&se.useMultisampledRTT(y)===!1?z=qt.get(y).__webglMultisampledFramebuffer:Array.isArray(kt)?z=kt[X]:z=kt,nt.copy(y.viewport),ut.copy(y.scissor),St=y.scissorTest}else nt.copy(Ht).multiplyScalar(at).round(),ut.copy(ye).multiplyScalar(at).round(),St=Yt;if(X!==0&&(z=T),gt.bindFramebuffer(U.FRAMEBUFFER,z)&&gt.drawBuffers(y,z),gt.viewport(nt),gt.scissor(ut),gt.setScissorTest(St),V){let Et=qt.get(y.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+H,Et.__webglTexture,X)}else if(wt){let Et=H;for(let Dt=0;Dt<y.textures.length;Dt++){let kt=qt.get(y.textures[Dt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Dt,kt.__webglTexture,X,Et)}}else if(y!==null&&X!==0){let Et=qt.get(y.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Et.__webglTexture,X)}O=-1};function Zf(y){let H=qt.get(y);return(H.__readFormat!==y.format||H.__readType!==y.type)&&(H.__readFormat=y.format,H.__readType=y.type,H.__formatReadable=Ye.textureFormatReadable(y.format),H.__typeReadable=Ye.textureTypeReadable(y.type)),H}this.readRenderTargetPixels=function(y,H,X,z,V,wt,Qt,Et=0){if(!(y&&y.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=qt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Qt!==void 0&&(Dt=Dt[Qt]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt){let kt=gt.getBoundFramebuffer(U.READ_FRAMEBUFFER);gt.bindFramebuffer(U.READ_FRAMEBUFFER,Dt);try{let $t=y.textures[Et],Me=$t.format,Ut=$t.type;y.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Et);let ge=Zf($t);if(ge.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ge.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=y.width-z&&X>=0&&X<=y.height-V&&U.readPixels(H,X,z,V,ht.convert(Me),ht.convert(Ut),wt)}finally{gt.bindFramebuffer(U.READ_FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(y,H,X,z,V,wt,Qt,Et=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=qt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Qt!==void 0&&(Dt=Dt[Qt]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt)if(H>=0&&H<=y.width-z&&X>=0&&X<=y.height-V){let kt=gt.getBoundFramebuffer(U.READ_FRAMEBUFFER);gt.bindFramebuffer(U.READ_FRAMEBUFFER,Dt);let $t=y.textures[Et],Me=$t.format,Ut=$t.type;y.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Et);let ge=Zf($t);if(ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ze),U.bufferData(U.PIXEL_PACK_BUFFER,wt.byteLength,U.STREAM_READ),U.readPixels(H,X,z,V,ht.convert(Me),ht.convert(Ut),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),gt.bindFramebuffer(U.READ_FRAMEBUFFER,kt);let Ue=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await wp(U,Ue,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ze),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,wt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ze),U.deleteSync(Ue),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,H=null,X=0){let z=Math.pow(2,-X),V=Math.floor(y.image.width*z),wt=Math.floor(y.image.height*z),Qt=H!==null?H.x:0,Et=H!==null?H.y:0;se.setTexture2D(y,0),gt.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,Qt,Et,V,wt),gt.unbindTexture()},this.copyTextureToTexture=function(y,H,X=null,z=null,V=0,wt=0){let Qt,Et,Dt,kt,$t,Me,Ut,ge,Ze,Ue=y.isCompressedTexture?y.mipmaps[wt]:y.image;if(X!==null)Qt=X.max.x-X.min.x,Et=X.max.y-X.min.y,Dt=X.isBox3?X.max.z-X.min.z:1,kt=X.min.x,$t=X.min.y,Me=X.isBox3?X.min.z:0;else{let _e=Math.pow(2,-V);Qt=Math.floor(y.width*_e),Et=Math.floor(y.height*_e),y.isDataArrayTexture?Dt=Ue.depth:y.isData3DTexture?Dt=Math.floor(Ue.depth*_e):Dt=1,kt=0,$t=0,Me=0}z!==null?(Ut=z.x,ge=z.y,Ze=z.z):(Ut=0,ge=0,Ze=0);let Fe=ht.convert(H.format),Sn=ht.convert(H.type),Lt;H.isData3DTexture?(se.setTexture3D(H,0),Lt=U.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(se.setTexture2DArray(H,0),Lt=U.TEXTURE_2D_ARRAY):(se.setTexture2D(H,0),Lt=U.TEXTURE_2D),gt.activeTexture(U.TEXTURE0),gt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,H.flipY),gt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),gt.pixelStorei(U.UNPACK_ALIGNMENT,H.unpackAlignment);let Ln=gt.getParameter(U.UNPACK_ROW_LENGTH),Ie=gt.getParameter(U.UNPACK_IMAGE_HEIGHT),js=gt.getParameter(U.UNPACK_SKIP_PIXELS),_n=gt.getParameter(U.UNPACK_SKIP_ROWS),gc=gt.getParameter(U.UNPACK_SKIP_IMAGES);gt.pixelStorei(U.UNPACK_ROW_LENGTH,Ue.width),gt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ue.height),gt.pixelStorei(U.UNPACK_SKIP_PIXELS,kt),gt.pixelStorei(U.UNPACK_SKIP_ROWS,$t),gt.pixelStorei(U.UNPACK_SKIP_IMAGES,Me);let Ss=y.isDataArrayTexture||y.isData3DTexture,$s=H.isDataArrayTexture||H.isData3DTexture;if(y.isDepthTexture){let _e=qt.get(y),gn=qt.get(H),Ci=qt.get(_e.__renderTarget),ke=qt.get(gn.__renderTarget);gt.bindFramebuffer(U.READ_FRAMEBUFFER,Ci.__webglFramebuffer),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let un=0;un<Dt;un++)Ss&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,qt.get(y).__webglTexture,V,Me+un),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,qt.get(H).__webglTexture,wt,Ze+un)),U.blitFramebuffer(kt,$t,kt+Qt,$t+Et,Ut,ge,Ut+Qt,ge+Et,U.DEPTH_BUFFER_BIT,U.NEAREST);gt.bindFramebuffer(U.READ_FRAMEBUFFER,null),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||y.isRenderTargetTexture||qt.has(y)){let _e=qt.get(y),gn=qt.get(H);gt.bindFramebuffer(U.READ_FRAMEBUFFER,L),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,G);for(let Ci=0;Ci<Dt;Ci++)Ss?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,_e.__webglTexture,V,Me+Ci):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,_e.__webglTexture,V),$s?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,gn.__webglTexture,wt,Ze+Ci):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,gn.__webglTexture,wt),V!==0?U.blitFramebuffer(kt,$t,kt+Qt,$t+Et,Ut,ge,Ut+Qt,ge+Et,U.COLOR_BUFFER_BIT,U.NEAREST):$s?U.copyTexSubImage3D(Lt,wt,Ut,ge,Ze+Ci,kt,$t,Qt,Et):U.copyTexSubImage2D(Lt,wt,Ut,ge,kt,$t,Qt,Et);gt.bindFramebuffer(U.READ_FRAMEBUFFER,null),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else $s?y.isDataTexture||y.isData3DTexture?U.texSubImage3D(Lt,wt,Ut,ge,Ze,Qt,Et,Dt,Fe,Sn,Ue.data):H.isCompressedArrayTexture?U.compressedTexSubImage3D(Lt,wt,Ut,ge,Ze,Ue.width,Ue.height,Dt,Fe,Ue.data):U.texSubImage3D(Lt,wt,Ut,ge,Ze,Qt,Et,Dt,Fe,Sn,Ue):y.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,wt,Ut,ge,Qt,Et,Fe,Sn,Ue.data):y.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,wt,Ut,ge,Ue.width,Ue.height,Fe,Ue.data):U.texSubImage2D(U.TEXTURE_2D,wt,Ut,ge,Qt,Et,Fe,Sn,Ue);gt.pixelStorei(U.UNPACK_ROW_LENGTH,Ln),gt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ie),gt.pixelStorei(U.UNPACK_SKIP_PIXELS,js),gt.pixelStorei(U.UNPACK_SKIP_ROWS,_n),gt.pixelStorei(U.UNPACK_SKIP_IMAGES,gc),wt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&U.generateMipmap(Lt),gt.unbindTexture()},this.initRenderTarget=function(y){qt.get(y).__webglFramebuffer===void 0&&se.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?se.setTextureCube(y,0):y.isData3DTexture?se.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?se.setTexture2DArray(y,0):se.setTexture2D(y,0),gt.unbindTexture()},this.resetState=function(){W=0,Q=0,N=null,gt.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var La=new F;function pi(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;La.copy(t),La[n]=0,La.normalize();let l=.5*o/(o+a),A=1-La.angleTo(i)/c;return Math.sign(La[e])===1?A*l:a/(o+a)+l+l*(1-A)}var DA=class i extends qi{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new F,l=new F,A=new F(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,g=h.length/6,w=new F,p=.5/o;for(let d=0,E=0;d<h.length;d+=3,E+=2)switch(c.fromArray(h,d),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),h[d+0]=A.x*Math.sign(c.x)+l.x*r,h[d+1]=A.y*Math.sign(c.y)+l.y*r,h[d+2]=A.z*Math.sign(c.z)+l.z*r,u[d+0]=l.x,u[d+1]=l.y,u[d+2]=l.z,Math.floor(d/g)){case 0:w.set(1,0,0),f[E+0]=pi(w,l,"z","y",r,n),f[E+1]=1-pi(w,l,"y","z",r,e);break;case 1:w.set(-1,0,0),f[E+0]=1-pi(w,l,"z","y",r,n),f[E+1]=1-pi(w,l,"y","z",r,e);break;case 2:w.set(0,1,0),f[E+0]=1-pi(w,l,"x","z",r,t),f[E+1]=pi(w,l,"z","x",r,n);break;case 3:w.set(0,-1,0),f[E+0]=1-pi(w,l,"x","z",r,t),f[E+1]=1-pi(w,l,"z","x",r,n);break;case 4:w.set(0,0,1),f[E+0]=1-pi(w,l,"x","y",r,t),f[E+1]=1-pi(w,l,"y","x",r,e);break;case 5:w.set(0,0,-1),f[E+0]=pi(w,l,"x","y",r,t),f[E+1]=1-pi(w,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var ig={bird:{s:.177,base:"navy",p:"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",u:"8QaCCYTnjtUkwcKlwbSwsKLkobgslMrYqqXqob/KjcoIorAcqKXxq7PKs53tmcDaidMDl8ImpKkNo63ol77ip6bzlcDpnLTuoK4NoLosjtMfjM32mb/dn674mLf7mLrslrr9oLMemdM6nz03lkb1kQXDnAKypcHBkcP7ksLylroDobUnueFkrSBaqU8xplr9oEDLn+Wykg3CkzLWmkvypFQWmDM1nxVPpOpVp8ZFpa0gspwHsp3zo6zro7zLj/vHiRXYkDTilkb3mEUWkjAojxM3lP5Dm+BGmco0nbkjraETt5j9qqTxnbXonL/UltnGjd/Uk8vaksTpnLPum7P8lbwDoLAVoLgrkNYrld88kfY9jg03jB8pkDQcmEkIkz/yiynjhhHgivrQiufYhfbjgwnsiCPrmEXpmkwCkTsShh0WhxEiiP8oi+4ukd0yktQtjc4WjcsKkMUEkMMCjckAidQDitTwjNTmhOrvh97wiNj4ht4CiNUCh9oIidMFi9ADh9gBht0Jh+ATiOAZjOovh/YmhAAdhQ8biyoal0UTtGYCoFDqiivsgxDygvX7h9sFht0KhOUMhOcQheUNht4GiNgCht7/hOQCg+kFg+gIheMOhOoQg+kAgv8PhRcVjDEUqFkWyHL8tWLhlDvhhBj2gQP6g+wBheEJh90Oh+YahPMZhPMWg/MUgvULg+gCg+v4g+z6gvL4gu/5huTshOP9gu4DgvMGhRUWiysXmEcSp1sFwm7zp1jrjzjyhBr/gQUCgvELhOUKit4fkOU0iPwphf8hhQQfgwgThR76ggDtg/7rgvXzhfnjhePyhuLvgvUHhP0ZgQcBhiINjDQHmksEplr9pln6lEMAizEChBwIggcNgfn/g+oHj+IykuI5kvk+iggviBAohxwchyX9hhTihAjkhgXdifnVkOPMieHfhufogvT7gQf4hBj1iCj2jzn0kTzykTwLk0AOjC8Uhx8WiAkqhPoci+ksm+RInOdKmgBMkRg4kScwjzcQiyjlixzXjxbJlv+6k+XEj+DPi+PYh+7dg//ohAznhxrkiiThiSLiiRkmkDMgiyYhhhgahwcnjfU1kOo5pehVo+pUnfFOnABPlA9ClhlBmxRKiOAbkAbEjgzKigXSjfjLkOrHkObKlODFnOO4oPmunx+1mDLKlkLqlj8fmyhCpBFWq/Fdruxfte9ltwBosCxYqlUmqVPYqS6vrAahqOaopuGsm+W4iO/agwbsl/C6oemvpLnMtfhmowxWnQhPl/tHuO9nvP9rt/to0u51vqXFuc+jjOfSg+cAt/GZxuCUw+uTwwORvTynuWgMxippy/1zyO5xyO1wABZ9yI/1zqS41Uaf7gOC4eGJ3fGH1SeP4D5q7/9+++19AfB+",n:"K3cBc/415nEz4W/KbMXjXasSDTVzx3IB9yaHx23izHIWFBV8WqcKWafz5yqLzGzW1HYP+kpnR8JVVKEBSKbK9xqERJ3WTZsAS7FBIhx35G44znT012W+5CyMOrOuSJf6RZcQR8paGkhlTWAeRmr8JWvFSDemOxiSN6DCP5L9RpgUUrxFXClOXTpBW1cUWlr/U1TQQy2ePD2iQVnBTGPnVl0ISFk3TERMSi1cV+RYWLU1Y7MSZLPyVLHLTeCgMTuaLUWfPFzBRmjtSGgNPlw+NFdNPi5lQhdqSsNUTLhIXrcrZ7f0XLDcSbe3SNKiNhePJhqKNeSQO7OuSLO4S57hRJUEULA6T8dSPLdVOg9wNDNoNEpZM1RRO2I3SWj+QGbZMlWwJEOaKTiVISGKFTqRFUGVJ06kRlTATGX2PGQzJF1PJFdVIz1qJyhyNP90PsRdM7FVM59AO5ERPJHvMpfOHqmpKrGmH/eFCSqJDA6CEeaFF6eoIKGyIJDNLIvqMI4dIZ9LIaNQIrpkI9t0JyZzHjduF1BgHldXMExaRls2ZkwBTky+KkSdFDeP/kOU9RODCcGSCqilCKCtE4/IIIjkJ40kHJtIFqJSE7FiE8FtChR9BjR09ERrC01lH0xhLkheUTxNcjgCWy61NiuVEzONBy2J9TuQ7iOH8AaC7d+H9a6g/J+uA4/GCYPtGIUVDJtMC6FTA61gA7tr6/998ix2+j1v/kZqHkdlKjxoPEBcTUhHbjvmQyydHiCJCiuJ/xuE8C+L7SqJ3wSFz+6M462k7J6x7ZTA9ITm4oYT9ZpL9ZxO/qhb6Mpw8v5+5yR3AT1vFT1uBDlxHDluI0BoNkRcTlE7SEOwGyyMCh6F/RmE9iqJ/ymI9ReEywmNyfKO0Lij1rKl3pbD3IzZ24cK4JQ66JxK4Ldj2tJwygJz2RV34Ctz9jhy/DVzATtxDkNrHExiKV1MLWC7DjGM/SuJ8R2F3CuO5CGJ0BOMt/iYvOGau8mkyKq1yJbVyI760o4e0Z5CyLNUvdxmxPlwyg1y0SBy2SZz6jFz8UBt9kJsAFJhEW87AWy98iyK6CCH6RGE3CSMyhqQxgKPr+Wiq/yhsRSfsgScwhuVyCeVyECi2nfm3V9M20xf20Rlyyhswy1mxhVvwgdvuu9os9pdr81UuaMxu5cTvJbsuabKrcizqtqrovSsnuWzoM+9orzMpqb/pagOpb89pdZOqe5bqv1etBhj3PF58UBsvD9Xt1U8rV8RpUDCsiulsxieuvKXmPy3m9a/oTfAkDDcl0gHnEIq1Gs0DMJumfdKkP48lehAl9U5mMAjmLgJlcXdltDNk+TFj/fGhtwGjzn2mEfus6Hegv8SiuUmi94ljs8bj8f/h9zwg+r4gfcA",c:"AwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAgMDAwMDAwMDAwMDAwMDAwMDAwMDAgICBAMDBAMCAwMDAwMDAwMDAwMDAwMDAwICAgICAgICAgIDAwMDAwMDAwMDAwMDAQEBAQICAgICAgICAgEBAQIDAwMDAwMDAwMDAQEBAQECAgICAgICAQEBAQEDAwMDAwMDAwMDAQEBAQECAwMDAgEBAQEBAQMDAwMDAwMDAwMBAQEBAQIDAwMDAwMDAwEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBBAIDAwMDAwIEAQQEAwMDBAQCAQEBAQEBAQEBBAQEBAMBAQEBAQEC",v:"9enZFAfx9emtDzzz6+bZFDzzIObHHTzz9enHHRzxy+m0Jjzz9em0Jivz9enyJjzz4vLrC/fw4vLHCTzzEO7rCzzz4vLZFK3t4vLHHfXv4vK0Jrny4vI5KDzz0PvrCynw0PsbCTzz0PvZFNXs0PvHHXvv0Pv3JDzzUPa0JjzzvgTrC8TyvgR6CzzzvgTZFI3uvgTHHVvxvgSGIDzzYwXrCzzzqw3ZFNLyqw0rFDzzqw0FFjzzYgjHHTzzZA7ZFDzzB+HZFCT6B+GaEir8zd/ZFCr8c93HHSr8B+HHHTr3Ft20Jir8B+G0Jtn3BN6iLyr8B+GiLwj5B+GJNSr89enrCwz29ekwCCr8pOXrCyr89emiL8f11eOPOCr89emPONL49enwOyr84vIsBCr84vKiLy324vKPOC/64vJ+Oir80Pu8Ayr80Pu0Jnb00PuQLir8u/qiLyr84vSPOCr8vgR8Bir8vgS0Jun6vgRmJyr81wzrCyr8qw3EDCr8qw3HHRH4qw1XICr8swW0Jir8JhbZFCr8xBPHHSr8hx/HHRn7hx8EHSr8XBzHHSr8hx90Hir8YSDHHSr8B+FSExcFNODZFBcF2t3HHRcFTt20JhcF69+iLxcFB+G4MBcF9ek8CBcF8OXrCxcF9emPOCUB9ekANBcF4vI8BBcF4vKPOKP+4vItMRcF0PsyBBcFu/SiLxcF0Pv9KhcFvgQ3BxcFvgS0JjMBhAO0JhcFvgQIJhcFVwvrCxcFqw2TDhcFqw33HhcF9hLZFBcFPA/HHRcFhx/HHQH9B+HZFGYGB+HHHVMJB+G0JlYIB+GiL8cF9enrC7sK9ekBEQUO5OfZFAUO5efHHQUO9en0IAUO9em0JvEL9emiL30H4vKgCgUOlu/rCwUO4vK0JnIL4vJoIgUO4vKiLwgG0PsPCwUO0Pu0JikJ0PtTIQUOe/7rCwUOvgTrC3gLvgSbDwUOvgTHHY8NrwPHHQUOvgS0HAUOqw3ZFDsKCQnZFAUOqw3HHW8G9enZFHoP9enHHRIP4vLrCzoP4vLZFL8S4vLHHYIQ0PvrC9QO0PvZFFET0PvHHYUQvgTZFH0Q",f:"AAABAAIAAAADAAQAAgADAAAABAAFAAYAAwAFAAQABQAHAAYACAAJAAoAAQAIAAoAAQAAAAgAAAALAAgABAAMAAAADAALAAAABgANAAQADQAMAAQADgAGAAcADQAGAA4ADwAJAAgAEAAJAA8ACwARAAgAEQAPAAgADAASAAsAEgARAAsAEwANABQAEwASAA0AEgAMAA0ADgAUAA0AFQAQAA8AFgAQABUAEQAXAA8AFwAVAA8AEgAYABEAGAAXABEAGQASABMAGAASABkAFQAaABYAGgAbABwAGgAVABsAFQAXABsAHQAYAB4AHQAbABgAGwAXABgAGQAeABgAGwAfABwAHQAfABsAIAAhACIAIAAjACQAIgAjACAAJAAlACYAIwAlACQAJgAnACgAJQAnACYAJwApACgAKgArACwAIQAqACwAIAAqACEAIAABACoAIAACAAEAAwACACAAJAADACAABQADACQAJgAFACQABwAFACYABwAmAC0ALQAmACgALgAoACkALgAvACgALwAtACgALgAwAC8ACgArACoACgAJACsACQAxACsAAQAKACoALQAyAA4ABwAtAA4ALwAzAC0AMwAyAC0ANAAvADAAMwAvADQACQAQADEAMQAQADUAFAA2ABMAFAA3ADYADgA3ABQADgA4ADcADgAyADgAMwA4ADIAOQA4ADMANAA5ADMAEAAWADUANQAWADoANgA7ABkAEwA2ABkAPAA2ADcAOwA2ADwAFgA9ADoAGgA9ABYAPQAaABwAPgA9ABwAHgA/AB0AHgBAAD8AGQBAAB4AGQBBAEAAGQA7AEEAPABBADsAHABCAD4AHwBCABwAPwAfAB0APwBDAB8AQwBCAB8AQABDAD8ARABFAEYARgBHAEQARABIAEUARwBIAEQAIgBJAEoAIQBJACIAIwAiAEsAIgBKAEsAJQAjAEwAIwBLAEwAJwAlAE0AJQBMAE0ATQApACcATgApAE0ALABPAFAAKwBPACwASQAhACwAUABJACwAUQAuACkAUQApAFIAUgApAE4ALgBRADAAKwAxAE8ATwAxAFMAVABRAFIAVQBUAFIAMABUADQAUQBUADAAMQA1AFMAUwA1AFYAOABXAFgANwA4AFgAVQA5AFQAVQBXADkAVwA4ADkANABUADkANQA6AFYAVgA6AFkAWgBbAFwAWgBYAFsAWgA8AFgAPAA3AFgAOgBdAFkAPQBdADoAXQA9AD4AXgBdAD4AQQBaAFwAQQBcAEAAQABcAF8APABaAEEAPgBgAF4AQgBgAD4AQwBhAEIAQgBhAGAAXwBDAEAAYQBDAF8ARgBFAGIARgBiAEcARQBIAGIARwBiAEgASgBJAGMASgBkAEsAYwBkAEoASwBlAEwAZABlAEsATABmAE0AZQBmAEwATQBmAE4AUABPAGcAUABnAGgASQBQAGgASQBoAGkASQBpAGMAZABjAGkAagBkAGkAagBrAGwAagBsAGQAZABsAGUAZgBlAG0AbQBlAGwATgBtAFIAZgBtAE4AZwBuAG8AZwBPAG4ATwBTAG4AaABnAG8AcABsAGsAcQBwAGsAbQBsAHIAcgBsAHAAUgByAFUAbQByAFIAUwBWAG4AbgBWAHMAdABwAHEAdQB0AHEAVwB0AFgAVwByAHQAcgBwAHQAVQByAFcAdgBZAHcAdgBzAFkAcwBWAFkAdgB3AHgAeQB6AHsAdQB6AHkAdAB1AHkAdAB5AFwAdABcAFsAWAB0AFsAWQBdAHcAXgB8AH0AXQBeAH0AXQB9AHgAXQB4AHcAewB9AHwAewB8AHkAeQB8AH4AXAB+AF8AeQB+AFwAXgBgAHwAYQB8AGAAfgB8AGEAXwB+AGEAaQBoAH8AaQCAAGoAfwCAAGkAagCAAGsAbwBuAIEAbwB/AGgAbwCBAH8AgQCCAH8AgAB/AIMAgwB/AIIAawCDAHEAgACDAGsAgQBzAIQAbgBzAIEAggCBAIUAhQCBAIQAgwCCAIYAhgCCAIUAcQCGAHUAgwCGAHEAcwB2AIQAeACEAHYAeACHAIQAhwCFAIQAegCHAHsAegCGAIcAhgCFAIcAdQCGAHoAeAB9AIcAewCHAH0A",eyes:[[-.0924,.1896,.0559,-.0334,.4199,.907],[-.0937,.2049,-.06,-.1202,.2313,-.9654]]},hippo:{s:.187,base:"teal",p:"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",u:"Aaem23TcNuFvEAyDBZuzT50DVuBYKUJk/n0Y+GSyMRqONMyZAZe4Lo3lcMX4a9k4Xw9TQ05LLGs0HHwBGHDKHFCiPDCbMEijMWLAM3DiMXUIQGghTFc1WjNJZwJKbN05c8wSbeHGPJfa+IrSDqGtWcq3W/qoTCmiXASoefLbZ7b4KqG37o7KEIL5Q6XFRAuVeeredtMRc+Ascf86bCI5Yz0yVFkjU10XTWUDQ2rrRl/RS1HBRkSvVS+uXBCqWOSpccznSMhZUqMdO53KD5HEIJTFIpDQNae39+CFNUKhbwrDet/xeNsSd+gndQIycxovazIuY0oeYFIOX1QBX1T3XFTnW1DaW0jNXDzAZC/BbxDFYeayIqC0SZn2WeaqcfvHZbvfdc8JeukZefYldgcvch4vcDIgakQTaEgEaUf+aEj4aEfsaEPkaz3iYUDMajDMVKUfLowV9rSbEduIbu/Ddh/eewPhYNK7IKOvFIbjTKDgYeS0cfvGW7rJLovwZ7kUfe4RfPkZeQIleBYlcislcDcXcDsDcDz2bUD2bj7xcjbvcDfqazrcci/gbyzWcyfcMr1gOKa6bsPvfPMWfRX8eiP+ex34fBjxex7yeSXzeSTvdinrdS3scjTtdDDueCj5dDERdygWeBgiewodfgYOf/0JeNYCWaYEF4bnNaG+atPKbPW+Xte1T6fUJorlBZLAKqK2VqboZbwlb/Y9fQwSfBwEeiAJfRYKfgwGfgz1fRb4fRPyexjsdiXjcyzfdCzleiL4eCgJeSAWeRMhfQoTfgoKfwL1evrebczXTJzwGIfjLJvBXrrPevHgZwW2Hx+JQsCoTqLcLI7dD4/HYKwBUJ7+Q5sn7o/J8tiIPbGxRL2sbd7IeBsgehMcdAQ0MXLnVkS/ehfmeB4eWtJNXKnzNZrLKo7aNIwEXLHZVvejaxbAfA7pfwgEfgkNfQ8TexwQeCgLdynvfgrxfQnpcCjVeRjhfArnfgLxfwD8f/4IfwEJfQkXeRodSbZI/oTm6uuFZBO0dh0kdw4qewEfffQVfu//fvH2ffbqd/rVeQrbfvb6XDm+eCTpeCYMeB0geg8hfQwWfg4AfQfofPflZeq3Ev2CScGtUKrQe+XsaLcHVqQNOapKSv9nccnwfQfscC/dXkfRfAobehIfdRYrdxQodSQiYFLya0UCfgb2SarFKo3fQJP0dc/3fP3mfRH0fgARegAkeQomcyAqdS8ReCLobxrIfPfodvHTduLbe+H2fOUBffcSewAheAQoWeRXcRHJHL2YKJAtbA1Cbxc5azUrWVcXYE4ddhQpcccEQqHLEYjaMIvzY7vZcu3LdBfReR7pfwQId/EpeQUldxMpdiEieCoGdijpcg3JcuzNbtzMc9PjeNb9d9cUdu4qc/w2ZSs/V1UmWlUeYTw4XwpTXsY/XKrvPpfcRpriPZH4W73FRfmVRiufYjnGdyTofvUKYMtAc/M0eg4hcx0teh8ReCf3dh7dcPvEbeHHbdHUcMfxcsoRcN8yZvhLaQ1GXyxIZgRLY+hMasYoZrX7aMjSbOXDdArNehjmeRrifgDvfRcGfBQVfgMMb+I2KZxCX60RfOnzcifZQlG4FU6e/TuQCN2GUbq7WdKyeunmacEjUqUiLqxTIPp7MiNvUjpOXEwsTVkxaf5IaMw0Z7jvbNXMcvvJeA3Zffzoet0IcgvIeBHafRTxf/j5cdEiK69XRKAwQZP8WazdePTYZjPJMmC+UUBKWEg4RmAsWShRbP9DE/SDIIkfVyFWTFU4VUk8UWL2YjbEcvfKacjUZ7fwddcZdwctcurNar7rd+LfcQfHYg2wcPXEeObhevTefAXldwHTbM3UZbX0b980VCZYUU86ZUz5ZEHTcRnMfPzkfer4fQYTdyIcbzvuZMbMa9/EZPqyVgajZuy3b9fTct/UcdjVcM7dY7PpZbkdZh9FZkgWZT/TZxK3eg3gfg0LeR4XcTYSZTjKYdu3XOurTf+bWvKna9rHbNLQcNPXZLTwY7H8akUKczHobUD2YEgpYUUrWlkIWjW4XumuRvCYO/OQOtCaN6q1M47pWKUFcdIjXDhDLAx3/GBT73E39GZLAnvhPuaUMOuMFd+HAZm2LYwZSwFmFQN9zXEeFeqFJJXF",n:"huUZh+AUj9wthebuhucYqr5CpM5HmdxChfgfgvL7j+vKjO7PgvUOts1a06FHvLJKtNpere1flQtEhhsXgxb1hgHdmO26jQjLiybgjDT/ji4gnyRKswZluOxnu9RhvrdQyZIhCZlJ5clvlO5AiBHZr/6eq9arofCts8Wu2ragAA6Cpxupgg8L1/R4JdNxU6ss54T30I8hyqtNytFpyu9yx/9yuBxlrjVRoEgrlUQDlj7gmjbLmw20qvujruKjqrrBxpjSVeCnPRKS2imOiwvPocQ7/851YPZSf/j5Ppja/4Pr3Yjq148p061V0ddv1O52zQF0zhRzwjhfuVBEsF0hqVz1qFHWqji1qDe2vAGVyeaRrt6mht/0p7w88oQW5YvWs6Hczo8d35pF271m1OBz0vh22Qx41yF0zkJgx1dJvmQpuWkBuGHZvVfArzyzuzOi78qPUxChf/n5H4wo4Yfq4PWG4fGGuAaYigHQkuE338JqEJI+25m/qci2jNAQu7FI551L57Zk3ddz3fR61gl32xp33D1p21VX0F5Gxm4ayHL5xGjXu1fCyFCvxjGa1RGKLautqA+m+ReDFgGD/vaB/QKB7imJ5Uib4Viq2WvI2XTe13gA2nMm4WBN6lda7ktl3yd05gp83vl659t3+a1g961f47FfwshfhuUWoAStu9Ch4InhML5hA8pzwdVlgf/4pBmsACCFORiRO+qSFeCHBf+BBRGC/j+R/Fml8F+u6XHM6nvp6XwM6XE09V5V81la8kln6yV45gx84fF68tB1AKhbCateFatcC8Fu1M1rhuMWow6qyAWO3bOh7IjcccgPTdJaB9d41c5sgvXzzsabJiGLVBOjdQbOfe33T99e7ZdE0ovtHwWFH+WILryfVsqzEp6xB5O/K6WyTvSdABKCrQagid7jwehsENh3UspRO6hFGJpIA6VY+7Nl89Z37wR+6x95+j9uBFRfCV1W/WFS+m89+H8H+3zl/3fTB2W0BlKfDkmZFiCHK8WYdQjQarv5AIXhIwqGIDmTGE2eF1urDmy/DHreCX/8FHcpDmZKDF1WC1hb/Utm5yt13gl65N93969iC55QE5VCCZtMFJI8fOwSXftWCsly4obtyqyyGQeEbA++XMe9zbCr/Y7HDKOrEaujHcSUIfeGJxeKKvqILtKTJMOXMrWm+7aZpOyrit7fsclT6rpnD6JUFJVC9plJ5LBf3Oh40Q512D9n9WFRFF5TFWVKIm8zI3oNHHnmGnPSE12sGk6fIT2WGpTCCYPqceIydRjWPCSWOQSPOuSSRtKgRs2jLeiMAfqBrv6fg/XsttdfAMFuJsFnMrFWJI8tAIsx2aVP39Ry2PZ41SZx3lVY5m45FmdHKm0yMnEcLnYAKHPdLWbELEqiMT6cRP2VSuCeTM6oTN6gVP+hRv+WAhuEpeirl7j+ytptMd9wYM1BadI3TqcsJocK84MUsaYryudw4ul5zhF04Eth42hD63kiHXQqMXAiNnIMN3HsN2LFPEqsSS6iPyybSgeZQTylTy+oRlbCRWLWPW8EKHcS+34N7Xsb+mpGDF9U7z9t8d969Px+zhZzkcXstaLX54bmJYfyY7ABetz9ffD0fe8NVwpcCJdH5Ibr66ukSh6dcQfHevXgdfXPYN21T9SmVOmkPUapSUKwP2XVKXfzAn/69X4IDHcrFl9RHl1QHDNxE+N6CBB+9ztwjPo0qq3Wm8bNqL3C5JDMIY7TYLXcYsrEWNKwUfGgUQ+fH5DOWagWdhXXUCCjUvWgW9S0Uba/Dpi52pjCur6tuanE2onr/4MVI8JpMCttKBp2OA5xThNiM1VQKFpRGXIx/34Q9nznI3HSPl3EPUWpUx2lUvKgJcSWCq6f7Kap6K2j66OsCYPpHYcYOaxNPARwRCVkThZiXBFWRkVQPVdGMG4pKngAGGe5NVq3R0SvPCOWI/SG9sKS1aqt9pyyEaWpI4veMo8cTcVSUR1eVyZUYh1LWRpXQ09KPmYrKnfyL1CpM0Oh/haDAcePNJ3FUrbBUbDIVqcdV+ZZUzVQZis+cBE5cRwzcDoPbDjbQjulNjqdOCaUWVHXcijYfRT9fBnyegckZj4scDAlfBkPfQ/sbyDMXjK6aEbtdDEMdDMLdi72",c:"BQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFAwUFBQUFBQUFBQUFBQMDAwMFBQUFBQUFBQUFBQUFBQUDAwUFBQMDAwMDAwMFBQUFBQUFBQUFBQUFBQUFAwMFAwMDBQUFBQUFBQUFBQUFBQUDAwMDBQUFAwMDAwMFBQUDAwUFBQUFBQUFBQUFBQUFAwMFBQUFBQUFBQUFBQUFBQUFBQUDAwMFBQUDAwMDAwMDAwMFBQUFBQUFBQUFBQUFBQUFBQUDAwMDBQUFAwMDAwUDAwMDAwUDBQUDAwUFBQMDAwMDBQUFBQUDAwMDAwMFBQUFBQUFBQUFBQUFBQMFBQMFBQUFBQUFBQUFBQUFBQUDAwMDAwMFBQUFBQMDAwMDAwUFBQUDAwMDAwMDAwUFAwMFBQUFBQUFBQUFBQUFBQUFBQUFBQMDBQUDAwMFBgUFBQMDBQUFBQUFBQUFBQUFBQUDBQUGBQMDBQYGBQUFBQUDBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUGBgMDBQYGBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUGBgYFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUGBQUGBgUGBgUFBQUFBQUFBQUFBQYGBgYGBgYFBQUFBQUFBQUFBQUGBgYFBQUFBQUFBQUFBgYFBQYGBQUFBQUGBQU=",v:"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",f:"AAABAAIAAgADAAAABAAFAAYABAAHAAgABgAHAAQACAAJAAoABwAJAAgAAQAKAAkAAQAAAAoAAAALAAoADAAAAAMADAANAAAADQALAAAADAAOAA0ABAAPAAUACAAPAAQAEAAPAAgAEAARABIAEAAIABEACAAKABEACwATAAoAEwARAAoADQAUAAsAFAATAAsAFQANAA4AFAANABUAEQAWABIAEwAWABEAFwAWABMAFAAXABMAGAAXABQAFQAYABQAGQAaABsAGwAcABkAHQAeAB8AGgAdAB8AGQAdABoAGQABAB0AGQACAAEAAwAgACEAAgAgAAMAAgAcACAAAgAZABwAIAAiACEABgAFACMAJAAGACMAJAAlAAYAJQAHAAYAHgAdAAkAHgAJACUAJQAJAAcAAQAJAB0AAwAhAAwADgAmACcADAAmAA4ADAAiACYADAAhACIAJgAoACcABQAPACMAIwApACQAIwAPACkADwAQACkAKQAQABIAKgApABIAJwArABUADgAnABUALAAnACgAKwAnACwALQASABYALQAuABIALgAqABIAFgAXAC8ALQAWAC8AFwAYADAALwAXADAAGAAxADAAFQAxABgAFQAyADEAFQArADIALAAyACsAMwAuAC0ANAAuADMALwA1AC0ANQAzAC0AMAA2AC8ANgA1AC8ANwAwADEANgAwADcAMwA4ADQANQA4ADMAOQA4ADUANgA5ADUAOgA5ADYANwA6ADYAOwA8AD0AOwA+AD8APQA+ADsAPwAbABoAPwA+ABsAPgBAABsAHABBAEIAHAAbAEEAGwBAAEEAQQBDAEIARAA8ADsARQA8AEQAHwAeAEQAHwBEAD8APwBEADsAGgAfAD8AHABCACAAIgBGAEcAIABGACIAIABDAEYAIABCAEMARgBIAEcAJQAkAEkARABKAEUASgBEAEsARAAeAEsAJQBJAEsAJQBLAB4AIgBHACYARwAoACYARwBIACgASABMACgATQApAE4ATQAkACkASQAkAE0ASQBNAE8ATwBLAEkAKgBOACkAKABMACwATABQACwAUQBNAE4AUgBNAFEAKgAuAFEATgAqAFEAMgBTADEAMgBUAFMAMgAsAFQALABQAFQAVQBSAFEAVgBSAFUALgA0AFUAUQAuAFUAUwBXADcAMQBTADcAWABTAFQAVwBTAFgAWQBaAFsAWQBcAF0AWwBcAFkAVgBdAFwAVgBVAF0AVQBeAF0ANAA4AF8ANABfAFUAVQBfAF4AOAA5AGAAXwA4AGAAOQA6AGEAYAA5AGEAOgBiAGEANwBiADoANwBjAGIANwBXAGMAWABjAFcAWQBkAFoAXQBkAFkAZQBkAF0AXgBlAF0AZgBlAF4AXwBmAF4AZwBmAF8AYABnAF8AaABnAGAAYQBoAGAAaQBoAGEAYgBpAGEAPQA8AGoAawA9AGoAawBsAD0AbAA+AD0AQAA+AG0APgBsAG0AQQBAAG4AQABtAG4AbgBDAEEAbwBDAG4AagBFAHAAPABFAGoAcQBrAGoAcABxAGoAQwBvAHIARgBDAHIAcgBIAEYAcwBIAHIAdABKAHUAdABFAEoAcABFAHQAcAB0AHYAdgBxAHAASwB1AEoASABzAEwAcwB3AEwATwB0AHUATwBNAHQATQB4AHQASwBPAHUATAB3AFAAdwB5AFAAegB7AHwAegB8AHgAegB4AFIAUgB4AE0AUAB5AFQAeQB9AFQAegB+AHsAfgB6AFIAfgBSAH8AfwBSAFYAVAB9AFgAfQCAAFgAWwBaAIEAggBbAIEAggCDAFsAgwBcAFsAfwBWAFwAgwB/AFwAYwCEAIUAYgBjAIUAgABjAFgAhABjAIAAWgBkAIEAgQCGAIIAgQBkAIYAZABlAIYAZgCHAGUAZQCHAIYAiACJAIcAiACHAGcAZwCHAGYAZwBoAIoAiABnAIoAaABpAIsAigBoAIsAaQCMAIsAaQBiAIwAYgCFAIwAiACNAIkAjQCOAI8AjQCIAI4AiACKAI4AkACLAJEAkACOAIsAjgCKAIsAjACRAIsAjgCSAI8AkACSAI4AbABrAJMAbACUAG0AkwCUAGwAbQCVAG4AlACVAG0AbgCVAG8AkwCWAJcAkwBrAJYAawBxAJYAlACTAJcAmACUAJcAlQCUAJgAmQCVAJgAmgCZAJsAcgCZAJoAcgCVAJkAcgBvAJUAcgCaAHMAdgCcAJ0AdACcAHYAlgBxAHYAnQCWAHYAngCaAJsAnwCeAJsAcwCeAHcAmgCeAHMAdAB4AJwAnAB4AKAAngCfAKEAoQB3AJ4AoQCiAHcAogB5AHcAfAB7AKMAfACjAKQAfACkAHgAeACkAKAAeQCiAH0AogClAH0AewB+AKMAowB+AH8AowB/AKQApAB/AKYApwCoAKkApwClAKgApwCAAKUAgAB9AKUAgwCCAKoAgwCqAKsAgwCrAH8AfwCrAKYAhACnAKkAhACpAIUAhQCpAKwAgACnAIQAggCGAKoAqgCtAKsAqgCGAK0AhgCHAK0ArQCHAIkArgCtAIkAhQCsAIwArACvAIwAsACJAI0AsACxAIkAsQCuAIkAjQCPALAAkQCyAJAAkQCzALIAkQCMALMAjACvALMAtACxALAAtQCxALQAjwCSALYAjwC2ALAAsAC2ALQAkgC3ALYAkAC3AJIAkAC4ALcAkACyALgAswC4ALIAtAC5ALUAtgC5ALQAugC5ALYAtwC6ALYAlwCWALsAlwC8AJgAuwC8AJcAmAC9AJkAvAC9AJgAmQC9AJsAnQCcAL4AnQC7AJYAnQC+ALsAvgC/ALsAvAC7AMAAwAC7AL8AvQC8AMEAwQC8AMAAmwDBAJ8AvQDBAJsAvgCgAMIAnACgAL4AwwDEAL8AwwC/AMIAwgC/AL4AwAC/AMQAxQDAAMQAxQDGAMcAxQDHAMAAwADHAMEAnwDIAKEAnwDBAMgAwQDHAMgAoQDIAKIAwgCkAMkAoACkAMIAygDDAMIAyQDKAMIAxwDGAMsAywDMAM0AywDNAMcAxwDNAMgAogDNAKUAyADNAKIAyQCmAM4ApACmAMkAzwDKAMkAzgDPAMkAqADNAMwAqADMAKkAqQDMANAApQDNAKgAzgCrANEApgCrAM4A0gDPAM4A0QDSAM4AqQDQAKwA0ADTAKwAqwCtANEA0QCtAK4A0QCuANIA0gCuANQArADTAK8A0wDVAK8A1gDXANgA1gDYANQA1gDUALEAsQDUAK4ArwDVALMA1QDZALMA2gDXANYA2wDXANoAsQC1ANoA1gCxANoA3ADdAN4A3AC3ALgA3AC4AN0A3QC4AN8A2QC4ALMA3wC4ANkA2gDgANsAtQDgANoAtQC5AOAAuQDhAOAA3gC6ANwA3gDhALoA4QC5ALoAtwDcALoAxADDAOIAxADjAMUA4gDjAMQAxQDjAMYA4gDKAOQAwwDKAOIA4wDiAOUA5QDiAOQAxgDmAMsAxgDjAOYA4wDlAOYAywDmAMwA5ADPAOcAygDPAOQA5QDkAOgA6ADkAOcA5gDlAOkA6QDlAOgAzADpANAA5gDpAMwA5wDSAOoAzwDSAOcA6ADnAOsA6wDnAOoA6QDoAOwA7ADoAOsA0ADsANMA6QDsANAA6gDtAO4A6gDSAO0A0gDUAO0A6wDqAO4A7wDrAO4A7wDwAPEA7wDxAOsA6wDxAOwA0wDxANUA7ADxANMA2ADyAPMA1wDyANgA7QDUANgA8wDtANgA9AD1APYA8AD1APQA8AD0APEA8QD0APcA1QD3ANkA8QD3ANUA+ADbAPkA+ADyANsA8gDXANsA+QD6APsA+AD5APsA9gD7APoA9AD2APoA9AD6AN4A9ADeAN0A3wD0AN0A9wD0AN8A2QD3AN8A2wDgAPkA4QD5AOAA+gD5AOEA3gD6AOEA7gDtAPwA7gD9AO8A/AD9AO4A7wD9APAA8wDyAP4A8wD8AO0A8wD+APwA/gD/APwA9QD/APYA9QD9AP8A/QD8AP8A8AD9APUA8gD4AP4A+wD+APgA/wD+APsA9gD/APsA",eyes:[[.1272,.1949,.1247,.6149,.1492,.7743],[.1118,.2063,-.0292,.4753,.2793,-.8343]]},rabbit:{s:.192,base:"jade",p:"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",u:"rgCfNI4UxCZp0eOOvpjhyJUnxKZCtAJm3nEv5WCy09aRoLLhj9MloLAUwc9j1Sxv3WFK3HoB3WG22SqPvgiUxjygzFu4yW/kz3IazVxIuDVapglZrM1Ql8Qnhugcg+0QhuzjuNagmOy6if3Ugf/3g/oYhP8cgvQHj94wkwNCnyZJskdHxWM0x3ARwm3vvV7LtES1pimwoQSsjQHKlhm/pTK4qUnHtVrQtGPqt2gIuGEmsFI3pUQ5kyI4igsvhfIeg+wKhfAag/0Yg+4JgvvuiADVi/vQhALjiA/ZkiTNmzbJokLKplHZp1jrploEqVgbqFEqoEYskTEmjCInhgohgvgOgv0LhPcZgwAXgQAJggL1hvjehgDcgwzrggTziQbVg//rgQj5gQQJgwAUgwAVgf3+gQT7gg0KhxkciSYXjTISmD8loU4em0oSnU8CoVLuoU3fmkHZji3giiTihxnlgxPyhh7tiSXqjS/kkTflmUbmkj/zkj8EkTwOl0IblkAblDUojCoehR4IghIEgg78ggb0gv0SgwcTgxEOgxcBhBPuhPzkhQbigg38gxX/hBv/hBwBhSEDiizxkDntiy/xhyf9hiIIiSkSjDEMiiXkjjLphiUBhBv/ghH5gwzwhhDgjTQMnEchmEcRkkAGjjb1jC7qiyoZghEJgxMGhBoAhBz9hycAgxj9hyf2hR3zghH6ggwFgggJgxgEiCoFjzcThyX4hSD5hBbwhBLshhfloFMFhA8WgxYLgxb8iCbuo1UMhBUShBgJhBsDhR8MhR0NhR4IgQYJgvL5g+j+g+kDgfgFgfsDhyb5iijokijQiB/kgxf8ghP/hBPvhiIIhh0SggsJgQf6hh/ujDQAhBgOgxMEhB0Chh4ThBIUhgojht8Kh9n4iNb9iNgBhtz+iQbViyTfiSv2hSH8gxX+gvzzgQUDhBgLhyYNiCoJiCr7hBfvhyPxgxb/hRgTgxYDhRfrgwnrgxT6gxMFhSALgvcRhesYgg77gw3xhR72iibliybikuXGht0EhtwCjMwBg+z6j90viQQthhcZhhoZhhwVhRsQhh4ThR4MhiELn0ziAXcsCnvhLnYOGW85kT37iCv+hyYBhxzkhhXjhhbmidoZhOgMhBYQgxYHhBz9gw7uhAnmhiEIix4mjScmhvfeg/Lsgg38hR8FjjcKpEI5j84clckqqvejkx7FixrWiR7hiSbthyf7lUUBzXQKSV0uPm4ICH/6EnsZGXfcqlXZkj7whyERhxwZiBoiliY7milAkRY6hvPhgvb1jzjzmkwBpFcDrmEHmya8lB7EjR3TiSPkiiztkTrrqlTX3nbfIHv2XFUUCnohmEMdnE4D1Xf71HYOqVcejTQQhyEViBkjjxc1mexHt5kPh+PnnSdGoypLuxJpHF5QF27F13Xltmf6q18BpEXKoCi3mCLAkyPJjyXTkjLYpELHyEGi9lWjH3PTFH30IWk/00dfkyQ3hBsGjCvlySdspjNKjR0sjRcxjhE2mxZJoxpTmBBHjxI3lxhDox9RqfVcgQcDg/kVvR2YoCO0mCXBlyPCmyO7qieruDuqumjrvmz3znTwt0NPryhZvBxnpQ5XnwlSoAtSpgZZm+5Lgfv8tAybrA2hqxakqRyoqierxTKb5Gi94nvz3noFyDljyCRsxgpxt/lou+tpst1ejdTiv++Uz/aL1A6K3CyO0zeX6nng7nI03Sty3/d6zdhts8lVzd6R6gmD9TCL13Tg8B17zrRZDxmE",n:"UkW8czHsVF4OcBrLVealccYASBplXDZEeiANfBfxdvfTU6zRJIvfRsJWagRGdwsqehwWeiQDeh3seQvabQm/cRbKdCngczXxdS8NdCYiaBdFWf1bWfpaRZsgF4P4EITsHIncaNLHSM6kCYLwAoLyAoPnAYEADoswOOBtQfhtTglkYR9McDAkcjgIbjzubDvfZSrAWRWnVACgNvaNQwaVVh2nXDa7Zj/WZkruaEkCaUIdYDFDUR5dPAVwLvZ2Idt1FbBgEYIDAoH8EITrCoXgA4H3KrehHe+FJvWHOAyPTDGmVDm0WU3QW1fvWlr9XFQWWkI8SipfMRZzKP94H+16ENV2C7VmCoIF/oL0/4H2AYXgCYH8EI7LEuaFDN2GCorTAYEC+oTl/IH2/4H1AIEA/8Nv+sdxB+d8GvZ8Hxh5ISN2QTJhU1MvTGQST2P3VF7yVFTTSUSyMjaYJhuKG/uECuSEFgqDISSLLzOWOk6vSl3UP274P277Pm0SR14vPDtfMxBzJA55CP9/AOB79spy8sRvCo019YTn7oL56YTx8ITqCILwFbabAeWE/OOEAQSBCCaHCzSNKEqhO1/EMHX6J3n4I3kOK3cPLVVU9DF1/C13Awh//vp/9Nt568Bs3M1vz40VsqTauJf9wJL7y43204r5186T9OSF9d2GAAGBCiKGEjWODTWNI1irH3rzEX4ADH4KCH4KGHYqDx56KS1vABp8+QF/6+V658pw3K1Zr6AS8IIB6IXt6oP52ocBtLi459CN8eGG/geB/iiHADWNBzuQAGi38n4B6H376nwQ+X8I/HknCzZz8R172B115Qd8+ex998Zx5qVV4osn44QA9IL5+YH554nc2Kit6cuP99+GAhCC+jGL9jaO61Gg3nnv2XgJ1nj+2HgK3HoE41Nc4xJ6AiJ6/QV//PN+98dx/qNX7Ikp24cH1oj71oj98YzQ8KWo9sOR6vCE9dSJ/6mk/ofZ7IMA7YL/4IX/BoToIKxa9stz7+V7+Q1+7R168zNzy2Y33Xr73HkLzHT663sZymfM30+i9D2R7iCG5eWH8QeC+jCKCEyaFWi7RDKhfPUbfPDodtL+cdMmJUtgCR97BhF+5Qh83uF34Nl1JtVxDJq16oP96oP45IT98YIIDaml69CM1OaM0+qLH6unCoQa84IH4IX/y44VqbTLAcCSKQx4oxNVvtdl0ONy3/x78RJ9BiR6GSR3FP59T6oxasfXfvjwfu77X9a3OwiQM0KhAkGT8SmJ4AuGv/SUt+ib0S+UIcSVBYswx5QitZsNrKYfp7Ets8JQvd5n0PZ15QV89Rh8BDF19C12+yF7DAh+WKfpRhaZPWvjTWMWaCg8EhWEAiuICjqQ/DqP6C2MzhWN07GooEkm9c10tPabq+Smmhq5kTfmgxn+idT0mbYMpa4iqbc4rdlYuu5oxwBx2hx27zZy8UVpz1FV11dT/y92Rf9rITiTBme2Amy9HHoVGGlD3GvH3Eug60ia3DeT0y+TuRCYrAWgvBiX1TmX1Eeh2Fqw43v0B34M+X//53Mw4l1R1z1nxhdvuP1po+RRmN0/mMEkk74Dj8znmdvAn+uxlfa8qhCktzCkx1KyzmbG5Xz6+38H2HAszGM8tz9TrBtbpflZlMkkhvUiheICh+Dqj/LHj97RkRLFnzK/q1bavGru0XYJuGUcnkkjkSsuiAYok8ANg+0Og/Xthu3iiSPjmEXpsWP4oFEUiysYgwwRi9LwhyDpjzjwhiT4",c:"BgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgY=",v:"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",f:"AAABAAIAAAADAAQAAgADAAAABAAFAAYAAwAFAAQABgAHAAgABQAHAAYABwAJAAgACgABAAAACwABAAoABAAMAAAADAAKAAAABgANAAQADQAMAAQACAAOAAYADgANAAYADwAIAAkADgAIAA8AEAALAAoAEQALABAADAASAAoAEgAQAAoADQATAAwAEwASAAwADgAUAA0AFAATAA0AFQAOAA8AFAAOABUAFgAXABgAEQAWABgAEQAQABYAEAAZABYAEgAaABAAGgAZABAAEwAbABIAGwAaABIAFAAcABMAHAAbABMAHQAUABUAHAAUAB0AHgAXABYAHwAXAB4AGQAgABYAIAAeABYAGgAhABkAIQAgABkAGwAiABoAIgAhABoAHAAjABsAIwAiABsAJAAcAB0AIwAcACQAJQAfAB4AJgAfACUAIAAnAB4AJwAlAB4AIQAoACAAKAAnACAAIgApACEAKQAoACEAIwAqACIAKgApACIAKwAjACQAKgAjACsALAAmACUALQAmACwAJwAuACUALgAsACUAKAAvACcALwAuACcAMAApADEAMAAvACkALwAoACkAKgAxACkAMgAxACoAKwAyACoALAAzAC0ALgAzACwANAAzAC4ALwA0AC4ANQA0AC8AMAA1AC8ANgA3ADgANgA5ADoAOAA5ADYAOgA7ADwAOQA7ADoAPAA9AD4AOwA9ADwAPgA/AEAAPQA/AD4APwBBAEAAAgA3ADYAAgABADcAAQBCADcAAwACADYAOgADADYABQADADoAPAAFADoABwAFADwAPgAHADwACQAHAD4ACQA+AEMAQwA+AEAARABAAEEARABFAEAARQBDAEAARABGAEUAAQALAEIAQgALAEcAQwBIAA8ACQBDAA8ARQBJAEMASQBIAEMASgBFAEYASQBFAEoACwARAEcARwARAEsASABMAE0ASABNAA8ADwBNABUASQBMAEgATgBMAEkASgBOAEkAGABPAFAAFwBPABgASwARABgAUABLABgAUQBSAB0AUQAdAE0ATQAdABUAUQBTAFIAFwAfAE8ATwAfAFQAUgBVACQAHQBSACQAVgBSAFMAVQBSAFYAHwAmAFQAVAAmAFcAVQBYAFkAVQBZACQAJABZACsAVgBYAFUAJgAtAFcAVwAtAFoAMQBbADAAXABbADEAXAAxAF0AXQAxADIAWQAyACsAXQAyAFkAXgAtADMAXgBfAC0AXwBaAC0AMwA0AGAAXgAzAGAAYQBgADQAYQA0AGIAYgA0ADUAWwA1ADAAWwBjADUAYwBiADUAXABjAFsAXgBkAF8AYABkAF4AZQBkAGAAYQBlAGAAZgBnAGgAaABpAGYAOABqAGsANwBqADgAOQA4AGwAOABrAGwAOwA5AG0AOQBsAG0AZwBmAD0AZwA9AG0AbQA9ADsAZgBpAG4AZgBuAD0APQBuAD8AbgBBAD8AbwBBAG4ANwBCAGoAagBCAHAAQQBvAHEARABBAHEAcQBGAEQAcgBGAHEAQgBHAHAAcABHAHMARgByAEoAcgB0AEoARwBLAHMAcwBLAHUATAB2AHcATQBMAHcATgB4AEwATAB4AHYAdABOAEoAeABOAHQAUAB5AHoATwB5AFAAdQBLAFAAegB1AFAAewBRAE0AewBNAHwAfABNAHcAUQB7AFMATwBUAHkAeQBUAH0AewB8AH4AfgBTAHsAfgB/AFMAfwBWAFMAVABXAH0AfQBXAIAAWACBAIIAWQBYAIIAfwBYAFYAgQBYAH8AVwBaAIAAgABaAIMAXQCEAIUAXABdAIUAggBdAFkAhABdAIIAWgBfAIMAgwBfAIYAYgCHAGEAiACHAGIAiABiAIkAiQBiAGMAhQBjAFwAiQBjAIUAXwCKAIYAZACKAF8AZQCLAGQAZACLAIoAhwBlAGEAhwCMAGUAjACLAGUAiACMAIcAaACNAI4AZwCNAGgAjgBpAGgAjwBpAI4AawBqAJAAkQBrAJAAkQCSAGsAkgBsAGsAbQBsAJMAbACSAJMAjQBnAG0AkwCNAG0AaQCPAJQAbgBpAJQAlABvAG4AlQBvAJQAkACWAJcAkABqAJYAagBwAJYAkQCQAJcAbwCVAJgAcQBvAJgAmAByAHEAmQByAJgAcABzAJYAlgBzAJoAcgCZAHQAmQCbAHQAnACdAJ4AnACeAJoAnACaAHUAdQCaAHMAdgCfAKAAdwB2AKAAeAChAHYAdgChAJ8AmwB4AHQAoQB4AJsAegCdAJwAegB5AJ0AeQCiAJ0AdQB6AJwAdwCgAHwAoACjAHwAeQB9AKIAogB9AKQAfACjAKUAfgB8AKUApQB/AH4ApgB/AKUAfQCAAKQApACAAKcAgQCoAKkAggCBAKkApgCBAH8AqACBAKYAgACDAKcApwCDAKoAhACrAKwAhQCEAKwAqQCEAIIAqwCEAKkAgwCGAKoAqgCGAK0AiQCuAK8AiACJAK8ArACJAIUArgCJAKwAhgCwAK0AigCwAIYAiwCxAIoAigCxALAAjACyAIsAiwCyALEArwCMAIgAsgCMAK8AjgCNALMAjgCzAI8AkgCRALQAtQCSALQAtQC2AJIAtgCTAJIAswCNAJMAswCTALcAtwCTALYAuAC3ALkAlAC3ALgAlACzALcAlACPALMAlAC4AJUAlwC6ALsAlgC6AJcAtACRAJcAtACXALwAvACXALsAtQC0ALwAuAC5AL0AvgC9AL8AmAC9AL4AmAC4AL0AmACVALgAmAC+AJkAlgCaALoAugCaAMAAwQC+AL8AwgDBAL8AmQDBAJsAvgDBAJkAngCdAMMAngDDAMQAngDEAJoAmgDEAMAAnwDFAMYAoACfAMYAwgChAMEAwgDFAKEAxQCfAKEAmwDBAKEAwwCiAMcAnQCiAMMAyADEAMMAxwDIAMMAoADGAKMAxgDJAKMAxwDKAMsAxwCiAMoAogCkAMoAyADHAMsAzAClAKMAzACjAM0AzQCjAMkApQDMAKYApACnAMoAygCnAM4AqADMAM0AqADNAKkAqQDNAM8ApgDMAKgApwCqAM4AzgCqANAAqwDRANIArACrANIAzwCrAKkA0QCrAM8A0wCtANQA0wDQAK0A0ACqAK0A1ADVANYA0wDUANYA1QDXANgA1gDVANgA1wCvAK4A1wCuANgA2ACuANkA0gCuAKwA2QCuANIArQCwANQAsQDUALAA1QDUALEAsgDVALEA1wDVALIArwDXALIAtgC1ANoAtgDbALcA2gDbALYAtwDbALkAuwC6ANwAuwDdALwA3ADdALsAvADaALUAvADdANoA3QDeANoA2wDaAN8A3wDaAN4AuQDgAL0AuQDbAOAA2wDfAOAAvQDgAL8A3ADAAOEAugDAANwA3QDcAOIA4gDcAOEA3gDdAOMA4wDdAOIA3wDeAOQA5ADeAOMA4ADfAOUA5QDfAOQAvwDlAMIA4ADlAL8A4QDEAOYAwADEAOEA4gDhAOcA5wDhAOYA4wDiAOgA6ADiAOcA5ADjAOkA6QDjAOgAxQDpAMYAxQDlAOkA5QDkAOkAwgDlAMUA5gDIAOoAxADIAOYA5wDmAOsA6wDmAOoA6ADnAOwA7ADnAOsA6QDoAO0A7QDoAOwAxgDtAMkA6QDtAMYAywDKAO4AywDqAMgAywDuAOoA7gDvAOoA6wDqAPAA8ADqAO8A7ADrAPEA8QDrAPAA7QDsAPIA8gDsAPEAyQDyAM0A7QDyAMkA7gDOAPMAygDOAO4A7wDuAPQA9ADuAPMA8ADvAPUA9QDvAPQA8QDwAPYA9gDwAPUA8gDxAPcA9wDxAPYAzQD3AM8A8gD3AM0A8wDQAPgAzgDQAPMA9ADzAPkA+QDzAPgA9QD0APoA+gD0APkA9gD1APsA+wD1APoA0QD7ANIA0QD3APsA9wD2APsAzwD3ANEA0ADTAPgA1gD4ANMA+QD4ANYA2AD5ANYA+gD5ANgA2QD6ANgA+wD6ANkA0gD7ANkA",eyes:[[-.1106,.2104,.0838,-.137,.424,.8952],[-.1113,.2014,-.0715,-.2824,.4307,-.8572]]},guttus:{s:.208,base:"rust",p:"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",u:"zBKOHJI5B15Vuryuwy6bumXiwUpS/Qx+46xatpkKq+GnuC2hyl+/1ngE3GNHwypn3AB6r9tbntRDid8cj9Leo+2rsBqhvUKqu13KtGb+yGktzlJTviRn0gh2q/xemOtGl94+h+8jgu/8jt/TnPSzqRuntz2srUnBoU7irF8L93gqtlE/wz5dyx5wrwphogJWlvJElOY9iu0qhOoNiOTgkePJmA25ojG6oDfBmjrPlkHmlEIP0HULEngnulwzlyc9sCRbwxhtpgdanAZOmPVIl+xEjus0hfcdgvIChfDli+zSlfS9lA+/kvnBiPfWh+rhgvP1gvsOhu8gj+g1muRGne5NmwhNmBFHngZRmAFJkAw7hRwOsGIJBXE6CH4Pw2kkki8riS78jS3hlDHSoTK8oyGwjhTMliXFmSrDix/ZiiHghRzxhRsNkgA/9Al+zHAeFHjdUGAWGVtVxWI2zF++iRXahAsbjvo3jeMugf4FkCEyn/tSnO1MmuRHj/A3ie8ohegUgfkAhO7uhvXfhvvciwLOjBvTkyLIlifHjB/WhxnkhArngg4EhwollPNChBXugg3/iP4rjO0xgv8Skxs8nvlRmvJKm+ZJkOU2iewnhvEfgvsLgvX4hPXohgfeg/zohQ3l2HUd7XI1yWsnwGje33rwwG0HyGE8iCLoiyTchxLfhQniggHug/XtgvcNh/ooifMrgQn+gvUPhvEhiPQpiQkskg4+o/FVmu5Km95FkeI1iuophuschOgNg+38g/7qhQXihfzhhA3qhhflHx14V10EzkunjBQuiB7khhztgQb/gxT6hBLqgwjqgf32g+0GhuUUiOQfjuIwj+QyjfQ1jwE5lfxElApChAcZhukbh+kfgvYFgf39gvcMiPImgv8Rgf75gf71gwTrhALnhBTthyYNgw0Tg/zsg+/zg+z1gf/4izANhfgfhegTgvX8gu8HheYQhuEUgv4NgwYWhR0JiCcMii0KjgA3ieYjh+cchesYg+4Kgf39hBjxiCn1jDIGjB8qhR8EiCUSgxYJkjMnlEERjzoChR75gQIDg/EOhPEZiPookBk2o1UQmkblkz7qhhTkgvP7gvIHidwahOgKhOcGheEJhekWkjoasGHugxL3ht34huD2hOMEhhQdiiIfhxUhg+oBht/3g+sCiPcnolLprF8MgxcEitD+idQGgvD6g/AMheYOheIAgv/tjinamUTkp1nuzHT5pFIghxsbgv8RggoKiCoIlEINpVMfoEA0iCgNmCc+kOg3g+n7gfv6lM4suO5nlEEMsWLslkX+jBrSr6fYjM34heMJhOYBgv0RhPQZg+/wkCLPl0XrrmEFxnEFy3P5o1QWl0EcqVYirlolrFcokTkXkjEokSotiv0wiibkii7/h+ogtr1Pn8jFht78heEHhOQIhOoRg+n4jfbKkDTipFf/rV0VtGUO0nYJ0W4quWAsrlolmkUekDQfmjrQlD/okTflqja0nj8xoyVOkAU8rlbTjzoGidUGl8swjdPkheL/heMIheIFl73mku7DlkDipFYPp1cXrFwXvWYjw2UvsFoop1Ino0M2qAmliCPrkxPBiCLnlDgjuyFlxidqy2A/xWYwu2AtvGQnt2UarFwWp1gVljbUoLnUitL5g+kFgxAMhyPzitADpqYI0qW0iSz57ncpsF7iu/iVi+rUrhChhPrjsUhEpVcSmPi3lMnapxOon04b0FCq+0xmr6EViNkJgvP+g+j9hd8BmMDemjLGoVIWqVAusF4fwGMv2Go67ldbk8EN7iGHxwhxs6QpnLTskMjpo826nk8PnkwasVsoz95wu2UgvfqUv5jf",n:"dA3NdwfTdB3XZ+y4bxXHakPsWlj1fg4CedoDXrfTXuutaBa7cyncdirseCgFTmQGeO0kX8U8No0CG4fmOZvMV+qmYf6uax3DazveZEvscToEdDAXWlUcdRcsSa0+QKtGIob4CoTnEYP1M5jLTuefWPKmZhm5X0fUU17tVFDMfgz4Z0ElbTkhYFAYV81NOKJAO61LHoUBB4bcF4MBIYbwNpzIQ+CZTQSbUi+rSlzRRGntOGfPPSOWfvH0VAtfQ103VVUpaDguSr9QMaJFPKtJLY8lBYfaBYPtDoIFE4P1J5PMQ9acO9+VPc6cH5i+G4bqDYICBoEIB4fZCobePZsvSLdLMKRJMrdbTDFZLmNBKmk6HlxSBfh/XtZKYAStBy2JE2q9LnbyNW7cQl3IVDCuUvufL+OON+2PSjGlL2PBKnPeHnnoGXvt/H/6kDrx0QmLMdiSYrfcQa1H5bhlowpW/GhIFm85HWVIDFtYBRd9HsRrR7pPRrRKOJUnBITkBYfaFYTsB4IMEoICFYnaGZu3L9eSH8yQOPiPRTWkLHDXIXTZDnzrDn71C34CCXklC3E5DHUwGGZIG05gEhd8O/dwR71RQrVOO5gsC4fcCYbeB4XhBYEBCYMWEIXnDZe6EpyzGe2FxgiPMjiZbT/uPUJZBRJ+pcdEj9zSDtuHKQ2IH27JFXLMA370+H3q9n73AX0XAHokB3A8/m8+BmpFG0dmLSByPfNuUcVOQ7FKMIsODYnXCofbDYbeGIP+E4MJA4H7CI3LFJe7D8qOFeCH0XXwqVAuCWNPInYiGe6FBsyM/+SE+K+e+pDE/obeA4H/E4MEF4XoFIfhDInUDofbHYokKqtVPb9bQgVsGjJyDjtw/G1B+mxD/G4//Hct+H0Y/n/9/n70/3/2C3bTCnjYGCeJ7OuE8iaIA3fV9Hja7H39AnnZMHb/AHoi8HYr9XA79WtE8m1A/0dpCztwFx16+8tz7atc6rFh/4H8D4nXEYfcEIXlEoIEA4Tn7Ibi5Jm72bGk0OiN7siQ5uiG67KezeePxbWtzJ/A5YrY/oTkDYPxCoTn/YTl5IT/yLRVwMdeyL5d4vN79jJ0/kZq72lG8WtC7XA66HA3921AP1o/YEfVE1+u3nr45Hfd5W7G5hSF2eWK4RCG63bW4njj63jd2j6YPyybWUg2Cy122ltQ220273M0924+9GRN70Vp7il3ysVjvb5Vucxcp91Uu6Av54QK/4Pt9ITq1pLQwqa/tc6nstWl3LShuu2YxT6i63ng+3/6w2zkmAK34uSIZE7yJj1p0Pd1sR1fzmws53ck6W09A3YvDFFh6yx1xctjwbpVr7hDqdBOn9hIsKEaupnnprnKocHHrNaryLWqwr2nx9yV0SKPMGK+LHMf7n0SolTwslsq3ncd43gd6XI07nsb8x17ygBzxrFRs688tK8+rLg+ktItitPzl8fUob/Jtq3CxrWsDb6UQW39Dk5ko9lOsLq6rvugxPCRXje/MlhN32ZDzXMSznMW4noV5ngg5nMvvkhSwgFvvLFIvK1EuKg5raorlb30kcjonrrYpbXQq8m0R7a13Yb52VBbJXn0ytyTmsnMkQXCjdfekM7glsHilcHmnLMQsKsyu6tBu7hOwhBt1mBI7HQxE3glJHn10Hb7qlkbjwo5/xJ+b/s+TSSiZtfB/pA8sj5OBHfTqPalHzeSQDOf0HLjpu9X98xzi9kchBPsnk/s2WnD83736mpC5GZGwTNitMlWu6M0rqAPnbLsk8rdiefbmivCxla3hx0ajwXGnD7QsmEaxVtBtP9mvKM1sKDqnsHOiwjPl8TalfZDk0AN",c:"AwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAQEDAwMDAwMDAwMDAwEBAQEDAwMDAwMDAwMDAwMDAwEBAQMDAwMDAQEDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwEBAQMDAwMDAwMDAwEDAwEBAQMDAwMDAwMDAwMDAwEBAQEDAwMDAwMDAwMDAwMDAQEBAQEBAQEBAQEBAwMDAwMDAwMDAwMDAQMDAwMDAwMDAQEBAQEBAQEBAQEBAQMDAwMDAQEBAQEBAQIBAQMDAwMBAQECAgEBAQEBAQEBAwMDAwEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAgICAgEBAQECAgICAgIBAQEBAQEBAQEBAQEBAQEBAQEBAQECAQEBAQEDAwMBAQEBAQEBAQICAgEBAQECAgIBAQICAQEBAwMDAwMDAQEBAgEBAgICAgEBAQICAgECAgIBAwEBAQEBAgICAQICAgICAgICAgEDAwMDAwEBAwMBAQEBAQICAQECAgICAgICAQMDAwMBAQEBAgICAgICAQMBAQEBAQEBAQMDAwMDAwEDAwMDAwEBAQEBAQEDAgICAgIBAwMDAQEBAQECAgEBAQEC",v:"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",f:"AAABAAIAAAADAAQAAgADAAAAAwAFAAQABgABAAAABwABAAYABAAIAAAACAAGAAAACQAEAAUACAAEAAkACgAHAAYACwAHAAoACAAMAAYADAAKAAYADQAIAAkADAAIAA0ACgAOAAsADAAOAAoADwAOAAwADQAPAAwAEAARABIAEAATABQAEgATABAAEwAVABQAFgAXABgAEQAWABgAEQAQABYAEAAZABYAFAAaABAAGgAZABAAGwAUABUAGgAUABsAHAAdAB4AFwAcAB4AFwAWABwAFgAfABwAAgABAB8AAgAfABkAGQAfABYAAwACABkAGgADABkAGgAFAAMAGgAbAAUAGwAgAAUAIQAdABwAIgAdACEAHwAjABwAIwAhABwAAQAHACMAHwABACMABQAgAAkAIAAkAAkAJQAiACEAJgAiACUAIwAnACEAJwAlACEABwALACcAIwAHACcACQAkAA0AJAAoAA0AKQAmACUAKgAmACkAJwArACUAKwApACUACwAOACwACwAsACcAJwAsACsADgAPAC0ALAAOAC0ADwAuAC0ADwANAC4ADQAoAC4AKQAvACoALwAwADEALwApADAAKQArADAALAAyACsAMgAwACsAMwAtADQAMwAyAC0AMgAsAC0ALgA0AC0AMAA1ADEAMgA1ADAANgA1ADIAMwA2ADIANwA4ADkAOQA6ADcAOwA8AD0AOAA7AD0ANwA7ADgANwARADsANwASABEANwA6AD4ANwA+ABIAEgA+ABMAPgAVABMAPwAVAD4AQABBAEIAPABAAEIAOwBAADwAOwAXAEAAOwAYABcAEQAYADsAFQA/ABsAPwBDABsAHgBBAEAAHgAdAEEAHQBEAEEAFwAeAEAAGwBDACAAQwBFACAAHQAiAEQARAAiAEYAIABFACQARQBHACQAIgAmAEYARgAmAEgAJABHACgARwBJACgAJgAqAEgASAAqAEoAKABJAC4ASQBLAC4ATAAqAC8ATABNACoATQBKACoALwAxAEwANABOADMANABPAE4ANAAuAE8ALgBLAE8ATABQAE0AUQBSAFAANQBRAFAANQBQAEwANQBMADEANQA2AFMAUQA1AFMANgBUAFMAMwBUADYAMwBVAFQAMwBOAFUATwBVAE4AUQBWAFIAUwBWAFEAVwBWAFMAVABXAFMAWABZAFoAWAA5ADgAWABaADkAWgBbADkAWwA6ADkAXAA6AFsAXQBeAF8AWQBdAF8AWABdAFkAWAA8AF0AWAA9ADwAOAA9AFgAOgBcAGAAPgA6AGAAYAA/AD4AYQA/AGAAYgBjAGQAXgBiAGQAXQBiAF4AXQBBAGIAXQBCAEEAPABCAF0APwBhAEMAYQBlAEMAZgBjAGIAZwBjAGYAQQBEAGYAYgBBAGYAaABpAEUAaABFAGUAZQBFAEMAaABqAGkAZgBrAGcAawBmAEQAawBEAGwAbABEAEYAaQBtAG4AaQBuAEUARQBuAEcAagBtAGkARgBIAGwAbABIAG8ARwBuAEkAbgBwAEkASABKAG8AbwBKAHEASQBwAEsAcAByAEsASgBNAHEAcQBNAHMASwByAE8AcgB0AE8AdQBNAFAAdQB2AE0AdgBzAE0AUABSAHUAVQB3AHgAVABVAHgAdABVAE8AdwBVAHQAdQB5AHYAUgB5AHUAUgBWAHkAVgB6AHkAVwB7AFYAVgB7AHoAeABXAFQAewBXAHgAWgB8AH0AWQB8AFoAWwBaAH4AWgB9AH4AfgBcAFsAfwBcAH4AgACBAIIAgABfAF4AgACCAF8AggCDAF8AfABZAF8AgwB8AF8AXAB/AIQAYABcAIQAhABhAGAAhQBhAIQAZACBAIAAZABjAIEAYwCGAIEAXgBkAIAAhwCIAGUAhwBlAIUAhQBlAGEAhwCJAIgAYwBnAIYAhgBnAIoAZQCIAGgAiABqAGgAiACJAGoAiQCLAGoAZwCMAIoAawCMAGcAjABrAGwAjQCMAGwAbQCOAI8AbgBtAI8AiwBtAGoAjgBtAIsAbABvAI0AjQBvAJAAkQCSAHAAkQBwAI8AjwBwAG4AkQCTAJIAbwBxAJAAkABxAJQAkgCVAJYAkgCWAHAAcACWAHIAkwCVAJIAcQBzAJQAlABzAJcAcgCWAHQAlgCYAHQAcwB2AJcAlwB2AJkAdwCaAHgAdwCbAJoAdwB0AJsAdACYAJsAnAB2AHkAnACdAHYAnQCZAHYAeQB6AJ4AnAB5AJ4AnwCeAHoAnwB6AKAAoAB6AHsAmgB7AHgAmgChAHsAoQCgAHsAmwChAJoAnACiAJ0AngCiAJwAowCiAJ4AnwCjAJ4ApAClAKYApgCnAKQAfQCoAKkAfACoAH0ApQCkAH4ApQB+AKkAqQB+AH0ApAB/AH4ApACnAH8ApwCqAH8AggCrAKwAgQCrAIIAgwCCAK0AggCsAK0AqAB8AIMArQCoAIMArgCEAH8ArgB/AK8ArwB/AKoAhACuAIUAgQCGAKsAqwCGALAArgCvALEAsgCxALMAhwCxALIAhwCuALEAhwCFAK4AhwCyAIkAhgCKALAAsACKALQAtQCyALMAtgC1ALMAiQC1AIsAsgC1AIkAtwCKAIwAtwC4AIoAuAC0AIoAjACNALcAjgC1ALYAjgC2AI8AjwC2ALkAiwC1AI4AtwC6ALgAugC3AI0AugCNALsAuwCNAJAAvACRAI8AvACPAL0AvQCPALkAkQC8AJMAkACUALsAuwCUAL4AlQC8AL0AlQC9AJYAlgC9AL8AkwC8AJUAlACXAL4AvgCXAMAAlgC/AJgAvwDBAJgAlwCZAMAAwACZAMIAwwDEAJsAwwCbAMEAwQCbAJgAxADFAMYAwwDFAMQAxQDHAMYAmQCdAMIAwgCdAMgAoADJAMoAnwCgAMoAoQDLAKAAoADLAMkAxAChAJsAxADMAKEAzADLAKEAxgDMAMQAzQDMAMYAxwDNAMYAnQDOAMgAogDOAJ0AowDPAKIAogDPAM4AygCjAJ8AzwCjAMoApgDQANEApQDQAKYA0QCnAKYA0gCnANEAqQDTANQAqADTAKkA0AClAKkA1ADQAKkApwDSAKoA0gDVAKoArACrANYA1wCsANYA1wDYAKwA2ACtAKwA0wCoAK0A2ADTAK0AqgDVAK8A1QDZAK8A1gDaANsA1gCrANoAqwCwANoA1wDWANsA3ACxAK8A3ACvAN0A3QCvANkAsQDcALMAsAC0ANoA2gC0AN4A3ADdAN8A3wCzANwA3wDgALMA4AC2ALMAtAC4AN4A3gC4AOEAtgDgALkA4ADiALkA4wC4ALoA4wDkALgA5ADhALgAugC7AOMAuQDiAL0A4gDlAL0A5gDkAOMA5wDkAOYAuwC+AOYA4wC7AOYAvQDlAL8A5QDoAL8A5gDpAOcA6QDmAL4A6QC+AOoA6gC+AMAAvwDoAMEA6ADrAMEAwADCAOoA6gDCAOwA7QDuAO8AwwDtAPAAwwDrAO0AwwDBAOsA7gDtAOsAwwDxAMUA8ADxAMMAxQDxAMcA8gDIAPMA8gDsAMgA7ADCAMgA8gDzAPQAyQD1APYAygDJAPYA7wDLAO0A7wD1AMsA9QDJAMsAzADtAMsA8ADtAMwAzQDwAMwA8QDwAM0AxwDxAM0AyADOAPMA8wD3APQA8wDOAPcAzgDPAPcA9gDPAMoA9wDPAPYA0QDQAPgA0QD4ANIA1ADTAPkA1AD4ANAA1AD5APgA+QD6APgA0gD6ANUA+AD6ANIA2ADXAPsA2AD7APwA0wDYAPwA0wD8AP0A0wD9APkA+gD5AP0A/gD6AP0A/gDVAPoA/gD/ANUA/wDZANUA2wDaAAAB2wAAAQEB1wDbAAEB1wABAQIB1wACAfsA/AD7AAIB2QD/AN0A/wADAd0AAAEEAQUBAAHaAAQB2gDeAAQBAQEAAQUBBgHfAN0ABgHdAAcBBwHdAAMB3wAGAeAA3gDhAAQBBAHhAAgBCQEGAQcBCgEJAQcB4AAJAeIABgEJAeAA4QDkAAgBCAHkAAsBDAEJAQoBDQEMAQoB4gAMAeUACQEMAeIA5ADnAAsBCwHnAA4BDwEMAQ0BEAEPAQ0B5QAPAegADAEPAeUA5wARAQ4B6QARAecAEQHpAOoAEgERAeoAEwEPARABFAETARAB6AATAesADwETAegAFQHsABYBFQESAewAEgHqAOwAFQEWARcB7gATARQB7gAUAe8A7wAUARgB6wATAe4A7ADyABYB9AAZARoB8gD0ABoB8gAaARcB8gAXARYBGQH2APUAGQH1ABoBGgH1ABsBGAH1AO8AGwH1ABgB9AD3ABkB9gAZAfcA/QD8ABwB/QAdAf4AHAEdAf0A/gAdAf8AAgEBAR4BAgEeAR8B/AACAR8B/AAfASAB/AAgARwBIAEhASIBIAEiARwBHAEiAR0B/wAiAQMBHQEiAf8ABQEEASMBBQEjASQBAQEFASQBAQEkASUBAQElAR4BHwEeASUBJgEiASEBJwEmASEBAwEmAQcBIgEmAQMBIwEoASkBIwEEASgBBAEIASgBJAEjASkBJgEnASoBKgEHASYBKgErAQcBKwEKAQcBCAELASgBKAELASwBCgErAQ0BKwEtAQ0BLgEOAS8BLgEsAQ4BLAELAQ4BLgEvATABMQEyATMBMQEtATIBMQEQAS0BEAENAS0BDgERAS8BEgE0ATUBEQESATUBEQE1ATABEQEwAS8BNAE2ATcBNQE0ATcBMwE3ATYBMwE2ATEBMQE2ATgBEAE4ARQBMQE4ARABEgEVATQBFwE0ARUBFwE5ATQBOQE2ATQBOAE2AToBOgE2ATkBFAE6ARgBOAE6ARQBFwEaATkBGwE5ARoBOgE5ARsBGAE6ARsBIAEfATsBIAE7ASEBJQEkATwBJQE7AR8BJQE8ATsBPAE9ATsBIQE9AScBOwE9ASEBKQEoAT4BKQE8ASQBKQE+ATwBPgE/ATwBPQE8AUABQAE8AT8BJwFBASoBJwE9AUEBPQFAAUEBKgFBASsBPgEsAUIBKAEsAT4BPwE+AUMBQwE+AUIBQAE/AUQBRAE/AUMBQQFAAUUBRQFAAUQBKwFFAS0BQQFFASsBLAEuAUIBMAFCAS4BMAFGAUIBRgFDAUIBRAFDAUcBRwFDAUYBMgFHATMBMgFFAUcBRQFEAUcBLQFFATIBMAE1AUYBNwFGATUBRwFGATcBMwFHATcB",eyes:[[-.0798,.1552,.1127,-.1413,.9669,.2125],[-.0833,.1349,-.144,-.5484,-.1516,-.8224]]},teapot:{s:.192,base:"oat",p:"8P4+AF79xf4BANEB0wJxAKL/t/wgAeb4q/g7AAv+SPoBAF0EMgAjAEEH9wX7ADUEcAdEAdf9OwODAcz4lP2lAmzz/QMGA/fzWAnXApH3UwyMAkz97Qv7AbgDNAhUAewIdgJDAeILCfzlAG0LvPZPANYHzPOnABwCRfQwAbf7+ffrAXz2kv3+BOju4ANABT/vhwnnBLTxAw6nBCH2pBCXBN77+xBcBCoC6Q5SAwQI2grXAtQMUAUDA9cPEf/2ArQQ+vg7AkEPxPN8AcELJPAqAZgGpO6JAXoApO9aAkz63/IqA/j0svcwBAfxz/61B4nqLgXIByvrEguJB6jt6g9nB9fxQROcB0v33BSrB4H9qBRWB+cDcRJABpcJyg6rBZAOlAn5BUESfwMxBkMUH/3CBYsU+/bsBOsSi/GxA8QPSO3AAhULn+rBAkUFAOppA+/+UushBLr4ee71BDfzEPMJBt7ulPghB9jraPlaCjXn8//HCpDmcAYGC57ndAzoCkTqhRHgCmzuKxU3C9HzdBdlC/v5TxhRC4AANxesCvIGdxTCCdkMQxBoCdwR2QqKCYwVqwSKCbkXJP4sCVgYsPd/CEIX2PF9B4MUzexaBoAQ1uibBU8LgubOBSoF8eU7Bp7+HuexBir48OlWB0jyOu4+CGDtjvNECb7pz/7xDuDjWAUvD7PkkgspD97mDxEdD3vqjhU5DzfvvRhxD/f0exp6D1T7DxtcD4wBABqQDvkHVxfPDe8NXRNnDQ4TVA5JDR4XiAguDSEaEwL9DGgblvuvDHYbYvXXC/sZju8BCwIXiuoKCt0SjOZ+CbsNAOSjCakH4OLbCS4BJeM0Cpz6DuWYClL0VegWC57u1Oz0CyTqUvIKDcLmVPgbDq3koPePEsHijPGGEYXkEex3EJvncOeAD83roOPlDufwHuFtDsv2898TDhf9DOC6DXgDgOGFDbcJUuSMDXYPL+gWDogUAO3XDp8YjfKpD7Ybj/ibEHkd7v5VEd0dVAV+EVQddAt6EXMb+hCfEUkYeRXbEdQTRBlSErgOrxsGE+0IFB2dE7gCzxzeE1L8bhv5EyL21hjCE07w8xS8E1frPBCeEyPnlQqjEybkVwSpE5/i9v1QExLim/u8F4vgLvX+FsrhOu/qFb3jn+nNFP7m7OTpE4PrOeEsE+Lwyt7IEuT2xt1yEmH9190pEuEDT9/gEUoKHOLkEUEQHeZcEnIV5Oo0E88Zg/AoFMQcsvb7FNseNP3CFXIfxAMdFikfIQodFrIdDRApFusa/xRuFpsWBhnkFnERERyIF6gLDR4RGG4FZB5yGN/+RR2rGGj4VxuVGFfyPhhLGKrs6xNIGAnoyA5MGGjknQhnGCniKAJIGODgRPXTG4bgUu/pGrfirunGGXblfOXwGB/pWuEoGOHtht69F5zzqtxUF7T5ONz/FgYAuNy2FmEGY96CFnQMfuHEFgwSTuU3FygXVuoQGP8a4+/UGBge3vWZGeMfJ/xzGlsgjQLfGi8gugjyGjAfoQ7wGsccjBMBGwsZ2xd4G1MUHhsXHNkOhh2ZHOwIkx4THbgCdx5YHVD8HR0xHRj2+hohHSnwixckHcfqbxP2HJ/mTw4XHSjjRQg3HRrh+QEVHQ3glfuaHMTflfS0IIng5/pvIZnfTAH0IRnglgccIm/huA3KITzjEhN6Ia/miBeXIUvryxqxIUPwwxwMIlv26R0fIq/8Mh7aIRcD3BxiIVsJrRreIC4PZxdlIGoUBxPbHwsZCg7bH9AcEQjUHy8fwwG2Hz4gV/tEH4cg/PR4HusfDO+QHSEem+n7HEAbmOT7G4kXmeB4G6oSyN06GxYNKdx8G/kGuNvdG5AAHNwvHCT6x910HDn0TeABHVzueOTAHYfpROmZHlPl6+68H6Pix/bdJYvgJP1zJm/gkAONJtvgugnTJqPirg+GJhblgRR8JkzpeRixJk7u1hrmJlH0IxzDJpX6LB6rJrAA2x1CJuwGgRqzJWoMghdLJSMSThPjJAUXUA6aJAwbZAiGJKMdEQJtJAYfoPv5I2cfO/U7I8MeF+89IvgcPulvIVoaG+SLIJIWg+AlIIsRod0mINcLIdx6IJAF+9vQIBn/hNw3Ia/4k95yIZrye+ElIjbtCubzIrjo7OrII7/kwPDNJG3iZvQXKrXiNu4SKYPkyOjyJ6fnNuRWJ7XriOBpJuTwIN4IJuP2Nt2ZJUH9/9xVJcYDZN74JCIKJeGtJNQP+eRAJQ8VP+oCJsQYHfDLJiQbc/aYJ3wc9vweKKgcagOXKBgcsQnLKGQabQ8KKUwXGhR6Kc0ShhfoKUkNhhzQKrcJ7SC2KlsFWB52K/D/yxncKub7yRhJK331dxYmK2nvkhIAK2zquA1NKyDmsgdnK7jjYQE3K1vi4fq5Kmzi6fWCLvXkzu+ELY7mZ+pFLJ/pV+WcK3vt/OG6Ktjy1d9XKtf4JN/tKTH/i9+EKZIFeuEeKZ0L0+QnKQoRfOncKTYVS++NKtcXhPUuKyoZ6/utK38ZTwLpKyIZVwhjLDwX6Q2yLBgUHxI1LawPmRWCLUkKvBr9Lu4H1iBOL7cISSNHL+kDBR4HMFwBdhjgLR8AphbsLgT7UhUeL8f0sxI0L/3uOA70LnbqzghnLx/nrAJ5LzblS/wuL6PkLfg3MkDo6vFuMVDpNuxTMAHsX+dSLxHw9+O5LnT1euLvLaP7J+KVLQ8CZuMuLU8IfuboLO0NQOtSLSgSLPHfLY8Uffd5LqEV6f3rLpkVOQRJL3kUDAp4L8QRsA79L14NhhJeMDkIKxUnMMgCdRPtMeP86RFtMqz2Kw9eMt/wsQqbMlPs1ASzMrHplP6rMjzoQh+jMxQEuCKYM4QFIB92M6wG0vSXNMLsKvsqNUHsfQFrNQntYwcvNXXv8wvuNNvzXw6SNL350Q+aM+H/9A6tMucFMwuCMhILSwYcMhsPUQDOMUUR9vllMcQRqfPvMAYRuO04MNMO7+ghMKcKMeakMPAEr+UqMZ/+5eazMWL4IepmMvLy7e6VM/PupvZJNjPxPv3LNhHxkwOvNubyaghrNkf3sArfNXb90grmNOsD3gaDNC4JNAH9M3MMrfqmM3INHvRMM8gMRO6PMuMJheryMokE2+mmMxL+C+xENOT3hPCENT/z5PTrNsD2Yft0N9D1sQF/N5/3kAVAN9j8kgVVNjkDDwFHNvgH6fpiNrUJk/Q/NTQInO4zNpsFUuz/NjQA7u/NNdb6wfd9NzH74/1YN3/77gBiN4sApgBfOt4Ff/xvO3QJuPjLOPQFZ/SrNxkD2e/xOjoFs+pVOwcDiO0gO1v+yfIzOJr+rOtsP2r91/CvPr4ASO0QQF0FBuhHPx4Ci/nnN78AAv3OOlMC3fprPPoDfulYQ2r9/O/vQ1j+6O5JRMYEjOjFQ4sD",u:"ug+Xuf5qfBr0xhORhQ/ingFRAw1+ZA1NeBXeMSGQ5S6NJy2QWyqxdSrncyQpURhfGB951B5zoxpShxocihfYriWm60KWHD+VQzqlXTzBaUPnbEETXjdCSTZZJT1p90NryTtipyRTjhI1hSAIjSXapCy0wzif90SVGkWZOEanTUy+VFfaWln2WVgVTlotQVk/LFlPElNe7kxkzU9Ws0ZIoDk8lDkijTb/kjTbozvAtz+t0EKe1Viv/VypFmO0KWfBMWrPQGbXS2XsS2cDSGIkP184OF4/KVtPFFda9lla2VdTw1NKtVkztF4mrl4YpFgCpVbpp0zQtEm6yFGw+3XOC3TMH23GJXDQL2/aO23mQ2v5QmwQPWsgNWouLG0vJmo7F2hGBWxC8GlF2mFJymI8u2EtumMltWIdtWYEr2H3tmXov2TUyGnT1GrK5W/I6HbX13DV0HDayW/kxG3nwG30vmwCvWsOwmscx20hyW0iz20r124w6HE1+XM0B3Q0EnYsHnIuH3chHXkaI3gYLHcMK3j/JXnxKnXkI3XdGnbZEXjZA3fV9nbT73nc53ni4Hnt2Hbp1Hbv0nbz0nb70nYG0HUM0XQV1HUW03QY13Qd4Hce6Xkg8nkkAXwdC3kkEXscEXsbEHwXE3wRFXwOEn4DFn36FnzzE3zsEHzpEHvlCXrf/Xvh7Hzv43vy7H3853395Hz86X3943wE5nwB5nwJ33oK3XkO4XsL53wN5HoV7XwR834L/X4NAn4MAX8F/38J/n4P/n8J/n8G/n8J/n8B/3/4A38AAH70D379CH/4AX/9+n/8833x8X0N9H4N9H4C/X4O+X4S+X0V6X398H4F7H0E53wF8X4J7X0D63375nwA733y933v+n3o+37183748H31+H7y+H/+9n778n7+/n8D+n8J+X8G/38H+34K+H8H+H4N7XwT73wU9Hof93gp73wV+XwZ8Xoh5noX2HcR0nYMzHMMEX4BIXga13j50nTq23fn5HPS8HXR8nLK93TM+XTNBHfTBXrdBXzjFnzsEX78Dn4GDX4HD34GAn8DAn0U+34S9Hwa9nwY+3Q0/XUxDnMzGHckJHUgJngRK3cHK3cBLXf3KXboHHHND3DFBG2//2Sy9mOx72S04GO3z2XFw2fVvGfh938APW4QAn8HtWMavGoPwWof1G4t4W4472879nA79XM0/2JREGJPGmpCKmw1NG4mQGwUQW0HSWf3RGjmNWjPImG2EVyqA1mm+FWi31Om2FKnwFC0sFTNtVbI9FqnGH0CLnYB+W1BpUc1sWMOq1sZslkv0GBD4FhV7V1U/GZMAFNgD1ReIllUPVVHTVsrV1oSVl0BUWDrR1nIKk+mFU2dAE2b9FCe30qewUerpT/Bq0XAmkInnEcinkogq0k7y09U4kxi8VVeHzZvjzn1LUCcEDlw/Ddy4jByxTJloDNCjy0ljSsenjrIq0K8yUKi5z6U+kOUEkOVMUShWELBZUvsYlANXkcvSUhLKkNkEBh88Rx7yB9umh9FiiQfjy/dqy2t2C2Q+TWNGDaQRz2qaT7ecTQZZSZCOSNsLBd1+Qh/uQRpihAtjxrN212x7nLMJDeUJnn/+X7xXzFFJwJ5x/VxgxX452vB927BFFCfHxeHG3fd13cPCX3tTRxh7W3B730S/n8GsGIJdiUeiy4RVfeiLFRU23Ug5nbZQlW8",n:"B4PqAYH/GYTyAIPr9oPrAIEBCoIND4IBE4P1D4XjAIrRD4nVHIjhKIjyJ4f6E4MPCIUeAIUg84QY5IT674Tr84fa/ZS9D5LDGJDKMJDdQJTsQpMAO5ALI40pEJE7BZRD9ZE874cj74IF4Ib04ofm6orW9ZDGAZW8DJW8IJbBOZrOU6TkWab0WaYEV6gcPaVAI6VSEaBSA5tN9J9R4plE1o8px48Hyo7x1I7f3JHO6ZPC95W98KaoBqmkGLGgMbWmUbu7XLXUYrLoZ7X+YbEUVq4rPqtHJ6dSF6RVAaZa7aVX4qJQyahJr6swo6sQqKT5saPfyZzI2Zq/6KCwBs6LG8uQMb6fSMOrXcPCZr/ZarztbL7/ab0ZYbwuT79LO7pXJbdhDL5s/7pq5K5d1bJawrBNrbE2oq8amrUGoK/tp7TQs7LAxrun272a8MSR7tOL2smUw8ahtcWtosDImb/clL7zlbwLm7wkp74+uMFUxsFe2sRp+8pzA8x0FMxyL9BsSclYW9NMbNo2c9gjd9MHdtbsdNjfZM7FVM+uSdGjIdaNGdWLAdOJ+tuH6d2I1OKMvdadqNSvmtHFj9LeitP5jM8OlMwrnM88qc5OxtJn1Nhw6t14/dt6EuN6JNp0RN9mXuFQaeZCdOgteugafe73eenidOfUY+W2VeWlOuCTG96JEeKG5uuG2umJtvGare2hmOe7j+rKh+XnhOb9huUWj94wm9tEqeJYwehr1OJz5ux7APV+CfN+HPR7RfxrVvpdZvhMcv04dwAsfwICfgLze//fcv3IY/mxUvSgNPaNHv2FB/2BAPGC3QmG+wyCDgOCHw+GLBOLVhSlWw+pcxHNeRThexrrfg8MdxEpcRU2YRRPVBZdPxNsJhh3Cgt+/gh/5Ah8zAp0v/5tqfxdmPZIif0tg/gUgfn/ggDvjgDJkPzDrQWgtQSZ1w6J5x2H/CmIIBmHLBqMQCSYVyOraSvHcC/bcTbtdvHUbtcxaCc+YTNBUSxYOTZkITFwEDhx+zN04TBy0ytvuiBlqRhZlh0/ixEugg0Ogg3+hRDkiQLTmw60qgqjuQ+Y1RSK5DKP0CyTszGopyqwlC7RiynliSv8iSsMkC0nnDA/qjdLwzpf2j9o7U1j9U5kFE5iJFBcNkxWUEpBV0o3IwN6bcESPwWSY0/yZ0blX0bSRz+rPkCmFj2TDzyR/jSM71Cf10+mtEOzrUK6nT/QlkLsk0H8nEkbo0kurEg+xVFO2lZV8VpZ9l5VD2BSGmFOK2NDQF44Rl0yzU5WLPZ3btXR9kGTMmfJY1D8VVjfT1vXN1OxJFuvF1am9kya8F+u112zy1m3slvWqVjipVn+o1YKp1MkuVs20GJA4WRI9GVM/mNQEWdIImk/Km0yPGojSWYUSWgARmfqQWfcLWO/HGa5DF+s4nLRN3EU120z6HHL9XLJEXXTGnXWLXToLnb8MHQSMHEgLmwwHG07CG8++GxD42s+2Gs3z2wsumYcr2IAuWjxwGfbzWnP9Hzq+nzkEXvmH3v2J3gKKXYZGnYmBHYu/3M15XIx1G8qy20lynMD1Xj93Hjr5Xvy/H/3A3/9FX0JE3wVPVVI4S9y7HI0xhRvjfPM1HXq/X///n4MFn31fBz/9j9ukDgXP2gkKhl1ktUt3vCHKmbB+8CSeBXcHft7pLEn6nHKBTWNwlm/x17AWTG0SS9dsFsl",c:"AgICBwIHAgcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHAgICBwcHBwcHBwICBwcHBwcHBwcCAgcCAgICAgICAgICAgICBwcHBwcHBwcCBwcHAgICAgICAgICBwcHAgcHBwcHBwcHBwIHBwcHBwcHBwcHBwcHBwcHBwcCAgICAgICAgIHBwcHBwcHBwcHBwcHBwcHBwcHBwcHAgICAgICAgICAgIHBwcCAgcHAgICAgcHBwcHBwcHAgICAgICAgICAgICAgIHBwICAgICAgICAgICAgICAgICBwICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAg==",v:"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",f:"AAABAAIAAAADAAQAAgADAAAAAwAFAAQABgAHAAgAAQAGAAgAAQAAAAYAAAAJAAYABAAKAAAACgAJAAAACwAEAAUACwAMAAQADAAKAAQACwANAAwADgAHAAYADwAHAA4ACQAQAAYAEAAOAAYACgARAAkAEQAQAAkADAASAAoAEgARAAoAEwAMAA0AEgAMABMAFAAPAA4AFQAPABQAEAAWAA4AFgAUAA4AEQAXABAAFwAWABAAEgAYABEAGAAXABEAGQASABMAGAASABkAGgAVABQAGwAVABoAFgAcABQAHAAaABQAFwAdABYAHQAcABYAGAAeABcAHgAdABcAHwAYABkAHgAYAB8AGgAgABsAIAAhACIAIAAaACEAGgAcACEAHQAjABwAIwAhABwAJAAeACUAJAAjAB4AIwAdAB4AHwAlAB4AIQAmACIAIwAmACEAJwAmACMAJAAnACMAKAApACoAKAArACwAKgArACgALAAtAC4AKwAtACwALQAvAC4AMAAxADIAKQAwADIAKQAoADAAKAAzADAAAgABADMAAgAzACwALAAzACgAAwACACwALgADACwABQA0ADUAAwA0AAUAAwAvADQAAwAuAC8ANAA2ADUANwAxADAAOAAxADcACAAHADcACAA3ADMAMwA3ADAAAQAIADMABQA1AAsADQA5ADoACwA5AA0ACwA2ADkACwA1ADYAOQA7ADoAPAA4ADcAPQA4ADwABwAPADwANwAHADwAOgA+ABMADQA6ABMAPwA6ADsAPgA6AD8AQAA9ADwAQQA9AEAADwAVAEAAPAAPAEAAPgBCABkAEwA+ABkAQwA+AD8AQgA+AEMARABBAEAARQBBAEQAFQAbAEQAQAAVAEQAQgBGAB8AGQBCAB8ARwBCAEMARgBCAEcASABFAEQASQBFAEgAGwAgAEoAGwBKAEQARABKAEgAIAAiAEoAJQBLACQAJQBMAEsAHwBMACUAHwBNAEwAHwBGAE0ARwBNAEYASABOAEkASgBOAEgATwBOAEoAUABRAE8AJgBQAE8AJgBPAEoAJgBKACIAJgAnAFIAUAAmAFIAJwBTAFIAJABTACcAJABUAFMAJABLAFQATABUAEsAUABVAFEAUgBVAFAAVgBVAFIAUwBWAFIAVwBYAFkAVwAqACkAVwBZACoAWQBaACoAKwAqAFsAKgBaAFsALQArAFwAKwBbAFwALwBdAF4ALwAtAF0ALQBcAF0AXQBfAF4AYABhAGIAWABgAGIAVwBgAFgAVwAxAGAAVwAyADEAKQAyAFcALwBeADQANgBjAGQANABjADYANABfAGMANABeAF8AYwBlAGQAZgBhAGAAZwBhAGYAMQA4AGYAYAAxAGYANgBkADkAZAA7ADkAZABlADsAZQBoADsAaQBnAGYAagBnAGkAOAA9AGkAZgA4AGkAOwBoAD8AaABrAD8AbABqAGkAbQBqAGwAPQBBAGwAaQA9AGwAPwBrAEMAawBuAEMAbwBtAGwAcABtAG8AQQBFAG8AbABBAG8AQwBuAEcAbgBxAEcAcgBwAG8AcwBwAHIARQBJAHIAbwBFAHIATQB0AEwATQB1AHQATQBHAHUARwBxAHUAcgB2AHMAdwB4AHYATgB3AHYATgB2AHIATgByAEkATgBPAHkAdwBOAHkATwBRAHkAVAB6AFMAVAB7AHoATAB7AFQATAB8AHsATAB0AHwAdQB8AHQAdwB9AHgAeQB9AHcAfgB9AHkAUQB+AHkAUQBVAH4AVQB/AH4AVgCAAFUAVQCAAH8AegBWAFMAegCBAFYAgQCAAFYAewCBAHoAggCDAIQAggCFAIYAhACFAIIAhgCHAIgAhQCHAIYAhwCJAIgAWQCKAIsAWACKAFkAgwCCAFoAgwBaAIsAiwBaAFkAWwBaAIIAhgBbAIIAXABbAIYAiABcAIYAiACJAIwAiACMAFwAXACMAF0AjABfAF0AjQBfAIwAYgCOAI8AYQCOAGIAigBYAGIAjwCKAGIAXwCNAJAAYwBfAJAAkABlAGMAkQBlAJAAYQBnAI4AjgBnAJIAZQCRAGgAkQCTAGgAZwBqAJIAkgBqAJQAaACTAGsAkwCVAGsAagBtAJQAlABtAJYAawCVAG4AlQCXAG4AbQBwAJYAlgBwAJgAbgCXAHEAlwCZAHEAcABzAJgAmABzAJoAcQCZAHUAmQCbAHUAcwCcAJoAdgCcAHMAnAB2AHgAnQCcAHgAfACeAJ8AewB8AJ8AmwB8AHUAngB8AJsAeACgAJ0AfQCgAHgAfgChAH0AfQChAKAAogCjAKEAogChAH8AfwChAH4ApACiAH8ApAB/AKUApQB/AIAAgQCmAIAAgACmAKUAnwCBAHsApgCBAJ8AogCnAKMApACnAKIAhACoAKkAgwCoAIQAhQCEAKoAhACpAKoAhwCFAKsAhQCqAKsAqwCJAIcArACJAKsArQCuAK8ArQCLAIoArQCvAIsArwCwAIsAqACDAIsAsACoAIsAiQCsALEAjACJALEAsQCNAIwAsgCNALEAjwCuAK0AjwCOAK4AjgCzAK4AigCPAK0AjQCyALQAkACNALQAtACRAJAAtQCRALQAjgCSALMAswCSALYAkQC1AJMAtQC3AJMAkgCUALYAtgCUALgAkwC3AJUAtwC5AJUAlACWALgAuACWALoAlQC5AJcAuQC7AJcAlgCYALoAugCYALwAlwC7AJkAuwC9AJkAmACaALwAvACaAL4AmQC9AJsAvQC/AJsAmgDAAL4AnADAAJoAwACcAJ0AwQDAAJ0AngDCAMMAnwCeAMMAvwCeAJsAwgCeAL8AnQDEAMEAoADEAJ0AxQDGAMQAxQDEAKEAoQDEAKAAoQCjAMUApQDHAKQAyADHAKUAyAClAMkAyQClAKYAwwCmAJ8AyQCmAMMAxQDKAMYAowDKAMUAowCnAMoApwDLAMoAxwCnAKQAxwDMAKcAzADLAKcAyADMAMcAqQDNAM4AqADNAKkAqgCpAM8AqQDOAM8AqwCqANAAqgDPANAA0ACsAKsA0QCsANAArwCuANIA0wCvANIA0wDUAK8A1ACwAK8AzQCoALAA1ADNALAArADRANUAsQCsANUA1QCyALEA1gCyANUA0gDXANgA0gCuANcArgCzANcA0wDSANgAsgDWANkAtACyANkA2QC1ALQA2gC1ANkAswC2ANcA1wC2ANsAtQDaALcA2gDcALcAtgC4ANsA2wC4AN0AtwDcALkA3ADeALkAuAC6AN0A3QC6AN8AuQDeALsA3gDgALsAugC8AN8A3wC8AOEAuwDgAL0A4ADiAL0AvAC+AOEA4QC+AOMAvQDiAL8A4gDkAL8AvgDlAOMAwADlAL4A5QDAAMEA5gDlAMEAwgDnAOgAwwDCAOgA5ADCAL8A5wDCAOQAwQDpAOYAxADpAMEAxgDqAOsAxgDrAMQAxADrAOkA6wDqAOwA7QDuAO8A7QDIAMkA7QDJAO4A7gDJAPAA6ADJAMMA8ADJAOgAxgDKAOoA6gDxAOwA6gDKAPEAygDLAPEA7wDMAO0A7wDxAMwA8QDLAMwAyADtAMwAzgDNAPIAzgDzAM8A8gDzAM4AzwD0ANAA8wD0AM8A0AD0ANEA1AD1APYA0wD1ANQA8gDNANQA8gDUAPcA9wDUAPYA8wDyAPcA+ADzAPcA9ADzAPgA+QD0APgA0QD0APkA0QD5ANUA1QD5APoA+gDWANUA+wDWAPoA2AD8AP0A1wD8ANgA9QDTANgA/QD1ANgA/gDZANYA/gDWAP8A/wDWAPsA2QD+ANoA1wDbAPwA/ADbAAAB/gD/AAEBAQHaAP4AAQECAdoAAgHcANoA2wDdAAABAAHdAAMB3AACAd4AAgEEAd4A3QDfAAMBAwHfAAUB3gAEAeAABAEGAeAA3wDhAAUBBQHhAAcBCAEJAQoBCAEGAQkBCAHiAAYB4gDgAAYB4QDjAAcBBwHjAAsBDAEIAQoBDQEMAQoB4gAMAeQACAEMAeIA4wAOAQsB5QAOAeMADgHlAOYADwEOAeYAEAERARIBDQERARABDAENARABDAEQAegADAHoAOcA5AAMAecA5gATAQ8B6QATAeYA6wAUAekA6QAUARMB7AAVARYB7AAWAesA6wAWARQBFQHvAO4AFQHuABYBFgHuABcBEgHwABABEgEXAfAAFwHuAPAA6AAQAfAA7ADxABUB7wAVAfEA9gD1ABgBGQH2ABgBGQEaAfYAGgH3APYA+AD3ABsB9wAaARsB+QD4ABwB+AAbARwBHQEcAR4BHQH6ABwB+gD5ABwB+gAdAfsA/QD8AB8B/QAfASAB9QD9ACAB9QAgASEB9QAhARgBGQEYASEBHQEeASIBIgH7AB0BIgEjAfsAIwH/APsAHwEAASQB/AAAAR8BJQEgAR8BJAElAR8BJgEBAf8AJgH/ACcBJwH/ACMBAQEmAQIBJAEDASgBAAEDASQBKQElASQBKAEpASQBKgEmAScBKwEqAScBAgEqAQQBJgEqAQIBKAEFASwBAwEFASgBLQEpASgBLAEtASgBLgEqASsBLwEuASsBBAEuAQYBKgEuAQQBLAEHATABBQEHASwBMQEtASwBMAExASwBCQEuAS8BCQEvAQoBCgEvATIBBgEuAQkBMAELATMBBwELATABNAExATABMwE0ATABNQE2ATcBNQEyATYBNQENATIBDQEKATIBCwEOATMBDwE4ATkBDgEPATkBDgE5ATQBDgE0ATMBOAE6ATsBOQE4ATsBOgE8AT0BOwE6AT0BPAE+AT8BPQE8AT8BNwE/AT4BNQE3AT4BNQE+ARIBNQESAREBDQE1AREBDwETATgBFAE4ARMBOgE4ARQBFgE6ARQBPAE6ARYBFwE8ARYBPgE8ARcBEgE+ARcBGgEZAUABGgFBARsBQAFBARoBGwFCARwBQQFCARsBHAFCAR4BIQEgAUMBIQFAARkBIQFDAUABQwFEAUABQQFAAUUBRQFAAUQBQgFBAUYBRgFBAUUBHgFHASIBHgFCAUcBQgFGAUcBIgFHASMBQwElAUgBIAElAUMBSQFKAUQBSQFEAUgBSAFEAUMBRQFEAUoBSwFFAUoBRgFFAUsBTAFGAUsBTAFNAU4BTAFOAUYBRgFOAUcBIwFOAScBRwFOASMBSAEpAU8BJQEpAUgBUAFJAUgBTwFQAUgBUQFOAU0BUgFRAU0BJwFRASsBTgFRAScBTwEtAVMBKQEtAU8BVAFQAU8BUwFUAU8BVQFRAVIBVgFVAVIBKwFVAS8BUQFVASsBUwExAVcBLQExAVMBWAFUAVMBVwFYAVMBWQFVAVYBWgFZAVYBLwFZATIBVQFZAS8BVwE0AVsBMQE0AVcBXAFYAVcBXAFXAV0BXQFXAVsBXQFeAV8BXAFdAV8BXgFgAWEBXwFeAWEBWgFhAWABWQFaAWABWQFgATcBWQE3ATYBMgFZATYBNAE5AVsBOwFbATkBXQFbATsBPQFdATsBXgFdAT0BPwFeAT0BYAFeAT8BNwFgAT8BSgFJAWIBSgFjAUsBYgFjAUoBSwFkAUwBYwFkAUsBTAFkAU0BYgFQAWUBSQFQAWIBYwFiAWYBZgFiAWUBZAFjAWcBZwFjAWYBTQFnAVIBZAFnAU0BZQFUAWgBUAFUAWUBZgFlAWkBaQFlAWgBZwFmAWoBagFmAWkBUgFqAVYBZwFqAVIBaAFYAWsBVAFYAWgBaQFoAWwBbAFoAWsBagFpAW0BbQFpAWwBVgFtAVoBagFtAVYBWAFcAWsBXwFrAVwBbAFrAV8BYQFsAV8BbQFsAWEBWgFtAWEB",eyes:[]},doll:{s:.112,base:"red",dye:[[108,58,42],[42,72,150],[214,186,72],[28,52,66],[196,50,46],[196,148,104],[186,138,96],[36,62,132],[160,38,36]],p:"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",u:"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",n:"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",c:"BwcHBwcHBwcHBwICAgICBwcHAwMDAwMDAwMHBwcCAgICAgICAgICAgMCAgICAgICAgICAwICAgICAgICAgIAAgICAgICAgICAgICAAICAgICAgICAgICAgICAgICAgIAAgICAgICAgICAgICAgACAgICAgICAgICAgICAgACAgICAgICAgICAgICAAICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAAgICAgICAgICAgICAgIAAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIEBAQIAgICAgICAgICAgIIBAQEAgICAgIEBAQEBAQEBAQICAICAgICAgICCAgEBAQEBAQEBAQEBAQEBAQEBAgEBAQEBAQEBAQECAQEBAQEBAQEBAQEBAQEBAQECAQEBAQEBAQEBAQIBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAgEBAQEBAQECAQEBAQECAQEBAQEBAQEBAQEBAQEBAQEBAgEBAQECAQEBAQEBAQEBAQIBAQEBAQIBAQEBAQECAQEBAQIBAQEBAgEBAQECAQEBAQECAgICAgECAgICAgIBAQEBAQGBggEBgYGBgYGBgYECAYGBAYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYFBgYFBQUFBQUFBQUGBgYGBgYGBgYGBgUFBgUFBgUFBQUFBQUGBgYFBgYGBgUFBQYFBgUFBQEDAwMDBQUFBQYFBgUFBQYGBgUFBQYHBwEBAQcHBwcHBwcGBgUFBQYGAQEBAQEBAQEHBwcHBwcHBwcHBwEBBwEBAQEBAQEBAQEBBwEBAQcHBwcHBwcHBwEBAQEBAQEBBwcHBwcHBwcHBwcHAQEBAQEBAQEBBwcHBwcHBwcHBwcHAQEBAQEBAQEBBwEHBwcHBwcHBwEHAQEBAQEBAQcHBwcHBwcHAQEBBw==",v:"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",f:"cwSBBIIEggSBBHQEcwSABIEEgQSABHQEdwSCBIMEcwSCBHUEdgSCBHQEcQSABHMEdASABHIEcAR/BIAEdQSCBHcEdwSCBHYEcASABHEEcgSABHAEXARzBHUEdgR0BF0EWARxBHMEdARyBFkEXAR1BHcEdwR2BF0EWARwBHEEcgRwBFkEYAR3BHgEeAR3BGEEWgRzBFwEXQR0BFsEWARzBFoEWwR0BFkEVARvBHAEcARvBFUEYAR4BHkEeQR4BGEEXAR3BF4EXwR3BF0EZAR5BHoEegR5BGUEZAR6BHsEewR6BGUEWQRwBFcEVgRwBFgEXgR3BGAEYQR3BF8EfAR7BGkEaAR7BHwEaAR8BH0EfQR8BGkEVwRwBFUEVARwBFYEVARuBG8EbwRuBFUEYAR5BGIEYwR5BGEEYgR5BGQEZQR5BGMEZAR7BGYEZwR7BGUEaQR7BGcEZgR7BGgEawR9BGkEaAR9BGoEbAR9BH4EUwRuBFQEVQRuBFMEagR9BGwEbAR9BGsEUgRuBFMEQARcBF4EXwRdBEEEPARaBFwEXQRbBD0EPARYBFoEWwRZBD0EWQRXBDkEOARWBFgEQAReBGAEYQRfBEEEYwRhBEUERARgBGIEZQRjBEUERARiBGQESARkBGYEZwRlBEkEaQRnBEkESARmBGgEVwRVBDkEOARUBFYEawRpBE0ETARoBGoENARTBFQEVQRTBDUETARqBGwEbARrBE0ENARSBFMEUwRSBDUEPgRcBEAEQQRdBD8EPARcBD4EPwRdBD0EOwRZBDkEOARYBDoERQRhBEMEQgRgBEQEOgRYBDwEPQRZBDsEQARgBEIEQwRhBEEERwRlBEUERARkBEYERgRkBEgESQRlBEcESwRpBEkESARoBEoETQRpBEsESgRoBEwENgRUBDgEOQRVBDcENARUBDYENwRVBDUETARsBE4ETwRsBE0EMwRSBDQENQRSBDMEUARsBG0ETgRsBFAEUARsBE8EJQREBEYERwRFBCYEIQRCBEQERQRDBCIEJQRGBEgESQRHBCYEIQRABEIEQwRBBCIEKQRIBEoESwRJBCoEHQQ+BEAEQQQ/BB4EGQQ4BDoEOwQ5BBoEHQQ8BD4EPwQ9BB4EPQQ7BBoEGQQ6BDwEKQRKBEwETQRLBCoEFQQ2BDgEOQQ3BBYEFQQ0BDYENwQ1BBYELQRMBE4ETwRNBC4EEgQzBDQENQQzBBIELQROBFAEUARPBC4EJgRFBCQEIwREBCUEJARFBCIEIQREBCMEJQRIBCcEKARJBCYEHwRABCEEIgRBBCAEJwRIBCkEKgRJBCgEHQRABB8EIARBBB4EGgQ5BBgEFwQ4BBkEGAQ5BBYEFQQ4BBcEGwQ8BB0EHgQ9BBwEGQQ8BBsEHAQ9BBoELARNBCoEKQRMBCsEKwRMBC0ELgRNBCwEEwQ0BBUEFgQ1BBQEEgQ0BBMEFAQ1BBIELQRQBC8EMARQBC4EMQRQBFEELwRQBDEEMQRQBDAEAAQjBCUEJgQkBAEEJAQiBAEEAAQhBCMEBAQlBCcEKAQmBAUE/AMfBCEEIgQgBP0DBAQnBCkEKgQoBAUELAQqBAkECAQpBCsE/AMdBB8EIAQeBP0D9AMXBBkEGgQYBPUD9AMVBBcEGAQWBPUD+AMbBB0EHgQcBPkD+AMZBBsEHAQaBPkDLgQsBAkECAQrBC0EFgQUBPED8AMTBBUEMAQuBA0EDAQtBC8E8AMSBBMEFAQSBPEDDAQvBDEEMQQwBA0E/gMhBAAEAQQiBP8DAAQlBAIEAwQmBAEEAgQlBAQEBQQmBAME/AMhBP4D/wMiBP0DBAQpBAYEBwQqBAUEBgQpBAgECQQqBAcE9AMZBPYD9wMaBPUD+gMdBPwD/QMeBPsD8gMVBPQD9QMWBPMD9gMZBPgD+QMaBPcD+wMeBPkD+AMdBPoDCAQtBAoECwQuBAkE8AMVBPID8wMWBPEDDQQuBAsECgQtBAwE7QMRBBIE7gMSBPAD8QMSBO8DEAQxBDIE7QMSBO4D7wMSBO0DDAQxBA4EDwQxBA0EDgQxBBAEEAQxBA8E2gP+AwAEAQT/A9sD3gMABAIEAwQBBN8D2gP8A/4D/wP9A9sD3gMCBAQEBQQDBN8D4gMEBAYEBwQFBOMD5gMIBAoECwQJBOcD4gMGBAgECQQHBOMDzgPyA/QD9QPzA88D9wP1A9MD0gP0A/YD1gP6A/wD/QP7A9cD+QP3A9MD0gP2A/gD1gP4A/oD+wP5A9cDzgPwA/ID8wPxA88DDQQLBOcD5gMKBAwEygPuA/AD8QPvA8sD6gMMBA4EDwQNBOsDygPtA+4D7wPtA8sD6gMOBBAEEAQPBOsD3QMBBNsD2gMABNwD3wMBBN0D3AMABN4D4QMFBN8D3gMEBOAD2wP9A9kD2AP8A9oD0AP0A9ID0wP1A9ED0QP1A88DzgP0A9AD4AMEBOID4wMFBOED2QP9A9cD1gP8A9gD5AMIBOYD5wMJBOUD4gMIBOQD5QMJBOMD0gP4A9QD1QP5A9MD1AP4A9YD1wP5A9UDzAPwA84DzwPxA80D5gMMBOgD6QMNBOcDygPwA8wDzQPxA8sD6AMMBOoD6wMNBOkDyQPtA8oDywPtA8kD6gMQBOwD7AMQBOsDyAPtA8kDtgPaA9wD3QPbA7cD0wPRA6sDqgPQA9ID0QPPA6sDqgPOA9ADtgPcA94D3wPdA7cDugPeA+AD4QPfA7sD2wPZA7MDsgPYA9oDugPgA+ID4wPhA7sDsgPWA9gD2QPXA7MDvgPkA+YD5wPlA78DvgPiA+QD5QPjA78DpgPMA84DzwPNA6cDrgPSA9QD1QPTA68DwgPmA+gD6QPnA8MDrgPUA9YD1wPVA68DpgPKA8wDzQPLA6cD6wPpA8MDwgPoA+oDogPJA8oDywPJA6MDxgPqA+wD7APrA8YDogPIA8kDyQPIA6MDtAPaA7YDtwPbA7UDtgPeA7gDuQPfA7cDuAPeA7oDuwPfA7kDsgPaA7QDtQPbA7MDrQPTA6sDqgPSA6wDqAPOA6oDqwPPA6kDvgPmA8ADwQPnA78DugPiA7wDvQPjA7sDvAPiA74DvwPjA70DpgPOA6gDqQPPA6cDrAPSA64DrwPTA60DwwPnA8EDwAPmA8IDsAPWA7IDswPXA7EDrgPWA7ADsQPXA68DpAPKA6YDpwPLA6UDogPKA6QDpQPLA6MDwgPqA8QDxQPrA8MDoQPIA6IDowPIA6EDxAPqA8YDxgPrA8UDhAOqA6wDrQOrA4UDfAOkA6YDpwOlA30DjAO0A7YDtwO1A40DgAOoA6oDqwOpA4EDuQO3A5EDkAO2A7gDuwO5A5EDkAO4A7oDvQO7A5UDlAO6A7wDmAO+A8ADwQO/A5kDjAOyA7QDtQOzA40DlAO8A74DvwO9A5UDqQOnA4EDgAOmA6gDhAOsA64DrwOtA4UDeQOhA6IDowOhA3kDfAOiA6QDpQOjA30DwwPBA5kDmAPAA8IDiAOwA7IDswOxA4kDiAOuA7ADsQOvA4kDnAPCA8QDxQPDA50DnAPEA8YDxgPFA50DeQOiA3oDewOjA3kDggOqA4QDhQOrA4MDgAOqA4IDgwOrA4EDegOiA3wDfQOjA3sDkAO6A5IDkwO7A5EDlQO7A5MDkgO6A5QDjgO2A5ADkQO3A48DjAO2A44DjwO3A40DlAO+A5YDlwO/A5UDigOyA4wDjQOzA4sDlgO+A5gDmQO/A5cDiAOyA4oDiwOzA4kDfAOmA34DfwOnA30DfgOmA4ADgQOnA38DhAOuA4YDhwOvA4UDhgOuA4gDiQOvA4cDmAPCA5oDmwPDA5kDmgPCA5wDnQPDA5sDoAPGA8cDnAPGA54DnwPGA50DngPGA6ADoAPGA58DUgN5A3oDewN5A1MDUgN6A3wDfQN7A1MDWgOCA4QDhQODA1sDWgOAA4IDgwOBA1sDagOQA5IDkwORA2sDagOSA5QDlQOTA2sDZgOOA5ADkQOPA2cDZgOMA44DjwONA2cDbgOUA5YDlwOVA28DbgOWA5gDmQOXA28DYgOKA4wDjQOLA2MDVgN8A34DfwN9A1cDYgOIA4oDiwOJA2MDXgOEA4YDhwOFA18DVgN+A4ADgQN/A1cDXgOGA4gDiQOHA18DcgOYA5oDmwOZA3MDcgOaA5wDnQObA3MDdgOcA54DnwOdA3cDUQN5A1IDUwN5A1EDdgOeA6ADoAOfA3cDUgN8A1QDVQN9A1MDWgOEA1wDXQOFA1sDWAOAA1oDWwOBA1kDVAN8A1YDVwN9A1UDagOUA2wDbQOVA2sDbgOYA3ADcQOZA28DbwOVA20DbAOUA24DaAOQA2oDawORA2kDaQORA2cDZgOQA2gDZwONA2UDZAOMA2YDYgOMA2QDZQONA2MDXAOEA14DXwOFA10DVgOAA1gDWQOBA1cDcAOYA3IDcwOZA3EDYwOJA2EDYAOIA2IDXgOIA2ADYQOJA18DcgOcA3QDdQOdA3MDdwOdA3UDdAOcA3YDdgOgA3gDeAOgA3cDKQNRA1IDUwNRAykDLANSA1QDVQNTAy0DNANaA1wDXQNbAzUDMANYA1oDWwNZAzEDLANUA1YDVwNVAy0DRANqA2wDbQNrA0UDRANsA24DbwNtA0UDQANoA2oDawNpA0EDSANuA3ADcQNvA0kDQANmA2gDaQNnA0EDZwNlAz0DPANkA2YDNANcA14DXwNdAzUDMANWA1gDWQNXAzEDZQNjAz0DPANiA2QDOANgA2IDYwNhAzkDSANwA3IDcwNxA0kDYQNfAzkDOANeA2ADTANyA3QDdQNzA00DTAN0A3YDdwN1A00DUAN2A3gDeAN3A1ADKQNSAyoDKwNTAykDKgNSAywDLQNTAysDNQNbAzMDMgNaAzQDMANaAzIDMwNbAzEDQgNqA0QDRQNrA0MDQANqA0IDQwNrA0EDRANuA0YDRwNvA0UDQQNnAz8DPgNmA0ADPANmAz4DPwNnAz0DRgNuA0gDSQNvA0cDOgNiAzwDPQNjAzsDLANWAy4DLwNXAy0DNANeAzYDNwNfAzUDOwNjAzkDOANiAzoDLgNWAzADMQNXAy8DNgNeAzgDOQNfAzcDSANyA0oDSwNzA0kDSgNyA0wDTQNzA0sDTAN2A04DTwN3A00DUAN3A08DTgN2A1ADAgMpAyoDKwMpAwMDAgMqAywDLQMrAwMDCgMyAzQDNQMzAwsDCgMwAzIDMwMxAwsDGgNCA0QDRQNDAxsDGgNAA0IDQwNBAxsDHgNEA0YDRwNFAx8DFgM+A0ADQQM/AxcDFgM8Az4DPwM9AxcDHgNGA0gDSQNHAx8DEgM6AzwDPQM7AxMDBgMsAy4DLwMtAwcDDgM0AzYDNwM1Aw8DBgMuAzADMQMvAwcDEgM4AzoDOwM5AxMDDgM2AzgDOQM3Aw8DIgNIA0oDSwNJAyMDIgNKA0wDTQNLAyMDJgNMA04DTwNNAycDJgNOA1ADUANPAycDAQMpAwIDAwMpAwEDAgMsAwQDBQMtAwMDCgM0AwwDDQM1AwsDCAMwAwoDCwMxAwkDBAMsAwYDBwMtAwUDGgNEAxwDHQNFAxsDHANEAx4DHwNFAx0DGANAAxoDGwNBAxkDFgNAAxgDGQNBAxcDFAM8AxYDFwM9AxUDBgMwAwgDCQMxAwcDDAM0Aw4DDwM1Aw0DHgNIAyADIQNJAx8DEgM8AxQDFQM9AxMDEAM4AxIDEwM5AxEDDgM4AxADEQM5Aw8DIANIAyIDIwNJAyEDIgNMAyQDJQNNAyMDJANMAyYDJwNNAyUDJgNQAygDKANQAycD2gIBAwIDAwMBA9oC3QICAwQDBQMDA94C5QIKAwwDDQMLA+YC4QIIAwoDCwMJA+IC3QIEAwYDBwMFA94C9QIaAxwDHQMbA/YC9QIcAx4DHwMdA/YC8QIYAxoDGwMZA/IC8QIWAxgDGQMXA/IC4QIGAwgDCQMHA+IC7QIUAxYDFwMVA+4CDwMNA+YC5QIMAw4D7QISAxQDFQMTA+4C+QIeAyADIQMfA/oC6QIQAxIDEwMRA+oCAAMmAygDKAMnAwAD6QIOAxADEQMPA+oC+QIgAyIDIwMhA/oC/QIiAyQDJQMjA/4C/QIkAyYDJwMlA/4C/wImAwADAAMnA/8C2gICA9sC3AIDA9oC2wICA90C3gIDA9wC4wIKA+UC5gILA+QC4QIKA+MC5AILA+IC8wIaA/UC9gIbA/QC8QIaA/MC9AIbA/IC7wIWA/EC8gIXA/AC9QIeA/cC+AIfA/YC7QIWA+8C8AIXA+4C6wISA+0C7gITA+wC3QIGA98C4AIHA94C9wIeA/kC+gIfA/gC5QIOA+cC6AIPA+YC3wIGA+EC4gIHA+AC7AITA+oC6QISA+sC5wIOA+kC6gIPA+gC+QIiA/sC/AIjA/oC/QImA/8C/wInA/4C+wIiA/0C/gIjA/wC2QL/AgADtQLaAtsC3ALaArYCtQLbAt0C3gLcArYCvQLjAuUC5gLkAr4CvQLhAuMC5ALiAr4C9gL0As4CzQLzAvUCzQLxAvMC9ALyAs4CyQLvAvEC8gLwAsoCyQLtAu8C8ALuAsoC0QL1AvcC+AL2AtICxQLrAu0C7gLsAsYCuQLdAt8C4ALeAroC0QL3AvkC+gL4AtICwQLlAucC6ALmAsICuQLfAuEC4gLgAroCxQLpAusC7ALqAsYCwQLnAukC6gLoAsIC2QL9Av8C/wL+AtkC1QL5AvsC/AL6AtYC1QL7Av0C/gL8AtYCtALaArUCtgLaArQCtQLdArcCuALeArYCvQLlAr8CwALmAr4CuwLhAr0CvgLiArwCtwLdArkCugLeArgCzQL1As8C0AL2As4CzgLyAswCywLxAs0CzwL1AtEC0gL2AtACyQLxAssCzALyAsoCuQLhArsCvALiAroCxwLtAskCygLuAsgCvwLlAsECwgLmAsACxQLtAscCyALuAsYC0QL5AtMC1AL6AtICwwLpAsUCxgLqAsQCwQLpAsMCxALqAsIC0wL5AtUC1gL6AtQC1wL9AtkC2QL+AtgC1QL9AtcC2AL+AtYCjgK0ArUCtgK0Ao4CkQK1ArcCuAK2ApICwAK+ApoCmQK9Ar8ClQK7Ar0CvgK8ApYCkQK3ArkCugK4ApICqQLNAs8C0ALOAqoCpQLLAs0CzgLMAqYCqQLPAtEC0gLQAqoCpQLJAssCzALKAqYClQK5ArsCvAK6ApYCmQK/AsECwgLAApoCoQLHAskCygLIAqICoQLFAscCyALGAqICrQLRAtMC1ALSAq4CnQLDAsUCxgLEAp4CnQLBAsMCxALCAp4CrQLTAtUC1gLUAq4CsQLXAtkC2QLYArICsQLVAtcC2ALWArICjgK1Ao8CkAK2Ao4CjwK1ApECkgK2ApAClwK9ApkCmgK+ApgClQK9ApcCmAK+ApYCpwLNAqkCqgLOAqgCpQLNAqcCqALOAqYCowLJAqUCpgLKAqQCoQLJAqMCpALKAqICqQLRAqsCrALSAqoCnwLFAqECogLGAqACkQK5ApMClAK6ApICmQLBApsCnALCApoCqwLRAq0CrgLSAqwCkwK5ApUClgK6ApQCnQLFAp8CoALGAp4CngLCApwCmwLBAp0CrQLVAq8CsALWAq4CrwLVArECsgLWArACsQLZArMCswLZArICaQKOAo8CkAKOAmoCaQKPApECkgKQAmoCcQKXApkCmgKYAnICcQKVApcCmAKWAnICgQKnAqkCqgKoAoICgQKlAqcCqAKmAoICfQKjAqUCpgKkAn4CfQKhAqMCpAKiAn4ChQKpAqsCrAKqAoYCogKgAnoCeQKfAqECbQKRApMClAKSAm4CdQKZApsCnAKaAnYCbQKTApUClgKUAm4CoAKeAnoCeQKdAp8ChQKrAq0CrgKsAoYCdQKbAp0CngKcAnYCiQKtAq8CsAKuAooCiQKvArECsgKwAooCjQKxArMCswKyAo0CaAKOAmkCagKOAmgCbAKSAmoCaQKRAmsCcQKZAnMCdAKaAnICbwKVAnECcgKWAnACawKRAm0CbgKSAmwCgQKpAoMChAKqAoICfwKlAoECggKmAoACgwKpAoUChgKqAoQCgAKmAn4CfQKlAn8CbQKVAm8CcAKWAm4CdgKaAnQCcwKZAnUCewKhAn0CfgKiAnwCeQKhAnsCfAKiAnoChQKtAocCiAKuAoYCdwKdAnkCegKeAngCdQKdAncCeAKeAnYChwKtAokCigKuAogCiQKxAosCjAKyAooCiwKxAo0CjQKyAowCQgJoAmkCagJoAkICRQJpAmsCbAJqAkYCTQJxAnMCdAJyAk4CSQJvAnECcgJwAkoCRQJrAm0CbgJsAkYCXQKBAoMChAKCAl4CWQJ/AoECggKAAloCVQJ7An0CfgJ8AlYCWQJ9An8CgAJ+AloCTQJzAnUCdgJ0Ak4CSQJtAm8CcAJuAkoCXQKDAoUChgKEAl4CVQJ5AnsCfAJ6AlYCUQJ3AnkCegJ4AlICUQJ1AncCeAJ2AlICYQKFAocCiAKGAmICYQKHAokCigKIAmICjAKKAmYCZQKJAosCZQKLAo0CjQKMAmYCRAJqAkICQgJpAkMCRgJqAkQCQwJpAkUCSwJxAk0CTgJyAkwCSQJxAksCTAJyAkoCWQKBAlsCXAKCAloCWwKBAl0CXgKCAlwCVwJ9AlkCWgJ+AlgCVQJ9AlcCWAJ+AlYCUwJ5AlUCVgJ6AlQCRQJtAkcCSAJuAkYCXQKFAl8CYAKGAl4CTQJ1Ak8CUAJ2Ak4CUQJ5AlMCVAJ6AlICRwJtAkkCSgJuAkgCTwJ1AlECUgJ2AlACXwKFAmECYgKGAmACYQKJAmMCZAKKAmICYwKJAmUCZgKKAmQCZwKNAmYCZQKNAmcCHQJCAkMCRAJCAh4CHQJDAkUCRgJEAh4CJQJLAk0CTgJMAiYCJQJJAksCTAJKAiYCNQJZAlsCXAJaAjYCNQJbAl0CXgJcAjYCMQJXAlkCWgJYAjICWAJWAjICMQJVAlcCLQJTAlUCVgJUAi4CIQJFAkcCSAJGAiICLQJRAlMCVAJSAi4CUAJOAioCKQJNAk8CIQJHAkkCSgJIAiICOQJdAl8CYAJeAjoCKQJPAlECUgJQAioCOQJfAmECYgJgAjoCPQJhAmMCZAJiAj4CPQJjAmUCZgJkAj4CQQJlAmcCZwJmAkECHAJCAh0CHgJCAhwCHQJFAh8CIAJGAh4CHwJFAiECIgJGAiACJQJNAicCKAJOAiYCIwJJAiUCJgJKAiQCLwJVAjECMgJWAjACNgJaAjQCMwJZAjUCMQJZAjMCNAJaAjICKgJOAigCJwJNAikCMAJWAi4CLQJVAi8CNQJdAjcCOAJeAjYCJAJKAiICIQJJAiMCNwJdAjkCOgJeAjgCKwJRAi0CLgJSAiwCKQJRAisCLAJSAioCOQJhAjsCPAJiAjoCOwJhAj0CPgJiAjwCPwJlAkECQQJmAkACPQJlAj8CQAJmAj4C+AEcAh0CHgIcAvgB+gEdAh8CIAIeAvsBGgI/AkECQQJAAhoC+gEfAiECIgIgAvsBAgIlAicCKAImAgMC/gEjAiUCJgIkAv8BCgIvAjECMgIwAgsC+AEdAvkB+QEeAvgBDgIzAjUCNgI0Ag8CDgIxAjMCNAIyAg8CCgItAi8CMAIuAgsCAgInAikCKgIoAgMC/gEhAiMCJAIiAv8BEgI1AjcCOAI2AhMCGgI9Aj8CQAI+AhoCBgIrAi0CLgIsAgcCBgIpAisCLAIqAgcCEgI3AjkCOgI4AhMCFgI5AjsCPAI6AhcCFgI7Aj0CPgI8AhcC+QEdAvoB+wEeAvkBGgJBAhsCAAIlAgICAwImAgEC+gEhAvwB/QEiAvsB/gElAgACAQImAv8BDgI1AhACEQI2Ag8CCgIxAgwCDQIyAgsCDwIyAg0CDAIxAg4CCAItAgoCCwIuAgkCEAI1AhICEwI2AhECBgItAggCCQIuAgcCAgIpAgQCBQIqAgMCGAI9AhoCGgI+AhkCBAIpAgYCBwIqAgUC/AEhAv4B/wEiAv0BEgI5AhQCFQI6AhMCFAI5AhYCFwI6AhUCGQI+AhcCFgI9AhgC1wH4AfkB1wH5AfoB+wH5AdcB9gEYAhoCGgIZAvYB2gH6AfwB/QH7AdsBAwIBAt8B3gEAAgIC6gEKAgwCDQILAusBDwINAusB6gEMAg4C5gEIAgoCCwIJAucB3gH+AQACAQL/Ad8B7gEOAhACEQIPAu8B5gEGAggCCQIHAucB7gEQAhICEwIRAu8B4gECAgQCBQIDAuMB4gEEAgYCBwIFAuMB/wH9AdsB2gH8Af4B8gESAhQCFQITAvMB9gEWAhgCGQIXAvYB8gEUAhYCFwIVAvMB1wH6AdgB2QH7AdcB9gEaAvcB2AH6AdoB2wH7AdkB6wELAukB6AEKAuoB5gEKAugB6QELAucB6gEOAuwB7QEPAusB7AEOAu4B7wEPAu0B3gECAuAB4QEDAt8B4AECAuIB4wEDAuEB5AEGAuYB5wEHAuUB4gEGAuQB5QEHAuMB7gESAvAB8QETAu8B2gH+AdwB3QH/AdsB3AH+Ad4B3wH/Ad0B8AESAvIB8wETAvEB9gEXAvUB9AEWAvYB9QEXAvMB8gEWAvQBuQHXAdgB2QHXAbkBuQHYAdoB2wHZAbkBuAHXAbkB6wHpAckByAHoAeoB6QHnAckByAHmAegBzAHqAewB7QHrAc0BzAHsAe4B7wHtAc0BxAHkAeYB5wHlAcUBwAHeAeAB4QHfAcEBwAHgAeIB4wHhAcEB5QHjAcUBxAHiAeQBvAHaAdwB3QHbAb0BvAHcAd4B3wHdAb0B8QHvAdEB0AHuAfAB0AHwAfIB8wHxAdEB1AH0AfYB9gH1AdUB1AHyAfQB9QHzAdUBuQHaAboBuwHbAbkBywHrAckByAHqAcoByQHnAccBxgHmAcgBygHqAcwBzQHrAcsBxAHmAcYBxwHnAcUBzAHuAc4BzwHvAc0BwgHiAcQBxQHjAcMBwAHiAcIBwwHjAcEBugHaAbwBvQHbAbsBvgHeAcABwQHfAb8BvAHeAb4BvwHfAb0B0QHvAc8BzgHuAdAB0AHyAdIB0wHzAdEB0gHyAdQB1QHzAdMB1AH2AdYB1gH2AdUBnQG5AboBuwG5AZ0BnQG6AbwBvQG7AZ0BnAG5AZ0BrAHIAcoBywHJAa0BqAHGAcgByQHHAakBrAHKAcwBzQHLAa0BqAHEAcYBxwHFAakBpAHCAcQBxQHDAaUBpAHAAcIBwwHBAaUBzwHNAbEBsAHMAc4BoAG+AcABwQG/AaEBoAG8Ab4BvwG9AaEB0QHPAbEBsAHOAdABtAHQAdIB0wHRAbUBtwHUAdYB1gHVAbcBtAHSAdQB1QHTAbUBnQG8AZ4BnwG9AZ0BqgHIAawBrQHJAasBqAHIAaoBqwHJAakBrAHMAa4BrwHNAa0BpgHEAagBqQHFAacBpAHEAaYBpwHFAaUBrgHMAbABsQHNAa8BogHAAaQBpQHBAaMBoAHAAaIBowHBAaEBngG8AaABoQG9AZ8BsAHQAbIBswHRAbEBtgHUAbcBtwHVAbYBtQHRAbMBsgHQAbQBtAHUAbYBtgHVAbUBhQGdAZ4BnwGdAYUBkAGqAawBrQGrAZEBkAGoAaoBqwGpAZEBjAGmAagBqQGnAY0BlAGsAa4BrwGtAZUBjAGkAaYBpwGlAY0BmwG2AbcBlAGuAbABsQGvAZUBiAGiAaQBpQGjAYkBhQGeAaABoQGfAYUBiAGgAaIBowGhAYkBmwG0AbYBtgG1AZsBmAGwAbIBswGxAZkBhAGdAYUBmAGyAbQBtQGzAZkBkAGsAZIBkwGtAZEBjgGoAZABkQGpAY8BjwGpAY0BjAGoAY4BkgGsAZQBlQGtAZMBigGkAYwBjQGlAYsBiAGkAYoBiwGlAYkBlAGwAZYBlwGxAZUBhQGgAYYBhwGhAYUBhgGgAYgBiQGhAYcBmwG1AZoBmgG0AZsBlgGwAZgBmQGxAZcBmAG0AZoBmgG1AZkBewGQAZIBkwGRAXwBdwGOAZABkQGPAXgBdwGMAY4BjwGNAXgBewGSAZQBlQGTAXwBcwGKAYwBjQGLAXQBcwGIAYoBiwGJAXQBfwGUAZYBlwGVAYABbwGFAYYBhwGFAXABgwGaAZsBbwGGAYgBiQGHAXABfwGWAZgBmQGXAYABgwGYAZoBmgGZAYMBeQGQAXsBfAGRAXoBdwGQAXkBegGRAXgBdQGMAXcBeAGNAXYBewGUAX0BfgGVAXwBcwGMAXUBdgGNAXQBgAGVAX4BfQGUAX8BcQGIAXMBdAGJAXIBbwGIAXEBcgGJAXABbgGFAW8BcAGFAW4BfwGYAYEBggGZAYABgQGYAYMBgwGZAYIBYgF5AXsBfAF6AWMBYgF3AXkBegF4AWMBXgF1AXcBeAF2AV8BZgF7AX0BfgF8AWcBXgFzAXUBdgF0AV8BZgF9AX8BgAF+AWcBWgFxAXMBdAFyAVsBWgFvAXEBcgFwAVsBagF/AYEBggGAAWsBagGBAYMBgwGCAWsBYwF4AWEBYAF3AWIBYgF7AWQBZQF8AWMBXgF3AWABYQF4AV8BZAF7AWYBZwF8AWUBVwFuAW8BcAFuAVcBXwF0AV0BXAFzAV4BWgFzAVwBXQF0AVsBZgF/AWgBaQGAAWcBawGAAWkBaAF/AWoBWAFvAVoBWwFwAVkBVwFvAVgBWQFwAVcBagGDAWwBbAGDAWsBbAGDAW0BRgFgAWIBYwFhAUcBSgFiAWQBZQFjAUsBRgFeAWABYQFfAUcBSgFkAWYBZwFlAUsBQgFcAV4BXwFdAUMBQgFaAVwBXQFbAUMBTgFmAWgBaQFnAU8BTgFoAWoBawFpAU8BPgFYAVoBWwFZAT8BPgFXAVgBWQFXAT8BUgFqAWwBbAFrAVMBRgFiAUgBSQFjAUcBSAFiAUoBSwFjAUkBRAFeAUYBRwFfAUUBSgFmAUwBTQFnAUsBQgFeAUQBRQFfAUMBTAFmAU4BTwFnAU0BQAFaAUIBQwFbAUEBPgFaAUABQQFbAT8BTgFqAVABUQFrAU8BUgFsAW0BbQFsAVMBUAFqAVIBUwFrAVEBPAFXAT4BPwFXAT0BOwFWAVcBPQFXATsBOwFXATwBUgFtAVQBVAFtAVMBLAFGAUgBSQFHAS0BLAFIAUoBSwFJAS0BRwFFASkBKAFEAUYBMAFKAUwBTQFLATEBRQFDASkBKAFCAUQBVAFtAVUBMAFMAU4BTwFNATEBJAFAAUIBQwFBASUBJAE+AUABQQE/ASUBNAFOAVABUQFPATUBIAE8AT4BPwE9ASEBUwFRATUBNAFQAVIBKgFGASwBLQFHASsBLAFKAS4BLwFLAS0BKwFHASkBKAFGASoBLgFKATABMQFLAS8BKQFDAScBJgFCASgBPQE7ASEBIAE7ATwBJAFCASYBJwFDASUBMAFOATIBMwFPATEBOAFSAVQBVAFTATkBIgE+ASQBJQE/ASMBNQFPATMBMgFOATQBIAE+ASIBIwE/ASEBVQFUATkBOAFUAVUBNwFTATUBNAFSATYBNgFSATgBOQFTATcBHwE7ASABIQE7AR8BOAFVAToBOgFVATkBHgE7AR8BDAEqASwBLQErAQ0BEAEsAS4BLwEtAREBDAEoASoBKwEpAQ0BEAEuATABMQEvAREBCAEmASgBKQEnAQkBJwElAQkBCAEkASYBBAEiASQBJQEjAQUBFAEwATIBMwExARUBBAEgASIBIwEhAQUBFAEyATQBNQEzARUBAAEfASABIQEfAQEBNwE1ARkBGAE0ATYBAAEeAR8BHwEeAQEBOQE3ARkBGAE2ATgBDAEsAQ4BDwEtAQ0BDgEsARABEQEtAQ8BDQEpAQsBCgEoAQwBEAEwARIBEwExAREBCAEoAQoBCwEpAQkBBwElAQUBBAEkAQYBBgEkAQgBCQElAQcBEgEwARQBFQExARMBAgEgAQQBBQEhAQMBAAEgAQIBAwEhAQEBHAE4AToBOgE5ARwBFAE0ARYBFwE1ARUB/wAeAQABAQEeAf8AFgE0ARgBGQE1ARcBGAE4ARoBGwE5ARkBHAE5ARsBGgE4ARwB4gACAQQBBQEDAeMA7gAMAQ4BDwENAe8A4gAAAQIBAwEBAeMA7gAOARABEQEPAe8A3wD/AAABAQH/AN8A6gAKAQwBDQELAesA5gAEAQYBBwEFAecA8gAQARIBEwERAfMA6gAIAQoBCwEJAesA5gAGAQgBCQEHAecA8gASARQBFQETAfMAFwEVAfcA9gAUARYB9gAWARgBGQEXAfcA3wAAAeAA4QABAd8A4AAAAeIA4wABAeEA4gAEAeQA5QAFAeMA7AAMAe4A7wANAe0A7gAQAfAA8QARAe8A6gAMAewA7QANAesA5AAEAeYA5wAFAeUA8AAQAfIA8wARAfEA6AAIAeoA6wAJAekA5gAIAegA6QAJAecA+gAYARoBGwEZAfsA8gAUAfQA9QAVAfMA9AAUAfYA9wAVAfUA+gAaARwBHAEbAfsA9gAYAfgA+QAZAfcA+AAYAfoA+wAZAfkA/gAcAR0B+gAcAfwA/QAcAfsA/AAcAf4A/gAcAf0AwADfAOAA4QDfAMEAwADgAOIA4wDhAMEA5QDjAMUAxADiAOQAzADsAO4A7wDtAM0A0ADuAPAA8QDvANEAxADkAOYA5wDlAMUA7QDrAM0AzADqAOwA0ADwAPIA8wDxANEA6wDpAMkAyADoAOoA6QDnAMkAyADmAOgA1ADyAPQA9QDzANUA1AD0APYA9wD1ANUAvwDfAMAAwQDfAL8AwADiAMIAwwDjAMEA2AD2APgA+QD3ANkAwgDiAMQAxQDjAMMAzADuAM4AzwDvAM0AzgDuANAA0QDvAM8AxADmAMYAxwDnAMUAzQDrAMsAygDqAMwAyADqAMoAywDrAMkA0wDzANEA0ADyANIAxgDmAMgAyQDnAMcA2AD4APoA+wD5ANkA0gDyANQA1QDzANMA1AD2ANYA1wD3ANUA3AD6APwA/QD7AN0A3AD8AP4A/gD9AN0A1gD2ANgA2QD3ANcA2AD6ANoA2wD7ANkA3QD7ANsA2gD6ANwA3AD+AN4A3gD+AN0AnwC/AMAAwQC/AJ8AogDAAMIAwwDBAKMAogDCAMQAxQDDAKMArgDMAM4AzwDNAK8ArgDOANAA0QDPAK8ApgDEAMYAxwDFAKcAzQDLAKsAqgDKAMwAqgDIAMoAywDJAKsAsgDQANIA0wDRALMApgDGAMgAyQDHAKcAsgDSANQA1QDTALMAtgDUANYA1wDVALcAtgDWANgA2QDXALcAnwDAAKAAoQDBAJ8AoADAAKIAowDBAKEAogDEAKQApQDFAKMArADMAK4ArwDNAK0ApADEAKYApwDFAKUArgDQALAAsQDRAK8ArQDNAKsAqgDMAKwAsADQALIAswDRALEAqADIAKoAqwDJAKkApgDIAKgAqQDJAKcAsgDUALQAtQDVALMAugDYANoA2wDZALsAtADUALYAtwDVALUAugDaANwA3QDbALsA3gDdAL4AvgDcAN4AtgDYALgAuQDZALcAuADYALoAuwDZALkAvADcAL4AvgDdAL0AugDcALwAvQDdALsAoQCfAIEAgACfAKAAgACgAKIAowChAIEAhACiAKQApQCjAIUAjACsAK4ArwCtAI0AhACkAKYApwClAIUAkACuALAAsQCvAJEArQCrAI0AjACqAKwAkACwALIAswCxAJEAqwCpAIkAiACoAKoAiACmAKgAqQCnAIkAlACyALQAtQCzAJUAlAC0ALYAtwC1AJUAgQCfAH8AfwCfAIAAgACiAIIAgwCjAIEAmAC2ALgAuQC3AJkAggCiAIQAhQCjAIMAjACuAI4AjwCvAI0AjgCuAJAAkQCvAI8AhACmAIYAhwCnAIUAigCqAIwAjQCrAIsAiACqAIoAiwCrAIkAhgCmAIgAiQCnAIcAkACyAJIAkwCzAJEAkgCyAJQAlQCzAJMAmAC4ALoAuwC5AJkAnAC8AL4AvgC9AJ0AnAC6ALwAvQC7AJ0AlAC2AJYAlwC3AJUAlgC2AJgAmQC3AJcAngC+AJ0AnAC+AJ4AmwC7AJkAmAC6AJoAmgC6AJwAnQC7AJsAYAB/AIAAgQB/AGAAYwCAAIIAgwCBAGQAYwCCAIQAhQCDAGQAbwCMAI4AjwCNAHAAbwCOAJAAkQCPAHAAawCKAIwAjQCLAGwAZwCEAIYAhwCFAGgAiwCJAGwAawCIAIoAcwCQAJIAkwCRAHQAZwCGAIgAiQCHAGgAcwCSAJQAlQCTAHQAYACAAGEAYgCBAGAAlwCVAHgAdwCUAJYAfgCcAJ4AngCdAH4AYQCAAGMAZACBAGIAdwCWAJgAmQCXAHgAYwCEAGUAZgCFAGQAcACNAG4AbQCMAG8AcgCRAHAAbwCQAHEAawCMAG0AbgCNAGwAZQCEAGcAaACFAGYAcQCQAHMAdACRAHIAbACJAGoAaQCIAGsAZwCIAGkAagCJAGgAewCYAJoAmwCZAHwAewCaAJwAnQCbAHwAcwCUAHUAdgCVAHQAfQCcAH4AfgCdAH0AdQCUAHcAeACVAHYAewCcAH0AfQCdAHwAdwCYAHkAegCZAHgARABgAGEAYgBgAEQAeQCYAHsAfACZAHoARABhAGMAZABiAEQAQwBgAEQAXwB9AH4ARwBjAGUAZgBkAEgATwBtAG8AcABuAFAATwBrAG0AbgBsAFAAUwBvAHEAcgBwAFQARwBlAGcAaABmAEgAdAByAFQAUwBxAHMAbABqAEwASwBpAGsAagBoAEwASwBnAGkAVwBzAHUAdgB0AFgARABjAEUARgBkAEQAfQB8AF8AXwB7AH0AVwB1AHcAeAB2AFgAWwB3AHkAegB4AFwARQBjAEcASABkAEYAWwB5AHsAfAB6AFwATwBvAFEAUgBwAFAAVABwAFIAUQBvAFMATQBrAE8AUABsAE4ASwBrAE0ATgBsAEwARwBnAEkASgBoAEgAUwBzAFUAVgB0AFQASQBnAEsATABoAEoAVQBzAFcAWAB0AFYAXwB8AF4AXQB7AF8AWgB4AFgAVwB3AFkAWQB3AFsAXAB4AFoAWwB7AF0AXgB8AFwAKgBEAEUARgBEACoAKQBEACoAKgBFAEcASABGACoAQQBdAF8AXwBeAEEANQBPAFEAUgBQADYANQBRAFMAVABSADYAMQBNAE8AUABOADIAMQBLAE0ATgBMADIALQBHAEkASgBIAC4ALQBJAEsATABKAC4AVgBUADoAOQBTAFUAOQBVAFcAWABWADoAQQBbAF0AXgBcAEEAQQBfAEIAPQBXAFkAWgBYAD4AKgBHACsALABIACoAPQBZAFsAXABaAD4AMwBPADUANgBQADQAMQBPADMANABQADIAKwBHAC0ALgBIACwANQBTADcAOABUADYALwBLADEAMgBMADAANwBTADkAOgBUADgALQBLAC8AMABMAC4APwBbAEEAQQBcAEAAOQBXADsAPABYADoAOwBXAD0APgBYADwAPQBbAD8AQABcAD4AFQAqACsALAAqABUAJwA/AEEAQQBAACcAFQArAC0ALgAsABUAFAAqABUAQAA+ACcAJwA9AD8AJwBBACgAHAAzADUANgA0AB0AHAAxADMANAAyAB0AIAA1ADcAOAA2ACEAGAAvADEAMgAwABkAGAAtAC8AMAAuABkAOgA4ACEAIAA3ADkAPAA6ACUAJAA5ADsAJAA7AD0APgA8ACUAFQAtABYAFwAuABUAJgA9ACcAJwA+ACYAHAA1AB4AHwA2AB0AHgA1ACAAIQA2AB8AFgAtABgAGQAuABcAGgAxABwAHQAyABsAGAAxABoAGwAyABkAJAA9ACYAJgA+ACUAIAA5ACIAIwA6ACEAIgA5ACQAJQA6ACMAEwAmACcABwAVABYAFwAVAAcAEwAkACYAJgAlABMABwAWABgAGQAXAAcABgAVAAcAEQAgACIAIwAhABEAEQAiACQAJQAjABEADQAcAB4AHwAdAA4ADQAeACAAIQAfAA4ACQAaABwAHQAbAAoACQAYABoAGwAZAAoAEgAkABMAEwAlABIABwAYAAgACAAZAAcAEQAkABIAEgAlABEADwAgABEAEQAhABAACAAYAAkACgAZAAgACwAcAA0ADgAdAAwACQAcAAsADAAdAAoAEAAhAA4ADQAgAA8AAAAHAAgAAAAIAAkACgAIAAAABAAPABEAEQAQAAQAAgALAA0ADgAMAAIAAgAJAAsADAAKAAIABAANAA8AEAAOAAQAAgANAAMAAwAOAAIAAQAKAAAAAAAJAAEAAQAJAAIAAgAKAAEAAwANAAQABAAOAAMABAARAAUA",eyes:[[-.0512,.2709,.0433,-.1648,-.0297,.9859,.0115],[.0307,.2605,.0449,.1268,-.0878,.988,.0115]]},mug:{s:.116,base:"red",dye:[[178,48,42],[214,200,186],[200,40,36],[34,24,22],[206,150,140],[192,44,40],[178,82,76],[210,196,184],[190,76,70]],p:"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",u:"vzld1TBt5zJyaD8jfBr8czEXIDKQHDGOvzmjkDHejCcjlhtAwFBL12s4An0XA30W/n0YCHYvQ1w4VlsWTkdHWlfnDXbSDHzoAH3q/33p4GvEoEvb1XgE43sR9X0R/34RAH4TAX4SBH4OE3wSEG1AA0tmJnn5JHjqCn7yAX7wAH7t/37uAH7v+Xzn33r6xnEDlUDq43z61ngAS2QWcRE4NnEV5nsUolUB0wV33Dpr+ltY9nwY/X4MAH4PAH4NAX4NA38LEH4HG3sQMXMXN3P8H3v1EX75An/1AX7zAH7zAH7x/370/HznumHVp0DA43wANHP3RWv7DXzmBX8D/n8H/38HAH8DAH8DAX8FCH8DFX0FEn4DDn78EX7/EH75En7+A3/7AH/9AH/9AX/5/n/5/n/8EXwTGF5Svm0AD34BDX77C3///n8AAH8BAH8AAH8AAH8BAX8DEX4BD37/CX8ACX8DDn7/En4ACn//AH//AH8AAH8AAH///38AB38DDn4F/38D/n/+An8CAn8B/38AAX8AAH8AAH8BAX8FEn4FGHwQL3AmL3ULPG/2C3zoFn38C378AH//AH8AAH8AAH8A/n8A/X8B/38A1G8s/3/6/3E6IXkRGnnk43HN4XsA630I9n8F/n8DAH8BAX8AAH8AAH8AAX8DEn4BEn78CH7zAX8AAX/9An/+F30AC3/+AH8AAH8AAH8AAH///3/9+X/56H0Axmsj/n8H/n8GAH8CAH8AAH8AAH8ACn8AF33+En78AX8GBH8ABH8CAn/+F30CCH8AAH8AAH8AAH8AAH/+/n/69374xGrdyXLzxnH+/n8I9374/H8EBX8J934IXkvYnTDAcjUUAn/3/n/++H8AAH8D/38DAX8BAH8AAH8AAH8BCH8DFX0DHnoSPG8OPm73HXrtFX39FH3/An//AH8AAH8AAX///n/9AH/99X8B/n8B+3//9n8AAX8C/38BAX8AAH8AAH8AAn8BFH0DFX0EE30PD3ohCH/8FnzyDH76GXz/C3/9AH8AAH8AAH8AAX8A/3//AX/+938C+38B+n8ACX4J/nctRlk6ZTDDWloCRWcZSlwuXi5HZE4IO3D0kx46+Elo5HoW/n8G/n8EAH8AAH8AAH8AAH8AAX8BGXz+B3//Bn/4/38D/3/+/H/6DX4CGH0CC38AAH8AAH8AAH8AAH8A/n/8AH/66nrmtmTlA3fTdCnhbzHZCH3qAH8G/38F/n8CAH8AAH8AAH8AAH8ACH8AGH39CX/+BH/7An8BAH/9/X/9F30CFH0CAn8AAH8AAH8AAH8AAH/+/n/7/3/7A38KO0pVaCc9NXT8HXvwA3/6AX8A/n8AAH8AAH8AAH8AAH8AAX8AEX4BGX0BBn4LIXgaJnn7BH7yDX79GXwACn8AAH8AAH8AAH8AAH8A/38A/38A/H8IIXoHAX/5/3/983779n/9An/6/3/6AX/9AH/+AH/9AX/7EX7+GnwCEnogKnMhIXsAMnPuEHrgEn79GXwDC34FAH8DAH8CAH8DAH8G/38GAX8B+X8C/n8DAH/2/X/88377AX/5/37xAX7xAH7yAH7yAH7yAX7xGXzyGXz6Bn8B+34OAH8EAH/9+H/6EX4FF3wOCn4PAH4OAH4OAH4OAH4PAH4PAH8H8n4F/X8EAH8BHHru/3reAn3r/37vAX7vAH7tAH3sAH7tCX3uEH3uGHzxBX7v6n0A7X0J6H396X0GEH0OGHsSB30SAH4TAH0UAH4T/34R/H4R/H0VB3sgHnoQWln5Wzq8KFetB3LIBXrc/33nAXznAXznBnznBHrdFXjd5Ga6xF7Dn1L6plkF42ZGE3gjEngkAH0Y/3wZ/nwZ/n0Z+3ol+3I4A1RfWjZITwedIhx380Vq/lpZAVhc/1dcAFhc7mNOoUct6id3sENJoTjBtSmi7FCfFlmoElimEVim7VmnDlilYkXW",n:"4I4vAIwzAowzNpMjGoQCNpLeA4zNAIzN4Y7R0Yv03ocU4oUCxp032b1k+Ol9/+p9B+h8ENF1Q6lAVaggWKX6Q6nBENGLB+iE/+qD+OmD2b2cxZvOjtYks+Fg9+59+e9+/u1+BO5+CfJ+H+p5ZM48fOgOdNrcRdmcD/GDB/CCAe2C++6C9u+C5+aGk9/Hj8b4vZYSrvFfLhF1R7pPHofoQ/SV7hCDr6ba/oEFy5QowbFN4+d58/R+9/F+/vN+BfN+DfV+F/Z9YOFNb8ogcMrnYOGzF/aDDfWCBfOC/vOC9/GC8/SC4+eHwLC1ypLdAAB/+Q5+mUQgrhxd7f5+8Pl+9/l+//1/Av1/DPt+Evx+KvR3ce84fvIHdvDUPPOREvuCDvuCA/2B//2B+fmB8PiC8fyCvhmWmT7XAAB/gg8BjQ4z1AV37QB+8/9+/wB/AAB/Bf9/Ef1+Ff19Z/RKfPgcffjqZ/S2Ff2DEf2CBf+BAACB/wCB8/+C7QCC1AWJjA7Pgf8Aiv8v0/937QB+8wB+/wB/AAB/A/9/D/t+Efl+PuZsZsUuddAJaMTWPuaUEfmCD/uCA/+BAACB/wCB8wCC7QCC0/+Jiv/RwcNcgf8A5cduZ9tBZ9u/5ceSheEDjuoy1fh37f1+9P9+/wB/AAB/AgB/Dv1+Ev1+Lf13dv4vf/8Adv7RLf2JEv2CDv2CAgCBAACB/wCB9P+C7f2C1fiJjOrQrb1E6fl97vp+9/5/AAB/AAB/AQB/Df9+E/9+Lv12df0yf/wCdf3PKf2IE/+CDP+CAQCBAACBAACB9v6B7vqC5faEq7u/j8j0o9FIgf4A5AZ8aQFIaQG45AaE1F5KJ3YbynMBgQIAi/8x1f137f1+8/1+/v9/AAB/AAB/BP9/Efx+E/p9X91MasIgbMHqX920E/qDEfyCBP+BAACBAACB/v+B8/2C7f2C1f2Ji//PkPw84P177f5+9/9/AAB/AAB/AAB/BP9/EPt+E/l9Q+lpducnfvj0bebEIfeGEvuCC/yCAQCBAACBAACB/gCB8f+C7f6CuP2Xh/vagvoLgQkA2tVxVagh1dCTqFccqyRXSak4MosKSqfNqSWr3oYAqLIwwN5o7/p+8Px+/QB/AAB/AAB/AAB/Bv9/Ev9+Fv99ZABOfQAZfQDnZACyFv+DEv+CBv+BAACBAACBAACB/QCB8PyC7/qCwN6YqLLQ6i1133Yj7GdIyxdx8Pp+7/t++v5/AAB/AAB/AAB/AQB/DP9+E/99J/95dP80f/4Ed//UOP+OE/+CD/+CAQCBAACBAACBAACB/P6B8PuC8PuC1wuI7WW253jejDUAkSEz1wZ47QB+9AB+/wB/AAB/AAB/AAB/BAB/Ef1+E/t9aPVIdtodd9nqaPW4E/uDEf2CBACBAACBAACBAACB/wCB9ACC7QCC1waIkSHNgQEAigAw1QB47gF+9QZ+/gZ/AAN/AAJ/AAN/AwV/DQF+Efp+PNxqacwwet8HasvTPNyWEfqCDQGCAwWBAAOBAAKBAAOB/gaB9QaC7gGC1QCIigDQgQAAi/8y1AB38wd++A9++w9+/w5+AA5+AQ5+BQ9+CAx+DwN+Kv14df8wfwAAdf/QKv2IDwOCCAyCBQ+CAQ6CAA6C/w6C+w+C+A+C8weC1ACJi//OgQAAkCEy1iBz+RV9+xF++xF+ABN+ABR9ARN+BRJ+BhF+Cw1+LQ52chQ0fhMEdBXQLQ6KCw2CBhGCBRKCAROCABSDABOC+xGC+xGC+RWD1iCNkCHOqFoO13Ep01xL9Thx7yR5/xl9ABl8ABl8Ahl9DiJ5CCN6IEthUVQyUWENU1fWIUygCSKGDSOHAhiDABmEABmE/xmD8CSH9jiOz1mz3HLW+38Fy3P0wVm//lmmAFyoAFypAFyoIlCjO2nYHHfeVV8FKXIoFngjJ2FIAllbAFtZAFpZAVpa0VhOxmom",c:"BgYGBgYGBgYGBgQEBgYICAgGBAQEBAYICAgGBgQEBggICAgGBwcHBAYICAgIBgQEBQUFBQUFBQUFBQQGCAgAAAgGBAcHBAYIAAAICAQEBQYFBQAGCAAAAAAIBAcBBwQIAAAAAAgIAAAGAAAICAAAAAAIBgcHBwcGAAAAAAAICAABAAgIAAAAAAAIBAcBBwQIAAAAAAAICAAGAAYAAAYBAAgAAAUFBQAIBAcBBwQIAAUFBQAACAAACAAFAgICAAgEBwEHBAgAAgICBQAIAQEBAAAAAAAABQABAQAABQICAgIACAQHBwQIAAICAgIFAAABAAAAAgICAgICCAQHAQcIAAICAgICAgAAAQEAAAUAAAAFBQUAAAAAAAICAgICAgIIBAcHBAACAgICAgICAAAACAQAAAICAgICAgICAggEBwQEAgICAgICAgICAAAECAACAgMDAwMDAwICBAQEBAICAwMDAwMDAgIIBAgIAwMDAwMDAwMDCAQHBAQDAwMDAwMDAwMICAQFBQUDAwMDAwMDAAAEBAQAAAMDAwMDAwMFBQUFBQICAgIFBQUFBQUAAAQAAAUFBQUFBQICAgIFBQUCAgIFBQUFBQUFAAAABQUFBQUFBQICAgUFBQUFBQUFBQUFBQAFBQUFBQUFBQ==",v:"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",f:"nwSsBK0ErQSsBKAEnwStBK4ErgStBKAEowSuBK8ErwSuBKQEmwSrBKwErASrBJwEowSvBLAEsASvBKQEqwSqBJwEmwSqBKsEnQSsBJ8EoASsBJ4EnwSuBKEEogSuBKAEoQSuBKMEpASuBKIEngSsBJwEmwSsBJ0EowSwBKUEpgSwBKQEpwSwBLEEmgSqBJsEnASqBJoEpQSwBKcEpwSwBKYEmQSqBJoEiASdBJ8EoASeBIkEjASfBKEEogSgBI0EjAShBKMEpASiBI0EiASbBJ0EngScBIkEkASjBKUEpgSkBJEEhASaBJsEnASaBIUEkASlBKcEpwSmBJEEhASZBJoEmgSZBIUEiASfBIoEiwSgBIkEigSfBIwEjQSgBIsEjASjBI4EjwSkBI0EhgSbBIgEiQScBIcEkQSkBI8EjgSjBJAEhASbBIYEhwScBIUElASnBKgEqASnBJUEkASnBJIEkwSnBJEEkgSnBJQElQSnBJMElASoBKkEqQSoBJUEggSZBIQEhQSZBIMEgQSYBJkEgwSZBIEEgQSZBIIElASpBJYElgSpBJUEiwSJBHAEbwSIBIoEawSGBIgEiQSHBGwEbwSKBIwEjQSLBHAEjwSNBHQEcwSMBI4EcwSOBJAEkQSPBHQEawSEBIYEhwSFBGwEkwSRBHgEdwSQBJIElgSpBJcEdwSSBJQElQSTBHgEZwSCBIQEhQSDBGgEewSUBJYElgSVBHwEgwSBBGgEZwSBBIIEawSIBG0EbgSJBGwEbQSIBG8EcASJBG4EbwSMBHEEcgSNBHAEcQSMBHMEdASNBHIEcwSQBHUEdgSRBHQEaQSEBGsEbASFBGoEeASRBHYEdQSQBHcEZwSEBGkEagSFBGgEdwSUBHkEegSVBHgEewSWBJcElwSWBHwEfASVBHoEeQSUBHsEZQSBBGcEaASBBGYEYwSABIEEgQSABGQEYwSBBGUEZgSBBGQEYwR/BIAEgAR/BGQEewSXBH0EfQSXBHwETwRrBG0EbgRsBFAESwRpBGsEbARqBEwETwRtBG8EcARuBFAEUwRvBHEEcgRwBFQEYgR/BGMEZAR/BGIEUwRxBHMEdARyBFQEVwRzBHUEdgR0BFgEVwR1BHcEeAR2BFgEfQSXBH4ESwRnBGkEagRoBEwEWwR3BHkEegR4BFwEWwR5BHsEfAR6BFwERwRlBGcEaARmBEgERwRjBGUEZgRkBEgESwRrBE0ETgRsBEwETQRrBE8EUARsBE4ETwRvBFEEUgRwBFAEUQRvBFMEVARwBFIEUwRzBFUEVgR0BFQEVQRzBFcEWAR0BFYEWgR4BFgEVwR3BFkEXwR7BH0EfQR8BGAESQRnBEsETARoBEoEWQR3BFsEXAR4BFoERwRnBEkESgRoBEgERARiBGMEZARiBEQEWwR7BF0EXgR8BFwEfgR9BGAEXwR9BH4ERQRjBEcESARkBEYEYAR8BF4EXQR7BF8ERARjBEUERgRkBEQEYQR+BGAEXwR+BGEEKQRLBE0ETgRMBCoEKQRNBE8EUAROBCoELQRPBFEEUgRQBC4ELQRRBFMEVARSBC4EMQRTBFUEVgRUBDIEMQRVBFcEWARWBDIEJQRJBEsETARKBCYENQRXBFkEWgRYBDYEJQRHBEkESgRIBCYEXARaBDYENQRZBFsEIQRFBEcESARGBCIEOQRbBF0EXgRcBDoEIQREBEUERgREBCIEOQRdBF8EYAReBDoEJwRLBCkEKgRMBCgEJQRLBCcEKARMBCYEKQRPBCsELARQBCoEKwRPBC0ELgRQBCwEMARUBC4ELQRTBC8ELwRTBDEEMgRUBDAEMQRXBDMENARYBDIENgRYBDQEMwRXBDUEIwRHBCUEJgRIBCQENQRbBDcEOARcBDYEIQRHBCMEJARIBCIEYQRgBD0EPQRfBGEENwRbBDkEOgRcBDgEHgRDBEQEHwREBCEEIgREBCAEPARgBDoEOQRfBDsEHgREBB8EIAREBB4EOwRfBD0EPQRgBDwEGQRBBEIEQgRBBBoEGQRABEEEQQRABBoEGQRCBBsEGwRCBBoE+wMnBCkEKgQoBPwD+wMlBCcEKAQmBPwDLAQqBAAE/wMpBCsE/wMrBC0ELgQsBAAEAwQtBC8EMAQuBAQEAwQvBDEEMgQwBAQEBwQxBDMENAQyBAgE9wMjBCUEJgQkBPgDBwQzBDUENgQ0BAgEFwRABBkEGgRABBgE9wMhBCMEJAQiBPgDOAQ2BAwECwQ1BDcEFgQ/BEAE8wMfBCEEIgQgBPQDGwRCBBwEOgQ4BAwECwQ3BDkEFgRABBcEGARABBYEIAQeBPQD8wMeBB8E6wMZBBsEGwQaBOwD5wMXBBkEGgQYBOgDPAQ6BBAEDwQ5BDsE/AMmBPoD+QMlBPsD+wMpBP0D/gMqBPwD/QMpBP8DAAQqBP4D9wMlBPkD+gMmBPgD/wMtBAEEAgQuBAAEAQQtBAMEBAQuBAIEAwQxBAUEBgQyBAQEBQQxBAcECAQyBAYEBwQ1BAkECgQ2BAgE9QMhBPcD+AMiBPYDCQQ1BAsEDAQ2BAoE8wMhBPUD9gMiBPQD6wMbBBwEHAQbBOwD6QMZBOsD7AMaBOoDDwQ7BD0EPQQ8BBAE5wMZBOkD6gMaBOgDHgQdBPAD7wMdBB4E5wMWBBcEGAQWBOgDDgQ6BAwECwQ5BA0E8QMeBPMD9AMeBPID7wMcBB0EHQQcBPAD7wMeBPED8gMeBPADDQQ5BA8EEAQ6BA4E7gMcBOwD6wMcBO0D8AMcBO4D7QMcBO8DuQPpA+sD7APqA7kD5QMWBOcD6AMWBOYDuQPnA+kD6gPoA7kDEwQ9BD4E4wMVBBYEFgQVBOQD4wMWBOUD5gMWBOQDuQPrA7oDugPsA7kDDwQ9BBEEEgQ9BBAEuAPnA7kDuQPoA7gD4wMUBBUEFQQUBOQDuwPrA+0D7gPsA7sDtwPlA+cD6APmA7cDEQQ9BBMEEwQ9BBIEtwPnA7gDuAPoA7cD8APuA7sDuwPtA+8DuwPsA7oDugPrA7sD4gMUBOMD5AMUBOIDtwPjA+UD5gPkA7cDxgP5A/sD/AP6A8cD+gP4A8cDxgP3A/kDygP7A/0D/gP8A8sDAAT+A8sDygP9A/8DzgP/AwEEAgQABM8DzgMBBAMEBAQCBM8DBgQEBNMD0gMDBAUE0gMFBAcECAQGBNMD+AP2A8MDwgP1A/cD1gMHBAkECgQIBNcDvgPxA/MD9APyA78DwgPzA/UD9gP0A8MD4QMUBOID1gMJBAsEDAQKBNcD8gPwA78DvgPvA/EDtgPjA7cDtwPkA7YDtQPiA+MD5APiA7UD2gMLBA0EDgQMBNsDuwPvA7wDvQPwA7sDtQPjA7YDtgPkA7UDtQPhA+ID2gMNBA8EEAQOBNsDvAPvA74DvwPwA70DxgP7A8gDyQP8A8cDvgPzA8ADwQP0A78DyAP7A8oDywP8A8kDxwP4A8UDxAP3A8YDygP/A8wDzQMABMsDzAP/A84DzwMABM0DzgMDBNAD0QMEBM8D0AMDBNID0wMEBNEDxQP4A8MDwgP3A8QD0gMHBNQD1QMIBNMD1AMHBNYD1wMIBNUDwAPzA8IDwwP0A8ED1gMLBNgD2QMMBNcD3gMPBBEEEgQQBN8D2wMMBNkD2AMLBNoDtAPhA7UD3gMRBBMEEwQSBN8D2gMPBNwD3QMQBNsDkAO7A7wDvQO7A5AD3AMPBN4D3wMQBN0DkAO8A74DvwO9A5ADjwO7A5AD3gMTBOAD4AMTBN8DwQO/A5QDkwO+A8ADwwPBA5QDkwPAA8IDmwPGA8gDyQPHA5wDmwPIA8oDywPJA5wDlwPEA8YDxwPFA5gDlwPCA8QDxQPDA5gDnwPKA8wDzQPLA6ADnwPMA84DzwPNA6ADowPOA9AD0QPPA6QDowPQA9ID0wPRA6QD1QPTA6gDpwPSA9QD1wPVA6gDpwPUA9YDjQO0A7UD2QPXA6wDqwPWA9gDqwPYA9oD2wPZA6wDjQO1A44DkAO+A5EDkgO/A5ADkQO+A5MDlAO/A5IDrwPaA9wD3QPbA7ADmQPGA5sDnAPHA5oDlwPGA5kDmgPHA5gDngPLA5wDmwPKA50DlgPDA5QDkwPCA5UDnQPKA58DoAPLA54DnwPOA6EDogPPA6ADoQPOA6MDpAPPA6IDowPSA6UDpgPTA6QDpQPSA6cDqAPTA6YDmAPDA5YDlQPCA5cDpwPWA6kDqgPXA6gDrAPXA6oDqQPWA6sDrwPcA94D3wPdA7ADrgPbA6wDqwPaA60DswPeA+AD4APfA7MDrQPaA68DsAPbA64DrwPeA7EDsgPfA7ADaAOQA5EDkgOQA2kDsQPeA7MDswPfA7IDaAORA5MDlAOSA2kDcAOZA5sDnAOaA3EDcAOXA5kDmgOYA3EDdAObA50DngOcA3UDoAOeA3UDdAOdA58DeAOfA6EDogOgA3kDeAOhA6MDpAOiA3kDbAOTA5UDlgOUA20DfAOjA6UDpgOkA30DqAOmA30DfAOlA6cDbAOVA5cDmAOWA20DgAOnA6kDqgOoA4EDrAOqA4EDgAOpA6sDhAOrA60DrgOsA4UDZwOQA2gDaQOQA2cDhAOtA68DsAOuA4UDaAOTA2oDawOUA2kDcAObA3IDcwOcA3EDdQOcA3MDcgObA3QDagOTA2wDbQOUA2sDbgOXA3ADcQOYA28DdAOfA3YDdwOgA3UDbAOXA24DbwOYA20DeAOjA3oDewOkA3kDdgOfA3gDeQOgA3cDegOjA3wDfQOkA3sDfwOoA30DfAOnA34DgQOoA38DfgOnA4ADgwOsA4EDgAOrA4IDiAOvA7EDsgOwA4kDZQOMA40DggOrA4QDhQOsA4MDiAOxA7MDswOyA4kDZQONA2YDhAOvA4YDhwOwA4UDhgOvA4gDiQOwA4cDiAOzA4oDigOzA4kDPwNnA2gDaQNnAz8DQgNoA2oDawNpA0MDSgNwA3IDcwNxA0sDdQNzA0sDSgNyA3QDRgNuA3ADcQNvA0cDQgNqA2wDbQNrA0MDdwN1A08DTgN0A3YDUgN4A3oDewN5A1MDRgNsA24DbwNtA0cDeQN3A08DTgN2A3gDfQN7A1MDUgN6A3wDVgN8A34DfwN9A1cDgQN/A1cDVgN+A4ADigOzA4sDWgOAA4IDgwOBA1sDWgOCA4QDhQODA1sDPwNoA0ADQQNpAz8DQANoA0IDQwNpA0EDSANwA0oDSwNxA0kDRgNwA0gDSQNxA0cDSgN0A0wDTQN1A0sDUAN4A1IDUwN5A1EDTgN4A1ADUQN5A08DTAN0A04DTwN1A00DUgN8A1QDVQN9A1MDVAN8A1YDVwN9A1UDQgNsA0QDRQNtA0MDRANsA0YDRwNtA0UDXgOEA4YDhwOFA18DWQOBA1cDVgOAA1gDWAOAA1oDWwOBA1kDXgOGA4gDiQOHA18DPgNlA2YDWgOEA1wDXQOFA1sDYgOIA4oDigOJA2MDXAOEA14DXwOFA10DYgOKA4sDiwOKA2MDXgOIA2ADYQOJA18DYAOIA2IDYwOJA2EDPQNlAz4DPANlAz0DYgOLA2QDZAOLA2MDQQM/AxgDFwM/A0ADHwNIA0oDSwNJAyADHwNGA0gDSQNHAyADQwNBAxgDFwNAA0IDTQNLAyQDIwNKA0wDJwNQA1IDUwNRAygDJwNOA1ADUQNPAygDIwNMA04DTwNNAyQDKwNSA1QDVQNTAywDGwNCA0QDRQNDAxwDVwNVAywDKwNUA1YDGwNEA0YDRwNFAxwDLwNWA1gDWQNXAzADLwNYA1oDWwNZAzADMwNaA1wDXQNbAzQDMwNcA14DXwNdAzQDHwNKAyEDIgNLAyADIQNKAyMDJANLAyIDHQNGAx8DIANHAx4DGQNCAxsDHANDAxoDGwNGAx0DHgNHAxwDIwNOAyUDJgNPAyQDJwNSAykDKgNTAygDJQNOAycDKANPAyYDKQNSAysDLANTAyoDFwNCAxkDGgNDAxgDKwNWAy0DLgNXAywDLQNWAy8DMANXAy4DFgM/AxcDGAM/AxYDLwNaAzEDMgNbAzADMQNaAzMDNANbAzIDNwNeA2ADYQNfAzgDEwM9Az4DPgM9AxQDOwNiA2QDZANjAzsDNwNgA2IDYwNhAzgDEwM8Az0DPQM8AxQDMwNeAzUDNgNfAzQDEwM+AxUDFQM+AxQDNQNeAzcDOANfAzYDEgM8AxMDFAM8AxIDOQNiAzsDOwNjAzoDNwNiAzkDOgNjAzgDIgMgA/gC9wIfAyEDJAMiA/gC9wIhAyMD8wIdAx8DIAMeA/QC+wIjAyUDJgMkA/wC8wIbAx0DHgMcA/QC/wInAykDKgMoAwAD+wIlAycDKAMmA/wCHAMaA/AC7wIZAxsD/wIpAysDLAMqAwADAwMrAy0DLgMsAwQD7wIXAxkDGgMYA/ACMAMuAwQDAwMtAy8DBwMvAzEDMgMwAwgD7AIWAxcDGAMWA+wCBwMxAzMDNAMyAwgD9QIfA/cC+AIgA/YC8wIfA/UC9gIgA/QC9wIjA/kC+gIkA/gC/QInA/8CAAMoA/4C+wInA/0C/gIoA/wC+QIjA/sC/AIkA/oC/wIrAwEDAgMsAwADAQMrAwMDBAMsAwID8QIbA/MC9AIcA/IC7wIbA/EC8gIcA/ACAwMvAwUDBgMwAwQD7QIXA+8C8AIYA+4CCwMzAzUDNgM0AwwDBQMvAwcDCAMwAwYD6gITAxUDFQMUA+oC5wISAxMDFAMSA+cC7AIXA+0C7gIYA+wCCwM1AzcDOAM2AwwDBwMzAwkDCgM0AwgDDwM5AzsDOwM6AxADDwM3AzkDOgM4AxADCQMzAwsDDAM0AwoD6AITA+oC6gIUA+kC5wITA+gC6QIUA+cCCwM3Aw0DDgM4AwwDDwM7AxEDEQM7AxADDQM3Aw8DEAM4Aw4D+AL2AssCygL1AvcCygLzAvUC9gL0AssCzgL3AvkC+gL4As8C0gL9Av8CAAP+AtMC0gL7Av0C/gL8AtMCzgL5AvsC/AL6As8C1gL/AgEDAgMAA9cC1gIBAwMDBAMCA9cCxgLxAvMC9ALyAscCxgLvAvEC8gLwAscC2gIDAwUDBgMEA9sCwgLtAu8C8ALuAsMC2gIFAwcDCAMGA9sCwgLsAu0C7gLsAsMC3gIHAwkDCgMIA98C3gIJAwsDDAMKA98CygL3AswCzQL4AssCzAL3As4CzwL4As0CyALzAsoCywL0AskCzgL7AtAC0QL8As8C0gL/AtQC1QIAA9MC0AL7AtIC0wL8AtECxgLzAsgCyQL0AscC1AL/AtYC1wIAA9UC1gIDA9gC2QIEA9cCxALvAsYCxwLwAsUC2AIDA9oC2wIEA9kCxQLwAsMCwgLvAsQCvALoAuoC6gLpAr0CvALnAugC6QLnAr0C2gIHA9wC3QIIA9sC3AIHA94C3wIIA90CvwLrAuwCwALsAsICwwLsAsEC4gILAw0DDgMMA+MC4gINAw8DEAMOA+MC5gIPAxEDEQMQA+YCvwLsAsACwQLsAr8CuwLnArwCvQLnArsCvALqAr4CvgLqAr0C3gILA+AC4QIMA98C4AILA+IC4wIMA+EC5QIQA+MC4gIPA+QC5AIPA+YC5gIQA+UCnwLKAswCzQLLAqACnwLMAs4CzwLNAqACmwLIAsoCywLJApwCowLOAtAC0QLPAqQCpwLSAtQC1QLTAqgCowLQAtIC0wLRAqQCpwLUAtYC1wLVAqgCmwLGAsgCyQLHApwCqwLWAtgC2QLXAqwClwLEAsYCxwLFApgCqwLYAtoC2wLZAqwClwLCAsQCxQLDApgCrwLaAtwC3QLbArACkwLAAsICwwLBApQCrwLcAt4C3wLdArACjgK7ArwCvQK7Ao4CkwK/AsACwQK/ApQCnQLKAp8CoALLAp4CkQK8Ar4CvgK9ApECmwLKAp0CngLLApwCnwLOAqECogLPAqACpQLSAqcCqALTAqYCowLSAqUCpgLTAqQCoQLOAqMCpALPAqICqgLXAqgCpwLWAqkCqQLWAqsCrALXAqoCmQLGApsCnALHApoClwLGApkCmgLHApgCqwLaAq0CrgLbAqwClQLCApcCmALDApYCswLeAuAC4QLfArQCrQLaAq8CsALbAq4CkwLCApUClgLDApQCswLgAuIC4wLhArQCrwLeArECsgLfArACjgK8Ao8CkAK9Ao4CkgK/ApMClAK/ApICtwLiAuQC5QLjArgCjwK8ApECkQK9ApACsQLeArMCtALfArICtwLkAuYC5gLlArgCswLiArUCtgLjArQCuALjArYCtQLiArcCbwKdAp8CoAKeAnACbwKbAp0CngKcAnACcwKfAqECogKgAnQCdwKlAqcCqAKmAngCdwKjAqUCpgKkAngCcwKhAqMCpAKiAnQCewKnAqkCqgKoAnwCewKpAqsCrAKqAnwCawKZApsCnAKaAmwCawKXApkCmgKYAmwCfwKrAq0CrgKsAoACZwKVApcCmAKWAmgCfwKtAq8CsAKuAoACuQLmArgCtwLmArkClgKUAmgCZwKTApUCYQKOAo8CkAKOAmECuQLmAroCZAKSApMClAKSAmQCgwKvArECsgKwAoQCYQKPApECkQKQAmECYAKOAmECgwKxArMCtAKyAoQCbwKfAnECcgKgAnACdAKgAnICcQKfAnMCbQKbAm8CcAKcAm4CcwKjAnUCdgKkAnQCdwKnAnkCegKoAngCdQKjAncCeAKkAnYCeQKnAnsCfAKoAnoCawKbAm0CbgKcAmwCewKrAn0CfgKsAnwCaQKXAmsCbAKYAmoCfQKrAn8CgAKsAn4CZwKXAmkCagKYAmgCfwKvAoECggKwAoACaAKUAmYCZQKTAmcCZgKUAmQCZAKTAmUCgQKvAoMChAKwAoIChwKzArUCtgK0AogChwK1ArcCuAK2AogCYQKRAmICiwK3ArkCuQK4AowCgwKzAoUChgK0AoQCiwK5AroCugK5AowChQKzAocCiAK0AoYCYgKRAmMChwK3AokCigK4AogCiQK3AosCjAK4AooCcgJwAkQCQwJvAnECdAJyAkQCQwJxAnMCPwJtAm8CcAJuAkACRwJzAnUCdgJ0AkgCSwJ3AnkCegJ4AkwCeAJ2AkgCRwJ1AncCSwJ5AnsCfAJ6AkwCPwJrAm0CbgJsAkACTwJ7An0CfgJ8AlACOwJpAmsCbAJqAjwCTwJ9An8CgAJ+AlACOwJnAmkCagJoAjwCiwK6Ao0CjQK6AowCUwJ/AoECggKAAlQCNwJlAmcCaAJmAjgCNwJkAmUCZgJkAjgCUwKBAoMChAKCAlQCMQJhAmICYgJhAjICQQJvAkMCRAJwAkICPwJvAkECQgJwAkACQwJzAkUCRgJ0AkQCSQJ3AksCTAJ4AkoCRwJ3AkkCSgJ4AkgCSAJ0AkYCRQJzAkcCSwJ7Ak0CTgJ8AkwCTQJ7Ak8CUAJ8Ak4CPQJrAj8CQAJsAj4COwJrAj0CPgJsAjwCTwJ/AlECUgKAAlACPAJoAjoCOQJnAjsCVwKDAoUChgKEAlgCUQJ/AlMCVAKAAlICNwJnAjkCOgJoAjgCNgJkAjcCOAJkAjYCMAJhAjECMgJhAjACVwKFAocCiAKGAlgCUwKDAlUCVgKEAlQCMQJiAmMCYwJiAjICXwKLAo0CjQKMAl8CVQKDAlcCWAKEAlYCWwKHAokCigKIAlwCWwKJAosCjAKKAlwCVwKHAlkCWgKIAlgCMQJjAjMCMwJjAjICXQKLAl8CXwKMAl4CXAKIAloCWQKHAlsCWwKLAl0CXgKMAlwCEQJBAkMCRAJCAhICEQI/AkECQgJAAhICFQJDAkUCRgJEAhYCGQJJAksCTAJKAhoCSgJIAhoCGQJHAkkCFQJFAkcCSAJGAhYCHQJLAk0CTgJMAh4CHQJNAk8CUAJOAh4CQAI+Ag4CDQI9Aj8CPgI8Ag4CDQI7Aj0CCQI5AjsCPAI6AgoCIQJPAlECUgJQAiIC/AEwAjECMgIwAvwBCQI3AjkCOgI4AgoCIQJRAlMCVAJSAiICBgI2AjcCOAI2AgYCJQJTAlUCVgJUAiYCMwJjAjQC/AExAv0B/QEyAvwBJQJVAlcCWAJWAiYCEQJDAhMCFAJEAhICEwJDAhUCFgJEAhQCEgJAAhACDwI/AhECFQJHAhcCGAJIAhYCGQJLAhsCHAJMAhoCFwJHAhkCGgJIAhgCGwJLAh0CHgJMAhwCEAJAAg4CDQI/Ag8CHQJPAh8CIAJQAh4CDgI8AgwCCwI7Ag0CCQI7AgsCDAI8AgoCHwJPAiECIgJQAiACBwI3AgkCCgI4AggCIQJTAiMCJAJUAiICMwIyAv8B/gExAjMCIwJTAiUCJgJUAiQCCAI4AgYCBgI3AgcC/QExAv4B/wEyAv0BKQJXAlkCWgJYAioCLQJdAl8CXwJeAi4CXAJaAioCKQJZAlsCLQJbAl0CXgJcAi4CNAIzAv8B/gEzAjQCJQJXAicCKAJYAiYCxQH8Af0BJwJXAikCKgJYAigCLQJfAi8CLwJfAi4CxQH9Af4B/wH9AcUB3wERAhMCFAISAuAB3wETAhUCFgIUAuAB2wEPAhECEgIQAtwB4wEVAhcCGAIWAuQB5wEZAhsCHAIaAugB4wEXAhkCGgIYAuQB5wEbAh0CHgIcAugB6wEdAh8CIAIeAuwBEAIOAtwB2wENAg8CDgIMAtgB1wELAg0CDAIKAtgB1wEJAgsC6wEfAiECIgIgAuwBLAJcAioCKQJbAisCLgJcAiwCKwJbAi0C/gE0AgACAQI0Av8B0wEHAgkCCgIIAtQBAgI0AjUC7wEhAiMCJAIiAvAB7wEjAiUCJgIkAvABCAIGAtQB0wEGAgcCAgI0AgECAAI0AgICxQH+AcYBxgH/AcUB4AESAt4B3QERAt8B2wERAt0B3gESAtwB4gEWAuAB3wEVAuEB5QEZAucB6AEaAuYB4wEZAuUB5gEaAuQB4QEVAuMB5AEWAuIB5wEdAukB6gEeAugB2AEKAtYB1QEJAtcB6QEdAusB7AEeAuoB2QENAtsB3AEOAtoB2gEOAtgB1wENAtkB6wEhAu0B7gEiAuwB1gEKAtQB0wEJAtUBxwH+AQACAQL/AcgB8wElAicCKAImAvQB7QEhAu8B8AEiAu4BzwEFAgYCBgIFAtABxgH+AccByAH/AcYB0QEGAtMB1AEGAtIBKgIoAvQB8wEnAikCzwEGAtEB0gEGAtAB7wElAvEB8gEmAvABxwEAAgICAgIBAsgBkQHFAcYBzwEEAgUCBQIEAtAB+wEtAi8CLwIuAvsBywECAgMCAwICAswB8QElAvMB9AEmAvIBywEDAgQCBAIDAswB9wEpAisCLAIqAvgB9wErAi0CLgIsAvgBzQEEAs8B0AEEAs4BxwECAskBygECAsgBywEEAs0BzgEEAswByQECAssBzAECAsoBkQHGAccByAHGAZEB8wEpAvUB9gEqAvQB+QEtAvsB+wEuAvoBkgHIAZEBkQHHAZIB9QEpAvcB+AEqAvYBpgHdAd8B4AHeAacBpgHbAd0B3gHcAacBqgHfAeEB4gHgAasBrgHlAecB6AHmAa8BrgHjAeUB5gHkAa8B2AHWAZ8BngHVAdcBqgHhAeMB5AHiAasBsgHnAekB6gHoAbMBsgHpAesB7AHqAbMB9wEtAvkB+gEuAvgBogHZAdsB3AHaAaMB2gHYAaMBogHXAdkB1gHUAZ8BngHTAdUBkwHHAckBygHIAZMBtgHrAe0B7gHsAbcBkwHJAcsBzAHKAZMB1AHSAZsBmgHRAdMBtgHtAe8B8AHuAbcB0AHOAZcBlgHNAc8BmgHPAdEB0gHQAZsBlgHLAc0BzgHMAZcBkgHHAZMBkwHIAZIBugHvAfEB8gHwAbsBkwHLAZQBlQHMAZMB9AHyAbsBugHxAfMBlAHLAZYBlwHMAZUBpgHfAagBqQHgAacBqAHfAaoBqwHgAakBpAHbAaYBpwHcAaUBqgHjAawBrQHkAasBrgHnAbABsQHoAa8BrAHjAa4BrwHkAa0BsAHnAbIBswHoAbEBoQHYAZ8BngHXAaABsgHrAbQBtQHsAbMBogHbAaQBpQHcAaMBowHYAaEBoAHXAaIBtAHrAbYBtwHsAbUBnwHUAZ0BnAHTAZ4BlgHPAZgBmQHQAZcBnQHUAZsBmgHTAZwBmAHPAZoBmwHQAZkBtgHvAbgBuQHwAbcBuwHwAbkBuAHvAboBYgGTAZQBlQGTAWIBvgHzAfUB9gH0Ab8BYgGUAZYBlwGVAWIBvgH1AfcB+AH2Ab8BwgH5AfsB+wH6AcMBYQGTAWIBwgH3AfkB+gH4AcMBugHzAbwBvQH0AbsBYgGWAWMBYwGXAWIBvwH0Ab0BvAHzAb4BZAGWAZgBmQGXAWQBZAGYAZoBmwGZAWQBwgH7AcQBxAH7AcMBcwGmAagBqQGnAXQBcwGoAaoBqwGpAXQBbwGkAaYBpwGlAXABdwGqAawBrQGrAXgBewGuAbABsQGvAXwBdwGsAa4BrwGtAXgBewGwAbIBswGxAXwBfwGyAbQBtQGzAYABoQGfAWwBawGeAaABbwGiAaQBpQGjAXABawGgAaIBowGhAWwBfwG0AbYBtwG1AYABvgH3AcABwQH4Ab8BnwGdAWgBZwGcAZ4BZwGaAZwBnQGbAWgBwAH3AcIBwwH4AcEBYwGWAWQBZAGXAWMBuQG3AYQBgwG2AbgBuwG5AYQBgwG4AboBZgGbAWQBZAGaAWUBdAGnAXIBcQGmAXMBbwGmAXEBcgGnAXABcwGqAXUBdgGrAXQBeQGuAXsBfAGvAXoBegGvAXgBdwGuAXkBeAGrAXYBdQGqAXcBaQGeAWsBbAGfAWoBewGyAX0BfgGzAXwBfQGyAX8BgAGzAX4BbQGiAW8BcAGjAW4BbgGjAWwBawGiAW0BfwG2AYEBggG3AYABZwGeAWkBagGfAWgBvQG7AYgBhwG6AbwBZQGaAWcBaAGbAWYBgQG2AYMBhAG3AYIBhwG8Ab4BvwG9AYgBgwG6AYUBhgG7AYQBiAG7AYYBhQG6AYcBiwG+AcABwQG/AYwBiwHAAcIBwwHBAYwBjwHCAcQBxAHDAY8BhwG+AYkBigG/AYgBQAFxAXMBdAFyAUEBQAFvAXEBcgFwAUEBRAFzAXUBdgF0AUUBiQG+AYsBjAG/AYoBSAF5AXsBfAF6AUkBSAF3AXkBegF4AUkBeAF2AUUBRAF1AXcBfgF8AU0BTAF7AX0BgAF+AU0BTAF9AX8BOAFpAWsBbAFqATkBPAFtAW8BcAFuAT0BPAFrAW0BbgFsAT0BNAFkAWUBZgFkATUBUAF/AYEBggGAAVEBOAFnAWkBagFoATkBUAGBAYMBhAGCAVEBjgHDAYwBiwHCAY0BNAFlAWcBaAFmATUBjQHCAY8BjwHDAY4BVAGDAYUBhgGEAVUBiAGGAVUBVAGFAYcBQwF0AUEBQAFzAUIBQgFzAUQBRQF0AUMBPgFvAUABQQFwAT8BRAF3AUYBRwF4AUUBSAF7AUoBSwF8AUkBRgF3AUgBSQF4AUcBSgF7AUwBTQF8AUsBTAF/AU4BTwGAAU0BPAFvAT4BPwFwAT0BOgFrATwBPQFsATsBOAFrAToBOwFsATkBTgF/AVABUQGAAU8BOQFoATcBNgFnATgBUAGDAVIBUwGEAVEBMwFkATQBNQFkATMBNAFnATYBNwFoATUBUgGDAVQBVQGEAVMBWAGHAYkBigGIAVkBWAGJAYsBjAGKAVkBVAGHAVYBVwGIAVUBjgGMAV0BXAGLAY0BXAGNAY8BjwGOAV0BVgGHAVgBWQGIAVcBYAGPAZABFAFAAUIBQwFBARUBFAFCAUQBRQFDARUBEAE+AUABQQE/AREBGAFEAUYBRwFFARkBSwFJAR0BHAFIAUoBGAFGAUgBSQFHARkBHAFKAUwBTQFLAR0BIAFMAU4BTwFNASEBEAE8AT4BPwE9AREBDAE6ATwBPQE7AQ0BDAE4AToBOwE5AQ0BIAFOAVABUQFPASEBWAGLAVoBWwGMAVkBCAE2ATgBOQE3AQkBJAFQAVIBUwFRASUBCAE0ATYBNwE1AQkBWgGLAVwBXQGMAVsBXwGPAV0BXAGPAV4BJAFSAVQBVQFTASUBXgGPAWABYAGPAV8BBQEzATQBNQEzAQUBEgFAARQBFQFBARMBEAFAARIBEwFBAREBFAFEARYBFwFFARUBGgFIARwBHQFJARsBGAFIARoBGwFJARkBFgFEARgBGQFFARcBHAFMAR4BHwFNAR0BHgFMASABIQFNAR8BCgE4AQwBDQE5AQsBDwE9AQ0BDAE8AQ4BDgE8ARABEQE9AQ8BIAFQASIBIwFRASEBCAE4AQoBCwE5AQkBKAFUAVYBVwFVASkBIgFQASQBJQFRASMBBgE0AQgBCQE1AQcBKAFWAVgBWQFXASkBJwFVASUBJAFUASYBBQE0AQYBBwE1AQUBKQFVAScBJgFUASgBLAFYAVoBWwFZAS0BMAFcAV4BXwFdATEBMAFeAWABYAFfATEBLAFaAVwBXQFbAS0BKwFZASkBKAFYASoB5AASARQBFQETAeUA5AAQARIBEwERAeUA6AAUARYBFwEVAekA7AAaARwBHQEbAe0A7AAYARoBGwEZAe0A6AAWARgBGQEXAekA8AAcAR4BHwEdAfEA8AAeASABIQEfAfEA3AAKAQwBDQELAd0A4AAMAQ4BDwENAeEAEQEPAeEA4AAOARAB9AAgASIBIwEhAfUAKgFYASwBLQFZASsB3AAIAQoBCwEJAd0A9AAiASQBJQEjAfUAMgFgATEBMAFgATIBMQFdAS8BLgFcATABLAFcAS4BLwFdAS0B2AAGAQgBCQEHAdkAJwElAfkA+AAkASYB2AAFAQYBBwEFAdkAKQEnAfkA+AAmASgB5AAUAeYA5wAVAeUA5gAUAegA6QAVAecA7AAcAe4A7wAdAe0A6AAYAeoA6wAZAekA6gAYAewA7QAZAesA4gAQAeQA5QARAeMA7gAcAfAA8QAdAe8A8AAgAfIA8wAhAfEA3gAMAeAA4QANAd8A4AAQAeIA4wARAeEA3AAMAd4A3wANAd0A8gAgAfQA9QAhAfMA2gAIAdwA3QAJAdsA9AAkAfYA9wAlAfUA2AAIAdoA2wAJAdkA+QAlAfcA9gAkAfgAKwEpAf0A/AAoASoB1wAFAdgA2QAFAdcAMgExAQQBBAEwATIB/AAqASwBLQErAf0A+wApAfkA+AAoAfoAAAEuATABMQEvAQEBAAEsAS4BLwEtAQEB+gAoAfwA/QApAfsAuADkAOYA5wDlALkAuADmAOgA6QDnALkA7wDtAMEAwADsAO4AvADoAOoA6wDpAL0A7QDrAL0AvADqAOwA8QDvAMEAwADuAPAAtADiAOQA5QDjALUAxADwAPIA8wDxAMUAtADgAOIA4wDhALUAsADeAOAA4QDfALEAxADyAPQA9QDzAMUAsADcAN4A3wDdALEAAgEwAQQBBAExAQMByAD0APYA9wD1AMkArADaANwA3QDbAK0A/AAsAf4A/wAtAf0AAAEwAQIBAwExAQEB/gAsAQABAQEtAf8ArADYANoA2wDZAK0AyAD2APgA+QD3AMkAqQDXANgA2QDXAKkAuQDlALcAtgDkALgAuADoALoAuwDpALkAvgDsAMAAwQDtAL8AvwDtAL0AvADsAL4AtADkALYAtwDlALUAugDoALwAvQDpALsAwADwAMIAwwDxAMEAxQDxAMMAwgDwAMQAxAD0AMYAxwD1AMUAsgDgALQAtQDhALMAsQDdAK8ArgDcALAAsADgALIAswDhALEA+wD5AM0AzAD4APoAxgD0AMgAyQD1AMcArADcAK4ArwDdAK0AzAD6APwA/QD7AM0AqgDYAKwArQDZAKsAyAD4AMoAywD5AMkAqQDYAKoAqwDZAKkAzQD5AMsAygD4AMwA1AACAQQBBAEDAdUA0AD8AP4A/wD9ANEA1AAAAQIBAwEBAdUA0AD+AAABAQH/ANEAzAD8AM4AzwD9AM0A1AAEAdYA1gAEAdUAiwC4ALoAuwC5AIwAwQC/AJAAjwC+AMAAvwC9AJAAjwC8AL4AiwC6ALwAvQC7AIwAhwC2ALgAuQC3AIgAkwDAAMIAwwDBAJQAkwDCAMQAxQDDAJQAhwC0ALYAtwC1AIgAlwDEAMYAxwDFAJgAzgD8ANAA0QD9AM8AgwCyALQAtQCzAIQAgwCwALIAswCxAIQAlwDGAMgAyQDHAJgAfwCuALAAsQCvAIAAfwCsAK4ArwCtAIAA0gAAAdQA1QABAdMA0AAAAdIA0wABAdEAmwDIAMoAywDJAJwAewCqAKwArQCrAHwAewCpAKoAqwCpAHwAmwDKAMwAzQDLAJwAiQC4AIsAjAC5AIoAjwDAAJEAkgDBAJAAkAC9AI4AjQC8AI8AiwC8AI0AjgC9AIwAkQDAAJMAlADBAJIAhwC4AIkAigC5AIgAkwDEAJUAlgDFAJQAlQDEAJcAmADFAJYAhQC0AIcAiAC1AIYAhgC1AIQAgwC0AIUAgQCwAIMAhACxAIIAfwCwAIEAggCxAIAAlwDIAJkAmgDJAJgAfQCsAH8AgACtAH4AmQDIAJsAnADJAJoAewCsAH0AfgCtAHwApwDUANYA1gDVAKcAnwDMAM4AzwDNAKAAegCpAHsAfACpAHoAnwDOANAA0QDPAKAAmwDMAJ0AngDNAJwAowDSANQA1QDTAKQAowDQANIA0wDRAKQAnQDMAJ8AoADNAJ4ApQDUAKcApwDVAKYAowDUAKUApgDVAKQAkgCQAGUAZACPAJEAYACNAI8AkACOAGEAYACLAI0AjgCMAGEAlACSAGUAZACRAJMAXACJAIsAjACKAF0AlgCUAGkAaACTAJUAXACHAIkAigCIAF0AaACVAJcAmACWAGkAWACFAIcAiACGAFkAhgCEAFkAWACDAIUAnwDQAKEAogDRAKAAbACXAJkAmgCYAG0AoQDQAKMApADRAKIAVACBAIMAhACCAFUAVAB/AIEAggCAAFUAUAB9AH8AgAB+AFEATgB6AHsAfAB6AE4AbACZAJsAnACaAG0AUAB7AH0AfgB8AFEAeAClAKcApwCmAHgAYACPAGIAYwCQAGEAYgCPAGQAZQCQAGMAXgCLAGAAYQCMAF8AZACTAGYAZwCUAGUAZgCTAGgAaQCUAGcAXACLAF4AXwCMAF0AaACXAGoAawCYAGkAWgCHAFwAXQCIAFsAWACHAFoAWwCIAFkAagCXAGwAbQCYAGsAcACbAJ0AngCcAHEATgB7AE8ATwB8AE4AeACnAHkAVgCDAFgAWQCEAFcAVACDAFYAVwCEAFUAeACjAKUApgCkAHgAUAB/AFIAUwCAAFEAUgB/AFQAVQCAAFMATwB7AFAAUQB8AE8AcACdAJ8AoACeAHEAbwCcAG0AbACbAG4AbgCbAHAAcQCcAG8AdACfAKEAogCgAHUAdAChAKMApACiAHUAdgCjAHgAeACkAHcAKABOAE8AKABPAFAAUQBPACgAcACfAHIAcwCgAHEAdwCkAHUAdACjAHYAcgCfAHQAdQCgAHMAOQBgAGIAYwBhADoAOQBiAGQAZQBjADoAPQBkAGYAZwBlAD4APQBmAGgAaQBnAD4ANQBeAGAAYQBfADYANQBcAF4AXwBdADYAKgBQAFIAUwBRACoAawBpAEIAQQBoAGoAKgBSAFQAVQBTACoAMQBaAFwAXQBbADIAMQBYAFoAWwBZADIAQQBqAGwAbQBrAEIAKABQACkAKQBRACgALQBWAFgAWQBXAC4ALQBUAFYAVwBVAC4AeAB3AEwATAB2AHgAKQBQACoAKgBRACkAbwBtAEYARQBsAG4ATAB4AE0AcQBvAEYARQBuAHAANwBgADkAOgBhADgAOQBkADsAPABlADoAOwBkAD0APgBlADwANQBgADcAOABhADYAPQBoAD8AQABpAD4AdwB1AEwATAB0AHYAKgBUACsALABVACoAMwBcADUANgBdADQAPwBoAEEAQgBpAEAAMQBcADMANABdADIAMgBZADAALwBYADEALQBYAC8AMABZAC4AKwBUAC0ALgBVACwAQQBsAEMARABtAEIASQBwAHIAcwBxAEoARgBtAEQAQwBsAEUASQByAHQAdQBzAEoATAB1AEsASwB0AEwARQBwAEcASABxAEYARwBwAEkASgBxAEgASwB1AEoASQB0AEsADQAqACsALAAqAA0ADQArAC0ALgAsAA0AMgAwAA8ADwAvADEAFgA3ADkAOgA4ABcAGgA5ADsAPAA6ABsAGgA7AD0APgA8ABsAFgA1ADcAOAA2ABcADwAtAC8AMAAuAA8AHgA9AD8AQAA+AB8AJwBLAEwAHgA/AEEAQgBAAB8AEgAzADUANgA0ABMAEgAxADMANAAyABMADAAqAA0AIgBBAEMARABCACMADQAtAA4ADgAuAA0AJwBJAEsASwBKACcAIgBDAEUARgBEACMADgAtAA8ADwAuAA4AJQBFAEcASABGACUAJQBHAEkASgBIACUADwAxABAAEQAyAA8AFgA5ABgAGQA6ABcAGAA5ABoAGwA6ABkAGgA9ABwAHQA+ABsAHAA9AB4AHwA+AB0AFwA2ABUAFAA1ABYAEgA1ABQAFQA2ABMAHgBBACAAIQBCAB8AEAAxABIAEwAyABEAJgBJACcAJwBKACYAIABBACIAIwBCACEAJQBGACQAJABFACUAJQBJACYAJgBKACUAIgBFACQAJABGACMABQAWABgAGQAXAAUABQAYABoAGwAZAAUABwAaABwAHQAbAAcAAQAPABAAEQAPAAEABwAcAB4AHwAdAAcAAwAUABYAFwAVAAMAAwASABQAFQATAAMACQAeACAAIQAfAAkAAQAQABIAEwARAAEACwAkACUACQAgACIAIwAhAAkACwAiACQAJAAjAAsABAAWAAUABQAXAAQABQAaAAYABgAbAAUABgAaAAcABwAbAAYAAwAWAAQABAAXAAMABwAeAAgACAAfAAcACAAeAAkACQAfAAgAAgASAAMAAwATAAIAAQASAAIAAgATAAEAAAAPAAEACQAiAAoACgAjAAkACgAiAAsACwAjAAoA",eyes:[]}};function fr(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new De;c.morphTargetsRelative=a;let l=0;for(let A=0;A<i.length;++A){let h=i[A],u=0,f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in h.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(h.attributes[g]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in h.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(h.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,A),l+=g}}if(e){let A=0,h=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+A);A+=i[u].attributes.position.count}c.setIndex(h)}for(let A in r){let h=sg(r[A]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+A+" attribute."),null;c.setAttribute(A,h)}for(let A in o){let h=o[A][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[A]=[];for(let u=0;u<h;++u){let f=[];for(let w=0;w<o[A].length;++w)f.push(o[A][w][u]);let g=sg(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+A+" morphAttribute."),null;c.morphAttributes[A].push(g)}}}return c}function sg(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let A=i[l];if(t===void 0&&(t=A.array.constructor),t!==A.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=A.itemSize),e!==A.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=A.normalized),n!==A.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=A.isInterleavedBufferAttribute?On:A.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=A.count*e}let o=new t(r),a=new Ne(o,e,n),c=0;for(let l=0;l<i.length;++l){let A=i[l];if(A.isInterleavedBufferAttribute){let h=c/e;for(let u=0,f=A.count;u<f;u++)for(let g=0;g<e;g++){let w=A.getComponent(u,g);a.setComponent(u+h,g,w)}}else o.set(A.array,c);c+=A.count*e}return s!==void 0&&(a.gpuType=s),a}var HB=new Float64Array(1),iS=new Int32Array(HB.buffer);var Pn=new URLSearchParams(location.search),ve=i=>document.querySelector(i),K=(i,t,e)=>new F(i,t,e),et=Ra.clamp,Tt=Ra.lerp,Be=i=>i*i*(3-2*i),rg=7,Js=()=>(rg=rg*16807%2147483647)/2147483647,Le=matchMedia("(pointer:coarse)").matches,ce=Pn.has("quest")||/OculusBrowser/.test(navigator.userAgent)&&/\bQuest\b(?! *(2|3|Pro))/.test(navigator.userAgent),de=(i,t)=>ce?t:i,be=i=>{if(!ce)return new ha(i);let{roughness:t,metalness:e,...n}=i;return new ua(n)},Ae=new yA({antialias:!0});Ae.setPixelRatio(Math.min(devicePixelRatio,Le?1.6:2));Ae.shadowMap.enabled=!ce;Ae.xr.setFramebufferScaleFactor(de(1,.9));Ae.xr.setFoveation(de(.6,1));Ae.shadowMap.type=ar;Ae.toneMapping=xa;Ae.toneMappingExposure=1.05;Ae.xr.enabled=!0;ce&&(Ae.debug.checkShaderErrors=!1);document.body.prepend(Ae.domElement);var ja=Ae.domElement,ae=new na,Lg=new It("#c39f8c");ae.fog=new ea(Lg,24,120);var ee=new re,Rt=new bn(66,1,.05,400);Rt.rotation.order="YXZ";ee.add(Rt);ae.add(ee);var Ys=.17,Ms=.125,Ke=2.3,ie=2.1,is=2.3,Os=1.75,NA=.3,wn=[],Jt=Object.fromEntries(Object.entries({red:"#a83329",rust:"#c06a45",oat:"#e6d6b8",navy:"#27475a",must:"#dba33a",teal:"#2a8f9e",jade:"#a9c79f",blue:"#4468a8",brown:"#5b3d2c"}).map(([i,t])=>[i,new It(t)])),YA=(i,t,e)=>new an().setFromRotationMatrix(new me().makeBasis(i,t,e)),UB=(i,t,e)=>i===0?Math.abs(t)<.85&&e<2.1||Math.abs(Math.abs(t)-1.55)<.4&&e>.85&&e<1.75:i===2?Math.abs(t+.1)<.62&&e>.95&&e<1.75:Math.abs(t)<.75&&e>.85&&e<1.75,NB=(i,t)=>i===3||i===13?Jt.navy:i>5&&i<11&&((t+60)%6===Math.abs(i-8)||(t+60)%6===(6-Math.abs(i-8))%6)?Jt.red:(i===4||i===12)&&t%2?Jt.must:Jt.oat;{let i=K(0,1,0),t=[[K(1,0,0),K(0,0,1),Ke,ie],[K(0,0,-1),K(1,0,0),ie,Ke],[K(-1,0,0),K(0,0,-1),Ke,ie],[K(0,0,1),K(-1,0,0),ie,Ke]],e=(c,l,A,h)=>wn.push({p:c,q:l,c:A,o:h,a:Math.atan2(c.x,c.z)});t.forEach(([c,l,A,h],u)=>{let f=YA(c,i,l),g=Math.round(A*2/Ys),w=u%2?is+Os:is;for(let p=0;(p+.5)*Ms<w;p++)for(let d=0;d<g;d++){let E=(d+.5)/g*2*A-A,M=(p+.5)*Ms;UB(u,E,M)||M>is&&Math.abs(E)>ie*(1-(M-is)/Os)||e(c.clone().multiplyScalar(E).addScaledVector(l,h).setY(M),f,M>is?p%4===0?Jt.navy:Jt.oat:NB(p,d-(g>>1)),M)}});let n=ie+NA,s=Os*n/ie,r=Math.hypot(n,s),o=Math.round(r/Ms),a=Math.round((Ke+NA)*2/Ys);for(let c of[1,-1]){let l=K(0,-s,c*n).normalize(),A=K(0,n,c*s).normalize(),h=YA(K(c,0,0),l.clone().negate(),A);for(let u=0;u<o;u++)for(let f=0;f<a;f++){let g=(u+.5)*Ms,w=K(0,is+Os+.1,0).addScaledVector(l,g);w.x=((f+.5)/a-.5)*2*(Ke+NA),e(w,h,u%7===5?Jt.oat:u%7===2&&f%2?Jt.rust:Jt.red,w.y+.35)}}wn.sort((c,l)=>Math.round(l.o/Ms)-Math.round(c.o/Ms)||c.a-l.a)}var Te=wn.length,Vn=24,Co=Math.floor(Te/Vn),Xa=Ms*.98,OB=Co*Xa,ne=OB*.68,Hg=.7,pt=-ne-5.4,Ro=.12,Ju=20,og=.055,Ni=i=>{let t=et((.1-i)/(ne+.2),0,1);return .15-1.12*4*t*(1-t)},cf=Array.from({length:Te},()=>({p:K(0,0,0),q:new an})),Vt=[],Ug=[];{let i=-Ys*.4,t=0;for(let e of[.5,1.05,1.5])i+=Math.cos(e)*Ys,t+=Math.sin(e)*Ys,Ug.push([e,i,t])}var Oe=0,IA=K(0,0,0),ag=K(0,0,0),Yu=K(0,0,0);function cg(i){let t=Vt[Vt.length-1],e=t?et(t.h+et(i-t.h,-og,og),-1.25,1.25):0,n=t?t.x-Math.sin(e)*Xa:0,s=t?t.z-Math.cos(e)*Xa:Hg-Xa/2,r=Vt.length;Vt.push({x:n,z:s,h:e});let o=Ni(s),a=.02,c=(Ni(s-a)-Ni(s+a))/(2*a)*Math.cos(e),l=Math.cos(e),A=-Math.sin(e),h=18,u=3;Yu.set(-Math.sin(e),c,-Math.cos(e)).normalize();for(let f=0;f<Vn;f++){let g=r%2?Vn-1-f:f,w=cf[r*Vn+f],p,d=0;if(g>=u&&g<u+h)p=(g-u-h/2+.5)*Ys,IA.set(l,0,A);else{let E=g<u?-1:1,M=g<u?u-g:g-u-h+1,x=Ug[M-1];p=E*(h/2*Ys+x[1]),d=x[2],IA.set(l*Math.cos(x[0]),E*Math.sin(x[0]),A*Math.cos(x[0])).normalize()}w.p.set(n+l*p,o+d,s+A*p),ag.crossVectors(IA,Yu).normalize(),w.q.copy(YA(IA,Yu,ag))}}for(let i of wn)i.p.z+=pt,i.p.y+=Ro;function GB(){let i=[-1,1].map(o=>{let a=new Pe(1,Le?5:6,Le?4:5);return a.scale(.056,.105,.046),a.rotateZ(-o*.5),a.translate(o*.042,0,0),a}),t=[],e=[],n=[],s=0;for(let o of i){t.push(...o.attributes.position.array),e.push(...o.attributes.normal.array);for(let a of o.index.array)n.push(a+s);s+=o.attributes.position.count}let r=new De;return r.setAttribute("position",new Wt(t,3)),r.setAttribute("normal",new Wt(e,3)),r.setIndex(n),r}var Ng=i=>{ce||(i.vertexShader=`varying vec3 vY;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vY = position;`),i.fragmentShader=`varying vec3 vY;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  { float n = 1. - smoothstep(1.2, 3.6, length(vViewPosition)); if (n > 0.) { float s = vY.x < 0. ? -1. : 1.; vec2 p = vec2(vY.x - s * .042, vY.y); float u = p.x * .8776 - s * p.y * .4794, v = s * p.x * .4794 + p.y * .8776, w = sin(v * 200. + s * (u * 95. + vY.z * 40.)); diffuseColor.rgb *= 1. - n * (.05 + .17 * smoothstep(.1, -.95, w)); } }`))},as=be({roughness:1});as.onBeforeCompile=i=>{Ng(i),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`float rim=pow(1.-abs(dot(normalize(normal),normalize(vViewPosition))),2.);outgoingLight+=diffuseColor.rgb*rim*.38;
#include <opaque_fragment>`)};var $a=be({roughness:1});$a.onBeforeCompile=i=>{Ng(i),ce&&(i.vertexShader=i.vertexShader.replace("#include <beginnormal_vertex>",`mat4 mi = modelViewMatrix * instanceMatrix; float behind = step(0., dot(mi[2].xyz, mi[3].xyz));
#include <beginnormal_vertex>
objectNormal.xy *= 1. - 2. * behind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.z *= 1. - 2. * behind;`)),i.vertexShader=`varying float vIn;
`+i.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
  { vec4 w = modelMatrix * instanceMatrix * vec4(transformed, 1.); float z = abs(w.z - (${pt.toFixed(3)}));
    float roof = ${(Ro+is+Os+.1).toFixed(3)} - ${(Os/ie).toFixed(4)} * z - w.y; vIn = smoothstep(${de("-.015, .025","-.07, -.06")}, min(min(${Ke.toFixed(3)} - abs(w.x), ${ie.toFixed(3)} - z), roof * .75)) * step(.1, w.y);
    vec2 c = vec2(HWX, HDX) - abs(cameraPosition.xz - vec2(0., HZX)); vIn = max(vIn, smoothstep(-.1, .5, min(c.x, c.y)) * step(max(abs(w.x) - HWX, z - HDX), .4) * step(.1, w.y)); }`.replace(/HWX/g,Ke.toFixed(3)).replace(/HDX/g,ie.toFixed(3)).replace(/HZX/g,`(${pt.toFixed(3)})`)),i.fragmentShader=`varying float vIn;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  { ${de("","float inn = gl_FrontFacing ? 0. : vIn;")} float red = smoothstep(1.5, 3., diffuseColor.r / max(diffuseColor.g, .001)) * ${de("vIn","inn")}; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.115, .05, .05) + diffuseColor.rgb * vec3(.1, .2, .2), red); ${ce?"diffuseColor.rgb *= 1. - .25 * inn;":""} }`).replace("#include <opaque_fragment>",`float rim=pow(1.-abs(dot(normalize(normal),normalize(vViewPosition))),2.);outgoingLight+=diffuseColor.rgb*rim*.38;
#include <opaque_fragment>`)};var Ge=new xn(GB(),$a,Te);Ge.castShadow=Ge.receiveShadow=!0;Ge.frustumCulled=!1;ae.add(Ge);wn.forEach((i,t)=>Ge.setColorAt(t,i.c.clone().multiplyScalar(.9+Js()*.2)));var Cs=(i,t)=>{let e=[],n=[],s=0,r=[];for(let a of[-1,1]){let c=new Pe(1,i,t);c.scale(.056,.105,.046),c.rotateZ(-a*.5),c.translate(a*.042,0,0),e.push(...c.attributes.position.array),r.push(...c.attributes.normal.array);for(let l of c.index.array)n.push(l+s);s+=c.attributes.position.count}let o=new De;return o.setAttribute("position",new Wt(e,3)),o.setAttribute("normal",new Wt(r,3)),o.setIndex(n),o},Og=(i=5)=>{let t=[],e=[],n=[],s=K(0,0,0),r=K(0,0,1);[-1,1].forEach((a,c)=>{for(let l=0;l<=i;l++){let A=l/i*6.2832,h=l<i?Math.sin(A):0,u=l<i?Math.cos(A):0,f=l<i?0:1;s.set(h*.062,u*.106,f*.042).applyAxisAngle(r,-a*.5),t.push(s.x+a*.042,s.y,s.z),s.set(h*.85,u*.5,f?1:.5).applyAxisAngle(r,-a*.5).normalize(),e.push(s.x,s.y,s.z),l<i&&n.push(c*(i+1)+(l+1)%i,c*(i+1)+l,c*(i+1)+i)}});let o=new De;return o.setAttribute("position",new Wt(t,3)),o.setAttribute("normal",new Wt(e,3)),o.setIndex(n),o};ce&&($a.side=as.side=nn,Ge.geometry=Og());var Mi=0,Er=null,Do=null,yn=[];function ih(){var t;if(Mi)return;if(Mi=1,Af&&(Af.visible=!1),ce){for(let e of yn)e.geometry=Og(e.userData.toy?3:4);return}Er=new xn(Ge.geometry,$a,Te),Do=new xn(Cs(4,2),$a,Te);for(let e of[Er,Do])e.setColorAt(0,new It),e.castShadow=e.receiveShadow=!0,e.frustumCulled=!1,e.instanceMatrix.setUsage(wA),ae.add(e);Ge.visible=!1;let i=Cs(4,3);for(let e of yn)e.geometry=i,e.castShadow=!1;bf.forEach((e,n)=>{e.geometry=OA(!!n,6),e.castShadow=!1}),jn.shadow.mapSize.setScalar(768),(t=jn.shadow.map)==null||t.dispose(),jn.shadow.map=null,sh=null}var sh=!1,bA=new F;function kB(){let i=Ge.instanceMatrix.array,t=Ge.instanceColor.array,e=(o,a,c)=>{o.instanceMatrix.array.set(i.subarray(c*16,c*16+16),a*16),o.instanceColor.array.set(t.subarray(c*3,c*3+3),a*3)},n=0,s=0,r=Za?5:12;Rt.getWorldPosition(bA);for(let o=0;o<Te;o++){let a=o*16;if(Math.abs(i[a])+Math.abs(i[a+1])+Math.abs(i[a+2])<.01)continue;(i[a+12]-bA.x)**2+(i[a+13]-bA.y)**2+(i[a+14]-bA.z)**2<r?e(Er,n++,o):e(Do,s++,o)}Er.count=n,Do.count=s;for(let o of[Er,Do])for(let[a,c]of[[o.instanceMatrix,16],[o.instanceColor,3]])a.clearUpdateRanges(),o.count&&a.addUpdateRange(0,o.count*c),a.needsUpdate=!0;sh=!0}var Ee=300,We=new me,Se=K(),we=K(),Xu=K(1,1,1),Gi=K(),Cn=new an,Ks=K(0,1,0),tc=K(),ec=K();function Gg(i,t,e,n,s,r,o){let a=1-s;r.set(0,0,0).addScaledVector(i,a*a*a).addScaledVector(t,3*a*a*s).addScaledVector(e,3*a*s*s).addScaledVector(n,s*s*s),o.set(0,0,0).addScaledVector(i,-a*a).addScaledVector(t,a*a-2*a*s).addScaledVector(e,2*a*s-s*s).addScaledVector(n,s*s).normalize()}var cS=K(0,0,0);function lg(i,t,e){Gg(i.p,tc,ec,t.p,e,Se,we),e<.5?Se.lerp(i.p,.75):Se.lerp(t.p,.85);let n=Be(et(Math.min(e,1-e)/.035,0,1));Cn.setFromUnitVectors(Ks,we),Cn.slerpQuaternions(e<.5?i.q:t.q,Cn,n),We.compose(Se,Cn,Gi.setScalar(Math.max(1e-4,1-n)))}var kg=(()=>{let i=wn.map(n=>n.o),t=new Float32Array(Te),e=90;for(let n=0;n<Te;n++){let s=0,r=0;for(let o=-e;o<=e;o+=6)s+=i[et(n+o,0,Te-1)],r++;t[n]=s/r}return t})();function lf(i,t){i=et(i,0,Te-1);let e=kg[i|0],n=Be(et((e-is)/.5,0,1)),s=Math.sin(i*.0042);return t.set(Tt(-1.6+.42*s,1.15*s,n),e+Ro+.04,pt+ie*(1-Math.max(0,e-.3-is)/Os)+.14+NA*n)}function Ag(i,t){let e=Vt.length-1;if(e<0)return t.copy(nm);i=et(i,0,e);let n=Vt[i|0],s=Vt[Math.min(e,(i|0)+1)],r=i%1,o=Tt(n.z,s.z,r);return t.set(Tt(n.x,s.x,r)+.3*Math.sin(i*.45),Ni(o)+.1,o)}var it={F1:0,F2:0,held:!1,rate:0,limit:Te},xs=de(Le?300:420,110),mi=de(Le?6:8,5),XA=new De;{let i=[];for(let t=0;t<xs;t++)for(let e=0;e<mi;e++){let n=t*mi+e,s=t*mi+(e+1)%mi;i.push(n,n+mi,s,s,n+mi,s+mi)}for(let t of["position","normal","color"])XA.setAttribute(t,new Wt(new Float32Array((xs+1)*mi*3),3).setUsage(wA));XA.setIndex(i)}var zg=be({roughness:1,vertexColors:!0});zg.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*.32;
#include <opaque_fragment>`)};var Ws=new Gt(XA,zg);Ws.frustumCulled=!1;Ws.visible=!1;ae.add(Ws);var Eo=Array.from({length:xs+1},()=>K(0,0,0)),lS=Array.from({length:xs+1},()=>K(0,0,0)),AS=new It("#fff"),TA=new It,Li=K(0,0,0),Ha=K(0,0,0),Ua=K(),Na=K();function Vg(i,t,e,n,s){let r=Math.max(0,i-Ee),o=Math.min(n-1,i);if(Ws.visible=o>r+2,!Ws.visible)return;for(let c=0;c<=xs;c++){let l=et((i-Tt(r,o,c/xs))/Ee,0,1),A=Math.sin(Math.PI*l);Gg(t,tc,ec,e,l,Eo[c],we),Eo[c].y+=(Math.sin(l*5-s*1.1)*.05-.22*A)*A,Eo[c].x+=Math.sin(l*4+s*.8)*.06*A}let a=XA.attributes;Li.set(0,1,0);for(let c=0;c<=xs;c++){we.subVectors(Eo[Math.min(xs,c+1)],Eo[Math.max(0,c-1)]).normalize(),Li.addScaledVector(we,-Li.dot(we)),Li.lengthSq()<1e-4&&Li.set(we.y,-we.x,.01),Li.normalize(),Ha.crossVectors(we,Li),Ge.getColorAt(Math.round(Tt(r,o,c/xs)),TA);for(let l=0;l<mi;l++){let A=l/mi*6.283+c*.42,h=Math.abs(Math.cos(l/mi*6.283)),u=.03+.024*h,f=.5+.5*h,g=c*mi+l,w=Math.cos(A),p=Math.sin(A);Se.copy(Eo[c]).addScaledVector(Li,w*u).addScaledVector(Ha,p*u),a.position.setXYZ(g,Se.x,Se.y,Se.z),a.normal.setXYZ(g,Li.x*w+Ha.x*p,Li.y*w+Ha.y*p,Li.z*w+Ha.z*p),a.color.setXYZ(g,TA.r*f,TA.g*f,TA.b*f)}}a.position.needsUpdate=a.normal.needsUpdate=a.color.needsUpdate=!0}var Gs={g:null,on:!1,t:0,from:0,to:0},Jg=[1,1,1,0,1,1,0,1,0,0,1,0,0,1],zB=i=>Gs.on&&i>=Gs.from&&i<Gs.to&&Jg[(i-Gs.from)/Vn|0],nc={on:!1,from:0,to:0,c:null},VB=[0,0,0,0,1,2,1,0,0,0,0,2],Yg=i=>nc.c[VB[((i-nc.from)/Vn|0)%12]],_f=i=>zB(i)?Jt.teal:nc.on&&i>=nc.from&&wn[i].c===Jt.oat?Yg(i):wn[i].c;function JB(i,t){let e=Gs,n=(r,o)=>{let a=Ge.instanceColor.array;for(let c=r;c<o;c++){let l=_f(c),A=.9+je(c,3)*.2;a[c*3]=l.r*A,a[c*3+1]=l.g*A,a[c*3+2]=l.b*A}Ge.instanceColor.needsUpdate=!0};if(e.on&&!it.held&&(e.on=!1,n(e.from,e.to),e.to=e.from),!e.on||t>0)return;e.from<0&&(e.from=e.to=et(i-Ee*.6,0,Te)|0);let s=et(i-Ee*.6,e.from,Math.min(Te,e.from+Jg.length*Vn))|0;if(s!==e.to){let r=e.to;e.to=s,n(Math.min(r,s),Math.max(r,s))}}function YB(i,t){let e=nc,n=jt.on&&At.state===1&&jt.wool;if(!!n!==e.on){if(e.on){let o=Ge.instanceColor.array;for(let a=e.from;a<e.to;a++)if(wn[a].c===Jt.oat){let c=.9+je(a,3)*.2,l=Jt.oat;o[a*3]=l.r*c,o[a*3+1]=l.g*c,o[a*3+2]=l.b*c}Ge.instanceColor.needsUpdate=!0}e.on=!!n,n&&(e.c=n,e.from=e.to=et(i-Ee*.6,0,Te)|0)}if(!e.on||t>0)return;let s=et(i-Ee*.6,e.from,Te)|0;if(s===e.to)return;let r=Ge.instanceColor.array;for(let o=Math.min(s,e.to);o<Math.max(s,e.to);o++)if(wn[o].c===Jt.oat){let a=.9+je(o,3)*.2,c=s>e.to?Yg(o):Jt.oat;r[o*3]=c.r*a,r[o*3+1]=c.g*a,r[o*3+2]=c.b*a}e.to=s,Ge.instanceColor.needsUpdate=!0}var yo=null,Oa=0;function XB(i){yo=new Array(i);let t=Object.entries(Jt),e=new It,n=_f,s=0;for(;s<i;){let r=s,o=Math.round(wn[i-1-s].o/Ms),a=new Map;for(;r<i&&Math.round(wn[i-1-r].o/Ms)===o;)a.set(n(r),(a.get(n(r))||0)+1),r++;let c=[...a].sort((A,h)=>h[1]-A[1]),l=c[1]&&c[1][1]>(r-s)*.3?c[1][0]:c[0][0];for(let A=s;A<r;A++){let h=wn[i-1-A];yo[A]=Math.round((Math.abs(h.p.x)+Math.abs(h.p.z-pt))/Ys)&1?l:c[0][0]}s=r}}function KB(i,t){let e=i>0?et(i-Ee*.5,0,t)|0:0;if(e===Oa)return;(!yo||yo.length!==t)&&XB(t);let n=Math.min(e,Oa),s=Math.min(Math.max(e,Oa),t),r=Ge.instanceColor.array;for(let o=n;o<s;o++){let a=e>Oa?yo[o]:_f(o),c=.9+je(o,3)*.2;r[o*3]=a.r*c,r[o*3+1]=a.g*c,r[o*3+2]=a.b*c}Ge.instanceColor.needsUpdate=!0,Oa=e,e||(yo=null)}var Ga=-1,RA=-1,hg=-1,Io=!0;function WB(i){let{F1:t,F2:e,limit:n}=it;if(!(t>0&&t<n+Ee||e>0&&e<n+Ee)&&!Io&&t===Ga&&e===RA){Ws.visible=!1;return}let r=et(t-Ee,0,n-1)|0;e<=0?(lf(Math.min(t,n-1),Ua),Ag(r/Vn,Na),tc.copy(Ua).add(we.set(0,.9,1.9)),ec.copy(Na).add(we.set(0,1.15,-1.9))):(Ag(Math.min(e,n-1)/Vn,Ua),lf(n-1-Math.max(0,e-Ee),Na),tc.copy(Ua).add(we.set(0,1.5,-.6)),ec.copy(Na).add(we.set(0,1.1,1.8)));let o=Math.max(0,Vt.length*Vn-1),a=h=>cf[Math.min(h,o)],c=hg!==n||Ga<0,l=(h,u)=>[Math.max(0,Math.floor(Math.min(h,u)-Ee-2)),Math.min(Te,Math.ceil(Math.max(h,u)+2))],A=c?[[0,Te]]:e>0||RA>0?[l(t,Ga),l(e,RA)]:[l(t,Ga)];for(let[h,u]of A)for(let f=h;f<u;f++){let g=f<n?et((t-f)/Ee,0,1):0,w=f<n?et((e-f)/Ee,0,1):0,p=wn[f],d=cf[f];if(w>=1){let E=wn[n-1-f];We.compose(E.p,E.q,Xu)}else w>0?lg(d,wn[n-1-f],w):g>=1?We.compose(d.p,d.q,Xu):g>0?lg(p,a(f),g):We.compose(p.p,p.q,Xu);We.toArray(Ge.instanceMatrix.array,f*16)}if(YB(t,e),JB(t,e),KB(e,n),Vg(e>0?e:t,Ua,Na,n,i),!Mi||ce){let h=Ge.instanceMatrix;if(c)h.clearUpdateRanges(),h.addUpdateRange(0,Te*16);else for(let[u,f]of A)f>u&&h.addUpdateRange(u*16,(f-u)*16);h.needsUpdate=!0}sh=!1,hg=n,Ga=t,RA=e,Io=!1}var Ku=new It("#b7a3a4"),Df={value:1},bo=(i,t,e)=>(i.onBeforeCompile=n=>{n.uniforms.day=Df;let s=t!=="fir";n.vertexShader=`varying vec3 kP;varying vec3 kN;varying vec2 kU;
`+n.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
    { vec4 w = vec4(transformed, 1.);
#ifdef USE_INSTANCING
 w = instanceMatrix * w;
#endif
 kP = (modelMatrix * w).xyz; kN = mat3(modelMatrix) * normal; kU = uv; }`),n.fragmentShader=`uniform float day;varying vec3 kP;varying vec3 kN;varying vec2 kU;
    float stitch(vec2 p) { float x = abs(fract(p.x) - .5), v = fract(p.y - x * 1.25); return pow(sin(3.1416 * v), .55) * smoothstep(.0, .1, x) * smoothstep(.5, .4, x); }
  `+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
${ce?"":`{ vec3 a = abs(kN); vec2 p = ${s?"a.y > .55 * length(kN) ? kP.xz * vec2(1.75, 2.4) : vec2(a.x > a.z ? kP.z : kP.x, kP.y * .72) * 2.5":"kU * vec2(20., 9.)"};
    float f = 1. - smoothstep(.22, .6, max(fwidth(p.x), fwidth(p.y))); if (f > 0.) diffuseColor.rgb *= mix(1., .7 + .42 * stitch(p), f * ${e.toFixed(2)} * (a.y > .55 * length(kN) ? ${s?".62":"1."} : 1.)); }`}`).replace("#include <opaque_fragment>",`outgoingLight = mix(outgoingLight, vec3(${Ku.r.toFixed(3)}, ${Ku.g.toFixed(3)}, ${Ku.b.toFixed(3)}) * day * .72, .94 * smoothstep(-1.2, -11., kP.y));
#include <opaque_fragment>`)},i),je=(i,t)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5;return e-Math.floor(e)},Mr=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=Be(i-e),r=Be(t-n);return Tt(Tt(je(e,n),je(e+1,n),s),Tt(je(e,n+1),je(e+1,n+1),s),r)},ug=new Map,Ka=i=>{let t=ug.get(i);return t||ug.set(i,t=qB(i)),t},qB=i=>{let t=et((Math.abs(i)-5.5)/7,0,1),e=Mr(i*1.3,4)*.5-.25;return[-t*(Mr(i*.25,1)*5-1.5)+e,-ne+t*(Mr(i*.25,9)*5-1.5)+e*(Math.abs(i)>2?1:0),t]};function Ui(i,t){let[e,n,s]=Ka(i),r=et((Math.hypot(i*1.1,t-pt)-5)/8,0,1)*s,o=et((Math.hypot(i*1.1,t-pt)-4.4)/3.5,0,1)*et((Math.abs(i)-2.4)/3,0,1)*Be(et((Math.max(t-e,n-t)-1)/4,0,1)),a=o&&Mr(i*.3+t*.16,t*.42-i*.1),c=r*(Mr(i*.13,t*.13)*2.6-.7)+Math.max(0,Math.abs(i)-24)*.12+o*(a*a*(3-2*a)-.34)*.95,l=Math.min(e-t,t-n);if(l<=0)return c;let A=Math.min(1,l/1.7);return c-(Math.sqrt(A)*17+Math.min(l,7)*1.6)*(.8+Mr(i*.5,t*.7)*.35)}var tn=K(3.1,0,-ne*.47);tn.y=Ni(tn.z)-.1;var vn=K(-2.3,0,-1.7);vn.y=Ni(vn.z)-.1;function rh(i,t,e,n){let s=new di(n,n*1.9,24,9,9),r=s.attributes.position;for(let A=0;A<r.count;A++){let h=r.getY(A),u=h>11.9?1:.8+je(Math.round(r.getX(A)*9),Math.round(h*3+r.getZ(A)*9))*.45;r.setX(A,r.getX(A)*u),r.setZ(A,r.getZ(A)*u)}s.computeVertexNormals();let o=new Gt(s,bo(be({color:"#66707f",roughness:1,flatShading:!0}),"rock",1));if(o.position.set(i,e-12.12,t),o.receiveShadow=o.castShadow=!0,ae.add(o),ce||Le){let A=new Gt(new Pe(n*1.02,12,6,0,6.3,0,1.571),be({color:"#e9eef0",roughness:1}));A.scale.y=.16,A.position.set(i,e-.15,t),A.receiveShadow=!0,ae.add(A);return}let a=new Ri([[.6,-.34],[.98,-.4],[1.1,-.33],[1.15,-.2],[1.12,-.08],[1.02,0],[.84,.04],[.5,.055],[0,.06]].map(([A,h])=>new xt(A*n,h)),40),c=a.attributes.position;for(let A=0;A<c.count;A++){let h=c.getX(A),u=c.getZ(A),f=Math.atan2(u,h),g=et(Math.hypot(h,u)/n-.7,0,.4),w=Math.sin(f*3+i)*.5+Math.sin(f*5+t)*.3+Math.sin(f*8+i*2)*.2;c.setX(A,h*(1+w*g*.16)),c.setZ(A,u*(1+w*g*.16)),c.getY(A)<-.1&&c.setY(A,c.getY(A)*(1.05+w*.45))}a.computeVertexNormals();let l=new Gt(a,bo(be({color:"#f4f7fb",roughness:1}),"land",1));l.position.set(i,e-.05,t),l.castShadow=!0,l.receiveShadow=!0,ae.add(l)}rh(tn.x,tn.z,tn.y,.95);rh(vn.x,vn.z,vn.y,.8);rh(8.5,-ne*.7,-1.6,1.4);Pn.get("cam")!=="side"&&rh(-9.5,-ne*.35,-1.2,1.5);{let i=[],t=[];for(let M=0;M<=de(110,76);M++){let x=M/de(55,38)-1;i.push(Math.sign(x)*(Math.abs(x)*18+x**4*72))}for(let M=40;M>2.4;M-=de(1.7,4))t.push(M);for(let M of[1.6,.9,.35,.02,-.12,-.5,-1,-1.7])t.push(M);for(let M=1;M<9;M++)t.push(-1.7-M/9*(ne-3.4));for(let M of[-1.7,-1,-.5,-.12,.02,.35,.9,1.6])t.push(-ne-M);for(let M=-ne-2.4;M>-115;M-=de(1.8,4.5))t.push(M);let e=[],n=[],s=[],r=new It("#f4f7fb"),o=new It("#5d6877"),a=new It("#79808c"),c=new It,l=(M,x)=>{let[S,B]=Ka(M),m=x>-ne/2?S*et(1-Math.abs(x)/(ne/2),0,1):(B+ne)*et(1-Math.abs(x+ne)/(ne/2),0,1);return K(M,Ui(M,x+m),x+m)},A=K(0,0,0),h=K(0,0,0),u=K(0,0,0),f=[],g=(M,x)=>{var S;return f[S=M*1e3+x]??(f[S]=l(i[M],t[x]))},w=M=>{let S=Ui(M.x+.4,M.z)-Ui(M.x-.4,M.z),B=Ui(M.x,M.z+.4)-Ui(M.x,M.z-.4);return Math.abs(S)+Math.abs(B)>1.4?K(0,1,0):K(-S,2*.4,-B).normalize()},p=(M,x,S,B)=>{A.crossVectors(h.subVectors(x,M),u.subVectors(S,M)).normalize();let m=(M.y+x.y+S.y)/3;c.copy(B?r:o).lerp(a,B?0:je(Math.round(m*.8),3)*.8);for(let v of[M,x,S]){e.push(v.x,v.y,v.z),n.push(c.r,c.g,c.b);let I=B?v.soft??(v.soft=w(v)):A;s.push(I.x,I.y,I.z)}};for(let M=0;M<i.length-1;M++)for(let x=0;x<t.length-1;x++){let S=g(M,x),B=g(M+1,x),m=g(M,x+1),v=g(M+1,x+1),I=Math.min(S.y,B.y,m.y,v.y),_=Math.max(S.y,B.y,m.y,v.y),b=(t[x]+t[x+1])/2,R=(b>.02||b<-ne-.02)&&_-I<de(4,2.2)||I>-1.6&&_-I<.75;p(S,B,m,R),p(B,v,m,R)}let d=new De;d.setAttribute("position",new Wt(e,3)),d.setAttribute("color",new Wt(n,3)),d.setAttribute("normal",new Wt(s,3)),d.boundingSphere=new ui(K(0,0,-40),160);let E=new Gt(d,bo(be({vertexColors:!0,roughness:1}),"land",1));E.receiveShadow=!0,ae.add(E)}for(let i=0;i<de(5,1);i++){let t=new Gt(new Zi(190,ne+6),new fi({color:"#b9a5a5",transparent:!0,opacity:de(.16,.5),depthWrite:!1,fog:!1}));t.rotation.x=-Math.PI/2,t.position.set(0,-11-i*2.2,-ne/2),ae.add(t)}if(!ce)for(let i of[0,1]){let t=[],e=[],n=[[1.5,-.06],[.7,.06],[.3,.12],[0,.1],[-.2,-.02],[-.26,-.2],[-.12,-.36],[.25,-.5]],s=150,r=c=>{let l=c/s*2-1;return Math.sign(l)*(Math.abs(l)*14+l*l*14)};for(let c=0;c<=s;c++){let l=r(c),A=Ka(l)[i],h=i?-1:1,u=-(Ka(l+.3)[i]-Ka(l-.3)[i])/.6*h,f=h,g=Math.hypot(u,f),w=1-Be(et((Math.abs(l)-1.7)/.8,0,1)),p=.75+Mr(l*.9,20+i)*.7;u/=g,f/=g;let d=Ui(l+u*1.2,A+f*1.2);for(let[E,M]of n)t.push(l+u*E*p,d+M*p+.02-w*.1,A+f*E*p)}for(let c=0;c<s;c++)for(let l=0;l<n.length-1;l++){let A=c*n.length+l,h=A+n.length;i?e.push(A,A+1,h,h,A+1,h+1):e.push(A,h,A+1,h,h+1,A+1)}let o=new De;o.setAttribute("position",new Wt(t,3)),o.setAttribute("uv",new Wt(new Float32Array(t.length/3*2),2)),o.setIndex(e),o.computeVertexNormals(),o.boundingSphere=new ui(K(0,0,-ne/2),45);let a=new Gt(o,bo(be({color:"#f4f7fb",roughness:1,side:nn}),"land",1));a.receiveShadow=!0,ae.add(a)}var If=[{t:[[.08,.27,.36],[.28,.215,.36],[.48,.16,.36],[.68,.105,.36]],snow:1,c:["#3f6a5c","#2f5148"],f:.3},{t:[[.05,.15,.34],[.27,.135,.33],[.49,.11,.32],[.7,.08,.3]],snow:.62,c:["#4f8580","#2c5560"],f:.62},{t:[[.05,.41,.4],[.27,.33,.38],[.5,.23,.4]],snow:1.22,c:["#74884f","#4f6641"],f:.36},{t:[[.1,.24,.3],[.33,.22,.3],[.55,.16,.28],[.75,.1,.27]],snow:.5,c:["#2f4d52","#24403f"],f:.55,lean:.2},{t:[[.27,.29,.62]],egg:1,snow:0,c:["#c98a3c","#a4553a"],f:.74}],Xg=(i,t)=>i.lean*i.h*Math.max(0,t)**1.6,OA,bf,Tf,Mo=null,Af=null,hf=new It;{let i=[],t=0;for(;i.length<de(120,52);){let a=(Js()-.5)*120,c=34-Js()*130;if(Math.abs(a)<8||ce&&c>9||c<8&&c>-ne-7)continue;let l=2.6+Js()*4.5,A=Math.hypot(a,(c+12)*.8)<25,h=je(a,c),u=A?[2,1,4,0,3][t++%5]:h<.3?0:h<.52?1:h<.74?2:h<.9?3:4,f=If[ce&&u===4?2:u],g=Object.assign([a,c,l*[1,1.3,.78,1.05,.8][u]],{K:f,close:A,lean:(f.lean||.03)*(je(c,a)<.5?-1:1)*(.7+.6*je(a,7)),turn:je(c,3)*6.28});g.h=g[2],u===1&&c<pt-9&&Math.abs((a+6.2)/(pt+8.2-c)-.77)<.16&&(g[0]+=14),i.push(g)}Tf=i,OA=(a,c=de(11,6))=>{let l=ce?a?[[0,1.03],[.6,.47]]:[[0,1],[1,0]]:a?[[0,1.02],[.3,.62],[.62,.3],[.5,.34],[0,.5]]:[[0,1],[.36,.55],[.74,.17],[1,0],[.8,.02],[0,.16]],A=new Ri(l.map(u=>new xt(...u)).reverse(),c),h=A.attributes.position;for(let u=0;u<h.count;u++){let f=Math.atan2(h.getX(u),h.getZ(u)),g=1+.13*Math.sin(f*5.5);h.setX(u,h.getX(u)*g),h.setZ(u,h.getZ(u)*g)}return A.computeVertexNormals(),A};let e=i.filter(a=>!a.K.egg),n=e.reduce((a,c)=>a+c.K.t.length,0),s=bf=[OA(!1),OA(!0)].map((a,c)=>new xn(a,bo(be({color:c?"#eef3f8":"#ffffff",roughness:1,side:nn}),"fir",1),n)),r=0;for(let a of e)a.K.t.forEach(([c,l,A],h)=>{let u=a.h,f=Xg(a,c),g=Math.atan(a.lean*1.6*Math.max(.05,c)**.6),w=K(a[0]+Math.cos(a.turn)*f,Ui(a[0],a[1])+u*c,a[1]+Math.sin(a.turn)*f),p=new an().setFromAxisAngle(K(Math.sin(a.turn),0,-Math.cos(a.turn)),g).multiply(Cn.setFromAxisAngle(Ks,h*2+a[0]));s[0].setMatrixAt(r,We.compose(w,p,K(u*l,u*A,u*l))),s[0].setColorAt(r,hf.set(a.K.c[h%2]).multiplyScalar(.86+je(a[0],h)*.2));let d=a.K.snow*(.85+.3*je(h,a[1]));s[1].setMatrixAt(r++,We.compose(w.add(K(0,u*A*(1-d)*1.02,0)),p,K(u*l*d,u*A*d,u*l*d)))});for(let a of s)a.castShadow=a===s[0],a.frustumCulled=!1,ae.add(a);let o=i.filter(a=>a.K.egg);if(o.length){let a=[];for(let l=0;l<=8;l++){let A=l/8*Math.PI;a.push(new xt(Math.sin(A)*(1+.06*Math.cos(A)),.5-.5*Math.cos(A)))}Mo=[0,1].map(l=>new xn(new Ri(l?a.slice(5):a,11),bo(be({color:l?"#eef3f8":"#ffffff",roughness:1}),"fir",1),o.length)),o.forEach((l,A)=>{let[h,u,f]=l.K.t[0],g=l.h,w=K(l[0],Ui(l[0],l[1])+g*h,l[1]);Mo[0].setMatrixAt(A,We.compose(w,Cn.setFromAxisAngle(Ks,l.turn),K(g*u,g*f,g*u))),Mo[0].setColorAt(A,hf.set(l.K.c[A%2]).multiplyScalar(.9)),Mo[1].setMatrixAt(A,We.compose(w,Cn,K(g*u*1.05,g*f*1.03,g*u*1.05)))});for(let l of Mo)l.castShadow=l===Mo[0],l.frustumCulled=!1,ae.add(l);let c=new xn(new di(.03,.045,.42,7),be({color:"#6b4a33",roughness:1}),o.length);o.forEach((l,A)=>c.setMatrixAt(A,We.compose(K(l[0],Ui(l[0],l[1])+l.h*.15,l[1]),Cn.identity(),Gi.setScalar(l.h)))),c.frustumCulled=!1,ae.add(c)}}{let i=new Gt(new Pe(300,24,16),new Xn({side:Bn,depthWrite:!1,fog:!1,uniforms:{day:Df},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 d;uniform float day;void main(){float y=normalize(d).y;vec3 c=mix(vec3(.93,.60,.38),vec3(.62,.55,.56),smoothstep(-.02,.16,y));c=mix(c,vec3(.17,.31,.46),smoothstep(.1,.5,y));c=mix(c,vec3(.05,.12,.24),smoothstep(.4,1.,y));vec3 n=normalize(d);c+=vec3(.9,.42,.12)*pow(max(0.,dot(n,normalize(vec3(-.85,.1,-.5)))),7.)*.55;gl_FragColor=vec4(c*day,1.);}"}));ae.add(i)}var Kg=new da("#8fb2dc","#6a6478",1.45);ae.add(Kg);var jn=new Ea("#ffb27a",2.9);jn.position.set(-19,10.5,-ne/2+12);jn.target.position.set(0,-1,-ne/2-3);jn.castShadow=!0;jn.shadow.mapSize.setScalar(Le?1024:2048);Object.assign(jn.shadow.camera,{left:-21,right:21,top:14,bottom:-14,near:1,far:60});jn.shadow.bias=-6e-4;jn.shadow.normalBias=.03;ae.add(jn,jn.target);var Oi=(i,t={})=>be({color:i,roughness:.85,...t}),rs=(i,t,e,n,s,r)=>{let o=new Gt(i,t);return o.position.set(e,n,s),o.castShadow=o.receiveShadow=!0,r.add(o),o},Wu={},ZB=(i,t,e,n,s)=>{let r=Wu[n]??(Wu[n]=(()=>{let c=new DA(1,1,1,n,.2),l=c.attributes.position.array;return{n:c.attributes.normal.array,s:Int8Array.from(l,Math.sign),uv:new Float32Array(l.length/3*2)}})()),o=new Float32Array(r.n.length),a=[i/2-s,t/2-s,e/2-s];for(let c=0;c<o.length;c++)o[c]=a[c%3]*r.s[c]+r.n[c]*s;return new De().setAttribute("position",new Ne(o,3)).setAttribute("normal",new Ne(r.n,3)).setAttribute("uv",new Ne(r.uv,2))},cn=(i,t,e,n,s,r,o,a=ae,c={})=>rs(ce&&Math.min(i,t,e)<.07?new qi(i,t,e):ZB(i,t,e,de(Le?2:3,1),Math.min(i,t,e)*.28),Oi(n,c),s,r,o,a),Po=(i,t,e,n,s,r,o=ae,a={})=>rs(new di(i,i,t,de(18,8)),Oi(e,a),n,s,r,o),ss=(i,t,e,n,s,r,o={})=>rs(new Ri(i.map(a=>new xt(...a)),de(28,9)),Oi(t,{side:nn,...o}),e,n,s,r),ic=(i,t,e,n,s={})=>rs(new gs(new Ti(i.map(r=>K(...r))),de(24,8),t,de(8,4)),Oi(e,s),0,0,0,n);function Rf(i,t,e,n,s){let r=new xn(Ge.geometry,as,i*t),o=0;for(let a=0;a<t;a++)for(let c=0;c<i;c++)e(c,a,We),r.setMatrixAt(o,We),r.setColorAt(o++,n(c,a));r.castShadow=r.receiveShadow=!0,yn.push(r),s.add(r)}var sc,qe=new re;qe.position.set(0,0,pt);ae.add(qe);{let i=K(0,0,0);for(let t=0;t<46;t++){let e=t/46*4,n=e|0,s=(e-n-.5)*2,r=n%2?ie:Ke,o=n===0?s*Ke:n===1?Ke:n===2?-s*Ke:-Ke,a=n===0?ie:n===1?-s*ie:n===2?-ie:s*ie,c=rs(new Aa(.24,de(1,0)),Oi("#7a7674",{flatShading:!0}),o*1.03,-.05,a*1.03,qe);c.scale.set(1+je(t,1)*.4,.7,.8+je(t,2)*.3),c.rotation.y=t}}for(let i=0;i<13;i++)cn(.345,.06,ie*2-.1,["#8f633d","#9a6d44","#83593a"][i%3],(i-6)*.35,.1,0,qe);var ri=new re,Pf="#2b3033",ys={roughness:.5,metalness:.35};ri.position.set(1.35,.13,-1.4);qe.add(ri);cn(.82,.62,.62,Pf,0,.56,0,ri,ys);cn(.92,.07,.72,"#363c40",0,.89,0,ri,ys);cn(.88,.06,.68,"#363c40",0,.25,0,ri,ys);for(let i of[-.33,.33])for(let t of[-.23,.23])ss([[.02,0],[.045,.02],[.03,.12],[.06,.24]],Pf,i,0,t,ri,ys);cn(.52,.4,.05,"#3d4448",0,.57,.315,ri,ys);var Wg={value:0},fg=(i,t,e,n)=>new Gt(new Zi(i,t),new Xn({fog:!1,uniforms:{t:Wg},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float t;void main(){"+e+"}",...n}));{let i=fg(.38,.26,"vec2 p=vec2(v.x*4.5,v.y*2.4-t*1.9);float n=0.,a=.55;for(int i=0;i<3;i++){vec2 q=floor(p),f=fract(p);f=f*f*(3.-2.*f);n+=a*mix(mix(fract(sin(dot(q,vec2(127.1,311.7)))*43758.5),fract(sin(dot(q+vec2(1.,0.),vec2(127.1,311.7)))*43758.5),f.x),mix(fract(sin(dot(q+vec2(0.,1.),vec2(127.1,311.7)))*43758.5),fract(sin(dot(q+vec2(1.,1.),vec2(127.1,311.7)))*43758.5),f.x),f.y);p=p*2.1+vec2(3.7,-t*.8);a*=.5;}float lean=.05*sin(t*2.3+v.y*4.),tong=.62+.24*sin((v.x+lean)*15.+sin(t*1.7)*1.3)+.12*sin((v.x-lean)*31.-t*3.1);tong*=.35+.65*sin(clamp(v.x,0.,1.)*3.1416);float k=clamp((tong*(.55+n*.75)-v.y*.95)*2.6,0.,1.);vec3 c=mix(vec3(.13,.02,.01),vec3(.85,.17,.02),smoothstep(0.,.3,k));c=mix(c,vec3(1.,.5,.08),smoothstep(.3,.65,k));c=mix(c,vec3(1.,.88,.5),smoothstep(.7,1.,k));c+=vec3(.5,.1,.0)*smoothstep(.16,.0,v.y)*(.6+.4*n);gl_FragColor=vec4(c,1.);",{});i.position.set(0,.57,.343),ri.add(i);let t=fg(1.7,1.5,"vec2 p=(v-vec2(.5,.95))*vec2(2.,1.1);float a=max(0.,1.-length(p));gl_FragColor=vec4(vec3(1.,.42,.1)*a*a*(.42+.05*sin(t*7.)+.04*sin(t*11.3)),1.);",{transparent:!0,blending:fo,depthWrite:!1});t.rotation.x=-Math.PI/2,t.position.set(0,.035,1.1),ri.add(t)}for(let i=-2;i<3;i++)cn(.022,.27,.02,Pf,i*.075,.57,.355,ri,ys);Po(.022,.1,"#b9874a",.3,.57,.36,ri,{metalness:.7,roughness:.3}).rotation.x=1.57;var Sr=new re,Ja=ss([[.2,0],[.17,.1],[.02,.2]],"#454c50",1.35,5.48,pt-1.52,ae,ys);Sr.position.set(1.35,1.03,pt-1.52);Po(.09,4.4,"#34393c",0,2.2,0,Sr,ys);for(let i of[.7,2,3.7])Po(.105,.06,"#454c50",0,i,0,Sr,ys);{let i=new re;i.position.set(-.2,.925,.08),ri.add(i);let t={roughness:.28};ss([[0,0],[.15,.005],[.175,.05],[.16,.13],[.1,.19],[.07,.2]],"#b8402c",0,0,0,i,t),ss([[.075,.2],[.05,.225],[.012,.23],[.022,.26],[0,.272]],"#b8402c",0,0,0,i,t),ic([[-.14,.08,0],[-.21,.12,0],[-.25,.19,0]],.021,"#b8402c",i,t),ic([[-.1,.18,0],[-.09,.31,0],[.09,.31,0],[.1,.18,0]],.011,"#2b3033",i)}for(let i=0;i<7;i++){let t=Po(.07,.42,["#7b5636","#8d6540","#6b4a30"][i%3],.62+(i<4?i:i-3.5)*.145-.02,i<4?.07:.19,.1,ri);t.rotation.x=1.57}{let i=new re;i.position.set(-1.5,.13,-.95),qe.add(i);let t="#7c5432";for(let A of[-.5,.5]){for(let h of[-.98,.98])ss([[.05,0],[.05,h<0?.95:.55],[.07,h<0?.98:.58],[.05,h<0?1.05:.65],[0,h<0?1.07:.67]],t,A,0,h,i);cn(.06,.2,1.9,t,A,.3,0,i)}cn(.98,.5,.05,"#8a603b",0,.68,-.98,i),cn(.98,.26,.05,"#8a603b",0,.38,.98,i),cn(1,.24,1.86,"#efe4cf",0,.44,0,i),cn(1.035,.3,1.27,"#27475a",0,.425,.285,i),rs(new Pe(1,de(20,10),de(14,6)),Oi("#fbf4e6"),0,.63,-.68,i).scale.set(.36,.1,.22);let n=new an().setFromEuler(new Mn(-Math.PI/2,0,0)),s=[1,-1].map(A=>new an().setFromEuler(new Mn(-Math.PI/2,A*1.35,0,"YXZ"))),r=de(19,11),o=de(25,15),a=12/(r-1),c=16/(o-1),l=(A,h)=>(h+(A%4<2?A%4:4-A%4))%6<2?Jt.must:h%8===7?Jt.oat:Jt.navy;sc={BW:r,BR:o,old:l,rows:0,im:null},Rf(r,o,(A,h,u)=>{let f=A*a,g=h*c,w=(f-6)*.1,p=Math.max(0,Math.abs(w)-.5);u.compose(K(Math.sign(w)*Math.min(Math.abs(w),.52),.575-p*1.5+Math.sin(f*1.1+g*.3)*.006,.88-g*.075),n,K(.6*a,.6*c,.6*(a+c)/2))},l,i),sc.im=yn[yn.length-1]}{let i=new re;if(i.position.set(1.5,.13,.75),qe.add(i),ce)ss([[0,.7],[.5,.7],[.52,.72],[.5,.745],[0,.745]],"#96683d",0,0,0,i);else{let t=rs(new Ri([[0,.7],[.49,.7],[.515,.712],[.522,.728],[.505,.745],[.462,.747],[.456,.739],[.448,.739],[.442,.747],[0,.747]].map(n=>new xt(...n)),de(144,72)),Oi("#8a5a33",{side:nn}),0,0,0,i),e=t.geometry.attributes.position;t.userData.old=1;for(let n=0;n<e.count;n++){let s=e.getX(n),r=e.getZ(n);if(Math.hypot(s,r)>.47){let a=Math.atan2(s,r),c=1-.034*Math.abs(Math.sin(a*18))-.008*Math.sin(a*5+1);e.setX(n,s*c),e.setZ(n,r*c)}}t.geometry.computeVertexNormals()}ss([[.05,.7],[.045,.5],[.08,.4],[.05,.25],[.07,.12]],"#7b5232",0,0,0,i);for(let t=0;t<3;t++){let e=t*2.094+.5;ic([[Math.cos(e)*.04,.18,Math.sin(e)*.04],[Math.cos(e)*.2,.13,Math.sin(e)*.2],[Math.cos(e)*.33,.02,Math.sin(e)*.33]],.032,"#7b5232",i)}if(ss([[0,.747],[.047,.747],[.054,.85],[.049,.85],[.043,.76],[0,.76]],"#ddd3bd",-.24,0,.1,i,{roughness:.75}),ic([[-.292,.835,.1],[-.335,.825,.1],[-.335,.78,.1],[-.288,.77,.1]],.0085,"#ddd3bd",i),!ce){let t=rs(new ji(.0515,.0042,6,40),Oi("#27475a",{roughness:.8}),-.24,.851,.1,i);t.rotation.x=1.571;for(let[e,n]of[[2.2,.011],[2.5,.007],[.5,.009],[4.4,.008]])rs(new Pe(n,7,5),Oi("#2a2320"),-.24+Math.sin(e)*.0535,.846,.1+Math.cos(e)*.0535,i).scale.set(.75,.8,.75)}ss([[0,.745],[.1,.745],[.11,.77],[.05,.8],[.09,.84],[.09,.89],[.05,.91],[.05,.93]],"#8a5c34",.16,0,-.08,i)}var qg=new Gt(new Ri([[.045,0],[.085,.07],[.075,.14],[.04,.22],[.036,.28]].map(i=>new xt(...i)),20),Oi("#c9a987",{emissive:"#ff8a2c",emissiveIntensity:.42,roughness:1,side:nn,transparent:!0,forceSinglePass:!0,opacity:.5}));qg.position.set(1.66,1.06,.67);qe.add(qg);{let i=new re;i.position.set(.72,.13,1.2),i.rotation.y=2.2,qe.add(i);let t="#7b5232";ss([[0,.42],[.19,.42],[.205,.445],[.19,.47],[0,.46]],"#96683d",0,0,0,i);for(let e=0;e<4;e++){let n=e*1.57+.78;ic([[Math.cos(n)*.13,.43,Math.sin(n)*.13],[Math.cos(n)*.19,0,Math.sin(n)*.19]],.019,t,i)}}{let i=new an,t=new Mn,e=[];for(let n=0;n<9;n++){let s=Math.round(6.283*(n+.7)*.085/.1);for(let r=0;r<s;r++)e.push([n,r/s*6.283])}Rf(e.length,1,(n,s,r)=>{let[o,a]=e[n];i.setFromEuler(t.set(-Math.PI/2,a,0,"YXZ")),r.compose(K(-Math.sin(a)*(o+.7)*.085+.1,.15,-Math.cos(a)*(o+.7)*.085+.15),i,Gi.set(.62,.68,.45))},n=>[Jt.red,Jt.red,Jt.oat,Jt.navy,Jt.oat,Jt.must,Jt.red,Jt.navy,Jt.oat][e[n][0]],qe)}var KA=new ma("#ff9d48",30,13,1.7);KA.position.set(.5,1.7,pt-.1);ae.add(KA);var jB=i=>{i.vertexShader=`attribute vec3 grain;varying vec3 vG;varying vec3 vQ;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vG = grain; vQ = position;`),i.fragmentShader=`varying vec3 vG;varying vec3 vQ;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  { float L = length(vG), n = 1. - smoothstep(2., 6.5, length(vViewPosition)); if (L < 1.5 && n > 0.) { if (L > .5) { vec3 G = vG / L; float a = dot(vQ, G); vec3 p = vQ - a * G; float u = dot(p, vec3(1., 1.27, .83)), w = sin(a * 2.7 + u * 11.) * .5 + sin(a * 6.3 - u * 17.) * .22, r = sin(u * 95. + w * 4.2), f = sin(u * 430. + w * 9. + sin(a * 23.) * .6);
      diffuseColor.rgb *= 1. + n * (.05 - .2 * smoothstep(.1, 1., r) - .07 * smoothstep(0., 1., f)); if (L > 1.15) { float b = fract(p.z / .17 + .5), e = min(b, 1. - b) * .17, i = floor(p.z / .17 + .5); vec2 k = vec2(a - .13 * sin(i * 2.4), (b - .5) * .17 + .02 * sin(i * 5.1)); float d = length(k * vec2(.6, 1.)); diffuseColor.rgb *= (1. - .55 * (1. - smoothstep(.0015, .0045, e))) * (.93 + .11 * sin(i * 3.7)) * (1. - .3 * smoothstep(-.2, .9, sin((u + .05 / (d + .035)) * 60.)) * n) * (1. - .55 * (1. - smoothstep(.006, .016, d))); } } else { float c = sin(vQ.x * 420.) * sin((vQ.y + vQ.z) * 420.); diffuseColor.rgb *= 1. - (1. - smoothstep(1.2, 3., length(vViewPosition))) * .13 * smoothstep(-.3, .8, c); } } }`)},Zg=[];function ks(i,t=[]){let e=(o,a,c,l)=>{let A=new It().copy(a.color).convertLinearToSRGB(),h=K();o.computeBoundingBox(),o.boundingBox.getSize(h);let u=(A.r-A.b)/Math.max(A.r,.01)>.35||A.b>A.r&&A.g>.3,f=!u&&(A.r>.8||A.b>A.r+.1);return u?(h.x>=h.y&&h.x>=h.z?h.set(1,0,0):h.y>=h.z?h.set(0,1,0):h.set(0,0,1),h.transformDirection(c),l&&h.multiplyScalar(1.3)):h.set(f?0:3,0,0),h};i.updateMatrixWorld(!0);let n=i.matrixWorld.clone().invert(),s=[[],[]],r=[];(function o(a){var c;for(let l of a.children){if(t.includes(l))continue;o(l);let A=l.material;if(!l.isMesh||l.isInstancedMesh||!(A.isMeshStandardMaterial||A.isMeshLambertMaterial)||A.transparent||A.emissive.getHex())continue;let h=l.geometry;A.flatShading&&(h=h.index?h.toNonIndexed():h.clone(),h.computeVertexNormals());let u=(c=h.index)==null?void 0:c.array,f=h.attributes.position.array,g=h.attributes.normal.array,w=u?u.length:f.length/3,p=l.matrixWorld.clone().premultiply(n),d=p.elements,E=new te().getNormalMatrix(p).elements,M=new Float32Array(w*3),x=new Float32Array(w*3),S=new Float32Array(w*3),B=ce?null:new Float32Array(w*3),m=ce?null:e(h===l.geometry?h:l.geometry,A,l.matrixWorld,l.userData.old),{r:v,g:I,b:_}=A.color;for(let b=0,R=0;b<w;b++,R+=3){let T=(u?u[b]:b)*3,L=f[T],G=f[T+1],W=f[T+2],Q=g[T],N=g[T+1],O=g[T+2];M[R]=d[0]*L+d[4]*G+d[8]*W+d[12],M[R+1]=d[1]*L+d[5]*G+d[9]*W+d[13],M[R+2]=d[2]*L+d[6]*G+d[10]*W+d[14];let q=E[0]*Q+E[3]*N+E[6]*O,nt=E[1]*Q+E[4]*N+E[7]*O,ut=E[2]*Q+E[5]*N+E[8]*O,St=1/(Math.sqrt(q*q+nt*nt+ut*ut)||1);x[R]=q*St,x[R+1]=nt*St,x[R+2]=ut*St,S[R]=v,S[R+1]=I,S[R+2]=_,B&&(B[R]=m.x,B[R+1]=m.y,B[R+2]=m.z)}s[A.roughness<.6?1:0].push([M,x,S,B]),r.push(l)}})(i);for(let o of r)o.removeFromParent();s.forEach((o,a)=>{if(!o.length)return;let c=new De;["position","normal","color","grain"].forEach((A,h)=>{if(!o[0][h])return;let u=new Float32Array(o.reduce((g,w)=>g+w[h].length,0)),f=0;for(let g of o)u.set(g[h],f),f+=g[h].length;c.setAttribute(A,new Ne(u,3))});let l=new Gt(c,be({vertexColors:!0,roughness:a?.4:.88,metalness:a?.25:0,side:nn}));!ce&&!a&&Zg.push(l.material),l.castShadow=l.receiveShadow=!0,i.add(l)})}var So="#8a603b";for(let i of[-1,1])cn(.2,2.32,.3,So,i*.93,1.14,ie+.03,qe),ce||cn(.34,.16,.42,"#6f4b2d",i*.95,.06,ie+.05,qe);cn(2.36,.19,.32,So,0,2.27,ie+.03,qe);var Ns=[-.1,.62,-ie+.25];if(!ce){cn(1.56,.05,.34,"#96683d",Ns[0],Ns[1]-.025,Ns[2],qe),cn(1.44,.04,.3,"#83593a",Ns[0],.3,Ns[2],qe);for(let i of[-.75,.75])cn(.06,.5,.32,"#7b5232",Ns[0]+i,.36,Ns[2],qe)}ks(qe);var uf=[],dg=["red","rust","oat","navy","must","teal","jade","blue","brown"],Es=(i,t)=>{let e=atob(i),n=new Uint8Array(e.length);for(let s=0;s<e.length;s++)n[s]=e.charCodeAt(s);return new t(n.buffer)},jg=ce?null:Cs(5,4),$g=be({vertexColors:!0,roughness:.75,side:nn}),vs=[],pr=null;function $B(){let i=et(it.F1/Te,0,1),t=it.F2>0||Y.homeT>0,e=Math.abs((bt.k>0||jt.gust?pt:ct.z)-pt)<9;ah.visible=e,pr=null;for(let n of vs){let s=n.userData,r=s.i;if(n===bt.thing&&(jt.on||jt.gust)){s.im.count=s.n,s.im.visible=!Le||jt.near||!!jt.gust,s.fill.visible=!0,s.whole||(s.whole=1,s.fill.geometry.setDrawRange(0,1/0),Dg(n,s.n));continue}let o=Y.homeT>0?et((Y.homeT-.5-r*.55)/1.25,0,1):t?0:1-et((i-.3-(5-Math.min(r,5))*.05)/.09,0,1);if(s.born!==void 0){let c=et(($e-s.born)/ym,0,1);if(o=Math.min(o,c<1?c*(.55+.45*c)+1e-4:1),Mt&&s.tune!==17){let l=Math.floor(o*17-.001);l>(s.tune??-1)&&(s.tune=l,l<16?kn(l,.5):[60,64,67,72].forEach((A,h)=>ln(An(A),h*.08,.5)),l===16&&(s.tune=17))}}o>0&&o<1&&Y.homeT>0&&(pr=n.getWorldPosition(s.at??(s.at=K())),Mt&&$e>(s.next||0)&&(s.next=$e+1.3+Math.random()*1.4,vr(.45,Jn(pr.x,pr.z)),Qn(1,Jn(pr.x,pr.z),.25+Math.random()*.3)));let a=Math.round(s.n*o);if(s.im.count!==a&&(s.im.count=a),s.im.visible=a>0&&(e||!Le),s.fill.visible=a>0&&e,s.skin){let c=s.skein,l=t&&o<1&&e;if(c.visible=l,l){let h=s.big*Math.cbrt(1-o*.97);c.scale.setScalar(h),c.position.y=s.base+.046*h,c.rotation.set(o*5,o*14,0)}let A=s.pins;if(A.visible=l&&a>3,A.visible){let h=s.im.instanceMatrix.array,u=(a-1)*16+12;(s.hand??(s.hand=K(h[u],h[u+1],h[u+2]))).lerp(we.set(h[u],h[u+1],h[u+2]),.35);let[f,g,w]=A.children;for(let p of[f,g]){let d=p.userData.s;p.position.copy(s.hand),p.rotation.set(.45+.1*Math.sin($e*15+d),0,-d*(.7+.13*Math.sin($e*15+d*1.6)))}w.position.copy(c.position),we.copy(s.hand).sub(c.position),w.scale.set(1,we.length(),1),w.quaternion.setFromUnitVectors(Ks,we.normalize())}if(s.shown!==a){s.shown=a;let h=0,u=s.skin.length;if(a<s.n)for(;h<u;){let f=h+u>>1;s.skin[f]<a-6?h=f+1:u=f}else h=u;s.fill.geometry.setDrawRange(0,h*3)}}if(s.rows){let c=a<s.n?s.rows[a]-1.2:1e9,l=0,A=s.tall.length;for(;l<A;){let h=l+A>>1;s.tall[h]<c?l=h+1:A=h}s.fill.geometry.setDrawRange(0,a<s.n?l*3:1/0),s.foot.visible=a>0,s.foot.material.opacity=.55*Math.min(1,a/s.n*8),n===bt.thing&&Dg(n,a)}}}var qu=null,pg=null,gg=null,mg=null;function tm(i,t,e=jg){let n=new re,s=i.map(([Q])=>ig[Q]),r=new xn(ce?Ge.geometry:e,as,s.reduce((Q,N)=>Q+Es(N.c,Uint8Array).length,0)),o=K(),a=K(),c=K(),l=new It,A=[],h=0;i.forEach(([Q,N,O,q=0,nt=0],ut)=>{var ye;let St=s[ut],J=(ye=St.dye)==null?void 0:ye.map(Yt=>new It().setRGB(Yt[0]/255,Yt[1]/255,Yt[2]/255,fn)),lt=Es(St.p,Int16Array),vt=Es(St.u,Int8Array),Ft=Es(St.n,Int8Array),at=Es(St.c,Uint8Array),Ot=new me().makeRotationY(O).setPosition(N,q,nt),Ce=(Yt,pe)=>{let en=new Float32Array(Yt.attributes.position.count*3);for(let He=0;He<en.length;He+=3)pe.toArray(en,He);Yt.setAttribute("color",new Ne(en,3)),Yt.deleteAttribute("uv"),A.push(Yt.applyMatrix4(Ot))};for(let Yt=0;Yt<at.length;Yt++,h++)a.fromArray(vt,Yt*3).normalize(),c.fromArray(Ft,Yt*3).normalize(),o.crossVectors(a,c).normalize(),a.crossVectors(c,o),r.setMatrixAt(h,We.makeBasis(o,a,c).scale(Gi.setScalar(St.s)).setPosition(lt[Yt*3]/6e4,lt[Yt*3+1]/6e4,lt[Yt*3+2]/6e4).premultiply(Ot)),r.setColorAt(h,l.copy(J?J[at[Yt]]:Jt[dg[at[Yt]]]).multiplyScalar(.92+je(Yt,7)*.16));let Ht=new De;Ht.setAttribute("position",new Wt(Float32Array.from(Es(St.v,Int16Array),Yt=>Yt/6e4),3)),Ht.setIndex(new Ne(Es(St.f,Uint16Array),1)),Ht.computeVertexNormals(),Ce(Ht,Jt[St.base].clone().multiplyScalar(.45));for(let Yt of St.eyes)Ce(new Pe(Yt[6]||.0125,de(10,5),de(8,4)).translate(Yt[0],Yt[1],Yt[2]),new It("#14181a"))}),r.castShadow=!1,r.receiveShadow=!0,r.userData.toy=1,yn.push(r);let u=new Gt(fr(A),$g);if(n.add(r,u),t.add(n),n.userData={im:r,fill:u,n:r.count,i:vs.length},t!==cs)return n;let f=r.instanceMatrix.array,g=r.count,w=u.geometry.attributes.position.array,p=u.geometry.index.array,d=p.length/3,E=new Uint16Array(d),M=new Map,x=.03,S=(Q,N,O)=>(Math.floor(Q/x)+500)*1e6+(Math.floor(N/x)+500)*1e3+Math.floor(O/x)+500,B=K(),m={},v=9,I=9,_=-9;for(let Q=0;Q<g;Q++){let N=f[Q*16+12],O=f[Q*16+13],q=f[Q*16+14],nt=S(N,O,q);M.has(nt)?M.get(nt).push(Q):M.set(nt,[Q]),B.x+=N/g,B.z+=q/g,v=Math.min(v,O),I=Math.min(I,N),_=Math.max(_,N)}for(let Q=0;Q<d;Q++){let N=0,O=0,q=0,nt=9,ut=g;for(let St=0;St<3;St++){let J=p[Q*3+St]*3;N+=w[J]/3,O+=w[J+1]/3,q+=w[J+2]/3}for(let St=-1;St<2;St++)for(let J=-1;J<2;J++)for(let lt=-1;lt<2;lt++)for(let vt of M.get(S(N+St*x,O+J*x,q+lt*x))||[]){let Ft=(f[vt*16+12]-N)**2+(f[vt*16+13]-O)**2+(f[vt*16+14]-q)**2;Ft<nt&&(nt=Ft,ut=vt)}E[Q]=ut}let b=Array.from(E.keys()).sort((Q,N)=>E[Q]-E[N]),R=new p.constructor(p.length);b.forEach((Q,N)=>{R[N*3]=p[Q*3],R[N*3+1]=p[Q*3+1],R[N*3+2]=p[Q*3+2]}),u.geometry.setIndex(new Ne(R,1));for(let Q of Es(s[0].c,Uint8Array))m[Q]=(m[Q]||0)+1;let T=Object.keys(m).sort((Q,N)=>m[N]-m[Q])[0];qu||(qu=fr([...Array(9)].map((Q,N)=>new ji(.047-N%3*.003,.0085,5,20).applyMatrix4(new me().makeRotationFromEuler(new Mn(N*1.13,N*2.4,N*.7)))).concat(new Pe(.046,12,8))));let L=new Gt(qu,be({color:"#"+(s[0].dye?new It().setRGB(...s[0].dye[T].map(Q=>Q/255),fn):Jt[dg[T]]).getHexString(),roughness:1}));L.visible=!1,L.position.set(B.x,v,B.z),n.add(L);let G=new re;for(let Q of[1,-1]){let N=new Gt(pg||(pg=new di(.0055,.0055,.24,6).translate(0,.1,0)),be({color:"#c99a5b",roughness:.7})),O=new Gt(gg||(gg=new Pe(.014,8,6).translate(0,.226,0)),be({color:"#27475a"}));N.add(O),N.userData.s=Q,G.add(N)}let W=new Gt(mg||(mg=new di(.006,.006,1,5).translate(0,.5,0)),L.material);return G.add(W),G.visible=!1,n.add(G),Object.assign(n.userData,{skin:b.map(Q=>E[Q]),skein:L,pins:G,base:v,big:et((_-I)*4.2,.9,1.5)}),n}var cs=new re;cs.position.set(...Ns);qe.add(cs);var wg=40,PA=null,Zu=ce?[]:[["rabbit",-1.2,.7,.075,.5],["hippo",-.3,.35,-.59,.72],["doll",-.52,.1],["mug",-.08,-.18],["guttus",.42,.5,-.59,.8],["teapot",1.5,-2.7,.255,2.86]],tv=[-1,1].map(i=>{let t=new re;t.position.set(i*.81,.16,ie+.02);for(let e=0;e<3;e++)cn(.274,2.06,.045,["#2f6673","#2b5e6b","#33707d"][e],-i*(.135+e*.268),1.04,0,t);for(let e of[.35,1.72])for(let n of[-.035,.035])cn(.76,.12,.03,"#24505c",-i*.405,e,n,t);for(let e of[-.06,.06])rs(new Pe(.035,10,8),Oi("#d8a441"),-i*.72,1,e,t);return qe.add(t),ks(t),t.userData.s=i,t}),_o=new re;{let i=[[0,-1.55,.8,.85,1.75],[0,1.55,.8,.85,1.75],[1,0,1.5,.85,1.75],[2,-.1,1.24,.95,1.75],[3,0,1.5,.85,1.75]],t=.075,e=(...n)=>cn(...n);_o.position.y=Ro+.85;for(let[n,s,r,o,a]of i){let c=new re;c.rotation.y=n*Math.PI/2,_o.add(c);let l=n%2?Ke:ie,A=a-o,h=(o+a)/2-.85;for(let u of[-1,1])e(t,A+t,.19,So,s+u*r/2,h,l,c),e(r+t,t,u<0?.26:.19,So,s,h+u*A/2+(u<0?.035:0),l,c);e(.035,A,.05,So,s,h,l,c),e(r,.035,.05,So,s,h,l,c)}ks(_o),qe.add(_o)}function ev(i,t){let{BW:e,BR:n}=sc,s=n*.8,r=i-(e-1)/2,o=(e-1)/12,a=(t-2.5)/(s-2.5)*-ne;if(t<2)return Math.abs(r)<.6?Jt.red:Jt.oat;if(t>s)return t>s+1&&Math.abs(r)<2.6||Math.abs(r)<.6?Jt.red:Jt.oat;let c=Vt[0];for(let u of Vt)Math.abs(u.z-a)<Math.abs(c.z-a)&&(c=u);let l=Math.round(c.x*o*1.6);if(Math.abs(r-l)<.6)return Jt.red;let A=Math.abs(a-tn.z)*(s-2.5)/ne,h=Math.abs(r-Math.round(tn.x*o*1.6));return A<1.1&&h<.6+(A<.55)?Jt.rust:Jt.navy}function nv(){let i=sc,t=Vt.length&&Oe?Math.floor(et(it.F2/(it.limit+Ee)*1.15,0,1)*i.BR):0;if(t===i.rows)return;let e=Math.min(t,i.rows),n=Math.max(t,i.rows),s=t>i.rows;for(let r=e;r<n;r++)for(let o=0;o<i.BW;o++)i.im.setColorAt(r*i.BW+o,s?ev(o,r):i.old(o,r));i.im.instanceColor.needsUpdate=!0,i.rows=t}var em=i=>{let t=wn.findIndex(e=>e.p.y-Ro<i);return t<0?Te:t},iv=em(1.85),Eg=em(.85),GA=1;function sv(){let i=it.F2>0?it.limit-1-(it.F2-Ee):it.F1;GA=et((Eg-i)/(Eg-iv),0,1),_o.visible=GA>.02,_o.scale.y=Math.max(.02,GA)}var Bs=0;function rv(i){let t=oe.on?oe.p.z<pt+ie+1.3:Math.abs(ct.x)<1.4&&Math.abs(ct.z-pt-ie)<1.3,e=Bs;if(Bs=et(Bs+(Y.home&&!t?i:-i*1.6)/1.2,0,1),Mt&&e<1&&Bs===1){let n=Jn(0,pt+ie);Sv(n)}for(let n of tv)n.rotation.y=n.userData.s*1.9*(1-Be(Bs))}var oh=new re;oh.position.set(.62,0,.75);ae.add(oh);Po(.07,1.25,"#6b4a2d",0,.6,0,oh);var rc=be({color:"#c23a2c",roughness:1,emissive:"#5a120c",emissiveIntensity:.5}),_r=new re;_r.position.y=1.08;oh.add(_r);for(let i=0;i<4;i++){let t=new Gt(new ji(.1,.028,de(7,5),de(18,10)),rc);t.rotation.x=Math.PI/2+(i-1.5)*.1,t.position.y=i*.045,_r.add(t)}var uc=new Gt(new gs(new Ti([K(0,0,.1),K(-.08,.02,.2),K(-.14,-.2,.24),K(-.1,-.45,.26),K(-.18,-.6,.3)]),20,.027,6),rc);_r.add(uc);var ff=lf(0,K()),nm=K(.62,1.15,.75),Fo=(()=>{let i=new or(nm,K(.3,-.9,-ne*.5),ff);if(ce)return new Gt(new gs(i,30,.035,4),rc);let t=Le?300:620,e=i.getLength(),n=s=>{let r=new Yn;return r.getPoint=(o,a=K())=>{i.getPoint(o,a);let c=o*e*13+s;return a.x+=Math.cos(c)*.024,a.y+=Math.sin(c)*.024,a},new gs(r,t,.029,Le?4:6)};return new Gt(fr([n(0),n(Math.PI)]),rc)})();ae.add(Fo);var yr={g:tm([["bird",0,0]],ae),from:K(),t:1,T:1,goal:null,wings:[]};yr.g.scale.setScalar(.85);yr.g.children[1].castShadow=!ce;yr.g.rotation.order="YZX";for(let i of[-1,1]){let t=new re;t.position.set(.035,.185,i*.06);let e=[3,4,4,3,2,1],n=e.reduce((a,c)=>a+c),s=new xn(ce?Ge.geometry:jg,as,n),r=.19,o=0;e.forEach((a,c)=>{for(let l=0;l<a;l++)s.setMatrixAt(o,We.makeBasis(K(0,i,0),K(-1,0,0),K(0,0,i)).scale(Gi.setScalar(r)).setPosition(-.03+c*.115*r,-.022-(l+(c>2?(c-2)*.5:0))*.15*r,i*.012)),s.setColorAt(o++,new It("#3f7186").multiplyScalar(c===1?1.25:.95+je(o,3)*.12))}),s.userData.toy=1,yn.push(s),t.add(s),yr.g.add(t),t.userData.s=i,yr.wings.push(t)}var kA={post:K(.62,1.215,.75),door:K(1.09,2.235,pt+ie+.72),roof:K(-1.25,Ro+is+Os+.13,pt)};yr.g.position.copy(kA.post);function ov(i,t){let e=yr,n=e.g.position,s=it.held?Y.home?"roof":"door":"post";s!==e.goal&&(Mt&&e.goal&&s!=="post"&&rm(1/(1+n.distanceTo(ct)*.15),Jn(n.x,n.z)),s==="post"||!e.goal?(e.t=1,n.copy(kA.post)):(e.from.copy(n),e.t=0,e.T=Math.max(1.4,n.distanceTo(kA[s])/2.7)),e.goal=s);let r,o=0;if(e.t<1){e.t=Math.min(1,e.t+i/e.T);let A=kA[s],h=Be(e.t),u=Math.min(.8,e.T*.2);n.lerpVectors(e.from,A,h),n.x=Tt(e.from.x,A.x,h)-(s==="door"?.95*Math.sin(Math.PI*h):0),n.y+=4*u*h*(1-h)+Math.sin(t*17)*.02,r=Math.atan2(A.z-e.from.z,-(A.x-e.from.x)),o=Math.min(1,e.t*9,(1-e.t)*9)}else r=s==="post"?.18+Math.sin(t*.5)*.16:Math.atan2(ct.z-n.z,n.x-ct.x)+Math.sin(t*.4)*.3;s==="roof"&&e.t===1&&(r=.3);let a=r-e.g.rotation.y;e.g.rotation.y+=Math.atan2(Math.sin(a),Math.cos(a))*Math.min(1,i*5);let c=t%3.1;e.g.rotation.z=o*.12+(e.t===1&&c<.5?Math.sin(c*Math.PI*4)*.07:0);for(let A of e.wings)A.rotation.x=-A.userData.s*o*(1.5+Math.sin(t*21)*.75);if(Zu.length&&!--wg){if(PA=PA||Cs(4,3),vs.push(tm([Zu.shift()],cs,PA)),wg=8,uf.length){let A=yn.length;if(uf.shift()(),Mi||Le)for(let h of yn.slice(A))h.geometry=PA,h.castShadow=!1}if(!Zu.length&&!Le&&!Mi)for(let A of Zg)A.onBeforeCompile=jB,A.needsUpdate=!0}if(ce){let A=Rt.getWorldPosition(Se).distanceTo(n)<6&&!(Y.home&&s==="roof");e.g.children[0].visible=A;for(let h of e.wings)h.visible=A;sc.im.visible=Rt.getWorldPosition(Se).distanceTo(we.set(0,1,pt))<5.5}let l=mr?0:Rt.getWorldPosition(Se).distanceTo(we.set(0,1,pt));cs.visible=!mr&&(l<9||bt.k>0||jt.gust||it.F1>Te*.4&&it.F2<Te*.6)}var Rn,At={state:0,g:new re,legs:[],pos:tn.clone(),t:0,sit:0,still:0};{let i="#d58a42",t="#b3632c",e="#f1e2c8",n=(()=>{let f=[-1,1].map(M=>{let x=new Pe(1,5,4);return x.scale(.052,.098,.04),x.rotateZ(-M*.5),x.translate(M*.042,0,0),x}),g=[],w=[],p=[],d=0;for(let M of f){g.push(...M.attributes.position.array),w.push(...M.attributes.normal.array);for(let x of M.index.array)p.push(x+d);d+=M.attributes.position.count}let E=new De;return E.setAttribute("position",new Wt(g,3)),E.setAttribute("normal",new Wt(w,3)),E.setIndex(p),E})(),s=Rn=(f,g,w,p)=>{let d=[],E=v=>{let I=v*(f.length-1),_=Math.min(f.length-2,I|0),b=Be(I-_);return f[_].map((R,T)=>Tt(R,f[_+1][T],b))},M=0;for(let v=1;v<f.length;v++)M+=Math.hypot(f[v][0]-f[v-1][0],f[v][1]-f[v-1][1],(f[v][3]||0)-(f[v-1][3]||0));let x=Math.max(3,Math.round(M/(g*.115)));for(let v=0;v<x;v++){let I=(v+.5)/x,[_,b,R,T=0]=E(I),[L,G,,W=0]=E(Math.min(1,I+.03)),Q=Math.max(5,Math.round(3.14*(b+R)/(g*.15)));for(let N=0;N<Q;N++){let O=(N+v%2*.5)/Q*6.283,q=Math.sin(O),nt=Math.cos(O),ut=K(q*(G-b),L-_,nt*(G-b)+W-T).normalize(),St=K(nt,0,-q),J=K(0,0,0).crossVectors(St,ut).normalize();d.push([K(q*b,_,T+nt*R),YA(St,K(0,0,0).crossVectors(J,St).normalize(),J),w(O,I)])}}let S=new xn(n,as,d.length);d.forEach(([v,I,_],b)=>{S.setMatrixAt(b,We.compose(v,I,Gi.setScalar(g))),S.setColorAt(b,new It(_).multiplyScalar(.93+Js()*.12))}),S.castShadow=S.receiveShadow=!0,S.frustumCulled=!1,yn.push(S),p.add(S);let B=new Ri(f.map(v=>new xt(v[1]*.93,v[0])),de(12,7)),m=new Gt(B,be({color:t,roughness:1,side:nn}));return m.scale.z=f[1][2]/f[1][1],f.some(v=>v[3])||p.add(m),S},r=(f,g,w,p,d,E,M,x,S={})=>{let B=new Gt(new Pe(1,de(18,8),de(12,6)),be({color:f,roughness:.9,...S}));return B.scale.set(d,E,M),B.position.set(g,w,p),B.castShadow=!0,x.add(B),B},o=At.torso=new re;o.position.set(0,.23,-.15),At.g.add(o);let a=new re;a.rotation.x=Math.PI/2,a.position.z=-.09,o.add(a);let c=f=>Math.cos(f)<-.1,l=f=>Math.cos(f)>.72;s([[0,.03,.03],[.03,.095,.1],[.11,.118,.125],[.24,.1,.108],[.36,.108,.118],[.44,.09,.095],[.48,.045,.05]],.3,(f,g)=>l(f)?e:c(f)&&g*6.5%1<.42?t:i,a),r(e,0,-.01,.3,.088,.092,.075,o),r(i,0,.01,.02,.098,.1,.09,o);let A=At.head=new re;A.position.set(0,.135,.4),o.add(A);let h=new re;h.rotation.x=Math.PI/2,h.position.z=-.1,A.add(h),s([[0,.04,.035],[.03,.1,.088],[.09,.13,.11],[.15,.118,.1],[.19,.075,.068],[.21,.03,.028]],.27,(f,g)=>g>.74&&Math.cos(f)>-.2?e:c(f)&&Math.abs(Math.sin(f*4))>.75&&g<.75?t:i,h);for(let f of[1,-1]){r(e,f*.032,-.036,.098,.036,.027,.026,A),r("#d3dc62",f*.056,.024,.097,.031,.032,.018,A,{roughness:.2}),r("#14181a",f*.056,.024,.112,.013,.026,.008,A,{roughness:.1}),r("#fff",f*.063,.036,.12,.005,.005,.004,A,{emissive:"#fff",emissiveIntensity:.6});let g=new re;(At.ears??(At.ears=[])).push(g),g.userData.s=f,g.position.set(f*.075,.085,-.015),g.rotation.set(-.1,f*.25,-f*.3),A.add(g),s([[0,.05,.026],[.04,.037,.021],[.08,.018,.013],[.105,.006,.006]],.22,()=>i,g);let w=r("#d99a8c",0,.032,.021,.024,.036,.007,g);w.rotation.x=-.12;for(let p of[-.012,.004]){let d=new Gt(new di(.0016,.0016,.13,4),new fi({color:"#f7efe0"}));d.position.set(f*.11,-.036+p,.1),d.rotation.set(0,f*.25,1.57+f*p*9),A.add(d)}for(let p of[!0,!1]){let d=new re;d.position.set(f*.062,p?-.015:.215,p?.3:-.14),(p?o:At.g).add(d),s([[-.215,.03,.034],[-.2,.036,.042],[-.17,.03,.032],[-.08,.032,.036],[0,p?.042:.06,p?.05:.085],[.05,.03,.04]],.22,(E,M)=>M<.3?e:M*5%1<.35?t:i,d),d.userData.front=p,At.legs.push(d)}}r("#c9746a",0,-.012,.122,.014,.01,.008,A),At.tail=new re,At.tail.position.set(0,.28,-.23),At.g.add(At.tail);let u=f=>f>.84?e:f*6%1<.4?t:i;s([[0,.034,.034,0],[.08,.032,.032,-.075],[.18,.031,.031,-.1]],.22,(f,g)=>u(g*.4),At.tail),At.tip=new re,At.tip.position.set(0,.18,-.1),At.tail.add(At.tip),s([[0,.031,.031,0],[.1,.032,.032,.025],[.18,.033,.033,.085],[.22,.012,.012,.12]],.22,(f,g)=>u(.4+g*.6),At.tip);for(let f of At.legs)ks(f);ks(A),ks(o,[A,...At.legs]),ks(At.tail);{let f=[-1,1].map(g=>new Pe(1,de(14,7),de(8,4)).scale(.035,.035,.0265).translate(g*.056,0,.097));At.lids=new Gt(fr(f),be({color:t,roughness:1})),At.lids.visible=!1,A.add(At.lids)}At.g.position.copy(tn),At.g.scale.setScalar(1.3),At.g.rotation.y=-.7,ae.add(At.g)}Pn.has("nocat")&&(At.g.visible=!1);var ju=K(0,0,0),gi=K(0,0,0);function FA(i,t){let e=Vt.length-1,n=et(i,0,e),s=n|0,r=Vt[s],o=Vt[Math.min(e,s+1)],a=n-s,c=Rt.aspect<1&&!Ae.xr.isPresenting,l=jt.on?c?.4:.62:c?-.45:-.85,A=Tt(r.h,o.h,a),h=Tt(r.z,o.z,a);return t.set(Tt(r.x,o.x,a)+Math.cos(A)*l,Ni(h)+.06,h-Math.sin(A)*l),A}function ka(i,t,e,n){At.hop={a:At.g.position.clone(),b:i.clone(),t:0,T:t,h:e},At.mode=n}function av(i,t){let e=At,n=e.g,s=n.position,r=(w,p,d)=>{let E=Math.atan2(w,p)-n.rotation.y;n.rotation.y+=Math.atan2(Math.sin(E),Math.cos(E))*Math.min(1,i*d)},o=0,a=0,c=0;if(e.state===0&&it.held&&n.visible){let w=Math.hypot(ct.x-tn.x,ct.z-tn.z);Mt&&t>(e.call||0)&&(e.call&&!jt.on&&Cg(.5/(1+w*.12),Jn(s.x,s.z)),e.call=t+(e.call?22+Math.random()*10:1.6)),w<2.5&&(e.state=1,e.t=0,e.mode="ready",Mt&&(jt.on?[72,76,79].forEach((p,d)=>ln(An(p),d*.09,.5)):Cg(1,Jn(s.x,s.z))))}if(e.state){e.t+=i;let w=Math.abs(ct.x)<Ke&&Math.abs(ct.z-pt)<ie,p=Zn+16,d=To()-3,E=e.hop;if(E){E.t=Math.min(1,E.t+i/E.T);let M=E.t;e.mode==="rim"&&Vt.length&&FA(e.row,E.b),s.lerpVectors(E.a,E.b,M),s.y+=4*E.h*M*(1-M);let x=E.b.x-E.a.x,S=E.b.z-E.a.z;if(r(x,S,12),a=-Math.atan2(E.b.y-E.a.y+4*E.h*(1-2*M),Math.hypot(x,S)+.3)*.75,c=Math.sin(Math.PI*Math.min(1,M*1.15)),e.still=0,M===1&&(e.hop=null,Mt)){let B=Jn(s.x,s.z);Qn(.5,B),Qn(.34,B,.11)}}else if(e.mode==="ready")r(ct.x-s.x,ct.z-s.z,6),e.t>.85&&d>3&&(e.row=et(Zn+11,1,d),FA(e.row,gi),ka(gi,1.15,.8,"rim"),Mt&&Qn(.4,Jn(s.x,s.z)));else if(e.mode==="shelf")pf(s),Y.home||ka(gi.set(-.6,.13,pt+.5),.7,.3,"ground");else if(jt.on&&Y.homeT>.9&&Math.abs(s.z-pt)<ie-.2)ka(pf(gi),.95,.75,"shelf");else if(e.mode==="rim")if(!Vt.length||it.F2>0||Oe&&p>Oe-5){let M=Vt[Vt.length-1];gi.set(M?M.x*.5:0,.02,M?Math.min(M.z-.5,-ne-1.4):-ne-1.6),ka(gi,.6,.35,"ground")}else{let M=et(p,1,Math.max(1,d))-e.row,x=Math.abs(M)<.6?0:et(M*3.2,-27,27);e.row=et(e.row+x*i,0,Vt.length-1);let S=FA(e.row,s),B=x<0?-1:1;o=Math.abs(x)*Xa,o>.15?r(-Math.sin(S)*B,-Math.cos(S)*B,11):e.still>.5&&r(ct.x-s.x,ct.z-s.z,3)}else{let M=!Oe||it.F2<=0&&p<Oe-14,x=pt+ie,S,B;if(M&&Vt.length>6){let _=Math.max(1,Math.min(Oe?Oe-12:d,d));FA(_,gi),S=gi.x*.6,B=gi.z-1,Math.hypot(gi.x-s.x,gi.z-s.z)<2.2&&(e.row=_,ka(gi,.6,.5,"rim"))}else w&&ct.z<pt+1.3?(S=-1.25,B=pt+.45):(S=-.45,B=x-.75);s.z>x-.1!=B>x-.1&&Math.abs(s.x)>.4?(S=0,B=x+(s.z>x?.35:-.3)):s.z>x+.3&&B<x&&(S=0);let m=S-s.x,v=B-s.z,I=Math.hypot(m,v);if(!e.hop){I>.12?(o=Math.min(3.3,.5+I*2.2),s.x+=m/I*Math.min(I,o*i),s.z+=v/I*Math.min(I,o*i),r(m,v,9)):e.still>.5&&r(ct.x-s.x,ct.z-s.z,2.5);let _=s.z,b=Math.abs(_-pt)<ie&&Math.abs(s.x)<Ke?.13:0;s.y=Tt(s.y,b,Math.min(1,i*9))}}}let l=Math.min(1,o);e.still=o>.1||e.hop?0:e.still+i,e.sit=Tt(e.sit,e.still>.5?1:0,Math.min(1,i*(e.hop?14:5)));let A=e.sit,h=e.mode==="ready"&&e.t>.4?Math.min(1,(e.t-.4)*4):0;if(n.rotation.order="YXZ",n.rotation.x=Tt(n.rotation.x,a,Math.min(1,i*12)),e.torso.rotation.x=-.72*A*(1-h*.6),e.torso.position.y=.23-.1*A-.05*h,e.legs.forEach((w,p)=>{let d=Math.sin(t*13+(p%3?Math.PI:0))*.6*l;w.userData.front?(w.rotation.x=d+.72*A-1.15*c,w.scale.y=1+.42*A):(w.rotation.x=d-1.25*A+1.05*c,w.position.y=.215-.13*A,w.position.z=-.14+.03*A)}),e.tail.position.y=.28-.17*A,e.head.rotation.x=.72*A*(1-h*.6),e.tail.rotation.set(Math.sin(t*1.3)*.1-.35*A-.5*c,0,Math.sin(t*(h?9:1.9))*.3),o<.1&&!e.hop){let w=pr||ct;ju.set(w.x-s.x,0,w.z-s.z);let p=Math.atan2(ju.x,ju.z)-n.rotation.y;e.head.rotation.y=Tt(e.head.rotation.y,et(Math.atan2(Math.sin(p),Math.cos(p)),-1.1,1.1),Math.min(1,i*4))}else e.head.rotation.y*=.9;let u=et(e.still-.6,0,1),f=t%4.7,g=u*Be(et(f<1?f/.4:(1.6-f)/.6,0,1));e.lids.visible=g>.04,e.lids.scale.y=Math.max(.04,g),e.lids.position.y=.024+.034*(1-g),e.ears.forEach((w,p)=>{let d=(t+p*3.1)%6.3,E=d<.5?Math.sin(d/.5*Math.PI*3)*(1-d/.5)*u:0;w.rotation.z=-w.userData.s*(.3+.3*E),w.rotation.y=w.userData.s*(.25+.35*E)}),e.tip.rotation.z=Math.sin(t*2.3)*.28+u*Math.max(0,Math.sin(t*.9))*Math.sin(t*6.5)*.3,e.tip.rotation.x=u*Math.sin(t*1.1)*.2,e.head.rotation.z=u*Math.sin(t*.55)*.09,e.torso.scale.x=1+u*Math.sin(t*2.1)*.012}function ln(i,t,e=1){for(let[n,s]of[[1,.06*e],[2,.016*e],[3,.005*e]]){let r=Mt.createOscillator(),o=Mt.createGain(),a=xi()+t;r.frequency.value=i*n,o.gain.setValueAtTime(0,a),o.gain.linearRampToValueAtTime(s,a+.008),o.gain.exponentialRampToValueAtTime(4e-4,a+1.7/n),r.connect(o).connect(zs),r.start(a),r.stop(a+1.8)}}var jt={on:!1,gust:0,near:!0,far:0,s:1,r:K(),home:null,from:K(),turn:0,wool:null},zA=1.6,df=5.6,pf=i=>cs.localToWorld(i.set(...Uf)),Fn={eye:K(0,0,pt),p:new Ti([K(),K(.2,1.2,pt+.1),K(.02,1.42,pt+2.3),K(-.25,2.1,pt+7),K(-.4,2.3,-3.4),K()]),at:new Ti([K(),K(.12,.9,pt-1.86),K(.02,1.05,pt-1.4),K(.1,1.3,pt),K(.2,1.2,pt+1),K()]),to:K()};function im(){let i=bt.thing,t=bt.k;if(bt.open&&lc(),bt.k=0,bt.near=0,!jt.home){let e=At.lids.visible;At.lids.visible=!1;let n=jt.home=At.g.clone();At.lids.visible=e,n.position.set(-1.62,.66,pt-.95),n.rotation.set(0,.75,0),ae.add(n),n.traverse(s=>{s.isInstancedMesh&&yn.push(s)});for(let s of At.g.children)s.visible=!1}{let e={},n=i.userData,s=n.wools.map(()=>0);for(let o of n.kind)s[o]++;let r=0;n.wools.forEach((o,a)=>{o.getHSL(e,fn),e.h>.03&&e.h<.13&&e.s>.3&&e.l<.8&&(r+=s[a])}),jt.home.visible=r<n.kind.length*.35}ae.attach(i),jt.gust=.001,jt.on=!1,Fn.p.points[0].copy(t>.5?Se.copy(yf).setZ(yf.z+(Rt.aspect<1?.3:0)):K(-.1,1.5,pt+1)),Fn.at.points[0].copy(Sm),_r.visible=Fo.visible=!1,Hf&&(jt.gust=df),Mt&&fv()}function sm(i){let t=Be(et((i-.55)/4.3,0,1)),e=Fn.p.points[5].copy(ee.position).setY(ee.position.y+1.62);Fn.at.points[5].copy(e).add(we.set(-Math.sin(Y.yaw)*14,Math.sin(Y.pitch)*14,-Math.cos(Y.yaw)*14)),Fn.p.getPoint(t,Fn.eye),Fn.at.getPoint(t,Fn.to)}var cv=[[.02,()=>$u(300,.1,1.5,1.3)],[.1,()=>Qn(.7,.1)],[.28,()=>Qn(.8,.16)],[.46,()=>Qn(.9,.1)],[.64,()=>Qn(1,.16)],[.8,()=>{$u(420,.17,1.7,1.1),ln(An(55),0,.8)}],...[60,62,64,67,69,72,74,76].map((i,t)=>[1+t*.33,()=>ln(An(i),0,.85)]),[1.9,()=>{os("tap"+(Math.random()*8|0),si.tap*1.6,.3),$u(360,.17,1.8,1)}],[4.7,()=>ln(An(67),0,.6)]],$u=(i,t,e,n)=>{Cr(i,t,e,0,-.3,n,.9),Cr(i*1.5,t*.4,e*.8,.15,.35,n,1.1)};function lv(i,t){for(let[e,n]of cv)i<e&&t>=e&&n()}function Ff(){jt.gust=0,jt.on=!0,jt.s=zA,_r.visible=Fo.visible=uc.visible=!0,Object.assign(At,{mode:"",hop:null,state:0}),At.g.position.copy(tn),Y.used=$e,Io=!0,Mt&&(Qn(1.2,Jn(tn.x,tn.z)),ln(An(48),0,.7),ln(An(60),.02,.7))}function Av(i,t){let e=Gs;if(!e.g){if($e<.4)return;let o=ce?0:Le?5:9;e.g=new Gt(fr([new Pe(.2,ce?8:12,ce?6:8),...[...Array(o)].map((a,c)=>new ji(.2-c%3*.012,.037,Le?4:6,Le?12:26).applyMatrix4(new me().makeRotationFromEuler(new Mn(c*1.13,c*2.4,c*.7))))]),be({color:Jt.teal,roughness:1})),e.g.castShadow=!Le,ae.add(e.g)}let n=e.g;if(!e.on){let o=t%3.4,a=o<.6?Math.sin(o/.6*Math.PI):0;n.visible=!0,n.scale.setScalar(1),n.position.set(vn.x,vn.y+.2+a*.22,vn.z),n.rotation.set(0,Math.floor(t/3.4)*1.3+Be(et(o/.6,0,1))*1.3,0),it.held&&it.F2<=0&&Vt.length&&Math.hypot(ct.x-vn.x,ct.z-vn.z)<2.2&&(e.on=!0,e.t=0,e.from=-1,Mt&&(Qn(1,-.4),[67,71,74,79].forEach((c,l)=>ln(An(c),l*.1,.7))));return}if(!n.visible)return;e.t+=i;let s=Math.min(1,e.t/1.15),r=Vt[Math.max(0,Math.min(Vt.length-1,To()|0))]||vn;n.position.set(Tt(vn.x,r.x,s),Tt(vn.y+.2,Ni(r.z)+.15,s)+3.4*s*(1-s),Tt(vn.z,r.z,s)),n.rotation.x=s*9,n.scale.setScalar(1-.75*s*s),s===1&&(n.visible=!1)}var WA={bend:{value:new F},tall:{value:.4},x:0,z:0,vx:0,vz:0,y:0,vy:0,last:K(),v:K()},Mg=i=>{let t=i.clone(),e=i.onBeforeCompile;return t.emissive=i.emissive,t.onBeforeCompile=(n,s)=>{e.call(t,n,s),n.uniforms.bend=WA.bend,n.uniforms.tall=WA.tall,n.vertexShader=`uniform vec3 bend;uniform float tall;
`+n.vertexShader.replace("#include <project_vertex>",`vec4 mvPosition = vec4(transformed, 1.);
#ifdef USE_INSTANCING
 mvPosition = instanceMatrix * mvPosition;
#endif
 { float h = clamp(mvPosition.y / tall, 0., 1.2), a = bend.z * (h - .5), c = cos(a), n = sin(a); mvPosition.xz = mat2(c, -n, n, c) * mvPosition.xz + bend.xy * h * h * tall; mvPosition.y -= dot(bend.xy, bend.xy) * h * h * tall * .4; }
 mvPosition = modelViewMatrix * mvPosition; gl_Position = projectionMatrix * mvPosition;`)},t.customProgramCacheKey=()=>"soft"+i.type+(i===as),t};function hv(i,t,e,n){let s=WA,r=we.copy(i.position).sub(s.last).divideScalar(Math.max(t,.004));if(s.last.copy(i.position),r.length()>14||Hf){s.v.set(0,0,0);return}let o=i.rotation.y,a=Math.cos(o),c=Math.sin(o),l=et((r.x-s.v.x)*5,-40,40),A=et((r.z-s.v.z)*5,-40,40),h=et((r.y-s.v.y)*5,-45,45);s.v.copy(r),s.vx+=(-(a*l-c*A)*.9-s.x*150-s.vx*8)*t,s.vz+=(-(c*l+a*A)*.9-s.z*150-s.vz*8)*t,s.vy+=(-h*.8-s.y*190-s.vy*9)*t,s.x=et(s.x+s.vx*t,-.5,.5),s.z=et(s.z+s.vz*t,-.5,.5),s.y=et(s.y+s.vy*t,-.3,.3),s.tall.value=Math.max(.12,i.userData.high||.4),s.bend.value.set(s.x+e*(.2*Math.sin(n*8.3)+.1*Math.sin(n*13.7)),s.z+e*.16*Math.sin(n*6.1+1),e*.5*Math.sin(n*5.2));let u=1+s.y;i.scale.multiply(Gi.set(1/Math.sqrt(u),u,1/Math.sqrt(u)))}function uv(i,t){Av(i,t);let e=bt.thing;e&&(jt.on||jt.gust)?(xg(i,t),bt.thing===e&&hv(e,i,jt.gust?Be(et(jt.gust/.7,0,1))*(1-Be(et((jt.gust-4)/1.2,0,1))):0,t)):xg(i,t)}function xg(i,t){let e=bt.thing;if(!e)return;let n=jt,s=e.userData;if(!n.on&&!n.gust){$e-s.born>ym+1.3&&!bt.busy&&!wi&&(!bt.open||Ah.dataset.s==="done")&&im();return}if(n.gust){let E=n.gust,M=n.gust=Math.min(df,n.gust+i),x=et((M-.75)/3.35,0,1),S=et((M-4.1)/1.35,0,1),B=Be(et((M-.75)/.9,0,1));if(sm(M),Mt&&lv(E,M),S)e.position.lerpVectors(n.from,tn,S),e.position.y+=4*.8*S*(1-S),e.rotation.set(0,Tt(0,-.6,S),Tt(n.turn,-6.283,Be(S))),E<4.1&&Mt&&(ln(An(60),0,.6),Qn(.6,0));else{let m=Math.min(1,M/.5),v=Math.sin(Math.PI*x);Se.copy(Fn.to).sub(Fn.eye).normalize().multiplyScalar(Tt(1.15,2.5,x)).add(Fn.eye),Se.x+=(Math.sin(M*2.6)*.5+Math.sin(M*6.7)*.09)*B,Se.y+=-.12+(Math.sin(M*3.6)*.24+Math.sin(M*8.1)*.05)*B,pf(e.position).lerp(Se,B),e.position.y+=(1-B)*Math.abs(Math.sin(M*19))*.025*m,e.rotation.set((Math.sin(M*3.7)*.3-6.283*Be(et((x-.1)/.3,0,1)))*B,-.12+(Math.sin(M*2.3)*.9+Math.sin(M*7.3)*.15)*B,Tt(Math.sin(M*19)*.13*m,Math.sin(M*5)*.4+Math.sin(M*9.7)*.13-6.283*Be(et((x-.52)/.36,0,1)),B)),n.from.copy(e.position),n.turn=e.rotation.z+6.283*(x>.7?1:0)}n.s=Tt(1,zA,Be(et((M-1.2)/2.5,0,1))),e.scale.setScalar(n.s),s.foot.visible=!B,_r.visible=Fo.visible=uc.visible=S>0,!S&&e.position.z>pt+ie+.7?(tc.copy(ff).add(we.set(0,.3,1.2)),ec.copy(e.position).add(we.set(0,-.5,-1.6)),Vg(Ee,ff,K().copy(e.position).setY(e.position.y+.2*n.s),Te,t)):Ws.visible=!1,M>=df&&Ff();return}let r=At.hop,o=At.g.position,a=Math.min(.4,Math.hypot(o.x-n.r.x,o.z-n.r.z));n.r.copy(o),n.far+=r?0:a/.5;let c=n.go=Tt(n.go||0,!r&&a/Math.max(i,.001)>.25?1:0,Math.min(1,i*9));!r&&a<.001&&c<.1&&(n.far=Math.round(n.far));let l=Math.abs(Math.sin(Math.PI*n.far)),A=t%2.6,h=At.state||A>.5?0:Math.sin(A/.5*Math.PI),u=Math.max(l*c,h*.8),f=1-.13*Math.max(0,1-u*3)*Math.max(c,h>0?1:0)-(At.mode==="ready"&&!r?.24*Be(et((At.t-.35)/.35,0,1))*(1-Be(et((At.t-.8)/.06,0,1))):0),g=At.mode==="shelf";n.s=g?r?Tt(zA,1,r.t):1:Tt(n.s,zA,Math.min(1,i*6)),e.position.copy(o),e.position.y+=u*.17,e.scale.set(n.s*(2-f),n.s*f,n.s*(2-f));let w=Math.atan2(ct.x-o.x,ct.z-o.z),p=g?-.12:ct.z>o.z-.8?et(w,-.65,.65):w,d=p-e.rotation.y;if(e.rotation.y+=Math.atan2(Math.sin(d),Math.cos(d))*Math.min(1,i*5),e.rotation.x=0,e.rotation.z=r?r.T>.9?-6.283*Be(r.t):0:(Math.floor(n.far)%2?1:-1)*l*.16*c+(g?0:.045*Math.sin(t*2.1)*(1-c)),Mt&&!r&&Math.floor(n.far)!==n.beat&&(n.beat=Math.floor(n.far),c>.3&&Qn(.3,Jn(o.x,o.z))),s.foot.visible=u<.5&&!r,Mt&&ct.distanceTo(o)<11&&h>0&&!n.call&&(t/2.6|0)%2){let E=s.voice??(s.voice=[60,62,64,67,69][s.im.count%5]),M=Jn(o.x,o.z);Qn(.6,M),ln(An(E),0,.6),ln(An(E+7),.16,.6)}n.call=h>0,n.near=Rt.getWorldPosition(Se).distanceTo(o)<7}var fv=()=>{for(let i of[.9,1])rm(i,0)};function os(i,t,e=0,n=0,s=1,r=.35){if(!oc)return;let[o,a]=fc[i],c=Mt.createBufferSource(),l=Mt.createGain(),A=jA(e),h=Mt.createGain(),u=A||l;c.buffer=oc,c.playbackRate.value=s,l.gain.value=t,h.gain.value=r,c.connect(l),A&&l.connect(A),u.connect(vo),u.connect(h).connect(Y.inn>.5?pm:gm),c.start(xi()+n,o,a)}var Bg={},Wa={},xr=i=>{let t=Wa[i]??(Wa[i]=Object.keys(fc).filter(r=>r.replace(/\d+$/,"")===i).length),e=xi(),n=[];for(let r=0;r<t;r++)e-Bg[i+r]<10||n.push(i+r);if(!n.length)return null;let s=n[Math.random()*n.length|0];return Bg[s]=e,s},Br=()=>.96+Math.random()*.08,dv=(i=.7)=>{let t=xi();for(let e of sn.beds)e.cancelScheduledValues(t),e.setTargetAtTime(.5,t,.06),e.setTargetAtTime(1,t+i,.35)},vg=-99,pv=(i,t,e,n)=>{if(xi()-vg<14)return;let s=xr(i);s&&(vg=xi(),dv(fc[s][1]),os(s,t,e,0,Br(),n))},Cg=(i=1,t=0)=>pv("mew",si.mew*i,t,.9),rm=(i=1,t=0)=>{let e=xr("flap");e&&os(e,si.flap*i,t,0,Br(),.7)},vr=(i,t,e=0)=>{let n=xr("tap");n&&os(n,si.tap*i,t,e,Br(),1.1)},yg=[64,67,72,71,67,64,65,69,74,72,67,64,69,72,76,74,71,67,65,69,72,71,67,62],An=i=>440*2**((i-69)/12),gv=[69,64,60,64,69,71,72,69,64,65,62,57,65,69,74,72,69,65,64,68,71,69,64,60],mv={away:[[45,52,60],[41,48,57],[38,45,53],[40,47,56]],home:[[48,55,64],[43,55,62],[41,57,65],[48,55,67]]},wv=()=>it.held?it.F2>0||Y.homeT>0?"home":"away":"";function om(i,t,e){for(let[n,s]of i.entries())for(let r of[-1,1]){let o=Mt.createOscillator(),a=Mt.createGain(),c=Mt.createBiquadFilter(),l=xi();o.type="triangle",o.frequency.value=An(s),o.detune.value=r*5,c.type="lowpass",c.frequency.value=900,a.gain.setValueAtTime(0,l),a.gain.linearRampToValueAtTime(t*(n?.8:1),l+.9),a.gain.setTargetAtTime(0,l+e-.6,.5),o.connect(c).connect(a).connect(zs),o.start(l),o.stop(l+e+2)}}function kn(i,t=.55,e=wv()){if(sn!=null&&sn.lull){let s=xi(),r=sn.lull;r.cancelScheduledValues(s),r.setTargetAtTime(.45,s,.25),r.setTargetAtTime(1,s+2.4,1.3)}let n=(i%24+24)%24;if(e){let s=xi(),r=kn.how!==e;if(r||s-kn.last>3.4||s<kn.last){let o=mv[e];kn.step=r?0:kn.step+1,kn.how=e,kn.last=s,om(o[kn.step%o.length],e==="home"?.0085:.0075,3.6)}}if(e==="away"){ln(An(gv[n]),0,t*.9);return}ln(An(yg[n]),0,t),e==="home"&&ln(An(yg[n]+12),.012,t*.4),i%3===0&&ln(An([48,43,53,48,53,43,53,43][(i/3|0)%8]),0,t*.55)}kn.how="";kn.last=-9;kn.step=0;var Ev=4.1,mr=Pn.get("cam")==="side",Bo=Pn.get("cam")==="film",zt=new re,qA=[],gf=[];function am(){if(qA.length)return;let i=new re,t=new re;i.position.y=.82,t.position.y=-.82,zt.add(i),i.add(t),zt.hips=i;let e="#dba33a",n="#27475a",s="#a83329",r="#e6d6b8",o="#d8a27f",a=(u,f,g,w)=>{let p=new re;return p.position.set(u,f,g),w.add(p),p},c=.36;Rn([[.74,.1,.09],[.78,.19,.15],[.9,.2,.155],[1.08,.19,.145],[1.24,.185,.135],[1.33,.13,.1],[1.38,.07,.07]],c,(u,f)=>f<.12?n:f>.55&&f<.68?s:f>.74&&f<.8?r:e,t),Rn([[1.36,.105,.1],[1.4,.125,.12],[1.45,.1,.095]],c,(u,f)=>(u*2|0)%2?s:r,t);{let u=a(.09,1.37,.118,t),f=a(0,-.25,.004,u);Rn([[-.25,.046,.024],[.02,.045,.026]],.3,(g,w)=>(w*4|0)%2?s:r,u),Rn([[-.3,.02,.014],[-.27,.05,.022],[0,.046,.024]],.3,(g,w)=>w<.16||(w*5|0)%2?r:s,f),zt.tail=[u,f]}let l=a(0,0,0,t);zt.noddle=l,Rn([[1.42,.05,.05],[1.46,.1,.1],[1.54,.13,.125],[1.62,.125,.12],[1.7,.07,.07]],c*.62,()=>o,l),Rn([[1.58,.143,.138],[1.63,.145,.14],[1.7,.125,.12],[1.76,.075,.075],[1.79,.02,.02]],c,(u,f)=>f<.3?r:(f*9|0)%3?"#2f7f86":r,l);let A=zt.pom=a(0,1.775,0,l);Rn([[-.005,.02,.02],[.03,.062,.062],[.075,.062,.062],[.115,.018,.018]],c*.8,()=>s,A);let h=(u,f,g,w,p,d=1)=>{let E=new Gt(new Pe(w,12,8),be({color:p,roughness:.5}));E.position.set(u,f,g),E.scale.z=d,l.add(E)};h(0,1.525,-.137,.019,"#c98262");for(let u of[1,-1])h(u*.072,1.51,-.108,.024,"#d9795f",.4);{let u=new Gt(new ji(.034,.0055,6,14,2.2),be({color:"#7a2f28"}));u.position.set(0,1.505,-.131),u.rotation.z=3.1416+.47,l.add(u)}for(let u of[1,-1]){let f=new Gt(new Pe(.0185,10,8),be({color:"#14181a",roughness:.2}));f.position.set(u*.05,1.555,-.124),l.add(f);let g=a(u*.095,.82,0,zt),w=g.shin=a(0,-.38,0,g);Rn([[-.4,.076,.078],[-.3,.08,.082],[0,.095,.1]],c,(E,M)=>n,g),Rn([[-.34,.062,.062],[-.2,.069,.071],[.03,.077,.079]],c,(E,M)=>n,w),Rn([[-.42,.05,.06,-.02],[-.39,.078,.1,-.04],[-.32,.076,.085,-.02],[-.22,.078,.08,0]],c*.9,(E,M)=>M>.8?r:"#7a4a2c",w),qA.push(g);let p=a(u*.2,1.27,0,t);p.rotation.z=u*.22,Rn([[-.3,.055,.055],[-.15,.06,.06],[0,.068,.068],[.05,.04,.04]],c*.9,(E,M)=>e,p);let d=a(0,-.29,0,p);d.rotation.x=u>0?1.1:.35,Rn([[-.28,.045,.045],[-.2,.05,.05],[0,.055,.055]],c*.9,(E,M)=>M<.3?n:e,d),Rn([[-.4,.02,.02],[-.37,.052,.045],[-.3,.055,.05],[-.27,.03,.03]],c*.8,()=>s,d),gf.push(p),p.fore=d}zt.scale.setScalar(1.12),ae.add(zt)}(mr||Bo)&&am();ce||uf.push(()=>{let i=new re;i.position.set(1.5,.13,.75),qe.add(i);let t=(r,o)=>{let a=new re;return a.position.set(r,0,o),i.add(a),a};Rn([[.757,.051,.051],[.79,.054,.054],[.832,.056,.056]],.115,(r,o)=>o<.2||o>.8?"#e6d6b8":(r*8+o*2|0)%2?"#a83329":"#e6d6b8",t(-.24,.1)),Rn([[.772,.102,.102],[.79,.078,.078],[.802,.058,.058]],.12,(r,o)=>o<.4?"#27475a":"#dba33a",t(.16,-.08));let e=[],n=new an,s=new Mn;for(let r=0;r<8;r++){let o=Math.round(6.283*(r+.6)*.036/.045);for(let a=0;a<o;a++)e.push([r,a/o*6.283])}Rf(e.length,1,(r,o,a)=>{let[c,l]=e[r],A=(c+.6)*.036;n.setFromEuler(s.set(-Math.PI/2,l,0,"YXZ")),a.compose(K(-Math.sin(l)*A-.02,.75,-Math.cos(l)*A+.02),n,Gi.set(.28,.3,.16))},r=>[Jt.red,Jt.oat,Jt.oat,Jt.teal,Jt.oat,Jt.oat,Jt.red,Jt.oat][e[r][0]],i)});if(!ce&&!Le){let i=Tf.filter(g=>g.close).slice(0,16),t=[],e=K(0,0,0),n=K(0,0,0),s=K(0,0,0),r=new me,o=new It("#eef3f8"),a=new It("#cfd9c6"),c=new It("#ecd9a8"),l=new It("#e3d3b4"),A=(g,w,p,d,E,M)=>{let x=(p-g.y0)/g.h,S=Xg(g,x);t.push([r.clone().makeBasis(s,e,n).scale(Gi.setScalar(E*5.4)).setPosition(w+Math.cos(g.turn)*S,p,d+Math.sin(g.turn)*S),M])};for(let g of i){let[w,p,d]=g,E=g.K,M=Math.min(.5,d*.088),x=new It(E.c[0]),S=new It(E.c[1]),B=If.indexOf(E);if(g.y0=Ui(w,p),E.t.forEach(([m,v,I],_)=>{let b=d*v*1.02,R=d*I,T=g.y0+d*m,L=Q=>E.egg?[Math.sin(Q*3.1416)*(1+.06*Math.cos(Q*3.1416)),.5-.5*Math.cos(Q*3.1416)]:[1-Q,Q],G=E.egg?(b+R/2)*1.55:Math.hypot(b,R),W=Math.round(G/(M*.62));for(let Q=0;Q<=W+(_>2);Q++){let N=Math.min(E.egg?.985:9,(Q+.3)/W),[O,q]=L(N),[nt,ut]=L(N+.02),St=Math.max(.012*d,b*O),J=Math.max(4,Math.round(6.283*St/(M*.82)));for(let lt=0;lt<J;lt++){let vt=(lt+Q%2*.5)/J*6.283+_,Ft=Math.sin(vt),at=Math.cos(vt);e.set(Ft*(nt-O)*b,(ut-q)*R,at*(nt-O)*b).normalize(),s.set(at,0,-Ft),n.crossVectors(s,e);let Ot=N>E.f+.09*Math.sin(vt*5)+.16*Math.cos(vt-2.2),Ce=B===1?Q%4===1?a:(Q>>1)%2?x:S:B===2?(lt+Q*2)%7?x:S:B===3?(lt+Q)%3?x:S:B===4?(Ht=>Ht<1?c:Ht<2.2?S:x)(Math.abs(lt%8-4)+Math.abs(Q%8-4)-1):(Q+lt)%5?x:S;A(g,w+Ft*St,T+q*R,p+at*St,M,Ot?o:Ce)}}}),B===1)for(let m=0;m<4;m++)for(let v=0;v<6;v++){let I=(m+.5)/4*3.14,_=v/6*6.283+m,b=Math.sin(_),R=Math.cos(_),T=.035*d;e.set(b*Math.cos(I),Math.sin(I),R*Math.cos(I)).normalize(),s.set(R,0,-b),n.crossVectors(s,e),A(g,w+b*Math.sin(I)*T,g.y0+d*1.02-Math.cos(I)*T,p+R*Math.sin(I)*T,M*.8,l)}}let h=be({roughness:1}),u=h.onBeforeCompile;h.onBeforeCompile=(g,w)=>{u.call(h,g,w),g.fragmentShader=g.fragmentShader.replace("#include <lights_fragment_begin>",le.lights_fragment_begin.replace("( NUM_POINT_LIGHTS > 0 )","( 0 > 1 )"))},h.customProgramCacheKey=()=>"fir without the lamp";let f=new xn(Cs(4,2),h,t.length);t.forEach(([g,w],p)=>{f.setMatrixAt(p,g),f.setColorAt(p,hf.copy(w).multiplyScalar(.9+je(p,3)*.16))}),f.computeBoundingSphere(),ae.add(f),Af=f}var Mv=[1,-1].map(i=>{let t=new re,e=Po(.035,1.9,"#c99a5b",0,.55,0,t),n=new Gt(new Pe(.09,12,8),be({color:"#27475a"}));return n.position.y=1.5,t.add(n),t.userData.s=i,t.visible=!1,ae.add(t),t}),mf=de(54,30),ZA=new xn(ce?Cs(3,2):Cs(5,4),be({color:"#dccfcb",roughness:1,emissive:"#8f7470",emissiveIntensity:.35}),mf);ZA.frustumCulled=!1;ae.add(ZA);ks(Sr);if(Le)for(let i of[Sr,Ja])i.traverse(t=>{t.castShadow=!1});ae.add(Sr);var VA=K(1.35,5.55,pt-1.52);function xv(){let i=it.F2>0?it.limit-1-(it.F2-Ee):it.F1,t=et(kg[et(i,0,Te-1)|0]+1.75,2.55,5.48);Ja.position.y=Tt(Ja.position.y,t,.12),VA.y=Ja.position.y+.07,Sr.scale.y=(Ja.position.y+.02-1.03)/4.4}function Bv(i){let t=(e,n)=>{let s=e*e*.62;return n.set(VA.x+e*e*2.9+Math.sin(e*11-i*.7)*s,VA.y-.1+e*3.1+Math.sin(e*9-i*.55)*.22*e,VA.z+Math.cos(e*11-i*.7)*s*.8)};for(let e=0;e<mf;e++){let n=(e+i*.9%1)/mf;t(n,Se),t(Math.min(1,n+.01),we).sub(Se).normalize(),Cn.setFromUnitVectors(Ks,we),ZA.setMatrixAt(e,We.compose(Se,Cn,Gi.setScalar(Tt(.62,1.25,n)*Be(et(Math.min(n*14,(1-n)*3.2),0,1))*de(1,1.5)+.001)))}ZA.instanceMatrix.needsUpdate=!0}var Xs=new ao(new De,new rr({color:"#fff",size:.075,transparent:!0,opacity:.8,depthWrite:!1,map:(()=>{let i=document.createElement("canvas");i.width=i.height=32;let t=i.getContext("2d"),e=t.createRadialGradient(16,16,0,16,16,16);return e.addColorStop(0,"#fff"),e.addColorStop(.45,"#fffc"),e.addColorStop(1,"#fff0"),t.fillStyle=e,t.fillRect(0,0,32,32),new co(i)})()}));{let i=[];for(let t=0;t<de(700,200);t++){let e=(Js()-.5)*36,n=Js()*13-3,s=8-Js()*42;Math.abs(e)<Ke+.6&&Math.abs(s-pt)<ie+.6&&(e+=e<0?-6:6),i.push(e,n,s)}Xs.geometry.setAttribute("position",new Wt(i,3)),Xs.frustumCulled=!1,ae.add(Xs)}var Qf=new Gt(new Pe(.026,8,6),new fi({color:"#fff0b8",fog:!1}));Qf.scale.y=1.9;Qf.position.set(1.66,1.16,.67);qe.add(Qf);var ah=new sa(new so({map:Xs.material.map,color:"#ff8b34",opacity:.3,transparent:!0,blending:fo,depthWrite:!1,fog:!1}));ah.scale.setScalar(.95);ah.position.set(1.66,1.17,.67);ce||qe.add(ah);var vv=[0,1].map(i=>{let e=new ao(new De,new rr({color:"#fff4e6",size:i?.2:.11,transparent:!0,opacity:i?.13:.26,depthWrite:!1,map:Xs.material.map}));return e.geometry.setAttribute("position",new Wt(new Float32Array(21),3)),e.frustumCulled=!1,ae.add(e),e});function Cv(i){Wg.value=i,vv.forEach((t,e)=>{let n=t.geometry.attributes.position;for(let s=0;s<7;s++){let r=(i*.42+s/7)%1,o=(e+r)*.3;n.setXYZ(s,.885-o*.16+Math.sin(i*1.3+o*9)*.05*o*2,1.27+o,pt-1.32+Math.sin(i*.9+o*7)*.03)}n.needsUpdate=!0})}var cm=()=>{};if(ce){let i=new De,t=new Wt(new Float32Array(18),3);i.setAttribute("position",t),i.setIndex([0,1,2,0,2,3,0,3,4,0,4,5]);let e=new Gt(i,new fi({color:"#5f7ea8",transparent:!0,opacity:.5,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));e.frustumCulled=!1,ae.add(e);let n=-1;cm=()=>{let s=Math.max(0,it.F2>0?it.F2/(it.limit+Ee):1-Math.max(0,it.F1-Ee)/Te)*3.6,r=s*1.5,o=-s*1.15,a=Ke+.1,c=ie+.1;Math.abs(s-n)<.01||(n=s,[[-a,c],[a,c],[a+r,c+o],[a+r,-c+o],[-a+r,-c+o],[-a,-c]].forEach(([l,A],h)=>t.setXYZ(h,l,.035,pt+A)),t.needsUpdate=!0,e.visible=s>.1)}}var Mt,zs,lm=null,xi=()=>lm??Mt.currentTime;function qs(){if(Mt){Mt.state==="suspended"&&Mt.resume();return}if(!Pn.has("mute"))try{fm(new AudioContext)}catch{Mt=null}}var jA=i=>{if(!Mt.createStereoPanner)return null;let t=Mt.createStereoPanner();return t.pan.value=i,t},Ei=24e3,Lf=6.2832,gr=Math.random,tf=i=>Math.exp(-Lf*i/Ei),wf=()=>gr()*2-1,ef={},Sg=(i,t,e)=>{let n=Math.round(Ei*i),s=Math.round(Ei*.5),r=new Float32Array(n+s),o=new Float32Array(n);e(r);let a=0;for(let l=0;l<n;l++)o[l]=l<s?r[l]*Math.sin(l/s*1.5708)+r[n+l]*Math.cos(l/s*1.5708):r[l],a+=o[l]*o[l];let c=10**(t/20)/1.9/Math.sqrt(a/n);for(let l=0;l<n;l++)o[l]*=c;return o},Am={wind:()=>Sg(7,-40,i=>{let t=tf(120),e=tf(380),n=tf(190),s=0,r=0,o=0;for(let a=0;a<i.length;a++)s=s*t+wf()*(1-t),r=r*e+s*(1-e),o=o*n+r*(1-n),i[a]=r-o}),kettle:()=>Sg(11,-43,i=>{let t=.05,e=0;for(;t<i.length/Ei-.2;){e--<0&&(e=3+gr()*9,t+=.2+gr()*.5),t+=.035+gr()**2*.16;let n=230+gr()*260,s=.014+gr()*.02,r=t*Ei|0,o=.3+gr()*.7,a=0;for(let c=0;c<s*6*Ei&&r+c<i.length;c++){let l=c/Ei;a+=n*(1+l*1.5)/Ei,i[r+c]+=Math.sin(a*Lf)*Math.exp(-l/s)*Math.min(1,c/110)*o*.22}}})},hm=i=>ef[i]??(ef[i]=Am[i]());function um(i=Object.keys(Am)){let t=i.shift();t&&setTimeout(()=>{hm(t),um(i)},160)}function fm(i){Mt=i,zs=Mt.createGain(),zs.gain.value=1.9;let t=Mt.createDynamicsCompressor();t.threshold.value=-9,t.ratio.value=12,t.knee.value=6,t.attack.value=.003,t.release.value=.16,zs.connect(t).connect(Mt.destination),vo=Mt.createGain(),vo.gain.value=1.9,vo.connect(Mt.destination);let e=(g,w,p)=>{let d=Math.round(Mt.sampleRate*g),E=Mt.createBuffer(2,d,Mt.sampleRate),M=Mt.createConvolver(),x=Math.exp(-Lf*w/Mt.sampleRate),S=0;for(let m=0;m<2;m++){let v=E.getChannelData(m),I=0;for(let _=0;_<d;_++)I=I*x+wf()*(1-x),v[_]=I*Math.min(1,_/Mt.sampleRate/.008)*Math.exp(-5.5*_/d),S+=v[_]*v[_]}let B=p/Math.sqrt(S/2);for(let m=0;m<2;m++){let v=E.getChannelData(m);for(let I=0;I<d;I++)v[I]*=B}return M.normalize=!1,M.buffer=E,M.connect(vo),M};pm=e(.32,2600,.8),gm=e(.9,1500,.7);let n=Mt.createGain(),s=Mt.createGain();n.connect(zs),s.connect(vo);let r=g=>{let w=hm(g),p=Mt.createBuffer(1,w.length,Ei);return p.getChannelData(0).set(w),p},o=g=>{let w=Mt.createBufferSource(),p=Mt.createGain(),d=jA(0);w.buffer=r(g),w.loop=!0,p.gain.value=0,w.connect(p),(d?p.connect(d):p).connect(n),w.start(),sn[g]=p.gain,sn[g+"Pan"]=d==null?void 0:d.pan};sn={now:{},beds:[n.gain,s.gain]},o("kettle");for(let g of["fire","purr","yarn"]){let w=Mt.createGain(),p=jA(0);w.gain.value=0,(p?w.connect(p):w).connect(s),sn[g]=w.gain,sn[g+"Pan"]=p==null?void 0:p.pan,nf[g]=w}dm=yv().then(g=>{oc=g;for(let w in nf){let p=Mt.createBufferSource(),d=Mt.createGain(),[E,M]=fc[w];p.buffer=oc,p.loop=!0,p.loopStart=E,p.loopEnd=E+M,d.gain.value=mm[w],p.connect(d).connect(nf[w]),p.start(0,E)}},()=>{});let a=Mt.createBufferSource(),c=Mt.createGain(),l=Mt.createBiquadFilter(),A=Mt.createBiquadFilter(),h=Mt.createGain(),u=Mt.createGain();a.buffer=r("wind"),a.loop=!0,l.type=A.type="lowpass",l.frequency.value=640,l.Q.value=.4,A.frequency.value=5e3,A.Q.value=.3,c.gain.value=.72,h.gain.value=1;let f=Mt.createBiquadFilter();f.type="highpass",f.frequency.value=340,f.Q.value=.6,a.connect(f).connect(l).connect(c).connect(A).connect(h).connect(u).connect(n),a.start(),sn.lull=u.gain;for(let[g,w,p]of[[.061,.3,130],[.137,.17,70],[.023,.16,60]]){let d=Mt.createOscillator(),E=Mt.createGain(),M=Mt.createGain();d.frequency.value=g,E.gain.value=w,M.gain.value=p,d.connect(E).connect(c.gain),d.connect(M).connect(l.frequency),d.start()}sn.wind=h.gain,sn.walls=A.frequency,Ef=Mt.createBuffer(1,Ei,Ei);{let g=Ef.getChannelData(0);for(let w=0;w<Ei;w++)g[w]=wf()}}var sn=null,Ef=null,oc=null,dm=null,vo=null,pm=null,gm=null,si={snow:.052,wool:.1,puff:.034,tap:.05,mew:.1,flap:.07},nf={},mm={fire:.15,purr:.15,yarn:.09},fc={fire:[.14,8.5],purr:[8.86,4],yarn:[13.08,11.5],snow0:[24.72,.52],snow1:[25.3,.52],snow2:[25.88,.52],snow3:[26.46,.52],snow4:[27.04,.52],snow5:[27.62,.52],snow6:[28.2,.52],snow7:[28.78,.52],snow8:[29.36,.52],snow9:[29.94,.52],snow10:[30.52,.52],wool0:[31.1,.44],wool1:[31.6,.44],wool2:[32.1,.44],wool3:[32.6,.44],wool4:[33.1,.44],wool5:[33.6,.44],wool6:[34.1,.44],wool7:[34.6,.44],tap0:[35.1,.172],tap1:[35.332,.172],tap2:[35.564,.172],tap3:[35.796,.172],tap4:[36.028,.172],tap5:[36.26,.172],tap6:[36.492,.172],tap7:[36.724,.172],tap8:[36.956,.172],tap9:[37.188,.172],mew0:[37.42,.6128],mew1:[38.0928,.6071],mew2:[38.7599,.5759],flap0:[39.3957,.75],flap1:[40.2058,.75],flap2:[41.0157,.75]},yv=async()=>{let i=window.__recordings??await(await fetch(new URL("sound.mp3",document.baseURI))).arrayBuffer();return new Promise((t,e)=>Mt.decodeAudioData(typeof i=="string"?Es(i,Uint8Array).buffer:i.slice(0),t,e))},Jn=(i,t)=>{let e=Ae.xr.isPresenting?dc():Y.yaw,n=i-ct.x,s=t-ct.z;return et((n*Math.cos(e)-s*Math.sin(e))/(Math.hypot(n,s)+.6),-1,1)*.75},Hi=(i,t)=>{let e=sn.now;sn[i]&&(e[i]!==void 0&&Math.abs(e[i]-t)<Math.max(.004,Math.abs(e[i])*.02)||(e[i]=t,sn[i].setTargetAtTime(t,xi(),.3)))};function Cr(i,t,e,n=0,s=0,r=.01,o=.8){let a=Mt.createBufferSource(),c=Mt.createBiquadFilter(),l=Mt.createGain(),A=jA(s),h=xi()+n;a.buffer=Ef,c.type=o<0?"lowpass":"bandpass",c.frequency.setValueAtTime(i,h),c.frequency.exponentialRampToValueAtTime(i*.6,h+r+e),c.Q.value=Math.abs(o),l.gain.setValueAtTime(0,h),l.gain.linearRampToValueAtTime(t,h+r),l.gain.exponentialRampToValueAtTime(3e-4,h+r+e),a.connect(c).connect(l),(A?l.connect(A):l).connect(zs),a.start(h,Math.random()*.7),a.stop(h+r+e+.01)}var Qn=(i,t,e=0)=>{let n=xr("wool")||"wool"+(Math.random()*Wa.wool|0);os(n,si.wool*i,t,e,.82*Br(),.7)};function sf(i,t){if(oc)for(let e=0;e<9;e++)os("wool"+(Math.random()*Wa.wool|0),si.wool*i*(.5+e*.07),t,.5*(1-(1-e/9)**1.6),1.15+e*.1,.5)}function Sv(i){let t=xi();for(let[e,n,s]of[[92,.11,.24],[171,.06,.13],[318,.034,.08]]){let r=Mt.createOscillator(),o=Mt.createGain();r.frequency.setValueAtTime(e*1.25,t),r.frequency.exponentialRampToValueAtTime(e,t+.04),o.gain.setValueAtTime(0,t),o.gain.linearRampToValueAtTime(n,t+.004),o.gain.exponentialRampToValueAtTime(4e-4,t+s),r.connect(o).connect(zs),r.start(t),r.stop(t+s+.02)}Cr(520,.07,.09,0,i,.003,.7),Qn(1.1,i,.02),vr(1.7,i,.13),vr(1.1,i,.2)}var rf=0;function wm(i){let t=.8+Math.random()*.4,e=(rf=1-rf)*.16-.08;if(i==="snow"){let n=rf?xr("snow"):null;n?os(n,si.snow*t,e,0,Br(),.25):Cr(430*t,si.puff*t,.16,0,e,.05,.7)}else if(i==="wool"){let n=xr("wool");n?os(n,si.wool*t,e,0,Br(),.5):Cr(300*t,si.puff*t,.14,0,e,.05,.6)}else{let n=xr("wool");n&&os(n,si.wool*.7*t,e,0,.88*Br(),.8),Cr(260*t,.05*t,.13,0,e,.05,-.6)}}document.addEventListener("visibilitychange",()=>{!Mt||Mt.startRendering||Ae.xr.isPresenting||(document.hidden?Mt.suspend():Mt.resume())});window.__sound={loud:mm,vol:si,cuts:fc,play:(i,t,e,n)=>os(i,t,e,0,1,n),note:(i,t,e)=>kn(i,t,e),step:i=>wm(i),puff:()=>Cr(430,si.puff,.16,0,0,.05,.7),level:(i,t)=>{sn.now={},Hi(i,t)},inn:i=>{Y.inn=i},start:(i,t=48e3)=>(fm(new OfflineAudioContext(2,Math.ceil(i*t),t)),dm),at:i=>lm=i,only:i=>{for(let t of["wind","fire","purr","kettle","yarn"])sn[t].value=t===i?1:0},end:async()=>{let i=await Mt.startRendering(),t=new Int16Array(i.length*2),e=0;for(let r=0;r<2;r++){let o=i.getChannelData(r);for(let a=0;a<o.length;a++)e=Math.max(e,Math.abs(o[a])),t[a*2+r]=et(o[a],-1,1)*32767}let n="",s=new Uint8Array(t.buffer);for(let r=0;r<s.length;r+=32768)n+=String.fromCharCode(...s.subarray(r,r+32768));return{peak:e,pcm:btoa(n)}}};var JA=0,za=0;function _v(i){if(!Mt)return;let t=it.F2>0,e=t?wn[et(it.limit-1-(it.F2-Ee),0,Te-1)|0].p:null,n=Vt[et(To(),0,Vt.length-1)|0];if(!n||it.rate<40){if(Hi("yarn",0),it.held&&Ni(ct.z)<1&&ct.z<-1&&ct.z>-ne+1&&i>za){if(za){let l=Math.random()-.5;Qn(2+Math.random(),l),Math.random()<.6&&vr(1.8,-l,.5+Math.random()*.4)}za=i+(za?.55+Math.random()*.7:.3)}return}za=0,!t&&i>(sf.at||0)&&(sf(.95,Jn(0,pt)),sf.at=i+1.9+Math.random()*.9);let s=e?e.x:n.x,r=e?e.z:n.z,o=Math.hypot(s-ct.x,r-ct.z),a=et(it.rate/300,.3,1)/(1+(o/3.4)**2)*(t?.4*et(1-it.F2/(it.limit+Ee)/.38,0,1):1),c=Jn(s,r);if(Hi("yarn",a),Hi("yarnPan",c),!(t||i<JA)){if(JA&&a>.1){let l=.8+Math.random()*.5;vr(a*l,c),Math.random()<.25&&vr(a*l*.5,c,.16+Math.random()*.16)}JA=i+3.2+Math.random()*4.5}}var Y={x:-.35,z:3.9,yaw:0,pitch:0,inn:0},qn={},Vs={x:0,y:0},ct=K();ee.position.set(Y.x,0,Y.z);var Zn=0;function $A(i,t){let e=1e9,n=0;for(let s=Math.max(0,Zn-30);s<Math.min(Vt.length,Zn+30);s++){let r=Vt[s],o=(r.x-i)**2+(r.z-t)**2;o<e&&(e=o,n=s)}return[n,Math.sqrt(e)]}var To=()=>et((it.F1-Ee)/Vn,0,Vt.length);function Mf(i,t){if(t>0)return Math.abs(i)<6&&t<9&&!(Math.hypot(i-.62,t-.75)<.28);if(t>-ne){if(!it.held||it.F2>1)return!1;let[r,o]=$A(i,t);return o<.78&&r<To()-3}if(Math.abs(i)>7||t<pt-6)return!1;let e=Math.abs(i),n=t-pt;return!((Math.abs(e-Ke)<.65&&Math.abs(n)<ie+.65||Math.abs(Math.abs(n)-ie)<.65&&e<Ke+.65)&&!(n>0&&e<.45)||e<Ke&&Math.abs(n)<ie&&(i<-.85&&n<.2||i>.75&&n<-.85||i>.85&&n>.2))}function Dv(i,t){let e=ee.position,n=ct.x,s=ct.z,r=(a,c)=>Mf(n+a,s+c)&&(e.x+=a,e.z+=c,!0),o=Math.hypot(i,t);if(Mf(n,s))Y.ok=[n,s];else if(Y.ok&&Ae.xr.isPresenting){let a=Y.ok[0]-n,c=Y.ok[1]-s,l=Math.hypot(a,c)||1;e.x+=a/l*Math.min(o,l),e.z+=c/l*Math.min(o,l);return}if(!r(i,t)){if(t<0&&s>-.1&&s<.6&&it.held&&Vt.length){let a=Vt.find(c=>c.z<s-.25);if(a&&Math.abs(a.x-n)>.05&&Math.abs(a.x-n)<2.5&&r(Math.sign(a.x-n)*Math.min(o,Math.abs(a.x-n)),0))return}if(s<.4&&s>-ne-.2&&it.held){let a=Vt[Math.min($A(n,s)[0]+(t<0?3:-3),Vt.length-1)]??Vt[0];if(a){let c=a.x-n,l=a.z-s,A=Math.hypot(c,l)||1;if(c*i+l*t>0&&r(c/A*o*.8,l/A*o*.8))return;let h=Vt[$A(n,s)[0]],u=-Math.sin(h.h),f=-Math.cos(h.h),g=i*u+t*f,w=h.x-n,p=h.z-s,d=Math.hypot(w,p)||1;if(Math.abs(g)>o*.15&&r(u*g*.85+w/d*o*.35,f*g*.85+p/d*o*.35))return}}Math.abs(s-pt-ie)<.8&&Math.abs(n)>.2&&Math.abs(n)<1.3&&r(-Math.sign(n)*o*.8,0)||r(0,t)||r(i,0)}}var Wn=K(),_g={x:-.35,z:3.9},Em=()=>innerWidth<innerHeight&&!Ae.xr.isPresenting?-.1:0;Y.yaw=Em();Y.aim=!0;var dc=()=>(Rt.getWorldDirection(Wn),Math.atan2(-Wn.x,-Wn.z));function Mm(i){let t=ee.position,e=t.x-ct.x,n=t.z-ct.z,s=Math.cos(i),r=Math.sin(i);ee.rotation.y+=i,t.x=ct.x+e*s+n*r,t.z=ct.z-e*r+n*s}function xm(i,t,e){Ae.xr.isPresenting?(Mm(e-dc()),ee.position.x+=i-ct.x,ee.position.z+=t-ct.z):(ee.position.x=i,ee.position.z=t,Y.yaw=e,Y.pitch=0),ct.x=i,ct.z=t,Y.ok=null}var xo=0,wi=null;function ch(){!Y.end||wi===ac||(wi=ac)}var oe={on:!1,done:!1,t:0,inn:1,hop:0,p:K(),p0:K(),q0:new an,way:null,aim:K()},Hf=matchMedia("(prefers-reduced-motion: reduce)").matches,Iv=new mn,xf=K(0,1.62,pt+1.2),bv=K(0,1.05,pt-3);function Tv(){!Le&&!Mi&&am(),Rt.updateWorldMatrix(!0,!1),Rt.getWorldPosition(oe.p0),Rt.getWorldQuaternion(oe.q0),Object.assign(oe,{on:!0,done:!0,t:0,inn:Y.inn,hop:0});let i=Rt.aspect<1,t=At.state?i?K(.9,1.7,pt+9.6):K(2.4,1.8,pt+8.4):i?K(2.6,.6,tn.z+3.9):K(2.2,.4,tn.z+3.6);oe.aim.copy(At.state?K(.15,i?1.1:1.35,pt):i?K(2.2,-.2,pt):K(3.2,-1.25,pt)),oe.way=new Ti([xf,K(0,1.64,pt+ie+.9),K(t.x*.12,1.7,pt+ie+2.6),K(t.x*.5,Tt(1.8,t.y,.5),Tt(pt+ie+2.6,t.z,.5)),t],!1,"centripetal")}function Rv(i){let t=oe,e=t.t+=i,n=Be(et(e/2.6,0,1));t.way.getPointAt(Be(et((e-1.8)/11,0,1)),t.p).sub(xf),Se.lerpVectors(t.p0,xf,n),t.p.add(Se),Iv.position.copy(t.p),we.lerpVectors(bv,t.aim,Be(et((e-3.5)/8,0,1))),We.lookAt(t.p,we,Ks),Cn.setFromRotationMatrix(We),Rt.quaternion.slerpQuaternions(t.q0,Cn,n),Rt.position.copy(t.p).sub(ee.position),t.inn=Tt(t.inn,et(1.6-Math.max(Math.abs(t.p.x)-1.2,Math.abs(t.p.z-pt)-1.2),0,1),Math.min(1,i*2)),t.hop=et(t.hop+(Bs===1&&t.p.z>pt+ie+2?i/1.1:0),0,1)}var Bm=()=>{oe.on&&!wi&&(wi=()=>{oe.on=!1})};function ac(){Object.assign(it,{F1:0,F2:0,held:!1,rate:0,limit:Te}),Vt.length=0,Oe=0,Zn=0,Io=!0,Fo.visible=uc.visible=!0,ve("#t").style.opacity=1,Object.assign(At,{mode:"",hop:null,row:0,call:0,state:0,t:0,sit:0,still:0}),At.g.position.copy(tn),At.g.rotation.set(0,-.7,0),Bs=0,JA=0,Object.assign(Y,{home:!1,homeT:0,end:!1,last:null,inn:0}),xm(_g.x,_g.z,Em()),Y.aim=!0,Y.back=!1,oe.on=oe.done=!1,ee.position.y=0}var Bf=()=>!it.held&&!bt.open&&!jt.gust&&Math.hypot(ct.x-.62,ct.z-.75)<2.6;function lh(){return Bf()?(it.held=!0,Fo.visible=uc.visible=!1,ve("#t").style.opacity=0,!0):!1}addEventListener("keydown",i=>{qn[i.code]=1,qs(),Y.end&&(i.code==="Enter"||i.code==="KeyR")?(i.preventDefault(),ch()):(i.code==="KeyE"||i.code==="Space"||i.code==="Enter")&&lh(),/^Arrow|Space/.test(i.code)&&i.preventDefault()});var bt={asked:!1,can:!1,open:!1,k:0,thing:null,work:null,busy:!1},Ah=ve("#k"),Uf=[.42,0,0],Pv=["1","2","3","4","5"],qa=(i,t,e="")=>{Ah.dataset.s=i,ve("#k p").textContent=t,ve("#k small").textContent=e};function Fv(){bt.asked=!0,!(ce||location.protocol==="file:"||!window.Worker||!window.OffscreenCanvas||!window.WebAssembly||!window.createImageBitmap)&&fetch(new URL("keepsake/find.onnx",document.baseURI),{method:"HEAD"}).then(i=>{i.ok&&(bt.can=!0,Qv())},()=>{})}var Qv=()=>{bt.can&&(ve("#e .y").style.display="inline-block")},Lv=()=>{let i=bt.can&&!it.held&&!bt.open&&!jt.gust&&!Ae.xr.isPresenting;i!==bt.offered&&(bt.offered=i,ve("#y").style.display=i?"block":"none")};function vf(){if(!(bt.open||jt.gust||!(Y.end||!it.held)||Ae.xr.isPresenting)){bt.open=!0,document.body.classList.add("keep"),oe.on&&Bm();for(let i in qn)qn[i]=0;if(!ve("#k .r").children.length)for(let i of Pv){let t=document.createElement("button"),e=new URL("keepsake/"+i+".jpg",document.baseURI).href;t.style.backgroundImage=`url(${e})`,t.setAttribute("aria-label","Museum photograph "+i),t.onclick=()=>Of(fetch(e).then(n=>n.blob())),ve("#k .r").append(t)}Nf()}}var Nf=(i,t)=>{vm(null),ve("#k .h").classList.toggle("on",!!t),qa("pick",i||(Y.end?"There is wool left. Show me something you love.":"Show me something you love."),"Your picture never leaves this device."+(bt.work?"":" The first time loads 23 MB.")+(Le?"":" You can also drop one here.")),ve("#k .f").textContent="Choose a picture",ve("#k .n").textContent="Not now"},cc={on:!1,t:0,at:0,got:[],now:"",cell:0},Hv={cut:1,depth:1,wool:1};function vm(i){if(cc.on=!!i,ve("#k .v").classList.toggle("on",!!i),!i)return;let t=230/Math.max(i.width,i.height),e=Math.max(8,Math.round(i.width*t)),n=Math.max(8,Math.round(i.height*t)),s=[...document.querySelectorAll("#k .v canvas")].map(r=>(r.width=e,r.height=n,r.getContext("2d",{willReadFrequently:!0})));s[0].drawImage(i,0,0,e,n),s[1].globalAlpha=.45,s[1].drawImage(i,0,0,e,n),s[1].globalAlpha=1,ve("#k .w").textContent="",Object.assign(cc,{c:s,w:e,h:n,d:s[0].getImageData(0,0,e,n).data,t:0,at:0,got:[],now:"",cell:0,balls:0}),[1,2].forEach(r=>ve(`#k .v figure:nth-child(${r+1})`).classList.remove("in"))}var QA=(i,t)=>cc.got.push([i,t]);function Uv(i){if(!cc.on||!bt.busy)return;let t=cc,{c:e,w:n,h:s}=t;if(t.t+=i,t.at+=i,(!t.now||t.at>=Hv[t.now])&&t.got.length){let[o,a]=t.got.shift();if(o==="done")return a();if(t.now=o,t.at=0,t.x=a,Mt&&ln(An({cut:64,depth:67,wool:72}[o]),0,.45),o==="cut"){t.cut=a,t.edge=[];for(let c=1;c<a.h-1;c++)for(let l=1;l<a.w-1;l++){let A=(h,u)=>a.d[(u*a.w+h)*4+3]>127;A(l,c)&&!(A(l-1,c)&&A(l+1,c)&&A(l,c-1)&&A(l,c+1))&&t.edge.push(l,c)}ve("#k .v figure:nth-child(2)").classList.add("in")}o==="depth"&&ve("#k .v figure:nth-child(3)").classList.add("in"),qa("work",{cut:"This is it. The rest can go.",depth:"And how round is it? I have to guess.",wool:`${Nv[a.length]||a.length} ${a.length===1?"wool":"wools"} will do. Needles!`}[o]),ve("#k .b i").style.width={cut:"91%",depth:"95%",wool:"100%"}[o]}let r=et(t.at/.7,0,1);if(t.now)if(t.now==="cut"){let o=t.cut,a=e[1].createImageData(o.w,o.h),c=a.data,l=1-r*r;for(let h=0;h<c.length;h+=4){let u=o.d[h+3]/255,f=u+(1-u)*l*.8;c[h]=28+(o.d[h]-28)*f,c[h+1]=43+(o.d[h+1]-43)*f,c[h+2]=49+(o.d[h+2]-49)*f,c[h+3]=255}(o.w!==n||o.h!==s)&&(e[1].canvas.width=o.w,e[1].canvas.height=o.h),e[1].putImageData(a,0,0),e[1].fillStyle="#ffd76a";let A=o.h*(1-r*1.02);for(let h=0;h<t.edge.length;h+=2)t.edge[h+1]>A&&e[1].fillRect(t.edge[h]-1,t.edge[h+1]-1,2.6,2.6)}else if(t.now==="depth"){let o=t.cut,a=e[2].createImageData(o.w,o.h),c=a.data,l=t.x,A=o.w;for(let h=0;h<l.length;h++){let u=l[h]>.03,f=Math.min(l[h],r*1.02),g=l[h]>r*1.02,w=g?0:((l[h-2]||0)-(l[h+2]||0))*7,p=g?0:((l[h-2*A]||0)-(l[h+2*A]||0))*7,d=et((.72+w*-.35+p*-.6)/Math.hypot(1,w,p)*1.32,.25,1.12),E=f<.96&&f*8%1<.1&&f>.08;for(let M=0;M<3;M++)c[h*4+M]=u?Tt([38,84,112][M],[255,226,160][M],f*f)*d*(E?.7:1):[28,43,49][M];c[h*4+3]=255}e[2].canvas.width=o.w,e[2].canvas.height=o.h,e[2].putImageData(a,0,0)}else for(let o=Math.ceil(et(t.at/.55,0,1)*t.x.length);t.balls<o;t.balls++){let[a,c,l]=t.x[t.balls],A=document.createElement("i");A.style.color=`rgb(${a},${c},${l})`,ve("#k .w").append(A),Mt&&vr(.5,0,.02)}else{let c=Math.floor(n/8),l=Math.floor(s/6),A=Math.floor(c*l*(1-Math.exp(-t.t/5))),h=e[1],u=t.d;for(h.lineCap="round",h.lineWidth=4.1;t.cell<A;t.cell++){let f=t.cell%c,g=l-1-(t.cell/c|0),w=f*8+8/2+(n-c*8)/2,p=g*6+6/2,d=(Math.min(s-1,p|0)*n+Math.min(n-1,w|0))*4;h.fillStyle=`rgb(${u[d]*.55|0},${u[d+1]*.55|0},${u[d+2]*.55|0})`,h.fillRect(w-8/2,p-6/2,8,6),h.strokeStyle=`rgb(${u[d]},${u[d+1]},${u[d+2]})`,h.beginPath(),h.moveTo(w-2.6,p-2.4),h.lineTo(w,p+2),h.lineTo(w+2.6,p-2.4),h.stroke()}}}var Nv=["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine"];function lc(){bt.open=!1,document.body.classList.remove("keep"),Y.used=$e}async function Cm(i){if(bt.work)return bt.work;let t=await fetch(i+"work.js");if(!t.ok)throw 0;let e=URL.createObjectURL(new Blob([await t.text()],{type:"text/javascript"}));return bt.work??(bt.work=new Worker(e))}async function Of(i){if(qs(),Mt&&(Qn(1.2,0),ln(An(67),0,.8),ln(An(72),.14,.8)),bt.busy)return;bt.busy=!0,Y.end&&(wi=ac);let t=ve("#k .b i");t.style.width="0",qa("work","Finding my glasses\u2026");let e=(l,A)=>{bt.busy=!1,Nf(l,A)},n;try{n=await createImageBitmap(await i)}catch{return e("I cannot open that one. Try a photo, JPG or PNG.")}vm(n);let s=new URL("keepsake/",document.baseURI).href;try{await Cm(s)}catch{return e("My needles did not arrive. Please try again.")}let r=bt.work,o=0,a=()=>{clearTimeout(o),o=setTimeout(()=>{r.terminate(),bt.work=null,e("That took too long on this device. The others are still here.")},9e4)},c=()=>clearTimeout(o);a(),r.onerror=()=>{c(),r.terminate(),bt.work=null,e("My needles did not arrive. Please try again.")},r.onmessage=({data:l})=>{if(a(),l.load!==void 0){t.style.width=l.load*82+"%";return}if(l.seen&&QA("cut",l.seen),l.depth)return QA("depth",l.depth);if(l.wool)return QA("wool",l.wool);if(l.step){l.step==="look"&&(t.style.width="88%",qa("work","Looking at it closely\u2026"));return}if(c(),l.error)return r.onerror();if(l.done.fail)return e("This one won\u2019t knit well. Try it from the side, with one thing in the picture.",!0);QA("done",()=>{bt.busy=!1,Cf(l.done),qa("done","Yours, row by row."),ve("#k .f").textContent="Another picture",ve("#k .n").textContent="Done"})},r.postMessage({pic:n,from:s,opt:Le||Mi?{rows:64,size:.43,grid:116,fine:288}:{rows:76,size:.43,grid:138,fine:320}},[n])}function Ov(i){let t=new re,e=new xn(Mi||Le?Cs(4,2):Cs(5,3),Mg(as),i.p.length),n=K(),s=K(),r=K(),o=new It,a=i.dye.map(d=>new It().setRGB(d[0]/255,d[1]/255,d[2]/255,fn));i.p.forEach((d,E)=>{s.set(...i.u[E]),r.set(...i.n[E]),n.crossVectors(s,r).normalize(),s.crossVectors(r,n),e.setMatrixAt(E,We.makeBasis(n,s,r).scale(Gi.setScalar(i.s)).setPosition(d[0],d[1],d[2])),e.setColorAt(E,o.copy(a[i.c[E]]).multiplyScalar(.95+je(E,7)*.1))});let c=new De,l=Float32Array.from(i.core.v.flat()),A=l.length/3,h=[],u=new Float32Array(A*3),f=(d,E)=>{let M=new Float32Array(d.attributes.position.count*3);for(let x=0;x<M.length;x+=3)E.toArray(M,x);d.setAttribute("color",new Ne(M,3)),d.deleteAttribute("uv"),h.push(d)};i.core.c.forEach((d,E)=>o.copy(a[d]).multiplyScalar(.62).toArray(u,E*3)),c.setAttribute("position",new Ne(l,3)),c.setAttribute("color",new Ne(u,3)),c.setIndex(new Ne((A>65535?Uint32Array:Uint16Array).from(i.core.f.flat()),1)),c.computeVertexNormals(),h.push(c);for(let[d,E,M]of i.eyes)f(new Pe(M,16,12).translate(d[0],d[1],d[2]),new It("#14181a")),f(new Pe(M*.27,8,6).translate(d[0]+E[0]*M*.78-M*.3,d[1]+E[1]*M*.78+M*.42,d[2]+E[2]*M*.78),new It("#fff"));if(i.nose){let[d,E,M]=i.nose;f(new Pe(M,16,12).scale(1.15,.8,.8).rotateY(Math.atan2(E[0],E[2])).translate(d[0],d[1],d[2]),new It("#1d1716"))}let g=new Gt(fr(h),Mg($g));e.receiveShadow=!0,e.computeBoundingSphere(),WA.bend.value.set(0,0,0),t.add(e,g);let w=Math.max(...i.p.map(d=>Math.abs(d[0])))*2,p=new Gt(new Zi(1,1).rotateX(-Math.PI/2),new fi({map:Xs.material.map,color:"#1a0d06",transparent:!0,opacity:.55,depthWrite:!1}));return p.scale.set(w*1.25,1,.2),p.position.y=.0025,t.add(p),t.userData={im:e,fill:g,foot:p,wide:w,rows:i.r,tall:i.core.l,high:Math.max(...i.p.map(d=>d[1])),place:i.p,kind:i.c,wools:a},t}var ym=5.2,th=null;function Gv(){let i=new re,t=new re,e=be({color:"#c23a2c",roughness:1});for(let a=0;a<9;a++){let c=new Gt(new ji(.047-a%3*.003,.0085,6,26),e);c.rotation.set(a*1.13,a*2.4,a*.7),t.add(c)}t.add(new Gt(new Pe(.046,14,10),e));let n=40,s=new gs(new Ti([K(0,0,0),K(0,1,0)]),n,.0042,6),r=new Gt(s,e);r.frustumCulled=!1;let o=[1,-1].map(a=>{let c=new re;return c.add(new Gt(new di(.0034,.0034,.17,7).translate(0,.075,0),be({color:"#c99a5b",roughness:.7})),new Gt(new Pe(.0085,10,8).translate(0,.162,0),be({color:"#27475a"}))),c.userData.s=a,i.add(c),c});return i.add(t,r),cs.add(i),th={g:i,ball:t,mat:e,line:r,pins:o,n,at:K(),a:K(),b:K(),c:K(),to:K(),turn:0,had:0}}function Dg(i,t){let e=th||Gv(),n=i.userData,s=t>0&&t<n.n,r=t/n.n,o=Tt(1,.5,r);if(!s&&e.had===t){e.line.visible=!1;for(let w of e.pins)w.visible=!1;return}let a=Math.max(Uf[0]+n.wide/2+.07,.56);e.ball.position.set(Math.min(a,.7),.05*o,.07),e.ball.scale.setScalar(o),e.turn+=(t-e.had)*.02,e.had=t,e.ball.rotation.set(e.turn*.3,e.turn,0),e.g.visible=!0,e.line.visible=s;for(let w of e.pins)w.visible=s;if(!s)return;e.at.fromArray(n.place[t]),i.localToWorld(e.at),cs.worldToLocal(e.at),(!e.to.lengthSq()||e.to.distanceTo(e.at)>.6)&&e.to.copy(e.at),e.to.lerp(e.at,.3),e.mat.color.lerp(n.wools[n.kind[t]],.12),e.a.copy(e.ball.position),e.a.y+=.05*o,e.a.x+=.02*Math.sin(e.turn*2),e.b.copy(e.at);let c=e.a.distanceTo(e.b),l=e.line.geometry,A=l.attributes.position,h=l.attributes.normal,u=7,f=0,g=.05+.02*Math.sin($e*5);for(let w=0;w<=e.n;w++){let p=w/e.n,d=4*p*(1-p),E=(x,S)=>S.set(Tt(e.a.x,e.b.x,x)+Math.sin(x*9-$e*7)*.006*4*x*(1-x),Tt(e.a.y,e.b.y,x)-g*4*x*(1-x)*Math.min(1,c*3)+.05*Math.sin(Math.PI*x)*(1-x),Tt(e.a.z,e.b.z+.012,x)+.05*4*x*(1-x));E(p,Se),E(Math.min(1,p+.01),we),p>.99&&we.copy(e.b),we.sub(Se).normalize(),e.c.set(-we.y,we.x,0).normalize(),Cn.setFromAxisAngle(we,0);let M=K(0,0,0).crossVectors(we,e.c);Se.y<.006&&(Se.y=.006);for(let x=0;x<u;x++,f++){let S=x/6*6.283,B=Math.cos(S),m=-Math.sin(S);h.setXYZ(f,e.c.x*B+M.x*m,e.c.y*B+M.y*m,e.c.z*B+M.z*m),A.setXYZ(f,Se.x+h.getX(f)*.0042,Se.y+h.getY(f)*.0042,Se.z+h.getZ(f)*.0042)}}A.needsUpdate=h.needsUpdate=!0;for(let w of e.pins){let p=w.userData.s;w.position.copy(e.to),w.position.z+=.014,w.rotation.set(.62+.1*Math.sin($e*15+p),0,-p*(.72+.13*Math.sin($e*15+p*1.6)))}}function kv({kind:i,wools:t}){let e=t.map(()=>0);for(let r of i)e[r]++;let n=(r,o)=>Math.hypot(r.r**.45-o.r**.45,r.g**.45-o.g**.45,r.b**.45-o.b**.45),s=[];for(let r=0;r<3;r++){let o=null,a=0;t.forEach((c,l)=>{let A=Math.sqrt(e[l])*Math.min(...(r?s:[Jt.red,Jt.navy]).map(h=>n(c,h)),.35);A>a&&e[l]>i.length*.02&&(a=A,o=c)}),s.push(o||s[0]||t[0])}return s}function Cf(i){if(bt.thing){let s=bt.thing;s.removeFromParent(),s.userData.im.geometry.dispose(),s.userData.im.dispose(),s.userData.fill.geometry.dispose(),s.userData.foot.geometry.dispose(),s.userData.foot.material.dispose(),jt.on=!1,vs.splice(vs.indexOf(s),1),yn.splice(yn.indexOf(s.userData.im),1)}let t=Ov(i),{im:e,fill:n}=t.userData;return e.count=0,n.visible=!1,t.position.set(...Uf),t.rotation.y=-.12,cs.add(t),Object.assign(t.userData,{n:i.p.length,i:6,born:$e+.5}),vs.push(t),yn.push(e),bt.thing=t,jt.wool=kv(t.userData),t}var zv=K(.42,1.26,pt-.62),Vv=K(.3,.74,pt-2),yf=K(.36,1.12,pt-1.12),Sm=K(.38,.5,pt-2);function Jv(i,t,e){if(t){bt.open&&lc(),bt.k=0;return}bt.open&&(Y.used=$e),e>.05&&!bt.busy&&bt.open&&lc(),bt.k=et(bt.k+(bt.open&&!oe.on?i:-i)/(Math.abs(ct.z-pt)>4?1.8:1.1),0,1);let n=Be(bt.k);if(oe.on||!n)return;bt.near=et((bt.near||0)+(Ah.dataset.s==="done"?i:-i)/1.6,0,1);let s=Be(bt.near);Se.copy(zv).lerp(yf,s),Rt.aspect<1&&(Se.z+=Tt(.5,.3,s)),We.lookAt(Se,we.copy(Vv).lerp(Sm,s),Ks),Cn.setFromRotationMatrix(We),Rt.quaternion.slerp(Cn,n),Se.sub(ee.position),Rt.position.lerp(Se,n)}function Yv(i){if(i>.05&&jt.gust>.8){Ff();return}sm(jt.gust),We.lookAt(Fn.eye,Fn.to,Ks),Cn.setFromRotationMatrix(We),Rt.quaternion.copy(Cn),Rt.position.copy(Fn.eye).sub(ee.position)}{let i=e=>document.body.classList.toggle("over",e&&bt.open&&!bt.busy),t=0;addEventListener("dragover",e=>{e.preventDefault(),clearTimeout(t),bt.open||vf(),i(!0)}),addEventListener("dragleave",()=>{clearTimeout(t),t=setTimeout(i,120,!1)}),addEventListener("drop",e=>{e.preventDefault(),i(!1);let n=e.dataTransfer.files[0];n&&(Y.end||!it.held)&&(qs(),vf(),Of(n))})}for(let i of["#e .y","#y"])ve(i).addEventListener("click",()=>{qs(),vf()});ve("#k .n").addEventListener("click",lc);ve("#k .f").addEventListener("click",()=>{if(Ah.dataset.s==="done")return Nf();ve("#k input").click();let i=new URL("keepsake/",document.baseURI).href;Cm(i).then(t=>{bt.busy||t.postMessage({from:i})},()=>{})});ve("#k input").addEventListener("change",i=>{let t=i.target.files[0];i.target.value="",t&&Of(t)});ve("#e button").addEventListener("click",()=>{qs(),ch()});addEventListener("keyup",i=>qn[i.code]=0);addEventListener("blur",()=>{for(let i in qn)qn[i]=0});var zn=null;ja.addEventListener("pointerdown",i=>{qs(),zn={id:i.pointerId,x:i.clientX,y:i.clientY,d:0},ja.setPointerCapture(i.pointerId)});ja.addEventListener("pointermove",i=>{if(!zn||zn.id!==i.pointerId)return;let t=i.clientX-zn.x,e=i.clientY-zn.y;zn.x=i.clientX,zn.y=i.clientY,zn.d+=Math.abs(t)+Math.abs(e),Y.yaw+=t*.0036,Y.pitch=et(Y.pitch+e*.0024,-1.15,.6),Y.looked=performance.now(),zn.d>8&&(Y.aim=!1)});ja.addEventListener("pointerup",()=>{zn&&zn.d<9&&lh(),zn=null});ja.addEventListener("pointercancel",()=>zn=null);var Ac=ve("#s"),_m=ve("#s i"),eh=null,Dm=i=>{let t=Ac.getBoundingClientRect(),e=(i.clientX-t.left)/56-1,n=(i.clientY-t.top)/56-1,s=Math.max(1,Math.hypot(e,n));Vs.x=e/s,Vs.y=n/s,_m.style.transform=`translate(${Vs.x*34}px,${Vs.y*34}px)`};Ac.addEventListener("pointerdown",i=>{qs(),eh=i.pointerId,Ac.setPointerCapture(eh),Dm(i)});Ac.addEventListener("pointermove",i=>{i.pointerId===eh&&Dm(i)});for(let i of["pointerup","pointercancel"])Ac.addEventListener(i,()=>{eh=null,Vs.x=Vs.y=0,_m.style.transform=""});navigator.xr&&navigator.xr.isSessionSupported("immersive-vr").then(i=>{if(!i)return;let t=ve("#x");t.style.display="block",t.onclick=async()=>{var n;qs();let e;try{e=await navigator.xr.requestSession("immersive-vr",{requiredFeatures:["local-floor"],optionalFeatures:["hand-tracking"]})}catch{Tm("The headset did not start. Please try once more.");return}Pn.has("full")||ih();try{(n=e.supportedFrameRates)!=null&&n.includes(72)&&e.updateTargetFrameRate(72).catch(()=>{})}catch{}Y.enter=!0,await Ae.xr.setSession(e)}}).catch(()=>{});Ae.xr.addEventListener("sessionend",()=>{Y.yaw=dc(),Y.pitch=0,ee.rotation.y=0,ee.position.x=ct.x,ee.position.z=ct.z,Gn.visible=hc.visible=!1;for(let i of wr)i.held=!1;Gf()});var wr=[0,1].map(i=>{let t=Ae.xr.getController(i);t.add(new Gt(new Pe(.045,12,9),rc));let e=new Gt(new di(.003,.003,1.6,5),new fi({color:"#fff3da"}));e.rotation.x=Math.PI/2,e.position.z=-.8,e.visible=!1,t.add(e),ee.add(t);let n={c:t,ray:e,held:!1,turned:!1,on:!1};for(let s of["selectstart","squeezestart"])t.addEventListener(s,()=>{s==="selectstart"&&(n.held=!0),Y.end?n.on&&ch():lh()});return t.addEventListener("selectend",()=>n.held=!1),t.addEventListener("disconnected",()=>{n.held=!1}),n}),Im=(i,t,e)=>{let n=new Gt(i,new Xn({side:nn,transparent:!0,depthTest:!1,depthWrite:!1,fog:!1,uniforms:{k:{value:0}},vertexShader:"varying vec3 v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);v=p.xyz;gl_Position=projectionMatrix*p;}",fragmentShader:"uniform float k;varying vec3 v;void main(){"+t+"gl_FragColor=vec4(.03,.055,.085,a);}"}));return n.renderOrder=e,n.frustumCulled=!1,n.visible=!1,Rt.add(n),n},hc=Im(new Pe(.4,32,10,0,6.2832,.38,1.7).rotateX(-Math.PI/2),"float a=k*smoothstep(.48,.8,acos(clamp(-normalize(v).z,-1.,1.)));",997),Ig=Im(new Pe(.4,12,8),"float a=k;",1e3),hh=document.createElement("canvas");hh.width=1280;hh.height=512;var Xv=hh.getContext("2d"),uh=new co(hh);uh.colorSpace=fn;uh.anisotropy=4;var Gn=new Gt(new Zi(1.4,.56),new fi({map:uh,transparent:!0,depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1}));Gn.renderOrder=998;Gn.visible=!1;Gn.rotation.order="YXZ";ee.add(Gn);var bg=(i,t,e,n,s,r)=>{i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()},Sf="",dr=0,of=!1,af=new Ma;function Kv(i,t,e){let n=i+t+e;if(n===Sf)return;Sf=n;let s=Xv,r=58;s.clearRect(0,0,1280,512),s.font=r+"px Georgia, serif",s.textAlign="center",s.textBaseline="middle";let o=[""];for(let A of i.split(" ")){let h=(o[o.length-1]+" "+A).trim();s.measureText(h).width>1080?o.push(A):o[o.length-1]=h}let a=o.length*74+56+(t?150:0),c=Math.max(t?560:0,...o.map(A=>s.measureText(A).width))+100,l=256-a/2;if(s.fillStyle="#1c2b31e6",s.beginPath(),bg(s,640-c/2,l,c,a,22),s.fill(),s.fillStyle="#fff8ec",o.forEach((A,h)=>s.fillText(A,640,l+28+37+h*74)),t){let A=l+28+o.length*74+14;s.fillStyle=e?"#ffd76a":"#fff8ec",s.beginPath(),bg(s,410,A,460,108,16),s.fill(),s.fillStyle="#1c2b31",s.fillText(t,640,A+56)}uh.needsUpdate=!0}function Wv(i){for(let r of wr)r.on=!1,r.ray.visible=Y.end,Y.end&&Gn.visible&&(af.ray.origin.setFromMatrixPosition(r.c.matrixWorld),af.ray.direction.set(0,0,-1).transformDirection(r.c.matrixWorld),r.on=af.intersectObject(Gn).length>0);let t=Y.end?bm():nh;if(!t){Gn.visible=!1;return}Kv(t,Y.end?"Walk again":"",wr.some(r=>r.on));let e=dc()-ee.rotation.y,n=Math.atan2(Math.sin(e-dr),Math.cos(e-dr));Gn.visible?(Math.abs(n)>(Y.end?.9:.45)&&(of=!0),Math.abs(n)<.06&&(of=!1),of&&(dr+=n*Math.min(1,i*3.5))):dr=e;let s=Rt.position;we.set(s.x-Math.sin(dr)*1.75,s.y-(Y.end?.12:.66),s.z-Math.cos(dr)*1.75),Gn.visible?Gn.position.lerp(we,Math.min(1,i*7)):Gn.position.copy(we),Gn.rotation.set(Y.end?-.05:-.32,dr,0),Gn.visible=!0}var bm=()=>At.state?"The kettle is on. Goodnight, both of you.":"Goodnight. Somebody is still out in the snow.",nh="",Tm=i=>{i!==nh&&(nh=i,ve("#h").textContent=i,ve("#h").style.opacity=i?1:0)},Za=0,Tg=!1,LA=0,HA=0,Rm=58,Rg=0,$e=0,UA=0,Va=0,Ya=Ae.getPixelRatio();function Pg(i,t,e,n){let s=t-i;return Math.abs(s)<.5?t:i+et(s*Math.min(1,n*5),-e*n,e*n)}var Fg=()=>Tt(-ne*.62,-ne*.85,et(-ct.z/ne,0,1));function Qg(i){var m,v,I;let t=i/1e3,e=t-Rg,n=et(e||.016,.001,.05);Rg=t,$e+=n;let s=Ae.xr.isPresenting;if(s){if(Ae.xr.updateCamera(Rt),Y.enter&&((m=Ae.xr.getFrame())!=null&&m.getViewerPose(Ae.xr.getReferenceSpace()))){let _=ee.position.x,b=ee.position.z;Y.enter=!1,Rt.getWorldPosition(ct),xm(_,b,Y.yaw),Rt.updateWorldMatrix(!0,!1)}Rt.getWorldPosition(ct)}else Rt.position.set(0,1.62,0),Rt.rotation.set(Y.pitch,Y.yaw,0),ct.copy(ee.position);let r=(qn.KeyW||qn.ArrowUp?1:0)-(qn.KeyS||qn.ArrowDown?1:0)-Vs.y,o=(qn.KeyD?1:0)-(qn.KeyA?1:0)+Vs.x,a=(qn.ArrowLeft?1:0)-(qn.ArrowRight?1:0);if(Y.yaw+=a*n*1.6,a&&(Y.aim=!1),Y.aim&&it.held&&!s&&(Y.yaw-=Y.yaw*Math.min(1,n*1.6)),s){let _=[...Ae.xr.getSession().inputSources],b=_.filter(R=>{var T;return((T=R.gamepad)==null?void 0:T.axes.length)>3});for(let R of b){let[,,T,L]=R.gamepad.axes,G=wr[_.indexOf(R)]??wr[0],W=R.handedness==="left"&&b.length>1;Math.abs(L)>.15&&(r-=L),W?Math.abs(T)>.15&&(o+=T):Math.abs(T)<.4?G.turned=!1:!G.turned&&Math.abs(T)>.7&&Math.abs(T)>Math.abs(L)&&(G.turned=!0,Mm(-Math.sign(T)*Math.PI/6),ee.updateMatrixWorld(!0)),Y.end&&((v=R.gamepad.buttons[4])!=null&&v.pressed)&&ch()}!b.length&&it.held&&!Y.end&&wr.some(R=>R.held)&&(r+=1),!b.length&&!it.held&&!Bf()&&wr.some(R=>R.held)&&(r+=1)}if(Pn.has("auto")){UA+=window.__hold>$e?0:n;let _=null,b=At.state&&ct.z>-ne-3?-.13:-.05;if(window.__hold>$e||(UA>1&&!it.held?ct.z>1.3?_=[0,0]:lh()&&(UA=100):it.held&&UA>100.9&&(_=Pn.has("nocat")||Pn.has("straight")?ct.z>pt+.35?[0,pt+.2]:null:Bo&&!Gs.on&&!At.state?[vn.x+.7,vn.z]:ct.z>-.8&&!At.state?[.3,-3]:At.state?ct.z>-ne-.5?[0,-ne-1.2]:ct.z>pt+.35?[0,pt+.2]:null:[tn.x-1.3,tn.z-.4],At.state&&At.t<2.5&&(_=null))),_){let R=-Math.atan2(_[0]-ct.x,ct.z-_[1]),T=R-Y.yaw;Y.yaw+=Math.atan2(Math.sin(T),Math.cos(T))*Math.min(1,n*(Bo?2.6:1.8)),r=Math.abs(T)<.9?.8:.3}else if(At.state&&ct.z>-ne){let R=Math.atan2(ct.x-At.g.position.x,ct.z-At.g.position.z),T=Math.atan2(Math.sin(R-Y.yaw),Math.cos(R-Y.yaw));Y.yaw+=T*Math.min(1,n*3.2),b=-.2}else if(ct.z<pt+.5){let R=Y.homeT>1.5?1.35:2.75;Y.yaw+=et(R-Y.yaw,-.75*n,.75*n),b=Y.homeT>1.5?-.36:-.1}Y.pitch+=(b-Y.pitch)*Math.min(1,n*2)}let c=Math.hypot(r,o);if((c>.05||zn||a)&&(Y.used=$e,Bm()),s&&(oe.on=!1),c>.05&&!s&&!Pn.has("auto")&&!zn&&performance.now()-(Y.looked||0)>900&&(Y.pitch+=(-.06-Y.pitch)*Math.min(1,n*1.1)),c>.05){let _=(s?1.6:2)*n*Math.min(1,c)/c;s?Rt.getWorldDirection(Wn):Wn.set(-Math.sin(Y.yaw),0,-Math.cos(Y.yaw)),Wn.y=0,Wn.normalize(),Dv((Wn.x*r-Wn.z*o)*_,(Wn.z*r+Wn.x*o)*_)}let l=it.F1,A=it.F2,h=Math.hypot(ct.x,ct.z-pt);if(it.held&&it.F2<=0){ct.z>.2?Zn=0:ct.z>-ne?Zn=$A(ct.x,ct.z)[0]:Oe&&(Zn=Math.max(Zn,Oe-16));let _=ct.z>.5?Math.max(4,Math.round(Ju-(ct.z-.5)*11)):Zn+Ju;if(Oe&&_<Oe-22&&(Oe=0,it.limit=Te,it.F1=Math.min(it.F1,Vt.length*Vn+Ee)),!Oe){s&&Rt.getWorldDirection(Wn);let b=s?Math.atan2(-Wn.x,-Wn.z):Math.atan2(Math.sin(Y.yaw),Math.cos(Y.yaw)),R=Math.abs(b)<1.5;for(Vt.length>_+1&&(Vt.length=Math.max(_,Math.ceil((it.F1-Ee)/Vn)),Io=!0);Vt.length<Math.min(_,Co)&&(R||!Vt.length);){cg(et(b,-1.2,1.2)),Io=!0;let T=Vt[Vt.length-1];if(T.z<-ne-.5&&Math.abs(T.x)<6.4){for(Oe=Math.min(Co,Vt.length+14);Vt.length<Oe;)cg(0);it.limit=Oe*Vn;break}}}it.F1=Pg(it.F1,Oe?it.limit+Ee:Math.min(_,Vt.length)*Vn+Ee,1500,n)}let u=Oe&&it.F1>=it.limit+Ee-1;u?(it.F2>=it.limit+Ee-1&&(Y.lock=!0),ct.z>pt+ie+.8&&(Y.lock=!1),it.F2=Pg(it.F2,Y.lock?it.limit+Ee:ct.z<-ne-.3?et((4.6-h)/2.1,0,1)*(it.limit+Ee):0,640,n)):Y.lock=!1,it.rate=(Math.abs(it.F1-l)+Math.abs(it.F2-A))/n,WB(t),_v(t);let f=it.held&&ct.z<Hg&&ct.z>-ne-.7,g=f?Math.max(Ni(ct.z)+.05,ct.z>0||ct.z<-ne?0:-9):Math.abs(ct.x)<Ke&&Math.abs(ct.z-pt)<ie?.13:Ui(ct.x,ct.z);!Y.pose&&(!s||Mf(ct.x,ct.z))&&(ee.position.y=Tt(ee.position.y,g,Math.min(1,n*12)));let w=it.held&&it.F2<=0&&it.F1>Ee&&!u;for(let _ of Mv)if(_.visible=w,w){let b=_.userData.s,R=Vt[Math.min(Vt.length-1,To()|0)],T=Math.sin(t*11*b+b)*Math.min(1,it.rate/200);_.position.set(R.x+Math.cos(R.h)*b*.3,Ni(R.z)+.1,R.z-Math.sin(R.h)*b*.3),_.rotation.set(-.25+T*.12,R.h,-b*(.95+T*.14))}av(n,t),uv(n,t),ov(n,t),nv(),Bv(t),Cv(t),rv(n),sv(),$B(),xv(),Uv(n);let p=Oe&&it.F2>=it.limit+Ee-1,d=()=>oe.on?oe.inn:jt.gust?et(1.6-Math.max(Math.abs(Fn.eye.x)-1.2,Math.abs(Fn.eye.z-pt)-1.2),0,1):Math.max(Y.inn,Be(bt.k));if(Mt){let _=d(),b=oe.on?Math.hypot(oe.p.x,oe.p.z-pt):bt.k>.6?1.2:Math.hypot(ct.x,ct.z-pt),R=et(1.25-b/5,0,1),T=Oe?et(it.F2/(it.limit+Ee),0,1):0,L=_*T,G=Math.hypot(ct.x-At.g.position.x,ct.z-At.g.position.z),W=At.state&&!jt.on&&At.still>.4&&b<4&&_>.3;{let N=jt.gust,O=N?Be(et(N/.8,0,1))*(1-Be(et((N-3.6)/1.9,0,1))):0;Hi("wind",Tt(.62*Tt(1,Y.end?.16:.24,L),1.35,O))}{let N=it.held?p?Y.note:it.F2>0?100+(it.F2/290|0):To()/7|0:-1;if(N!==Y.note&&(N>(Y.note??-1)&&N!==0&&N!==100&&kn(N>99?(Y.base??0)+N-100:Y.base=N,N>99?.5:.55),Y.note=N),p){let O=Y.homeT<2.2?-1:(Y.homeT-2.2)/.56|0;O!==Y.coda&&(Y.coda=O,O>=0&&O<24&&kn(O,.42),O===24&&([48,55,60,64,67,72].forEach((q,nt)=>ln(An(q),nt*.07,.6)),om([48,55,64],.012,3.2)))}else Y.coda=-1}Hi("walls",Tt(5e3,330,Math.sqrt(L))),Hi("fire",R*Tt(.3,1,Math.min(1,_*1.6))),Hi("kettle",et(1.3-b/4,0,1)*L),Hi("purr",W?et(1.5/(1+G*G*.4),.12,1):0),Hi("firePan",Jn(1.35,pt-1.4)),Hi("purrPan",Jn(At.g.position.x,At.g.position.z));let Q=N=>ee.position.distanceToSquared(N);Y.last||(Y.last=ee.position.clone()),Q(Y.last)>.5&&(Y.last.copy(ee.position),wm(f?"wool":b<2.6?"wood":"snow"))}p&&!Y.home&&Mt&&[262,330,392,523,At.state?659:392].forEach((_,b)=>ln(_,.15+b*.19)),Y.home=p,p&&(Y.back=!0),p||(oe.done=!1),Y.homeT=p?(Y.homeT||0)+n:0,Y.end=Y.homeT>6.5,ve("#e").className=Y.end?"on":"",Y.end&&(ve("#e p").textContent=bm()),Y.end&&!oe.done&&!wi&&!s&&!mr&&!ce&&!Hf&&$e-(Y.used||0)>2.5&&Tv(),Y.end||(oe.on=!1),oe.on&&Rv(n),oe.was!==oe.on&&(oe.was=oe.on,document.body.classList.toggle("tour",oe.on),it.held&&(ve("#t").style.opacity=oe.on?1:0)),(Y.end||$e>.2)&&!bt.asked&&Fv(),Lv(),(bt.open||bt.k>0)&&Jv(n,s,c),jt.gust&&!s&&Yv(c);let E=Y.dusk=Tt(Y.dusk||0,p?1:0,Math.min(1,n*(p?.35:1.5)));if(Df.value=Tt(1,.5,E),ae.fog.color.copy(Lg).multiplyScalar(Tt(1,.55,E)),Kg.intensity=Tt(1.45,.85,E),jn.intensity=Tt(2.9,1.1,E),(wi||xo>0)&&(xo=et(xo+(wi?n:-n)/.5,0,1),xo===1&&wi&&(wi(),wi=null)),Ig.visible=xo>0,Ig.material.uniforms.k.value=Be(xo),s){let _=hc.material.uniforms.k;_.value=Tt(_.value,c>.05?.9:0,Math.min(1,n*7)),hc.visible=_.value>.02}let M=et(1.6-Math.max(Math.abs(ct.x)-1.2,Math.abs(ct.z-pt)-1.2),0,1);Y.inn=Tt(Y.inn||0,M,Math.min(1,n*2));let x=Rm+(s?0:16*d());!mr&&Math.abs(Rt.fov-x)>.05&&!s&&(Rt.fov=x,Rt.updateProjectionMatrix()),KA.color.setRGB(1,Tt(.34,.58,d()),Tt(.07,.3,d())),KA.intensity=Tt(30,13,d())*(oe.on?1-.8*Be(Bs)*et(oe.p.z-pt-ie,0,1)*(1-Be(et(oe.hop*1.6-.4,0,1)))+.9*Be(et(oe.hop*1.6-.4,0,1)):1)+Math.sin(t*7)*.5+Math.sin(t*13.7)*.4;let S=Xs.geometry.attributes.position;for(let _=0;_<S.count;_++){let b=S.getY(_)-n*(.35+_%5*.07);b<-4&&(b+=13),S.setY(_,b)}S.needsUpdate=!0,Tm(Y.end||jt.gust?"":it.held?ct.z>-.5&&it.F2===0?"Now walk home. Your house is becoming your bridge.":it.F2>=it.limit+Ee-1?At.state?"Home, both of you. Your walk is on the blanket.":"Home. Your walk is on the blanket. But who is still out there?":Vt.length>=Co&&!Oe&&Zn>Co-Ju-2?"Out of wool. Go back a little and take a shorter way.":ct.z>-ne&&it.held&&!Oe&&Zn>12&&Zn<44?At.state||!At.g.visible?"It goes where you look. A detour costs more of the house.":jt.on?"It goes where you look. Fetch what you love.":"It goes where you look. A detour to the cat costs more of the house.":Oe&&it.F2<1&&ct.z<-ne?Y.back?"Your house is your bridge again.":"That was your house. Look back, then go in to the stove.":Oe&&ct.z<-ne&&it.rate===0?"Step inside.":"":Bf()?s?"Pull a trigger to take the loose end":Le?"Tap to take the loose end":"Click, or press E, to take the loose end":s?"Your house is over there. Left stick walks, right stick turns.":Le?(jt.on?"The wind took it. Bring it home. ":"Your house is over there. ")+"Walk to the post. Drag to look.":(jt.on?"The wind took it. Bring it home. ":"Your house is over there. ")+"Walk to the post: W, or arrow up. Drag to look."),s&&Wv(n),ce&&(jn.intensity*=1-.7*Y.inn*et(it.F2>0?it.F2/(it.limit+Ee):1-it.F1/Te,0,1),cm()),e>0&&e<.5&&!Pn.has("film")&&++LA>20&&(Va=Va*.94+e*.06,s&&Mi&&!Za&&LA>150&&Va>.0165&&(Za=1),LA>50&&Va>.028&&(LA=0,Va=.016,!Mi&&!Pn.has("full")?ih():!s&&Ya>1&&(Ya=Math.max(1,Ya-.25),Ae.setPixelRatio(Ya)))),Er&&(sh===null||HA%6===0)&&kB();let B=mr?{p:innerWidth<innerHeight?[-4.4,6.2,9.6]:[-13,3.9,Fg()+5.5],at:innerWidth<innerHeight?[.1,-.2,-ne*.6]:[1,.5,Fg()-.8],fov:innerWidth<innerHeight?60:58}:Bo?(I=window.__shot)==null?void 0:I.call(window,t,n):null;if(mr||Bo){let _=At.state===1&&At.t<2.7,b=Math.min(.3,Math.hypot(ee.position.x-(zt.px??ee.position.x),ee.position.z-(zt.pz??ee.position.z))),R=b>.002,T=Math.max(n,.001);zt.px=ee.position.x,zt.pz=ee.position.z,zt.visible=!!B&&Math.hypot(B.p[0]-ee.position.x,B.p[2]-ee.position.z)>1.1,zt.position.copy(ee.position),zt.rotation.y=Y.yaw;let L=zt.sw=Tt(zt.sw||0,R?1:0,1-Math.exp(-n*7)),G=zt.kn=Tt(zt.kn||0,it.held&&it.F2<=0&&!_?.25+.75*L:0,.08),W=zt.hug=Tt(zt.hug||0,_?1:0,.1),Q=zt.awe=Tt(zt.awe||0,it.F2>0&&!Y.home?1:0,.05),N=zt.f=(zt.f||0)+b*Ev,O=Math.sin(N),q=Math.cos(N),nt=.4*L,ut=et((Y.yaw-(zt.yw??Y.yaw))/T,-3,3);zt.yw=Y.yaw,qA.forEach((at,Ot)=>{let Ce=Ot?-1:1,Ht=Math.max(0,Ce*Math.cos(N+.35));at.rotation.x=Ce*O*nt+Ht*.34*L+.02,at.rotation.z=-.035*q*L,at.shin.rotation.x=-(Ht**1.4*1+.06)*L,at.position.y=.82+Ce*q*.012*L});let St=-.9*(1-Math.cos(O*nt))*1.1-.008*L;if(zt.position.y+=St,zt.position.x+=Math.cos(Y.yaw)*-q*.03*L,zt.position.z+=Math.sin(Y.yaw)*q*.03*L,zt.hips.rotation.set(-.075*L-.02*Math.cos(2*N)*L,.1*O*L,.05*q*L+.015*Math.sin(t*.8)*(1-L)-ut*.03*L),gf.forEach((at,Ot)=>{let Ce=Ot?-1:1;at.rotation.x=.42*G-Ce*Math.sin(N-.25)*Tt(.5,.12,G)*L+.03*Math.sin(t*1.6+Ot)+Q*.1+W*(Ot?.1:.62+.22*Math.sin(t*5)),at.rotation.z=Ce*(.16+Q*.12+.03*L*Math.cos(2*N)),at.fore.rotation.x=Tt(.3+.16*L*(1-Ce*O),1.05,G)+G*.16*Math.sin(t*9+Ot*3.14)+W*.2}),zt.hips.rotation.x-=W*.2,zt.noddle.rotation.set(.05*L+.025*Math.cos(2*N+.6)*L,(1-L)*(.42*Math.sin(t*.9)+.14*Math.sin(t*2.1))-.07*O*L,-.04*q*L),W>.01){let at=Math.atan2(ee.position.x-At.g.position.x,ee.position.z-At.g.position.z)-Y.yaw;zt.noddle.rotation.y=Tt(zt.noddle.rotation.y,et(Math.atan2(Math.sin(at),Math.cos(at)),-1.1,1.1),W),zt.noddle.rotation.x+=W*.1}let J=zt.wag??(zt.wag=[0,0,0,0,0,0,0,0]),lt=(at,Ot,Ce,Ht)=>{for(let ye=0;ye<2;ye++)J[at+1]+=((Ot-J[at])*Ce-J[at+1]*Ht)*T/2,J[at]+=J[at+1]*T/2;return J[at]},vt=b/T,Ft=Math.cos(2*N)*L;zt.tail[0].rotation.set(Math.min(-.02,lt(0,-.07-Math.min(.34,vt*.13)-Ft*.13-.02*Math.sin(t*1.7),60,5)),0,lt(2,-q*.16*L+ut*.2,50,4)),zt.tail[1].rotation.set(et(J[0]*.6-J[1]*.09,-.7,.12),0,J[2]*.5-J[3]*.06),zt.pom.rotation.set(lt(4,-.12*L-Ft*.2,130,6),0,lt(6,-q*.2*L+ut*.16,130,6)),zt.scale.y=1.12*(1+.006*Math.sin(t*2.2)),B&&(Rt.position.set(...B.p).sub(ee.position),Rt.up.set(0,1,0),Rt.lookAt(...B.at),Rt.fov!==B.fov&&(Rt.fov=B.fov,Rt.updateProjectionMatrix()),cs.visible=Bo)}if(HA++,(Le||Mi)&&(Ae.shadowMap.autoUpdate=!1,Ae.shadowMap.needsUpdate=HA%(Za?9:3)===0||HA<3),oe.hop>0&&oe.on&&At.state){let _=jt.on,b=_?bt.thing:At.g,R=Se.copy(b.position),T=b.rotation.y,L=At.head.rotation.y,G=oe.hop,W=b.scale.x;_&&(b.scale.setScalar(1.5),b.userData.foot.visible=!1),b.position.set(_?1.74:1.54,Tt(.35,_?1:.87,1-(1-G)**2),pt+1.28),b.rotation.y=.12,At.head.rotation.y=.1+.55*Math.sin(Math.max(0,oe.t-7)*1.3),as.emissive.set("#6b3514");let Q=qA.length>0,N=zt.visible,O=Q&&zt.position.toArray(),q=zt.rotation.y,nt=oe.t;if(Q){let ut=Be(et(Math.sin(nt*.55-.4)*3,0,1));zt.visible=!0,zt.position.set(-1.8,Tt(-.62,-.24,G),pt+1.6),zt.rotation.y=Math.PI+.3,zt.hips.rotation.set(0,0,.02*Math.sin(nt)),zt.noddle.rotation.set(.04,.16*Math.sin(nt*.7),.05*Math.sin(nt*1.1)),gf.forEach((St,J)=>{St.rotation.x=J?.2:Tt(.2,2.35,ut),St.rotation.z=(J?-1:1)*Tt(.16,J?.16:.3,ut),St.fore.rotation.x=.5,St.fore.rotation.z=J?0:ut*.4*Math.sin(nt*8)})}Ae.render(ae,Rt),Q&&(zt.visible=N,zt.position.fromArray(O),zt.rotation.y=q),as.emissive.set("#000"),b.position.copy(R),b.scale.setScalar(W),b.rotation.y=T,At.head.rotation.y=L}else if(oe.on&&!At.state){let _=jt.on?bt.thing:At.g,b=_.rotation.y,R=At.head.rotation.y;_.rotation.y=-2.75,At.head.rotation.y=Math.sin(t*.35)*.18,Ae.render(ae,Rt),_.rotation.y=b,At.head.rotation.y=R}else Ae.render(ae,Rt);Tg||(Tg=!0,document.body.classList.add("on"),Pn.has("mute")||um())}function Gf(){if(Ae.xr.isPresenting)return;let i=innerWidth,t=innerHeight;Ae.setSize(i,t),Rt.aspect=i/t,Rt.fov=Rm=i<t?74:58,Rt.updateProjectionMatrix()}addEventListener("resize",Gf);Gf();(Pn.has("lite")||ce)&&ih();window.__world={blue:Gs,BALL:vn,teal:()=>{let i=Ge.instanceColor.array,t=Jt.teal,e=0;for(let n=0;n<Te;n++)Math.abs(i[n*3]/t.r-i[n*3+2]/t.b)<.02&&Math.abs(i[n*3+1]/t.g-i[n*3+2]/t.b)<.02&&e++;return e},reset:ac,firs:()=>Tf.map(i=>[i[0],i[1],i.h,If.indexOf(i.K)]),keepShow:Cf,keep:bt,lost:jt,lose:i=>{Cf(i),im(),Ff()},fresh:()=>{lc(),bt.k=0,bt.busy=!1;let i=bt.thing;i&&(i.removeFromParent(),vs.splice(vs.indexOf(i),1),yn.splice(yn.indexOf(i.userData.im),1),bt.thing=null),th&&(th.g.visible=!1),Object.assign(jt,{on:!1,gust:0}),jt.home&&jt.home.removeFromParent(),jt.home=null;for(let t of At.g.children)t.visible=!0;ac()},eyes:(i,t=0,e=0)=>{let n=Rt.rotation.clone();Rt.rotation.x+=e,Rt.rotation.y+=t,Rt.updateMatrixWorld();let s=Rt.position.clone(),r=Rt.aspect,o=Rt.fov,a=K(1,0,0).applyQuaternion(Rt.quaternion);Rt.aspect=innerWidth/2/innerHeight,Rt.fov=84,Rt.updateProjectionMatrix();for(let c of[-1,1])Rt.position.copy(s).addScaledVector(a,c*.032),Ae.render(ae,Rt),i(c);Rt.position.copy(s),Rt.rotation.copy(n),Rt.aspect=r,Rt.fov=o,Rt.updateProjectionMatrix(),Ae.render(ae,Rt)},things:()=>vs.map(i=>i.userData.im.count/i.userData.n),setLite:ih,path:i=>Vt[i]&&[Vt[i].x,Vt[i].z,Vt[i].h].map(t=>+t.toFixed(2)),triangles:()=>{let i={};return ae.traverse(t=>{var s;if(!t.isMesh||!t.visible)return;let e=(((s=t.geometry.index)==null?void 0:s.count)??t.geometry.attributes.position.count)/3*(t.isInstancedMesh?t.count:1),n=[Ge,Er,Do].includes(t)?"wool":bf.includes(t)?"trees":yn.includes(t)?"rug, blanket, cat":t===Ws?"strand":"rest";i[n]=Math.round((i[n]||0)+e*(t.castShadow?2:1))}),i},N:Te,GAP:ne,HZ:pt,AIR:Ee,ROWS:Co,CAT:[tn.x,tn.z],state:()=>({eyeY:ct.y,...it,lite:Mi,lean:Za,tiny:ce,lock:!!Y.lock,ac:Mt==null?void 0:Mt.state,mix:sn==null?void 0:sn.now,end:!!Y.end,dusk:Y.dusk,board:Gn.visible&&Sf,tunnel:hc.visible&&hc.material.uniforms.k.value,eye:Rt.getWorldPosition(new F).y,yaw:dc(),geos:Ae.info.memory.geometries,pitch:Y.pitch,t:$e,at:Zn,landed:Oe,rows:Vt.length,cat:At.state,catAt:At.g.position.toArray().map(i=>+i.toFixed(2)),catMode:At.hop?"leap":At.mode,door:Bs,pane:GA,lids:At.lids.visible,snowIn:(()=>{let i=Xs.geometry.attributes.position,t=0;for(let e=0;e<i.count;e++)Math.abs(i.getX(e))<Ke&&Math.abs(i.getZ(e)-pt)<ie&&t++;return t})(),x:ct.x,y:ee.position.y,z:ct.z,hint:nh,calls:Ae.info.render.calls,tris:Ae.info.render.triangles,ratio:Ya}),touring:()=>oe.on&&oe.t,stand:(i,t)=>{oe.on=!1,Y.pose=!1,ee.position.set(i,0,t),Y.yaw=0,Y.pitch=0},nearCat:()=>{Y.pose=!0;let i=At.g;ee.position.set(i.position.x+Math.sin(i.rotation.y+.6)*1.3,i.position.y-.85,i.position.z+Math.cos(i.rotation.y+.6)*1.3),Y.yaw=i.rotation.y+.6,Y.pitch=-.3},look:(i,t)=>{oe.on=!1,Y.aim=!1,Y.yaw=i,Y.pitch=t}};Pn.has("film")?window.__frame=Qg:Ae.setAnimationLoop(Qg);
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
