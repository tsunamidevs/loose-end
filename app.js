var qd=0,hu=1,Zd=2;var gr=1,jd=2,wo=3,ks=0,Rn=1,hn=2,mr=0,Eo=1,Mo=2,uu=3,fu=4,Ll=5;var wr=100,$d=101,tp=102,ep=103,np=104,Hl=200,ip=201,Ul=202,sp=203,du=204,pu=205,rp=206,op=207,ap=208,cp=209,lp=210,Ap=211,hp=212,up=213,fp=214,tl=0,el=1,nl=2,to=3,il=4,sl=5,rl=6,ol=7,Nl=0,dp=1,pp=2,es=0,gu=1,mu=2,wu=3,Da=4,Eu=5,Mu=6,xu=7;var vu=300,Bs=301,zs=302,ba=303,Ia=304,eo=1e3,Ki=1001,al=1002,en=1003,Ol=1004;var Bu=1005;var Xn=1006,gp=1007;var Cs=1008;var ii=1009,Cu=1010,yu=1011,xo=1012,Gl=1013,Hi=1014,Wn=1015,Ui=1016,kl=1017,zl=1018,Er=1020,Su=35902,_u=35899,Du=1021,bu=1022,Ni=1023,qi=1026,ns=1027,Vl=1028,Jl=1029,Vs=1030,Yl=1031;var Xl=1033,Ta=33776,Ra=33777,Pa=33778,Fa=33779,Kl=35840,Wl=35841,ql=35842,Zl=35843,jl=36196,$l=37492,tA=37496,eA=37488,nA=37489,Qa=37490,iA=37491,sA=37808,rA=37809,oA=37810,aA=37811,cA=37812,lA=37813,AA=37814,hA=37815,uA=37816,fA=37817,dA=37818,pA=37819,gA=37820,mA=37821,wA=36492,EA=36494,MA=36495,xA=36283,vA=36284,La=36285,BA=36286;var sa=2300,cl=2301,jc=2302,eu=2303,nu=2400,iu=2401,su=2402;var mp=3200;var Ha=0,wp=1,Oi="",Mn="srgb",ra="srgb-linear",oa="linear",ze="srgb";var $c=7680;var Ep=519,Mp=512,xp=513,vp=514,Iu=515,Bp=516,Cp=517,Tu=518,Ru=519,Pu=35044,CA=35048;var Fu="300 es",wi=2e3,no=2001;function e0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var n0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(n0.Float16Array=Float16Array);function i0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function aa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yp(){let i=aa("canvas");return i.style.display="block",i}var hd={},io=null;function ca(...i){let t="THREE."+i.shift();io?io("log",t,...i):console.log(t,...i)}function Sp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ne(...i){i=Sp(i);let t="THREE."+i.shift();if(io)io("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function te(...i){i=Sp(i);let t="THREE."+i.shift();if(io)io("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Wi(...i){let t=i.join(" ");t in hd||(hd[t]=!0,ne(...i))}function _p(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Dp={[tl]:tl,[nl]:rl,[il]:il,[to]:sl,[el]:el,[rl]:nl,[ol]:ol,[sl]:to},Zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ud=1234567,ta=Math.PI/180,so=180/Math.PI;function Js(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Hn[i&255]+Hn[i>>8&255]+Hn[i>>16&255]+Hn[i>>24&255]+"-"+Hn[t&255]+Hn[t>>8&255]+"-"+Hn[t>>16&15|64]+Hn[t>>24&255]+"-"+Hn[e&63|128]+Hn[e>>8&255]+"-"+Hn[e>>16&255]+Hn[e>>24&255]+Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]).toLowerCase()}function ve(i,t,e){return Math.max(t,Math.min(e,i))}function Qu(i,t){return(i%t+t)%t}function s0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function r0(i,t,e){return i!==t?(e-i)/(t-i):0}function ea(i,t,e){return(1-e)*i+e*t}function o0(i,t,e,n){return ea(i,t,1-Math.exp(-e*n))}function a0(i,t=1){return t-Math.abs(Qu(i,t*2)-t)}function c0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function l0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function A0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function h0(i,t){return i+Math.random()*(t-i)}function u0(i){return i*(.5-Math.random())}function f0(i){i!==void 0&&(ud=i);let t=ud+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function d0(i){return i*ta}function p0(i){return i*so}function g0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function m0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ua(i){return Math.pow(2,Math.floor(Math.log2(i)))}function w0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),A=o((t+n)/2),h=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*A,c*h,c*u,a*l);break;case"YZY":i.set(c*u,a*A,c*h,a*l);break;case"ZXZ":i.set(c*h,c*u,a*A,a*l);break;case"XZX":i.set(a*A,c*p,c*f,a*l);break;case"YXY":i.set(c*f,a*A,c*p,a*l);break;case"ZYZ":i.set(c*p,c*f,a*A,a*l);break;default:ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function yA(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=yA(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Hu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=yA(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Na={DEG2RAD:ta,RAD2DEG:so,generateUUID:Js,clamp:ve,euclideanModulo:Qu,mapLinear:s0,inverseLerp:r0,lerp:ea,damp:o0,pingpong:a0,smoothstep:c0,smootherstep:l0,randInt:A0,randFloat:h0,randFloatSpread:u0,seededRandom:f0,degToRad:d0,radToDeg:p0,isPowerOfTwo:g0,ceilPowerOfTwo:m0,floorPowerOfTwo:Ua,setQuaternionFromProperEuler:w0,normalize:Hu,denormalize:Lu},zu=class zu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};zu.prototype.isVector2=!0;var Et=zu,An=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],A=n[s+2],h=n[s+3],u=r[o+0],f=r[o+1],p=r[o+2],w=r[o+3];if(h!==w||c!==u||l!==f||A!==p){let g=c*u+l*f+A*p+h*w;g<0&&(u=-u,f=-f,p=-p,w=-w,g=-g);let d=1-a;if(g<.9995){let E=Math.acos(g),M=Math.sin(E);d=Math.sin(d*E)/M,a=Math.sin(a*E)/M,c=c*d+u*a,l=l*d+f*a,A=A*d+p*a,h=h*d+w*a}else{c=c*d+u*a,l=l*d+f*a,A=A*d+p*a,h=h*d+w*a;let E=1/Math.sqrt(c*c+l*l+A*A+h*h);c*=E,l*=E,A*=E,h*=E}}t[e]=c,t[e+1]=l,t[e+2]=A,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],A=n[s+3],h=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+A*h+c*f-l*u,t[e+1]=c*p+A*u+l*h-a*f,t[e+2]=l*p+A*f+a*u-c*h,t[e+3]=A*p-a*h-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),A=a(s/2),h=a(r/2),u=c(n/2),f=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=u*A*h+l*f*p,this._y=l*f*h-u*A*p,this._z=l*A*p+u*f*h,this._w=l*A*h-u*f*p;break;case"YXZ":this._x=u*A*h+l*f*p,this._y=l*f*h-u*A*p,this._z=l*A*p-u*f*h,this._w=l*A*h+u*f*p;break;case"ZXY":this._x=u*A*h-l*f*p,this._y=l*f*h+u*A*p,this._z=l*A*p+u*f*h,this._w=l*A*h-u*f*p;break;case"ZYX":this._x=u*A*h-l*f*p,this._y=l*f*h+u*A*p,this._z=l*A*p-u*f*h,this._w=l*A*h+u*f*p;break;case"YZX":this._x=u*A*h+l*f*p,this._y=l*f*h+u*A*p,this._z=l*A*p-u*f*h,this._w=l*A*h-u*f*p;break;case"XZY":this._x=u*A*h-l*f*p,this._y=l*f*h-u*A*p,this._z=l*A*p+u*f*h,this._w=l*A*h+u*f*p;break;default:ne("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],A=e[6],h=e[10],u=n+a+h;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(A-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(A-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+A)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+A)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,A=e._w;return this._x=n*A+o*a+s*l-r*c,this._y=s*A+o*c+r*a-n*l,this._z=r*A+o*l+n*c-s*a,this._w=o*A-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),A=Math.sin(l);c=Math.sin(c*l)/A,e=Math.sin(e*l)/A,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Vu=class Vu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),A=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*A,this.y=n+c*A+a*l-r*h,this.z=s+c*h+r*A-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return bh.copy(this).projectOnVector(t),this.sub(bh)}reflect(t){return this.sub(bh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vu.prototype.isVector3=!0;var L=Vu,bh=new L,fd=new An,Ju=class Ju{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let A=this.elements;return A[0]=t,A[1]=s,A[2]=a,A[3]=e,A[4]=r,A[5]=c,A[6]=n,A[7]=o,A[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],A=n[4],h=n[7],u=n[2],f=n[5],p=n[8],w=s[0],g=s[3],d=s[6],E=s[1],M=s[4],x=s[7],y=s[2],v=s[5],m=s[8];return r[0]=o*w+a*E+c*y,r[3]=o*g+a*M+c*v,r[6]=o*d+a*x+c*m,r[1]=l*w+A*E+h*y,r[4]=l*g+A*M+h*v,r[7]=l*d+A*x+h*m,r[2]=u*w+f*E+p*y,r[5]=u*g+f*M+p*v,r[8]=u*d+f*x+p*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],A=t[8];return e*o*A-e*a*l-n*r*A+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],A=t[8],h=A*o-a*l,u=a*c-A*r,f=l*r-o*c,p=e*h+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/p;return t[0]=h*w,t[1]=(s*l-A*n)*w,t[2]=(a*n-s*o)*w,t[3]=u*w,t[4]=(A*e-s*c)*w,t[5]=(s*r-a*e)*w,t[6]=f*w,t[7]=(n*c-l*e)*w,t[8]=(o*e-n*r)*w,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Wi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ih.makeScale(t,e)),this}rotate(t){return Wi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ih.makeRotation(-t)),this}translate(t,e){return Wi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ih.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ju.prototype.isMatrix3=!0;var ce=Ju,Ih=new ce,dd=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pd=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function E0(){let i={enabled:!0,workingColorSpace:ra,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ze&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ze&&(s.r=$r(s.r),s.g=$r(s.g),s.b=$r(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Oi?oa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ra]:{primaries:t,whitePoint:n,transfer:oa,toXYZ:dd,fromXYZ:pd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:t,whitePoint:n,transfer:ze,toXYZ:dd,fromXYZ:pd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),i}var De=E0();function xs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $r(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Qr,ll=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Qr===void 0&&(Qr=aa("canvas")),Qr.width=t.width,Qr.height=t.height;let s=Qr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Qr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=aa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=xs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(xs(e[n]/255)*255):e[n]=xs(e[n]);return{data:e,width:t.width,height:t.height}}else return ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},M0=0,ro=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=Js(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Th(s[o].image)):r.push(Th(s[o]))}else r=Th(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Th(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ll.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ne("Texture: Unable to serialize Texture."),{})}var x0=0,Rh=new L,Kn=class i extends Zi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ki,s=Ki,r=Xn,o=Cs,a=Ni,c=ii,l=i.DEFAULT_ANISOTROPY,A=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Js(),this.name="",this.source=new ro(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=A,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rh).x}get height(){return this.source.getSize(Rh).y}get depth(){return this.source.getSize(Rh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ne(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case eo:t.x=t.x-Math.floor(t.x);break;case Ki:t.x=t.x<0?0:1;break;case al:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case eo:t.y=t.y-Math.floor(t.y);break;case Ki:t.y=t.y<0?0:1;break;case al:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Kn.DEFAULT_IMAGE=null;Kn.DEFAULT_MAPPING=vu;Kn.DEFAULT_ANISOTROPY=1;var Yu=class Yu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ve(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],A=c[4],h=c[8],u=c[1],f=c[5],p=c[9],w=c[2],g=c[6],d=c[10];if(Math.abs(A-u)<.01&&Math.abs(h-w)<.01&&Math.abs(p-g)<.01){if(Math.abs(A+u)<.1&&Math.abs(h+w)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,x=(f+1)/2,y=(d+1)/2,v=(A+u)/4,m=(h+w)/4,B=(p+g)/4;return M>x&&M>y?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=v/n,r=m/n):x>y?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=v/s,r=B/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=m/r,s=B/r),this.set(n,s,r,e),this}let E=Math.sqrt((g-p)*(g-p)+(h-w)*(h-w)+(u-A)*(u-A));return Math.abs(E)<.001&&(E=1),this.x=(g-p)/E,this.y=(h-w)/E,this.z=(u-A)/E,this.w=Math.acos((l+f+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Yu.prototype.isVector4=!0;var Je=Yu,Al=class extends Zi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Je(0,0,t,e),this.scissorTest=!1,this.viewport=new Je(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Kn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ro(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ai=class extends Al{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},la=class extends Kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var hl=class extends Kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ql=class Ql{constructor(t,e,n,s,r,o,a,c,l,A,h,u,f,p,w,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,A,h,u,f,p,w,g)}set(t,e,n,s,r,o,a,c,l,A,h,u,f,p,w,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=A,d[10]=h,d[14]=u,d[3]=f,d[7]=p,d[11]=w,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ql().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Lr.setFromMatrixColumn(t,0).length(),r=1/Lr.setFromMatrixColumn(t,1).length(),o=1/Lr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),A=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=o*A,f=o*h,p=a*A,w=a*h;e[0]=c*A,e[4]=-c*h,e[8]=l,e[1]=f+p*l,e[5]=u-w*l,e[9]=-a*c,e[2]=w-u*l,e[6]=p+f*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*A,f=c*h,p=l*A,w=l*h;e[0]=u+w*a,e[4]=p*a-f,e[8]=o*l,e[1]=o*h,e[5]=o*A,e[9]=-a,e[2]=f*a-p,e[6]=w+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*A,f=c*h,p=l*A,w=l*h;e[0]=u-w*a,e[4]=-o*h,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*A,e[9]=w-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*A,f=o*h,p=a*A,w=a*h;e[0]=c*A,e[4]=p*l-f,e[8]=u*l+w,e[1]=c*h,e[5]=w*l+u,e[9]=f*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,f=o*l,p=a*c,w=a*l;e[0]=c*A,e[4]=w-u*h,e[8]=p*h+f,e[1]=h,e[5]=o*A,e[9]=-a*A,e[2]=-l*A,e[6]=f*h+p,e[10]=u-w*h}else if(t.order==="XZY"){let u=o*c,f=o*l,p=a*c,w=a*l;e[0]=c*A,e[4]=-h,e[8]=l*A,e[1]=u*h+w,e[5]=o*A,e[9]=f*h-p,e[2]=p*h-f,e[6]=a*A,e[10]=w*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(v0,t,B0)}lookAt(t,e,n){let s=this.elements;return ci.subVectors(t,e),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),Ps.crossVectors(n,ci),Ps.lengthSq()===0&&(Math.abs(n.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),Ps.crossVectors(n,ci)),Ps.normalize(),xc.crossVectors(ci,Ps),s[0]=Ps.x,s[4]=xc.x,s[8]=ci.x,s[1]=Ps.y,s[5]=xc.y,s[9]=ci.y,s[2]=Ps.z,s[6]=xc.z,s[10]=ci.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],A=n[1],h=n[5],u=n[9],f=n[13],p=n[2],w=n[6],g=n[10],d=n[14],E=n[3],M=n[7],x=n[11],y=n[15],v=s[0],m=s[4],B=s[8],D=s[12],_=s[1],I=s[5],R=s[9],T=s[13],H=s[2],U=s[6],V=s[10],P=s[14],O=s[3],G=s[7],K=s[11],it=s[15];return r[0]=o*v+a*_+c*H+l*O,r[4]=o*m+a*I+c*U+l*G,r[8]=o*B+a*R+c*V+l*K,r[12]=o*D+a*T+c*P+l*it,r[1]=A*v+h*_+u*H+f*O,r[5]=A*m+h*I+u*U+f*G,r[9]=A*B+h*R+u*V+f*K,r[13]=A*D+h*T+u*P+f*it,r[2]=p*v+w*_+g*H+d*O,r[6]=p*m+w*I+g*U+d*G,r[10]=p*B+w*R+g*V+d*K,r[14]=p*D+w*T+g*P+d*it,r[3]=E*v+M*_+x*H+y*O,r[7]=E*m+M*I+x*U+y*G,r[11]=E*B+M*R+x*V+y*K,r[15]=E*D+M*T+x*P+y*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],A=t[2],h=t[6],u=t[10],f=t[14],p=t[3],w=t[7],g=t[11],d=t[15],E=c*f-l*u,M=a*f-l*h,x=a*u-c*h,y=o*f-l*A,v=o*u-c*A,m=o*h-a*A;return e*(w*E-g*M+d*x)-n*(p*E-g*y+d*v)+s*(p*M-w*y+d*m)-r*(p*x-w*v+g*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],A=t[10];return e*(o*A-a*l)-n*(r*A-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],A=t[8],h=t[9],u=t[10],f=t[11],p=t[12],w=t[13],g=t[14],d=t[15],E=e*a-n*o,M=e*c-s*o,x=e*l-r*o,y=n*c-s*a,v=n*l-r*a,m=s*l-r*c,B=A*w-h*p,D=A*g-u*p,_=A*d-f*p,I=h*g-u*w,R=h*d-f*w,T=u*d-f*g,H=E*T-M*R+x*I+y*_-v*D+m*B;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/H;return t[0]=(a*T-c*R+l*I)*U,t[1]=(s*R-n*T-r*I)*U,t[2]=(w*m-g*v+d*y)*U,t[3]=(u*v-h*m-f*y)*U,t[4]=(c*_-o*T-l*D)*U,t[5]=(e*T-s*_+r*D)*U,t[6]=(g*x-p*m-d*M)*U,t[7]=(A*m-u*x+f*M)*U,t[8]=(o*R-a*_+l*B)*U,t[9]=(n*_-e*R-r*B)*U,t[10]=(p*v-w*x+d*E)*U,t[11]=(h*x-A*v-f*E)*U,t[12]=(a*D-o*I-c*B)*U,t[13]=(e*I-n*D+s*B)*U,t[14]=(w*M-p*y-g*E)*U,t[15]=(A*y-h*M+u*E)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,A=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,A*a+n,A*c-s*o,0,l*c-s*a,A*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,A=o+o,h=a+a,u=r*l,f=r*A,p=r*h,w=o*A,g=o*h,d=a*h,E=c*l,M=c*A,x=c*h,y=n.x,v=n.y,m=n.z;return s[0]=(1-(w+d))*y,s[1]=(f+x)*y,s[2]=(p-M)*y,s[3]=0,s[4]=(f-x)*v,s[5]=(1-(u+d))*v,s[6]=(g+E)*v,s[7]=0,s[8]=(p+M)*m,s[9]=(g-E)*m,s[10]=(1-(u+w))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Lr.set(s[0],s[1],s[2]).length(),a=Lr.set(s[4],s[5],s[6]).length(),c=Lr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ii.copy(this);let l=1/o,A=1/a,h=1/c;return Ii.elements[0]*=l,Ii.elements[1]*=l,Ii.elements[2]*=l,Ii.elements[4]*=A,Ii.elements[5]*=A,Ii.elements[6]*=A,Ii.elements[8]*=h,Ii.elements[9]*=h,Ii.elements[10]*=h,e.setFromRotationMatrix(Ii),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=wi,c=!1){let l=this.elements,A=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,w;if(c)p=r/(o-r),w=o*r/(o-r);else if(a===wi)p=-(o+r)/(o-r),w=-2*o*r/(o-r);else if(a===no)p=-o/(o-r),w=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=A,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=w,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=wi,c=!1){let l=this.elements,A=2/(e-t),h=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),p,w;if(c)p=1/(o-r),w=o/(o-r);else if(a===wi)p=-2/(o-r),w=-(o+r)/(o-r);else if(a===no)p=-1/(o-r),w=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=A,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=w,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ql.prototype.isMatrix4=!0;var Be=Ql,Lr=new L,Ii=new Be,v0=new L(0,0,0),B0=new L(1,1,1),Ps=new L,xc=new L,ci=new L,gd=new Be,md=new An,Sn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],A=s[9],h=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-A,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(A,-1,1)),Math.abs(A)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ve(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ve(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-A,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-A,f),this._y=0);break;default:ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return md.setFromEuler(this),this.setFromQuaternion(md,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var oo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},C0=0,wd=new L,Hr=new An,gs=new Be,vc=new L,Jo=new L,y0=new L,S0=new An,Ed=new L(1,0,0),Md=new L(0,1,0),xd=new L(0,0,1),vd={type:"added"},_0={type:"removed"},Ur={type:"childadded",child:null},Ph={type:"childremoved",child:null},Fh=!0,Qh=!0,_n=class i extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=Js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new Sn,n=new An,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new ce}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=Fh,this.matrixWorldAutoUpdate=Qh,this.matrixWorldNeedsUpdate=!1,this.layers=new oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hr.setFromAxisAngle(t,e),this.quaternion.multiply(Hr),this}rotateOnWorldAxis(t,e){return Hr.setFromAxisAngle(t,e),this.quaternion.premultiply(Hr),this}rotateX(t){return this.rotateOnAxis(Ed,t)}rotateY(t){return this.rotateOnAxis(Md,t)}rotateZ(t){return this.rotateOnAxis(xd,t)}translateOnAxis(t,e){return wd.copy(t).applyQuaternion(this.quaternion),this.position.add(wd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ed,t)}translateY(t){return this.translateOnAxis(Md,t)}translateZ(t){return this.translateOnAxis(xd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?vc.copy(t):vc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Jo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gs.lookAt(Jo,vc,this.up):gs.lookAt(vc,Jo,this.up),this.quaternion.setFromRotationMatrix(gs),s&&(gs.extractRotation(s.matrixWorld),Hr.setFromRotationMatrix(gs),this.quaternion.premultiply(Hr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vd),Ur.child=t,this.dispatchEvent(Ur),Ur.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_0),Ph.child=t,this.dispatchEvent(Ph),Ph.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gs.multiply(t.parent.matrixWorld)),t.applyMatrix4(gs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vd),Ur.child=t,this.dispatchEvent(Ur),Ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jo,t,y0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jo,S0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,A=c.length;l<A;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),A=o(t.images),h=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),A.length>0&&(n.images=A),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let A=a[l];delete A.metadata,c.push(A)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qh=t}};_n.DEFAULT_UP=new L(0,1,0);var de=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},D0={type:"move"},ao=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new de,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new de,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new de,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let w of t.hand.values()){let g=e.getJointPose(w,n),d=this._getHandJoint(l,w);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let A=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=A.position.distanceTo(h.position),f=.02,p=.005;l.inputState.pinching&&u>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(D0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new de;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},bp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},or={h:0,s:0,l:0};function Lh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,De.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=De.workingColorSpace){return this.r=t,this.g=e,this.b=n,De.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=De.workingColorSpace){if(t=Qu(t,1),e=ve(e,0,1),n=ve(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Lh(o,r,t+1/3),this.g=Lh(o,r,t),this.b=Lh(o,r,t-1/3)}return De.colorSpaceToWorking(this,s),this}setStyle(t,e=Mn){function n(r){r!==void 0&&parseFloat(r)<1&&ne("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ne("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ne("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mn){let n=bp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ne("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}copyLinearToSRGB(t){return this.r=$r(t.r),this.g=$r(t.g),this.b=$r(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mn){return De.workingToColorSpace(Un.copy(this),t),Math.round(ve(Un.r*255,0,255))*65536+Math.round(ve(Un.g*255,0,255))*256+Math.round(ve(Un.b*255,0,255))}getHexString(t=Mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=De.workingColorSpace){De.workingToColorSpace(Un.copy(this),e);let n=Un.r,s=Un.g,r=Un.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,A=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=A<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=A,t}getRGB(t,e=De.workingColorSpace){return De.workingToColorSpace(Un.copy(this),e),t.r=Un.r,t.g=Un.g,t.b=Un.b,t}getStyle(t=Mn){De.workingToColorSpace(Un.copy(this),t);let e=Un.r,n=Un.g,s=Un.b;return t!==Mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ti),this.setHSL(Ti.h+t,Ti.s+e,Ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ti),t.getHSL(or),Ti.s===0&&(Ti.h=or.h),or.s===0&&(or.h=Ti.h);let n=ea(Ti.h,or.h,e),s=ea(Ti.s,or.s,e),r=ea(Ti.l,or.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new bt;bt.NAMES=bp;var Aa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new bt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ha=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ri=new L,ms=new L,Hh=new L,ws=new L,Nr=new L,Or=new L,Bd=new L,Uh=new L,Nh=new L,Oh=new L,Gh=new Je,kh=new Je,zh=new Je,co=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ri.subVectors(t,e),s.cross(Ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ri.subVectors(s,e),ms.subVectors(n,e),Hh.subVectors(t,e);let o=Ri.dot(Ri),a=Ri.dot(ms),c=Ri.dot(Hh),l=ms.dot(ms),A=ms.dot(Hh),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let u=1/h,f=(l*c-a*A)*u,p=(o*A-a*c)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ws)===null?!1:ws.x>=0&&ws.y>=0&&ws.x+ws.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ws)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ws.x),c.addScaledVector(o,ws.y),c.addScaledVector(a,ws.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Gh.setScalar(0),kh.setScalar(0),zh.setScalar(0),Gh.fromBufferAttribute(t,e),kh.fromBufferAttribute(t,n),zh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Gh,r.x),o.addScaledVector(kh,r.y),o.addScaledVector(zh,r.z),o}static isFrontFacing(t,e,n,s){return Ri.subVectors(n,e),ms.subVectors(t,e),Ri.cross(ms).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ri.subVectors(this.c,this.b),ms.subVectors(this.a,this.b),Ri.cross(ms).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Nr.subVectors(s,n),Or.subVectors(r,n),Uh.subVectors(t,n);let c=Nr.dot(Uh),l=Or.dot(Uh);if(c<=0&&l<=0)return e.copy(n);Nh.subVectors(t,s);let A=Nr.dot(Nh),h=Or.dot(Nh);if(A>=0&&h<=A)return e.copy(s);let u=c*h-A*l;if(u<=0&&c>=0&&A<=0&&c-A>0)return o=c/(c-A),e.copy(n).addScaledVector(Nr,o);Oh.subVectors(t,r);let f=Nr.dot(Oh),p=Or.dot(Oh);if(p>=0&&f<=p)return e.copy(r);let w=f*l-c*p;if(w<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(Or,a);let g=A*p-f*h;if(g<=0&&h-A>=0&&f-p>=0)return Bd.subVectors(r,s),a=(h-A)/(h-A+(f-p)),e.copy(s).addScaledVector(Bd,a);let d=1/(g+w+u);return o=w*d,a=u*d,e.copy(n).addScaledVector(Nr,o).addScaledVector(Or,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ji=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Pi):Pi.fromBufferAttribute(r,o),Pi.applyMatrix4(t.matrixWorld),this.expandByPoint(Pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bc.copy(n.boundingBox)),Bc.applyMatrix4(t.matrixWorld),this.union(Bc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Pi),Pi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Yo),Cc.subVectors(this.max,Yo),Gr.subVectors(t.a,Yo),kr.subVectors(t.b,Yo),zr.subVectors(t.c,Yo),!Vh(b0,Gr,kr,zr,Cc)))return!1;Fs.subVectors(kr,Gr),Qs.subVectors(zr,kr),ar.subVectors(Gr,zr);let e=[0,-Fs.z,Fs.y,0,-Qs.z,Qs.y,0,-ar.z,ar.y,Fs.z,0,-Fs.x,Qs.z,0,-Qs.x,ar.z,0,-ar.x,-Fs.y,Fs.x,0,-Qs.y,Qs.x,0,-ar.y,ar.x,0];return Vh(e,Gr,kr,zr,Cc)?(yc.crossVectors(Fs,Qs),e=[yc.x,yc.y,yc.z],Vh(e,Gr,kr,zr,Cc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Es),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Es=[new L,new L,new L,new L,new L,new L,new L,new L],Pi=new L,Bc=new ji,Gr=new L,kr=new L,zr=new L,Fs=new L,Qs=new L,ar=new L,Yo=new L,Cc=new L,yc=new L,cr=new L,b0=[1,0,0,0,1,0,0,0,1];function Vh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){cr.fromArray(i,r);let a=s.x*Math.abs(cr.x)+s.y*Math.abs(cr.y)+s.z*Math.abs(cr.z),c=t.dot(cr),l=e.dot(cr),A=n.dot(cr);if(Math.max(-Math.max(c,l,A),Math.min(c,l,A))>a)return!1}return!0}var dn=new L,Sc=new Et,I0=0,We=class extends Zi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:I0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Pu,this.updateRanges=[],this.gpuType=Wn,this.version=0,this._normalizationScale=t!==void 0?yA(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Sc.fromBufferAttribute(this,e),Sc.applyMatrix3(t),this.setXY(e,Sc.x,Sc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix3(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Lu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Hu(t,this.array)}};var lo=class extends We{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ao=class extends We{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Xt=class extends We{constructor(t,e,n){super(new Float32Array(t),e,n)}},T0=new ji,Xo=new L,Jh=new L,Ei=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):T0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xo.subVectors(t,this.center);let e=Xo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Xo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xo.copy(t.center).add(Jh)),this.expandByPoint(Xo.copy(t.center).sub(Jh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},R0=0,mi=new Be,Yh=new _n,Vr=new L,li=new ji,Ko=new ji,Yi=new L,_c=new L,Dc=new L,be=class i extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=Js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(e0(t)?Ao:lo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ce().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return mi.makeRotationFromQuaternion(t),this.applyMatrix4(mi),this}rotateX(t){return mi.makeRotationX(t),this.applyMatrix4(mi),this}rotateY(t){return mi.makeRotationY(t),this.applyMatrix4(mi),this}rotateZ(t){return mi.makeRotationZ(t),this.applyMatrix4(mi),this}translate(t,e,n){return mi.makeTranslation(t,e,n),this.applyMatrix4(mi),this}scale(t,e,n){return mi.makeScale(t,e,n),this.applyMatrix4(mi),this}lookAt(t){return Yh.lookAt(t),Yh.updateMatrix(),this.applyMatrix4(Yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vr).negate(),this.translate(Vr.x,Vr.y,Vr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];li.setFromBufferAttribute(r),this.morphTargetsRelative?(_c.addVectors(this.boundingBox.min,li.min),Dc.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(_c),this.boundingBox.expandByPoint(Dc)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(li.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ko.setFromBufferAttribute(a),this.morphTargetsRelative?(_c.addVectors(li.min,Ko.min),Dc.addVectors(li.max,Ko.max),li.expandByPoint(_c),li.expandByPoint(Dc)):(li.expandByPoint(Ko.min),li.expandByPoint(Ko.max))}li.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Yi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Yi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,A=a.count;l<A;l++)Yi.fromBufferAttribute(a,l),c&&(Vr.fromBufferAttribute(t,l),Yi.add(Vr)),s=Math.max(s,n.distanceToSquared(Yi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new We(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new L,c[D]=new L;let A=new L,h=new L,u=new L,f=new Et,p=new Et,w=new Et,g=new L,d=new L;function E(D,_,I){l[D]=l[_]=l[I]=1,A.fromBufferAttribute(n,D),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,I),f.fromBufferAttribute(r,D),p.fromBufferAttribute(r,_),w.fromBufferAttribute(r,I),h.sub(A),u.sub(A),p.sub(f),w.sub(f);let R=1/(p.x*w.y-w.x*p.y);isFinite(R)&&(g.copy(h).multiplyScalar(w.y).addScaledVector(u,-p.y).multiplyScalar(R),d.copy(u).multiplyScalar(p.x).addScaledVector(h,-w.x).multiplyScalar(R),a[D].add(g),a[_].add(g),a[I].add(g),c[D].add(d),c[_].add(d),c[I].add(d))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let D=0,_=M.length;D<_;++D){let I=M[D],R=I.start,T=I.count;for(let H=R,U=Math.min(t.count,R+T);H<U;H+=3)E(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let x=new L,y=new L,v=new L,m=new L;function B(D){v.fromBufferAttribute(s,D),m.copy(v);let _=a[D];x.copy(_),x.sub(v.multiplyScalar(v.dot(_))).normalize(),x.lengthSq()===0&&(Math.abs(m.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(m,x).normalize()),y.crossVectors(m,_);let R=y.dot(c[D])<0?-1:1;o.setXYZW(D,x.x,x.y,x.z,R)}for(let D=0,_=n.count;D<_;++D)l[D]&&B(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,A=new L,h=new L;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),w=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,w),o.fromBufferAttribute(e,g),A.subVectors(o,r),h.subVectors(s,r),A.cross(h),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,w),l.fromBufferAttribute(n,g),a.add(A),c.add(A),l.add(A),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(w,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),A.subVectors(o,r),h.subVectors(s,r),A.cross(h),n.setXYZ(u+0,A.x,A.y,A.z),n.setXYZ(u+1,A.x,A.y,A.z),n.setXYZ(u+2,A.x,A.y,A.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Yi.fromBufferAttribute(t,e),Yi.normalize(),t.setXYZ(e,Yi.x,Yi.y,Yi.z)}toNonIndexed(){function t(a,c){let l=a.array,A=a.itemSize,h=a.normalized,u=new l.constructor(c.length*A),f=0,p=0;for(let w=0,g=c.length;w<g;w++){a.isInterleavedBufferAttribute?f=c[w]*a.data.stride+a.offset:f=c[w]*A;for(let d=0;d<A;d++)u[p++]=l[f++]}return new We(u,A,h)}if(this.index===null)return ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let A=0,h=l.length;A<h;A++){let u=l[A],f=t(u,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],A=[];for(let h=0,u=l.length;h<u;h++){let f=l[h];A.push(f.toJSON(t.data))}A.length>0&&(s[c]=A,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let A=s[l];this.setAttribute(l,A.clone(e))}let r=t.morphAttributes;for(let l in r){let A=[],h=r[l];for(let u=0,f=h.length;u<f;u++)A.push(h[u].clone(e));this.morphAttributes[l]=A}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,A=o.length;l<A;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ua=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Pu,this.updateRanges=[],this.version=0,this.uuid=Js()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Cd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Cd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Cd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Js()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Yn=new L,ho=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?yA(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Yn.fromBufferAttribute(this,e),Yn.applyMatrix4(t),this.setXYZ(e,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Yn.fromBufferAttribute(this,e),Yn.applyNormalMatrix(t),this.setXYZ(e,Yn.x,Yn.y,Yn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Yn.fromBufferAttribute(this,e),Yn.transformDirection(t),this.setXYZ(e,Yn.x,Yn.y,Yn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ca("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new We(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ca("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Lu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Hu(t,this.data.array)}},Xh=new L,P0=new L,F0=new ce,Fi=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Xh.subVectors(n,e).cross(P0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Xh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||F0.getNormalMatrix(t),s=this.coplanarPoint(Xh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Q0=0,Qi=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=Js(),this.name="",this.type="Material",this.blending=Eo,this.side=ks,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=du,this.blendDst=pu,this.blendEquation=wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=to,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ep,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$c,this.stencilZFail=$c,this.stencilZPass=$c,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ne(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Fi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Et().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},uo=class extends Qi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Jr,Wo=new L,Yr=new L,Xr=new L,Kr=new Et,qo=new Et,Ip=new Be,bc=new L,Zo=new L,Ic=new L,yd=new Et,Kh=new Et,Sd=new Et,fa=class extends _n{constructor(t=new uo){if(super(),this.isSprite=!0,this.type="Sprite",Jr===void 0){Jr=new be;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ua(e,5);Jr.setIndex([0,1,2,0,2,3]),Jr.setAttribute("position",new ho(n,3,0,!1)),Jr.setAttribute("uv",new ho(n,2,3,!1))}this.geometry=Jr,this.material=t,this.center=new Et(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&te('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yr.setFromMatrixScale(this.matrixWorld),Ip.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Xr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yr.multiplyScalar(-Xr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Tc(bc.set(-.5,-.5,0),Xr,o,Yr,s,r),Tc(Zo.set(.5,-.5,0),Xr,o,Yr,s,r),Tc(Ic.set(.5,.5,0),Xr,o,Yr,s,r),yd.set(0,0),Kh.set(1,0),Sd.set(1,1);let a=t.ray.intersectTriangle(bc,Zo,Ic,!1,Wo);if(a===null&&(Tc(Zo.set(-.5,.5,0),Xr,o,Yr,s,r),Kh.set(0,1),a=t.ray.intersectTriangle(bc,Ic,Zo,!1,Wo),a===null))return;let c=t.ray.origin.distanceTo(Wo);c<t.near||c>t.far||e.push({distance:c,point:Wo.clone(),uv:co.getInterpolation(Wo,bc,Zo,Ic,yd,Kh,Sd,new Et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Tc(i,t,e,n,s,r){Kr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(qo.x=r*Kr.x-s*Kr.y,qo.y=s*Kr.x+r*Kr.y):qo.copy(Kr),i.copy(t),i.x+=qo.x,i.y+=qo.y,i.applyMatrix4(Ip)}var Ms=new L,Wh=new L,Rc=new L,Pc=new L,fo=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ms)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ms.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ms.copy(this.origin).addScaledVector(this.direction,e),Ms.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Wh.copy(t).add(e).multiplyScalar(.5),Rc.copy(e).sub(t).normalize(),Pc.copy(this.origin).sub(Wh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Rc),a=Pc.dot(this.direction),c=-Pc.dot(Rc),l=Pc.lengthSq(),A=Math.abs(1-o*o),h,u,f,p;if(A>0)if(h=o*c-a,u=o*a-c,p=r*A,h>=0)if(u>=-p)if(u<=p){let w=1/A;h*=w,u*=w,f=h*(h+o*u+2*a)+u*(o*h+u+2*c)+l}else u=r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*c)+l;else u=-r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*c)+l;else u<=-p?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+l):u<=p?(h=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+l);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Wh).addScaledVector(Rc,u),f}intersectSphere(t,e){if(t.radius<0)return null;Ms.subVectors(t.center,this.origin);let n=Ms.dot(this.direction),s=Ms.dot(Ms)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,A=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),A>=0?(r=(t.min.y-u.y)*A,o=(t.max.y-u.y)*A):(r=(t.max.y-u.y)*A,o=(t.min.y-u.y)*A),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ms)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,A=a.z,h=t.x-o.x,u=t.y-o.y,f=t.z-o.z,p=e.x-o.x,w=e.y-o.y,g=e.z-o.z,d=n.x-o.x,E=n.y-o.y,M=n.z-o.z,x=Math.abs(c),y=Math.abs(l),v=Math.abs(A),m,B,D,_,I,R,T,H,U,V,P,O;if(x>=y&&x>=v?(D=c,R=h,U=p,O=d,c>=0?(m=l,B=A,_=u,I=f,T=w,H=g,V=E,P=M):(m=A,B=l,_=f,I=u,T=g,H=w,V=M,P=E)):y>=v?(D=l,R=u,U=w,O=E,l>=0?(m=A,B=c,_=f,I=h,T=g,H=p,V=M,P=d):(m=c,B=A,_=h,I=f,T=p,H=g,V=d,P=M)):(D=A,R=f,U=g,O=M,A>=0?(m=c,B=l,_=h,I=u,T=p,H=w,V=d,P=E):(m=l,B=c,_=u,I=h,T=w,H=p,V=E,P=d)),D===0)return null;let G=m/D,K=B/D,it=1/D,ct=_-G*R,dt=I-K*R,k=T-G*U,st=H-K*U,pt=V-G*O,Dt=P-K*O,nt=pt*st-Dt*k,Lt=ct*Dt-dt*pt,ue=k*dt-st*ct;if(s){if(nt<0||Lt<0||ue<0)return null}else if((nt<0||Lt<0||ue<0)&&(nt>0||Lt>0||ue>0))return null;let gt=nt+Lt+ue;if(gt===0)return null;let jt=it*(nt*R+Lt*U+ue*O);return(gt>0?jt<0:jt>0)?null:this.at(jt/gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ti=class extends Qi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},_d=new Be,lr=new fo,Fc=new Ei,Dd=new L,Qc=new L,Lc=new L,Hc=new L,bd=new L,Id=new L,Td=new L,Uc=new Et,Nc=new Et,Oc=new Et,qh=new Je,Gc=new Je,Rd=new L,kc=new L,kt=class extends _n{constructor(t=new be,e=new ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(o&&c){Gc.setScalar(0);for(let l=0,A=o.length;l<A;l++){let h=c[l];h!==0&&(qh.fromBufferAttribute(o[l],e),a?Gc.addScaledVector(qh,h):Gc.addScaledVector(qh.sub(n),h))}n.add(Gc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fc.copy(n.boundingSphere),Fc.applyMatrix4(r),lr.copy(t.ray).recast(t.near),!(Fc.containsPoint(lr.origin)===!1&&(lr.intersectSphere(Fc,Dd)===null||lr.origin.distanceToSquared(Dd)>(t.far-t.near)**2))&&(_d.copy(r).invert(),lr.copy(t.ray).applyMatrix4(_d),!(n.boundingBox!==null&&lr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,lr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,A=r.attributes.uv1,h=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,w=u.length;p<w;p++){let g=u[p],d=o[g.materialIndex],E=Math.max(g.start,f.start),M=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let x=E,y=M;x<y;x+=3){let v=a.getX(x),m=a.getX(x+1),B=a.getX(x+2);s=zc(this,d,t,n,l,A,h,v,m,B),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),w=Math.min(a.count,f.start+f.count);for(let g=p,d=w;g<d;g+=3){let E=a.getX(g),M=a.getX(g+1),x=a.getX(g+2);s=zc(this,o,t,n,l,A,h,E,M,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,w=u.length;p<w;p++){let g=u[p],d=o[g.materialIndex],E=Math.max(g.start,f.start),M=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let x=E,y=M;x<y;x+=3){let v=x,m=x+1,B=x+2;s=zc(this,d,t,n,l,A,h,v,m,B),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),w=Math.min(c.count,f.start+f.count);for(let g=p,d=w;g<d;g+=3){let E=g,M=g+1,x=g+2;s=zc(this,o,t,n,l,A,h,E,M,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function L0(i,t,e,n,s,r,o,a){let c;if(t.side===Rn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ks,a),c===null)return null;kc.copy(a),kc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(kc);return l<e.near||l>e.far?null:{distance:l,point:kc.clone(),object:i}}function zc(i,t,e,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,Qc),i.getVertexAttribute("position",c,Lc),i.getVertexAttribute("position",l,Hc);let A=L0(i,t,e,n,Qc,Lc,Hc,Rd);if(A){let h=new L;co.getBarycoord(Rd,Qc,Lc,Hc,h),s&&(i.getVertexAttribute("uv",a,Uc),i.getVertexAttribute("uv",c,Nc),i.getVertexAttribute("uv",l,Oc),A.uv=new Et().addScaledVector(Uc,h.x).addScaledVector(Nc,h.y).addScaledVector(Oc,h.z)),r&&(i.getVertexAttribute("uv1",a,Uc),i.getVertexAttribute("uv1",c,Nc),i.getVertexAttribute("uv1",l,Oc),A.uv1=new Et().addScaledVector(Uc,h.x).addScaledVector(Nc,h.y).addScaledVector(Oc,h.z)),o&&(i.getVertexAttribute("normal",a,bd),i.getVertexAttribute("normal",c,Id),i.getVertexAttribute("normal",l,Td),A.normal=new L().addScaledVector(bd,h.x).addScaledVector(Id,h.y).addScaledVector(Td,h.z),A.normal.dot(n.direction)>0&&A.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new L,materialIndex:0};co.getNormal(Qc,Lc,Hc,u.normal),A.face=u,A.barycoord=h}return A}var hr=class extends Kn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=en,A=en,h,u){super(null,o,a,c,l,A,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var po=class extends We{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Wr=new Be,Pd=new Be,Vc=[],Fd=new ji,H0=new Be,jo=new kt,$o=new Ei,xn=class extends kt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new po(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,H0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ji),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wr),Fd.copy(t.boundingBox).applyMatrix4(Wr),this.boundingBox.union(Fd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wr),$o.copy(t.boundingSphere).applyMatrix4(Wr),this.boundingSphere.union($o)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(jo.geometry=this.geometry,jo.material=this.material,jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$o.copy(this.boundingSphere),$o.applyMatrix4(n),t.ray.intersectsSphere($o)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Wr),Pd.multiplyMatrices(n,Wr),jo.matrixWorld=Pd,jo.raycast(t,Vc);for(let o=0,a=Vc.length;o<a;o++){let c=Vc[o];c.instanceId=r,c.object=this,e.push(c)}Vc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new po(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hr(new Float32Array(s*this.count),s,this.count,Vl,Wn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ar=new Ei,U0=new Et(.5,.5),Jc=new L,Hs=class{constructor(t=new Fi,e=new Fi,n=new Fi,s=new Fi,r=new Fi,o=new Fi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],A=r[4],h=r[5],u=r[6],f=r[7],p=r[8],w=r[9],g=r[10],d=r[11],E=r[12],M=r[13],x=r[14],y=r[15];if(s[0].setComponents(l-o,f-A,d-p,y-E).normalize(),s[1].setComponents(l+o,f+A,d+p,y+E).normalize(),s[2].setComponents(l+a,f+h,d+w,y+M).normalize(),s[3].setComponents(l-a,f-h,d-w,y-M).normalize(),n)s[4].setComponents(c,u,g,x).normalize(),s[5].setComponents(l-c,f-u,d-g,y-x).normalize();else if(s[4].setComponents(l-c,f-u,d-g,y-x).normalize(),e===wi)s[5].setComponents(l+c,f+u,d+g,y+x).normalize();else if(e===no)s[5].setComponents(c,u,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ar.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ar.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ar)}intersectsSprite(t){Ar.center.set(0,0,0);let e=U0.distanceTo(t.center);return Ar.radius=.7071067811865476+e,Ar.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ar)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Jc.x=s.normal.x>0?t.max.x:t.min.x,Jc.y=s.normal.y>0?t.max.y:t.min.y,Jc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Jc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qd=new Be,ul=class i{constructor(){this.coordinateSystem=wi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Qd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Hs),n[s].setFromProjectionMatrix(Qd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Hs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Us=class extends Qi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ld=new Be,ru=new fo,Yc=new Ei,Xc=new L,ur=class extends _n{constructor(t=new be,e=new Us){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yc.copy(n.boundingSphere),Yc.applyMatrix4(s),Yc.radius+=r,t.ray.intersectsSphere(Yc)===!1)return;Ld.copy(s).invert(),ru.copy(t.ray).applyMatrix4(Ld);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let p=u,w=f;p<w;p++){let g=l.getX(p);Xc.fromBufferAttribute(h,g),Hd(Xc,g,c,s,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let p=u,w=f;p<w;p++)Xc.fromBufferAttribute(h,p),Hd(Xc,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Hd(i,t,e,n,s,r,o){let a=ru.distanceSqToPoint(i);if(a<e){let c=new L;ru.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var da=class extends Kn{constructor(t=[],e=Bs,n,s,r,o,a,c,l,A){super(t,e,n,s,r,o,a,c,l,A),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},fr=class extends Kn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vs=class extends Kn{constructor(t,e,n=Hi,s,r,o,a=en,c=en,l,A=qi,h=1){if(A!==qi&&A!==ns)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,s,r,o,a,c,A,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ro(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},pa=class extends vs{constructor(t,e=Hi,n=Bs,s,r,o=en,a=en,c,l=qi){let A={width:t,height:t,depth:1},h=[A,A,A,A,A,A];super(t,t,e,n,s,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ga=class extends Kn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},$i=class i extends be{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],A=[],h=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(A,3)),this.setAttribute("uv",new Xt(h,2));function p(w,g,d,E,M,x,y,v,m,B,D){let _=x/m,I=y/B,R=x/2,T=y/2,H=v/2,U=m+1,V=B+1,P=0,O=0,G=new L;for(let K=0;K<V;K++){let it=K*I-T;for(let ct=0;ct<U;ct++){let dt=ct*_-R;G[w]=dt*E,G[g]=it*M,G[d]=H,l.push(G.x,G.y,G.z),G[w]=0,G[g]=0,G[d]=v>0?1:-1,A.push(G.x,G.y,G.z),h.push(ct/m),h.push(1-K/B),P+=1}}for(let K=0;K<B;K++)for(let it=0;it<m;it++){let ct=u+it+U*K,dt=u+it+U*(K+1),k=u+(it+1)+U*(K+1),st=u+(it+1)+U*K;c.push(ct,dt,st),c.push(dt,k,st),O+=6}a.addGroup(f,O,D),f+=O,u+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Mi=class i extends be{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let A=[],h=[],u=[],f=[],p=0,w=[],g=n/2,d=0;E(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(A),this.setAttribute("position",new Xt(h,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(f,2));function E(){let x=new L,y=new L,v=0,m=(e-t)/n;for(let B=0;B<=r;B++){let D=[],_=B/r,I=_*(e-t)+t;for(let R=0;R<=s;R++){let T=R/s,H=T*c+a,U=Math.sin(H),V=Math.cos(H);y.x=I*U,y.y=-_*n+g,y.z=I*V,h.push(y.x,y.y,y.z),x.set(U,m,V).normalize(),u.push(x.x,x.y,x.z),f.push(T,1-_),D.push(p++)}w.push(D)}for(let B=0;B<s;B++)for(let D=0;D<r;D++){let _=w[D][B],I=w[D+1][B],R=w[D+1][B+1],T=w[D][B+1];(t>0||D!==0)&&(A.push(_,I,T),v+=3),(e>0||D!==r-1)&&(A.push(I,R,T),v+=3)}l.addGroup(d,v,0),d+=v}function M(x){let y=p,v=new Et,m=new L,B=0,D=x===!0?t:e,_=x===!0?1:-1;for(let R=1;R<=s;R++)h.push(0,g*_,0),u.push(0,_,0),f.push(.5,.5),p++;let I=p;for(let R=0;R<=s;R++){let H=R/s*c+a,U=Math.cos(H),V=Math.sin(H);m.x=D*V,m.y=g*_,m.z=D*U,h.push(m.x,m.y,m.z),u.push(0,_,0),v.x=U*.5+.5,v.y=V*.5*_+.5,f.push(v.x,v.y),p++}for(let R=0;R<s;R++){let T=y+R,H=I+R;x===!0?A.push(H,H+1,T):A.push(H+1,H,T),B+=3}l.addGroup(d,B,x===!0?1:2),d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var fl=class i extends be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),A(),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(r.slice(),3)),this.setAttribute("uv",new Xt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let M=new L,x=new L,y=new L;for(let v=0;v<e.length;v+=3)f(e[v+0],M),f(e[v+1],x),f(e[v+2],y),c(M,x,y,E)}function c(E,M,x,y){let v=y+1,m=[];for(let B=0;B<=v;B++){m[B]=[];let D=E.clone().lerp(x,B/v),_=M.clone().lerp(x,B/v),I=v-B;for(let R=0;R<=I;R++)R===0&&B===v?m[B][R]=D:m[B][R]=D.clone().lerp(_,R/I)}for(let B=0;B<v;B++)for(let D=0;D<2*(v-B)-1;D++){let _=Math.floor(D/2);D%2===0?(u(m[B][_+1]),u(m[B+1][_]),u(m[B][_])):(u(m[B][_+1]),u(m[B+1][_+1]),u(m[B+1][_]))}}function l(E){let M=new L;for(let x=0;x<r.length;x+=3)M.x=r[x+0],M.y=r[x+1],M.z=r[x+2],M.normalize().multiplyScalar(E),r[x+0]=M.x,r[x+1]=M.y,r[x+2]=M.z}function A(){let E=new L;for(let M=0;M<r.length;M+=3){E.x=r[M+0],E.y=r[M+1],E.z=r[M+2];let x=g(E)/2/Math.PI+.5,y=d(E)/Math.PI+.5;o.push(x,1-y)}p(),h()}function h(){for(let E=0;E<o.length;E+=6){let M=o[E+0],x=o[E+2],y=o[E+4],v=Math.max(M,x,y),m=Math.min(M,x,y);v>.9&&m<.1&&(M<.2&&(o[E+0]+=1),x<.2&&(o[E+2]+=1),y<.2&&(o[E+4]+=1))}}function u(E){r.push(E.x,E.y,E.z)}function f(E,M){let x=E*3;M.x=t[x+0],M.y=t[x+1],M.z=t[x+2]}function p(){let E=new L,M=new L,x=new L,y=new L,v=new Et,m=new Et,B=new Et;for(let D=0,_=0;D<r.length;D+=9,_+=6){E.set(r[D+0],r[D+1],r[D+2]),M.set(r[D+3],r[D+4],r[D+5]),x.set(r[D+6],r[D+7],r[D+8]),v.set(o[_+0],o[_+1]),m.set(o[_+2],o[_+3]),B.set(o[_+4],o[_+5]),y.copy(E).add(M).add(x).divideScalar(3);let I=g(y);w(v,_+0,E,I),w(m,_+2,M,I),w(B,_+4,x,I)}}function w(E,M,x,y){y<0&&E.x===1&&(o[M]=E.x-1),x.x===0&&x.z===0&&(o[M]=y/2/Math.PI+.5)}function g(E){return Math.atan2(E.z,-E.x)}function d(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ne("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let A=n[s],u=n[s+1]-A,f=(o-A)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Et:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],o=[],a=new L,c=new Be;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,A=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);A<=l&&(l=A,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ve(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ve(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ma=class extends ei{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Et){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let A=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*A-f*h+this.aX,l=u*h+f*A+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},dl=class extends ma{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Uu(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,A,h){let u=(o-r)/l-(a-r)/(l+A)+(a-o)/A,f=(a-o)/A-(c-o)/(A+h)+(c-a)/h;u*=A,f*=A,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ud=new L,Nd=new L,Zh=new Uu,jh=new Uu,$h=new Uu,hi=class extends ei{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,A;this.closed||a>0?l=s[(a-1)%r]:(Nd.subVectors(s[0],s[1]).add(s[0]),l=Nd);let h=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?A=s[(a+2)%r]:(Ud.subVectors(s[r-1],s[r-2]).add(s[r-1]),A=Ud),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),f),w=Math.pow(h.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(A),f);w<1e-4&&(w=1),p<1e-4&&(p=w),g<1e-4&&(g=w),Zh.initNonuniformCatmullRom(l.x,h.x,u.x,A.x,p,w,g),jh.initNonuniformCatmullRom(l.y,h.y,u.y,A.y,p,w,g),$h.initNonuniformCatmullRom(l.z,h.z,u.z,A.z,p,w,g)}else this.curveType==="catmullrom"&&(Zh.initCatmullRom(l.x,h.x,u.x,A.x,this.tension),jh.initCatmullRom(l.y,h.y,u.y,A.y,this.tension),$h.initCatmullRom(l.z,h.z,u.z,A.z,this.tension));return n.set(Zh.calc(c),jh.calc(c),$h.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Od(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function N0(i,t){let e=1-i;return e*e*t}function O0(i,t){return 2*(1-i)*i*t}function G0(i,t){return i*i*t}function na(i,t,e,n){return N0(i,t)+O0(i,e)+G0(i,n)}function k0(i,t){let e=1-i;return e*e*e*t}function z0(i,t){let e=1-i;return 3*e*e*i*t}function V0(i,t){return 3*(1-i)*i*i*t}function J0(i,t){return i*i*i*t}function ia(i,t,e,n,s){return k0(i,t)+z0(i,e)+V0(i,n)+J0(i,s)}var pl=class extends ei{constructor(t=new Et,e=new Et,n=new Et,s=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Et){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ia(t,s.x,r.x,o.x,a.x),ia(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},gl=class extends ei{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ia(t,s.x,r.x,o.x,a.x),ia(t,s.y,r.y,o.y,a.y),ia(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ml=class extends ei{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wl=class extends ei{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},El=class extends ei{constructor(t=new Et,e=new Et,n=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Et){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(na(t,s.x,r.x,o.x),na(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dr=class extends ei{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(na(t,s.x,r.x,o.x),na(t,s.y,r.y,o.y),na(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ml=class extends ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],A=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Od(a,c.x,l.x,A.x,h.x),Od(a,c.y,l.y,A.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Et().fromArray(s))}return this}},Y0=Object.freeze({__proto__:null,ArcCurve:dl,CatmullRomCurve3:hi,CubicBezierCurve:pl,CubicBezierCurve3:gl,EllipseCurve:ma,LineCurve:ml,LineCurve3:wl,QuadraticBezierCurve:El,QuadraticBezierCurve3:dr,SplineCurve:Ml});var wa=class i extends fl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ui=class i extends be{constructor(t=[new Et(0,-.5),new Et(.5,0),new Et(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ve(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],A=1/e,h=new L,u=new Et,f=new L,p=new L,w=new L,g=0,d=0;for(let E=0;E<=t.length-1;E++)switch(E){case 0:g=t[E+1].x-t[E].x,d=t[E+1].y-t[E].y,f.x=d*1,f.y=-g,f.z=d*0,w.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:w.normalize(),c.push(w.x,w.y,w.z);break;default:g=t[E+1].x-t[E].x,d=t[E+1].y-t[E].y,f.x=d*1,f.y=-g,f.z=d*0,p.copy(f),f.x+=w.x,f.y+=w.y,f.z+=w.z,f.normalize(),c.push(f.x,f.y,f.z),w.copy(p)}for(let E=0;E<=e;E++){let M=n+E*A*s,x=Math.sin(M),y=Math.cos(M);for(let v=0;v<=t.length-1;v++){h.x=t[v].x*x,h.y=t[v].y,h.z=t[v].x*y,o.push(h.x,h.y,h.z),u.x=E/e,u.y=v/(t.length-1),a.push(u.x,u.y);let m=c[3*v+0]*x,B=c[3*v+1],D=c[3*v+0]*y;l.push(m,B,D)}}for(let E=0;E<e;E++)for(let M=0;M<t.length-1;M++){let x=M+E*t.length,y=x,v=x+t.length,m=x+t.length+1,B=x+1;r.push(y,v,B),r.push(m,B,v)}this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("uv",new Xt(a,2)),this.setAttribute("normal",new Xt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ni=class i extends be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,A=c+1,h=t/a,u=e/c,f=[],p=[],w=[],g=[];for(let d=0;d<A;d++){let E=d*u-o;for(let M=0;M<l;M++){let x=M*h-r;p.push(x,-E,0),w.push(0,0,1),g.push(M/a),g.push(1-d/c)}}for(let d=0;d<c;d++)for(let E=0;E<a;E++){let M=E+l*d,x=E+l*(d+1),y=E+1+l*(d+1),v=E+1+l*d;f.push(M,x,v),f.push(x,y,v)}this.setIndex(f),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(w,3)),this.setAttribute("uv",new Xt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ne=class i extends be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,A=[],h=new L,u=new L,f=[],p=[],w=[],g=[];for(let d=0;d<=n;d++){let E=[],M=d/n,x=o+M*a,y=t*Math.cos(x),v=Math.sqrt(t*t-y*y),m=0;d===0&&o===0?m=.5/e:d===n&&c===Math.PI&&(m=-.5/e);for(let B=0;B<=e;B++){let D=B/e,_=s+D*r;h.x=-v*Math.cos(_),h.y=y,h.z=v*Math.sin(_),p.push(h.x,h.y,h.z),u.copy(h).normalize(),w.push(u.x,u.y,u.z),g.push(D+m,1-M),E.push(l++)}A.push(E)}for(let d=0;d<n;d++)for(let E=0;E<e;E++){let M=A[d][E+1],x=A[d][E],y=A[d+1][E],v=A[d+1][E+1];(d!==0||o>0)&&f.push(M,x,v),(d!==n-1||c<Math.PI)&&f.push(x,y,v)}this.setIndex(f),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(w,3)),this.setAttribute("uv",new Xt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ts=class i extends be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],A=[],h=[],u=new L,f=new L,p=new L;for(let w=0;w<=n;w++){let g=o+w/n*a;for(let d=0;d<=s;d++){let E=d/s*r;f.x=(t+e*Math.cos(g))*Math.cos(E),f.y=(t+e*Math.cos(g))*Math.sin(E),f.z=e*Math.sin(g),l.push(f.x,f.y,f.z),u.x=t*Math.cos(E),u.y=t*Math.sin(E),p.subVectors(f,u).normalize(),A.push(p.x,p.y,p.z),h.push(d/s),h.push(w/n)}}for(let w=1;w<=n;w++)for(let g=1;g<=s;g++){let d=(s+1)*w+g-1,E=(s+1)*(w-1)+g-1,M=(s+1)*(w-1)+g,x=(s+1)*w+g;c.push(d,E,x),c.push(E,M,x)}this.setIndex(c),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(A,3)),this.setAttribute("uv",new Xt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Li=class i extends be{constructor(t=new dr(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,c=new L,l=new Et,A=new L,h=[],u=[],f=[],p=[];w(),this.setIndex(p),this.setAttribute("position",new Xt(h,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(f,2));function w(){for(let M=0;M<e;M++)g(M);g(r===!1?e:0),E(),d()}function g(M){A=t.getPointAt(M/e,A);let x=o.normals[M],y=o.binormals[M];for(let v=0;v<=s;v++){let m=v/s*Math.PI*2,B=Math.sin(m),D=-Math.cos(m);c.x=D*x.x+B*y.x,c.y=D*x.y+B*y.y,c.z=D*x.z+B*y.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=A.x+n*c.x,a.y=A.y+n*c.y,a.z=A.z+n*c.z,h.push(a.x,a.y,a.z)}}function d(){for(let M=1;M<=e;M++)for(let x=1;x<=s;x++){let y=(s+1)*(M-1)+(x-1),v=(s+1)*M+(x-1),m=(s+1)*M+x,B=(s+1)*(M-1)+x;p.push(y,v,B),p.push(v,m,B)}}function E(){for(let M=0;M<=e;M++)for(let x=0;x<=s;x++)l.x=M/e,l.y=x/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Y0[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Mr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Gd(s))s.isRenderTargetTexture?(ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Gd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Gn(i){let t={};for(let e=0;e<i.length;e++){let n=Mr(i[e]);for(let s in n)t[s]=n[s]}return t}function Gd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function X0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Nu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:De.workingColorSpace}var Tp={clone:Mr,merge:Gn},K0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,W0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,On=class extends Qi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=K0,this.fragmentShader=W0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Mr(t.uniforms),this.uniformsGroups=X0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new bt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Et().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Je().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ce().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Be().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},xl=class extends On{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ea=class extends Qi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ha,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var pr=class extends Qi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ha,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Nl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},vl=class extends Qi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Bl=class extends Qi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function qr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Kc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ns=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Cl=class extends Ns{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nu,endingEnd:nu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case iu:r=t,a=2*e-n;break;case su:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case iu:o=t,c=2*n-e;break;case su:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,A=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*A,this._offsetNext=o*A}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,A=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),w=p*p,g=w*p,d=-u*g+2*u*w-u*p,E=(1+u)*g+(-1.5-2*u)*w+(-.5+u)*p+1,M=(-1-f)*g+(1.5+f)*w+.5*p,x=f*g-f*w;for(let y=0;y!==a;++y)r[y]=d*o[A+y]+E*o[l+y]+M*o[c+y]+x*o[h+y];return r}},yl=class extends Ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,A=(n-e)/(s-e),h=1-A;for(let u=0;u!==a;++u)r[u]=o[l+u]*h+o[c+u]*A;return r}},Sl=class extends Ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},_l=class extends Ns{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,A=this.inTangents,h=this.outTangents;if(!A||!h){let p=(n-e)/(s-e),w=1-p;for(let g=0;g!==a;++g)r[g]=o[l+g]*w+o[c+g]*p;return r}let u=a*2,f=t-1;for(let p=0;p!==a;++p){let w=o[l+p],g=o[c+p],d=f*u+p*2,E=h[d],M=h[d+1],x=t*u+p*2,y=A[x],v=A[x+1],m=Z0(n,e,E,y,s);r[p]=Rp(m,w,M,v,g)}return r}};function Rp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function q0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Z0(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Rp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=q0(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var fi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qr(e,this.TimeBufferType),this.values=qr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qr(t.times,Array),values:qr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Kc(t.settings)&&(n.settings={inTangents:qr(t.settings.inTangents,Array),outTangents:qr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new _l(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case sa:e=this.InterpolantFactoryMethodDiscrete;break;case cl:e=this.InterpolantFactoryMethodLinear;break;case jc:e=this.InterpolantFactoryMethodSmooth;break;case eu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ne("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return cl;case this.InterpolantFactoryMethodSmooth:return jc;case this.InterpolantFactoryMethodBezier:return eu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Kc(this.settings)&&(kd(this.settings.inTangents,t),kd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Kc(this.settings)&&(zd(this.settings.inTangents,t),zd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){te("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){te("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&i0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){te("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===jc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],A=t[a+1];if(l!==A&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*n,u=h-n,f=h+n;for(let p=0;p!==n;++p){let w=e[h+p];if(w!==e[u+p]||w!==e[f+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Kc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function kd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function zd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=cl;var Os=class extends fi{constructor(t,e,n){super(t,e,n)}};Os.prototype.ValueTypeName="bool";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=sa;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var Dl=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}};Dl.prototype.ValueTypeName="color";var bl=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}};bl.prototype.ValueTypeName="number";var Il=class extends Ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let A=l+a;l!==A;l+=4)An.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ma=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Il(this.times,this.values,this.getValueSize(),t)}};Ma.prototype.ValueTypeName="quaternion";Ma.prototype.InterpolantFactoryMethodSmooth=void 0;var Gs=class extends fi{constructor(t,e,n){super(t,e,n)}};Gs.prototype.ValueTypeName="string";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=sa;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}};Tl.prototype.ValueTypeName="vector";var Rl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(A){a++,r===!1&&s.onStart!==void 0&&s.onStart(A,o,a),r=!0},this.itemEnd=function(A){o++,s.onProgress!==void 0&&s.onProgress(A,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(A){s.onError!==void 0&&s.onError(A)},this.resolveURL=function(A){return A=A.normalize("NFC"),c?c(A):A},this.setURLModifier=function(A){return c=A,this},this.addHandler=function(A,h){return l.push(A,h),this},this.removeHandler=function(A){let h=l.indexOf(A);return h!==-1&&l.splice(h,2),this},this.getHandler=function(A){for(let h=0,u=l.length;h<u;h+=2){let f=l[h],p=l[h+1];if(f.global&&(f.lastIndex=0),f.test(A))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Pp=new Rl,Pl=class{constructor(t){this.manager=t!==void 0?t:Pp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Pl.DEFAULT_MATERIAL_NAME="__DEFAULT";var go=class extends _n{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},xa=class extends go{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},tu=new Be,Vd=new L,Jd=new L,va=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hs,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new Je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Vd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vd),Jd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Jd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){tu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(tu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===no||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(tu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Wc=new L,qc=new An,Xi=new L,Ba=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Wc,qc,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wc,qc,Xi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Wc,qc,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wc,qc,Xi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ls=new L,Yd=new Et,Xd=new Et,Nn=class extends Ba{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=so*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ta*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return so*2*Math.atan(Math.tan(ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ls.x,Ls.y).multiplyScalar(-t/Ls.z),Ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ls.x,Ls.y).multiplyScalar(-t/Ls.z)}getViewSize(t,e){return this.getViewBounds(t,Yd,Xd),e.subVectors(Xd,Yd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ta*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ou=class extends va{constructor(){super(new Nn(90,1,.5,500)),this.isPointLightShadow=!0}},Ca=class extends go{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ou}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ya=class extends Ba{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,A=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=A*this.view.offsetY,c=a-A*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},au=class extends va{constructor(){super(new ya(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sa=class extends go{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new au}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Zr=-90,jr=1,mo=class extends _n{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nn(Zr,jr,t,e);s.layers=this.layers,this.add(s);let r=new Nn(Zr,jr,t,e);r.layers=this.layers,this.add(r);let o=new Nn(Zr,jr,t,e);o.layers=this.layers,this.add(o);let a=new Nn(Zr,jr,t,e);a.layers=this.layers,this.add(a);let c=new Nn(Zr,jr,t,e);c.layers=this.layers,this.add(c);let l=new Nn(Zr,jr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===wi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===no)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,A]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let w=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=w,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,A),t.setRenderTarget(h,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Fl=class extends Nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ou="\\[\\]\\.:\\/",j0=new RegExp("["+Ou+"]","g"),Gu="[^"+Ou+"]",$0="[^"+Ou.replace("\\.","")+"]",tw=/((?:WC+[\/:])*)/.source.replace("WC",Gu),ew=/(WCOD+)?/.source.replace("WCOD",$0),nw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gu),iw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gu),sw=new RegExp("^"+tw+ew+nw+iw+"$"),rw=["material","materials","bones","map"],Zc=["__proto__","constructor","prototype"],cu=class{constructor(t,e,n){let s=n||tn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},tn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(j0,"")}static parseTrackName(t){let e=sw.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);rw.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(Zc.includes(n)||Zc.includes(e.objectIndex)||Zc.includes(s)||Zc.includes(r)){te("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let A=0;A<t.length;A++)if(t[A].name===l){l=A;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;te("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){te("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=cu;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yC=new Float32Array(1);var Kd=new Be,_a=class{constructor(t,e,n=0,s=1/0){this.ray=new fo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new oo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):te("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Kd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Kd),this}intersectObject(t,e=!0,n=[]){return lu(t,this,n,e),n.sort(Wd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)lu(t[s],this,n,e);return n.sort(Wd),n}};function Wd(i,t){return i.distance-t.distance}function lu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)lu(r[o],t,e,!0)}}var Xu=class Xu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Xu.prototype.isMatrix2=!0;var Au=Xu;function ku(i,t,e,n){let s=ow(n);switch(e){case Du:return i*t;case Vl:return i*t/s.components*s.byteLength;case Jl:return i*t/s.components*s.byteLength;case Vs:return i*t*2/s.components*s.byteLength;case Yl:return i*t*2/s.components*s.byteLength;case bu:return i*t*3/s.components*s.byteLength;case Ni:return i*t*4/s.components*s.byteLength;case Xl:return i*t*4/s.components*s.byteLength;case Ta:case Ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pa:case Fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wl:case Zl:return Math.max(i,16)*Math.max(t,8)/4;case Kl:case ql:return Math.max(i,8)*Math.max(t,8)/2;case jl:case $l:case eA:case nA:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case tA:case Qa:case iA:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sA:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rA:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case oA:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case aA:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case cA:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case lA:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case AA:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case hA:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case uA:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case fA:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case dA:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case pA:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case gA:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case mA:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case wA:case EA:case MA:return Math.ceil(i/4)*Math.ceil(t/4)*16;case xA:case vA:return Math.ceil(i/4)*Math.ceil(t/4)*8;case La:case BA:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ow(i){switch(i){case ii:case Cu:return{byteLength:1,components:1};case xo:case yu:case Ui:return{byteLength:2,components:1};case kl:case zl:return{byteLength:2,components:4};case Hi:case Gl:case Wn:return{byteLength:4,components:1};case Su:case _u:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function eg(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function hw(i){let t=new WeakMap;function e(c,l){let A=c.array,h=c.usage,u=A.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,A,h),c.onUploadCallback();let p;if(A instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&A instanceof Float16Array)p=i.HALF_FLOAT;else if(A instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(A instanceof Int16Array)p=i.SHORT;else if(A instanceof Uint32Array)p=i.UNSIGNED_INT;else if(A instanceof Int32Array)p=i.INT;else if(A instanceof Int8Array)p=i.BYTE;else if(A instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(A instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+A);return{buffer:f,type:p,bytesPerElement:A.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,A){let h=l.array,u=l.updateRanges;if(i.bindBuffer(A,c),u.length===0)i.bufferSubData(A,0,h);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let w=u[f],g=u[p];g.start<=w.start+w.count+1?w.count=Math.max(w.count,g.start+g.count-w.start):(++f,u[f]=g)}u.length=f+1;for(let p=0,w=u.length;p<w;p++){let g=u[p];i.bufferSubData(A,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=t.get(c);(!h||h.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let A=t.get(c);if(A===void 0)t.set(c,e(c,l));else if(A.version<c.version){if(A.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(A.buffer,c,l),A.version=c.version}}return{get:r,remove:o,update:a}}var uw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fw=`#ifdef USE_ALPHAHASH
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
#endif`,dw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ww=`#ifdef USE_AOMAP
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
#endif`,Ew=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mw=`#ifdef USE_BATCHING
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
#endif`,xw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yw=`#ifdef USE_IRIDESCENCE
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
#endif`,Sw=`#ifdef USE_BUMPMAP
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
#endif`,_w=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Iw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Rw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Pw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qw=`#define PI 3.141592653589793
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
} // validated`,Lw=`vec3 transformedNormal = objectNormal;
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
#endif`,Hw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Uw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ow=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gw="gl_FragColor = linearToOutputTexel( gl_FragColor );",kw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zw=`#ifdef USE_ENVMAP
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
#endif`,Vw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jw=`#ifdef USE_ENVMAP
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
#endif`,Yw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xw=`#ifdef USE_ENVMAP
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
#endif`,Kw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ww=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jw=`#ifdef USE_GRADIENTMAP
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
}`,$w=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,eE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,iE=`#ifdef USE_ANISOTROPY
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
#endif`,sE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,oE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,aE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cE=`PhysicalMaterial material;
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
#endif`,lE=`uniform sampler2D dfgLUT;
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
}`,AE=`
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
#endif`,hE=`#if defined( RE_IndirectDiffuse )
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
#endif`,uE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fE=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,dE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,EE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ME=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xE=`#if defined( USE_POINTS_UV )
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
#endif`,vE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,BE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,CE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yE=`#if defined( USE_MORPHCOLORS )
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
#endif`,SE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_E=`#ifdef USE_MORPHTARGETS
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
#endif`,DE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,IE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,TE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,RE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,PE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,FE=`#ifdef USE_NORMALMAP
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
#endif`,QE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,LE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,HE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,UE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,NE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,OE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,GE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,VE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,JE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,YE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,XE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,KE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,WE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qE=`float getShadowMask() {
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
}`,ZE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jE=`#ifdef USE_SKINNING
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
#endif`,$E=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tM=`#ifdef USE_SKINNING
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
#endif`,eM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rM=`#ifdef USE_TRANSMISSION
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
#endif`,oM=`#ifdef USE_TRANSMISSION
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
#endif`,aM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,AM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uM=`uniform sampler2D t2D;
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
}`,fM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dM=`uniform float backgroundBlurriness;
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
}`,pM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mM=`#include <common>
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
}`,wM=`#if DEPTH_PACKING == 3200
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
}`,EM=`#define DISTANCE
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
}`,MM=`#define DISTANCE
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
}`,xM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,BM=`uniform float scale;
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
}`,CM=`uniform vec3 diffuse;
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
}`,yM=`#include <common>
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
}`,SM=`uniform vec3 diffuse;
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
}`,_M=`#define LAMBERT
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
}`,DM=`#define LAMBERT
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
}`,bM=`#define MATCAP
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
}`,IM=`#define MATCAP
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
}`,TM=`#define NORMAL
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
}`,RM=`#define NORMAL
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
}`,PM=`#define PHONG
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
}`,FM=`#define PHONG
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
}`,QM=`#define STANDARD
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
}`,LM=`#define STANDARD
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
}`,HM=`#define TOON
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
}`,UM=`#define TOON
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
}`,NM=`uniform float size;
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
}`,OM=`uniform vec3 diffuse;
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
}`,GM=`#include <common>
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
}`,kM=`uniform vec3 color;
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
}`,zM=`uniform float rotation;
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
}`,VM=`uniform vec3 diffuse;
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
}`,we={alphahash_fragment:uw,alphahash_pars_fragment:fw,alphamap_fragment:dw,alphamap_pars_fragment:pw,alphatest_fragment:gw,alphatest_pars_fragment:mw,aomap_fragment:ww,aomap_pars_fragment:Ew,batching_pars_vertex:Mw,batching_vertex:xw,begin_vertex:vw,beginnormal_vertex:Bw,bsdfs:Cw,iridescence_fragment:yw,bumpmap_pars_fragment:Sw,clipping_planes_fragment:_w,clipping_planes_pars_fragment:Dw,clipping_planes_pars_vertex:bw,clipping_planes_vertex:Iw,color_fragment:Tw,color_pars_fragment:Rw,color_pars_vertex:Pw,color_vertex:Fw,common:Qw,defaultnormal_vertex:Lw,displacementmap_pars_vertex:Hw,displacementmap_vertex:Uw,emissivemap_fragment:Nw,emissivemap_pars_fragment:Ow,colorspace_fragment:Gw,colorspace_pars_fragment:kw,envmap_fragment:zw,envmap_common_pars_fragment:Vw,envmap_pars_fragment:Jw,envmap_pars_vertex:Yw,envmap_physical_pars_fragment:iE,envmap_vertex:Xw,fog_vertex:Kw,fog_pars_vertex:Ww,fog_fragment:qw,fog_pars_fragment:Zw,gradientmap_pars_fragment:jw,lightmap_pars_fragment:$w,lights_lambert_fragment:tE,lights_lambert_pars_fragment:eE,lights_pars_begin:nE,lights_toon_fragment:sE,lights_toon_pars_fragment:rE,lights_phong_fragment:oE,lights_phong_pars_fragment:aE,lights_physical_fragment:cE,lights_physical_pars_fragment:lE,lights_fragment_begin:AE,lights_fragment_maps:hE,lights_fragment_end:uE,lightprobes_pars_fragment:fE,logdepthbuf_fragment:dE,logdepthbuf_pars_fragment:pE,logdepthbuf_pars_vertex:gE,logdepthbuf_vertex:mE,map_fragment:wE,map_pars_fragment:EE,map_particle_fragment:ME,map_particle_pars_fragment:xE,metalnessmap_fragment:vE,metalnessmap_pars_fragment:BE,morphinstance_vertex:CE,morphcolor_vertex:yE,morphnormal_vertex:SE,morphtarget_pars_vertex:_E,morphtarget_vertex:DE,normal_fragment_begin:bE,normal_fragment_maps:IE,normal_pars_fragment:TE,normal_pars_vertex:RE,normal_vertex:PE,normalmap_pars_fragment:FE,clearcoat_normal_fragment_begin:QE,clearcoat_normal_fragment_maps:LE,clearcoat_pars_fragment:HE,iridescence_pars_fragment:UE,opaque_fragment:NE,packing:OE,premultiplied_alpha_fragment:GE,project_vertex:kE,dithering_fragment:zE,dithering_pars_fragment:VE,roughnessmap_fragment:JE,roughnessmap_pars_fragment:YE,shadowmap_pars_fragment:XE,shadowmap_pars_vertex:KE,shadowmap_vertex:WE,shadowmask_pars_fragment:qE,skinbase_vertex:ZE,skinning_pars_vertex:jE,skinning_vertex:$E,skinnormal_vertex:tM,specularmap_fragment:eM,specularmap_pars_fragment:nM,tonemapping_fragment:iM,tonemapping_pars_fragment:sM,transmission_fragment:rM,transmission_pars_fragment:oM,uv_pars_fragment:aM,uv_pars_vertex:cM,uv_vertex:lM,worldpos_vertex:AM,background_vert:hM,background_frag:uM,backgroundCube_vert:fM,backgroundCube_frag:dM,cube_vert:pM,cube_frag:gM,depth_vert:mM,depth_frag:wM,distance_vert:EM,distance_frag:MM,equirect_vert:xM,equirect_frag:vM,linedashed_vert:BM,linedashed_frag:CM,meshbasic_vert:yM,meshbasic_frag:SM,meshlambert_vert:_M,meshlambert_frag:DM,meshmatcap_vert:bM,meshmatcap_frag:IM,meshnormal_vert:TM,meshnormal_frag:RM,meshphong_vert:PM,meshphong_frag:FM,meshphysical_vert:QM,meshphysical_frag:LM,meshtoon_vert:HM,meshtoon_frag:UM,points_vert:NM,points_frag:OM,shadow_vert:GM,shadow_frag:kM,sprite_vert:zM,sprite_frag:VM},ka=class extends Ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new da(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $i(5,5,5),r=new On({name:"CubemapFromEquirect",uniforms:Mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:mr});r.uniforms.tEquirect.value=e;let o=new kt(s,r),a=e.minFilter;return e.minFilter===Cs&&(e.minFilter=Xn),new mo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},DA=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new mo(1,10,null),this._boxMesh=new kt(new $i(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Bs||t.mapping===zs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function bA(i,t,e){return new ka(i,{minFilter:Cs,generateMipmaps:t,type:Ui,colorSpace:ra,depthBuffer:e})}function Bo(i,t,e){return new On({name:i,uniforms:t,vertexShader:we.cube_vert,fragmentShader:e,side:Rn,blending:mr,depthTest:!1,depthWrite:!1})}function Fp(i){return Bo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Qp(i){return Bo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var JM=256,Lp=256,YM=512,qu=class{constructor(t){this._cubeMapGenerator=new DA(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ua(6/r),16),JM),a=Math.min(2*o,Lp),c=2/a,l=2/o,A=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=bA(o,!1,!1),n.texture.minFilter=Xn);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=XM());let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(A*A),u.level.value=Math.log2(h.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*A/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Bs||t.mapping===zs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ua(s),Lp),YM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=bA(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function XM(){return Bo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var It={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},ss={basic:{uniforms:Gn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:Gn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new bt(0)},envMapIntensity:{value:1}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:Gn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:Gn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:Gn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new bt(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:Gn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:Gn([It.points,It.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:Gn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:Gn([It.common,It.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:Gn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:Gn([It.sprite,It.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distance:{uniforms:Gn([It.common,It.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distance_vert,fragmentShader:we.distance_frag},shadow:{uniforms:Gn([It.lights,It.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};ss.physical={uniforms:Gn([ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ce},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};var SA={r:0,b:0,g:0},KM=new Be,ng=new ce;ng.set(-1,0,0,0,1,0,0,0,1);function WM(i,t,e,n,s,r){let o=new bt(0),a=s===!0?0:1,c,l,A=null,h=0,u=null,f=new WeakMap,p=null;function w(y){let v=y.isScene===!0?y.background:null;if(v&&v.isTexture){let m=v.mapping;(m===Bs||m===zs||m===ba||m===Ia)&&y.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=g(y):v=t.get(v)}return v}function g(y){let v=y.background,m=f.get(y);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(y,m));let B=y.backgroundBlurriness;if(m.texture!==v||m.version!==v.pmremVersion||m.blurriness!==B){let D=v.image;if(!(D&&(v.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;p===null&&(p=new qu(i)),m.renderTarget=p.fromTexture(v,B,m.renderTarget),m.texture!==v&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),v.addEventListener("dispose",m.onTextureDispose),m.texture=v),m.version=v.pmremVersion,m.blurriness=B}return m.renderTarget.texture}function d(y){let v=!1,m=w(y);m===null?M(o,a):m&&m.isColor&&(M(m,1),v=!0);let B=i.xr.getEnvironmentBlendMode();B==="additive"?e.buffers.color.setClear(0,0,0,1,r):B==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(y,v){let m=w(v);m&&m.isCubeTexture?(l===void 0&&(l=new kt(new $i(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:Mr(ss.backgroundCube.uniforms),vertexShader:ss.backgroundCube.vertexShader,fragmentShader:ss.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(B,D,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(KM.makeRotationFromEuler(v.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ng),l.material.toneMapped=De.getTransfer(m.colorSpace)!==ze,(A!==m||h!==m.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,A=m,h=m.version,u=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(c===void 0&&(c=new kt(new ni(2,2),new On({name:"BackgroundMaterial",uniforms:Mr(ss.background.uniforms),vertexShader:ss.background.vertexShader,fragmentShader:ss.background.fragmentShader,side:ks,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=m,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=De.getTransfer(m.colorSpace)!==ze,m.matrixAutoUpdate===!0&&m.updateMatrix(),c.material.uniforms.uvTransform.value.copy(m.matrix),(A!==m||h!==m.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,A=m,h=m.version,u=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function M(y,v){y.getRGB(SA,Nu(i)),e.buffers.color.setClear(SA.r,SA.g,SA.b,v,r)}function x(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),a=v,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,M(o,a)},render:d,addToRenderList:E,dispose:x}}function qM(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(I,R,T,H,U){let V=!1,P=h(I,H,T,R);r!==P&&(r=P,l(r.object)),V=f(I,H,T,U),V&&p(I,H,T,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,x(I,R,T,H),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return i.createVertexArray()}function l(I){return i.bindVertexArray(I)}function A(I){return i.deleteVertexArray(I)}function h(I,R,T,H){let U=H.wireframe===!0,V=n[R.id];V===void 0&&(V={},n[R.id]=V);let P=I.isInstancedMesh===!0?I.id:0,O=V[P];O===void 0&&(O={},V[P]=O);let G=O[T.id];G===void 0&&(G={},O[T.id]=G);let K=G[U];return K===void 0&&(K=u(c()),G[U]=K),K}function u(I){let R=[],T=[],H=[];for(let U=0;U<e;U++)R[U]=0,T[U]=0,H[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:T,attributeDivisors:H,object:I,attributes:{},index:null}}function f(I,R,T,H){let U=r.attributes,V=R.attributes,P=0,O=T.getAttributes();for(let G in O)if(O[G].location>=0){let it=U[G],ct=V[G];if(ct===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(ct=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(ct=I.instanceColor)),it===void 0||it.attribute!==ct||ct&&it.data!==ct.data)return!0;P++}return r.attributesNum!==P||r.index!==H}function p(I,R,T,H){let U={},V=R.attributes,P=0,O=T.getAttributes();for(let G in O)if(O[G].location>=0){let it=V[G];it===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(it=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(it=I.instanceColor));let ct={};ct.attribute=it,it&&it.data&&(ct.data=it.data),U[G]=ct,P++}r.attributes=U,r.attributesNum=P,r.index=H}function w(){let I=r.newAttributes;for(let R=0,T=I.length;R<T;R++)I[R]=0}function g(I){d(I,0)}function d(I,R){let T=r.newAttributes,H=r.enabledAttributes,U=r.attributeDivisors;T[I]=1,H[I]===0&&(i.enableVertexAttribArray(I),H[I]=1),U[I]!==R&&(i.vertexAttribDivisor(I,R),U[I]=R)}function E(){let I=r.newAttributes,R=r.enabledAttributes;for(let T=0,H=R.length;T<H;T++)R[T]!==I[T]&&(i.disableVertexAttribArray(T),R[T]=0)}function M(I,R,T,H,U,V,P){P===!0?i.vertexAttribIPointer(I,R,T,U,V):i.vertexAttribPointer(I,R,T,H,U,V)}function x(I,R,T,H){w();let U=H.attributes,V=T.getAttributes(),P=R.defaultAttributeValues;for(let O in V){let G=V[O];if(G.location>=0){let K=U[O];if(K===void 0&&(O==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),O==="instanceColor"&&I.instanceColor&&(K=I.instanceColor)),K!==void 0){let it=K.normalized,ct=K.itemSize,dt=t.get(K);if(dt===void 0)continue;let k=dt.buffer,st=dt.type,pt=dt.bytesPerElement,Dt=st===i.INT||st===i.UNSIGNED_INT||K.gpuType===Gl;if(K.isInterleavedBufferAttribute){let nt=K.data,Lt=nt.isInterleavedBuffer===!0?nt.stride:nt.itemSize,ue=K.offset;if(nt.isInstancedInterleavedBuffer||nt.isInstancedBufferAttribute){for(let gt=0;gt<G.locationSize;gt++)d(G.location+gt,nt.meshPerAttribute);I.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let gt=0;gt<G.locationSize;gt++)g(G.location+gt);i.bindBuffer(i.ARRAY_BUFFER,k);for(let gt=0;gt<G.locationSize;gt++)M(G.location+gt,ct/G.locationSize,st,it,Lt*pt,(ue+ct/G.locationSize*gt)*pt,Dt)}else{if(K.isInstancedBufferAttribute){for(let nt=0;nt<G.locationSize;nt++)d(G.location+nt,K.meshPerAttribute);I.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let nt=0;nt<G.locationSize;nt++)g(G.location+nt);i.bindBuffer(i.ARRAY_BUFFER,k);for(let nt=0;nt<G.locationSize;nt++)M(G.location+nt,ct/G.locationSize,st,it,ct*pt,ct/G.locationSize*nt*pt,Dt)}}else if(P!==void 0){let it=P[O];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(G.location,it);break;case 3:i.vertexAttrib3fv(G.location,it);break;case 4:i.vertexAttrib4fv(G.location,it);break;default:i.vertexAttrib1fv(G.location,it)}}}}E()}function y(){D();for(let I in n){let R=n[I];for(let T in R){let H=R[T];for(let U in H){let V=H[U];for(let P in V)A(V[P].object),delete V[P];delete H[U]}}delete n[I]}}function v(I){if(n[I.id]===void 0)return;let R=n[I.id];for(let T in R){let H=R[T];for(let U in H){let V=H[U];for(let P in V)A(V[P].object),delete V[P];delete H[U]}}delete n[I.id]}function m(I){for(let R in n){let T=n[R];for(let H in T){let U=T[H];if(U[I.id]===void 0)continue;let V=U[I.id];for(let P in V)A(V[P].object),delete V[P];delete U[I.id]}}}function B(I){for(let R in n){let T=n[R],H=I.isInstancedMesh===!0?I.id:0,U=T[H];if(U!==void 0){for(let V in U){let P=U[V];for(let O in P)A(P[O].object),delete P[O];delete U[V]}delete T[H],Object.keys(T).length===0&&delete n[R]}}}function D(){_(),o=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:_,dispose:y,releaseStatesOfGeometry:v,releaseStatesOfObject:B,releaseStatesOfProgram:m,initAttributes:w,enableAttribute:g,disableUnusedAttributes:E}}function ZM(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,A){A!==0&&(i.drawArraysInstanced(n,c,l,A),e.update(l,n,A))}function a(c,l,A){if(A===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,A);let u=0;for(let f=0;f<A;f++)u+=l[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function jM(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==Ni&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let B=m===Ui&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==ii&&m!==Wn&&!B&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",A=c(l);A!==l&&(ne("WebGLRenderer:",l,"not supported, using",A,"instead."),l=A);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:w,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:E,maxVaryings:M,maxFragmentUniforms:x,maxSamples:y,samples:v}}function $M(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Fi,a=new ce,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||n!==0||s;return s=u,n=h.length,f},this.beginShadows=function(){r=!0,A(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=A(h,u,0)},this.setState=function(h,u,f){let p=h.clippingPlanes,w=h.clipIntersection,g=h.clipShadows,d=i.get(h);if(!s||p===null||p.length===0||r&&!g)r?A(null):l();else{let E=r?0:n,M=E*4,x=d.clippingState||null;c.value=x,x=A(p,u,M,f);for(let y=0;y!==M;++y)x[y]=e[y];d.clippingState=x,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function A(h,u,f,p){let w=h!==null?h.length:0,g=null;if(w!==0){if(g=c.value,p!==!0||g===null){let d=f+w*4,E=u.matrixWorldInverse;a.getNormalMatrix(E),(g===null||g.length<d)&&(g=new Float32Array(d));for(let M=0,x=f;M!==w;++M,x+=4)o.copy(h[M]).applyMatrix4(E,a),o.normal.toArray(g,x),g[x+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,g}}var Hp=256,tx=3,ex=20,ig=256,sg=16,nx=3,ix=new L,sx=new bt,IA=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new DA(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=ix}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),A=this._getSourceTarget(!0);e>0&&(A.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,w=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,w===null&&(t.background=c.getClearColor(sx));let g=new mo(n,s,A);return g.position.copy(a),g.update(c,t),c.autoClear=h,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=p,t.background=w,e>0&&(A.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Hp,Ua(t))}_fromTexture(t,e){t.mapping===Bs||t.mapping===zs?this._setSize(t.image.length===0?Hp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=bA(t,!1,!1),n=Math.log2(t)-tx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bA(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=rx(),this._integrationMaterial=ox());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/sg);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-nx)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(ig*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ax());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function rx(){return Bo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ig}u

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
	`)}function ox(){return Bo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sg}},`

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
	`)}function ax(){return Bo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ex}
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
	`)}function cx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===ba||f===Ia)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let w=new ka(p.height);return w.fromEquirectangularTexture(i,u),t.set(u,w),u.addEventListener("dispose",l),a(w.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===ba||f===Ia,w=f===Bs||f===zs;if(p||w){let g=e.get(u),d=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new IA(i)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let E=u.image;return p&&E&&E.height>0||w&&E&&c(E)?(n===null&&(n=new IA(i)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",A),g.texture):null}}}return u}function a(u,f){return f===ba?u.mapping=Bs:f===Ia&&(u.mapping=zs),u}function c(u){let f=0,p=6;for(let w=0;w<p;w++)u[w]!==void 0&&f++;return f===p}function l(u){let f=u.target;f.removeEventListener("dispose",l);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function A(u){let f=u.target;f.removeEventListener("dispose",A);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function lx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Wi("WebGLRenderer: "+n+" extension not supported."),s}}}function Ax(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let w=r.get(p);w&&(t.remove(w),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,w){return s[w.id]!==void 0||(w.addEventListener("dispose",a),s[w.id]=new WeakRef(w),o.register(w,w.id,w),e.memory.geometries++),w}function A(p){let w=p.attributes;for(let g in w)t.update(w[g],i.ARRAY_BUFFER)}function h(p){let w=p.index,g=p.attributes.position,d=0;if(g===void 0)return;let E=w!==null?w.count:g.count-1,M=g.count>=65535?Ao:lo,x=new M(Math.ceil(E/3)*6,1),y=x.array;if(w!==null){let m=w.array;d=w.version;for(let B=0,D=0;B<E;B+=3){let _=m[B+0],I=m[B+1],R=m[B+2];y[D++]=_,y[D++]=I,y[D++]=I,y[D++]=R,y[D++]=R,y[D++]=_}}else{d=g.version;for(let m=0,B=0;m<E;m+=3){let D=m+0,_=m+1,I=m+2;y[B++]=D,y[B++]=_,y[B++]=_,y[B++]=I,y[B++]=I,y[B++]=D}}x.version=d;let v=r.get(p);v&&t.remove(v),r.set(p,x)}function u(p){let w=r.get(p);if(w){let g=p.index;g!==null&&w.version<g.version&&h(p)}else h(p);return r.get(p)}function f(){for(let p in s){let w=s[p].deref();w!==void 0&&c(w)}}return{get:l,update:A,getWireframeAttribute:u,dispose:f}}function hx(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,u){i.drawElements(n,u,r,h*o),e.update(u,n,1)}function l(h,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,h*o,f),e.update(u,n,f))}function A(h,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,h,0,f);let w=0;for(let g=0;g<f;g++)w+=u[g];e.update(w,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=A}function ux(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:te("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function fx(i,t,e){let n=new WeakMap,s=new Je;function r(o,a,c){let l=o.morphTargetInfluences,A=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=A!==void 0?A.length:0,u=n.get(a);if(u===void 0||u.count!==h){let D=function(){m.dispose(),n.delete(a),a.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,w=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),w===!0&&(M=3);let x=a.attributes.position.count*M,y=1;x>t.maxTextureSize&&(y=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let v=new Float32Array(x*y*4*h),m=new la(v,x,y,h);m.type=Wn,m.needsUpdate=!0;let B=M*4;for(let _=0;_<h;_++){let I=g[_],R=d[_],T=E[_],H=x*y*4*_;for(let U=0;U<I.count;U++){let V=U*B;f===!0&&(s.fromBufferAttribute(I,U),v[H+V+0]=s.x,v[H+V+1]=s.y,v[H+V+2]=s.z,v[H+V+3]=0),p===!0&&(s.fromBufferAttribute(R,U),v[H+V+4]=s.x,v[H+V+5]=s.y,v[H+V+6]=s.z,v[H+V+7]=0),w===!0&&(s.fromBufferAttribute(T,U),v[H+V+8]=s.x,v[H+V+9]=s.y,v[H+V+10]=s.z,v[H+V+11]=T.itemSize===4?s.w:1)}}u={count:h,texture:m,size:new Et(x,y)},n.set(a,u),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let w=0;w<l.length;w++)f+=l[w];let p=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function dx(i,t,e,n,s){let r=new WeakMap;function o(l){let A=s.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==A&&(t.update(u),r.set(u,A)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==A&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,A))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==A&&(f.update(),r.set(f,A))}return u}function a(){r=new WeakMap}function c(l){let A=l.target;A.removeEventListener("dispose",c),n.releaseStatesOfObject(A),e.remove(A.instanceMatrix),A.instanceColor!==null&&e.remove(A.instanceColor)}return{update:o,dispose:a}}var px={[gu]:"LINEAR_TONE_MAPPING",[mu]:"REINHARD_TONE_MAPPING",[wu]:"CINEON_TONE_MAPPING",[Da]:"ACES_FILMIC_TONE_MAPPING",[Mu]:"AGX_TONE_MAPPING",[xu]:"NEUTRAL_TONE_MAPPING",[Eu]:"CUSTOM_TONE_MAPPING"};function gx(i,t,e,n,s,r){let o=new Ai(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,A=new be;A.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),A.setAttribute("uv",new Xt([0,2,0,0,2,0],2));let h=new xl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new kt(A,h),f=new ya(-1,1,1,-1,0,1),p=null,w=null,g=!1,d,E=null,M=[],x=!1,y=performance.now();this.setSize=function(v,m){o.setSize(v,m),a!==null&&a.setSize(v,m),c!==null&&c.setSize(v,m);for(let B=0;B<M.length;B++){let D=M[B];D.setSize&&D.setSize(v,m)}},this.setEffects=function(v){M=v,x=M.length>0&&M[0].isRenderPass===!0;let m=o.width,B=o.height;M.length>0&&a===null&&(a=new Ai(m,B,{type:Ui,depthBuffer:!1,stencilBuffer:!1}),c=new Ai(m,B,{type:Ui,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&M.some(_=>_.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&l===null&&(l=new vs(m,B),r===!0&&(l.format=ns,l.type=Er)),o.dispose(),o.depthTexture=D?l:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let _=0;_<M.length;_++){let I=M[_];I.setSize&&I.setSize(m,B),D&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(v,m){if(g||v.toneMapping===es&&M.length===0)return!1;if(E=m,m!==null){let B=m.width,D=m.height;(o.width!==B||o.height!==D)&&this.setSize(B,D)}return x===!1&&v.setRenderTarget(o),d=v.toneMapping,v.toneMapping=es,!0},this.hasRenderPass=function(){return x},this.end=function(v){v.toneMapping=d,g=!0;let m=performance.now(),B=(m-y)/1e3;y=m;let D=o,_=a;for(let I=0;I<M.length;I++){let R=M[I];R.enabled!==!1&&(R.render(v,_,D,B),R.needsSwap!==!1&&(D=_,_=_===a?c:a))}if(p!==v.outputColorSpace||w!==v.toneMapping){p=v.outputColorSpace,w=v.toneMapping,h.defines={},De.getTransfer(p)===ze&&(h.defines.SRGB_TRANSFER="");let I=px[w];I&&(h.defines[I]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=D.texture,v.setRenderTarget(E),v.render(u,f),E=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),A.dispose(),h.dispose()}}var rg=new Kn,og=new vs(1,1),ag=new pa(1),cg=new la,lg=new hl,Ag=new da,Up=[],Np=[],Op=new Float32Array(16),Gp=new Float32Array(9),kp=new Float32Array(4);function Co(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Up[s];if(r===void 0&&(r=new Float32Array(s),Up[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function vn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Bn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function RA(i,t){let e=Np[t];e===void 0&&(e=new Int32Array(t),Np[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function mx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2fv(this.addr,t),Bn(e,t)}}function Ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(vn(e,t))return;i.uniform3fv(this.addr,t),Bn(e,t)}}function Mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4fv(this.addr,t),Bn(e,t)}}function xx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Bn(e,t)}else{if(vn(e,n))return;kp.set(n),i.uniformMatrix2fv(this.addr,!1,kp),Bn(e,n)}}function vx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Bn(e,t)}else{if(vn(e,n))return;Gp.set(n),i.uniformMatrix3fv(this.addr,!1,Gp),Bn(e,n)}}function Bx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Bn(e,t)}else{if(vn(e,n))return;Op.set(n),i.uniformMatrix4fv(this.addr,!1,Op),Bn(e,n)}}function Cx(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2iv(this.addr,t),Bn(e,t)}}function Sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;i.uniform3iv(this.addr,t),Bn(e,t)}}function _x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4iv(this.addr,t),Bn(e,t)}}function Dx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2uiv(this.addr,t),Bn(e,t)}}function Ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;i.uniform3uiv(this.addr,t),Bn(e,t)}}function Tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4uiv(this.addr,t),Bn(e,t)}}function PA(i){return i.version===0&&(i.compareFunction=Ru,i.needsUpdate=!0),i}function Rx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=PA(og):r=rg,e.setTexture2D(t||r,s)}function Px(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||lg,s)}function Fx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=PA(ag):r=Ag,e.setTextureCube(t||r,s)}function Qx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||cg,s)}function Lx(i){switch(i){case 5126:return mx;case 35664:return wx;case 35665:return Ex;case 35666:return Mx;case 35674:return xx;case 35675:return vx;case 35676:return Bx;case 5124:case 35670:return Cx;case 35667:case 35671:return yx;case 35668:case 35672:return Sx;case 35669:case 35673:return _x;case 5125:return Dx;case 36294:return bx;case 36295:return Ix;case 36296:return Tx;case 35678:case 36198:case 36298:case 36306:case 35682:return Rx;case 35679:case 36299:case 36307:return Px;case 35680:case 36300:case 36308:case 36293:return Fx;case 36289:case 36303:case 36311:case 36292:return Qx}}function Hx(i,t){i.uniform1fv(this.addr,t)}function Ux(i,t){let e=Co(t,this.size,2);i.uniform2fv(this.addr,e)}function Nx(i,t){let e=Co(t,this.size,3);i.uniform3fv(this.addr,e)}function Ox(i,t){let e=Co(t,this.size,4);i.uniform4fv(this.addr,e)}function Gx(i,t){let e=Co(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function kx(i,t){let e=Co(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function zx(i,t){let e=Co(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Vx(i,t){i.uniform1iv(this.addr,t)}function Jx(i,t){i.uniform2iv(this.addr,t)}function Yx(i,t){i.uniform3iv(this.addr,t)}function Xx(i,t){i.uniform4iv(this.addr,t)}function Kx(i,t){i.uniform1uiv(this.addr,t)}function Wx(i,t){i.uniform2uiv(this.addr,t)}function qx(i,t){i.uniform3uiv(this.addr,t)}function Zx(i,t){i.uniform4uiv(this.addr,t)}function jx(i,t,e){let n=this.cache,s=t.length,r=RA(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),Bn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=PA(og):o=rg;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function $x(i,t,e){let n=this.cache,s=t.length,r=RA(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),Bn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||lg,r[o])}function tv(i,t,e){let n=this.cache,s=t.length,r=RA(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),Bn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=PA(ag):o=Ag;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function ev(i,t,e){let n=this.cache,s=t.length,r=RA(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),Bn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||cg,r[o])}function nv(i){switch(i){case 5126:return Hx;case 35664:return Ux;case 35665:return Nx;case 35666:return Ox;case 35674:return Gx;case 35675:return kx;case 35676:return zx;case 5124:case 35670:return Vx;case 35667:case 35671:return Jx;case 35668:case 35672:return Yx;case 35669:case 35673:return Xx;case 5125:return Kx;case 36294:return Wx;case 36295:return qx;case 36296:return Zx;case 35678:case 36198:case 36298:case 36306:case 35682:return jx;case 35679:case 36299:case 36307:return $x;case 35680:case 36300:case 36308:case 36293:return tv;case 36289:case 36303:case 36311:case 36292:return ev}}var Zu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Lx(e.type)}},ju=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=nv(e.type)}},$u=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ku=/(\w+)(\])?(\[|\.)?/g;function zp(i,t){i.seq.push(t),i.map[t.id]=t}function iv(i,t,e){let n=i.name,s=n.length;for(Ku.lastIndex=0;;){let r=Ku.exec(n),o=Ku.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){zp(e,l===void 0?new Zu(a,i,t):new ju(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new $u(a),zp(e,h)),e=h}}}var vo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);iv(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Vp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var sv=37297,rv=0;function ov(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Jp=new ce;function av(i){De._getMatrix(Jp,De.workingColorSpace,i);let t=`mat3( ${Jp.elements.map(e=>e.toFixed(4))} )`;switch(De.getTransfer(i)){case oa:return[t,"LinearTransferOETF"];case ze:return[t,"sRGBTransferOETF"];default:return ne("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Yp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+ov(i.getShaderSource(t),a)}else return r}function cv(i,t){let e=av(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var lv={[gu]:"Linear",[mu]:"Reinhard",[wu]:"Cineon",[Da]:"ACESFilmic",[Mu]:"AgX",[xu]:"Neutral",[Eu]:"Custom"};function Av(i,t){let e=lv[t];return e===void 0?(ne("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _A=new L;function hv(){De.getLuminanceCoefficients(_A);let i=_A.x.toFixed(4),t=_A.y.toFixed(4),e=_A.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ga).join(`
`)}function fv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function dv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ga(i){return i!==""}function Xp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Kp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var pv=/^[ \t]*#include +<([\w\d./]+)>/gm;function tf(i){return i.replace(pv,gv)}function gv(i,t){let e=we[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return tf(e)}var mv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wp(i){return i.replace(mv,wv)}function wv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Ev={[gr]:"SHADOWMAP_TYPE_PCF",[wo]:"SHADOWMAP_TYPE_VSM"};function Mv(i){return Ev[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var xv={[zs]:"ENVMAP_MODE_REFRACTION"};function vv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":xv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Bv={[Nl]:"ENVMAP_BLENDING_MULTIPLY",[dp]:"ENVMAP_BLENDING_MIX",[pp]:"ENVMAP_BLENDING_ADD"};function Cv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Bv[i.combine]||"ENVMAP_BLENDING_NONE"}function yv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Mv(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",A=vv(e),h=Cv(e),u=uv(e),f=fv(r),p=s.createProgram(),w,g,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(w=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ga).join(`
`),w.length>0&&(w+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ga).join(`
`),g.length>0&&(g+=`
`)):(w=[qp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+A:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ga).join(`
`),g=[qp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+A:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==es?"#define TONE_MAPPING":"",e.toneMapping!==es?we.tonemapping_pars_fragment:"",e.toneMapping!==es?Av("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,cv("linearToOutputTexel",e.outputColorSpace),hv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ga).join(`
`)),o=tf(o),o=Xp(o,e),o=Kp(o,e),a=tf(a),a=Xp(a,e),a=Kp(a,e),o=Wp(o),a=Wp(a),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,w=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,g=["#define varying in",e.glslVersion===Fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let E=d+w+o,M=d+g+a,x=Vp(s,s.VERTEX_SHADER,E),y=Vp(s,s.FRAGMENT_SHADER,M);s.attachShader(p,x),s.attachShader(p,y),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function v(_){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",R=s.getShaderInfoLog(x)||"",T=s.getShaderInfoLog(y)||"",H=I.trim(),U=R.trim(),V=T.trim(),P=!0,O=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,x,y);else{let G=Yp(s,x,"vertex"),K=Yp(s,y,"fragment");te("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+_.name+`
Material Type: `+_.type+`

Program Info Log: `+H+`
`+G+`
`+K)}else H!==""?ne("WebGLProgram: Program Info Log:",H):(U===""||V==="")&&(O=!1);O&&(_.diagnostics={runnable:P,programLog:H,vertexShader:{log:U,prefix:w},fragmentShader:{log:V,prefix:g}})}s.deleteShader(x),s.deleteShader(y),m=new vo(s,p),B=dv(s,p)}let m;this.getUniforms=function(){return m===void 0&&v(this),m};let B;this.getAttributes=function(){return B===void 0&&v(this),B};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(p,sv)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=x,this.fragmentShader=y,this}var Sv=0,ef=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new nf(t),e.set(t,n)),n}},nf=class{constructor(t){this.id=Sv++,this.code=t,this.usedTimes=0}};function _v(i){return i===Vs||i===Qa||i===La}function Dv(i,t,e,n,s,r){let o=new oo,a=new ef,c=new Set,l=[],A=new Map,h=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return c.add(m),m===0?"uv":`uv${m}`}function p(m,B,D,_,I,R){let T=_.fog,H=I.geometry,U=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?_.environment:null,V=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,P=t.get(m.envMap||U,V),O=u[m.type],G=n.precision;m.precision!==null&&(G=n.getMaxPrecision(m.precision),G!==m.precision&&ne("WebGLProgram.getParameters:",m.precision,"not supported, using",G,"instead."));let K=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,it=K!==void 0?K.length:0,ct=0;H.morphAttributes.position!==void 0&&(ct=1),H.morphAttributes.normal!==void 0&&(ct=2),H.morphAttributes.color!==void 0&&(ct=3);let dt,k,st,pt;if(O){let _t=ss[O];dt=_t.vertexShader,k=_t.fragmentShader}else{dt=m.vertexShader,k=m.fragmentShader;let _t=a.getVertexShaderStage(m),xe=a.getFragmentShaderStage(m);a.update(m,_t,xe),st=_t.id,pt=xe.id}let Dt=i.getRenderTarget(),nt=i.state.buffers.depth.getReversed(),Lt=I.isInstancedMesh===!0,ue=I.isBatchedMesh===!0,gt=!!m.map,jt=!!m.matcap,Ht=!!P,$t=Ht&&P.isPMREMTexture===!0,He=!!m.aoMap,Te=!!m.lightMap,ln=!!m.bumpMap&&m.wireframe===!1,Ee=!!m.normalMap,In=!!m.displacementMap,Ve=!!m.emissiveMap,rn=!!m.metalnessMap,Cn=!!m.roughnessMap,Tn=m.anisotropy>0,Q=m.clearcoat>0,Le=m.diffuseRoughness>0,fe=m.dispersion>0,re=m.retroreflectivity>0,ht=m.iridescence>0,Re=m.sheen>0,Ut=m.transmission>0,ee=Tn&&!!m.anisotropyMap,b=Q&&!!m.clearcoatMap,C=Q&&!!m.clearcoatNormalMap,z=Q&&!!m.clearcoatRoughnessMap,rt=Le&&!!m.diffuseRoughnessMap,$=ht&&!!m.iridescenceMap,mt=ht&&!!m.iridescenceThicknessMap,xt=Re&&!!m.sheenColorMap,j=Re&&!!m.sheenRoughnessMap,tt=!!m.specularMap,wt=!!m.specularColorMap,Nt=!!m.specularIntensityMap,F=Ut&&!!m.transmissionMap,Z=Ut&&!!m.thicknessMap,lt=!!m.gradientMap,ft=!!m.alphaMap,yt=m.alphaTest>0,St=!!m.alphaHash,oe=!!m.extensions,At=es;m.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(At=i.toneMapping);let Me=$t?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,Vt={shaderID:O,shaderType:m.type,shaderName:m.name,vertexShader:dt,fragmentShader:k,defines:m.defines,customVertexShaderID:st,customFragmentShaderID:pt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:G,batching:ue,batchingColor:ue&&I._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&I.instanceColor!==null,instancingMorph:Lt&&I.morphTexture!==null,outputColorSpace:Dt===null?i.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:De.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:gt,matcap:jt,envMap:Ht,envMapMode:Ht&&P.mapping,envMapPMREM:$t,envMapMaxLod:$t?Me.length-1:null,envMapSize:$t?Me[0].width:null,aoMap:He,lightMap:Te,bumpMap:ln,normalMap:Ee,displacementMap:In,emissiveMap:Ve,normalMapObjectSpace:Ee&&m.normalMapType===wp,normalMapTangentSpace:Ee&&m.normalMapType===Ha,packedNormalMap:Ee&&m.normalMapType===Ha&&_v(m.normalMap.format),metalnessMap:rn,roughnessMap:Cn,anisotropy:Tn,anisotropyMap:ee,clearcoat:Q,clearcoatMap:b,clearcoatNormalMap:C,clearcoatRoughnessMap:z,diffuseRoughness:Le,diffuseRoughnessMap:rt,dispersion:fe,retroreflection:re,iridescence:ht,iridescenceMap:$,iridescenceThicknessMap:mt,sheen:Re,sheenColorMap:xt,sheenRoughnessMap:j,specularMap:tt,specularColorMap:wt,specularIntensityMap:Nt,transmission:Ut,transmissionMap:F,thicknessMap:Z,gradientMap:lt,opaque:m.transparent===!1&&m.blending===Eo&&m.alphaToCoverage===!1,alphaMap:ft,alphaTest:yt,alphaHash:St,combine:m.combine,mapUv:gt&&f(m.map.channel),aoMapUv:He&&f(m.aoMap.channel),lightMapUv:Te&&f(m.lightMap.channel),bumpMapUv:ln&&f(m.bumpMap.channel),normalMapUv:Ee&&f(m.normalMap.channel),displacementMapUv:In&&f(m.displacementMap.channel),emissiveMapUv:Ve&&f(m.emissiveMap.channel),metalnessMapUv:rn&&f(m.metalnessMap.channel),roughnessMapUv:Cn&&f(m.roughnessMap.channel),anisotropyMapUv:ee&&f(m.anisotropyMap.channel),clearcoatMapUv:b&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:C&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:$&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(m.sheenRoughnessMap.channel),specularMapUv:tt&&f(m.specularMap.channel),specularColorMapUv:wt&&f(m.specularColorMap.channel),specularIntensityMapUv:Nt&&f(m.specularIntensityMap.channel),transmissionMapUv:F&&f(m.transmissionMap.channel),thicknessMapUv:Z&&f(m.thicknessMap.channel),alphaMapUv:ft&&f(m.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Ee||Tn),vertexNormals:!!H.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!H.attributes.uv&&(gt||ft),fog:!!T,useFog:m.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||H.attributes.normal===void 0&&Ee===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:nt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:ct,numSunLights:B.sun.length,numDirLights:B.directional.length,numPointLights:B.point.length,numSpotLights:B.spot.length,numSpotLightMaps:B.spotLightMap.length,numRectAreaLights:B.rectArea.length,numHemiLights:B.hemi.length,numSunLightShadows:B.sunShadowMap.length,numDirLightShadows:B.directionalShadowMap.length,numPointLightShadows:B.pointShadowMap.length,numSpotLightShadows:B.spotShadowMap.length,numSpotLightShadowsWithMaps:B.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(_t=>_t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:At,decodeVideoTexture:gt&&m.map.isVideoTexture===!0&&De.getTransfer(m.map.colorSpace)===ze,decodeVideoTextureEmissive:Ve&&m.emissiveMap.isVideoTexture===!0&&De.getTransfer(m.emissiveMap.colorSpace)===ze,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===hn,flipSided:m.side===Rn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:oe&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&m.extensions.multiDraw===!0||ue)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Vt.vertexUv1s=c.has(1),Vt.vertexUv2s=c.has(2),Vt.vertexUv3s=c.has(3),c.clear(),Vt}function w(m){let B=[];if(m.shaderID?B.push(m.shaderID):(B.push(m.customVertexShaderID),B.push(m.customFragmentShaderID)),m.defines!==void 0)for(let D in m.defines)B.push(D),B.push(m.defines[D]);return m.isRawShaderMaterial===!1&&(g(B,m),d(B,m)),B.push(m.customProgramCacheKey),B.join()}function g(m,B){m.push(B.precision),m.push(B.outputColorSpace),m.push(B.envMapMode),m.push(B.envMapPMREM),m.push(B.envMapMaxLod),m.push(B.envMapSize),m.push(B.mapUv),m.push(B.alphaMapUv),m.push(B.lightMapUv),m.push(B.aoMapUv),m.push(B.bumpMapUv),m.push(B.normalMapUv),m.push(B.displacementMapUv),m.push(B.emissiveMapUv),m.push(B.metalnessMapUv),m.push(B.roughnessMapUv),m.push(B.anisotropyMapUv),m.push(B.clearcoatMapUv),m.push(B.clearcoatNormalMapUv),m.push(B.clearcoatRoughnessMapUv),m.push(B.diffuseRoughnessMapUv),m.push(B.iridescenceMapUv),m.push(B.iridescenceThicknessMapUv),m.push(B.sheenColorMapUv),m.push(B.sheenRoughnessMapUv),m.push(B.specularMapUv),m.push(B.specularColorMapUv),m.push(B.specularIntensityMapUv),m.push(B.transmissionMapUv),m.push(B.thicknessMapUv),m.push(B.combine),m.push(B.fogExp2),m.push(B.sizeAttenuation),m.push(B.morphTargetsCount),m.push(B.numSunLights),m.push(B.numDirLights),m.push(B.numPointLights),m.push(B.numSpotLights),m.push(B.numSpotLightMaps),m.push(B.numHemiLights),m.push(B.numRectAreaLights),m.push(B.numSunLightShadows),m.push(B.numDirLightShadows),m.push(B.numPointLightShadows),m.push(B.numSpotLightShadows),m.push(B.numSpotLightShadowsWithMaps),m.push(B.numLightProbeGrids),m.push(B.shadowMapType),m.push(B.toneMapping),m.push(B.numClippingPlanes),m.push(B.numClipIntersection),m.push(B.depthPacking)}function d(m,B){o.disableAll(),B.instancing&&o.enable(0),B.instancingColor&&o.enable(1),B.instancingMorph&&o.enable(2),B.matcap&&o.enable(3),B.envMap&&o.enable(4),B.normalMapObjectSpace&&o.enable(5),B.normalMapTangentSpace&&o.enable(6),B.clearcoat&&o.enable(7),B.iridescence&&o.enable(8),B.alphaTest&&o.enable(9),B.vertexColors&&o.enable(10),B.vertexAlphas&&o.enable(11),B.vertexUv1s&&o.enable(12),B.vertexUv2s&&o.enable(13),B.vertexUv3s&&o.enable(14),B.vertexTangents&&o.enable(15),B.anisotropy&&o.enable(16),B.alphaHash&&o.enable(17),B.batching&&o.enable(18),B.dispersion&&o.enable(19),B.retroreflection&&o.enable(24),B.diffuseRoughness&&o.enable(25),B.batchingColor&&o.enable(20),B.gradientMap&&o.enable(21),B.packedNormalMap&&o.enable(22),B.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),B.fog&&o.enable(0),B.useFog&&o.enable(1),B.flatShading&&o.enable(2),B.logarithmicDepthBuffer&&o.enable(3),B.reversedDepthBuffer&&o.enable(4),B.skinning&&o.enable(5),B.morphTargets&&o.enable(6),B.morphNormals&&o.enable(7),B.morphColors&&o.enable(8),B.premultipliedAlpha&&o.enable(9),B.shadowMapEnabled&&o.enable(10),B.doubleSided&&o.enable(11),B.flipSided&&o.enable(12),B.useDepthPacking&&o.enable(13),B.dithering&&o.enable(14),B.transmission&&o.enable(15),B.sheen&&o.enable(16),B.opaque&&o.enable(17),B.pointsUvs&&o.enable(18),B.decodeVideoTexture&&o.enable(19),B.decodeVideoTextureEmissive&&o.enable(20),B.alphaToCoverage&&o.enable(21),B.numLightProbeGrids>0&&o.enable(22),B.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function E(m){let B=u[m.type],D;if(B){let _=ss[B];D=Tp.clone(_.uniforms)}else D=m.uniforms;return D}function M(m,B){let D=A.get(B);return D!==void 0?++D.usedTimes:(D=new yv(i,B,m,s),l.push(D),A.set(B,D)),D}function x(m){if(--m.usedTimes===0){let B=l.indexOf(m);l[B]=l[l.length-1],l.pop(),A.delete(m.cacheKey),m.destroy()}}function y(m){a.remove(m)}function v(){a.dispose()}return{getParameters:p,getProgramCacheKey:w,getUniforms:E,acquireProgram:M,releaseProgram:x,releaseShaderCache:y,programs:l,dispose:v}}function bv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Iv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Zp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function jp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,w,g,d){let E=i[t];return E===void 0?(E={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:w,renderOrder:u.renderOrder,z:g,group:d},i[t]=E):(E.id=u.id,E.object=u,E.geometry=f,E.material=p,E.materialVariant=o(u),E.groupOrder=w,E.renderOrder=u.renderOrder,E.z=g,E.group=d),t++,E}function c(u,f,p,w,g,d,E){E.reversedDepth===!0&&(g=-g);let M=a(u,f,p,w,g,d);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):e.push(M)}function l(u,f,p,w,g,d){let E=a(u,f,p,w,g,d);p.transmission>0?n.unshift(E):p.transparent===!0?s.unshift(E):e.unshift(E)}function A(u,f){e.length>1&&e.sort(u||Iv),n.length>1&&n.sort(f||Zp),s.length>1&&s.sort(f||Zp)}function h(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:A}}function Tv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new jp,i.set(n,[o])):s>=r.length?(o=new jp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Rv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new bt};break;case"SpotLight":e={position:new L,direction:new L,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function Pv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Fv=0;function Qv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Lv(i){let t=new Rv,e=Pv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new Be,o=new Be;function a(l){let A=0,h=0,u=0,f=0,p=0,w=0,g=0,d=0,E=0,M=0,x=0,y=0,v=0,m=0,B=0,D=0;l.sort(Qv);for(let I=0,R=l.length;I<R;I++){let T=l[I],H=T.color,U=T.intensity,V=T.distance,P=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===Vs?P=T.shadow.map.texture:P=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)A+=H.r*U,h+=H.g*U,u+=H.b*U;else if(T.isSunLight){let O=t.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let G=T.shadow,K=e.get(T);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[p]=K,n.sunShadowMap[p]=P;let it=G.getViewportCount();for(let ct=0;ct<it;ct++)n.sunShadowMatrix[w+ct]=G.getMatrix(ct),n.sunShadowCascade[w+ct]=G._cascadeData[ct];w+=it,p++}n.sun[f]=O,f++}else if(T.isDirectionalLight){let O=t.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let G=T.shadow,K=e.get(T);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize=G.mapSize,n.directionalShadow[g]=K,n.directionalShadowMap[g]=P,n.directionalShadowMatrix[g]=T.shadow.matrix,y++}n.directional[g]=O,g++}else if(T.isSpotLight){let O=t.get(T);O.position.setFromMatrixPosition(T.matrixWorld),O.color.copy(H).multiplyScalar(U),O.distance=V,O.coneCos=Math.cos(T.angle),O.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),O.decay=T.decay,n.spot[E]=O;let G=T.shadow;if(T.map&&(n.spotLightMap[B]=T.map,B++,G.updateMatrices(T),T.castShadow&&D++),n.spotLightMatrix[E]=G.matrix,T.castShadow){let K=e.get(T);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize=G.mapSize,n.spotShadow[E]=K,n.spotShadowMap[E]=P,m++}E++}else if(T.isRectAreaLight){let O=t.get(T);O.color.copy(H).multiplyScalar(U),O.halfWidth.set(T.width*.5,0,0),O.halfHeight.set(0,T.height*.5,0),n.rectArea[M]=O,M++}else if(T.isPointLight){let O=t.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity),O.distance=T.distance,O.decay=T.decay,T.castShadow){let G=T.shadow,K=e.get(T);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize=G.mapSize,K.shadowCameraNear=G.camera.near,K.shadowCameraFar=G.camera.far,n.pointShadow[d]=K,n.pointShadowMap[d]=P,n.pointShadowMatrix[d]=T.shadow.matrix,v++}n.point[d]=O,d++}else if(T.isHemisphereLight){let O=t.get(T);O.skyColor.copy(T.color).multiplyScalar(U),O.groundColor.copy(T.groundColor).multiplyScalar(U),n.hemi[x]=O,x++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=A,n.ambient[1]=h,n.ambient[2]=u;let _=n.hash;(_.sunLength!==f||_.directionalLength!==g||_.pointLength!==d||_.spotLength!==E||_.rectAreaLength!==M||_.hemiLength!==x||_.numSunShadows!==p||_.numDirectionalShadows!==y||_.numPointShadows!==v||_.numSpotShadows!==m||_.numSpotMaps!==B)&&(n.sun.length=f,n.directional.length=g,n.spot.length=E,n.rectArea.length=M,n.point.length=d,n.hemi.length=x,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=w,n.sunShadowCascade.length=w,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+B-D,n.spotLightMap.length=B,n.numSpotLightShadowsWithMaps=D,_.sunLength=f,_.directionalLength=g,_.pointLength=d,_.spotLength=E,_.rectAreaLength=M,_.hemiLength=x,_.numSunShadows=p,_.numDirectionalShadows=y,_.numPointShadows=v,_.numSpotShadows=m,_.numSpotMaps=B,n.version=Fv++)}function c(l,A){let h=0,u=0,f=0,p=0,w=0,g=0,d=A.matrixWorldInverse;for(let E=0,M=l.length;E<M;E++){let x=l[E];if(x.isSunLight){let y=n.sun[h];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(d),h++}else if(x.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(d),u++}else if(x.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(d),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(d),p++}else if(x.isRectAreaLight){let y=n.rectArea[w];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(d),o.identity(),r.copy(x.matrixWorld),r.premultiply(d),o.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),w++}else if(x.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(d),f++}else if(x.isHemisphereLight){let y=n.hemi[g];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(d),g++}}}return{setup:a,setupView:c,state:n}}function $p(i){let t=new Lv(i),e=[],n=[],s=[];function r(h){A.camera=h,e.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){n.push(h)}function c(){t.setup(e),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function l(h){t.setupView(e,h)}let A={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:A,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Hv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new $p(i),t.set(s,[a])):r>=o.length?(a=new $p(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Uv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nv=`uniform sampler2D shadow_pass;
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
}`,Ov=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Gv=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],tg=new Be,Oa=new L,Wu=new L;function kv(i,t,e){let n=new Hs,s=new Et,r=new Et,o=new Je,a=new vl,c=new Bl,l={},A=e.maxTextureSize,h={[ks]:Rn,[Rn]:ks,[hn]:hn},u=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:Uv,fragmentShader:Nv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new be;p.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new kt(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gr;let d=this.type;this.render=function(v,m,B){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;this.type===jd&&(ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=gr);let D=i.getRenderTarget(),_=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),R=i.state;R.setBlending(mr),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let T=d!==this.type;T&&m.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(U=>U.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,U=v.length;H<U;H++){let V=v[H],P=V.shadow;if(P===void 0){ne("WebGLShadowMap:",V,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let O=P.getFrameExtents();s.multiply(O),r.copy(P.mapSize),(s.x>A||s.y>A)&&(s.x>A&&(r.x=Math.floor(A/O.x),s.x=r.x*O.x,P.mapSize.x=r.x),s.y>A&&(r.y=Math.floor(A/O.y),s.y=r.y*O.y,P.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(P.camera._reversedDepth=G,P.map===null||T===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===wo){if(V.isPointLight){ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new Ai(s.x,s.y,{format:Vs,type:Ui,minFilter:Xn,magFilter:Xn,generateMipmaps:!1}),P.map.texture.name=V.name+".shadowMap",P.map.depthTexture=new vs(s.x,s.y,Wn),P.map.depthTexture.name=V.name+".shadowMapDepth",P.map.depthTexture.format=qi,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=en,P.map.depthTexture.magFilter=en}else V.isPointLight?(P.map=new ka(s.x),P.map.depthTexture=new pa(s.x,Hi)):(P.map=new Ai(s.x,s.y),P.map.depthTexture=new vs(s.x,s.y,Hi)),P.map.depthTexture.name=V.name+".shadowMap",P.map.depthTexture.format=qi,this.type===gr?(P.map.depthTexture.compareFunction=G?Tu:Iu,P.map.depthTexture.minFilter=Xn,P.map.depthTexture.magFilter=Xn):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=en,P.map.depthTexture.magFilter=en);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);let K=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();V.isPointLight!==!0&&P.updateMatrices(V,B);let it=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:B.layers;for(let ct=0;ct<K;ct++){let dt=P.getCamera(ct);if(V.isPointLight){let k=P.camera,st=P.matrix,pt=V.distance||k.far;pt!==k.far&&(k.far=pt,k.updateProjectionMatrix()),Oa.setFromMatrixPosition(V.matrixWorld),k.position.copy(Oa),Wu.copy(k.position),Wu.add(Ov[ct]),k.up.copy(Gv[ct]),k.lookAt(Wu),k.updateMatrixWorld(),st.makeTranslation(-Oa.x,-Oa.y,-Oa.z),tg.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),P._frustum.setFromProjectionMatrix(tg,k.coordinateSystem,k.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)i.setRenderTarget(P.map,ct),i.clear();else{ct===0&&(i.setRenderTarget(P.map),i.clear());let k=P.getViewport(ct);o.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),R.viewport(o)}n=P.getFrustum(ct),x(m,B,dt,V,it,this.type)}P.isPointLightShadow!==!0&&this.type===wo&&E(P,B),P.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(D,_,I)};function E(v,m){let B=t.update(w);u.defines.VSM_SAMPLES!==v.blurSamples&&(u.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null?v.mapPass=new Ai(s.x,s.y,{format:Vs,type:Ui}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),u.uniforms.shadow_pass.value=v.map.depthTexture,u.uniforms.resolution.value.set(v.map.width,v.map.height),u.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(m,null,B,u,w,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(m,null,B,f,w,null)}function M(v,m,B,D){let _=null,I=B.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(I!==void 0)_=I;else if(_=B.isPointLight===!0?c:a,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let R=_.uuid,T=m.uuid,H=l[R];H===void 0&&(H={},l[R]=H);let U=H[T];U===void 0&&(U=_.clone(),H[T]=U,m.addEventListener("dispose",y)),_=U}if(_.visible=m.visible,_.wireframe=m.wireframe,D===wo?_.side=m.shadowSide!==null?m.shadowSide:m.side:_.side=m.shadowSide!==null?m.shadowSide:h[m.side],_.alphaMap=m.alphaMap,_.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,_.map=m.map,_.clipShadows=m.clipShadows,_.clippingPlanes=m.clippingPlanes,_.clipIntersection=m.clipIntersection,_.displacementMap=m.displacementMap,_.displacementScale=m.displacementScale,_.displacementBias=m.displacementBias,_.wireframeLinewidth=m.wireframeLinewidth,_.linewidth=m.linewidth,B.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let R=i.properties.get(_);R.light=B}return _}function x(v,m,B,D,_,I){if(v.visible===!1)return;if(v.layers.test(_)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&I===wo)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,v.matrixWorld);let H=t.update(v),U=v.material;if(Array.isArray(U)){let V=H.groups;for(let P=0,O=V.length;P<O;P++){let G=V[P],K=U[G.materialIndex];if(K&&K.visible){let it=M(v,K,D,I);v.onBeforeShadow(i,v,m,B,H,it,G),i.renderBufferDirect(B,null,H,it,v,G),v.onAfterShadow(i,v,m,B,H,it,G)}}}else if(U.visible){let V=M(v,U,D,I);v.onBeforeShadow(i,v,m,B,H,V,null),i.renderBufferDirect(B,null,H,V,v,null),v.onAfterShadow(i,v,m,B,H,V,null)}}let T=v.children;for(let H=0,U=T.length;H<U;H++)x(T[H],m,B,D,_,I)}function y(v){v.target.removeEventListener("dispose",y);for(let B in l){let D=l[B],_=v.target.uuid;_ in D&&(D[_].dispose(),delete D[_])}}}function zv(i,t){function e(){let F=!1,Z=new Je,lt=null,ft=new Je(0,0,0,0);return{setMask:function(yt){lt!==yt&&!F&&(i.colorMask(yt,yt,yt,yt),lt=yt)},setLocked:function(yt){F=yt},setClear:function(yt,St,oe,At,Me){Me===!0&&(yt*=At,St*=At,oe*=At),Z.set(yt,St,oe,At),ft.equals(Z)===!1&&(i.clearColor(yt,St,oe,At),ft.copy(Z))},reset:function(){F=!1,lt=null,ft.set(-1,0,0,0)}}}function n(){let F=!1,Z=!1,lt=null,ft=null,yt=null;return{setReversed:function(St){if(Z!==St){let oe=t.get("EXT_clip_control");St?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT),Z=St;let At=yt;yt=null,this.setClear(At)}},getReversed:function(){return Z},setTest:function(St){St?nt(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(St){lt!==St&&!F&&(i.depthMask(St),lt=St)},setFunc:function(St){if(Z&&(St=Dp[St]),ft!==St){switch(St){case tl:i.depthFunc(i.NEVER);break;case el:i.depthFunc(i.ALWAYS);break;case nl:i.depthFunc(i.LESS);break;case to:i.depthFunc(i.LEQUAL);break;case il:i.depthFunc(i.EQUAL);break;case sl:i.depthFunc(i.GEQUAL);break;case rl:i.depthFunc(i.GREATER);break;case ol:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=St}},setLocked:function(St){F=St},setClear:function(St){yt!==St&&(yt=St,Z&&(St=1-St),i.clearDepth(St))},reset:function(){F=!1,lt=null,ft=null,yt=null,Z=!1}}}function s(){let F=!1,Z=null,lt=null,ft=null,yt=null,St=null,oe=null,At=null,Me=null;return{setTest:function(Vt){F||(Vt?nt(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(Vt){Z!==Vt&&!F&&(i.stencilMask(Vt),Z=Vt)},setFunc:function(Vt,_t,xe){(lt!==Vt||ft!==_t||yt!==xe)&&(i.stencilFunc(Vt,_t,xe),lt=Vt,ft=_t,yt=xe)},setOp:function(Vt,_t,xe){(St!==Vt||oe!==_t||At!==xe)&&(i.stencilOp(Vt,_t,xe),St=Vt,oe=_t,At=xe)},setLocked:function(Vt){F=Vt},setClear:function(Vt){Me!==Vt&&(i.clearStencil(Vt),Me=Vt)},reset:function(){F=!1,Z=null,lt=null,ft=null,yt=null,St=null,oe=null,At=null,Me=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,A={},h={},u={},f=new WeakMap,p=[],w=null,g=!1,d=null,E=null,M=null,x=null,y=null,v=null,m=null,B=new bt(0,0,0),D=0,_=!1,I=null,R=null,T=null,H=null,U=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,O=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(G)[1]),P=O>=1):G.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),P=O>=2);let K=null,it={},ct=i.getParameter(i.SCISSOR_BOX),dt=i.getParameter(i.VIEWPORT),k=new Je().fromArray(ct),st=new Je().fromArray(dt);function pt(F,Z,lt,ft){let yt=new Uint8Array(4),St=i.createTexture();i.bindTexture(F,St),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let oe=0;oe<lt;oe++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(Z+oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return St}let Dt={};Dt[i.TEXTURE_2D]=pt(i.TEXTURE_2D,i.TEXTURE_2D,1),Dt[i.TEXTURE_CUBE_MAP]=pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[i.TEXTURE_2D_ARRAY]=pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Dt[i.TEXTURE_3D]=pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(i.DEPTH_TEST),o.setFunc(to),Ee(!1),In(hu),nt(i.CULL_FACE),Te(mr);function nt(F){A[F]!==!0&&(i.enable(F),A[F]=!0)}function Lt(F){A[F]!==!1&&(i.disable(F),A[F]=!1)}function ue(F,Z){return F===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Z&&u[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),u[i.DRAW_FRAMEBUFFER]=Z,u[i.READ_FRAMEBUFFER]=Z,!0):u[F]===Z?!1:(i.bindFramebuffer(F,Z),u[F]=Z,!0)}function gt(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),u[F]||null}function jt(F,Z){let lt=p,ft=!1;if(F){lt=f.get(Z),lt===void 0&&(lt=[],f.set(Z,lt));let yt=F.textures;if(lt.length!==yt.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let St=0,oe=yt.length;St<oe;St++)lt[St]=i.COLOR_ATTACHMENT0+St;lt.length=yt.length,ft=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,ft=!0);ft&&i.drawBuffers(lt)}function Ht(F){return w!==F?(i.useProgram(F),w=F,!0):!1}let $t={[wr]:i.FUNC_ADD,[$d]:i.FUNC_SUBTRACT,[tp]:i.FUNC_REVERSE_SUBTRACT};$t[ep]=i.MIN,$t[np]=i.MAX;let He={[Hl]:i.ZERO,[ip]:i.ONE,[Ul]:i.SRC_COLOR,[du]:i.SRC_ALPHA,[lp]:i.SRC_ALPHA_SATURATE,[ap]:i.DST_COLOR,[rp]:i.DST_ALPHA,[sp]:i.ONE_MINUS_SRC_COLOR,[pu]:i.ONE_MINUS_SRC_ALPHA,[cp]:i.ONE_MINUS_DST_COLOR,[op]:i.ONE_MINUS_DST_ALPHA,[Ap]:i.CONSTANT_COLOR,[hp]:i.ONE_MINUS_CONSTANT_COLOR,[up]:i.CONSTANT_ALPHA,[fp]:i.ONE_MINUS_CONSTANT_ALPHA};function Te(F,Z,lt,ft,yt,St,oe,At,Me,Vt){if(F===mr){g===!0&&(Lt(i.BLEND),g=!1);return}if(g===!1&&(nt(i.BLEND),g=!0),F!==Ll){if(F!==d||Vt!==_){if((E!==wr||y!==wr)&&(i.blendEquation(i.FUNC_ADD),E=wr,y=wr),Vt)switch(F){case Eo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mo:i.blendFunc(i.ONE,i.ONE);break;case uu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:te("WebGLState: Invalid blending: ",F);break}else switch(F){case Eo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case uu:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fu:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",F);break}M=null,x=null,v=null,m=null,B.set(0,0,0),D=0,d=F,_=Vt}return}yt=yt||Z,St=St||lt,oe=oe||ft,(Z!==E||yt!==y)&&(i.blendEquationSeparate($t[Z],$t[yt]),E=Z,y=yt),(lt!==M||ft!==x||St!==v||oe!==m)&&(i.blendFuncSeparate(He[lt],He[ft],He[St],He[oe]),M=lt,x=ft,v=St,m=oe),(At.equals(B)===!1||Me!==D)&&(i.blendColor(At.r,At.g,At.b,Me),B.copy(At),D=Me),d=F,_=!1}function ln(F,Z){F.side===hn?Lt(i.CULL_FACE):nt(i.CULL_FACE);let lt=F.side===Rn;Z&&(lt=!lt),Ee(lt),F.blending===Eo&&F.transparent===!1?Te(mr):Te(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let ft=F.stencilWrite;a.setTest(ft),ft&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),rn(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(F){I!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),I=F)}function In(F){F!==qd?(nt(i.CULL_FACE),F!==R&&(F===hu?i.cullFace(i.BACK):F===Zd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),R=F}function Ve(F){F!==T&&(P&&i.lineWidth(F),T=F)}function rn(F,Z,lt){F?(nt(i.POLYGON_OFFSET_FILL),(H!==Z||U!==lt)&&(H=Z,U=lt,o.getReversed()&&(Z=-Z,lt=-lt),i.polygonOffset(Z,lt))):Lt(i.POLYGON_OFFSET_FILL)}function Cn(F){F?nt(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function Tn(F){F===void 0&&(F=i.TEXTURE0+V-1),K!==F&&(i.activeTexture(F),K=F)}function Q(F,Z,lt){lt===void 0&&(K===null?lt=i.TEXTURE0+V-1:lt=K);let ft=it[lt];ft===void 0&&(ft={type:void 0,texture:void 0},it[lt]=ft),(ft.type!==F||ft.texture!==Z)&&(K!==lt&&(i.activeTexture(lt),K=lt),i.bindTexture(F,Z||Dt[F]),ft.type=F,ft.texture=Z)}function Le(){let F=it[K];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function fe(){try{i.compressedTexImage2D(...arguments)}catch(F){te("WebGLState:",F)}}function re(){try{i.compressedTexImage3D(...arguments)}catch(F){te("WebGLState:",F)}}function ht(){try{i.texSubImage2D(...arguments)}catch(F){te("WebGLState:",F)}}function Re(){try{i.texSubImage3D(...arguments)}catch(F){te("WebGLState:",F)}}function Ut(){try{i.compressedTexSubImage2D(...arguments)}catch(F){te("WebGLState:",F)}}function ee(){try{i.compressedTexSubImage3D(...arguments)}catch(F){te("WebGLState:",F)}}function b(){try{i.texStorage2D(...arguments)}catch(F){te("WebGLState:",F)}}function C(){try{i.texStorage3D(...arguments)}catch(F){te("WebGLState:",F)}}function z(){try{i.texImage2D(...arguments)}catch(F){te("WebGLState:",F)}}function rt(){try{i.texImage3D(...arguments)}catch(F){te("WebGLState:",F)}}function $(F){return h[F]!==void 0?h[F]:i.getParameter(F)}function mt(F,Z){h[F]!==Z&&(i.pixelStorei(F,Z),h[F]=Z)}function xt(F){k.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),k.copy(F))}function j(F){st.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),st.copy(F))}function tt(F,Z){let lt=l.get(Z);lt===void 0&&(lt=new WeakMap,l.set(Z,lt));let ft=lt.get(F);ft===void 0&&(ft=i.getUniformBlockIndex(Z,F.name),i.uniformBlockBinding(Z,ft,ft),lt.set(F,ft))}function wt(F,Z,lt){let yt=l.get(Z).get(F);c[yt]!==lt&&(i.bindBufferBase(i.UNIFORM_BUFFER,yt,lt),c[yt]=lt)}function Nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),A={},h={},K=null,it={},u={},c={},f=new WeakMap,p=[],w=null,g=!1,d=null,E=null,M=null,x=null,y=null,v=null,m=null,B=new bt(0,0,0),D=0,_=!1,I=null,R=null,T=null,H=null,U=null,k.set(0,0,i.canvas.width,i.canvas.height),st.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:nt,disable:Lt,bindFramebuffer:ue,getBoundFramebuffer:gt,drawBuffers:jt,useProgram:Ht,setBlending:Te,setMaterial:ln,setFlipSided:Ee,setCullFace:In,setLineWidth:Ve,setPolygonOffset:rn,setScissorTest:Cn,activeTexture:Tn,bindTexture:Q,unbindTexture:Le,compressedTexImage2D:fe,compressedTexImage3D:re,texImage2D:z,texImage3D:rt,pixelStorei:mt,getParameter:$,updateUBOMapping:tt,uniformBlockBinding:wt,texStorage2D:b,texStorage3D:C,texSubImage2D:ht,texSubImage3D:Re,compressedTexSubImage2D:Ut,compressedTexSubImage3D:ee,scissor:xt,viewport:j,reset:Nt}}function Vv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Et,A=new WeakMap,h=new Set,u,f=new WeakMap,p=new Set,w=new FinalizationRegistry(b=>p.delete(b)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(b,C){return g?new OffscreenCanvas(b,C):aa("canvas")}function E(b,C,z){let rt=1,$=ee(b);if(($.width>z||$.height>z)&&(rt=z/Math.max($.width,$.height)),rt<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let mt=Math.floor(rt*$.width),xt=Math.floor(rt*$.height);u===void 0&&(u=d(mt,xt));let j=C?d(mt,xt):u;return j.width=mt,j.height=xt,j.getContext("2d").drawImage(b,0,0,mt,xt),ne("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+mt+"x"+xt+")."),j}else return"data"in b&&ne("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),b;return b}function M(b){return b.type===Wn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:b.generateMipmaps}function x(b){i.generateMipmap(b)}function y(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(b,C,z,rt,$,mt=!1){if(b!==null){if(i[b]!==void 0)return i[b];ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let xt;rt&&(xt=t.get("EXT_texture_norm16"),xt||ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=C;if(C===i.RED&&(z===i.FLOAT&&(j=i.R32F),z===i.HALF_FLOAT&&(j=i.R16F),z===i.UNSIGNED_BYTE&&(j=i.R8),z===i.UNSIGNED_SHORT&&xt&&(j=xt.R16_EXT),z===i.SHORT&&xt&&(j=xt.R16_SNORM_EXT)),C===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(j=i.R8UI),z===i.UNSIGNED_SHORT&&(j=i.R16UI),z===i.UNSIGNED_INT&&(j=i.R32UI),z===i.BYTE&&(j=i.R8I),z===i.SHORT&&(j=i.R16I),z===i.INT&&(j=i.R32I)),C===i.RG&&(z===i.FLOAT&&(j=i.RG32F),z===i.HALF_FLOAT&&(j=i.RG16F),z===i.UNSIGNED_BYTE&&(j=i.RG8),z===i.UNSIGNED_SHORT&&xt&&(j=xt.RG16_EXT),z===i.SHORT&&xt&&(j=xt.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(j=i.RG8UI),z===i.UNSIGNED_SHORT&&(j=i.RG16UI),z===i.UNSIGNED_INT&&(j=i.RG32UI),z===i.BYTE&&(j=i.RG8I),z===i.SHORT&&(j=i.RG16I),z===i.INT&&(j=i.RG32I)),C===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(j=i.RGB8UI),z===i.UNSIGNED_SHORT&&(j=i.RGB16UI),z===i.UNSIGNED_INT&&(j=i.RGB32UI),z===i.BYTE&&(j=i.RGB8I),z===i.SHORT&&(j=i.RGB16I),z===i.INT&&(j=i.RGB32I)),C===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),z===i.UNSIGNED_INT&&(j=i.RGBA32UI),z===i.BYTE&&(j=i.RGBA8I),z===i.SHORT&&(j=i.RGBA16I),z===i.INT&&(j=i.RGBA32I)),C===i.RGB&&(z===i.UNSIGNED_SHORT&&xt&&(j=xt.RGB16_EXT),z===i.SHORT&&xt&&(j=xt.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),C===i.RGBA){let tt=mt?oa:De.getTransfer($);z===i.FLOAT&&(j=i.RGBA32F),z===i.HALF_FLOAT&&(j=i.RGBA16F),z===i.UNSIGNED_BYTE&&(j=tt===ze?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&xt&&(j=xt.RGBA16_EXT),z===i.SHORT&&xt&&(j=xt.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function m(b,C){let z;return b?C===null||C===Hi||C===Er?z=i.DEPTH24_STENCIL8:C===Wn?z=i.DEPTH32F_STENCIL8:C===xo&&(z=i.DEPTH24_STENCIL8,ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Hi||C===Er?z=i.DEPTH_COMPONENT24:C===Wn?z=i.DEPTH_COMPONENT32F:C===xo&&(z=i.DEPTH_COMPONENT16),z}function B(b,C){return M(b)===!0||b.isFramebufferTexture&&b.minFilter!==en&&b.minFilter!==Xn?Math.log2(Math.max(C.width,C.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?C.mipmaps.length:1}function D(b){let C=new WeakRef(b);n.get(b).__ref=C,p.add(C),w.register(b,C,C)}function _(b){let C=n.get(b).__ref;C!==void 0&&(p.delete(C),w.unregister(C))}function I(b){T(b.target)}function R(b){H(b.target)}function T(b){b.removeEventListener("dispose",I),_(b),V(b),b.isVideoTexture&&A.delete(b),b.isHTMLTexture&&h.delete(b)}function H(b){b.removeEventListener("dispose",R),_(b),O(b)}function U(){for(let b of p){let C=b.deref();C!==void 0&&(C.isRenderTarget===!0?H(C):T(C))}p.clear(),h.clear()}function V(b){let C=n.get(b);if(C.__webglInit===void 0)return;let z=b.source,rt=f.get(z);if(rt){let $=rt[C.__cacheKey];$.usedTimes--,$.usedTimes===0&&P(b),Object.keys(rt).length===0&&f.delete(z)}n.remove(b)}function P(b){let C=n.get(b);i.deleteTexture(C.__webglTexture);let z=b.source,rt=f.get(z);delete rt[C.__cacheKey],o.memory.textures--}function O(b){let C=n.get(b);C.__depthDisposeCallback&&C.__depthDisposeCallback();let z=b.depthTexture;if(z&&z.renderTarget===b&&T(z),b.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(C.__webglFramebuffer[$]))for(let mt=0;mt<C.__webglFramebuffer[$].length;mt++)i.deleteFramebuffer(C.__webglFramebuffer[$][mt]);else i.deleteFramebuffer(C.__webglFramebuffer[$]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[$])}else{if(Array.isArray(C.__webglFramebuffer))for(let $=0;$<C.__webglFramebuffer.length;$++)i.deleteFramebuffer(C.__webglFramebuffer[$]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let $=0;$<C.__webglColorRenderbuffer.length;$++)C.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[$]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let rt=b.textures;for(let $=0,mt=rt.length;$<mt;$++){let xt=n.get(rt[$]);xt.__webglTexture&&(i.deleteTexture(xt.__webglTexture),o.memory.textures--),n.remove(rt[$])}n.remove(b)}let G=0;function K(){G=0}function it(){return G}function ct(b){G=b}function dt(){let b=G;return b>=s.maxTextures&&ne("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,b}function k(b){let C=[];return C.push(b.wrapS),C.push(b.wrapT),C.push(b.wrapR||0),C.push(b.magFilter),C.push(b.minFilter),C.push(b.anisotropy),C.push(b.internalFormat),C.push(b.format),C.push(b.type),C.push(b.generateMipmaps),C.push(b.mipmapsAutoUpdate),C.push(b.premultiplyAlpha),C.push(b.flipY),C.push(b.unpackAlignment),C.push(b.colorSpace),C.join()}function st(b,C){let z=n.get(b);if(b.isVideoTexture&&Re(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&z.__version!==b.version){let rt=b.image;if(rt===null)ne("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)ne("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(z,b,C);return}}else b.isExternalTexture&&(z.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+C)}function pt(b,C){let z=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&z.__version!==b.version){Te(z,b,C);return}else b.isExternalTexture&&(z.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+C)}function Dt(b,C){let z=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&z.__version!==b.version){Te(z,b,C);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+C)}function nt(b,C){let z=n.get(b);if(b.version>0&&z.__version!==b.version){ln(z,b,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+C)}let Lt={[eo]:i.REPEAT,[Ki]:i.CLAMP_TO_EDGE,[al]:i.MIRRORED_REPEAT},ue={[en]:i.NEAREST,[Ol]:i.NEAREST_MIPMAP_NEAREST,[Bu]:i.NEAREST_MIPMAP_LINEAR,[Xn]:i.LINEAR,[gp]:i.LINEAR_MIPMAP_NEAREST,[Cs]:i.LINEAR_MIPMAP_LINEAR},gt={[Mp]:i.NEVER,[Ru]:i.ALWAYS,[xp]:i.LESS,[Iu]:i.LEQUAL,[vp]:i.EQUAL,[Tu]:i.GEQUAL,[Bp]:i.GREATER,[Cp]:i.NOTEQUAL};function jt(b,C){let z=C.magFilter,rt=C.minFilter;if(C.type===Wn&&C.format!==qi&&C.format!==ns&&t.has("OES_texture_float_linear")===!1&&((z!==en||rt!==en&&rt!==Ol)&&Wi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=en,rt=rt!==en&&rt!==Xn&&C.mipmaps.length>0?Ol:en),i.texParameteri(b,i.TEXTURE_WRAP_S,Lt[C.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,Lt[C.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,Lt[C.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,ue[z]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,ue[rt]),C.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,gt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===en||C.minFilter!==Bu&&C.minFilter!==Cs||C.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(b,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Ht(b,C){let z=!1;b.__webglInit===void 0&&(b.__webglInit=!0,C.addEventListener("dispose",I),D(C));let rt=C.source,$=f.get(rt);$===void 0&&($={},f.set(rt,$));let mt=k(C);if(mt!==b.__cacheKey){$[mt]===void 0&&($[mt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),$[mt].usedTimes++;let xt=$[b.__cacheKey];xt!==void 0&&($[b.__cacheKey].usedTimes--,xt.usedTimes===0&&P(C)),b.__cacheKey=mt,b.__webglTexture=$[mt].texture}return z}function $t(b,C,z){return Math.floor(Math.floor(b/z)/C)}function He(b,C,z,rt){let mt=b.updateRanges;if(mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,z,rt,C.data);else{mt.sort((Nt,F)=>Nt.start-F.start);let xt=0;for(let Nt=1;Nt<mt.length;Nt++){let F=mt[xt],Z=mt[Nt],lt=F.start+F.count,ft=$t(Z.start,C.width,4),yt=$t(F.start,C.width,4);Z.start<=lt+1&&ft===yt&&$t(Z.start+Z.count-1,C.width,4)===ft?F.count=Math.max(F.count,Z.start+Z.count-F.start):(++xt,mt[xt]=Z)}mt.length=xt+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),wt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let Nt=0,F=mt.length;Nt<F;Nt++){let Z=mt[Nt],lt=Math.floor(Z.start/4),ft=Math.ceil(Z.count/4),yt=lt%C.width,St=Math.floor(lt/C.width),oe=ft,At=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(i.UNPACK_SKIP_ROWS,St),e.texSubImage2D(i.TEXTURE_2D,0,yt,St,oe,At,z,rt,C.data)}b.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,wt)}}function Te(b,C,z){let rt=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(rt=i.TEXTURE_3D);let $=Ht(b,C),mt=C.source;e.bindTexture(rt,b.__webglTexture,i.TEXTURE0+z);let xt=n.get(mt);if(mt.version!==xt.__version||$===!0){if(e.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let At=De.getPrimaries(De.workingColorSpace),Me=C.colorSpace===Oi?null:De.getPrimaries(C.colorSpace),Vt=C.colorSpace===Oi||At===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let tt=E(C.image,!1,s.maxTextureSize);tt=Ut(C,tt);let wt=r.convert(C.format,C.colorSpace),Nt=r.convert(C.type),F=v(C.internalFormat,wt,Nt,C.normalized,C.colorSpace,C.isVideoTexture);jt(rt,C);let Z,lt=C.mipmaps,ft=C.isVideoTexture!==!0,yt=xt.__version===void 0||$===!0,St=mt.dataReady,oe=B(C,tt);if(C.isDepthTexture)F=m(C.format===ns,C.type),yt&&(ft?e.texStorage2D(i.TEXTURE_2D,1,F,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,F,tt.width,tt.height,0,wt,Nt,null));else if(C.isDataTexture)if(lt.length>0){ft&&yt&&e.texStorage2D(i.TEXTURE_2D,oe,F,lt[0].width,lt[0].height);for(let At=0,Me=lt.length;At<Me;At++)Z=lt[At],ft?St&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,Z.width,Z.height,wt,Nt,Z.data):e.texImage2D(i.TEXTURE_2D,At,F,Z.width,Z.height,0,wt,Nt,Z.data);C.generateMipmaps=!1}else ft?(yt&&e.texStorage2D(i.TEXTURE_2D,oe,F,tt.width,tt.height),St&&He(C,tt,wt,Nt)):e.texImage2D(i.TEXTURE_2D,0,F,tt.width,tt.height,0,wt,Nt,tt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ft&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,oe,F,lt[0].width,lt[0].height,tt.depth);for(let At=0,Me=lt.length;At<Me;At++)if(Z=lt[At],C.format!==Ni)if(wt!==null)if(ft){if(St)if(C.layerUpdates.size>0){let Vt=ku(Z.width,Z.height,C.format,C.type);for(let _t of C.layerUpdates){let xe=Z.data.subarray(_t*Vt/Z.data.BYTES_PER_ELEMENT,(_t+1)*Vt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,_t,Z.width,Z.height,1,wt,xe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,0,Z.width,Z.height,tt.depth,wt,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,At,F,Z.width,Z.height,tt.depth,0,Z.data,0,0);else ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?St&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,0,Z.width,Z.height,tt.depth,wt,Nt,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,At,F,Z.width,Z.height,tt.depth,0,wt,Nt,Z.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{ft&&yt&&e.texStorage2D(i.TEXTURE_2D,oe,F,lt[0].width,lt[0].height);for(let At=0,Me=lt.length;At<Me;At++)Z=lt[At],C.format!==Ni?wt!==null?ft?St&&e.compressedTexSubImage2D(i.TEXTURE_2D,At,0,0,Z.width,Z.height,wt,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,At,F,Z.width,Z.height,0,Z.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?St&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,Z.width,Z.height,wt,Nt,Z.data):e.texImage2D(i.TEXTURE_2D,At,F,Z.width,Z.height,0,wt,Nt,Z.data)}else if(C.isDataArrayTexture)if(ft){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,oe,F,tt.width,tt.height,tt.depth),St)if(C.layerUpdates.size>0){let At=ku(tt.width,tt.height,C.format,C.type);for(let Me of C.layerUpdates){let Vt=tt.data.subarray(Me*At/tt.data.BYTES_PER_ELEMENT,(Me+1)*At/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Me,tt.width,tt.height,1,wt,Nt,Vt)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,wt,Nt,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,F,tt.width,tt.height,tt.depth,0,wt,Nt,tt.data);else if(C.isData3DTexture)ft?(yt&&e.texStorage3D(i.TEXTURE_3D,oe,F,tt.width,tt.height,tt.depth),St&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,wt,Nt,tt.data)):e.texImage3D(i.TEXTURE_3D,0,F,tt.width,tt.height,tt.depth,0,wt,Nt,tt.data);else if(C.isFramebufferTexture){if(yt)if(ft)e.texStorage2D(i.TEXTURE_2D,oe,F,tt.width,tt.height);else{let At=tt.width,Me=tt.height;for(let Vt=0;Vt<oe;Vt++)e.texImage2D(i.TEXTURE_2D,Vt,F,At,Me,0,wt,Nt,null),At>>=1,Me>>=1}}else if(C.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let At=i.canvas;if(At.getAttribute("content")!=="drawable"&&At.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==At){At.appendChild(tt),h.add(C),At.onpaint=xe=>{let fn=xe.changedElements;for(let Di of h)fn.includes(Di.image)&&(Di.needsUpdate=!0)},At.requestPaint();return}let Me;try{Me=At.getElementImageDefaultSize(tt)}catch(xe){if(xe.name!=="InvalidStateError")throw xe;At.requestPaint();return}let Vt=Math.ceil(Me.width),_t=Math.ceil(Me.height);if(Vt===0||_t===0)return;(yt||b.__width!==Vt||b.__height!==_t)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Vt,_t,0,i.RGBA,i.UNSIGNED_BYTE,null),b.__width=Vt,b.__height=_t),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,tt,{width:Vt,height:_t}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(lt.length>0){if(ft&&yt){let At=ee(lt[0]);e.texStorage2D(i.TEXTURE_2D,oe,F,At.width,At.height)}for(let At=0,Me=lt.length;At<Me;At++)Z=lt[At],ft?St&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,wt,Nt,Z):e.texImage2D(i.TEXTURE_2D,At,F,wt,Nt,Z);C.generateMipmaps=!1}else if(ft){if(yt){let At=ee(tt);e.texStorage2D(i.TEXTURE_2D,oe,F,At.width,At.height)}St&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt,Nt,tt)}else e.texImage2D(i.TEXTURE_2D,0,F,wt,Nt,tt);M(C)&&C.mipmapsAutoUpdate===!0&&x(rt),xt.__version=mt.version,C.onUpdate&&C.onUpdate(C)}b.__version=C.version}function ln(b,C,z){if(C.image.length!==6)return;let rt=Ht(b,C),$=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+z);let mt=n.get($);if($.version!==mt.__version||rt===!0){e.activeTexture(i.TEXTURE0+z);let xt=De.getPrimaries(De.workingColorSpace),j=C.colorSpace===Oi?null:De.getPrimaries(C.colorSpace),tt=C.colorSpace===Oi||xt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let wt=C.isCompressedTexture||C.image[0].isCompressedTexture,Nt=C.image[0]&&C.image[0].isDataTexture,F=[];for(let _t=0;_t<6;_t++)!wt&&!Nt?F[_t]=E(C.image[_t],!0,s.maxCubemapSize):F[_t]=Nt?C.image[_t].image:C.image[_t],F[_t]=Ut(C,F[_t]);let Z=F[0],lt=r.convert(C.format,C.colorSpace),ft=r.convert(C.type),yt=v(C.internalFormat,lt,ft,C.normalized,C.colorSpace),St=C.isVideoTexture!==!0,oe=mt.__version===void 0||rt===!0,At=$.dataReady,Me=B(C,Z);jt(i.TEXTURE_CUBE_MAP,C);let Vt;if(C.isDepthTexture){if(yt=m(C.format===ns,C.type),oe)if(St)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,yt,Z.width,Z.height);else for(let _t=0;_t<6;_t++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,yt,Z.width,Z.height,0,lt,ft,null)}else if(wt){St&&oe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Me,yt,Z.width,Z.height);for(let _t=0;_t<6;_t++){Vt=F[_t].mipmaps;for(let xe=0;xe<Vt.length;xe++){let fn=Vt[xe];C.format!==Ni?lt!==null?St?At&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,xe,0,0,fn.width,fn.height,lt,fn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,xe,yt,fn.width,fn.height,0,fn.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,xe,0,0,fn.width,fn.height,lt,ft,fn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,xe,yt,fn.width,fn.height,0,lt,ft,fn.data)}}}else{if(Vt=C.mipmaps,St&&oe){Vt.length>0&&Me++;let _t=ee(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Me,yt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(Nt){St?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,F[_t].width,F[_t].height,lt,ft,F[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,yt,F[_t].width,F[_t].height,0,lt,ft,F[_t].data);for(let xe=0;xe<Vt.length;xe++){let Di=Vt[xe].image[_t].image;St?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,xe+1,0,0,Di.width,Di.height,lt,ft,Di.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,xe+1,yt,Di.width,Di.height,0,lt,ft,Di.data)}}else{St?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,lt,ft,F[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,yt,lt,ft,F[_t]);for(let xe=0;xe<Vt.length;xe++){let fn=Vt[xe];St?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,xe+1,0,0,lt,ft,fn.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,xe+1,yt,lt,ft,fn.image[_t])}}}M(C)&&C.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),mt.__version=$.version,C.onUpdate&&C.onUpdate(C)}b.__version=C.version}function Ee(b,C,z,rt,$,mt){let xt=r.convert(z.format,z.colorSpace),j=r.convert(z.type),tt=v(z.internalFormat,xt,j,z.normalized,z.colorSpace),wt=n.get(C),Nt=n.get(z);if(Nt.__renderTarget=C,!wt.__hasExternalTextures){let F=Math.max(1,C.width>>mt),Z=Math.max(1,C.height>>mt);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?e.texImage3D($,mt,tt,F,Z,C.depth,0,xt,j,null):e.texImage2D($,mt,tt,F,Z,0,xt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),ht(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,$,Nt.__webglTexture,0,re(C)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,$,Nt.__webglTexture,mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function In(b,C,z){if(i.bindRenderbuffer(i.RENDERBUFFER,b),C.depthBuffer){let rt=C.depthTexture,$=rt&&rt.isDepthTexture?rt.type:null,mt=m(C.stencilBuffer,$),xt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ht(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(C),mt,C.width,C.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(C),mt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,mt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,b)}else{let rt=C.textures;for(let $=0;$<rt.length;$++){let mt=rt[$],xt=r.convert(mt.format,mt.colorSpace),j=r.convert(mt.type),tt=v(mt.internalFormat,xt,j,mt.normalized,mt.colorSpace);ht(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(C),tt,C.width,C.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(C),tt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,tt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ve(b,C,z){let rt=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(C.depthTexture);$.__renderTarget=C;let mt=rt?C.depthTexture.image[0]:C.depthTexture.image;(!$.__webglTexture||mt.width!==C.width||mt.height!==C.height)&&(mt.width=C.width,mt.height=C.height,C.depthTexture.needsUpdate=!0),rt?nt(C.depthTexture,0):st(C.depthTexture,0);let xt=$.__webglTexture,j=re(C),tt=rt?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,wt=C.depthTexture.format===ns?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===qi)ht(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,tt,xt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,wt,tt,xt,0);else if(C.depthTexture.format===ns)ht(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,tt,xt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,wt,tt,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rn(b){let C=n.get(b),z=b.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==b.depthTexture){let rt=b.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),rt){let $=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,rt.removeEventListener("dispose",$)};rt.addEventListener("dispose",$),C.__depthDisposeCallback=$}C.__boundDepthTexture=rt}if(b.depthTexture&&!C.__autoAllocateDepthBuffer)if(z)for(let rt=0;rt<6;rt++)Ve(C.__webglFramebuffer[rt],b,rt);else b.texture.mipmaps.length>0?Ve(C.__webglFramebuffer[0],b,0):Ve(C.__webglFramebuffer,b,0);else if(z){C.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[rt]),C.__webglDepthbuffer[rt]===void 0)C.__webglDepthbuffer[rt]=i.createRenderbuffer(),In(C.__webglDepthbuffer[rt],b,!1);else{let $=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=C.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,mt)}}else if(b.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),In(C.__webglDepthbuffer,b,!1);else{let $=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Cn(b,C,z){let rt=n.get(b);C!==void 0&&Ee(rt.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&rn(b)}function Tn(b){let C=b.texture,z=n.get(b),rt=n.get(C);b.addEventListener("dispose",R),D(b);let $=b.textures,mt=b.isWebGLCubeRenderTarget===!0,xt=$.length>1;if(xt||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=C.version,o.memory.textures++),mt){z.__webglFramebuffer=[];for(let j=0;j<6;j++)if(C.mipmaps.length>0){z.__webglFramebuffer[j]=[];for(let tt=0;tt<C.mipmaps.length;tt++)z.__webglFramebuffer[j][tt]=i.createFramebuffer()}else z.__webglFramebuffer[j]=i.createFramebuffer()}else{if(C.mipmaps.length>0){z.__webglFramebuffer=[];for(let j=0;j<C.mipmaps.length;j++)z.__webglFramebuffer[j]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(xt)for(let j=0,tt=$.length;j<tt;j++){let wt=n.get($[j]);wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture(),o.memory.textures++)}if(b.samples>0&&ht(b)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let j=0;j<$.length;j++){let tt=$[j];z.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[j]);let wt=r.convert(tt.format,tt.colorSpace),Nt=r.convert(tt.type),F=v(tt.internalFormat,wt,Nt,tt.normalized,tt.colorSpace,b.isXRRenderTarget===!0),Z=re(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,F,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,z.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),In(z.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(mt){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),jt(i.TEXTURE_CUBE_MAP,C);for(let j=0;j<6;j++)if(C.mipmaps.length>0)for(let tt=0;tt<C.mipmaps.length;tt++)Ee(z.__webglFramebuffer[j][tt],b,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,tt);else Ee(z.__webglFramebuffer[j],b,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);M(C)?x(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let j=0,tt=$.length;j<tt;j++){let wt=$[j],Nt=n.get(wt),F=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(F=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,Nt.__webglTexture),jt(F,wt),Ee(z.__webglFramebuffer,b,wt,i.COLOR_ATTACHMENT0+j,F,0),M(wt)&&x(F)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(j=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,rt.__webglTexture),jt(j,C),C.mipmaps.length>0)for(let tt=0;tt<C.mipmaps.length;tt++)Ee(z.__webglFramebuffer[tt],b,C,i.COLOR_ATTACHMENT0,j,tt);else Ee(z.__webglFramebuffer,b,C,i.COLOR_ATTACHMENT0,j,0);M(C)?x(j):C.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}b.depthBuffer&&rn(b)}function Q(b){let C=b.textures;for(let z=0,rt=C.length;z<rt;z++){let $=C[z];if(M($)&&$.mipmapsAutoUpdate===!0){let mt=y(b),xt=n.get($).__webglTexture;e.bindTexture(mt,xt),x(mt),e.unbindTexture()}}}let Le=[];function fe(b){if(b.samples>0){if(ht(b)===!1){let C=b.textures,z=b.width,rt=b.height,$=i.COLOR_BUFFER_BIT,mt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=n.get(b),j=C.length>1;if(j)for(let wt=0;wt<C.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let wt=0;wt<C.length;wt++){if(b.resolveDepthBuffer&&(b.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xt.__webglColorRenderbuffer[wt]);let Nt=n.get(C[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Nt,0)}i.blitFramebuffer(0,0,z,rt,0,0,z,rt,$,i.NEAREST),c===!0&&(Le.length=0,Le.push(i.COLOR_ATTACHMENT0+wt),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&Le.push(mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Le))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let wt=0;wt<C.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,xt.__webglColorRenderbuffer[wt]);let Nt=n.get(C[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,Nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&c){let C=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function re(b){return Math.min(s.maxSamples,b.samples)}function ht(b){let C=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Re(b){let C=o.render.frame;A.get(b)!==C&&(A.set(b,C),b.update())}function Ut(b,C){let z=b.colorSpace,rt=b.format,$=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||z!==ra&&z!==Oi&&(De.getTransfer(z)===ze?(rt!==Ni||$!==ii)&&ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",z)),C}function ee(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=dt,this.resetTextureUnits=K,this.getTextureUnits=it,this.setTextureUnits=ct,this.setTexture2D=st,this.setTexture2DArray=pt,this.setTexture3D=Dt,this.setTextureCube=nt,this.rebindTextures=Cn,this.setupRenderTarget=Tn,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=rn,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=ht,this.dispose=U}function Jv(i,t){function e(n,s=Oi){let r,o=De.getTransfer(s);if(n===ii)return i.UNSIGNED_BYTE;if(n===kl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Su)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_u)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Cu)return i.BYTE;if(n===yu)return i.SHORT;if(n===xo)return i.UNSIGNED_SHORT;if(n===Gl)return i.INT;if(n===Hi)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===Ui)return i.HALF_FLOAT;if(n===Du)return i.ALPHA;if(n===bu)return i.RGB;if(n===Ni)return i.RGBA;if(n===qi)return i.DEPTH_COMPONENT;if(n===ns)return i.DEPTH_STENCIL;if(n===Vl)return i.RED;if(n===Jl)return i.RED_INTEGER;if(n===Vs)return i.RG;if(n===Yl)return i.RG_INTEGER;if(n===Xl)return i.RGBA_INTEGER;if(n===Ta||n===Ra||n===Pa||n===Fa)if(o===ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kl||n===Wl||n===ql||n===Zl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jl||n===$l||n===tA||n===eA||n===nA||n===Qa||n===iA)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jl||n===$l)return o===ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===tA)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===eA)return r.COMPRESSED_R11_EAC;if(n===nA)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Qa)return r.COMPRESSED_RG11_EAC;if(n===iA)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===sA||n===rA||n===oA||n===aA||n===cA||n===lA||n===AA||n===hA||n===uA||n===fA||n===dA||n===pA||n===gA||n===mA)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sA)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rA)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oA)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===aA)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cA)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lA)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===AA)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hA)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===uA)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fA)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dA)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pA)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gA)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===mA)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wA||n===EA||n===MA)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===wA)return o===ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===EA)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===MA)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xA||n===vA||n===La||n===BA)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===xA)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vA)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===La)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===BA)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xv=`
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

}`,sf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ga(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new On({vertexShader:Yv,fragmentShader:Xv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new kt(new ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rf=class extends Zi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,A=null,h=null,u=null,f=null,p=null,w=typeof XRWebGLBinding<"u",g=new sf,d={},E=e.getContextAttributes(),M=null,x=null,y=[],v=[],m=new Et,B=null,D=null,_=new Nn;_.viewport=new Je;let I=new Nn;I.viewport=new Je;let R=[_,I],T=new Fl,H=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let st=y[k];return st===void 0&&(st=new ao,y[k]=st),st.getTargetRaySpace()},this.getControllerGrip=function(k){let st=y[k];return st===void 0&&(st=new ao,y[k]=st),st.getGripSpace()},this.getHand=function(k){let st=y[k];return st===void 0&&(st=new ao,y[k]=st),st.getHandSpace()};function V(k){let st=v.indexOf(k.inputSource);if(st===-1)return;let pt=y[st];pt!==void 0&&(pt.update(k.inputSource,k.frame,l||o),pt.dispatchEvent({type:k.type,data:k.inputSource}))}function P(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",O);for(let k=0;k<y.length;k++){let st=v[k];st!==null&&(v[k]=null,y[k].disconnect(st))}H=null,U=null,g.reset();for(let k in d)delete d[k];if(t.setRenderTarget(M),f=null,u=null,h=null,s=null,x=null,dt.stop(),n.isPresenting=!1,t.setPixelRatio(B),t.setSize(m.width,m.height,!1),D!==null){let k=D.camera;k.fov=D.fov,k.zoom=D.zoom,k.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&w&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",P),s.addEventListener("inputsourceschange",O),E.xrCompatible!==!0&&await e.makeXRCompatible(),B=t.getPixelRatio(),t.getSize(m),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,Dt=null,nt=null;E.depth&&(nt=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=E.stencil?ns:qi,Dt=E.stencil?Er:Hi);let Lt={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(Lt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new Ai(u.textureWidth,u.textureHeight,{format:Ni,type:ii,depthTexture:new vs(u.textureWidth,u.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let pt={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Ai(f.framebufferWidth,f.framebufferHeight,{format:Ni,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),dt.setContext(s),dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function O(k){for(let st=0;st<k.removed.length;st++){let pt=k.removed[st],Dt=v.indexOf(pt);Dt>=0&&(v[Dt]=null,y[Dt].disconnect(pt))}for(let st=0;st<k.added.length;st++){let pt=k.added[st],Dt=v.indexOf(pt);if(Dt===-1){for(let Lt=0;Lt<y.length;Lt++)if(Lt>=v.length){v.push(pt),Dt=Lt;break}else if(v[Lt]===null){v[Lt]=pt,Dt=Lt;break}if(Dt===-1)break}let nt=y[Dt];nt&&nt.connect(pt)}}function G(k,st){st===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(st.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let st=k.near,pt=k.far;g.texture!==null&&(g.depthNear>0&&(st=g.depthNear),g.depthFar>0&&(pt=g.depthFar)),T.near=I.near=_.near=st,T.far=I.far=_.far=pt,(H!==T.near||U!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),H=T.near,U=T.far),T.layers.mask=k.layers.mask|6,_.layers.mask=T.layers.mask&-5,I.layers.mask=T.layers.mask&-3;let Dt=k.parent,nt=T.cameras;G(T,Dt);for(let Lt=0;Lt<nt.length;Lt++)G(nt[Lt],Dt);T.projectionMatrix.copy(_.projectionMatrix),T.projectionMatrixInverse.copy(_.projectionMatrixInverse),D===null&&k.isPerspectiveCamera&&(D={camera:k,fov:k.fov,zoom:k.zoom}),K(k,T,Dt)};function K(k,st,pt){pt===null?k.matrix.copy(st.matrixWorld):(k.matrix.copy(pt.matrixWorld),k.matrix.invert(),k.matrix.multiply(st.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(st.projectionMatrix),k.projectionMatrixInverse.copy(st.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=so*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(k){c=k,u!==null&&(u.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(T)},this.getCameraTexture=function(k){return d[k]};let it=null;function ct(k,st){if(A=st.getViewerPose(l||o),p=st,A!==null){let pt=A.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let Dt=!1;pt.length!==T.cameras.length&&(T.cameras.length=0,Dt=!0);for(let gt=0;gt<pt.length;gt++){let jt=pt[gt],Ht=null;if(f!==null)Ht=f.getViewport(jt);else{let He=h.getViewSubImage(u,jt);Ht=He.viewport,gt===0&&(t.setRenderTargetTextures(x,He.colorTexture,He.depthStencilTexture),t.setRenderTarget(x))}let $t=R[gt];$t===void 0&&($t=new Nn,$t.layers.enable(gt),$t.viewport=new Je,R[gt]=$t),$t.matrix.fromArray(jt.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(jt.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),gt===0&&(T.matrix.copy($t.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),Dt===!0&&T.cameras.push($t)}let nt=s.enabledFeatures;if(nt&&nt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&w){h=n.getBinding();let gt=h.getDepthInformation(pt[0]);gt&&gt.isValid&&gt.texture&&g.init(gt,s.renderState)}if(nt&&nt.includes("camera-access")&&w){t.state.unbindTexture(),h=n.getBinding();for(let gt=0;gt<pt.length;gt++){let jt=pt[gt].camera;if(jt){let Ht=d[jt];Ht||(Ht=new ga,d[jt]=Ht);let $t=h.getCameraImage(jt);Ht.sourceTexture=$t}}}}for(let pt=0;pt<y.length;pt++){let Dt=v[pt],nt=y[pt];Dt!==null&&nt!==void 0&&nt.update(Dt,st,l||o)}it&&it(k,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),p=null}let dt=new eg;dt.setAnimationLoop(ct),this.setAnimationLoop=function(k){it=k},this.dispose=function(){}}},Kv=new Be,hg=new ce;hg.set(-1,0,0,0,1,0,0,0,1);function Wv(i,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,Nu(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,E,M,x){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(g,d):d.isMeshLambertMaterial?(r(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(g,d),h(g,d)):d.isMeshPhongMaterial?(r(g,d),A(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(g,d),u(g,d),d.isMeshPhysicalMaterial&&f(g,d,x)):d.isMeshMatcapMaterial?(r(g,d),p(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),w(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?c(g,d,E,M):d.isSpriteMaterial?l(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===Rn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===Rn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let E=t.get(d),M=E.envMap,x=E.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(Kv.makeRotationFromEuler(x)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(hg),g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function c(g,d,E,M){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*E,g.scale.value=M*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function l(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function A(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function h(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function u(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function f(g,d,E){g.ior.value=d.ior,d.diffuseRoughness>0&&(g.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Rn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.retroreflectivity>0&&(g.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,d){d.matcap&&(g.matcap.value=d.matcap)}function w(g,d){let E=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qv(i,t,e,n){let s={},r={};function o(E,M){let x=M.program;n.uniformBlockBinding(E,x,s[E.id])}function a(E,M){let x=s[E.id];x===void 0&&(p(E),x=c(E),s[E.id]=x,E.addEventListener("dispose",g));let y=M.program;n.updateUBOMapping(E,y);let v=t.render.frame;r[E.id]!==v&&(l(E),r[E.id]=v)}function c(E){let M=i.createBuffer(),x=E.__size,y=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,x,y),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function l(E){let M=s[E.id],x=E.uniforms,y=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let v=0,m=x.length;v<m;v++){let B=x[v];if(Array.isArray(B))for(let D=0,_=B.length;D<_;D++)A(B[D],v,D,y);else A(B,v,0,y)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function A(E,M,x,y){if(u(E,M,x,y)===!0){let v=E.__offset,m=E.value;if(Array.isArray(m)){let B=0;for(let D=0;D<m.length;D++){let _=m[D],I=w(_,!0);h(_,E.__data,B),B+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(m,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,E.__data)}}function h(E,M,x){typeof E=="number"||typeof E=="boolean"?M[x]=E:E.isMatrix3?(M[x]=E.elements[0],M[x+1]=E.elements[1],M[x+2]=E.elements[2],M[x+3]=0,M[x+4]=E.elements[3],M[x+5]=E.elements[4],M[x+6]=E.elements[5],M[x+7]=0,M[x+8]=E.elements[6],M[x+9]=E.elements[7],M[x+10]=E.elements[8],M[x+11]=0):ArrayBuffer.isView(E)?M.set(E.subarray(0,M.length-x),x):E.toArray(M,x)}function u(E,M,x,y){let v=E.value,m=M+"_"+x;if(Array.isArray(v)){y[m]===void 0&&(y[m]=[]);let B=y[m],D=!1;for(let _=0;_<v.length;_++)f(v[_],B,_)===!0&&(D=!0);return D}return f(v,y,m)}function f(E,M,x){if(M[x]===void 0)return typeof E=="number"||typeof E=="boolean"?M[x]=E:ArrayBuffer.isView(E)?M[x]=E.slice():M[x]=E.clone(),!0;{let y=M[x];if(typeof E=="number"||typeof E=="boolean"){if(y!==E)return M[x]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(y.equals(E)===!1)return y.copy(E),!0}}return!1}function p(E){let M=E.uniforms,x=0,y=16;for(let m=0,B=M.length;m<B;m++){let D=Array.isArray(M[m])?M[m]:[M[m]];for(let _=0,I=D.length;_<I;_++){let R=D[_],T=Array.isArray(R.value)?R.value:[R.value],H=Array.isArray(M[m])||Array.isArray(R.value),U=x;for(let P=0,O=T.length;P<O;P++){let G=T[P],K=w(G,H),it=x%y,ct=it%K.boundary,dt=it+ct;x+=ct,dt!==0&&y-dt<K.storage&&(x+=y-dt),P===0&&(U=x),x+=K.storage}let V=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new V((x-U)/Float32Array.BYTES_PER_ELEMENT),R.__offset=U}}let v=x%y;return v>0&&(x+=y-v),E.__size=x,E.__cache={},this}function w(E,M){let x={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(x.boundary=4,x.storage=4):E.isVector2?(x.boundary=8,x.storage=8):E.isVector3||E.isColor?(x.boundary=16,x.storage=12):E.isVector4?(x.boundary=16,x.storage=16):E.isMatrix3?(x.boundary=16,x.storage=48):E.isMatrix4?(x.boundary=16,x.storage=64):E.isTexture?ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(x.boundary=16,x.storage=E.byteLength):ne("WebGLRenderer: Unsupported uniform value type.",E),M===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function g(E){let M=E.target;M.removeEventListener("dispose",g),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function d(){for(let E in s)i.deleteBuffer(s[E]);s={},r={}}return{bind:o,update:a,dispose:d}}var Zv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),is=null;function jv(){return is===null&&(is=new hr(Zv,16,16,Vs,Ui),is.name="DFG_LUT",is.minFilter=Xn,is.magFilter=Xn,is.wrapS=Ki,is.wrapT=Ki,is.generateMipmaps=!1,is.needsUpdate=!0),is}var TA=class{constructor(t={}){let{canvas:e=yp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:A="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=ii}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let w=f,g=new Set([Xl,Yl,Jl]),d=new Set([ii,Hi,xo,Er,kl,zl]),E=new Uint32Array(4),M=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,v=null,m=[],B=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,I=!1,R=null,T=null,H=null,U=null;this._outputColorSpace=Mn;let V=0,P=0,O=null,G=-1,K=null,it=new Je,ct=new Je,dt=null,k=new bt(0),st=0,pt=e.width,Dt=e.height,nt=1,Lt=null,ue=null,gt=new Je(0,0,pt,Dt),jt=new Je(0,0,pt,Dt),Ht=!1,$t=new Hs,He=new ul,Te=!1,ln=!1,Ee=new Be,In=new L,Ve=new Je,rn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Cn=!1;function Tn(){return O===null?nt:1}let Q=n;function Le(S,N){return e.getContext(S,N)}let fe,re,ht,Re,Ut,ee,b,C,z,rt,$,mt,xt,j,tt,wt,Nt,F,Z,lt,ft,yt,St;try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:A,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Me,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),Q===null){let N="webgl2";if(Q=Le(N,S),Q===null)throw Le(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}oe()}catch(S){throw e.removeEventListener("webglcontextlost",Me,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),te("WebGLRenderer: "+S.message),S}function oe(){fe=new lx(Q),fe.init(),ft=new Jv(Q,fe),re=new jM(Q,fe,t,ft),ht=new zv(Q,fe),re.reversedDepthBuffer&&u&&ht.buffers.depth.setReversed(!0),T=Q.createFramebuffer(),H=Q.createFramebuffer(),U=Q.createFramebuffer(),Re=new ux(Q),Ut=new bv,ee=new Vv(Q,fe,ht,Ut,re,ft,Re),b=new cx(_),C=new hw(Q),yt=new qM(Q,C),z=new Ax(Q,C,Re,yt),rt=new dx(Q,z,C,yt,Re),F=new fx(Q,re,ee),tt=new $M(Ut),$=new Dv(_,b,fe,re,yt,tt),mt=new Wv(_,Ut),xt=new Tv,j=new Hv(fe),Nt=new WM(_,b,ht,rt,p,c),wt=new kv(_,rt,re),St=new qv(Q,Re,re,ht),Z=new ZM(Q,fe,Re),lt=new hx(Q,fe,Re),Re.programs=$.programs,_.capabilities=re,_.extensions=fe,_.properties=Ut,_.renderLists=xt,_.shadowMap=wt,_.state=ht,_.info=Re}w!==ii&&(D=new gx(w,e.width,e.height,a,s,r));let At=new rf(_,Q);this.xr=At,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){let S=fe.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=fe.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(S){S===void 0||S===nt||(nt=S,this.setSize(pt,Dt,!1))},this.getSize=function(S){return S.set(pt,Dt)},this.setSize=function(S,N,q=!0){if(At.isPresenting){ne("WebGLRenderer: Can't change size while VR device is presenting.");return}pt=S,Dt=N,e.width=Math.floor(S*nt),e.height=Math.floor(N*nt),q===!0&&(e.style.width=S+"px",e.style.height=N+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(pt*nt,Dt*nt).floor()},this.setDrawingBufferSize=function(S,N,q){pt=S,Dt=N,nt=q,e.width=Math.floor(S*q),e.height=Math.floor(N*q),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(w===ii){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(it)},this.getViewport=function(S){return S.copy(gt)},this.setViewport=function(S,N,q,J){S.isVector4?gt.set(S.x,S.y,S.z,S.w):gt.set(S,N,q,J),ht.viewport(it.copy(gt).multiplyScalar(Tn()).round())},this.getScissor=function(S){return S.copy(jt)},this.setScissor=function(S,N,q,J){S.isVector4?jt.set(S.x,S.y,S.z,S.w):jt.set(S,N,q,J),ht.scissor(ct.copy(jt).multiplyScalar(Tn()).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(S){ht.setScissorTest(Ht=S)},this.setOpaqueSort=function(S){Lt=S},this.setTransparentSort=function(S){ue=S},this.getClearColor=function(S){return S.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,q=!0){let J=0;if(S){let X=!1;if(O!==null){let vt=O.texture.format;X=g.has(vt)}if(X){let vt=O.texture.type,Ot=d.has(vt),Bt=Nt.getClearColor(),Tt=Nt.getClearAlpha(),Wt=Bt.r,ae=Bt.g,_e=Bt.b;Ot?(E[0]=Wt,E[1]=ae,E[2]=_e,E[3]=Tt,Q.clearBufferuiv(Q.COLOR,0,E)):(M[0]=Wt,M[1]=ae,M[2]=_e,M[3]=Tt,Q.clearBufferiv(Q.COLOR,0,M))}else J|=Q.COLOR_BUFFER_BIT}N&&(J|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(J|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&Q.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),R=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Me,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),D!==null&&D.dispose(),Nt.dispose(),xt.dispose(),j.dispose(),ee.dispose(),Ut.dispose(),b.dispose(),rt.dispose(),z.dispose(),yt.dispose(),St.dispose(),$.dispose(),At.dispose(),At.removeEventListener("sessionstart",ed),At.removeEventListener("sessionend",nd),ir.stop()};function Me(S){S.preventDefault(),ca("WebGLRenderer: Context Lost."),I=!0}function Vt(){ca("WebGLRenderer: Context Restored."),I=!1;let S=Re.autoReset,N=wt.enabled,q=wt.autoUpdate,J=wt.needsUpdate,X=wt.type;oe(),Re.autoReset=S,wt.enabled=N,wt.autoUpdate=q,wt.needsUpdate=J,wt.type=X}function _t(S){te("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function xe(S){let N=S.target;N.removeEventListener("dispose",xe),fn(N)}function fn(S){Di(S),Ut.remove(S)}function Di(S){let N=Ut.get(S).programs;N!==void 0&&(N.forEach(function(q){$.releaseProgram(q)}),(S.isShaderMaterial||S.isNodeMaterial)&&$.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,q,J,X,vt){N===null&&(N=rn);let Ot=X.isMesh&&X.matrixWorld.determinantAffine()<0,Bt=jm(S,N,q,J,X);ht.setMaterial(J,Ot);let Tt=q.index,Wt=1;if(J.wireframe===!0){if(Tt=z.getWireframeAttribute(q),Tt===void 0)return;Wt=2}let ae=q.drawRange,_e=q.attributes.position,zt=ae.start*Wt,ye=(ae.start+ae.count)*Wt;vt!==null&&(zt=Math.max(zt,vt.start*Wt),ye=Math.min(ye,(vt.start+vt.count)*Wt)),Tt!==null?(zt=Math.max(zt,0),ye=Math.min(ye,Tt.count)):_e!=null&&(zt=Math.max(zt,0),ye=Math.min(ye,_e.count));let cn=ye-zt;if(cn<0||cn===1/0)return;yt.setup(X,J,Bt,q,Tt);let Ke,Ye=Z;if(Tt!==null&&(Ke=C.get(Tt),Ye=lt,Ye.setIndex(Ke)),X.isMesh)J.wireframe===!0?(ht.setLineWidth(J.wireframeLinewidth*Tn()),Ye.setMode(Q.LINES)):Ye.setMode(Q.TRIANGLES);else if(X.isLine){let Qn=J.linewidth;Qn===void 0&&(Qn=1),ht.setLineWidth(Qn*Tn()),X.isLineSegments?Ye.setMode(Q.LINES):X.isLineLoop?Ye.setMode(Q.LINE_LOOP):Ye.setMode(Q.LINE_STRIP)}else X.isPoints?Ye.setMode(Q.POINTS):X.isSprite&&Ye.setMode(Q.TRIANGLES);if(X.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))Ye.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Qn=X._multiDrawStarts,Gt=X._multiDrawCounts,Jn=X._multiDrawCount,Ue=Tt?C.get(Tt).bytesPerElement:1,sr=Ut.get(J).currentProgram.getUniforms();for(let Ln=0;Ln<Jn;Ln++)sr.setValue(Q,"_gl_DrawID",Ln),Ye.render(Qn[Ln]/Ue,Gt[Ln])}else if(X.isInstancedMesh)Ye.renderInstances(zt,cn,X.count);else if(q.isInstancedBufferGeometry){let Qn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Gt=Math.min(q.instanceCount,Qn);Ye.renderInstances(zt,cn,Gt)}else Ye.render(zt,cn)};function td(S,N,q,J){R!==null&&S.isNodeMaterial&&R.setObject(J,S),Te===!0&&tt.setState(S,q,!1),S.transparent===!0&&S.side===hn&&S.forceSinglePass===!1?(S.side=Rn,S.needsUpdate=!0,Vo(S,N,J),S.side=ks,S.needsUpdate=!0,Vo(S,N,J),S.side=hn):Vo(S,N,J)}this.compile=function(S,N,q=null){q===null&&(q=S),R!==null&&R.renderStart(S,N,q),v=j.get(q),v.init(N),B.push(v),q.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(v.pushLight(X),X.castShadow&&v.pushShadow(X))}),S!==q&&S.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(v.pushLight(X),X.castShadow&&v.pushShadow(X))}),v.setupLights(),R!==null&&R.updateLights(v.state.lightsArray),ln=this.localClippingEnabled,Te=tt.init(this.clippingPlanes,ln),Te===!0&&tt.setGlobalState(this.clippingPlanes,N),R!==null&&wt.render(v.state.shadowsArray,q,N);let J=new Set;return S.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let vt=X.material;if(vt)if(Array.isArray(vt))for(let Ot=0;Ot<vt.length;Ot++){let Bt=vt[Ot];td(Bt,q,N,X),J.add(Bt)}else td(vt,q,N,X),J.add(vt)}),v=B.pop(),R!==null&&R.renderEnd(),J},this.compileAsync=function(S,N,q=null){let J=this.compile(S,N,q);return new Promise(X=>{function vt(){if(J.forEach(function(Ot){let Tt=Ut.get(Ot).currentProgram;(Tt===void 0||Tt.isReady())&&J.delete(Ot)}),J.size===0){X(S);return}setTimeout(vt,10)}fe.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let _h=null;function qm(S){_h&&_h(S)}function ed(){ir.stop()}function nd(){ir.start()}let ir=new eg;ir.setAnimationLoop(qm),typeof self<"u"&&ir.setContext(self),this.setAnimationLoop=function(S){_h=S,At.setAnimationLoop(S),S===null?ir.stop():ir.start()},At.addEventListener("sessionstart",ed),At.addEventListener("sessionend",nd),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;R!==null&&R.renderStart(S,N);let q=At.enabled===!0&&At.isPresenting===!0,J=D!==null&&(O===null||q)&&D.begin(_,O);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(At.cameraAutoUpdate===!0&&At.updateCamera(N),N=At.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,N,O),v=j.get(S,B.length),v.init(N),v.state.textureUnits=ee.getTextureUnits(),B.push(v),Ee.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?He.setFromArrayCamera(N):$t.setFromProjectionMatrix(Ee,wi,N.reversedDepth),ln=this.localClippingEnabled,Te=tt.init(this.clippingPlanes,ln),y=xt.get(S,m.length),y.init(),m.push(y),this.info.render.frame++,At.enabled===!0&&At.isPresenting===!0){let Ot=_.xr.getDepthSensingMesh();Ot!==null&&Dh(Ot,N,-1/0,_.sortObjects)}Dh(S,N,0,_.sortObjects),y.finish(),R!==null&&R.updateLights(v.state.lightsArray),_.sortObjects===!0&&y.sort(Lt,ue),Cn=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,Cn&&Nt.addToRenderList(y,S),this.info.autoReset===!0&&this.info.reset(),Te===!0&&tt.beginShadows();let X=v.state.shadowsArray;if(wt.render(X,S,N),Te===!0&&tt.endShadows(),(J&&D.hasRenderPass())===!1){let Ot=y.opaque,Bt=y.transmissive;if(v.setupLights(),N.isArrayCamera){let Tt=N.cameras;if(Bt.length>0)for(let Wt=0,ae=Tt.length;Wt<ae;Wt++){let _e=Tt[Wt];sd(Ot,Bt,S,_e)}Cn&&Nt.render(S);for(let Wt=0,ae=Tt.length;Wt<ae;Wt++){let _e=Tt[Wt];id(y,S,_e,_e.viewport)}}else Bt.length>0&&sd(Ot,Bt,S,N),Cn&&Nt.render(S),id(y,S,N)}O!==null&&P===0&&(ee.updateMultisampleRenderTarget(O),ee.updateRenderTargetMipmap(O)),J&&D.end(_),S.isScene===!0&&S.onAfterRender(_,S,N),yt.resetDefaultState(),G=-1,K=null,B.pop(),B.length>0?(v=B[B.length-1],ee.setTextureUnits(v.state.textureUnits),Te===!0&&tt.setGlobalState(_.clippingPlanes,v.state.camera)):v=null,m.pop(),m.length>0?y=m[m.length-1]:y=null,R!==null&&R.renderEnd()};function Dh(S,N,q,J){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)q=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)v.pushLight(S),S.castShadow&&v.pushShadow(S);else if(S.isSprite){let Ot=N.isArrayCamera?He:$t;if(!S.frustumCulled||S.intersectsFrustum(Ot)){J&&Ve.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ee);let Bt=rt.update(S),Tt=S.material;Tt.visible&&y.push(S,Bt,Tt,q,Ve.z,null,N)}}else if(S.isMesh||S.isLine||S.isPoints){let Ot=N.isArrayCamera?He:$t;if(!S.frustumCulled||S.intersectsFrustum(Ot)){let Bt=rt.update(S),Tt=S.material;if(J&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ve.copy(S.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),Ve.copy(Bt.boundingSphere.center)),Ve.applyMatrix4(S.matrixWorld).applyMatrix4(Ee)),Array.isArray(Tt)){let Wt=Bt.groups;for(let ae=0,_e=Wt.length;ae<_e;ae++){let zt=Wt[ae],ye=Tt[zt.materialIndex];ye&&ye.visible&&y.push(S,Bt,ye,q,Ve.z,zt,N)}}else Tt.visible&&y.push(S,Bt,Tt,q,Ve.z,null,N)}}}let vt=S.children;for(let Ot=0,Bt=vt.length;Ot<Bt;Ot++)Dh(vt[Ot],N,q,J)}function id(S,N,q,J){let{opaque:X,transmissive:vt,transparent:Ot}=S;v.setupLightsView(q),Te===!0&&tt.setGlobalState(_.clippingPlanes,q),J&&ht.viewport(it.copy(J)),X.length>0&&Ec(X,N,q),vt.length>0&&Ec(vt,N,q),Ot.length>0&&Ec(Ot,N,q),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function sd(S,N,q,J){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[J.id]===void 0){let zt=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[J.id]=new Ai(1,1,{generateMipmaps:!0,type:zt?Ui:ii,minFilter:Cs,samples:Math.max(4,re.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:De.workingColorSpace})}let vt=v.state.transmissionRenderTarget[J.id],Ot=J.viewport||it;vt.setSize(Ot.z*_.transmissionResolutionScale,Ot.w*_.transmissionResolutionScale);let Bt=_.getRenderTarget(),Tt=_.getActiveCubeFace(),Wt=_.getActiveMipmapLevel();_.setRenderTarget(vt),_.getClearColor(k),st=_.getClearAlpha(),st<1&&_.setClearColor(16777215,.5),_.clear(),Cn&&Nt.render(q);let ae=_.toneMapping;_.toneMapping=es;let _e=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),v.setupLightsView(J),Te===!0&&tt.setGlobalState(_.clippingPlanes,J),Ec(S,q,J),ee.updateMultisampleRenderTarget(vt),ee.updateRenderTargetMipmap(vt),fe.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let ye=0,cn=N.length;ye<cn;ye++){let Ke=N[ye],{object:Ye,geometry:Qn,material:Gt,group:Jn}=Ke;if(Gt.side===hn&&Ye.layers.test(J.layers)){let Ue=Gt.side;Gt.side=Rn,Gt.needsUpdate=!0,rd(Ye,q,J,Qn,Gt,Jn),Gt.side=Ue,Gt.needsUpdate=!0,zt=!0}}zt===!0&&(ee.updateMultisampleRenderTarget(vt),ee.updateRenderTargetMipmap(vt))}_.setRenderTarget(Bt,Tt,Wt),_.setClearColor(k,st),_e!==void 0&&(J.viewport=_e),_.toneMapping=ae}function Ec(S,N,q){let J=N.isScene===!0?N.overrideMaterial:null;for(let X=0,vt=S.length;X<vt;X++){let Ot=S[X],{object:Bt,geometry:Tt,group:Wt}=Ot,ae=Ot.material;ae.allowOverride===!0&&J!==null&&(ae=J),Bt.layers.test(q.layers)&&rd(Bt,N,q,Tt,ae,Wt)}}function rd(S,N,q,J,X,vt){R!==null&&X.isNodeMaterial&&R.setObject(S,X),S.onBeforeRender(_,N,q,J,X,vt),S.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),X.onBeforeRender(_,N,q,J,S,vt),X.transparent===!0&&X.side===hn&&X.forceSinglePass===!1?(X.side=Rn,X.needsUpdate=!0,_.renderBufferDirect(q,N,J,X,S,vt),X.side=ks,X.needsUpdate=!0,_.renderBufferDirect(q,N,J,X,S,vt),X.side=hn):_.renderBufferDirect(q,N,J,X,S,vt),S.onAfterRender(_,N,q,J,X,vt)}function od(S){let N=0;for(let q of S)q.texture!==null&&N++;return N}function Vo(S,N,q){N.isScene!==!0&&(N=rn);let J=Ut.get(S),X=v.state.lights,vt=v.state.shadowsArray,Ot=X.state.version,Bt=$.getParameters(S,X.state,vt,N,q,v.state.lightProbeGridArray),Tt=$.getProgramCacheKey(Bt),Wt=J.programs;J.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,J.fog=N.fog;let ae=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;J.envMap=b.get(S.envMap||J.environment,ae),J.envMapRotation=J.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Wt===void 0&&(S.addEventListener("dispose",xe),Wt=new Map,J.programs=Wt,J.programVariants=new Map);let _e=Wt.get(Tt);if(_e!==void 0){if(J.currentProgram===_e&&J.lightsStateVersion===Ot)return cd(S,Bt),_e}else Bt.uniforms=$.getUniforms(S),R!==null&&S.isNodeMaterial&&R.build(S,q,Bt),S.onBeforeCompile(Bt,_),_e=$.acquireProgram(Bt,Tt),Wt.set(Tt,_e),J.uniforms=Bt.uniforms;let zt=J.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(zt.clippingPlanes=tt.uniform),cd(S,Bt),J.needsLights=t0(S),J.lightsStateVersion=Ot,J.needsLights&&(zt.ambientLightColor.value=X.state.ambient,zt.sunLights.value=X.state.sun,zt.sunLightShadows.value=X.state.sunShadow,zt.directionalLights.value=X.state.directional,zt.directionalLightShadows.value=X.state.directionalShadow,zt.spotLights.value=X.state.spot,zt.spotLightShadows.value=X.state.spotShadow,zt.rectAreaLights.value=X.state.rectArea,zt.ltc_1.value=X.state.rectAreaLTC1,zt.ltc_2.value=X.state.rectAreaLTC2,zt.pointLights.value=X.state.point,zt.pointLightShadows.value=X.state.pointShadow,zt.hemisphereLights.value=X.state.hemi,zt.sunShadowMatrix.value=X.state.sunShadowMatrix,zt.sunShadowCascade.value=X.state.sunShadowCascade,zt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,zt.spotLightMatrix.value=X.state.spotLightMatrix,zt.spotLightMap.value=X.state.spotLightMap,zt.pointShadowMatrix.value=X.state.pointShadowMatrix),J.numLightProbeGrids=od(v.state.lightProbeGridArray),J.currentProgram=_e,J.uniformsList=null,_e}function Zm(S,N,q,J,X){let vt=Ut.get(S),Ot=vt.currentProgram.id+","+J+","+X,Bt=vt.programVariants.get(Ot);return Bt===void 0?(Bt=Vo(S,N,q),vt.programVariants.set(Ot,Bt)):(vt.currentProgram=Bt,vt.uniformsList=null,vt.outputColorSpace=J,vt.toneMapping=X),Bt}function ad(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=vo.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function cd(S,N){let q=Ut.get(S);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function jm(S,N,q,J,X){N.isScene!==!0&&(N=rn),ee.resetTextureUnits();let vt=N.fog,Ot=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?N.environment:null,Bt=O===null?_.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:De.workingColorSpace,Tt=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Wt=b.get(J.envMap||Ot,Tt),ae=J.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,_e=!!q.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),zt=!!q.morphAttributes.position,ye=!!q.morphAttributes.normal,cn=!!q.morphAttributes.color,Ke=es;J.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Ke=_.toneMapping);let Ye=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Qn=Ye!==void 0?Ye.length:0,Gt=Ut.get(J),Jn=v.state.lights;if(Te===!0&&(ln===!0||S!==K)){let $e=S===K&&J.id===G;tt.setState(J,S,$e)}let Ue=!1,sr=!1;J.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==Jn.state.version||X.isBatchedMesh&&Gt.batching===!1||!X.isBatchedMesh&&Gt.batching===!0||X.isBatchedMesh&&Gt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Gt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Gt.instancing===!1||!X.isInstancedMesh&&Gt.instancing===!0||X.isSkinnedMesh&&Gt.skinning===!1||!X.isSkinnedMesh&&Gt.skinning===!0||X.isInstancedMesh&&Gt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Gt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Gt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Gt.instancingMorph===!1&&X.morphTexture!==null||Gt.envMap!==Wt||J.fog===!0&&Gt.fog!==vt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==tt.numPlanes||Gt.numIntersection!==tt.numIntersection)||Gt.vertexAlphas!==ae||Gt.vertexTangents!==_e||Gt.morphTargets!==zt||Gt.morphNormals!==ye||Gt.morphColors!==cn||Gt.morphTargetsCount!==Qn||Gt.numLightProbeGrids!==od(v.state.lightProbeGridArray)?Ue=!0:(Gt.outputColorSpace!==Bt||Gt.toneMapping!==Ke)&&(sr=!0):(Ue=!0,Gt.__version=J.version);let Ln=Gt.currentProgram;(Ue===!0||sr===!0)&&(Ln=sr===!0?Zm(J,N,X,Bt,Ke):Vo(J,N,X),R&&J.isNodeMaterial&&R.onUpdateProgram(J,Ln,Gt));let Mc=!1,Rs=!1,rr=!1,Qe=Ln.getUniforms(),yn=Gt.uniforms;if(ht.useProgram(Ln.program)&&(Mc=!0,Rs=!0,rr=!0),J.id!==G&&(G=J.id,Rs=!0),Mc||K!==S){ht.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Qe.setValue(Q,"projectionMatrix",S.projectionMatrix),Qe.setValue(Q,"viewMatrix",S.matrixWorldInverse);let En=Qe.map.cameraPosition;En!==void 0&&En.setValue(Q,In.setFromMatrixPosition(S.matrixWorld)),re.logarithmicDepthBuffer&&Qe.setValue(Q,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Qe.setValue(Q,"isOrthographic",S.isOrthographicCamera===!0),K!==S&&(K=S,Rs=!0,rr=!0)}if(Gt.needsLights&&(Jn.state.sunShadowMap.length>0&&Qe.setValue(Q,"sunShadowMap",Jn.state.sunShadowMap,ee),Jn.state.directionalShadowMap.length>0&&Qe.setValue(Q,"directionalShadowMap",Jn.state.directionalShadowMap,ee),Jn.state.spotShadowMap.length>0&&Qe.setValue(Q,"spotShadowMap",Jn.state.spotShadowMap,ee),Jn.state.pointShadowMap.length>0&&Qe.setValue(Q,"pointShadowMap",Jn.state.pointShadowMap,ee)),X.isSkinnedMesh){Qe.setOptional(Q,X,"bindMatrix"),Qe.setOptional(Q,X,"bindMatrixInverse");let $e=X.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),Qe.setValue(Q,"boneTexture",$e.boneTexture,ee))}X.isBatchedMesh&&(Qe.setOptional(Q,X,"batchingTexture"),Qe.setValue(Q,"batchingTexture",X._matricesTexture,ee),Qe.setOptional(Q,X,"batchingIdTexture"),Qe.setValue(Q,"batchingIdTexture",X._indirectTexture,ee),Qe.setOptional(Q,X,"batchingColorTexture"),X._colorsTexture!==null&&Qe.setValue(Q,"batchingColorTexture",X._colorsTexture,ee));let bi=q.morphAttributes;if((bi.position!==void 0||bi.normal!==void 0||bi.color!==void 0)&&F.update(X,q,Ln),(Rs||Gt.receiveShadow!==X.receiveShadow)&&(Gt.receiveShadow=X.receiveShadow,Qe.setValue(Q,"receiveShadow",X.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&N.environment!==null&&(yn.envMapIntensity.value=N.environmentIntensity),yn.dfgLUT!==void 0&&(yn.dfgLUT.value=jv()),Rs){if(Qe.setValue(Q,"toneMappingExposure",_.toneMappingExposure),Gt.needsLights&&$m(yn,rr),vt&&J.fog===!0&&mt.refreshFogUniforms(yn,vt),mt.refreshMaterialUniforms(yn,J,nt,Dt,v.state.transmissionRenderTarget[S.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){let $e=x,En=0;for(let Ji of v.state.lightProbeGridArray)Ji.texture!==null&&($e.textures[En]=Ji.texture,$e.min[En]=Ji.boundingBox.min,$e.max[En]=Ji.boundingBox.max,$e.resolution[En]=Ji.resolution,$e.intensity[En]=Ji.intensity,En++);for(let Ji in $e)$e[Ji].length=En;yn.probesSH.value=$e.textures,yn.probesMin.value=$e.min,yn.probesMax.value=$e.max,yn.probesResolution.value=$e.resolution,yn.probesIntensity.value=$e.intensity}vo.upload(Q,ad(Gt),yn,ee)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(vo.upload(Q,ad(Gt),yn,ee),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Qe.setValue(Q,"center",X.center),Qe.setValue(Q,"modelViewMatrix",X.modelViewMatrix),Qe.setValue(Q,"normalMatrix",X.normalMatrix),Qe.setValue(Q,"modelMatrix",X.matrixWorld),J.uniformsGroups!==void 0){let $e=J.uniformsGroups;for(let En=0,Ji=$e.length;En<Ji;En++){let Ad=$e[En];St.update(Ad,Ln),St.bind(Ad,Ln)}}return Ln}function $m(S,N){S.ambientLightColor.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function t0(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(S,N,q){let J=Ut.get(S);J.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Ut.get(S.texture).__webglTexture=N,Ut.get(S.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:q,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let q=Ut.get(S);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,q=0){O=S,V=N,P=q;let J=null,X=!1,vt=!1;if(S){let Bt=Ut.get(S);if(Bt.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(Q.FRAMEBUFFER,Bt.__webglFramebuffer),it.copy(S.viewport),ct.copy(S.scissor),dt=S.scissorTest,ht.viewport(it),ht.scissor(ct),ht.setScissorTest(dt),G=-1;return}else if(Bt.__webglFramebuffer===void 0)ee.setupRenderTarget(S);else if(Bt.__hasExternalTextures)ee.rebindTextures(S,Ut.get(S.texture).__webglTexture,Ut.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let ae=S.depthTexture;if(Bt.__boundDepthTexture!==ae){if(ae!==null&&Ut.has(ae)&&(S.width!==ae.image.width||S.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(S)}}let Tt=S.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(vt=!0);let Wt=Ut.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Wt[N])?J=Wt[N][q]:J=Wt[N],X=!0):S.samples>0&&ee.useMultisampledRTT(S)===!1?J=Ut.get(S).__webglMultisampledFramebuffer:Array.isArray(Wt)?J=Wt[q]:J=Wt,it.copy(S.viewport),ct.copy(S.scissor),dt=S.scissorTest}else it.copy(gt).multiplyScalar(nt).round(),ct.copy(jt).multiplyScalar(nt).round(),dt=Ht;if(q!==0&&(J=T),ht.bindFramebuffer(Q.FRAMEBUFFER,J)&&ht.drawBuffers(S,J),ht.viewport(it),ht.scissor(ct),ht.setScissorTest(dt),X){let Bt=Ut.get(S.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+N,Bt.__webglTexture,q)}else if(vt){let Bt=N;for(let Tt=0;Tt<S.textures.length;Tt++){let Wt=Ut.get(S.textures[Tt]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+Tt,Wt.__webglTexture,q,Bt)}}else if(S!==null&&q!==0){let Bt=Ut.get(S.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Bt.__webglTexture,q)}G=-1};function ld(S){let N=Ut.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=re.textureFormatReadable(S.format),N.__typeReadable=re.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,q,J,X,vt,Ot,Bt=0){if(!(S&&S.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Ut.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ot!==void 0&&(Tt=Tt[Ot]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt){let Wt=ht.getBoundFramebuffer(Q.READ_FRAMEBUFFER);ht.bindFramebuffer(Q.READ_FRAMEBUFFER,Tt);try{let ae=S.textures[Bt],_e=ae.format,zt=ae.type;S.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Bt);let ye=ld(ae);if(ye.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ye.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-J&&q>=0&&q<=S.height-X&&Q.readPixels(N,q,J,X,ft.convert(_e),ft.convert(zt),vt)}finally{ht.bindFramebuffer(Q.READ_FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(S,N,q,J,X,vt,Ot,Bt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Ut.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ot!==void 0&&(Tt=Tt[Ot]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt)if(N>=0&&N<=S.width-J&&q>=0&&q<=S.height-X){let Wt=ht.getBoundFramebuffer(Q.READ_FRAMEBUFFER);ht.bindFramebuffer(Q.READ_FRAMEBUFFER,Tt);let ae=S.textures[Bt],_e=ae.format,zt=ae.type;S.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Bt);let ye=ld(ae);if(ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let cn=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,cn),Q.bufferData(Q.PIXEL_PACK_BUFFER,vt.byteLength,Q.STREAM_READ),Q.readPixels(N,q,J,X,ft.convert(_e),ft.convert(zt),0),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),ht.bindFramebuffer(Q.READ_FRAMEBUFFER,Wt);let Ke=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await _p(Q,Ke,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,cn),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,vt),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Q.deleteBuffer(cn),Q.deleteSync(Ke),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,q=0){let J=Math.pow(2,-q),X=Math.floor(S.image.width*J),vt=Math.floor(S.image.height*J),Ot=N!==null?N.x:0,Bt=N!==null?N.y:0;ee.setTexture2D(S,0),ht.activeTexture(Q.TEXTURE0),Q.copyTexSubImage2D(Q.TEXTURE_2D,q,0,0,Ot,Bt,X,vt),ht.unbindTexture()},this.copyTextureToTexture=function(S,N,q=null,J=null,X=0,vt=0){let Ot,Bt,Tt,Wt,ae,_e,zt,ye,cn,Ke=S.isCompressedTexture?S.mipmaps[vt]:S.image;if(q!==null)Ot=q.max.x-q.min.x,Bt=q.max.y-q.min.y,Tt=q.isBox3?q.max.z-q.min.z:1,Wt=q.min.x,ae=q.min.y,_e=q.isBox3?q.min.z:0;else{let Qe=Math.pow(2,-X);Ot=Math.floor(S.width*Qe),Bt=Math.floor(S.height*Qe),S.isDataArrayTexture?Tt=Ke.depth:S.isData3DTexture?Tt=Math.floor(Ke.depth*Qe):Tt=1,Wt=0,ae=0,_e=0}J!==null?(zt=J.x,ye=J.y,cn=J.z):(zt=0,ye=0,cn=0);let Ye=ft.convert(N.format),Qn=ft.convert(N.type),Gt;N.isData3DTexture?(ee.setTexture3D(N,0),Gt=Q.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(ee.setTexture2DArray(N,0),Gt=Q.TEXTURE_2D_ARRAY):(ee.setTexture2D(N,0),Gt=Q.TEXTURE_2D),ht.activeTexture(Q.TEXTURE0),ht.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,N.flipY),ht.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ht.pixelStorei(Q.UNPACK_ALIGNMENT,N.unpackAlignment);let Jn=ht.getParameter(Q.UNPACK_ROW_LENGTH),Ue=ht.getParameter(Q.UNPACK_IMAGE_HEIGHT),sr=ht.getParameter(Q.UNPACK_SKIP_PIXELS),Ln=ht.getParameter(Q.UNPACK_SKIP_ROWS),Mc=ht.getParameter(Q.UNPACK_SKIP_IMAGES);ht.pixelStorei(Q.UNPACK_ROW_LENGTH,Ke.width),ht.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Ke.height),ht.pixelStorei(Q.UNPACK_SKIP_PIXELS,Wt),ht.pixelStorei(Q.UNPACK_SKIP_ROWS,ae),ht.pixelStorei(Q.UNPACK_SKIP_IMAGES,_e);let Rs=S.isDataArrayTexture||S.isData3DTexture,rr=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let Qe=Ut.get(S),yn=Ut.get(N),bi=Ut.get(Qe.__renderTarget),$e=Ut.get(yn.__renderTarget);ht.bindFramebuffer(Q.READ_FRAMEBUFFER,bi.__webglFramebuffer),ht.bindFramebuffer(Q.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let En=0;En<Tt;En++)Rs&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Ut.get(S).__webglTexture,X,_e+En),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Ut.get(N).__webglTexture,vt,cn+En)),Q.blitFramebuffer(Wt,ae,Wt+Ot,ae+Bt,zt,ye,zt+Ot,ye+Bt,Q.DEPTH_BUFFER_BIT,Q.NEAREST);ht.bindFramebuffer(Q.READ_FRAMEBUFFER,null),ht.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(X!==0||S.isRenderTargetTexture||Ut.has(S)){let Qe=Ut.get(S),yn=Ut.get(N);ht.bindFramebuffer(Q.READ_FRAMEBUFFER,H),ht.bindFramebuffer(Q.DRAW_FRAMEBUFFER,U);for(let bi=0;bi<Tt;bi++)Rs?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Qe.__webglTexture,X,_e+bi):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Qe.__webglTexture,X),rr?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,yn.__webglTexture,vt,cn+bi):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,yn.__webglTexture,vt),X!==0?Q.blitFramebuffer(Wt,ae,Wt+Ot,ae+Bt,zt,ye,zt+Ot,ye+Bt,Q.COLOR_BUFFER_BIT,Q.NEAREST):rr?Q.copyTexSubImage3D(Gt,vt,zt,ye,cn+bi,Wt,ae,Ot,Bt):Q.copyTexSubImage2D(Gt,vt,zt,ye,Wt,ae,Ot,Bt);ht.bindFramebuffer(Q.READ_FRAMEBUFFER,null),ht.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else rr?S.isDataTexture||S.isData3DTexture?Q.texSubImage3D(Gt,vt,zt,ye,cn,Ot,Bt,Tt,Ye,Qn,Ke.data):N.isCompressedArrayTexture?Q.compressedTexSubImage3D(Gt,vt,zt,ye,cn,Ke.width,Ke.height,Tt,Ye,Ke.data):Q.texSubImage3D(Gt,vt,zt,ye,cn,Ot,Bt,Tt,Ye,Qn,Ke):S.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,vt,zt,ye,Ot,Bt,Ye,Qn,Ke.data):S.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,vt,zt,ye,Ke.width,Ke.height,Ye,Ke.data):Q.texSubImage2D(Q.TEXTURE_2D,vt,zt,ye,Ot,Bt,Ye,Qn,Ke);ht.pixelStorei(Q.UNPACK_ROW_LENGTH,Jn),ht.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Ue),ht.pixelStorei(Q.UNPACK_SKIP_PIXELS,sr),ht.pixelStorei(Q.UNPACK_SKIP_ROWS,Ln),ht.pixelStorei(Q.UNPACK_SKIP_IMAGES,Mc),vt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&Q.generateMipmap(Gt),ht.unbindTexture()},this.initRenderTarget=function(S){Ut.get(S).__webglFramebuffer===void 0&&ee.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?ee.setTextureCube(S,0):S.isData3DTexture?ee.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?ee.setTexture2DArray(S,0):ee.setTexture2D(S,0),ht.unbindTexture()},this.resetState=function(){V=0,P=0,O=null,ht.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=De._getDrawingBufferColorSpace(t),e.unpackColorSpace=De._getUnpackColorSpace()}};var za=new L;function xi(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;za.copy(t),za[n]=0,za.normalize();let l=.5*o/(o+a),A=1-za.angleTo(i)/c;return Math.sign(za[e])===1?A*l:a/(o+a)+l+l*(1-A)}var FA=class i extends $i{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new L,l=new L,A=new L(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=h.length/6,w=new L,g=.5/o;for(let d=0,E=0;d<h.length;d+=3,E+=2)switch(c.fromArray(h,d),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[d+0]=A.x*Math.sign(c.x)+l.x*r,h[d+1]=A.y*Math.sign(c.y)+l.y*r,h[d+2]=A.z*Math.sign(c.z)+l.z*r,u[d+0]=l.x,u[d+1]=l.y,u[d+2]=l.z,Math.floor(d/p)){case 0:w.set(1,0,0),f[E+0]=xi(w,l,"z","y",r,n),f[E+1]=1-xi(w,l,"y","z",r,e);break;case 1:w.set(-1,0,0),f[E+0]=1-xi(w,l,"z","y",r,n),f[E+1]=1-xi(w,l,"y","z",r,e);break;case 2:w.set(0,1,0),f[E+0]=1-xi(w,l,"x","z",r,t),f[E+1]=xi(w,l,"z","x",r,n);break;case 3:w.set(0,-1,0),f[E+0]=1-xi(w,l,"x","z",r,t),f[E+1]=1-xi(w,l,"z","x",r,n);break;case 4:w.set(0,0,1),f[E+0]=1-xi(w,l,"x","y",r,t),f[E+1]=1-xi(w,l,"y","x",r,e);break;case 5:w.set(0,0,-1),f[E+0]=xi(w,l,"x","y",r,t),f[E+1]=1-xi(w,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var fg={bird:{s:.177,base:"navy",p:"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",u:"8QaCCYTnjtUkwcKlwbSwsKLkobgslMrYqqXqob/KjcoIorAcqKXxq7PKs53tmcDaidMDl8ImpKkNo63ol77ip6bzlcDpnLTuoK4NoLosjtMfjM32mb/dn674mLf7mLrslrr9oLMemdM6nz03lkb1kQXDnAKypcHBkcP7ksLylroDobUnueFkrSBaqU8xplr9oEDLn+Wykg3CkzLWmkvypFQWmDM1nxVPpOpVp8ZFpa0gspwHsp3zo6zro7zLj/vHiRXYkDTilkb3mEUWkjAojxM3lP5Dm+BGmco0nbkjraETt5j9qqTxnbXonL/UltnGjd/Uk8vaksTpnLPum7P8lbwDoLAVoLgrkNYrld88kfY9jg03jB8pkDQcmEkIkz/yiynjhhHgivrQiufYhfbjgwnsiCPrmEXpmkwCkTsShh0WhxEiiP8oi+4ukd0yktQtjc4WjcsKkMUEkMMCjckAidQDitTwjNTmhOrvh97wiNj4ht4CiNUCh9oIidMFi9ADh9gBht0Jh+ATiOAZjOovh/YmhAAdhQ8biyoal0UTtGYCoFDqiivsgxDygvX7h9sFht0KhOUMhOcQheUNht4GiNgCht7/hOQCg+kFg+gIheMOhOoQg+kAgv8PhRcVjDEUqFkWyHL8tWLhlDvhhBj2gQP6g+wBheEJh90Oh+YahPMZhPMWg/MUgvULg+gCg+v4g+z6gvL4gu/5huTshOP9gu4DgvMGhRUWiysXmEcSp1sFwm7zp1jrjzjyhBr/gQUCgvELhOUKit4fkOU0iPwphf8hhQQfgwgThR76ggDtg/7rgvXzhfnjhePyhuLvgvUHhP0ZgQcBhiINjDQHmksEplr9pln6lEMAizEChBwIggcNgfn/g+oHj+IykuI5kvk+iggviBAohxwchyX9hhTihAjkhgXdifnVkOPMieHfhufogvT7gQf4hBj1iCj2jzn0kTzykTwLk0AOjC8Uhx8WiAkqhPoci+ksm+RInOdKmgBMkRg4kScwjzcQiyjlixzXjxbJlv+6k+XEj+DPi+PYh+7dg//ohAznhxrkiiThiSLiiRkmkDMgiyYhhhgahwcnjfU1kOo5pehVo+pUnfFOnABPlA9ClhlBmxRKiOAbkAbEjgzKigXSjfjLkOrHkObKlODFnOO4oPmunx+1mDLKlkLqlj8fmyhCpBFWq/Fdruxfte9ltwBosCxYqlUmqVPYqS6vrAahqOaopuGsm+W4iO/agwbsl/C6oemvpLnMtfhmowxWnQhPl/tHuO9nvP9rt/to0u51vqXFuc+jjOfSg+cAt/GZxuCUw+uTwwORvTynuWgMxippy/1zyO5xyO1wABZ9yI/1zqS41Uaf7gOC4eGJ3fGH1SeP4D5q7/9+++19AfB+",n:"K3cBc/415nEz4W/KbMXjXasSDTVzx3IB9yaHx23izHIWFBV8WqcKWafz5yqLzGzW1HYP+kpnR8JVVKEBSKbK9xqERJ3WTZsAS7FBIhx35G44znT012W+5CyMOrOuSJf6RZcQR8paGkhlTWAeRmr8JWvFSDemOxiSN6DCP5L9RpgUUrxFXClOXTpBW1cUWlr/U1TQQy2ePD2iQVnBTGPnVl0ISFk3TERMSi1cV+RYWLU1Y7MSZLPyVLHLTeCgMTuaLUWfPFzBRmjtSGgNPlw+NFdNPi5lQhdqSsNUTLhIXrcrZ7f0XLDcSbe3SNKiNhePJhqKNeSQO7OuSLO4S57hRJUEULA6T8dSPLdVOg9wNDNoNEpZM1RRO2I3SWj+QGbZMlWwJEOaKTiVISGKFTqRFUGVJ06kRlTATGX2PGQzJF1PJFdVIz1qJyhyNP90PsRdM7FVM59AO5ERPJHvMpfOHqmpKrGmH/eFCSqJDA6CEeaFF6eoIKGyIJDNLIvqMI4dIZ9LIaNQIrpkI9t0JyZzHjduF1BgHldXMExaRls2ZkwBTky+KkSdFDeP/kOU9RODCcGSCqilCKCtE4/IIIjkJ40kHJtIFqJSE7FiE8FtChR9BjR09ERrC01lH0xhLkheUTxNcjgCWy61NiuVEzONBy2J9TuQ7iOH8AaC7d+H9a6g/J+uA4/GCYPtGIUVDJtMC6FTA61gA7tr6/998ix2+j1v/kZqHkdlKjxoPEBcTUhHbjvmQyydHiCJCiuJ/xuE8C+L7SqJ3wSFz+6M462k7J6x7ZTA9ITm4oYT9ZpL9ZxO/qhb6Mpw8v5+5yR3AT1vFT1uBDlxHDluI0BoNkRcTlE7SEOwGyyMCh6F/RmE9iqJ/ymI9ReEywmNyfKO0Lij1rKl3pbD3IzZ24cK4JQ66JxK4Ldj2tJwygJz2RV34Ctz9jhy/DVzATtxDkNrHExiKV1MLWC7DjGM/SuJ8R2F3CuO5CGJ0BOMt/iYvOGau8mkyKq1yJbVyI760o4e0Z5CyLNUvdxmxPlwyg1y0SBy2SZz6jFz8UBt9kJsAFJhEW87AWy98iyK6CCH6RGE3CSMyhqQxgKPr+Wiq/yhsRSfsgScwhuVyCeVyECi2nfm3V9M20xf20Rlyyhswy1mxhVvwgdvuu9os9pdr81UuaMxu5cTvJbsuabKrcizqtqrovSsnuWzoM+9orzMpqb/pagOpb89pdZOqe5bqv1etBhj3PF58UBsvD9Xt1U8rV8RpUDCsiulsxieuvKXmPy3m9a/oTfAkDDcl0gHnEIq1Gs0DMJumfdKkP48lehAl9U5mMAjmLgJlcXdltDNk+TFj/fGhtwGjzn2mEfus6Hegv8SiuUmi94ljs8bj8f/h9zwg+r4gfcA",c:"AwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAgMDAwMDAwMDAwMDAwMDAwMDAwMDAgICBAMDBAMCAwMDAwMDAwMDAwMDAwMDAwICAgICAgICAgIDAwMDAwMDAwMDAwMDAQEBAQICAgICAgICAgEBAQIDAwMDAwMDAwMDAQEBAQECAgICAgICAQEBAQEDAwMDAwMDAwMDAQEBAQECAwMDAgEBAQEBAQMDAwMDAwMDAwMBAQEBAQIDAwMDAwMDAwEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBBAIDAwMDAwIEAQQEAwMDBAQCAQEBAQEBAQEBBAQEBAMBAQEBAQEC",v:"9enZFAfx9emtDzzz6+bZFDzzIObHHTzz9enHHRzxy+m0Jjzz9em0Jivz9enyJjzz4vLrC/fw4vLHCTzzEO7rCzzz4vLZFK3t4vLHHfXv4vK0Jrny4vI5KDzz0PvrCynw0PsbCTzz0PvZFNXs0PvHHXvv0Pv3JDzzUPa0JjzzvgTrC8TyvgR6CzzzvgTZFI3uvgTHHVvxvgSGIDzzYwXrCzzzqw3ZFNLyqw0rFDzzqw0FFjzzYgjHHTzzZA7ZFDzzB+HZFCT6B+GaEir8zd/ZFCr8c93HHSr8B+HHHTr3Ft20Jir8B+G0Jtn3BN6iLyr8B+GiLwj5B+GJNSr89enrCwz29ekwCCr8pOXrCyr89emiL8f11eOPOCr89emPONL49enwOyr84vIsBCr84vKiLy324vKPOC/64vJ+Oir80Pu8Ayr80Pu0Jnb00PuQLir8u/qiLyr84vSPOCr8vgR8Bir8vgS0Jun6vgRmJyr81wzrCyr8qw3EDCr8qw3HHRH4qw1XICr8swW0Jir8JhbZFCr8xBPHHSr8hx/HHRn7hx8EHSr8XBzHHSr8hx90Hir8YSDHHSr8B+FSExcFNODZFBcF2t3HHRcFTt20JhcF69+iLxcFB+G4MBcF9ek8CBcF8OXrCxcF9emPOCUB9ekANBcF4vI8BBcF4vKPOKP+4vItMRcF0PsyBBcFu/SiLxcF0Pv9KhcFvgQ3BxcFvgS0JjMBhAO0JhcFvgQIJhcFVwvrCxcFqw2TDhcFqw33HhcF9hLZFBcFPA/HHRcFhx/HHQH9B+HZFGYGB+HHHVMJB+G0JlYIB+GiL8cF9enrC7sK9ekBEQUO5OfZFAUO5efHHQUO9en0IAUO9em0JvEL9emiL30H4vKgCgUOlu/rCwUO4vK0JnIL4vJoIgUO4vKiLwgG0PsPCwUO0Pu0JikJ0PtTIQUOe/7rCwUOvgTrC3gLvgSbDwUOvgTHHY8NrwPHHQUOvgS0HAUOqw3ZFDsKCQnZFAUOqw3HHW8G9enZFHoP9enHHRIP4vLrCzoP4vLZFL8S4vLHHYIQ0PvrC9QO0PvZFFET0PvHHYUQvgTZFH0Q",f:"AAABAAIAAAADAAQAAgADAAAABAAFAAYAAwAFAAQABQAHAAYACAAJAAoAAQAIAAoAAQAAAAgAAAALAAgABAAMAAAADAALAAAABgANAAQADQAMAAQADgAGAAcADQAGAA4ADwAJAAgAEAAJAA8ACwARAAgAEQAPAAgADAASAAsAEgARAAsAEwANABQAEwASAA0AEgAMAA0ADgAUAA0AFQAQAA8AFgAQABUAEQAXAA8AFwAVAA8AEgAYABEAGAAXABEAGQASABMAGAASABkAFQAaABYAGgAbABwAGgAVABsAFQAXABsAHQAYAB4AHQAbABgAGwAXABgAGQAeABgAGwAfABwAHQAfABsAIAAhACIAIAAjACQAIgAjACAAJAAlACYAIwAlACQAJgAnACgAJQAnACYAJwApACgAKgArACwAIQAqACwAIAAqACEAIAABACoAIAACAAEAAwACACAAJAADACAABQADACQAJgAFACQABwAFACYABwAmAC0ALQAmACgALgAoACkALgAvACgALwAtACgALgAwAC8ACgArACoACgAJACsACQAxACsAAQAKACoALQAyAA4ABwAtAA4ALwAzAC0AMwAyAC0ANAAvADAAMwAvADQACQAQADEAMQAQADUAFAA2ABMAFAA3ADYADgA3ABQADgA4ADcADgAyADgAMwA4ADIAOQA4ADMANAA5ADMAEAAWADUANQAWADoANgA7ABkAEwA2ABkAPAA2ADcAOwA2ADwAFgA9ADoAGgA9ABYAPQAaABwAPgA9ABwAHgA/AB0AHgBAAD8AGQBAAB4AGQBBAEAAGQA7AEEAPABBADsAHABCAD4AHwBCABwAPwAfAB0APwBDAB8AQwBCAB8AQABDAD8ARABFAEYARgBHAEQARABIAEUARwBIAEQAIgBJAEoAIQBJACIAIwAiAEsAIgBKAEsAJQAjAEwAIwBLAEwAJwAlAE0AJQBMAE0ATQApACcATgApAE0ALABPAFAAKwBPACwASQAhACwAUABJACwAUQAuACkAUQApAFIAUgApAE4ALgBRADAAKwAxAE8ATwAxAFMAVABRAFIAVQBUAFIAMABUADQAUQBUADAAMQA1AFMAUwA1AFYAOABXAFgANwA4AFgAVQA5AFQAVQBXADkAVwA4ADkANABUADkANQA6AFYAVgA6AFkAWgBbAFwAWgBYAFsAWgA8AFgAPAA3AFgAOgBdAFkAPQBdADoAXQA9AD4AXgBdAD4AQQBaAFwAQQBcAEAAQABcAF8APABaAEEAPgBgAF4AQgBgAD4AQwBhAEIAQgBhAGAAXwBDAEAAYQBDAF8ARgBFAGIARgBiAEcARQBIAGIARwBiAEgASgBJAGMASgBkAEsAYwBkAEoASwBlAEwAZABlAEsATABmAE0AZQBmAEwATQBmAE4AUABPAGcAUABnAGgASQBQAGgASQBoAGkASQBpAGMAZABjAGkAagBkAGkAagBrAGwAagBsAGQAZABsAGUAZgBlAG0AbQBlAGwATgBtAFIAZgBtAE4AZwBuAG8AZwBPAG4ATwBTAG4AaABnAG8AcABsAGsAcQBwAGsAbQBsAHIAcgBsAHAAUgByAFUAbQByAFIAUwBWAG4AbgBWAHMAdABwAHEAdQB0AHEAVwB0AFgAVwByAHQAcgBwAHQAVQByAFcAdgBZAHcAdgBzAFkAcwBWAFkAdgB3AHgAeQB6AHsAdQB6AHkAdAB1AHkAdAB5AFwAdABcAFsAWAB0AFsAWQBdAHcAXgB8AH0AXQBeAH0AXQB9AHgAXQB4AHcAewB9AHwAewB8AHkAeQB8AH4AXAB+AF8AeQB+AFwAXgBgAHwAYQB8AGAAfgB8AGEAXwB+AGEAaQBoAH8AaQCAAGoAfwCAAGkAagCAAGsAbwBuAIEAbwB/AGgAbwCBAH8AgQCCAH8AgAB/AIMAgwB/AIIAawCDAHEAgACDAGsAgQBzAIQAbgBzAIEAggCBAIUAhQCBAIQAgwCCAIYAhgCCAIUAcQCGAHUAgwCGAHEAcwB2AIQAeACEAHYAeACHAIQAhwCFAIQAegCHAHsAegCGAIcAhgCFAIcAdQCGAHoAeAB9AIcAewCHAH0A",eyes:[[-.0924,.1896,.0559,-.0334,.4199,.907],[-.0937,.2049,-.06,-.1202,.2313,-.9654]]},hippo:{s:.187,base:"teal",p:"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",u:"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",n:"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",c:"BQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQMFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQMFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFAwMDBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQMFBQUFBQUFBQUFBQUFBQUFBQUFBQUFAwUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUDAwUFBQUFBQUDAwUFBQUFBQUFBQUFAwMDBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFAwUFBgUFBQUFBQUFBQUFBQUFBQUFBQUFBQUGBQUFBQYGBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUGBgUFBQYGBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUGBgYFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUGBQUFBQUGBgUFBQUFBQUFBQUFBQYGBgYGBQYFBQUFBQUFBQUFBQUGBgYFBQUFBQUFBQUFBgYFBQYGBQUFBQUGBQU=",v:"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",f:"AAABAAIAAgADAAAABAAFAAYABAAHAAgABgAHAAQACAAJAAoABwAJAAgAAQAKAAkAAQAAAAoAAAALAAoADAAAAAMADAANAAAADQALAAAADAAOAA0ABAAPAAUACAAPAAQAEAAPAAgAEAARABIAEAAIABEACAAKABEACwATAAoAEwARAAoADQAUAAsAFAATAAsAFQANAA4AFAANABUAEQAWABIAEwAWABEAFwAWABMAFAAXABMAGAAXABQAFQAYABQAGQAaABsAGwAcABkAHQAeAB8AGgAdAB8AGQAdABoAGQABAB0AGQACAAEAAwAgACEAAgAgAAMAAgAcACAAAgAZABwAIAAiACEABgAFACMAJAAGACMAJAAlAAYAJQAHAAYAHgAdAAkAHgAJACUAJQAJAAcAAQAJAB0AAwAhAAwADgAmACcADAAmAA4ADAAiACYADAAhACIAJgAoACcABQAPACMAIwApACQAIwAPACkADwAQACkAKQAQABIAKgApABIAJwArABUADgAnABUALAAnACgAKwAnACwALQASABYALQAuABIALgAqABIAFgAXAC8ALQAWAC8AFwAYADAALwAXADAAGAAxADAAFQAxABgAFQAyADEAFQArADIALAAyACsAMwAuAC0ANAAuADMALwA1AC0ANQAzAC0AMAA2AC8ANgA1AC8ANwAwADEANgAwADcAMwA4ADQANQA4ADMAOQA4ADUANgA5ADUAOgA5ADYANwA6ADYAOwA8AD0AOwA+AD8APQA+ADsAPwAbABoAPwA+ABsAPgBAABsAHABBAEIAHAAbAEEAGwBAAEEAQQBDAEIARAA8ADsARQA8AEQAHwAeAEQAHwBEAD8APwBEADsAGgAfAD8AHABCACAAIgBGAEcAIABGACIAIABDAEYAIABCAEMARgBIAEcAJQAkAEkARABKAEUASgBEAEsARAAeAEsAJQBJAEsAJQBLAB4AIgBHACYARwAoACYARwBIACgASABMACgATQApAE4ATQAkACkASQAkAE0ASQBNAE8ATwBLAEkAKgBOACkAKABMACwATABQACwAUQBNAE4AUgBNAFEAKgAuAFEATgAqAFEAMgBTADEAMgBUAFMAMgAsAFQALABQAFQAVQBSAFEAVgBSAFUALgA0AFUAUQAuAFUAUwBXADcAMQBTADcAWABTAFQAVwBTAFgAWQBaAFsAWQBcAF0AWwBcAFkAVgBdAFwAVgBVAF0AVQBeAF0ANAA4AF8ANABfAFUAVQBfAF4AOAA5AGAAXwA4AGAAOQA6AGEAYAA5AGEAOgBiAGEANwBiADoANwBjAGIANwBXAGMAWABjAFcAWQBkAFoAXQBkAFkAZQBkAF0AXgBlAF0AZgBlAF4AXwBmAF4AZwBmAF8AYABnAF8AaABnAGAAYQBoAGAAaQBoAGEAYgBpAGEAPQA8AGoAawA9AGoAawBsAD0AbAA+AD0AQAA+AG0APgBsAG0AQQBAAG4AQABtAG4AbgBDAEEAbwBDAG4AagBFAHAAPABFAGoAcQBrAGoAcABxAGoAQwBvAHIARgBDAHIAcgBIAEYAcwBIAHIAdABKAHUAdABFAEoAcABFAHQAcAB0AHYAdgBxAHAASwB1AEoASABzAEwAcwB3AEwATwB0AHUATwBNAHQATQB4AHQASwBPAHUATAB3AFAAdwB5AFAAegB7AHwAegB8AHgAegB4AFIAUgB4AE0AUAB5AFQAeQB9AFQAegB+AHsAfgB6AFIAfgBSAH8AfwBSAFYAVAB9AFgAfQCAAFgAWwBaAIEAggBbAIEAggCDAFsAgwBcAFsAfwBWAFwAgwB/AFwAYwCEAIUAYgBjAIUAgABjAFgAhABjAIAAWgBkAIEAgQCGAIIAgQBkAIYAZABlAIYAZgCHAGUAZQCHAIYAiACJAIcAiACHAGcAZwCHAGYAZwBoAIoAiABnAIoAaABpAIsAigBoAIsAaQCMAIsAaQBiAIwAYgCFAIwAiACNAIkAjQCOAI8AjQCIAI4AiACKAI4AkACLAJEAkACOAIsAjgCKAIsAjACRAIsAjgCSAI8AkACSAI4AbABrAJMAbACUAG0AkwCUAGwAbQCVAG4AlACVAG0AbgCVAG8AkwCWAJcAkwBrAJYAawBxAJYAlACTAJcAmACUAJcAlQCUAJgAmQCVAJgAmgCZAJsAcgCZAJoAcgCVAJkAcgBvAJUAcgCaAHMAdgCcAJ0AdACcAHYAlgBxAHYAnQCWAHYAngCaAJsAnwCeAJsAcwCeAHcAmgCeAHMAdAB4AJwAnAB4AKAAngCfAKEAoQB3AJ4AoQCiAHcAogB5AHcAfAB7AKMAfACjAKQAfACkAHgAeACkAKAAeQCiAH0AogClAH0AewB+AKMAowB+AH8AowB/AKQApAB/AKYApwCoAKkApwClAKgApwCAAKUAgAB9AKUAgwCCAKoAgwCqAKsAgwCrAH8AfwCrAKYAhACnAKkAhACpAIUAhQCpAKwAgACnAIQAggCGAKoAqgCtAKsAqgCGAK0AhgCHAK0ArQCHAIkArgCtAIkAhQCsAIwArACvAIwAsACJAI0AsACxAIkAsQCuAIkAjQCPALAAkQCyAJAAkQCzALIAkQCMALMAjACvALMAtACxALAAtQCxALQAjwCSALYAjwC2ALAAsAC2ALQAkgC3ALYAkAC3AJIAkAC4ALcAkACyALgAswC4ALIAtAC5ALUAtgC5ALQAugC5ALYAtwC6ALYAlwCWALsAlwC8AJgAuwC8AJcAmAC9AJkAvAC9AJgAmQC9AJsAnQCcAL4AnQC7AJYAnQC+ALsAvgC/ALsAvAC7AMAAwAC7AL8AvQC8AMEAwQC8AMAAmwDBAJ8AvQDBAJsAvgCgAMIAnACgAL4AwwDEAL8AwwC/AMIAwgC/AL4AwAC/AMQAxQDAAMQAxQDGAMcAxQDHAMAAwADHAMEAnwDIAKEAnwDBAMgAwQDHAMgAoQDIAKIAwgCkAMkAoACkAMIAygDDAMIAyQDKAMIAxwDGAMsAywDMAM0AywDNAMcAxwDNAMgAogDNAKUAyADNAKIAyQCmAM4ApACmAMkAzwDKAMkAzgDPAMkAqADNAMwAqADMAKkAqQDMANAApQDNAKgAzgCrANEApgCrAM4A0gDPAM4A0QDSAM4AqQDQAKwA0ADTAKwAqwCtANEA0QCtAK4A0QCuANIA0gCuANQArADTAK8A0wDVAK8A1gDXANgA1gDYANQA1gDUALEAsQDUAK4ArwDVALMA1QDZALMA2gDXANYA2wDXANoAsQC1ANoA1gCxANoA3ADdAN4A3AC3ALgA3AC4AN0A3QC4AN8A2QC4ALMA3wC4ANkA2gDgANsAtQDgANoAtQC5AOAAuQDhAOAA3gC6ANwA3gDhALoA4QC5ALoAtwDcALoAxADDAOIAxADjAMUA4gDjAMQAxQDjAMYA4gDKAOQAwwDKAOIA4wDiAOUA5QDiAOQAxgDmAMsAxgDjAOYA4wDlAOYAywDmAMwA5ADPAOcAygDPAOQA5QDkAOgA6ADkAOcA5gDlAOkA6QDlAOgAzADpANAA5gDpAMwA5wDSAOoAzwDSAOcA6ADnAOsA6wDnAOoA6QDoAOwA7ADoAOsA0ADsANMA6QDsANAA6gDtAO4A6gDSAO0A0gDUAO0A6wDqAO4A7wDrAO4A7wDwAPEA7wDxAOsA6wDxAOwA0wDxANUA7ADxANMA2ADyAPMA1wDyANgA7QDUANgA8wDtANgA9AD1APYA8AD1APQA8AD0APEA8QD0APcA1QD3ANkA8QD3ANUA+ADbAPkA+ADyANsA8gDXANsA+QD6APsA+AD5APsA9gD7APoA9AD2APoA9AD6AN4A9ADeAN0A3wD0AN0A9wD0AN8A2QD3AN8A2wDgAPkA4QD5AOAA+gD5AOEA3gD6AOEA7gDtAPwA7gD9AO8A/AD9AO4A7wD9APAA8wDyAP4A8wD8AO0A8wD+APwA/gD/APwA9QD/APYA9QD9AP8A/QD8AP8A8AD9APUA8gD4AP4A+wD+APgA/wD+APsA9gD/APsA",eyes:[[.1272,.1949,.1247,.6149,.1492,.7743],[.1118,.2063,-.0292,.4753,.2793,-.8343]]},rabbit:{s:.192,base:"jade",p:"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",u:"rgCfNI4UxCZp0eOOvpjhyJUnxKZCtAJm3nEv5WCy09aRoLLhj9MloLAUwc9j1Sxv3WFK3HoB3WG22SqPvgiUxjygzFu4yW/kz3IazVxIuDVapglZrM1Ql8Qnhugcg+0QhuzjuNagmOy6if3Ugf/3g/oYhP8cgvQHj94wkwNCnyZJskdHxWM0x3ARwm3vvV7LtES1pimwoQSsjQHKlhm/pTK4qUnHtVrQtGPqt2gIuGEmsFI3pUQ5kyI4igsvhfIeg+wKhfAag/0Yg+4JgvvuiADVi/vQhALjiA/ZkiTNmzbJokLKplHZp1jrploEqVgbqFEqoEYskTEmjCInhgohgvgOgv0LhPcZgwAXgQAJggL1hvjehgDcgwzrggTziQbVg//rgQj5gQQJgwAUgwAVgf3+gQT7gg0KhxkciSYXjTISmD8loU4em0oSnU8CoVLuoU3fmkHZji3giiTihxnlgxPyhh7tiSXqjS/kkTflmUbmkj/zkj8EkTwOl0IblkAblDUojCoehR4IghIEgg78ggb0gv0SgwcTgxEOgxcBhBPuhPzkhQbigg38gxX/hBv/hBwBhSEDiizxkDntiy/xhyf9hiIIiSkSjDEMiiXkjjLphiUBhBv/ghH5gwzwhhDgjTQMnEchmEcRkkAGjjb1jC7qiyoZghEJgxMGhBoAhBz9hycAgxj9hyf2hR3zghH6ggwFgggJgxgEiCoFjzcThyX4hSD5hBbwhBLshhfloFMFhA8WgxYLgxb8iCbuo1UMhBUShBgJhBsDhR8MhR0NhR4IgQYJgvL5g+j+g+kDgfgFgfsDhyb5iijokijQiB/kgxf8ghP/hBPvhiIIhh0SggsJgQf6hh/ujDQAhBgOgxMEhB0Chh4ThBIUhgojht8Kh9n4iNb9iNgBhtz+iQbViyTfiSv2hSH8gxX+gvzzgQUDhBgLhyYNiCoJiCr7hBfvhyPxgxb/hRgTgxYDhRfrgwnrgxT6gxMFhSALgvcRhesYgg77gw3xhR72iibliybikuXGht0EhtwCjMwBg+z6j90viQQthhcZhhoZhhwVhRsQhh4ThR4MhiELn0ziAXcsCnvhLnYOGW85kT37iCv+hyYBhxzkhhXjhhbmidoZhOgMhBYQgxYHhBz9gw7uhAnmhiEIix4mjScmhvfeg/Lsgg38hR8FjjcKpEI5j84clckqqvejkx7FixrWiR7hiSbthyf7lUUBzXQKSV0uPm4ICH/6EnsZGXfcqlXZkj7whyERhxwZiBoiliY7milAkRY6hvPhgvb1jzjzmkwBpFcDrmEHmya8lB7EjR3TiSPkiiztkTrrqlTX3nbfIHv2XFUUCnohmEMdnE4D1Xf71HYOqVcejTQQhyEViBkjjxc1mexHt5kPh+PnnSdGoypLuxJpHF5QF27F13Xltmf6q18BpEXKoCi3mCLAkyPJjyXTkjLYpELHyEGi9lWjH3PTFH30IWk/00dfkyQ3hBsGjCvlySdspjNKjR0sjRcxjhE2mxZJoxpTmBBHjxI3lxhDox9RqfVcgQcDg/kVvR2YoCO0mCXBlyPCmyO7qieruDuqumjrvmz3znTwt0NPryhZvBxnpQ5XnwlSoAtSpgZZm+5Lgfv8tAybrA2hqxakqRyoqierxTKb5Gi94nvz3noFyDljyCRsxgpxt/lou+tpst1ejdTiv++Uz/aL1A6K3CyO0zeX6nng7nI03Sty3/d6zdhts8lVzd6R6gmD9TCL13Tg8B17zrRZDxmE",n:"UkW8czHsVF4OcBrLVealccYASBplXDZEeiANfBfxdvfTU6zRJIvfRsJWagRGdwsqehwWeiQDeh3seQvabQm/cRbKdCngczXxdS8NdCYiaBdFWf1bWfpaRZsgF4P4EITsHIncaNLHSM6kCYLwAoLyAoPnAYEADoswOOBtQfhtTglkYR9McDAkcjgIbjzubDvfZSrAWRWnVACgNvaNQwaVVh2nXDa7Zj/WZkruaEkCaUIdYDFDUR5dPAVwLvZ2Idt1FbBgEYIDAoH8EITrCoXgA4H3KrehHe+FJvWHOAyPTDGmVDm0WU3QW1fvWlr9XFQWWkI8SipfMRZzKP94H+16ENV2C7VmCoIF/oL0/4H2AYXgCYH8EI7LEuaFDN2GCorTAYEC+oTl/IH2/4H1AIEA/8Nv+sdxB+d8GvZ8Hxh5ISN2QTJhU1MvTGQST2P3VF7yVFTTSUSyMjaYJhuKG/uECuSEFgqDISSLLzOWOk6vSl3UP274P277Pm0SR14vPDtfMxBzJA55CP9/AOB79spy8sRvCo019YTn7oL56YTx8ITqCILwFbabAeWE/OOEAQSBCCaHCzSNKEqhO1/EMHX6J3n4I3kOK3cPLVVU9DF1/C13Awh//vp/9Nt568Bs3M1vz40VsqTauJf9wJL7y43204r5186T9OSF9d2GAAGBCiKGEjWODTWNI1irH3rzEX4ADH4KCH4KGHYqDx56KS1vABp8+QF/6+V658pw3K1Zr6AS8IIB6IXt6oP52ocBtLi459CN8eGG/geB/iiHADWNBzuQAGi38n4B6H376nwQ+X8I/HknCzZz8R172B115Qd8+ex998Zx5qVV4osn44QA9IL5+YH554nc2Kit6cuP99+GAhCC+jGL9jaO61Gg3nnv2XgJ1nj+2HgK3HoE41Nc4xJ6AiJ6/QV//PN+98dx/qNX7Ikp24cH1oj71oj98YzQ8KWo9sOR6vCE9dSJ/6mk/ofZ7IMA7YL/4IX/BoToIKxa9stz7+V7+Q1+7R168zNzy2Y33Xr73HkLzHT663sZymfM30+i9D2R7iCG5eWH8QeC+jCKCEyaFWi7RDKhfPUbfPDodtL+cdMmJUtgCR97BhF+5Qh83uF34Nl1JtVxDJq16oP96oP45IT98YIIDaml69CM1OaM0+qLH6unCoQa84IH4IX/y44VqbTLAcCSKQx4oxNVvtdl0ONy3/x78RJ9BiR6GSR3FP59T6oxasfXfvjwfu77X9a3OwiQM0KhAkGT8SmJ4AuGv/SUt+ib0S+UIcSVBYswx5QitZsNrKYfp7Ets8JQvd5n0PZ15QV89Rh8BDF19C12+yF7DAh+WKfpRhaZPWvjTWMWaCg8EhWEAiuICjqQ/DqP6C2MzhWN07GooEkm9c10tPabq+Smmhq5kTfmgxn+idT0mbYMpa4iqbc4rdlYuu5oxwBx2hx27zZy8UVpz1FV11dT/y92Rf9rITiTBme2Amy9HHoVGGlD3GvH3Eug60ia3DeT0y+TuRCYrAWgvBiX1TmX1Eeh2Fqw43v0B34M+X//53Mw4l1R1z1nxhdvuP1po+RRmN0/mMEkk74Dj8znmdvAn+uxlfa8qhCktzCkx1KyzmbG5Xz6+38H2HAszGM8tz9TrBtbpflZlMkkhvUiheICh+Dqj/LHj97RkRLFnzK/q1bavGru0XYJuGUcnkkjkSsuiAYok8ANg+0Og/Xthu3iiSPjmEXpsWP4oFEUiysYgwwRi9LwhyDpjzjwhiT4",c:"BgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgY=",v:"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",f:"AAABAAIAAAADAAQAAgADAAAABAAFAAYAAwAFAAQABgAHAAgABQAHAAYABwAJAAgACgABAAAACwABAAoABAAMAAAADAAKAAAABgANAAQADQAMAAQACAAOAAYADgANAAYADwAIAAkADgAIAA8AEAALAAoAEQALABAADAASAAoAEgAQAAoADQATAAwAEwASAAwADgAUAA0AFAATAA0AFQAOAA8AFAAOABUAFgAXABgAEQAWABgAEQAQABYAEAAZABYAEgAaABAAGgAZABAAEwAbABIAGwAaABIAFAAcABMAHAAbABMAHQAUABUAHAAUAB0AHgAXABYAHwAXAB4AGQAgABYAIAAeABYAGgAhABkAIQAgABkAGwAiABoAIgAhABoAHAAjABsAIwAiABsAJAAcAB0AIwAcACQAJQAfAB4AJgAfACUAIAAnAB4AJwAlAB4AIQAoACAAKAAnACAAIgApACEAKQAoACEAIwAqACIAKgApACIAKwAjACQAKgAjACsALAAmACUALQAmACwAJwAuACUALgAsACUAKAAvACcALwAuACcAMAApADEAMAAvACkALwAoACkAKgAxACkAMgAxACoAKwAyACoALAAzAC0ALgAzACwANAAzAC4ALwA0AC4ANQA0AC8AMAA1AC8ANgA3ADgANgA5ADoAOAA5ADYAOgA7ADwAOQA7ADoAPAA9AD4AOwA9ADwAPgA/AEAAPQA/AD4APwBBAEAAAgA3ADYAAgABADcAAQBCADcAAwACADYAOgADADYABQADADoAPAAFADoABwAFADwAPgAHADwACQAHAD4ACQA+AEMAQwA+AEAARABAAEEARABFAEAARQBDAEAARABGAEUAAQALAEIAQgALAEcAQwBIAA8ACQBDAA8ARQBJAEMASQBIAEMASgBFAEYASQBFAEoACwARAEcARwARAEsASABMAE0ASABNAA8ADwBNABUASQBMAEgATgBMAEkASgBOAEkAGABPAFAAFwBPABgASwARABgAUABLABgAUQBSAB0AUQAdAE0ATQAdABUAUQBTAFIAFwAfAE8ATwAfAFQAUgBVACQAHQBSACQAVgBSAFMAVQBSAFYAHwAmAFQAVAAmAFcAVQBYAFkAVQBZACQAJABZACsAVgBYAFUAJgAtAFcAVwAtAFoAMQBbADAAXABbADEAXAAxAF0AXQAxADIAWQAyACsAXQAyAFkAXgAtADMAXgBfAC0AXwBaAC0AMwA0AGAAXgAzAGAAYQBgADQAYQA0AGIAYgA0ADUAWwA1ADAAWwBjADUAYwBiADUAXABjAFsAXgBkAF8AYABkAF4AZQBkAGAAYQBlAGAAZgBnAGgAaABpAGYAOABqAGsANwBqADgAOQA4AGwAOABrAGwAOwA5AG0AOQBsAG0AZwBmAD0AZwA9AG0AbQA9ADsAZgBpAG4AZgBuAD0APQBuAD8AbgBBAD8AbwBBAG4ANwBCAGoAagBCAHAAQQBvAHEARABBAHEAcQBGAEQAcgBGAHEAQgBHAHAAcABHAHMARgByAEoAcgB0AEoARwBLAHMAcwBLAHUATAB2AHcATQBMAHcATgB4AEwATAB4AHYAdABOAEoAeABOAHQAUAB5AHoATwB5AFAAdQBLAFAAegB1AFAAewBRAE0AewBNAHwAfABNAHcAUQB7AFMATwBUAHkAeQBUAH0AewB8AH4AfgBTAHsAfgB/AFMAfwBWAFMAVABXAH0AfQBXAIAAWACBAIIAWQBYAIIAfwBYAFYAgQBYAH8AVwBaAIAAgABaAIMAXQCEAIUAXABdAIUAggBdAFkAhABdAIIAWgBfAIMAgwBfAIYAYgCHAGEAiACHAGIAiABiAIkAiQBiAGMAhQBjAFwAiQBjAIUAXwCKAIYAZACKAF8AZQCLAGQAZACLAIoAhwBlAGEAhwCMAGUAjACLAGUAiACMAIcAaACNAI4AZwCNAGgAjgBpAGgAjwBpAI4AawBqAJAAkQBrAJAAkQCSAGsAkgBsAGsAbQBsAJMAbACSAJMAjQBnAG0AkwCNAG0AaQCPAJQAbgBpAJQAlABvAG4AlQBvAJQAkACWAJcAkABqAJYAagBwAJYAkQCQAJcAbwCVAJgAcQBvAJgAmAByAHEAmQByAJgAcABzAJYAlgBzAJoAcgCZAHQAmQCbAHQAnACdAJ4AnACeAJoAnACaAHUAdQCaAHMAdgCfAKAAdwB2AKAAeAChAHYAdgChAJ8AmwB4AHQAoQB4AJsAegCdAJwAegB5AJ0AeQCiAJ0AdQB6AJwAdwCgAHwAoACjAHwAeQB9AKIAogB9AKQAfACjAKUAfgB8AKUApQB/AH4ApgB/AKUAfQCAAKQApACAAKcAgQCoAKkAggCBAKkApgCBAH8AqACBAKYAgACDAKcApwCDAKoAhACrAKwAhQCEAKwAqQCEAIIAqwCEAKkAgwCGAKoAqgCGAK0AiQCuAK8AiACJAK8ArACJAIUArgCJAKwAhgCwAK0AigCwAIYAiwCxAIoAigCxALAAjACyAIsAiwCyALEArwCMAIgAsgCMAK8AjgCNALMAjgCzAI8AkgCRALQAtQCSALQAtQC2AJIAtgCTAJIAswCNAJMAswCTALcAtwCTALYAuAC3ALkAlAC3ALgAlACzALcAlACPALMAlAC4AJUAlwC6ALsAlgC6AJcAtACRAJcAtACXALwAvACXALsAtQC0ALwAuAC5AL0AvgC9AL8AmAC9AL4AmAC4AL0AmACVALgAmAC+AJkAlgCaALoAugCaAMAAwQC+AL8AwgDBAL8AmQDBAJsAvgDBAJkAngCdAMMAngDDAMQAngDEAJoAmgDEAMAAnwDFAMYAoACfAMYAwgChAMEAwgDFAKEAxQCfAKEAmwDBAKEAwwCiAMcAnQCiAMMAyADEAMMAxwDIAMMAoADGAKMAxgDJAKMAxwDKAMsAxwCiAMoAogCkAMoAyADHAMsAzAClAKMAzACjAM0AzQCjAMkApQDMAKYApACnAMoAygCnAM4AqADMAM0AqADNAKkAqQDNAM8ApgDMAKgApwCqAM4AzgCqANAAqwDRANIArACrANIAzwCrAKkA0QCrAM8A0wCtANQA0wDQAK0A0ACqAK0A1ADVANYA0wDUANYA1QDXANgA1gDVANgA1wCvAK4A1wCuANgA2ACuANkA0gCuAKwA2QCuANIArQCwANQAsQDUALAA1QDUALEAsgDVALEA1wDVALIArwDXALIAtgC1ANoAtgDbALcA2gDbALYAtwDbALkAuwC6ANwAuwDdALwA3ADdALsAvADaALUAvADdANoA3QDeANoA2wDaAN8A3wDaAN4AuQDgAL0AuQDbAOAA2wDfAOAAvQDgAL8A3ADAAOEAugDAANwA3QDcAOIA4gDcAOEA3gDdAOMA4wDdAOIA3wDeAOQA5ADeAOMA4ADfAOUA5QDfAOQAvwDlAMIA4ADlAL8A4QDEAOYAwADEAOEA4gDhAOcA5wDhAOYA4wDiAOgA6ADiAOcA5ADjAOkA6QDjAOgAxQDpAMYAxQDlAOkA5QDkAOkAwgDlAMUA5gDIAOoAxADIAOYA5wDmAOsA6wDmAOoA6ADnAOwA7ADnAOsA6QDoAO0A7QDoAOwAxgDtAMkA6QDtAMYAywDKAO4AywDqAMgAywDuAOoA7gDvAOoA6wDqAPAA8ADqAO8A7ADrAPEA8QDrAPAA7QDsAPIA8gDsAPEAyQDyAM0A7QDyAMkA7gDOAPMAygDOAO4A7wDuAPQA9ADuAPMA8ADvAPUA9QDvAPQA8QDwAPYA9gDwAPUA8gDxAPcA9wDxAPYAzQD3AM8A8gD3AM0A8wDQAPgAzgDQAPMA9ADzAPkA+QDzAPgA9QD0APoA+gD0APkA9gD1APsA+wD1APoA0QD7ANIA0QD3APsA9wD2APsAzwD3ANEA0ADTAPgA1gD4ANMA+QD4ANYA2AD5ANYA+gD5ANgA2QD6ANgA+wD6ANkA0gD7ANkA",eyes:[[-.1106,.2104,.0838,-.137,.424,.8952],[-.1113,.2014,-.0715,-.2824,.4307,-.8572]]},guttus:{s:.208,base:"rust",p:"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",u:"zBKOHJI5B15Vuryuwy6bumXiwUpS/Qx+46xatpkKq+GnuC2hyl+/1ngE3GNHwypn3AB6r9tbntRDid8cj9Leo+2rsBqhvUKqu13KtGb+yGktzlJTviRn0gh2q/xemOtGl94+h+8jgu/8jt/TnPSzqRuntz2srUnBoU7irF8L93gqtlE/wz5dyx5wrwphogJWlvJElOY9iu0qhOoNiOTgkePJmA25ojG6oDfBmjrPlkHmlEIP0HULEngnulwzlyc9sCRbwxhtpgdanAZOmPVIl+xEjus0hfcdgvIChfDli+zSlfS9lA+/kvnBiPfWh+rhgvP1gvsOhu8gj+g1muRGne5NmwhNmBFHngZRmAFJkAw7hRwOsGIJBXE6CH4Pw2kkki8riS78jS3hlDHSoTK8oyGwjhTMliXFmSrDix/ZiiHghRzxhRsNkgA/9Al+zHAeFHjdUGAWGVtVxWI2zF++iRXahAsbjvo3jeMugf4FkCEyn/tSnO1MmuRHj/A3ie8ohegUgfkAhO7uhvXfhvvciwLOjBvTkyLIlifHjB/WhxnkhArngg4EhwollPNChBXugg3/iP4rjO0xgv8Skxs8nvlRmvJKm+ZJkOU2iewnhvEfgvsLgvX4hPXohgfeg/zohQ3l2HUd7XI1yWsnwGje33rwwG0HyGE8iCLoiyTchxLfhQniggHug/XtgvcNh/ooifMrgQn+gvUPhvEhiPQpiQkskg4+o/FVmu5Km95FkeI1iuophuschOgNg+38g/7qhQXihfzhhA3qhhflHx14V10EzkunjBQuiB7khhztgQb/gxT6hBLqgwjqgf32g+0GhuUUiOQfjuIwj+QyjfQ1jwE5lfxElApChAcZhukbh+kfgvYFgf39gvcMiPImgv8Rgf75gf71gwTrhALnhBTthyYNgw0Tg/zsg+/zg+z1gf/4izANhfgfhegTgvX8gu8HheYQhuEUgv4NgwYWhR0JiCcMii0KjgA3ieYjh+cchesYg+4Kgf39hBjxiCn1jDIGjB8qhR8EiCUSgxYJkjMnlEERjzoChR75gQIDg/EOhPEZiPookBk2o1UQmkblkz7qhhTkgvP7gvIHidwahOgKhOcGheEJhekWkjoasGHugxL3ht34huD2hOMEhhQdiiIfhxUhg+oBht/3g+sCiPcnolLprF8MgxcEitD+idQGgvD6g/AMheYOheIAgv/tjinamUTkp1nuzHT5pFIghxsbgv8RggoKiCoIlEINpVMfoEA0iCgNmCc+kOg3g+n7gfv6lM4suO5nlEEMsWLslkX+jBrSr6fYjM34heMJhOYBgv0RhPQZg+/wkCLPl0XrrmEFxnEFy3P5o1QWl0EcqVYirlolrFcokTkXkjEokSotiv0wiibkii7/h+ogtr1Pn8jFht78heEHhOQIhOoRg+n4jfbKkDTipFf/rV0VtGUO0nYJ0W4quWAsrlolmkUekDQfmjrQlD/okTflqja0nj8xoyVOkAU8rlbTjzoGidUGl8swjdPkheL/heMIheIFl73mku7DlkDipFYPp1cXrFwXvWYjw2UvsFoop1Ino0M2qAmliCPrkxPBiCLnlDgjuyFlxidqy2A/xWYwu2AtvGQnt2UarFwWp1gVljbUoLnUitL5g+kFgxAMhyPzitADpqYI0qW0iSz57ncpsF7iu/iVi+rUrhChhPrjsUhEpVcSmPi3lMnapxOon04b0FCq+0xmr6EViNkJgvP+g+j9hd8BmMDemjLGoVIWqVAusF4fwGMv2Go67ldbk8EN7iGHxwhxs6QpnLTskMjpo826nk8PnkwasVsoz95wu2UgvfqUv5jf",n:"dA3NdwfTdB3XZ+y4bxXHakPsWlj1fg4CedoDXrfTXuutaBa7cyncdirseCgFTmQGeO0kX8U8No0CG4fmOZvMV+qmYf6uax3DazveZEvscToEdDAXWlUcdRcsSa0+QKtGIob4CoTnEYP1M5jLTuefWPKmZhm5X0fUU17tVFDMfgz4Z0ElbTkhYFAYV81NOKJAO61LHoUBB4bcF4MBIYbwNpzIQ+CZTQSbUi+rSlzRRGntOGfPPSOWfvH0VAtfQ103VVUpaDguSr9QMaJFPKtJLY8lBYfaBYPtDoIFE4P1J5PMQ9acO9+VPc6cH5i+G4bqDYICBoEIB4fZCobePZsvSLdLMKRJMrdbTDFZLmNBKmk6HlxSBfh/XtZKYAStBy2JE2q9LnbyNW7cQl3IVDCuUvufL+OON+2PSjGlL2PBKnPeHnnoGXvt/H/6kDrx0QmLMdiSYrfcQa1H5bhlowpW/GhIFm85HWVIDFtYBRd9HsRrR7pPRrRKOJUnBITkBYfaFYTsB4IMEoICFYnaGZu3L9eSH8yQOPiPRTWkLHDXIXTZDnzrDn71C34CCXklC3E5DHUwGGZIG05gEhd8O/dwR71RQrVOO5gsC4fcCYbeB4XhBYEBCYMWEIXnDZe6EpyzGe2FxgiPMjiZbT/uPUJZBRJ+pcdEj9zSDtuHKQ2IH27JFXLMA370+H3q9n73AX0XAHokB3A8/m8+BmpFG0dmLSByPfNuUcVOQ7FKMIsODYnXCofbDYbeGIP+E4MJA4H7CI3LFJe7D8qOFeCH0XXwqVAuCWNPInYiGe6FBsyM/+SE+K+e+pDE/obeA4H/E4MEF4XoFIfhDInUDofbHYokKqtVPb9bQgVsGjJyDjtw/G1B+mxD/G4//Hct+H0Y/n/9/n70/3/2C3bTCnjYGCeJ7OuE8iaIA3fV9Hja7H39AnnZMHb/AHoi8HYr9XA79WtE8m1A/0dpCztwFx16+8tz7atc6rFh/4H8D4nXEYfcEIXlEoIEA4Tn7Ibi5Jm72bGk0OiN7siQ5uiG67KezeePxbWtzJ/A5YrY/oTkDYPxCoTn/YTl5IT/yLRVwMdeyL5d4vN79jJ0/kZq72lG8WtC7XA66HA3921AP1o/YEfVE1+u3nr45Hfd5W7G5hSF2eWK4RCG63bW4njj63jd2j6YPyybWUg2Cy122ltQ220273M0924+9GRN70Vp7il3ysVjvb5Vucxcp91Uu6Av54QK/4Pt9ITq1pLQwqa/tc6nstWl3LShuu2YxT6i63ng+3/6w2zkmAK34uSIZE7yJj1p0Pd1sR1fzmws53ck6W09A3YvDFFh6yx1xctjwbpVr7hDqdBOn9hIsKEaupnnprnKocHHrNaryLWqwr2nx9yV0SKPMGK+LHMf7n0SolTwslsq3ncd43gd6XI07nsb8x17ygBzxrFRs688tK8+rLg+ktItitPzl8fUob/Jtq3CxrWsDb6UQW39Dk5ko9lOsLq6rvugxPCRXje/MlhN32ZDzXMSznMW4noV5ngg5nMvvkhSwgFvvLFIvK1EuKg5raorlb30kcjonrrYpbXQq8m0R7a13Yb52VBbJXn0ytyTmsnMkQXCjdfekM7glsHilcHmnLMQsKsyu6tBu7hOwhBt1mBI7HQxE3glJHn10Hb7qlkbjwo5/xJ+b/s+TSSiZtfB/pA8sj5OBHfTqPalHzeSQDOf0HLjpu9X98xzi9kchBPsnk/s2WnD83736mpC5GZGwTNitMlWu6M0rqAPnbLsk8rdiefbmivCxla3hx0ajwXGnD7QsmEaxVtBtP9mvKM1sKDqnsHOiwjPl8TalfZDk0AN",c:"AwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAQEDAwMDAwMDAwMDAwEBAQEDAwMDAwMDAwMDAwMDAwEBAQMDAwMDAQEDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwEBAQMDAwMDAwMDAwEDAwEBAQMDAwMDAwMDAwMDAwEBAQEDAwMDAwMDAwMDAwMDAQEBAQEBAQEBAQEBAwMDAwMDAwMDAwMDAQMDAwMDAwMDAQEBAQEBAQEBAQEBAQMDAwMDAQEBAQEBAQIBAQMDAwMBAQECAgEBAQEBAQEBAwMDAwEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAgICAgEBAQECAgICAgIBAQEBAQEBAQEBAQEBAQEBAQEBAQECAQEBAQEDAwMBAQEBAQEBAQICAgEBAQECAgIBAQICAQEBAwMDAwMDAQEBAgEBAgICAgEBAQICAgECAgIBAwEBAQEBAgICAQICAgICAgICAgEDAwMDAwEBAwMBAQEBAQICAQECAgICAgICAQMDAwMBAQEBAgICAgICAQMBAQEBAQEBAQMDAwMDAwEDAwMDAwEBAQEBAQEDAgICAgIBAwMDAQEBAQECAgEBAQEC",v:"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",f:"AAABAAIAAAADAAQAAgADAAAAAwAFAAQABgABAAAABwABAAYABAAIAAAACAAGAAAACQAEAAUACAAEAAkACgAHAAYACwAHAAoACAAMAAYADAAKAAYADQAIAAkADAAIAA0ACgAOAAsADAAOAAoADwAOAAwADQAPAAwAEAARABIAEAATABQAEgATABAAEwAVABQAFgAXABgAEQAWABgAEQAQABYAEAAZABYAFAAaABAAGgAZABAAGwAUABUAGgAUABsAHAAdAB4AFwAcAB4AFwAWABwAFgAfABwAAgABAB8AAgAfABkAGQAfABYAAwACABkAGgADABkAGgAFAAMAGgAbAAUAGwAgAAUAIQAdABwAIgAdACEAHwAjABwAIwAhABwAAQAHACMAHwABACMABQAgAAkAIAAkAAkAJQAiACEAJgAiACUAIwAnACEAJwAlACEABwALACcAIwAHACcACQAkAA0AJAAoAA0AKQAmACUAKgAmACkAJwArACUAKwApACUACwAOACwACwAsACcAJwAsACsADgAPAC0ALAAOAC0ADwAuAC0ADwANAC4ADQAoAC4AKQAvACoALwAwADEALwApADAAKQArADAALAAyACsAMgAwACsAMwAtADQAMwAyAC0AMgAsAC0ALgA0AC0AMAA1ADEAMgA1ADAANgA1ADIAMwA2ADIANwA4ADkAOQA6ADcAOwA8AD0AOAA7AD0ANwA7ADgANwARADsANwASABEANwA6AD4ANwA+ABIAEgA+ABMAPgAVABMAPwAVAD4AQABBAEIAPABAAEIAOwBAADwAOwAXAEAAOwAYABcAEQAYADsAFQA/ABsAPwBDABsAHgBBAEAAHgAdAEEAHQBEAEEAFwAeAEAAGwBDACAAQwBFACAAHQAiAEQARAAiAEYAIABFACQARQBHACQAIgAmAEYARgAmAEgAJABHACgARwBJACgAJgAqAEgASAAqAEoAKABJAC4ASQBLAC4ATAAqAC8ATABNACoATQBKACoALwAxAEwANABOADMANABPAE4ANAAuAE8ALgBLAE8ATABQAE0AUQBSAFAANQBRAFAANQBQAEwANQBMADEANQA2AFMAUQA1AFMANgBUAFMAMwBUADYAMwBVAFQAMwBOAFUATwBVAE4AUQBWAFIAUwBWAFEAVwBWAFMAVABXAFMAWABZAFoAWAA5ADgAWABaADkAWgBbADkAWwA6ADkAXAA6AFsAXQBeAF8AWQBdAF8AWABdAFkAWAA8AF0AWAA9ADwAOAA9AFgAOgBcAGAAPgA6AGAAYAA/AD4AYQA/AGAAYgBjAGQAXgBiAGQAXQBiAF4AXQBBAGIAXQBCAEEAPABCAF0APwBhAEMAYQBlAEMAZgBjAGIAZwBjAGYAQQBEAGYAYgBBAGYAaABpAEUAaABFAGUAZQBFAEMAaABqAGkAZgBrAGcAawBmAEQAawBEAGwAbABEAEYAaQBtAG4AaQBuAEUARQBuAEcAagBtAGkARgBIAGwAbABIAG8ARwBuAEkAbgBwAEkASABKAG8AbwBKAHEASQBwAEsAcAByAEsASgBNAHEAcQBNAHMASwByAE8AcgB0AE8AdQBNAFAAdQB2AE0AdgBzAE0AUABSAHUAVQB3AHgAVABVAHgAdABVAE8AdwBVAHQAdQB5AHYAUgB5AHUAUgBWAHkAVgB6AHkAVwB7AFYAVgB7AHoAeABXAFQAewBXAHgAWgB8AH0AWQB8AFoAWwBaAH4AWgB9AH4AfgBcAFsAfwBcAH4AgACBAIIAgABfAF4AgACCAF8AggCDAF8AfABZAF8AgwB8AF8AXAB/AIQAYABcAIQAhABhAGAAhQBhAIQAZACBAIAAZABjAIEAYwCGAIEAXgBkAIAAhwCIAGUAhwBlAIUAhQBlAGEAhwCJAIgAYwBnAIYAhgBnAIoAZQCIAGgAiABqAGgAiACJAGoAiQCLAGoAZwCMAIoAawCMAGcAjABrAGwAjQCMAGwAbQCOAI8AbgBtAI8AiwBtAGoAjgBtAIsAbABvAI0AjQBvAJAAkQCSAHAAkQBwAI8AjwBwAG4AkQCTAJIAbwBxAJAAkABxAJQAkgCVAJYAkgCWAHAAcACWAHIAkwCVAJIAcQBzAJQAlABzAJcAcgCWAHQAlgCYAHQAcwB2AJcAlwB2AJkAdwCaAHgAdwCbAJoAdwB0AJsAdACYAJsAnAB2AHkAnACdAHYAnQCZAHYAeQB6AJ4AnAB5AJ4AnwCeAHoAnwB6AKAAoAB6AHsAmgB7AHgAmgChAHsAoQCgAHsAmwChAJoAnACiAJ0AngCiAJwAowCiAJ4AnwCjAJ4ApAClAKYApgCnAKQAfQCoAKkAfACoAH0ApQCkAH4ApQB+AKkAqQB+AH0ApAB/AH4ApACnAH8ApwCqAH8AggCrAKwAgQCrAIIAgwCCAK0AggCsAK0AqAB8AIMArQCoAIMArgCEAH8ArgB/AK8ArwB/AKoAhACuAIUAgQCGAKsAqwCGALAArgCvALEAsgCxALMAhwCxALIAhwCuALEAhwCFAK4AhwCyAIkAhgCKALAAsACKALQAtQCyALMAtgC1ALMAiQC1AIsAsgC1AIkAtwCKAIwAtwC4AIoAuAC0AIoAjACNALcAjgC1ALYAjgC2AI8AjwC2ALkAiwC1AI4AtwC6ALgAugC3AI0AugCNALsAuwCNAJAAvACRAI8AvACPAL0AvQCPALkAkQC8AJMAkACUALsAuwCUAL4AlQC8AL0AlQC9AJYAlgC9AL8AkwC8AJUAlACXAL4AvgCXAMAAlgC/AJgAvwDBAJgAlwCZAMAAwACZAMIAwwDEAJsAwwCbAMEAwQCbAJgAxADFAMYAwwDFAMQAxQDHAMYAmQCdAMIAwgCdAMgAoADJAMoAnwCgAMoAoQDLAKAAoADLAMkAxAChAJsAxADMAKEAzADLAKEAxgDMAMQAzQDMAMYAxwDNAMYAnQDOAMgAogDOAJ0AowDPAKIAogDPAM4AygCjAJ8AzwCjAMoApgDQANEApQDQAKYA0QCnAKYA0gCnANEAqQDTANQAqADTAKkA0AClAKkA1ADQAKkApwDSAKoA0gDVAKoArACrANYA1wCsANYA1wDYAKwA2ACtAKwA0wCoAK0A2ADTAK0AqgDVAK8A1QDZAK8A1gDaANsA1gCrANoAqwCwANoA1wDWANsA3ACxAK8A3ACvAN0A3QCvANkAsQDcALMAsAC0ANoA2gC0AN4A3ADdAN8A3wCzANwA3wDgALMA4AC2ALMAtAC4AN4A3gC4AOEAtgDgALkA4ADiALkA4wC4ALoA4wDkALgA5ADhALgAugC7AOMAuQDiAL0A4gDlAL0A5gDkAOMA5wDkAOYAuwC+AOYA4wC7AOYAvQDlAL8A5QDoAL8A5gDpAOcA6QDmAL4A6QC+AOoA6gC+AMAAvwDoAMEA6ADrAMEAwADCAOoA6gDCAOwA7QDuAO8AwwDtAPAAwwDrAO0AwwDBAOsA7gDtAOsAwwDxAMUA8ADxAMMAxQDxAMcA8gDIAPMA8gDsAMgA7ADCAMgA8gDzAPQAyQD1APYAygDJAPYA7wDLAO0A7wD1AMsA9QDJAMsAzADtAMsA8ADtAMwAzQDwAMwA8QDwAM0AxwDxAM0AyADOAPMA8wD3APQA8wDOAPcAzgDPAPcA9gDPAMoA9wDPAPYA0QDQAPgA0QD4ANIA1ADTAPkA1AD4ANAA1AD5APgA+QD6APgA0gD6ANUA+AD6ANIA2ADXAPsA2AD7APwA0wDYAPwA0wD8AP0A0wD9APkA+gD5AP0A/gD6AP0A/gDVAPoA/gD/ANUA/wDZANUA2wDaAAAB2wAAAQEB1wDbAAEB1wABAQIB1wACAfsA/AD7AAIB2QD/AN0A/wADAd0AAAEEAQUBAAHaAAQB2gDeAAQBAQEAAQUBBgHfAN0ABgHdAAcBBwHdAAMB3wAGAeAA3gDhAAQBBAHhAAgBCQEGAQcBCgEJAQcB4AAJAeIABgEJAeAA4QDkAAgBCAHkAAsBDAEJAQoBDQEMAQoB4gAMAeUACQEMAeIA5ADnAAsBCwHnAA4BDwEMAQ0BEAEPAQ0B5QAPAegADAEPAeUA5wARAQ4B6QARAecAEQHpAOoAEgERAeoAEwEPARABFAETARAB6AATAesADwETAegAFQHsABYBFQESAewAEgHqAOwAFQEWARcB7gATARQB7gAUAe8A7wAUARgB6wATAe4A7ADyABYB9AAZARoB8gD0ABoB8gAaARcB8gAXARYBGQH2APUAGQH1ABoBGgH1ABsBGAH1AO8AGwH1ABgB9AD3ABkB9gAZAfcA/QD8ABwB/QAdAf4AHAEdAf0A/gAdAf8AAgEBAR4BAgEeAR8B/AACAR8B/AAfASAB/AAgARwBIAEhASIBIAEiARwBHAEiAR0B/wAiAQMBHQEiAf8ABQEEASMBBQEjASQBAQEFASQBAQEkASUBAQElAR4BHwEeASUBJgEiASEBJwEmASEBAwEmAQcBIgEmAQMBIwEoASkBIwEEASgBBAEIASgBJAEjASkBJgEnASoBKgEHASYBKgErAQcBKwEKAQcBCAELASgBKAELASwBCgErAQ0BKwEtAQ0BLgEOAS8BLgEsAQ4BLAELAQ4BLgEvATABMQEyATMBMQEtATIBMQEQAS0BEAENAS0BDgERAS8BEgE0ATUBEQESATUBEQE1ATABEQEwAS8BNAE2ATcBNQE0ATcBMwE3ATYBMwE2ATEBMQE2ATgBEAE4ARQBMQE4ARABEgEVATQBFwE0ARUBFwE5ATQBOQE2ATQBOAE2AToBOgE2ATkBFAE6ARgBOAE6ARQBFwEaATkBGwE5ARoBOgE5ARsBGAE6ARsBIAEfATsBIAE7ASEBJQEkATwBJQE7AR8BJQE8ATsBPAE9ATsBIQE9AScBOwE9ASEBKQEoAT4BKQE8ASQBKQE+ATwBPgE/ATwBPQE8AUABQAE8AT8BJwFBASoBJwE9AUEBPQFAAUEBKgFBASsBPgEsAUIBKAEsAT4BPwE+AUMBQwE+AUIBQAE/AUQBRAE/AUMBQQFAAUUBRQFAAUQBKwFFAS0BQQFFASsBLAEuAUIBMAFCAS4BMAFGAUIBRgFDAUIBRAFDAUcBRwFDAUYBMgFHATMBMgFFAUcBRQFEAUcBLQFFATIBMAE1AUYBNwFGATUBRwFGATcBMwFHATcB",eyes:[[-.0798,.1552,.1127,-.1413,.9669,.2125],[-.0833,.1349,-.144,-.5484,-.1516,-.8224]]},teapot:{s:.192,base:"oat",p:"8P4+AF79xf4BANEB0wJxAKL/t/wgAeb4q/g7AAv+SPoBAF0EMgAjAEEH9wX7ADUEcAdEAdf9OwODAcz4lP2lAmzz/QMGA/fzWAnXApH3UwyMAkz97Qv7AbgDNAhUAewIdgJDAeILCfzlAG0LvPZPANYHzPOnABwCRfQwAbf7+ffrAXz2kv3+BOju4ANABT/vhwnnBLTxAw6nBCH2pBCXBN77+xBcBCoC6Q5SAwQI2grXAtQMUAUDA9cPEf/2ArQQ+vg7AkEPxPN8AcELJPAqAZgGpO6JAXoApO9aAkz63/IqA/j0svcwBAfxz/61B4nqLgXIByvrEguJB6jt6g9nB9fxQROcB0v33BSrB4H9qBRWB+cDcRJABpcJyg6rBZAOlAn5BUESfwMxBkMUH/3CBYsU+/bsBOsSi/GxA8QPSO3AAhULn+rBAkUFAOppA+/+UushBLr4ee71BDfzEPMJBt7ulPghB9jraPlaCjXn8//HCpDmcAYGC57ndAzoCkTqhRHgCmzuKxU3C9HzdBdlC/v5TxhRC4AANxesCvIGdxTCCdkMQxBoCdwR2QqKCYwVqwSKCbkXJP4sCVgYsPd/CEIX2PF9B4MUzexaBoAQ1uibBU8LgubOBSoF8eU7Bp7+HuexBir48OlWB0jyOu4+CGDtjvNECb7pz/7xDuDjWAUvD7PkkgspD97mDxEdD3vqjhU5DzfvvRhxD/f0exp6D1T7DxtcD4wBABqQDvkHVxfPDe8NXRNnDQ4TVA5JDR4XiAguDSEaEwL9DGgblvuvDHYbYvXXC/sZju8BCwIXiuoKCt0SjOZ+CbsNAOSjCakH4OLbCS4BJeM0Cpz6DuWYClL0VegWC57u1Oz0CyTqUvIKDcLmVPgbDq3koPePEsHijPGGEYXkEex3EJvncOeAD83roOPlDufwHuFtDsv2898TDhf9DOC6DXgDgOGFDbcJUuSMDXYPL+gWDogUAO3XDp8YjfKpD7Ybj/ibEHkd7v5VEd0dVAV+EVQddAt6EXMb+hCfEUkYeRXbEdQTRBlSErgOrxsGE+0IFB2dE7gCzxzeE1L8bhv5EyL21hjCE07w8xS8E1frPBCeEyPnlQqjEybkVwSpE5/i9v1QExLim/u8F4vgLvX+FsrhOu/qFb3jn+nNFP7m7OTpE4PrOeEsE+Lwyt7IEuT2xt1yEmH9190pEuEDT9/gEUoKHOLkEUEQHeZcEnIV5Oo0E88Zg/AoFMQcsvb7FNseNP3CFXIfxAMdFikfIQodFrIdDRApFusa/xRuFpsWBhnkFnERERyIF6gLDR4RGG4FZB5yGN/+RR2rGGj4VxuVGFfyPhhLGKrs6xNIGAnoyA5MGGjknQhnGCniKAJIGODgRPXTG4bgUu/pGrfirunGGXblfOXwGB/pWuEoGOHtht69F5zzqtxUF7T5ONz/FgYAuNy2FmEGY96CFnQMfuHEFgwSTuU3FygXVuoQGP8a4+/UGBge3vWZGeMfJ/xzGlsgjQLfGi8gugjyGjAfoQ7wGsccjBMBGwsZ2xd4G1MUHhsXHNkOhh2ZHOwIkx4THbgCdx5YHVD8HR0xHRj2+hohHSnwixckHcfqbxP2HJ/mTw4XHSjjRQg3HRrh+QEVHQ3glfuaHMTflfS0IIng5/pvIZnfTAH0IRnglgccIm/huA3KITzjEhN6Ia/miBeXIUvryxqxIUPwwxwMIlv26R0fIq/8Mh7aIRcD3BxiIVsJrRreIC4PZxdlIGoUBxPbHwsZCg7bH9AcEQjUHy8fwwG2Hz4gV/tEH4cg/PR4HusfDO+QHSEem+n7HEAbmOT7G4kXmeB4G6oSyN06GxYNKdx8G/kGuNvdG5AAHNwvHCT6x910HDn0TeABHVzueOTAHYfpROmZHlPl6+68H6Pix/bdJYvgJP1zJm/gkAONJtvgugnTJqPirg+GJhblgRR8JkzpeRixJk7u1hrmJlH0IxzDJpX6LB6rJrAA2x1CJuwGgRqzJWoMghdLJSMSThPjJAUXUA6aJAwbZAiGJKMdEQJtJAYfoPv5I2cfO/U7I8MeF+89IvgcPulvIVoaG+SLIJIWg+AlIIsRod0mINcLIdx6IJAF+9vQIBn/hNw3Ia/4k95yIZrye+ElIjbtCubzIrjo7OrII7/kwPDNJG3iZvQXKrXiNu4SKYPkyOjyJ6fnNuRWJ7XriOBpJuTwIN4IJuP2Nt2ZJUH9/9xVJcYDZN74JCIKJeGtJNQP+eRAJQ8VP+oCJsQYHfDLJiQbc/aYJ3wc9vweKKgcagOXKBgcsQnLKGQabQ8KKUwXGhR6Kc0ShhfoKUkNhhzQKrcJ7SC2KlsFWB52K/D/yxncKub7yRhJK331dxYmK2nvkhIAK2zquA1NKyDmsgdnK7jjYQE3K1vi4fq5Kmzi6fWCLvXkzu+ELY7mZ+pFLJ/pV+WcK3vt/OG6Ktjy1d9XKtf4JN/tKTH/i9+EKZIFeuEeKZ0L0+QnKQoRfOncKTYVS++NKtcXhPUuKyoZ6/utK38ZTwLpKyIZVwhjLDwX6Q2yLBgUHxI1LawPmRWCLUkKvBr9Lu4H1iBOL7cISSNHL+kDBR4HMFwBdhjgLR8AphbsLgT7UhUeL8f0sxI0L/3uOA70LnbqzghnLx/nrAJ5LzblS/wuL6PkLfg3MkDo6vFuMVDpNuxTMAHsX+dSLxHw9+O5LnT1euLvLaP7J+KVLQ8CZuMuLU8IfuboLO0NQOtSLSgSLPHfLY8Uffd5LqEV6f3rLpkVOQRJL3kUDAp4L8QRsA79L14NhhJeMDkIKxUnMMgCdRPtMeP86RFtMqz2Kw9eMt/wsQqbMlPs1ASzMrHplP6rMjzoQh+jMxQEuCKYM4QFIB92M6wG0vSXNMLsKvsqNUHsfQFrNQntYwcvNXXv8wvuNNvzXw6SNL350Q+aM+H/9A6tMucFMwuCMhILSwYcMhsPUQDOMUUR9vllMcQRqfPvMAYRuO04MNMO7+ghMKcKMeakMPAEr+UqMZ/+5eazMWL4IepmMvLy7e6VM/PupvZJNjPxPv3LNhHxkwOvNubyaghrNkf3sArfNXb90grmNOsD3gaDNC4JNAH9M3MMrfqmM3INHvRMM8gMRO6PMuMJheryMokE2+mmMxL+C+xENOT3hPCENT/z5PTrNsD2Yft0N9D1sQF/N5/3kAVAN9j8kgVVNjkDDwFHNvgH6fpiNrUJk/Q/NTQInO4zNpsFUuz/NjQA7u/NNdb6wfd9NzH74/1YN3/77gBiN4sApgBfOt4Ff/xvO3QJuPjLOPQFZ/SrNxkD2e/xOjoFs+pVOwcDiO0gO1v+yfIzOJr+rOtsP2r91/CvPr4ASO0QQF0FBuhHPx4Ci/nnN78AAv3OOlMC3fprPPoDfulYQ2r9/O/vQ1j+6O5JRMYEjOjFQ4sD",u:"ug+Xuf5qfBr0xhORhQ/ingFRAw1+ZA1NeBXeMSGQ5S6NJy2QWyqxdSrncyQpURhfGB951B5zoxpShxocihfYriWm60KWHD+VQzqlXTzBaUPnbEETXjdCSTZZJT1p90NryTtipyRTjhI1hSAIjSXapCy0wzif90SVGkWZOEanTUy+VFfaWln2WVgVTlotQVk/LFlPElNe7kxkzU9Ws0ZIoDk8lDkijTb/kjTbozvAtz+t0EKe1Viv/VypFmO0KWfBMWrPQGbXS2XsS2cDSGIkP184OF4/KVtPFFda9lla2VdTw1NKtVkztF4mrl4YpFgCpVbpp0zQtEm6yFGw+3XOC3TMH23GJXDQL2/aO23mQ2v5QmwQPWsgNWouLG0vJmo7F2hGBWxC8GlF2mFJymI8u2EtumMltWIdtWYEr2H3tmXov2TUyGnT1GrK5W/I6HbX13DV0HDayW/kxG3nwG30vmwCvWsOwmscx20hyW0iz20r124w6HE1+XM0B3Q0EnYsHnIuH3chHXkaI3gYLHcMK3j/JXnxKnXkI3XdGnbZEXjZA3fV9nbT73nc53ni4Hnt2Hbp1Hbv0nbz0nb70nYG0HUM0XQV1HUW03QY13Qd4Hce6Xkg8nkkAXwdC3kkEXscEXsbEHwXE3wRFXwOEn4DFn36FnzzE3zsEHzpEHvlCXrf/Xvh7Hzv43vy7H3853395Hz86X3943wE5nwB5nwJ33oK3XkO4XsL53wN5HoV7XwR834L/X4NAn4MAX8F/38J/n4P/n8J/n8G/n8J/n8B/3/4A38AAH70D379CH/4AX/9+n/8833x8X0N9H4N9H4C/X4O+X4S+X0V6X398H4F7H0E53wF8X4J7X0D63375nwA733y933v+n3o+37183748H31+H7y+H/+9n778n7+/n8D+n8J+X8G/38H+34K+H8H+H4N7XwT73wU9Hof93gp73wV+XwZ8Xoh5noX2HcR0nYMzHMMEX4BIXga13j50nTq23fn5HPS8HXR8nLK93TM+XTNBHfTBXrdBXzjFnzsEX78Dn4GDX4HD34GAn8DAn0U+34S9Hwa9nwY+3Q0/XUxDnMzGHckJHUgJngRK3cHK3cBLXf3KXboHHHND3DFBG2//2Sy9mOx72S04GO3z2XFw2fVvGfh938APW4QAn8HtWMavGoPwWof1G4t4W4472879nA79XM0/2JREGJPGmpCKmw1NG4mQGwUQW0HSWf3RGjmNWjPImG2EVyqA1mm+FWi31Om2FKnwFC0sFTNtVbI9FqnGH0CLnYB+W1BpUc1sWMOq1sZslkv0GBD4FhV7V1U/GZMAFNgD1ReIllUPVVHTVsrV1oSVl0BUWDrR1nIKk+mFU2dAE2b9FCe30qewUerpT/Bq0XAmkInnEcinkogq0k7y09U4kxi8VVeHzZvjzn1LUCcEDlw/Ddy4jByxTJloDNCjy0ljSsenjrIq0K8yUKi5z6U+kOUEkOVMUShWELBZUvsYlANXkcvSUhLKkNkEBh88Rx7yB9umh9FiiQfjy/dqy2t2C2Q+TWNGDaQRz2qaT7ecTQZZSZCOSNsLBd1+Qh/uQRpihAtjxrN212x7nLMJDeUJnn/+X7xXzFFJwJ5x/VxgxX452vB927BFFCfHxeHG3fd13cPCX3tTRxh7W3B730S/n8GsGIJdiUeiy4RVfeiLFRU23Ug5nbZQlW8",n:"B4PqAYH/GYTyAIPr9oPrAIEBCoIND4IBE4P1D4XjAIrRD4nVHIjhKIjyJ4f6E4MPCIUeAIUg84QY5IT674Tr84fa/ZS9D5LDGJDKMJDdQJTsQpMAO5ALI40pEJE7BZRD9ZE874cj74IF4Ib04ofm6orW9ZDGAZW8DJW8IJbBOZrOU6TkWab0WaYEV6gcPaVAI6VSEaBSA5tN9J9R4plE1o8px48Hyo7x1I7f3JHO6ZPC95W98KaoBqmkGLGgMbWmUbu7XLXUYrLoZ7X+YbEUVq4rPqtHJ6dSF6RVAaZa7aVX4qJQyahJr6swo6sQqKT5saPfyZzI2Zq/6KCwBs6LG8uQMb6fSMOrXcPCZr/ZarztbL7/ab0ZYbwuT79LO7pXJbdhDL5s/7pq5K5d1bJawrBNrbE2oq8amrUGoK/tp7TQs7LAxrun272a8MSR7tOL2smUw8ahtcWtosDImb/clL7zlbwLm7wkp74+uMFUxsFe2sRp+8pzA8x0FMxyL9BsSclYW9NMbNo2c9gjd9MHdtbsdNjfZM7FVM+uSdGjIdaNGdWLAdOJ+tuH6d2I1OKMvdadqNSvmtHFj9LeitP5jM8OlMwrnM88qc5OxtJn1Nhw6t14/dt6EuN6JNp0RN9mXuFQaeZCdOgteugafe73eenidOfUY+W2VeWlOuCTG96JEeKG5uuG2umJtvGare2hmOe7j+rKh+XnhOb9huUWj94wm9tEqeJYwehr1OJz5ux7APV+CfN+HPR7RfxrVvpdZvhMcv04dwAsfwICfgLze//fcv3IY/mxUvSgNPaNHv2FB/2BAPGC3QmG+wyCDgOCHw+GLBOLVhSlWw+pcxHNeRThexrrfg8MdxEpcRU2YRRPVBZdPxNsJhh3Cgt+/gh/5Ah8zAp0v/5tqfxdmPZIif0tg/gUgfn/ggDvjgDJkPzDrQWgtQSZ1w6J5x2H/CmIIBmHLBqMQCSYVyOraSvHcC/bcTbtdvHUbtcxaCc+YTNBUSxYOTZkITFwEDhx+zN04TBy0ytvuiBlqRhZlh0/ixEugg0Ogg3+hRDkiQLTmw60qgqjuQ+Y1RSK5DKP0CyTszGopyqwlC7RiynliSv8iSsMkC0nnDA/qjdLwzpf2j9o7U1j9U5kFE5iJFBcNkxWUEpBV0o3IwN6bcESPwWSY0/yZ0blX0bSRz+rPkCmFj2TDzyR/jSM71Cf10+mtEOzrUK6nT/QlkLsk0H8nEkbo0kurEg+xVFO2lZV8VpZ9l5VD2BSGmFOK2NDQF44Rl0yzU5WLPZ3btXR9kGTMmfJY1D8VVjfT1vXN1OxJFuvF1am9kya8F+u112zy1m3slvWqVjipVn+o1YKp1MkuVs20GJA4WRI9GVM/mNQEWdIImk/Km0yPGojSWYUSWgARmfqQWfcLWO/HGa5DF+s4nLRN3EU120z6HHL9XLJEXXTGnXWLXToLnb8MHQSMHEgLmwwHG07CG8++GxD42s+2Gs3z2wsumYcr2IAuWjxwGfbzWnP9Hzq+nzkEXvmH3v2J3gKKXYZGnYmBHYu/3M15XIx1G8qy20lynMD1Xj93Hjr5Xvy/H/3A3/9FX0JE3wVPVVI4S9y7HI0xhRvjfPM1HXq/X///n4MFn31fBz/9j9ukDgXP2gkKhl1ktUt3vCHKmbB+8CSeBXcHft7pLEn6nHKBTWNwlm/x17AWTG0SS9dsFsl",c:"AgICBwIHAgcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHAgICBwcHBwcHBwICBwcHBwcHBwcCAgcCAgICAgICAgICAgICBwcHBwcHBwcCBwcHAgICAgICAgICBwcHAgcHBwcHBwcHBwIHBwcHBwcHBwcHBwcHBwcHBwcCAgICAgICAgIHBwcHBwcHBwcHBwcHBwcHBwcHBwcHAgICAgICAgICAgIHBwcCAgcHAgICAgcHBwcHBwcHAgICAgICAgICAgICAgIHBwICAgICAgICAgICAgICAgICBwICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAg==",v:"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",f:"AAABAAIAAAADAAQAAgADAAAAAwAFAAQABgAHAAgAAQAGAAgAAQAAAAYAAAAJAAYABAAKAAAACgAJAAAACwAEAAUACwAMAAQADAAKAAQACwANAAwADgAHAAYADwAHAA4ACQAQAAYAEAAOAAYACgARAAkAEQAQAAkADAASAAoAEgARAAoAEwAMAA0AEgAMABMAFAAPAA4AFQAPABQAEAAWAA4AFgAUAA4AEQAXABAAFwAWABAAEgAYABEAGAAXABEAGQASABMAGAASABkAGgAVABQAGwAVABoAFgAcABQAHAAaABQAFwAdABYAHQAcABYAGAAeABcAHgAdABcAHwAYABkAHgAYAB8AGgAgABsAIAAhACIAIAAaACEAGgAcACEAHQAjABwAIwAhABwAJAAeACUAJAAjAB4AIwAdAB4AHwAlAB4AIQAmACIAIwAmACEAJwAmACMAJAAnACMAKAApACoAKAArACwAKgArACgALAAtAC4AKwAtACwALQAvAC4AMAAxADIAKQAwADIAKQAoADAAKAAzADAAAgABADMAAgAzACwALAAzACgAAwACACwALgADACwABQA0ADUAAwA0AAUAAwAvADQAAwAuAC8ANAA2ADUANwAxADAAOAAxADcACAAHADcACAA3ADMAMwA3ADAAAQAIADMABQA1AAsADQA5ADoACwA5AA0ACwA2ADkACwA1ADYAOQA7ADoAPAA4ADcAPQA4ADwABwAPADwANwAHADwAOgA+ABMADQA6ABMAPwA6ADsAPgA6AD8AQAA9ADwAQQA9AEAADwAVAEAAPAAPAEAAPgBCABkAEwA+ABkAQwA+AD8AQgA+AEMARABBAEAARQBBAEQAFQAbAEQAQAAVAEQAQgBGAB8AGQBCAB8ARwBCAEMARgBCAEcASABFAEQASQBFAEgAGwAgAEoAGwBKAEQARABKAEgAIAAiAEoAJQBLACQAJQBMAEsAHwBMACUAHwBNAEwAHwBGAE0ARwBNAEYASABOAEkASgBOAEgATwBOAEoAUABRAE8AJgBQAE8AJgBPAEoAJgBKACIAJgAnAFIAUAAmAFIAJwBTAFIAJABTACcAJABUAFMAJABLAFQATABUAEsAUABVAFEAUgBVAFAAVgBVAFIAUwBWAFIAVwBYAFkAVwAqACkAVwBZACoAWQBaACoAKwAqAFsAKgBaAFsALQArAFwAKwBbAFwALwBdAF4ALwAtAF0ALQBcAF0AXQBfAF4AYABhAGIAWABgAGIAVwBgAFgAVwAxAGAAVwAyADEAKQAyAFcALwBeADQANgBjAGQANABjADYANABfAGMANABeAF8AYwBlAGQAZgBhAGAAZwBhAGYAMQA4AGYAYAAxAGYANgBkADkAZAA7ADkAZABlADsAZQBoADsAaQBnAGYAagBnAGkAOAA9AGkAZgA4AGkAOwBoAD8AaABrAD8AbABqAGkAbQBqAGwAPQBBAGwAaQA9AGwAPwBrAEMAawBuAEMAbwBtAGwAcABtAG8AQQBFAG8AbABBAG8AQwBuAEcAbgBxAEcAcgBwAG8AcwBwAHIARQBJAHIAbwBFAHIATQB0AEwATQB1AHQATQBHAHUARwBxAHUAcgB2AHMAdwB4AHYATgB3AHYATgB2AHIATgByAEkATgBPAHkAdwBOAHkATwBRAHkAVAB6AFMAVAB7AHoATAB7AFQATAB8AHsATAB0AHwAdQB8AHQAdwB9AHgAeQB9AHcAfgB9AHkAUQB+AHkAUQBVAH4AVQB/AH4AVgCAAFUAVQCAAH8AegBWAFMAegCBAFYAgQCAAFYAewCBAHoAggCDAIQAggCFAIYAhACFAIIAhgCHAIgAhQCHAIYAhwCJAIgAWQCKAIsAWACKAFkAgwCCAFoAgwBaAIsAiwBaAFkAWwBaAIIAhgBbAIIAXABbAIYAiABcAIYAiACJAIwAiACMAFwAXACMAF0AjABfAF0AjQBfAIwAYgCOAI8AYQCOAGIAigBYAGIAjwCKAGIAXwCNAJAAYwBfAJAAkABlAGMAkQBlAJAAYQBnAI4AjgBnAJIAZQCRAGgAkQCTAGgAZwBqAJIAkgBqAJQAaACTAGsAkwCVAGsAagBtAJQAlABtAJYAawCVAG4AlQCXAG4AbQBwAJYAlgBwAJgAbgCXAHEAlwCZAHEAcABzAJgAmABzAJoAcQCZAHUAmQCbAHUAcwCcAJoAdgCcAHMAnAB2AHgAnQCcAHgAfACeAJ8AewB8AJ8AmwB8AHUAngB8AJsAeACgAJ0AfQCgAHgAfgChAH0AfQChAKAAogCjAKEAogChAH8AfwChAH4ApACiAH8ApAB/AKUApQB/AIAAgQCmAIAAgACmAKUAnwCBAHsApgCBAJ8AogCnAKMApACnAKIAhACoAKkAgwCoAIQAhQCEAKoAhACpAKoAhwCFAKsAhQCqAKsAqwCJAIcArACJAKsArQCuAK8ArQCLAIoArQCvAIsArwCwAIsAqACDAIsAsACoAIsAiQCsALEAjACJALEAsQCNAIwAsgCNALEAjwCuAK0AjwCOAK4AjgCzAK4AigCPAK0AjQCyALQAkACNALQAtACRAJAAtQCRALQAjgCSALMAswCSALYAkQC1AJMAtQC3AJMAkgCUALYAtgCUALgAkwC3AJUAtwC5AJUAlACWALgAuACWALoAlQC5AJcAuQC7AJcAlgCYALoAugCYALwAlwC7AJkAuwC9AJkAmACaALwAvACaAL4AmQC9AJsAvQC/AJsAmgDAAL4AnADAAJoAwACcAJ0AwQDAAJ0AngDCAMMAnwCeAMMAvwCeAJsAwgCeAL8AnQDEAMEAoADEAJ0AxQDGAMQAxQDEAKEAoQDEAKAAoQCjAMUApQDHAKQAyADHAKUAyAClAMkAyQClAKYAwwCmAJ8AyQCmAMMAxQDKAMYAowDKAMUAowCnAMoApwDLAMoAxwCnAKQAxwDMAKcAzADLAKcAyADMAMcAqQDNAM4AqADNAKkAqgCpAM8AqQDOAM8AqwCqANAAqgDPANAA0ACsAKsA0QCsANAArwCuANIA0wCvANIA0wDUAK8A1ACwAK8AzQCoALAA1ADNALAArADRANUAsQCsANUA1QCyALEA1gCyANUA0gDXANgA0gCuANcArgCzANcA0wDSANgAsgDWANkAtACyANkA2QC1ALQA2gC1ANkAswC2ANcA1wC2ANsAtQDaALcA2gDcALcAtgC4ANsA2wC4AN0AtwDcALkA3ADeALkAuAC6AN0A3QC6AN8AuQDeALsA3gDgALsAugC8AN8A3wC8AOEAuwDgAL0A4ADiAL0AvAC+AOEA4QC+AOMAvQDiAL8A4gDkAL8AvgDlAOMAwADlAL4A5QDAAMEA5gDlAMEAwgDnAOgAwwDCAOgA5ADCAL8A5wDCAOQAwQDpAOYAxADpAMEAxgDqAOsAxgDrAMQAxADrAOkA6wDqAOwA7QDuAO8A7QDIAMkA7QDJAO4A7gDJAPAA6ADJAMMA8ADJAOgAxgDKAOoA6gDxAOwA6gDKAPEAygDLAPEA7wDMAO0A7wDxAMwA8QDLAMwAyADtAMwAzgDNAPIAzgDzAM8A8gDzAM4AzwD0ANAA8wD0AM8A0AD0ANEA1AD1APYA0wD1ANQA8gDNANQA8gDUAPcA9wDUAPYA8wDyAPcA+ADzAPcA9ADzAPgA+QD0APgA0QD0APkA0QD5ANUA1QD5APoA+gDWANUA+wDWAPoA2AD8AP0A1wD8ANgA9QDTANgA/QD1ANgA/gDZANYA/gDWAP8A/wDWAPsA2QD+ANoA1wDbAPwA/ADbAAAB/gD/AAEBAQHaAP4AAQECAdoAAgHcANoA2wDdAAABAAHdAAMB3AACAd4AAgEEAd4A3QDfAAMBAwHfAAUB3gAEAeAABAEGAeAA3wDhAAUBBQHhAAcBCAEJAQoBCAEGAQkBCAHiAAYB4gDgAAYB4QDjAAcBBwHjAAsBDAEIAQoBDQEMAQoB4gAMAeQACAEMAeIA4wAOAQsB5QAOAeMADgHlAOYADwEOAeYAEAERARIBDQERARABDAENARABDAEQAegADAHoAOcA5AAMAecA5gATAQ8B6QATAeYA6wAUAekA6QAUARMB7AAVARYB7AAWAesA6wAWARQBFQHvAO4AFQHuABYBFgHuABcBEgHwABABEgEXAfAAFwHuAPAA6AAQAfAA7ADxABUB7wAVAfEA9gD1ABgBGQH2ABgBGQEaAfYAGgH3APYA+AD3ABsB9wAaARsB+QD4ABwB+AAbARwBHQEcAR4BHQH6ABwB+gD5ABwB+gAdAfsA/QD8AB8B/QAfASAB9QD9ACAB9QAgASEB9QAhARgBGQEYASEBHQEeASIBIgH7AB0BIgEjAfsAIwH/APsAHwEAASQB/AAAAR8BJQEgAR8BJAElAR8BJgEBAf8AJgH/ACcBJwH/ACMBAQEmAQIBJAEDASgBAAEDASQBKQElASQBKAEpASQBKgEmAScBKwEqAScBAgEqAQQBJgEqAQIBKAEFASwBAwEFASgBLQEpASgBLAEtASgBLgEqASsBLwEuASsBBAEuAQYBKgEuAQQBLAEHATABBQEHASwBMQEtASwBMAExASwBCQEuAS8BCQEvAQoBCgEvATIBBgEuAQkBMAELATMBBwELATABNAExATABMwE0ATABNQE2ATcBNQEyATYBNQENATIBDQEKATIBCwEOATMBDwE4ATkBDgEPATkBDgE5ATQBDgE0ATMBOAE6ATsBOQE4ATsBOgE8AT0BOwE6AT0BPAE+AT8BPQE8AT8BNwE/AT4BNQE3AT4BNQE+ARIBNQESAREBDQE1AREBDwETATgBFAE4ARMBOgE4ARQBFgE6ARQBPAE6ARYBFwE8ARYBPgE8ARcBEgE+ARcBGgEZAUABGgFBARsBQAFBARoBGwFCARwBQQFCARsBHAFCAR4BIQEgAUMBIQFAARkBIQFDAUABQwFEAUABQQFAAUUBRQFAAUQBQgFBAUYBRgFBAUUBHgFHASIBHgFCAUcBQgFGAUcBIgFHASMBQwElAUgBIAElAUMBSQFKAUQBSQFEAUgBSAFEAUMBRQFEAUoBSwFFAUoBRgFFAUsBTAFGAUsBTAFNAU4BTAFOAUYBRgFOAUcBIwFOAScBRwFOASMBSAEpAU8BJQEpAUgBUAFJAUgBTwFQAUgBUQFOAU0BUgFRAU0BJwFRASsBTgFRAScBTwEtAVMBKQEtAU8BVAFQAU8BUwFUAU8BVQFRAVIBVgFVAVIBKwFVAS8BUQFVASsBUwExAVcBLQExAVMBWAFUAVMBVwFYAVMBWQFVAVYBWgFZAVYBLwFZATIBVQFZAS8BVwE0AVsBMQE0AVcBXAFYAVcBXAFXAV0BXQFXAVsBXQFeAV8BXAFdAV8BXgFgAWEBXwFeAWEBWgFhAWABWQFaAWABWQFgATcBWQE3ATYBMgFZATYBNAE5AVsBOwFbATkBXQFbATsBPQFdATsBXgFdAT0BPwFeAT0BYAFeAT8BNwFgAT8BSgFJAWIBSgFjAUsBYgFjAUoBSwFkAUwBYwFkAUsBTAFkAU0BYgFQAWUBSQFQAWIBYwFiAWYBZgFiAWUBZAFjAWcBZwFjAWYBTQFnAVIBZAFnAU0BZQFUAWgBUAFUAWUBZgFlAWkBaQFlAWgBZwFmAWoBagFmAWkBUgFqAVYBZwFqAVIBaAFYAWsBVAFYAWgBaQFoAWwBbAFoAWsBagFpAW0BbQFpAWwBVgFtAVoBagFtAVYBWAFcAWsBXwFrAVwBbAFrAV8BYQFsAV8BbQFsAWEBWgFtAWEB",eyes:[]},doll:{s:.112,base:"red",dye:[[108,58,42],[42,72,150],[214,186,72],[28,52,66],[196,50,46],[196,148,104],[186,138,96],[36,62,132],[160,38,36]],p:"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",u:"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",n:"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",c:"BwcHBwcHBwcHBwICAgICBwcHAwMDAwMDAwMHBwcCAgICAgICAgICAgMCAgICAgICAgICAwICAgICAgICAgIAAgICAgICAgICAgICAAICAgICAgICAgICAgICAgICAgIAAgICAgICAgICAgICAgACAgICAgICAgICAgICAgACAgICAgICAgICAgICAAICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAAgICAgICAgICAgICAgIAAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIEBAQIAgICAgICAgICAgIIBAQEAgICAgIEBAQEBAQEBAQICAICAgICAgICCAgEBAQEBAQEBAQEBAQEBAQEBAgEBAQEBAQEBAQECAQEBAQEBAQEBAQEBAQEBAQECAQEBAQEBAQEBAQIBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAgEBAQEBAQECAQEBAQECAQEBAQEBAQEBAQEBAQEBAQEBAgEBAQECAQEBAQEBAQEBAQIBAQEBAQIBAQEBAQECAQEBAQIBAQEBAgEBAQECAQEBAQECAgICAgECAgICAgIBAQEBAQGBggEBgYGBgYGBgYECAYGBAYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYFBgYFBQUFBQUFBQUGBgYGBgYGBgYGBgUFBgUFBgUFBQUFBQUGBgYFBgYGBgUFBQYFBgUFBQEDAwMDBQUFBQYFBgUFBQYGBgUFBQYHBwEBAQcHBwcHBwcGBgUFBQYGAQEBAQEBAQEHBwcHBwcHBwcHBwEBBwEBAQEBAQEBAQEBBwEBAQcHBwcHBwcHBwEBAQEBAQEBBwcHBwcHBwcHBwcHAQEBAQEBAQEBBwcHBwcHBwcHBwcHAQEBAQEBAQEBBwEHBwcHBwcHBwEHAQEBAQEBAQcHBwcHBwcHAQEBBw==",v:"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",f:"cwSBBIIEggSBBHQEcwSABIEEgQSABHQEdwSCBIMEcwSCBHUEdgSCBHQEcQSABHMEdASABHIEcAR/BIAEdQSCBHcEdwSCBHYEcASABHEEcgSABHAEXARzBHUEdgR0BF0EWARxBHMEdARyBFkEXAR1BHcEdwR2BF0EWARwBHEEcgRwBFkEYAR3BHgEeAR3BGEEWgRzBFwEXQR0BFsEWARzBFoEWwR0BFkEVARvBHAEcARvBFUEYAR4BHkEeQR4BGEEXAR3BF4EXwR3BF0EZAR5BHoEegR5BGUEZAR6BHsEewR6BGUEWQRwBFcEVgRwBFgEXgR3BGAEYQR3BF8EfAR7BGkEaAR7BHwEaAR8BH0EfQR8BGkEVwRwBFUEVARwBFYEVARuBG8EbwRuBFUEYAR5BGIEYwR5BGEEYgR5BGQEZQR5BGMEZAR7BGYEZwR7BGUEaQR7BGcEZgR7BGgEawR9BGkEaAR9BGoEbAR9BH4EUwRuBFQEVQRuBFMEagR9BGwEbAR9BGsEUgRuBFMEQARcBF4EXwRdBEEEPARaBFwEXQRbBD0EPARYBFoEWwRZBD0EWQRXBDkEOARWBFgEQAReBGAEYQRfBEEEYwRhBEUERARgBGIEZQRjBEUERARiBGQESARkBGYEZwRlBEkEaQRnBEkESARmBGgEVwRVBDkEOARUBFYEawRpBE0ETARoBGoENARTBFQEVQRTBDUETARqBGwEbARrBE0ENARSBFMEUwRSBDUEPgRcBEAEQQRdBD8EPARcBD4EPwRdBD0EOwRZBDkEOARYBDoERQRhBEMEQgRgBEQEOgRYBDwEPQRZBDsEQARgBEIEQwRhBEEERwRlBEUERARkBEYERgRkBEgESQRlBEcESwRpBEkESARoBEoETQRpBEsESgRoBEwENgRUBDgEOQRVBDcENARUBDYENwRVBDUETARsBE4ETwRsBE0EMwRSBDQENQRSBDMEUARsBG0ETgRsBFAEUARsBE8EJQREBEYERwRFBCYEIQRCBEQERQRDBCIEJQRGBEgESQRHBCYEIQRABEIEQwRBBCIEKQRIBEoESwRJBCoEHQQ+BEAEQQQ/BB4EGQQ4BDoEOwQ5BBoEHQQ8BD4EPwQ9BB4EPQQ7BBoEGQQ6BDwEKQRKBEwETQRLBCoEFQQ2BDgEOQQ3BBYEFQQ0BDYENwQ1BBYELQRMBE4ETwRNBC4EEgQzBDQENQQzBBIELQROBFAEUARPBC4EJgRFBCQEIwREBCUEJARFBCIEIQREBCMEJQRIBCcEKARJBCYEHwRABCEEIgRBBCAEJwRIBCkEKgRJBCgEHQRABB8EIARBBB4EGgQ5BBgEFwQ4BBkEGAQ5BBYEFQQ4BBcEGwQ8BB0EHgQ9BBwEGQQ8BBsEHAQ9BBoELARNBCoEKQRMBCsEKwRMBC0ELgRNBCwEEwQ0BBUEFgQ1BBQEEgQ0BBMEFAQ1BBIELQRQBC8EMARQBC4EMQRQBFEELwRQBDEEMQRQBDAEAAQjBCUEJgQkBAEEJAQiBAEEAAQhBCMEBAQlBCcEKAQmBAUE/AMfBCEEIgQgBP0DBAQnBCkEKgQoBAUELAQqBAkECAQpBCsE/AMdBB8EIAQeBP0D9AMXBBkEGgQYBPUD9AMVBBcEGAQWBPUD+AMbBB0EHgQcBPkD+AMZBBsEHAQaBPkDLgQsBAkECAQrBC0EFgQUBPED8AMTBBUEMAQuBA0EDAQtBC8E8AMSBBMEFAQSBPEDDAQvBDEEMQQwBA0E/gMhBAAEAQQiBP8DAAQlBAIEAwQmBAEEAgQlBAQEBQQmBAME/AMhBP4D/wMiBP0DBAQpBAYEBwQqBAUEBgQpBAgECQQqBAcE9AMZBPYD9wMaBPUD+gMdBPwD/QMeBPsD8gMVBPQD9QMWBPMD9gMZBPgD+QMaBPcD+wMeBPkD+AMdBPoDCAQtBAoECwQuBAkE8AMVBPID8wMWBPEDDQQuBAsECgQtBAwE7QMRBBIE7gMSBPAD8QMSBO8DEAQxBDIE7QMSBO4D7wMSBO0DDAQxBA4EDwQxBA0EDgQxBBAEEAQxBA8E2gP+AwAEAQT/A9sD3gMABAIEAwQBBN8D2gP8A/4D/wP9A9sD3gMCBAQEBQQDBN8D4gMEBAYEBwQFBOMD5gMIBAoECwQJBOcD4gMGBAgECQQHBOMDzgPyA/QD9QPzA88D9wP1A9MD0gP0A/YD1gP6A/wD/QP7A9cD+QP3A9MD0gP2A/gD1gP4A/oD+wP5A9cDzgPwA/ID8wPxA88DDQQLBOcD5gMKBAwEygPuA/AD8QPvA8sD6gMMBA4EDwQNBOsDygPtA+4D7wPtA8sD6gMOBBAEEAQPBOsD3QMBBNsD2gMABNwD3wMBBN0D3AMABN4D4QMFBN8D3gMEBOAD2wP9A9kD2AP8A9oD0AP0A9ID0wP1A9ED0QP1A88DzgP0A9AD4AMEBOID4wMFBOED2QP9A9cD1gP8A9gD5AMIBOYD5wMJBOUD4gMIBOQD5QMJBOMD0gP4A9QD1QP5A9MD1AP4A9YD1wP5A9UDzAPwA84DzwPxA80D5gMMBOgD6QMNBOcDygPwA8wDzQPxA8sD6AMMBOoD6wMNBOkDyQPtA8oDywPtA8kD6gMQBOwD7AMQBOsDyAPtA8kDtgPaA9wD3QPbA7cD0wPRA6sDqgPQA9ID0QPPA6sDqgPOA9ADtgPcA94D3wPdA7cDugPeA+AD4QPfA7sD2wPZA7MDsgPYA9oDugPgA+ID4wPhA7sDsgPWA9gD2QPXA7MDvgPkA+YD5wPlA78DvgPiA+QD5QPjA78DpgPMA84DzwPNA6cDrgPSA9QD1QPTA68DwgPmA+gD6QPnA8MDrgPUA9YD1wPVA68DpgPKA8wDzQPLA6cD6wPpA8MDwgPoA+oDogPJA8oDywPJA6MDxgPqA+wD7APrA8YDogPIA8kDyQPIA6MDtAPaA7YDtwPbA7UDtgPeA7gDuQPfA7cDuAPeA7oDuwPfA7kDsgPaA7QDtQPbA7MDrQPTA6sDqgPSA6wDqAPOA6oDqwPPA6kDvgPmA8ADwQPnA78DugPiA7wDvQPjA7sDvAPiA74DvwPjA70DpgPOA6gDqQPPA6cDrAPSA64DrwPTA60DwwPnA8EDwAPmA8IDsAPWA7IDswPXA7EDrgPWA7ADsQPXA68DpAPKA6YDpwPLA6UDogPKA6QDpQPLA6MDwgPqA8QDxQPrA8MDoQPIA6IDowPIA6EDxAPqA8YDxgPrA8UDhAOqA6wDrQOrA4UDfAOkA6YDpwOlA30DjAO0A7YDtwO1A40DgAOoA6oDqwOpA4EDuQO3A5EDkAO2A7gDuwO5A5EDkAO4A7oDvQO7A5UDlAO6A7wDmAO+A8ADwQO/A5kDjAOyA7QDtQOzA40DlAO8A74DvwO9A5UDqQOnA4EDgAOmA6gDhAOsA64DrwOtA4UDeQOhA6IDowOhA3kDfAOiA6QDpQOjA30DwwPBA5kDmAPAA8IDiAOwA7IDswOxA4kDiAOuA7ADsQOvA4kDnAPCA8QDxQPDA50DnAPEA8YDxgPFA50DeQOiA3oDewOjA3kDggOqA4QDhQOrA4MDgAOqA4IDgwOrA4EDegOiA3wDfQOjA3sDkAO6A5IDkwO7A5EDlQO7A5MDkgO6A5QDjgO2A5ADkQO3A48DjAO2A44DjwO3A40DlAO+A5YDlwO/A5UDigOyA4wDjQOzA4sDlgO+A5gDmQO/A5cDiAOyA4oDiwOzA4kDfAOmA34DfwOnA30DfgOmA4ADgQOnA38DhAOuA4YDhwOvA4UDhgOuA4gDiQOvA4cDmAPCA5oDmwPDA5kDmgPCA5wDnQPDA5sDoAPGA8cDnAPGA54DnwPGA50DngPGA6ADoAPGA58DUgN5A3oDewN5A1MDUgN6A3wDfQN7A1MDWgOCA4QDhQODA1sDWgOAA4IDgwOBA1sDagOQA5IDkwORA2sDagOSA5QDlQOTA2sDZgOOA5ADkQOPA2cDZgOMA44DjwONA2cDbgOUA5YDlwOVA28DbgOWA5gDmQOXA28DYgOKA4wDjQOLA2MDVgN8A34DfwN9A1cDYgOIA4oDiwOJA2MDXgOEA4YDhwOFA18DVgN+A4ADgQN/A1cDXgOGA4gDiQOHA18DcgOYA5oDmwOZA3MDcgOaA5wDnQObA3MDdgOcA54DnwOdA3cDUQN5A1IDUwN5A1EDdgOeA6ADoAOfA3cDUgN8A1QDVQN9A1MDWgOEA1wDXQOFA1sDWAOAA1oDWwOBA1kDVAN8A1YDVwN9A1UDagOUA2wDbQOVA2sDbgOYA3ADcQOZA28DbwOVA20DbAOUA24DaAOQA2oDawORA2kDaQORA2cDZgOQA2gDZwONA2UDZAOMA2YDYgOMA2QDZQONA2MDXAOEA14DXwOFA10DVgOAA1gDWQOBA1cDcAOYA3IDcwOZA3EDYwOJA2EDYAOIA2IDXgOIA2ADYQOJA18DcgOcA3QDdQOdA3MDdwOdA3UDdAOcA3YDdgOgA3gDeAOgA3cDKQNRA1IDUwNRAykDLANSA1QDVQNTAy0DNANaA1wDXQNbAzUDMANYA1oDWwNZAzEDLANUA1YDVwNVAy0DRANqA2wDbQNrA0UDRANsA24DbwNtA0UDQANoA2oDawNpA0EDSANuA3ADcQNvA0kDQANmA2gDaQNnA0EDZwNlAz0DPANkA2YDNANcA14DXwNdAzUDMANWA1gDWQNXAzEDZQNjAz0DPANiA2QDOANgA2IDYwNhAzkDSANwA3IDcwNxA0kDYQNfAzkDOANeA2ADTANyA3QDdQNzA00DTAN0A3YDdwN1A00DUAN2A3gDeAN3A1ADKQNSAyoDKwNTAykDKgNSAywDLQNTAysDNQNbAzMDMgNaAzQDMANaAzIDMwNbAzEDQgNqA0QDRQNrA0MDQANqA0IDQwNrA0EDRANuA0YDRwNvA0UDQQNnAz8DPgNmA0ADPANmAz4DPwNnAz0DRgNuA0gDSQNvA0cDOgNiAzwDPQNjAzsDLANWAy4DLwNXAy0DNANeAzYDNwNfAzUDOwNjAzkDOANiAzoDLgNWAzADMQNXAy8DNgNeAzgDOQNfAzcDSANyA0oDSwNzA0kDSgNyA0wDTQNzA0sDTAN2A04DTwN3A00DUAN3A08DTgN2A1ADAgMpAyoDKwMpAwMDAgMqAywDLQMrAwMDCgMyAzQDNQMzAwsDCgMwAzIDMwMxAwsDGgNCA0QDRQNDAxsDGgNAA0IDQwNBAxsDHgNEA0YDRwNFAx8DFgM+A0ADQQM/AxcDFgM8Az4DPwM9AxcDHgNGA0gDSQNHAx8DEgM6AzwDPQM7AxMDBgMsAy4DLwMtAwcDDgM0AzYDNwM1Aw8DBgMuAzADMQMvAwcDEgM4AzoDOwM5AxMDDgM2AzgDOQM3Aw8DIgNIA0oDSwNJAyMDIgNKA0wDTQNLAyMDJgNMA04DTwNNAycDJgNOA1ADUANPAycDAQMpAwIDAwMpAwEDAgMsAwQDBQMtAwMDCgM0AwwDDQM1AwsDCAMwAwoDCwMxAwkDBAMsAwYDBwMtAwUDGgNEAxwDHQNFAxsDHANEAx4DHwNFAx0DGANAAxoDGwNBAxkDFgNAAxgDGQNBAxcDFAM8AxYDFwM9AxUDBgMwAwgDCQMxAwcDDAM0Aw4DDwM1Aw0DHgNIAyADIQNJAx8DEgM8AxQDFQM9AxMDEAM4AxIDEwM5AxEDDgM4AxADEQM5Aw8DIANIAyIDIwNJAyEDIgNMAyQDJQNNAyMDJANMAyYDJwNNAyUDJgNQAygDKANQAycD2gIBAwIDAwMBA9oC3QICAwQDBQMDA94C5QIKAwwDDQMLA+YC4QIIAwoDCwMJA+IC3QIEAwYDBwMFA94C9QIaAxwDHQMbA/YC9QIcAx4DHwMdA/YC8QIYAxoDGwMZA/IC8QIWAxgDGQMXA/IC4QIGAwgDCQMHA+IC7QIUAxYDFwMVA+4CDwMNA+YC5QIMAw4D7QISAxQDFQMTA+4C+QIeAyADIQMfA/oC6QIQAxIDEwMRA+oCAAMmAygDKAMnAwAD6QIOAxADEQMPA+oC+QIgAyIDIwMhA/oC/QIiAyQDJQMjA/4C/QIkAyYDJwMlA/4C/wImAwADAAMnA/8C2gICA9sC3AIDA9oC2wICA90C3gIDA9wC4wIKA+UC5gILA+QC4QIKA+MC5AILA+IC8wIaA/UC9gIbA/QC8QIaA/MC9AIbA/IC7wIWA/EC8gIXA/AC9QIeA/cC+AIfA/YC7QIWA+8C8AIXA+4C6wISA+0C7gITA+wC3QIGA98C4AIHA94C9wIeA/kC+gIfA/gC5QIOA+cC6AIPA+YC3wIGA+EC4gIHA+AC7AITA+oC6QISA+sC5wIOA+kC6gIPA+gC+QIiA/sC/AIjA/oC/QImA/8C/wInA/4C+wIiA/0C/gIjA/wC2QL/AgADtQLaAtsC3ALaArYCtQLbAt0C3gLcArYCvQLjAuUC5gLkAr4CvQLhAuMC5ALiAr4C9gL0As4CzQLzAvUCzQLxAvMC9ALyAs4CyQLvAvEC8gLwAsoCyQLtAu8C8ALuAsoC0QL1AvcC+AL2AtICxQLrAu0C7gLsAsYCuQLdAt8C4ALeAroC0QL3AvkC+gL4AtICwQLlAucC6ALmAsICuQLfAuEC4gLgAroCxQLpAusC7ALqAsYCwQLnAukC6gLoAsIC2QL9Av8C/wL+AtkC1QL5AvsC/AL6AtYC1QL7Av0C/gL8AtYCtALaArUCtgLaArQCtQLdArcCuALeArYCvQLlAr8CwALmAr4CuwLhAr0CvgLiArwCtwLdArkCugLeArgCzQL1As8C0AL2As4CzgLyAswCywLxAs0CzwL1AtEC0gL2AtACyQLxAssCzALyAsoCuQLhArsCvALiAroCxwLtAskCygLuAsgCvwLlAsECwgLmAsACxQLtAscCyALuAsYC0QL5AtMC1AL6AtICwwLpAsUCxgLqAsQCwQLpAsMCxALqAsIC0wL5AtUC1gL6AtQC1wL9AtkC2QL+AtgC1QL9AtcC2AL+AtYCjgK0ArUCtgK0Ao4CkQK1ArcCuAK2ApICwAK+ApoCmQK9Ar8ClQK7Ar0CvgK8ApYCkQK3ArkCugK4ApICqQLNAs8C0ALOAqoCpQLLAs0CzgLMAqYCqQLPAtEC0gLQAqoCpQLJAssCzALKAqYClQK5ArsCvAK6ApYCmQK/AsECwgLAApoCoQLHAskCygLIAqICoQLFAscCyALGAqICrQLRAtMC1ALSAq4CnQLDAsUCxgLEAp4CnQLBAsMCxALCAp4CrQLTAtUC1gLUAq4CsQLXAtkC2QLYArICsQLVAtcC2ALWArICjgK1Ao8CkAK2Ao4CjwK1ApECkgK2ApAClwK9ApkCmgK+ApgClQK9ApcCmAK+ApYCpwLNAqkCqgLOAqgCpQLNAqcCqALOAqYCowLJAqUCpgLKAqQCoQLJAqMCpALKAqICqQLRAqsCrALSAqoCnwLFAqECogLGAqACkQK5ApMClAK6ApICmQLBApsCnALCApoCqwLRAq0CrgLSAqwCkwK5ApUClgK6ApQCnQLFAp8CoALGAp4CngLCApwCmwLBAp0CrQLVAq8CsALWAq4CrwLVArECsgLWArACsQLZArMCswLZArICaQKOAo8CkAKOAmoCaQKPApECkgKQAmoCcQKXApkCmgKYAnICcQKVApcCmAKWAnICgQKnAqkCqgKoAoICgQKlAqcCqAKmAoICfQKjAqUCpgKkAn4CfQKhAqMCpAKiAn4ChQKpAqsCrAKqAoYCogKgAnoCeQKfAqECbQKRApMClAKSAm4CdQKZApsCnAKaAnYCbQKTApUClgKUAm4CoAKeAnoCeQKdAp8ChQKrAq0CrgKsAoYCdQKbAp0CngKcAnYCiQKtAq8CsAKuAooCiQKvArECsgKwAooCjQKxArMCswKyAo0CaAKOAmkCagKOAmgCbAKSAmoCaQKRAmsCcQKZAnMCdAKaAnICbwKVAnECcgKWAnACawKRAm0CbgKSAmwCgQKpAoMChAKqAoICfwKlAoECggKmAoACgwKpAoUChgKqAoQCgAKmAn4CfQKlAn8CbQKVAm8CcAKWAm4CdgKaAnQCcwKZAnUCewKhAn0CfgKiAnwCeQKhAnsCfAKiAnoChQKtAocCiAKuAoYCdwKdAnkCegKeAngCdQKdAncCeAKeAnYChwKtAokCigKuAogCiQKxAosCjAKyAooCiwKxAo0CjQKyAowCQgJoAmkCagJoAkICRQJpAmsCbAJqAkYCTQJxAnMCdAJyAk4CSQJvAnECcgJwAkoCRQJrAm0CbgJsAkYCXQKBAoMChAKCAl4CWQJ/AoECggKAAloCVQJ7An0CfgJ8AlYCWQJ9An8CgAJ+AloCTQJzAnUCdgJ0Ak4CSQJtAm8CcAJuAkoCXQKDAoUChgKEAl4CVQJ5AnsCfAJ6AlYCUQJ3AnkCegJ4AlICUQJ1AncCeAJ2AlICYQKFAocCiAKGAmICYQKHAokCigKIAmICjAKKAmYCZQKJAosCZQKLAo0CjQKMAmYCRAJqAkICQgJpAkMCRgJqAkQCQwJpAkUCSwJxAk0CTgJyAkwCSQJxAksCTAJyAkoCWQKBAlsCXAKCAloCWwKBAl0CXgKCAlwCVwJ9AlkCWgJ+AlgCVQJ9AlcCWAJ+AlYCUwJ5AlUCVgJ6AlQCRQJtAkcCSAJuAkYCXQKFAl8CYAKGAl4CTQJ1Ak8CUAJ2Ak4CUQJ5AlMCVAJ6AlICRwJtAkkCSgJuAkgCTwJ1AlECUgJ2AlACXwKFAmECYgKGAmACYQKJAmMCZAKKAmICYwKJAmUCZgKKAmQCZwKNAmYCZQKNAmcCHQJCAkMCRAJCAh4CHQJDAkUCRgJEAh4CJQJLAk0CTgJMAiYCJQJJAksCTAJKAiYCNQJZAlsCXAJaAjYCNQJbAl0CXgJcAjYCMQJXAlkCWgJYAjICWAJWAjICMQJVAlcCLQJTAlUCVgJUAi4CIQJFAkcCSAJGAiICLQJRAlMCVAJSAi4CUAJOAioCKQJNAk8CIQJHAkkCSgJIAiICOQJdAl8CYAJeAjoCKQJPAlECUgJQAioCOQJfAmECYgJgAjoCPQJhAmMCZAJiAj4CPQJjAmUCZgJkAj4CQQJlAmcCZwJmAkECHAJCAh0CHgJCAhwCHQJFAh8CIAJGAh4CHwJFAiECIgJGAiACJQJNAicCKAJOAiYCIwJJAiUCJgJKAiQCLwJVAjECMgJWAjACNgJaAjQCMwJZAjUCMQJZAjMCNAJaAjICKgJOAigCJwJNAikCMAJWAi4CLQJVAi8CNQJdAjcCOAJeAjYCJAJKAiICIQJJAiMCNwJdAjkCOgJeAjgCKwJRAi0CLgJSAiwCKQJRAisCLAJSAioCOQJhAjsCPAJiAjoCOwJhAj0CPgJiAjwCPwJlAkECQQJmAkACPQJlAj8CQAJmAj4C+AEcAh0CHgIcAvgB+gEdAh8CIAIeAvsBGgI/AkECQQJAAhoC+gEfAiECIgIgAvsBAgIlAicCKAImAgMC/gEjAiUCJgIkAv8BCgIvAjECMgIwAgsC+AEdAvkB+QEeAvgBDgIzAjUCNgI0Ag8CDgIxAjMCNAIyAg8CCgItAi8CMAIuAgsCAgInAikCKgIoAgMC/gEhAiMCJAIiAv8BEgI1AjcCOAI2AhMCGgI9Aj8CQAI+AhoCBgIrAi0CLgIsAgcCBgIpAisCLAIqAgcCEgI3AjkCOgI4AhMCFgI5AjsCPAI6AhcCFgI7Aj0CPgI8AhcC+QEdAvoB+wEeAvkBGgJBAhsCAAIlAgICAwImAgEC+gEhAvwB/QEiAvsB/gElAgACAQImAv8BDgI1AhACEQI2Ag8CCgIxAgwCDQIyAgsCDwIyAg0CDAIxAg4CCAItAgoCCwIuAgkCEAI1AhICEwI2AhECBgItAggCCQIuAgcCAgIpAgQCBQIqAgMCGAI9AhoCGgI+AhkCBAIpAgYCBwIqAgUC/AEhAv4B/wEiAv0BEgI5AhQCFQI6AhMCFAI5AhYCFwI6AhUCGQI+AhcCFgI9AhgC1wH4AfkB1wH5AfoB+wH5AdcB9gEYAhoCGgIZAvYB2gH6AfwB/QH7AdsBAwIBAt8B3gEAAgIC6gEKAgwCDQILAusBDwINAusB6gEMAg4C5gEIAgoCCwIJAucB3gH+AQACAQL/Ad8B7gEOAhACEQIPAu8B5gEGAggCCQIHAucB7gEQAhICEwIRAu8B4gECAgQCBQIDAuMB4gEEAgYCBwIFAuMB/wH9AdsB2gH8Af4B8gESAhQCFQITAvMB9gEWAhgCGQIXAvYB8gEUAhYCFwIVAvMB1wH6AdgB2QH7AdcB9gEaAvcB2AH6AdoB2wH7AdkB6wELAukB6AEKAuoB5gEKAugB6QELAucB6gEOAuwB7QEPAusB7AEOAu4B7wEPAu0B3gECAuAB4QEDAt8B4AECAuIB4wEDAuEB5AEGAuYB5wEHAuUB4gEGAuQB5QEHAuMB7gESAvAB8QETAu8B2gH+AdwB3QH/AdsB3AH+Ad4B3wH/Ad0B8AESAvIB8wETAvEB9gEXAvUB9AEWAvYB9QEXAvMB8gEWAvQBuQHXAdgB2QHXAbkBuQHYAdoB2wHZAbkBuAHXAbkB6wHpAckByAHoAeoB6QHnAckByAHmAegBzAHqAewB7QHrAc0BzAHsAe4B7wHtAc0BxAHkAeYB5wHlAcUBwAHeAeAB4QHfAcEBwAHgAeIB4wHhAcEB5QHjAcUBxAHiAeQBvAHaAdwB3QHbAb0BvAHcAd4B3wHdAb0B8QHvAdEB0AHuAfAB0AHwAfIB8wHxAdEB1AH0AfYB9gH1AdUB1AHyAfQB9QHzAdUBuQHaAboBuwHbAbkBywHrAckByAHqAcoByQHnAccBxgHmAcgBygHqAcwBzQHrAcsBxAHmAcYBxwHnAcUBzAHuAc4BzwHvAc0BwgHiAcQBxQHjAcMBwAHiAcIBwwHjAcEBugHaAbwBvQHbAbsBvgHeAcABwQHfAb8BvAHeAb4BvwHfAb0B0QHvAc8BzgHuAdAB0AHyAdIB0wHzAdEB0gHyAdQB1QHzAdMB1AH2AdYB1gH2AdUBnQG5AboBuwG5AZ0BnQG6AbwBvQG7AZ0BnAG5AZ0BrAHIAcoBywHJAa0BqAHGAcgByQHHAakBrAHKAcwBzQHLAa0BqAHEAcYBxwHFAakBpAHCAcQBxQHDAaUBpAHAAcIBwwHBAaUBzwHNAbEBsAHMAc4BoAG+AcABwQG/AaEBoAG8Ab4BvwG9AaEB0QHPAbEBsAHOAdABtAHQAdIB0wHRAbUBtwHUAdYB1gHVAbcBtAHSAdQB1QHTAbUBnQG8AZ4BnwG9AZ0BqgHIAawBrQHJAasBqAHIAaoBqwHJAakBrAHMAa4BrwHNAa0BpgHEAagBqQHFAacBpAHEAaYBpwHFAaUBrgHMAbABsQHNAa8BogHAAaQBpQHBAaMBoAHAAaIBowHBAaEBngG8AaABoQG9AZ8BsAHQAbIBswHRAbEBtgHUAbcBtwHVAbYBtQHRAbMBsgHQAbQBtAHUAbYBtgHVAbUBhQGdAZ4BnwGdAYUBkAGqAawBrQGrAZEBkAGoAaoBqwGpAZEBjAGmAagBqQGnAY0BlAGsAa4BrwGtAZUBjAGkAaYBpwGlAY0BmwG2AbcBlAGuAbABsQGvAZUBiAGiAaQBpQGjAYkBhQGeAaABoQGfAYUBiAGgAaIBowGhAYkBmwG0AbYBtgG1AZsBmAGwAbIBswGxAZkBhAGdAYUBmAGyAbQBtQGzAZkBkAGsAZIBkwGtAZEBjgGoAZABkQGpAY8BjwGpAY0BjAGoAY4BkgGsAZQBlQGtAZMBigGkAYwBjQGlAYsBiAGkAYoBiwGlAYkBlAGwAZYBlwGxAZUBhQGgAYYBhwGhAYUBhgGgAYgBiQGhAYcBmwG1AZoBmgG0AZsBlgGwAZgBmQGxAZcBmAG0AZoBmgG1AZkBewGQAZIBkwGRAXwBdwGOAZABkQGPAXgBdwGMAY4BjwGNAXgBewGSAZQBlQGTAXwBcwGKAYwBjQGLAXQBcwGIAYoBiwGJAXQBfwGUAZYBlwGVAYABbwGFAYYBhwGFAXABgwGaAZsBbwGGAYgBiQGHAXABfwGWAZgBmQGXAYABgwGYAZoBmgGZAYMBeQGQAXsBfAGRAXoBdwGQAXkBegGRAXgBdQGMAXcBeAGNAXYBewGUAX0BfgGVAXwBcwGMAXUBdgGNAXQBgAGVAX4BfQGUAX8BcQGIAXMBdAGJAXIBbwGIAXEBcgGJAXABbgGFAW8BcAGFAW4BfwGYAYEBggGZAYABgQGYAYMBgwGZAYIBYgF5AXsBfAF6AWMBYgF3AXkBegF4AWMBXgF1AXcBeAF2AV8BZgF7AX0BfgF8AWcBXgFzAXUBdgF0AV8BZgF9AX8BgAF+AWcBWgFxAXMBdAFyAVsBWgFvAXEBcgFwAVsBagF/AYEBggGAAWsBagGBAYMBgwGCAWsBYwF4AWEBYAF3AWIBYgF7AWQBZQF8AWMBXgF3AWABYQF4AV8BZAF7AWYBZwF8AWUBVwFuAW8BcAFuAVcBXwF0AV0BXAFzAV4BWgFzAVwBXQF0AVsBZgF/AWgBaQGAAWcBawGAAWkBaAF/AWoBWAFvAVoBWwFwAVkBVwFvAVgBWQFwAVcBagGDAWwBbAGDAWsBbAGDAW0BRgFgAWIBYwFhAUcBSgFiAWQBZQFjAUsBRgFeAWABYQFfAUcBSgFkAWYBZwFlAUsBQgFcAV4BXwFdAUMBQgFaAVwBXQFbAUMBTgFmAWgBaQFnAU8BTgFoAWoBawFpAU8BPgFYAVoBWwFZAT8BPgFXAVgBWQFXAT8BUgFqAWwBbAFrAVMBRgFiAUgBSQFjAUcBSAFiAUoBSwFjAUkBRAFeAUYBRwFfAUUBSgFmAUwBTQFnAUsBQgFeAUQBRQFfAUMBTAFmAU4BTwFnAU0BQAFaAUIBQwFbAUEBPgFaAUABQQFbAT8BTgFqAVABUQFrAU8BUgFsAW0BbQFsAVMBUAFqAVIBUwFrAVEBPAFXAT4BPwFXAT0BOwFWAVcBPQFXATsBOwFXATwBUgFtAVQBVAFtAVMBLAFGAUgBSQFHAS0BLAFIAUoBSwFJAS0BRwFFASkBKAFEAUYBMAFKAUwBTQFLATEBRQFDASkBKAFCAUQBVAFtAVUBMAFMAU4BTwFNATEBJAFAAUIBQwFBASUBJAE+AUABQQE/ASUBNAFOAVABUQFPATUBIAE8AT4BPwE9ASEBUwFRATUBNAFQAVIBKgFGASwBLQFHASsBLAFKAS4BLwFLAS0BKwFHASkBKAFGASoBLgFKATABMQFLAS8BKQFDAScBJgFCASgBPQE7ASEBIAE7ATwBJAFCASYBJwFDASUBMAFOATIBMwFPATEBOAFSAVQBVAFTATkBIgE+ASQBJQE/ASMBNQFPATMBMgFOATQBIAE+ASIBIwE/ASEBVQFUATkBOAFUAVUBNwFTATUBNAFSATYBNgFSATgBOQFTATcBHwE7ASABIQE7AR8BOAFVAToBOgFVATkBHgE7AR8BDAEqASwBLQErAQ0BEAEsAS4BLwEtAREBDAEoASoBKwEpAQ0BEAEuATABMQEvAREBCAEmASgBKQEnAQkBJwElAQkBCAEkASYBBAEiASQBJQEjAQUBFAEwATIBMwExARUBBAEgASIBIwEhAQUBFAEyATQBNQEzARUBAAEfASABIQEfAQEBNwE1ARkBGAE0ATYBAAEeAR8BHwEeAQEBOQE3ARkBGAE2ATgBDAEsAQ4BDwEtAQ0BDgEsARABEQEtAQ8BDQEpAQsBCgEoAQwBEAEwARIBEwExAREBCAEoAQoBCwEpAQkBBwElAQUBBAEkAQYBBgEkAQgBCQElAQcBEgEwARQBFQExARMBAgEgAQQBBQEhAQMBAAEgAQIBAwEhAQEBHAE4AToBOgE5ARwBFAE0ARYBFwE1ARUB/wAeAQABAQEeAf8AFgE0ARgBGQE1ARcBGAE4ARoBGwE5ARkBHAE5ARsBGgE4ARwB4gACAQQBBQEDAeMA7gAMAQ4BDwENAe8A4gAAAQIBAwEBAeMA7gAOARABEQEPAe8A3wD/AAABAQH/AN8A6gAKAQwBDQELAesA5gAEAQYBBwEFAecA8gAQARIBEwERAfMA6gAIAQoBCwEJAesA5gAGAQgBCQEHAecA8gASARQBFQETAfMAFwEVAfcA9gAUARYB9gAWARgBGQEXAfcA3wAAAeAA4QABAd8A4AAAAeIA4wABAeEA4gAEAeQA5QAFAeMA7AAMAe4A7wANAe0A7gAQAfAA8QARAe8A6gAMAewA7QANAesA5AAEAeYA5wAFAeUA8AAQAfIA8wARAfEA6AAIAeoA6wAJAekA5gAIAegA6QAJAecA+gAYARoBGwEZAfsA8gAUAfQA9QAVAfMA9AAUAfYA9wAVAfUA+gAaARwBHAEbAfsA9gAYAfgA+QAZAfcA+AAYAfoA+wAZAfkA/gAcAR0B+gAcAfwA/QAcAfsA/AAcAf4A/gAcAf0AwADfAOAA4QDfAMEAwADgAOIA4wDhAMEA5QDjAMUAxADiAOQAzADsAO4A7wDtAM0A0ADuAPAA8QDvANEAxADkAOYA5wDlAMUA7QDrAM0AzADqAOwA0ADwAPIA8wDxANEA6wDpAMkAyADoAOoA6QDnAMkAyADmAOgA1ADyAPQA9QDzANUA1AD0APYA9wD1ANUAvwDfAMAAwQDfAL8AwADiAMIAwwDjAMEA2AD2APgA+QD3ANkAwgDiAMQAxQDjAMMAzADuAM4AzwDvAM0AzgDuANAA0QDvAM8AxADmAMYAxwDnAMUAzQDrAMsAygDqAMwAyADqAMoAywDrAMkA0wDzANEA0ADyANIAxgDmAMgAyQDnAMcA2AD4APoA+wD5ANkA0gDyANQA1QDzANMA1AD2ANYA1wD3ANUA3AD6APwA/QD7AN0A3AD8AP4A/gD9AN0A1gD2ANgA2QD3ANcA2AD6ANoA2wD7ANkA3QD7ANsA2gD6ANwA3AD+AN4A3gD+AN0AnwC/AMAAwQC/AJ8AogDAAMIAwwDBAKMAogDCAMQAxQDDAKMArgDMAM4AzwDNAK8ArgDOANAA0QDPAK8ApgDEAMYAxwDFAKcAzQDLAKsAqgDKAMwAqgDIAMoAywDJAKsAsgDQANIA0wDRALMApgDGAMgAyQDHAKcAsgDSANQA1QDTALMAtgDUANYA1wDVALcAtgDWANgA2QDXALcAnwDAAKAAoQDBAJ8AoADAAKIAowDBAKEAogDEAKQApQDFAKMArADMAK4ArwDNAK0ApADEAKYApwDFAKUArgDQALAAsQDRAK8ArQDNAKsAqgDMAKwAsADQALIAswDRALEAqADIAKoAqwDJAKkApgDIAKgAqQDJAKcAsgDUALQAtQDVALMAugDYANoA2wDZALsAtADUALYAtwDVALUAugDaANwA3QDbALsA3gDdAL4AvgDcAN4AtgDYALgAuQDZALcAuADYALoAuwDZALkAvADcAL4AvgDdAL0AugDcALwAvQDdALsAoQCfAIEAgACfAKAAgACgAKIAowChAIEAhACiAKQApQCjAIUAjACsAK4ArwCtAI0AhACkAKYApwClAIUAkACuALAAsQCvAJEArQCrAI0AjACqAKwAkACwALIAswCxAJEAqwCpAIkAiACoAKoAiACmAKgAqQCnAIkAlACyALQAtQCzAJUAlAC0ALYAtwC1AJUAgQCfAH8AfwCfAIAAgACiAIIAgwCjAIEAmAC2ALgAuQC3AJkAggCiAIQAhQCjAIMAjACuAI4AjwCvAI0AjgCuAJAAkQCvAI8AhACmAIYAhwCnAIUAigCqAIwAjQCrAIsAiACqAIoAiwCrAIkAhgCmAIgAiQCnAIcAkACyAJIAkwCzAJEAkgCyAJQAlQCzAJMAmAC4ALoAuwC5AJkAnAC8AL4AvgC9AJ0AnAC6ALwAvQC7AJ0AlAC2AJYAlwC3AJUAlgC2AJgAmQC3AJcAngC+AJ0AnAC+AJ4AmwC7AJkAmAC6AJoAmgC6AJwAnQC7AJsAYAB/AIAAgQB/AGAAYwCAAIIAgwCBAGQAYwCCAIQAhQCDAGQAbwCMAI4AjwCNAHAAbwCOAJAAkQCPAHAAawCKAIwAjQCLAGwAZwCEAIYAhwCFAGgAiwCJAGwAawCIAIoAcwCQAJIAkwCRAHQAZwCGAIgAiQCHAGgAcwCSAJQAlQCTAHQAYACAAGEAYgCBAGAAlwCVAHgAdwCUAJYAfgCcAJ4AngCdAH4AYQCAAGMAZACBAGIAdwCWAJgAmQCXAHgAYwCEAGUAZgCFAGQAcACNAG4AbQCMAG8AcgCRAHAAbwCQAHEAawCMAG0AbgCNAGwAZQCEAGcAaACFAGYAcQCQAHMAdACRAHIAbACJAGoAaQCIAGsAZwCIAGkAagCJAGgAewCYAJoAmwCZAHwAewCaAJwAnQCbAHwAcwCUAHUAdgCVAHQAfQCcAH4AfgCdAH0AdQCUAHcAeACVAHYAewCcAH0AfQCdAHwAdwCYAHkAegCZAHgARABgAGEAYgBgAEQAeQCYAHsAfACZAHoARABhAGMAZABiAEQAQwBgAEQAXwB9AH4ARwBjAGUAZgBkAEgATwBtAG8AcABuAFAATwBrAG0AbgBsAFAAUwBvAHEAcgBwAFQARwBlAGcAaABmAEgAdAByAFQAUwBxAHMAbABqAEwASwBpAGsAagBoAEwASwBnAGkAVwBzAHUAdgB0AFgARABjAEUARgBkAEQAfQB8AF8AXwB7AH0AVwB1AHcAeAB2AFgAWwB3AHkAegB4AFwARQBjAEcASABkAEYAWwB5AHsAfAB6AFwATwBvAFEAUgBwAFAAVABwAFIAUQBvAFMATQBrAE8AUABsAE4ASwBrAE0ATgBsAEwARwBnAEkASgBoAEgAUwBzAFUAVgB0AFQASQBnAEsATABoAEoAVQBzAFcAWAB0AFYAXwB8AF4AXQB7AF8AWgB4AFgAVwB3AFkAWQB3AFsAXAB4AFoAWwB7AF0AXgB8AFwAKgBEAEUARgBEACoAKQBEACoAKgBFAEcASABGACoAQQBdAF8AXwBeAEEANQBPAFEAUgBQADYANQBRAFMAVABSADYAMQBNAE8AUABOADIAMQBLAE0ATgBMADIALQBHAEkASgBIAC4ALQBJAEsATABKAC4AVgBUADoAOQBTAFUAOQBVAFcAWABWADoAQQBbAF0AXgBcAEEAQQBfAEIAPQBXAFkAWgBYAD4AKgBHACsALABIACoAPQBZAFsAXABaAD4AMwBPADUANgBQADQAMQBPADMANABQADIAKwBHAC0ALgBIACwANQBTADcAOABUADYALwBLADEAMgBMADAANwBTADkAOgBUADgALQBLAC8AMABMAC4APwBbAEEAQQBcAEAAOQBXADsAPABYADoAOwBXAD0APgBYADwAPQBbAD8AQABcAD4AFQAqACsALAAqABUAJwA/AEEAQQBAACcAFQArAC0ALgAsABUAFAAqABUAQAA+ACcAJwA9AD8AJwBBACgAHAAzADUANgA0AB0AHAAxADMANAAyAB0AIAA1ADcAOAA2ACEAGAAvADEAMgAwABkAGAAtAC8AMAAuABkAOgA4ACEAIAA3ADkAPAA6ACUAJAA5ADsAJAA7AD0APgA8ACUAFQAtABYAFwAuABUAJgA9ACcAJwA+ACYAHAA1AB4AHwA2AB0AHgA1ACAAIQA2AB8AFgAtABgAGQAuABcAGgAxABwAHQAyABsAGAAxABoAGwAyABkAJAA9ACYAJgA+ACUAIAA5ACIAIwA6ACEAIgA5ACQAJQA6ACMAEwAmACcABwAVABYAFwAVAAcAEwAkACYAJgAlABMABwAWABgAGQAXAAcABgAVAAcAEQAgACIAIwAhABEAEQAiACQAJQAjABEADQAcAB4AHwAdAA4ADQAeACAAIQAfAA4ACQAaABwAHQAbAAoACQAYABoAGwAZAAoAEgAkABMAEwAlABIABwAYAAgACAAZAAcAEQAkABIAEgAlABEADwAgABEAEQAhABAACAAYAAkACgAZAAgACwAcAA0ADgAdAAwACQAcAAsADAAdAAoAEAAhAA4ADQAgAA8AAAAHAAgAAAAIAAkACgAIAAAABAAPABEAEQAQAAQAAgALAA0ADgAMAAIAAgAJAAsADAAKAAIABAANAA8AEAAOAAQAAgANAAMAAwAOAAIAAQAKAAAAAAAJAAEAAQAJAAIAAgAKAAEAAwANAAQABAAOAAMABAARAAUA",eyes:[[-.0512,.2709,.0433,-.1648,-.0297,.9859,.0115],[.0307,.2605,.0449,.1268,-.0878,.988,.0115]]},mug:{s:.116,base:"red",dye:[[178,48,42],[214,200,186],[200,40,36],[34,24,22],[206,150,140],[192,44,40],[178,82,76],[210,196,184],[190,76,70]],p:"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",u:"vzld1TBt5zJyaD8jfBr8czEXIDKQHDGOvzmjkDHejCcjlhtAwFBL12s4An0XA30W/n0YCHYvQ1w4VlsWTkdHWlfnDXbSDHzoAH3q/33p4GvEoEvb1XgE43sR9X0R/34RAH4TAX4SBH4OE3wSEG1AA0tmJnn5JHjqCn7yAX7wAH7t/37uAH7v+Xzn33r6xnEDlUDq43z61ngAS2QWcRE4NnEV5nsUolUB0wV33Dpr+ltY9nwY/X4MAH4PAH4NAX4NA38LEH4HG3sQMXMXN3P8H3v1EX75An/1AX7zAH7zAH7x/370/HznumHVp0DA43wANHP3RWv7DXzmBX8D/n8H/38HAH8DAH8DAX8FCH8DFX0FEn4DDn78EX7/EH75En7+A3/7AH/9AH/9AX/5/n/5/n/8EXwTGF5Svm0AD34BDX77C3///n8AAH8BAH8AAH8AAH8BAX8DEX4BD37/CX8ACX8DDn7/En4ACn//AH//AH8AAH8AAH///38AB38DDn4F/38D/n/+An8CAn8B/38AAX8AAH8AAH8BAX8FEn4FGHwQL3AmL3ULPG/2C3zoFn38C378AH//AH8AAH8AAH8A/n8A/X8B/38A1G8s/3/6/3E6IXkRGnnk43HN4XsA630I9n8F/n8DAH8BAX8AAH8AAH8AAX8DEn4BEn78CH7zAX8AAX/9An/+F30AC3/+AH8AAH8AAH8AAH///3/9+X/56H0Axmsj/n8H/n8GAH8CAH8AAH8AAH8ACn8AF33+En78AX8GBH8ABH8CAn/+F30CCH8AAH8AAH8AAH8AAH/+/n/69374xGrdyXLzxnH+/n8I9374/H8EBX8J934IXkvYnTDAcjUUAn/3/n/++H8AAH8D/38DAX8BAH8AAH8AAH8BCH8DFX0DHnoSPG8OPm73HXrtFX39FH3/An//AH8AAH8AAX///n/9AH/99X8B/n8B+3//9n8AAX8C/38BAX8AAH8AAH8AAn8BFH0DFX0EE30PD3ohCH/8FnzyDH76GXz/C3/9AH8AAH8AAH8AAX8A/3//AX/+938C+38B+n8ACX4J/nctRlk6ZTDDWloCRWcZSlwuXi5HZE4IO3D0kx46+Elo5HoW/n8G/n8EAH8AAH8AAH8AAH8AAX8BGXz+B3//Bn/4/38D/3/+/H/6DX4CGH0CC38AAH8AAH8AAH8AAH8A/n/8AH/66nrmtmTlA3fTdCnhbzHZCH3qAH8G/38F/n8CAH8AAH8AAH8AAH8ACH8AGH39CX/+BH/7An8BAH/9/X/9F30CFH0CAn8AAH8AAH8AAH8AAH/+/n/7/3/7A38KO0pVaCc9NXT8HXvwA3/6AX8A/n8AAH8AAH8AAH8AAH8AAX8AEX4BGX0BBn4LIXgaJnn7BH7yDX79GXwACn8AAH8AAH8AAH8AAH8A/38A/38A/H8IIXoHAX/5/3/983779n/9An/6/3/6AX/9AH/+AH/9AX/7EX7+GnwCEnogKnMhIXsAMnPuEHrgEn79GXwDC34FAH8DAH8CAH8DAH8G/38GAX8B+X8C/n8DAH/2/X/88377AX/5/37xAX7xAH7yAH7yAH7yAX7xGXzyGXz6Bn8B+34OAH8EAH/9+H/6EX4FF3wOCn4PAH4OAH4OAH4OAH4PAH4PAH8H8n4F/X8EAH8BHHru/3reAn3r/37vAX7vAH7tAH3sAH7tCX3uEH3uGHzxBX7v6n0A7X0J6H396X0GEH0OGHsSB30SAH4TAH0UAH4T/34R/H4R/H0VB3sgHnoQWln5Wzq8KFetB3LIBXrc/33nAXznAXznBnznBHrdFXjd5Ga6xF7Dn1L6plkF42ZGE3gjEngkAH0Y/3wZ/nwZ/n0Z+3ol+3I4A1RfWjZITwedIhx380Vq/lpZAVhc/1dcAFhc7mNOoUct6id3sENJoTjBtSmi7FCfFlmoElimEVim7VmnDlilYkXW",n:"4I4vAIwzAowzNpMjGoQCNpLeA4zNAIzN4Y7R0Yv03ocU4oUCxp032b1k+Ol9/+p9B+h8ENF1Q6lAVaggWKX6Q6nBENGLB+iE/+qD+OmD2b2cxZvOjtYks+Fg9+59+e9+/u1+BO5+CfJ+H+p5ZM48fOgOdNrcRdmcD/GDB/CCAe2C++6C9u+C5+aGk9/Hj8b4vZYSrvFfLhF1R7pPHofoQ/SV7hCDr6ba/oEFy5QowbFN4+d58/R+9/F+/vN+BfN+DfV+F/Z9YOFNb8ogcMrnYOGzF/aDDfWCBfOC/vOC9/GC8/SC4+eHwLC1ypLdAAB/+Q5+mUQgrhxd7f5+8Pl+9/l+//1/Av1/DPt+Evx+KvR3ce84fvIHdvDUPPOREvuCDvuCA/2B//2B+fmB8PiC8fyCvhmWmT7XAAB/gg8BjQ4z1AV37QB+8/9+/wB/AAB/Bf9/Ef1+Ff19Z/RKfPgcffjqZ/S2Ff2DEf2CBf+BAACB/wCB8/+C7QCC1AWJjA7Pgf8Aiv8v0/937QB+8wB+/wB/AAB/A/9/D/t+Efl+PuZsZsUuddAJaMTWPuaUEfmCD/uCA/+BAACB/wCB8wCC7QCC0/+Jiv/RwcNcgf8A5cduZ9tBZ9u/5ceSheEDjuoy1fh37f1+9P9+/wB/AAB/AgB/Dv1+Ev1+Lf13dv4vf/8Adv7RLf2JEv2CDv2CAgCBAACB/wCB9P+C7f2C1fiJjOrQrb1E6fl97vp+9/5/AAB/AAB/AQB/Df9+E/9+Lv12df0yf/wCdf3PKf2IE/+CDP+CAQCBAACBAACB9v6B7vqC5faEq7u/j8j0o9FIgf4A5AZ8aQFIaQG45AaE1F5KJ3YbynMBgQIAi/8x1f137f1+8/1+/v9/AAB/AAB/BP9/Efx+E/p9X91MasIgbMHqX920E/qDEfyCBP+BAACBAACB/v+B8/2C7f2C1f2Ji//PkPw84P177f5+9/9/AAB/AAB/AAB/BP9/EPt+E/l9Q+lpducnfvj0bebEIfeGEvuCC/yCAQCBAACBAACB/gCB8f+C7f6CuP2Xh/vagvoLgQkA2tVxVagh1dCTqFccqyRXSak4MosKSqfNqSWr3oYAqLIwwN5o7/p+8Px+/QB/AAB/AAB/AAB/Bv9/Ev9+Fv99ZABOfQAZfQDnZACyFv+DEv+CBv+BAACBAACBAACB/QCB8PyC7/qCwN6YqLLQ6i1133Yj7GdIyxdx8Pp+7/t++v5/AAB/AAB/AAB/AQB/DP9+E/99J/95dP80f/4Ed//UOP+OE/+CD/+CAQCBAACBAACBAACB/P6B8PuC8PuC1wuI7WW253jejDUAkSEz1wZ47QB+9AB+/wB/AAB/AAB/AAB/BAB/Ef1+E/t9aPVIdtodd9nqaPW4E/uDEf2CBACBAACBAACBAACB/wCB9ACC7QCC1waIkSHNgQEAigAw1QB47gF+9QZ+/gZ/AAN/AAJ/AAN/AwV/DQF+Efp+PNxqacwwet8HasvTPNyWEfqCDQGCAwWBAAOBAAKBAAOB/gaB9QaC7gGC1QCIigDQgQAAi/8y1AB38wd++A9++w9+/w5+AA5+AQ5+BQ9+CAx+DwN+Kv14df8wfwAAdf/QKv2IDwOCCAyCBQ+CAQ6CAA6C/w6C+w+C+A+C8weC1ACJi//OgQAAkCEy1iBz+RV9+xF++xF+ABN+ABR9ARN+BRJ+BhF+Cw1+LQ52chQ0fhMEdBXQLQ6KCw2CBhGCBRKCAROCABSDABOC+xGC+xGC+RWD1iCNkCHOqFoO13Ep01xL9Thx7yR5/xl9ABl8ABl8Ahl9DiJ5CCN6IEthUVQyUWENU1fWIUygCSKGDSOHAhiDABmEABmE/xmD8CSH9jiOz1mz3HLW+38Fy3P0wVm//lmmAFyoAFypAFyoIlCjO2nYHHfeVV8FKXIoFngjJ2FIAllbAFtZAFpZAVpa0VhOxmom",c:"BgYGBgYGBgYGBgQEBgYICAgGBAQEBAYICAgGBgQEBggICAgGBwcHBAYICAgIBgQEBQUFBQUFBQUFBQQGCAgAAAgGBAcHBAYIAAAICAQEBQYFBQAGCAAAAAAIBAcBBwQIAAAAAAgIAAAGAAAICAAAAAAIBgcHBwcGAAAAAAAICAABAAgIAAAAAAAIBAcBBwQIAAAAAAAICAAGAAYAAAYBAAgAAAUFBQAIBAcBBwQIAAUFBQAACAAACAAFAgICAAgEBwEHBAgAAgICBQAIAQEBAAAAAAAABQABAQAABQICAgIACAQHBwQIAAICAgIFAAABAAAAAgICAgICCAQHAQcIAAICAgICAgAAAQEAAAUAAAAFBQUAAAAAAAICAgICAgIIBAcHBAACAgICAgICAAAACAQAAAICAgICAgICAggEBwQEAgICAgICAgICAAAECAACAgMDAwMDAwICBAQEBAICAwMDAwMDAgIIBAgIAwMDAwMDAwMDCAQHBAQDAwMDAwMDAwMICAQFBQUDAwMDAwMDAAAEBAQAAAMDAwMDAwMFBQUFBQICAgIFBQUFBQUAAAQAAAUFBQUFBQICAgIFBQUCAgIFBQUFBQUFAAAABQUFBQUFBQICAgUFBQUFBQUFBQUFBQAFBQUFBQUFBQ==",v:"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",f:"nwSsBK0ErQSsBKAEnwStBK4ErgStBKAEowSuBK8ErwSuBKQEmwSrBKwErASrBJwEowSvBLAEsASvBKQEqwSqBJwEmwSqBKsEnQSsBJ8EoASsBJ4EnwSuBKEEogSuBKAEoQSuBKMEpASuBKIEngSsBJwEmwSsBJ0EowSwBKUEpgSwBKQEpwSwBLEEmgSqBJsEnASqBJoEpQSwBKcEpwSwBKYEmQSqBJoEiASdBJ8EoASeBIkEjASfBKEEogSgBI0EjAShBKMEpASiBI0EiASbBJ0EngScBIkEkASjBKUEpgSkBJEEhASaBJsEnASaBIUEkASlBKcEpwSmBJEEhASZBJoEmgSZBIUEiASfBIoEiwSgBIkEigSfBIwEjQSgBIsEjASjBI4EjwSkBI0EhgSbBIgEiQScBIcEkQSkBI8EjgSjBJAEhASbBIYEhwScBIUElASnBKgEqASnBJUEkASnBJIEkwSnBJEEkgSnBJQElQSnBJMElASoBKkEqQSoBJUEggSZBIQEhQSZBIMEgQSYBJkEgwSZBIEEgQSZBIIElASpBJYElgSpBJUEiwSJBHAEbwSIBIoEawSGBIgEiQSHBGwEbwSKBIwEjQSLBHAEjwSNBHQEcwSMBI4EcwSOBJAEkQSPBHQEawSEBIYEhwSFBGwEkwSRBHgEdwSQBJIElgSpBJcEdwSSBJQElQSTBHgEZwSCBIQEhQSDBGgEewSUBJYElgSVBHwEgwSBBGgEZwSBBIIEawSIBG0EbgSJBGwEbQSIBG8EcASJBG4EbwSMBHEEcgSNBHAEcQSMBHMEdASNBHIEcwSQBHUEdgSRBHQEaQSEBGsEbASFBGoEeASRBHYEdQSQBHcEZwSEBGkEagSFBGgEdwSUBHkEegSVBHgEewSWBJcElwSWBHwEfASVBHoEeQSUBHsEZQSBBGcEaASBBGYEYwSABIEEgQSABGQEYwSBBGUEZgSBBGQEYwR/BIAEgAR/BGQEewSXBH0EfQSXBHwETwRrBG0EbgRsBFAESwRpBGsEbARqBEwETwRtBG8EcARuBFAEUwRvBHEEcgRwBFQEYgR/BGMEZAR/BGIEUwRxBHMEdARyBFQEVwRzBHUEdgR0BFgEVwR1BHcEeAR2BFgEfQSXBH4ESwRnBGkEagRoBEwEWwR3BHkEegR4BFwEWwR5BHsEfAR6BFwERwRlBGcEaARmBEgERwRjBGUEZgRkBEgESwRrBE0ETgRsBEwETQRrBE8EUARsBE4ETwRvBFEEUgRwBFAEUQRvBFMEVARwBFIEUwRzBFUEVgR0BFQEVQRzBFcEWAR0BFYEWgR4BFgEVwR3BFkEXwR7BH0EfQR8BGAESQRnBEsETARoBEoEWQR3BFsEXAR4BFoERwRnBEkESgRoBEgERARiBGMEZARiBEQEWwR7BF0EXgR8BFwEfgR9BGAEXwR9BH4ERQRjBEcESARkBEYEYAR8BF4EXQR7BF8ERARjBEUERgRkBEQEYQR+BGAEXwR+BGEEKQRLBE0ETgRMBCoEKQRNBE8EUAROBCoELQRPBFEEUgRQBC4ELQRRBFMEVARSBC4EMQRTBFUEVgRUBDIEMQRVBFcEWARWBDIEJQRJBEsETARKBCYENQRXBFkEWgRYBDYEJQRHBEkESgRIBCYEXARaBDYENQRZBFsEIQRFBEcESARGBCIEOQRbBF0EXgRcBDoEIQREBEUERgREBCIEOQRdBF8EYAReBDoEJwRLBCkEKgRMBCgEJQRLBCcEKARMBCYEKQRPBCsELARQBCoEKwRPBC0ELgRQBCwEMARUBC4ELQRTBC8ELwRTBDEEMgRUBDAEMQRXBDMENARYBDIENgRYBDQEMwRXBDUEIwRHBCUEJgRIBCQENQRbBDcEOARcBDYEIQRHBCMEJARIBCIEYQRgBD0EPQRfBGEENwRbBDkEOgRcBDgEHgRDBEQEHwREBCEEIgREBCAEPARgBDoEOQRfBDsEHgREBB8EIAREBB4EOwRfBD0EPQRgBDwEGQRBBEIEQgRBBBoEGQRABEEEQQRABBoEGQRCBBsEGwRCBBoE+wMnBCkEKgQoBPwD+wMlBCcEKAQmBPwDLAQqBAAE/wMpBCsE/wMrBC0ELgQsBAAEAwQtBC8EMAQuBAQEAwQvBDEEMgQwBAQEBwQxBDMENAQyBAgE9wMjBCUEJgQkBPgDBwQzBDUENgQ0BAgEFwRABBkEGgRABBgE9wMhBCMEJAQiBPgDOAQ2BAwECwQ1BDcEFgQ/BEAE8wMfBCEEIgQgBPQDGwRCBBwEOgQ4BAwECwQ3BDkEFgRABBcEGARABBYEIAQeBPQD8wMeBB8E6wMZBBsEGwQaBOwD5wMXBBkEGgQYBOgDPAQ6BBAEDwQ5BDsE/AMmBPoD+QMlBPsD+wMpBP0D/gMqBPwD/QMpBP8DAAQqBP4D9wMlBPkD+gMmBPgD/wMtBAEEAgQuBAAEAQQtBAMEBAQuBAIEAwQxBAUEBgQyBAQEBQQxBAcECAQyBAYEBwQ1BAkECgQ2BAgE9QMhBPcD+AMiBPYDCQQ1BAsEDAQ2BAoE8wMhBPUD9gMiBPQD6wMbBBwEHAQbBOwD6QMZBOsD7AMaBOoDDwQ7BD0EPQQ8BBAE5wMZBOkD6gMaBOgDHgQdBPAD7wMdBB4E5wMWBBcEGAQWBOgDDgQ6BAwECwQ5BA0E8QMeBPMD9AMeBPID7wMcBB0EHQQcBPAD7wMeBPED8gMeBPADDQQ5BA8EEAQ6BA4E7gMcBOwD6wMcBO0D8AMcBO4D7QMcBO8DuQPpA+sD7APqA7kD5QMWBOcD6AMWBOYDuQPnA+kD6gPoA7kDEwQ9BD4E4wMVBBYEFgQVBOQD4wMWBOUD5gMWBOQDuQPrA7oDugPsA7kDDwQ9BBEEEgQ9BBAEuAPnA7kDuQPoA7gD4wMUBBUEFQQUBOQDuwPrA+0D7gPsA7sDtwPlA+cD6APmA7cDEQQ9BBMEEwQ9BBIEtwPnA7gDuAPoA7cD8APuA7sDuwPtA+8DuwPsA7oDugPrA7sD4gMUBOMD5AMUBOIDtwPjA+UD5gPkA7cDxgP5A/sD/AP6A8cD+gP4A8cDxgP3A/kDygP7A/0D/gP8A8sDAAT+A8sDygP9A/8DzgP/AwEEAgQABM8DzgMBBAMEBAQCBM8DBgQEBNMD0gMDBAUE0gMFBAcECAQGBNMD+AP2A8MDwgP1A/cD1gMHBAkECgQIBNcDvgPxA/MD9APyA78DwgPzA/UD9gP0A8MD4QMUBOID1gMJBAsEDAQKBNcD8gPwA78DvgPvA/EDtgPjA7cDtwPkA7YDtQPiA+MD5APiA7UD2gMLBA0EDgQMBNsDuwPvA7wDvQPwA7sDtQPjA7YDtgPkA7UDtQPhA+ID2gMNBA8EEAQOBNsDvAPvA74DvwPwA70DxgP7A8gDyQP8A8cDvgPzA8ADwQP0A78DyAP7A8oDywP8A8kDxwP4A8UDxAP3A8YDygP/A8wDzQMABMsDzAP/A84DzwMABM0DzgMDBNAD0QMEBM8D0AMDBNID0wMEBNEDxQP4A8MDwgP3A8QD0gMHBNQD1QMIBNMD1AMHBNYD1wMIBNUDwAPzA8IDwwP0A8ED1gMLBNgD2QMMBNcD3gMPBBEEEgQQBN8D2wMMBNkD2AMLBNoDtAPhA7UD3gMRBBMEEwQSBN8D2gMPBNwD3QMQBNsDkAO7A7wDvQO7A5AD3AMPBN4D3wMQBN0DkAO8A74DvwO9A5ADjwO7A5AD3gMTBOAD4AMTBN8DwQO/A5QDkwO+A8ADwwPBA5QDkwPAA8IDmwPGA8gDyQPHA5wDmwPIA8oDywPJA5wDlwPEA8YDxwPFA5gDlwPCA8QDxQPDA5gDnwPKA8wDzQPLA6ADnwPMA84DzwPNA6ADowPOA9AD0QPPA6QDowPQA9ID0wPRA6QD1QPTA6gDpwPSA9QD1wPVA6gDpwPUA9YDjQO0A7UD2QPXA6wDqwPWA9gDqwPYA9oD2wPZA6wDjQO1A44DkAO+A5EDkgO/A5ADkQO+A5MDlAO/A5IDrwPaA9wD3QPbA7ADmQPGA5sDnAPHA5oDlwPGA5kDmgPHA5gDngPLA5wDmwPKA50DlgPDA5QDkwPCA5UDnQPKA58DoAPLA54DnwPOA6EDogPPA6ADoQPOA6MDpAPPA6IDowPSA6UDpgPTA6QDpQPSA6cDqAPTA6YDmAPDA5YDlQPCA5cDpwPWA6kDqgPXA6gDrAPXA6oDqQPWA6sDrwPcA94D3wPdA7ADrgPbA6wDqwPaA60DswPeA+AD4APfA7MDrQPaA68DsAPbA64DrwPeA7EDsgPfA7ADaAOQA5EDkgOQA2kDsQPeA7MDswPfA7IDaAORA5MDlAOSA2kDcAOZA5sDnAOaA3EDcAOXA5kDmgOYA3EDdAObA50DngOcA3UDoAOeA3UDdAOdA58DeAOfA6EDogOgA3kDeAOhA6MDpAOiA3kDbAOTA5UDlgOUA20DfAOjA6UDpgOkA30DqAOmA30DfAOlA6cDbAOVA5cDmAOWA20DgAOnA6kDqgOoA4EDrAOqA4EDgAOpA6sDhAOrA60DrgOsA4UDZwOQA2gDaQOQA2cDhAOtA68DsAOuA4UDaAOTA2oDawOUA2kDcAObA3IDcwOcA3EDdQOcA3MDcgObA3QDagOTA2wDbQOUA2sDbgOXA3ADcQOYA28DdAOfA3YDdwOgA3UDbAOXA24DbwOYA20DeAOjA3oDewOkA3kDdgOfA3gDeQOgA3cDegOjA3wDfQOkA3sDfwOoA30DfAOnA34DgQOoA38DfgOnA4ADgwOsA4EDgAOrA4IDiAOvA7EDsgOwA4kDZQOMA40DggOrA4QDhQOsA4MDiAOxA7MDswOyA4kDZQONA2YDhAOvA4YDhwOwA4UDhgOvA4gDiQOwA4cDiAOzA4oDigOzA4kDPwNnA2gDaQNnAz8DQgNoA2oDawNpA0MDSgNwA3IDcwNxA0sDdQNzA0sDSgNyA3QDRgNuA3ADcQNvA0cDQgNqA2wDbQNrA0MDdwN1A08DTgN0A3YDUgN4A3oDewN5A1MDRgNsA24DbwNtA0cDeQN3A08DTgN2A3gDfQN7A1MDUgN6A3wDVgN8A34DfwN9A1cDgQN/A1cDVgN+A4ADigOzA4sDWgOAA4IDgwOBA1sDWgOCA4QDhQODA1sDPwNoA0ADQQNpAz8DQANoA0IDQwNpA0EDSANwA0oDSwNxA0kDRgNwA0gDSQNxA0cDSgN0A0wDTQN1A0sDUAN4A1IDUwN5A1EDTgN4A1ADUQN5A08DTAN0A04DTwN1A00DUgN8A1QDVQN9A1MDVAN8A1YDVwN9A1UDQgNsA0QDRQNtA0MDRANsA0YDRwNtA0UDXgOEA4YDhwOFA18DWQOBA1cDVgOAA1gDWAOAA1oDWwOBA1kDXgOGA4gDiQOHA18DPgNlA2YDWgOEA1wDXQOFA1sDYgOIA4oDigOJA2MDXAOEA14DXwOFA10DYgOKA4sDiwOKA2MDXgOIA2ADYQOJA18DYAOIA2IDYwOJA2EDPQNlAz4DPANlAz0DYgOLA2QDZAOLA2MDQQM/AxgDFwM/A0ADHwNIA0oDSwNJAyADHwNGA0gDSQNHAyADQwNBAxgDFwNAA0IDTQNLAyQDIwNKA0wDJwNQA1IDUwNRAygDJwNOA1ADUQNPAygDIwNMA04DTwNNAyQDKwNSA1QDVQNTAywDGwNCA0QDRQNDAxwDVwNVAywDKwNUA1YDGwNEA0YDRwNFAxwDLwNWA1gDWQNXAzADLwNYA1oDWwNZAzADMwNaA1wDXQNbAzQDMwNcA14DXwNdAzQDHwNKAyEDIgNLAyADIQNKAyMDJANLAyIDHQNGAx8DIANHAx4DGQNCAxsDHANDAxoDGwNGAx0DHgNHAxwDIwNOAyUDJgNPAyQDJwNSAykDKgNTAygDJQNOAycDKANPAyYDKQNSAysDLANTAyoDFwNCAxkDGgNDAxgDKwNWAy0DLgNXAywDLQNWAy8DMANXAy4DFgM/AxcDGAM/AxYDLwNaAzEDMgNbAzADMQNaAzMDNANbAzIDNwNeA2ADYQNfAzgDEwM9Az4DPgM9AxQDOwNiA2QDZANjAzsDNwNgA2IDYwNhAzgDEwM8Az0DPQM8AxQDMwNeAzUDNgNfAzQDEwM+AxUDFQM+AxQDNQNeAzcDOANfAzYDEgM8AxMDFAM8AxIDOQNiAzsDOwNjAzoDNwNiAzkDOgNjAzgDIgMgA/gC9wIfAyEDJAMiA/gC9wIhAyMD8wIdAx8DIAMeA/QC+wIjAyUDJgMkA/wC8wIbAx0DHgMcA/QC/wInAykDKgMoAwAD+wIlAycDKAMmA/wCHAMaA/AC7wIZAxsD/wIpAysDLAMqAwADAwMrAy0DLgMsAwQD7wIXAxkDGgMYA/ACMAMuAwQDAwMtAy8DBwMvAzEDMgMwAwgD7AIWAxcDGAMWA+wCBwMxAzMDNAMyAwgD9QIfA/cC+AIgA/YC8wIfA/UC9gIgA/QC9wIjA/kC+gIkA/gC/QInA/8CAAMoA/4C+wInA/0C/gIoA/wC+QIjA/sC/AIkA/oC/wIrAwEDAgMsAwADAQMrAwMDBAMsAwID8QIbA/MC9AIcA/IC7wIbA/EC8gIcA/ACAwMvAwUDBgMwAwQD7QIXA+8C8AIYA+4CCwMzAzUDNgM0AwwDBQMvAwcDCAMwAwYD6gITAxUDFQMUA+oC5wISAxMDFAMSA+cC7AIXA+0C7gIYA+wCCwM1AzcDOAM2AwwDBwMzAwkDCgM0AwgDDwM5AzsDOwM6AxADDwM3AzkDOgM4AxADCQMzAwsDDAM0AwoD6AITA+oC6gIUA+kC5wITA+gC6QIUA+cCCwM3Aw0DDgM4AwwDDwM7AxEDEQM7AxADDQM3Aw8DEAM4Aw4D+AL2AssCygL1AvcCygLzAvUC9gL0AssCzgL3AvkC+gL4As8C0gL9Av8CAAP+AtMC0gL7Av0C/gL8AtMCzgL5AvsC/AL6As8C1gL/AgEDAgMAA9cC1gIBAwMDBAMCA9cCxgLxAvMC9ALyAscCxgLvAvEC8gLwAscC2gIDAwUDBgMEA9sCwgLtAu8C8ALuAsMC2gIFAwcDCAMGA9sCwgLsAu0C7gLsAsMC3gIHAwkDCgMIA98C3gIJAwsDDAMKA98CygL3AswCzQL4AssCzAL3As4CzwL4As0CyALzAsoCywL0AskCzgL7AtAC0QL8As8C0gL/AtQC1QIAA9MC0AL7AtIC0wL8AtECxgLzAsgCyQL0AscC1AL/AtYC1wIAA9UC1gIDA9gC2QIEA9cCxALvAsYCxwLwAsUC2AIDA9oC2wIEA9kCxQLwAsMCwgLvAsQCvALoAuoC6gLpAr0CvALnAugC6QLnAr0C2gIHA9wC3QIIA9sC3AIHA94C3wIIA90CvwLrAuwCwALsAsICwwLsAsEC4gILAw0DDgMMA+MC4gINAw8DEAMOA+MC5gIPAxEDEQMQA+YCvwLsAsACwQLsAr8CuwLnArwCvQLnArsCvALqAr4CvgLqAr0C3gILA+AC4QIMA98C4AILA+IC4wIMA+EC5QIQA+MC4gIPA+QC5AIPA+YC5gIQA+UCnwLKAswCzQLLAqACnwLMAs4CzwLNAqACmwLIAsoCywLJApwCowLOAtAC0QLPAqQCpwLSAtQC1QLTAqgCowLQAtIC0wLRAqQCpwLUAtYC1wLVAqgCmwLGAsgCyQLHApwCqwLWAtgC2QLXAqwClwLEAsYCxwLFApgCqwLYAtoC2wLZAqwClwLCAsQCxQLDApgCrwLaAtwC3QLbArACkwLAAsICwwLBApQCrwLcAt4C3wLdArACjgK7ArwCvQK7Ao4CkwK/AsACwQK/ApQCnQLKAp8CoALLAp4CkQK8Ar4CvgK9ApECmwLKAp0CngLLApwCnwLOAqECogLPAqACpQLSAqcCqALTAqYCowLSAqUCpgLTAqQCoQLOAqMCpALPAqICqgLXAqgCpwLWAqkCqQLWAqsCrALXAqoCmQLGApsCnALHApoClwLGApkCmgLHApgCqwLaAq0CrgLbAqwClQLCApcCmALDApYCswLeAuAC4QLfArQCrQLaAq8CsALbAq4CkwLCApUClgLDApQCswLgAuIC4wLhArQCrwLeArECsgLfArACjgK8Ao8CkAK9Ao4CkgK/ApMClAK/ApICtwLiAuQC5QLjArgCjwK8ApECkQK9ApACsQLeArMCtALfArICtwLkAuYC5gLlArgCswLiArUCtgLjArQCuALjArYCtQLiArcCbwKdAp8CoAKeAnACbwKbAp0CngKcAnACcwKfAqECogKgAnQCdwKlAqcCqAKmAngCdwKjAqUCpgKkAngCcwKhAqMCpAKiAnQCewKnAqkCqgKoAnwCewKpAqsCrAKqAnwCawKZApsCnAKaAmwCawKXApkCmgKYAmwCfwKrAq0CrgKsAoACZwKVApcCmAKWAmgCfwKtAq8CsAKuAoACuQLmArgCtwLmArkClgKUAmgCZwKTApUCYQKOAo8CkAKOAmECuQLmAroCZAKSApMClAKSAmQCgwKvArECsgKwAoQCYQKPApECkQKQAmECYAKOAmECgwKxArMCtAKyAoQCbwKfAnECcgKgAnACdAKgAnICcQKfAnMCbQKbAm8CcAKcAm4CcwKjAnUCdgKkAnQCdwKnAnkCegKoAngCdQKjAncCeAKkAnYCeQKnAnsCfAKoAnoCawKbAm0CbgKcAmwCewKrAn0CfgKsAnwCaQKXAmsCbAKYAmoCfQKrAn8CgAKsAn4CZwKXAmkCagKYAmgCfwKvAoECggKwAoACaAKUAmYCZQKTAmcCZgKUAmQCZAKTAmUCgQKvAoMChAKwAoIChwKzArUCtgK0AogChwK1ArcCuAK2AogCYQKRAmICiwK3ArkCuQK4AowCgwKzAoUChgK0AoQCiwK5AroCugK5AowChQKzAocCiAK0AoYCYgKRAmMChwK3AokCigK4AogCiQK3AosCjAK4AooCcgJwAkQCQwJvAnECdAJyAkQCQwJxAnMCPwJtAm8CcAJuAkACRwJzAnUCdgJ0AkgCSwJ3AnkCegJ4AkwCeAJ2AkgCRwJ1AncCSwJ5AnsCfAJ6AkwCPwJrAm0CbgJsAkACTwJ7An0CfgJ8AlACOwJpAmsCbAJqAjwCTwJ9An8CgAJ+AlACOwJnAmkCagJoAjwCiwK6Ao0CjQK6AowCUwJ/AoECggKAAlQCNwJlAmcCaAJmAjgCNwJkAmUCZgJkAjgCUwKBAoMChAKCAlQCMQJhAmICYgJhAjICQQJvAkMCRAJwAkICPwJvAkECQgJwAkACQwJzAkUCRgJ0AkQCSQJ3AksCTAJ4AkoCRwJ3AkkCSgJ4AkgCSAJ0AkYCRQJzAkcCSwJ7Ak0CTgJ8AkwCTQJ7Ak8CUAJ8Ak4CPQJrAj8CQAJsAj4COwJrAj0CPgJsAjwCTwJ/AlECUgKAAlACPAJoAjoCOQJnAjsCVwKDAoUChgKEAlgCUQJ/AlMCVAKAAlICNwJnAjkCOgJoAjgCNgJkAjcCOAJkAjYCMAJhAjECMgJhAjACVwKFAocCiAKGAlgCUwKDAlUCVgKEAlQCMQJiAmMCYwJiAjICXwKLAo0CjQKMAl8CVQKDAlcCWAKEAlYCWwKHAokCigKIAlwCWwKJAosCjAKKAlwCVwKHAlkCWgKIAlgCMQJjAjMCMwJjAjICXQKLAl8CXwKMAl4CXAKIAloCWQKHAlsCWwKLAl0CXgKMAlwCEQJBAkMCRAJCAhICEQI/AkECQgJAAhICFQJDAkUCRgJEAhYCGQJJAksCTAJKAhoCSgJIAhoCGQJHAkkCFQJFAkcCSAJGAhYCHQJLAk0CTgJMAh4CHQJNAk8CUAJOAh4CQAI+Ag4CDQI9Aj8CPgI8Ag4CDQI7Aj0CCQI5AjsCPAI6AgoCIQJPAlECUgJQAiIC/AEwAjECMgIwAvwBCQI3AjkCOgI4AgoCIQJRAlMCVAJSAiICBgI2AjcCOAI2AgYCJQJTAlUCVgJUAiYCMwJjAjQC/AExAv0B/QEyAvwBJQJVAlcCWAJWAiYCEQJDAhMCFAJEAhICEwJDAhUCFgJEAhQCEgJAAhACDwI/AhECFQJHAhcCGAJIAhYCGQJLAhsCHAJMAhoCFwJHAhkCGgJIAhgCGwJLAh0CHgJMAhwCEAJAAg4CDQI/Ag8CHQJPAh8CIAJQAh4CDgI8AgwCCwI7Ag0CCQI7AgsCDAI8AgoCHwJPAiECIgJQAiACBwI3AgkCCgI4AggCIQJTAiMCJAJUAiICMwIyAv8B/gExAjMCIwJTAiUCJgJUAiQCCAI4AgYCBgI3AgcC/QExAv4B/wEyAv0BKQJXAlkCWgJYAioCLQJdAl8CXwJeAi4CXAJaAioCKQJZAlsCLQJbAl0CXgJcAi4CNAIzAv8B/gEzAjQCJQJXAicCKAJYAiYCxQH8Af0BJwJXAikCKgJYAigCLQJfAi8CLwJfAi4CxQH9Af4B/wH9AcUB3wERAhMCFAISAuAB3wETAhUCFgIUAuAB2wEPAhECEgIQAtwB4wEVAhcCGAIWAuQB5wEZAhsCHAIaAugB4wEXAhkCGgIYAuQB5wEbAh0CHgIcAugB6wEdAh8CIAIeAuwBEAIOAtwB2wENAg8CDgIMAtgB1wELAg0CDAIKAtgB1wEJAgsC6wEfAiECIgIgAuwBLAJcAioCKQJbAisCLgJcAiwCKwJbAi0C/gE0AgACAQI0Av8B0wEHAgkCCgIIAtQBAgI0AjUC7wEhAiMCJAIiAvAB7wEjAiUCJgIkAvABCAIGAtQB0wEGAgcCAgI0AgECAAI0AgICxQH+AcYBxgH/AcUB4AESAt4B3QERAt8B2wERAt0B3gESAtwB4gEWAuAB3wEVAuEB5QEZAucB6AEaAuYB4wEZAuUB5gEaAuQB4QEVAuMB5AEWAuIB5wEdAukB6gEeAugB2AEKAtYB1QEJAtcB6QEdAusB7AEeAuoB2QENAtsB3AEOAtoB2gEOAtgB1wENAtkB6wEhAu0B7gEiAuwB1gEKAtQB0wEJAtUBxwH+AQACAQL/AcgB8wElAicCKAImAvQB7QEhAu8B8AEiAu4BzwEFAgYCBgIFAtABxgH+AccByAH/AcYB0QEGAtMB1AEGAtIBKgIoAvQB8wEnAikCzwEGAtEB0gEGAtAB7wElAvEB8gEmAvABxwEAAgICAgIBAsgBkQHFAcYBzwEEAgUCBQIEAtAB+wEtAi8CLwIuAvsBywECAgMCAwICAswB8QElAvMB9AEmAvIBywEDAgQCBAIDAswB9wEpAisCLAIqAvgB9wErAi0CLgIsAvgBzQEEAs8B0AEEAs4BxwECAskBygECAsgBywEEAs0BzgEEAswByQECAssBzAECAsoBkQHGAccByAHGAZEB8wEpAvUB9gEqAvQB+QEtAvsB+wEuAvoBkgHIAZEBkQHHAZIB9QEpAvcB+AEqAvYBpgHdAd8B4AHeAacBpgHbAd0B3gHcAacBqgHfAeEB4gHgAasBrgHlAecB6AHmAa8BrgHjAeUB5gHkAa8B2AHWAZ8BngHVAdcBqgHhAeMB5AHiAasBsgHnAekB6gHoAbMBsgHpAesB7AHqAbMB9wEtAvkB+gEuAvgBogHZAdsB3AHaAaMB2gHYAaMBogHXAdkB1gHUAZ8BngHTAdUBkwHHAckBygHIAZMBtgHrAe0B7gHsAbcBkwHJAcsBzAHKAZMB1AHSAZsBmgHRAdMBtgHtAe8B8AHuAbcB0AHOAZcBlgHNAc8BmgHPAdEB0gHQAZsBlgHLAc0BzgHMAZcBkgHHAZMBkwHIAZIBugHvAfEB8gHwAbsBkwHLAZQBlQHMAZMB9AHyAbsBugHxAfMBlAHLAZYBlwHMAZUBpgHfAagBqQHgAacBqAHfAaoBqwHgAakBpAHbAaYBpwHcAaUBqgHjAawBrQHkAasBrgHnAbABsQHoAa8BrAHjAa4BrwHkAa0BsAHnAbIBswHoAbEBoQHYAZ8BngHXAaABsgHrAbQBtQHsAbMBogHbAaQBpQHcAaMBowHYAaEBoAHXAaIBtAHrAbYBtwHsAbUBnwHUAZ0BnAHTAZ4BlgHPAZgBmQHQAZcBnQHUAZsBmgHTAZwBmAHPAZoBmwHQAZkBtgHvAbgBuQHwAbcBuwHwAbkBuAHvAboBYgGTAZQBlQGTAWIBvgHzAfUB9gH0Ab8BYgGUAZYBlwGVAWIBvgH1AfcB+AH2Ab8BwgH5AfsB+wH6AcMBYQGTAWIBwgH3AfkB+gH4AcMBugHzAbwBvQH0AbsBYgGWAWMBYwGXAWIBvwH0Ab0BvAHzAb4BZAGWAZgBmQGXAWQBZAGYAZoBmwGZAWQBwgH7AcQBxAH7AcMBcwGmAagBqQGnAXQBcwGoAaoBqwGpAXQBbwGkAaYBpwGlAXABdwGqAawBrQGrAXgBewGuAbABsQGvAXwBdwGsAa4BrwGtAXgBewGwAbIBswGxAXwBfwGyAbQBtQGzAYABoQGfAWwBawGeAaABbwGiAaQBpQGjAXABawGgAaIBowGhAWwBfwG0AbYBtwG1AYABvgH3AcABwQH4Ab8BnwGdAWgBZwGcAZ4BZwGaAZwBnQGbAWgBwAH3AcIBwwH4AcEBYwGWAWQBZAGXAWMBuQG3AYQBgwG2AbgBuwG5AYQBgwG4AboBZgGbAWQBZAGaAWUBdAGnAXIBcQGmAXMBbwGmAXEBcgGnAXABcwGqAXUBdgGrAXQBeQGuAXsBfAGvAXoBegGvAXgBdwGuAXkBeAGrAXYBdQGqAXcBaQGeAWsBbAGfAWoBewGyAX0BfgGzAXwBfQGyAX8BgAGzAX4BbQGiAW8BcAGjAW4BbgGjAWwBawGiAW0BfwG2AYEBggG3AYABZwGeAWkBagGfAWgBvQG7AYgBhwG6AbwBZQGaAWcBaAGbAWYBgQG2AYMBhAG3AYIBhwG8Ab4BvwG9AYgBgwG6AYUBhgG7AYQBiAG7AYYBhQG6AYcBiwG+AcABwQG/AYwBiwHAAcIBwwHBAYwBjwHCAcQBxAHDAY8BhwG+AYkBigG/AYgBQAFxAXMBdAFyAUEBQAFvAXEBcgFwAUEBRAFzAXUBdgF0AUUBiQG+AYsBjAG/AYoBSAF5AXsBfAF6AUkBSAF3AXkBegF4AUkBeAF2AUUBRAF1AXcBfgF8AU0BTAF7AX0BgAF+AU0BTAF9AX8BOAFpAWsBbAFqATkBPAFtAW8BcAFuAT0BPAFrAW0BbgFsAT0BNAFkAWUBZgFkATUBUAF/AYEBggGAAVEBOAFnAWkBagFoATkBUAGBAYMBhAGCAVEBjgHDAYwBiwHCAY0BNAFlAWcBaAFmATUBjQHCAY8BjwHDAY4BVAGDAYUBhgGEAVUBiAGGAVUBVAGFAYcBQwF0AUEBQAFzAUIBQgFzAUQBRQF0AUMBPgFvAUABQQFwAT8BRAF3AUYBRwF4AUUBSAF7AUoBSwF8AUkBRgF3AUgBSQF4AUcBSgF7AUwBTQF8AUsBTAF/AU4BTwGAAU0BPAFvAT4BPwFwAT0BOgFrATwBPQFsATsBOAFrAToBOwFsATkBTgF/AVABUQGAAU8BOQFoATcBNgFnATgBUAGDAVIBUwGEAVEBMwFkATQBNQFkATMBNAFnATYBNwFoATUBUgGDAVQBVQGEAVMBWAGHAYkBigGIAVkBWAGJAYsBjAGKAVkBVAGHAVYBVwGIAVUBjgGMAV0BXAGLAY0BXAGNAY8BjwGOAV0BVgGHAVgBWQGIAVcBYAGPAZABFAFAAUIBQwFBARUBFAFCAUQBRQFDARUBEAE+AUABQQE/AREBGAFEAUYBRwFFARkBSwFJAR0BHAFIAUoBGAFGAUgBSQFHARkBHAFKAUwBTQFLAR0BIAFMAU4BTwFNASEBEAE8AT4BPwE9AREBDAE6ATwBPQE7AQ0BDAE4AToBOwE5AQ0BIAFOAVABUQFPASEBWAGLAVoBWwGMAVkBCAE2ATgBOQE3AQkBJAFQAVIBUwFRASUBCAE0ATYBNwE1AQkBWgGLAVwBXQGMAVsBXwGPAV0BXAGPAV4BJAFSAVQBVQFTASUBXgGPAWABYAGPAV8BBQEzATQBNQEzAQUBEgFAARQBFQFBARMBEAFAARIBEwFBAREBFAFEARYBFwFFARUBGgFIARwBHQFJARsBGAFIARoBGwFJARkBFgFEARgBGQFFARcBHAFMAR4BHwFNAR0BHgFMASABIQFNAR8BCgE4AQwBDQE5AQsBDwE9AQ0BDAE8AQ4BDgE8ARABEQE9AQ8BIAFQASIBIwFRASEBCAE4AQoBCwE5AQkBKAFUAVYBVwFVASkBIgFQASQBJQFRASMBBgE0AQgBCQE1AQcBKAFWAVgBWQFXASkBJwFVASUBJAFUASYBBQE0AQYBBwE1AQUBKQFVAScBJgFUASgBLAFYAVoBWwFZAS0BMAFcAV4BXwFdATEBMAFeAWABYAFfATEBLAFaAVwBXQFbAS0BKwFZASkBKAFYASoB5AASARQBFQETAeUA5AAQARIBEwERAeUA6AAUARYBFwEVAekA7AAaARwBHQEbAe0A7AAYARoBGwEZAe0A6AAWARgBGQEXAekA8AAcAR4BHwEdAfEA8AAeASABIQEfAfEA3AAKAQwBDQELAd0A4AAMAQ4BDwENAeEAEQEPAeEA4AAOARAB9AAgASIBIwEhAfUAKgFYASwBLQFZASsB3AAIAQoBCwEJAd0A9AAiASQBJQEjAfUAMgFgATEBMAFgATIBMQFdAS8BLgFcATABLAFcAS4BLwFdAS0B2AAGAQgBCQEHAdkAJwElAfkA+AAkASYB2AAFAQYBBwEFAdkAKQEnAfkA+AAmASgB5AAUAeYA5wAVAeUA5gAUAegA6QAVAecA7AAcAe4A7wAdAe0A6AAYAeoA6wAZAekA6gAYAewA7QAZAesA4gAQAeQA5QARAeMA7gAcAfAA8QAdAe8A8AAgAfIA8wAhAfEA3gAMAeAA4QANAd8A4AAQAeIA4wARAeEA3AAMAd4A3wANAd0A8gAgAfQA9QAhAfMA2gAIAdwA3QAJAdsA9AAkAfYA9wAlAfUA2AAIAdoA2wAJAdkA+QAlAfcA9gAkAfgAKwEpAf0A/AAoASoB1wAFAdgA2QAFAdcAMgExAQQBBAEwATIB/AAqASwBLQErAf0A+wApAfkA+AAoAfoAAAEuATABMQEvAQEBAAEsAS4BLwEtAQEB+gAoAfwA/QApAfsAuADkAOYA5wDlALkAuADmAOgA6QDnALkA7wDtAMEAwADsAO4AvADoAOoA6wDpAL0A7QDrAL0AvADqAOwA8QDvAMEAwADuAPAAtADiAOQA5QDjALUAxADwAPIA8wDxAMUAtADgAOIA4wDhALUAsADeAOAA4QDfALEAxADyAPQA9QDzAMUAsADcAN4A3wDdALEAAgEwAQQBBAExAQMByAD0APYA9wD1AMkArADaANwA3QDbAK0A/AAsAf4A/wAtAf0AAAEwAQIBAwExAQEB/gAsAQABAQEtAf8ArADYANoA2wDZAK0AyAD2APgA+QD3AMkAqQDXANgA2QDXAKkAuQDlALcAtgDkALgAuADoALoAuwDpALkAvgDsAMAAwQDtAL8AvwDtAL0AvADsAL4AtADkALYAtwDlALUAugDoALwAvQDpALsAwADwAMIAwwDxAMEAxQDxAMMAwgDwAMQAxAD0AMYAxwD1AMUAsgDgALQAtQDhALMAsQDdAK8ArgDcALAAsADgALIAswDhALEA+wD5AM0AzAD4APoAxgD0AMgAyQD1AMcArADcAK4ArwDdAK0AzAD6APwA/QD7AM0AqgDYAKwArQDZAKsAyAD4AMoAywD5AMkAqQDYAKoAqwDZAKkAzQD5AMsAygD4AMwA1AACAQQBBAEDAdUA0AD8AP4A/wD9ANEA1AAAAQIBAwEBAdUA0AD+AAABAQH/ANEAzAD8AM4AzwD9AM0A1AAEAdYA1gAEAdUAiwC4ALoAuwC5AIwAwQC/AJAAjwC+AMAAvwC9AJAAjwC8AL4AiwC6ALwAvQC7AIwAhwC2ALgAuQC3AIgAkwDAAMIAwwDBAJQAkwDCAMQAxQDDAJQAhwC0ALYAtwC1AIgAlwDEAMYAxwDFAJgAzgD8ANAA0QD9AM8AgwCyALQAtQCzAIQAgwCwALIAswCxAIQAlwDGAMgAyQDHAJgAfwCuALAAsQCvAIAAfwCsAK4ArwCtAIAA0gAAAdQA1QABAdMA0AAAAdIA0wABAdEAmwDIAMoAywDJAJwAewCqAKwArQCrAHwAewCpAKoAqwCpAHwAmwDKAMwAzQDLAJwAiQC4AIsAjAC5AIoAjwDAAJEAkgDBAJAAkAC9AI4AjQC8AI8AiwC8AI0AjgC9AIwAkQDAAJMAlADBAJIAhwC4AIkAigC5AIgAkwDEAJUAlgDFAJQAlQDEAJcAmADFAJYAhQC0AIcAiAC1AIYAhgC1AIQAgwC0AIUAgQCwAIMAhACxAIIAfwCwAIEAggCxAIAAlwDIAJkAmgDJAJgAfQCsAH8AgACtAH4AmQDIAJsAnADJAJoAewCsAH0AfgCtAHwApwDUANYA1gDVAKcAnwDMAM4AzwDNAKAAegCpAHsAfACpAHoAnwDOANAA0QDPAKAAmwDMAJ0AngDNAJwAowDSANQA1QDTAKQAowDQANIA0wDRAKQAnQDMAJ8AoADNAJ4ApQDUAKcApwDVAKYAowDUAKUApgDVAKQAkgCQAGUAZACPAJEAYACNAI8AkACOAGEAYACLAI0AjgCMAGEAlACSAGUAZACRAJMAXACJAIsAjACKAF0AlgCUAGkAaACTAJUAXACHAIkAigCIAF0AaACVAJcAmACWAGkAWACFAIcAiACGAFkAhgCEAFkAWACDAIUAnwDQAKEAogDRAKAAbACXAJkAmgCYAG0AoQDQAKMApADRAKIAVACBAIMAhACCAFUAVAB/AIEAggCAAFUAUAB9AH8AgAB+AFEATgB6AHsAfAB6AE4AbACZAJsAnACaAG0AUAB7AH0AfgB8AFEAeAClAKcApwCmAHgAYACPAGIAYwCQAGEAYgCPAGQAZQCQAGMAXgCLAGAAYQCMAF8AZACTAGYAZwCUAGUAZgCTAGgAaQCUAGcAXACLAF4AXwCMAF0AaACXAGoAawCYAGkAWgCHAFwAXQCIAFsAWACHAFoAWwCIAFkAagCXAGwAbQCYAGsAcACbAJ0AngCcAHEATgB7AE8ATwB8AE4AeACnAHkAVgCDAFgAWQCEAFcAVACDAFYAVwCEAFUAeACjAKUApgCkAHgAUAB/AFIAUwCAAFEAUgB/AFQAVQCAAFMATwB7AFAAUQB8AE8AcACdAJ8AoACeAHEAbwCcAG0AbACbAG4AbgCbAHAAcQCcAG8AdACfAKEAogCgAHUAdAChAKMApACiAHUAdgCjAHgAeACkAHcAKABOAE8AKABPAFAAUQBPACgAcACfAHIAcwCgAHEAdwCkAHUAdACjAHYAcgCfAHQAdQCgAHMAOQBgAGIAYwBhADoAOQBiAGQAZQBjADoAPQBkAGYAZwBlAD4APQBmAGgAaQBnAD4ANQBeAGAAYQBfADYANQBcAF4AXwBdADYAKgBQAFIAUwBRACoAawBpAEIAQQBoAGoAKgBSAFQAVQBTACoAMQBaAFwAXQBbADIAMQBYAFoAWwBZADIAQQBqAGwAbQBrAEIAKABQACkAKQBRACgALQBWAFgAWQBXAC4ALQBUAFYAVwBVAC4AeAB3AEwATAB2AHgAKQBQACoAKgBRACkAbwBtAEYARQBsAG4ATAB4AE0AcQBvAEYARQBuAHAANwBgADkAOgBhADgAOQBkADsAPABlADoAOwBkAD0APgBlADwANQBgADcAOABhADYAPQBoAD8AQABpAD4AdwB1AEwATAB0AHYAKgBUACsALABVACoAMwBcADUANgBdADQAPwBoAEEAQgBpAEAAMQBcADMANABdADIAMgBZADAALwBYADEALQBYAC8AMABZAC4AKwBUAC0ALgBVACwAQQBsAEMARABtAEIASQBwAHIAcwBxAEoARgBtAEQAQwBsAEUASQByAHQAdQBzAEoATAB1AEsASwB0AEwARQBwAEcASABxAEYARwBwAEkASgBxAEgASwB1AEoASQB0AEsADQAqACsALAAqAA0ADQArAC0ALgAsAA0AMgAwAA8ADwAvADEAFgA3ADkAOgA4ABcAGgA5ADsAPAA6ABsAGgA7AD0APgA8ABsAFgA1ADcAOAA2ABcADwAtAC8AMAAuAA8AHgA9AD8AQAA+AB8AJwBLAEwAHgA/AEEAQgBAAB8AEgAzADUANgA0ABMAEgAxADMANAAyABMADAAqAA0AIgBBAEMARABCACMADQAtAA4ADgAuAA0AJwBJAEsASwBKACcAIgBDAEUARgBEACMADgAtAA8ADwAuAA4AJQBFAEcASABGACUAJQBHAEkASgBIACUADwAxABAAEQAyAA8AFgA5ABgAGQA6ABcAGAA5ABoAGwA6ABkAGgA9ABwAHQA+ABsAHAA9AB4AHwA+AB0AFwA2ABUAFAA1ABYAEgA1ABQAFQA2ABMAHgBBACAAIQBCAB8AEAAxABIAEwAyABEAJgBJACcAJwBKACYAIABBACIAIwBCACEAJQBGACQAJABFACUAJQBJACYAJgBKACUAIgBFACQAJABGACMABQAWABgAGQAXAAUABQAYABoAGwAZAAUABwAaABwAHQAbAAcAAQAPABAAEQAPAAEABwAcAB4AHwAdAAcAAwAUABYAFwAVAAMAAwASABQAFQATAAMACQAeACAAIQAfAAkAAQAQABIAEwARAAEACwAkACUACQAgACIAIwAhAAkACwAiACQAJAAjAAsABAAWAAUABQAXAAQABQAaAAYABgAbAAUABgAaAAcABwAbAAYAAwAWAAQABAAXAAMABwAeAAgACAAfAAcACAAeAAkACQAfAAgAAgASAAMAAwATAAIAAQASAAIAAgATAAEAAAAPAAEACQAiAAoACgAjAAkACgAiAAsACwAjAAoA",eyes:[]}};function rs(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new be;c.morphTargetsRelative=a;let l=0;for(let A=0;A<i.length;++A){let h=i[A],u=0,f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,A),l+=p}}if(e){let A=0,h=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+A);A+=i[u].attributes.position.count}c.setIndex(h)}for(let A in r){let h=dg(r[A]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+A+" attribute."),null;c.setAttribute(A,h)}for(let A in o){let h=o[A][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[A]=[];for(let u=0;u<h;++u){let f=[];for(let w=0;w<o[A].length;++w)f.push(o[A][w][u]);let p=dg(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+A+" morphAttribute."),null;c.morphAttributes[A].push(p)}}}return c}function dg(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let A=i[l];if(t===void 0&&(t=A.array.constructor),t!==A.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=A.itemSize),e!==A.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=A.normalized),n!==A.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=A.isInterleavedBufferAttribute?Wn:A.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=A.count*e}let o=new t(r),a=new We(o,e,n),c=0;for(let l=0;l<i.length;++l){let A=i[l];if(A.isInterleavedBufferAttribute){let h=c/e;for(let u=0,f=A.count;u<f;u++)for(let p=0;p<e;p++){let w=A.getComponent(u,p);a.setComponent(u+h,p,w)}}else o.set(A.array,c);c+=A.count*e}return s!==void 0&&(a.gpuType=s),a}var $v=new Float64Array(1),RS=new Int32Array($v.buffer);var tB=(i,t,e)=>i+(t-i)*e,pg=(i,t,e)=>Math.max(t,Math.min(e,i)),gg=.15,mg=.115,yo=128,So=8,QA="vec3 misty(vec3 p, float t) { float a = sin(p.x * .31 + 1.7 * sin(p.z * .43 + t * .06) + t * .05), b = sin(p.z * .8 - p.x * .22 + 1.3 * sin(p.x * .5 - t * .07)); return mix(vec3(.225, .165, .27), vec3(.62, .35, .30), clamp(.45 + .3 * a + .2 * b, 0., 1.)); }",eB=[[9,"#6f7d93"],[2,"#d6c8ae","#6f7d93",1],[14,"#4c6c80","#557689",3],[1,"#d9a552"],[3,"#94525c"],[13,"#74506a","#7e5972",3],[2,"#d6c8ae","#a45c4e",2],[10,"#5b5a86"],[1,"#7fa39a"],[15,"#41728a","#4a7d93",3],[2,"#c98a4e","#8c4a55",1],[16,"#5f4c7c","#69568a",3],[40,"#4b4f80"]];function nB(){let i=new Uint8Array(yo*So*4),t=new bt,e=0;for(let[s,r,o,a]of eB)for(let c=0;c<s&&e<yo;c++,e++)for(let l=0;l<So;l++){let A=a===1?(l+c)%2:a===2?c===s>>1?l%4!==1:l%4===3:a===3?c%4===1&&l%4===(c>>2)%2*2:0;t.set(A?o:r).convertLinearToSRGB(),t.set(A?o:r);let h=((yo-1-e)*So+l)*4;i[h]=t.r**(1/2.2)*255,i[h+1]=t.g**(1/2.2)*255,i[h+2]=t.b**(1/2.2)*255,i[h+3]=255}let n=new hr(i,So,yo);return n.wrapS=n.wrapT=eo,n.magFilter=en,n.minFilter=Cs,n.generateMipmaps=!0,n.needsUpdate=!0,n}function wg({scene:i,day:t,now:e,edges:n,ground:s,hash:r,noise:o,GAP:a,coarse:c,pillars:l,reach:A=56}){let h=[],u=[],f=[],p=[],w=[],g=c?4:6,d=c?.36:.2,E=-11.6,M=(U,V)=>2.4*o(U*.11+3,V<-a/2?2:7)+.5*o(U*.43,V<-a/2?5:11),x=0;function y(U,V,P,O,G,K=0,it=1,ct=3,dt=1){V<-10.4&&(V=-11,ct&=1);let k=c?[0,.4]:[0,.12,.5],st=U-V,pt=Math.max(1,Math.round((st-P*2)/(d*it*dt))),Dt=[];for(let gt of k)ct&1&&Dt.push(U-P*gt);for(let gt=0;gt<=pt;gt++)Dt.push(tB(ct&1?U-P:U,ct&2?V+P:V,gt/pt));if(ct&2)for(let gt=k.length;gt--;)Dt.push(V+P*k[gt]);let nt=Dt.length-1,Lt=h.length/3,ue=it>1.5?3:g;for(let gt=0;gt<=nt;gt++){let jt=Dt[gt],[Ht,$t,He,Te,ln,Ee,In,Ve]=G(jt,O),rn=Math.min(ct&1?(U-jt)/P:9,ct&2?(jt-V)/P:9),Cn=P*(rn<1?Math.sqrt(Math.max(.02,1-(1-rn)**2)):1),Tn=rn<1?1-rn:0,Q=U-jt<jt-V?Tn:-Tn,Le=M(He+ln*Ht,Te);for(let fe=0;fe<=ue;fe++){let re=(fe/ue-.5)*3.7,ht=Math.sin(re),Re=Math.cos(re),Ut=Ht+ht*Cn,ee=$t+Re*Cn*.92,b=Math.hypot(1,Q);h.push(He+ln*Ut+In*ee,jt,Te+Ee*Ut+Ve*ee),u.push((ln*ht+In*Re)/b,Q/b,(Ee*ht+Ve*Re)/b),f.push(re*P/gg,(jt-1.9+Le+x)/mg),p.push(pg((.42+.58*Math.max(0,Re))*(1-K),0,1))}}for(let gt=0;gt<nt;gt++)for(let jt=0;jt<ue;jt++){let Ht=Lt+gt*(ue+1)+jt,$t=Ht+ue+1;w.push(Ht,Ht+1,$t,Ht+1,$t+1,$t)}}let v=[],m=(U,V,P,O,G)=>v.push([U,V,P,O,G]);function B(U){let V=U?-1:1,P=ct=>(n(ct-.7)[U]+n(ct)[U]+n(ct+.7)[U])/3,O=U?31:77,G=-A,K=0,it=-1;for(;G<A;){let ct=Math.abs(G),dt=ct>26?2.6:ct>15?1.5:1,k=Q=>r(K*1.7+O,Q),st=(.8+k(1)*.75)*(dt>2?2.2:dt),pt=(P(G+.8)-P(G))/.8,Dt=st/Math.hypot(1,pt),nt=G+Dt/2;G+=Dt,K++;let Lt=P(nt),ue=(P(nt+.4)-P(nt-.4))/.8,gt=Math.hypot(1,ue),jt=V/gt,Ht=V*ue/gt,$t=V*ue/gt,He=-V/gt,Te=Q=>s(nt+jt*Q-$t*.6,Lt+Ht*Q-He*.6),ln=Math.min(Te(0),Te(-st*.5),Te(st*.5))-.2,Ee=[nt,Lt,jt,Ht,$t,He],In=ct<3.4,Ve=k(2)<.4?0:k(2)<.68?1:k(2)<.86?2:3;Ve===it&&(Ve=(Ve+1)%4),it=Ve,x=(k(30)-.5)*.5+(k(31)<.16?.8:0);let rn=(Q,Le,fe,re,ht,Re)=>{let Ut=k(5)*6.28,ee=(Re===1?3.3:2.3)*(.85+k(6)*.4)*Math.max(1,re*.9),b=6.283/ee,C=(z,rt)=>[z,rt,...Ee];if(Re===0)for(let z of[0,1])y(Q-z*.1,Le+k(7+z)*.5,re*.31,Ee,rt=>{let $=Math.sin(rt*b+Ut+z*3.1416);return C(re*.27*$/Math.sqrt(.3+.7*$*$),fe+re*.17*Math.cos(rt*b+Ut+z*3.1416))},ht,dt);else if(Re===1)for(let z of[0,1,2])y(Q-z*.07,Le+k(7+z)*.6,re*.25,Ee,rt=>{let $=rt*b+Ut+z*2.0944;return C(re*.33*Math.sin($),fe+re*.13*Math.sin(2*$))},ht,dt);else if(Re===2)for(let z of[-1,0,1])y(Q-Math.abs(z)*.08,Le+k(9+z)*.7,re*.2,Ee,rt=>C(re*(.32*z+.12*Math.sin(rt*b+Ut)),fe+(z?0:.05)),ht,dt,3,1.5);else for(let z of[-1,1])y(Q,Le+k(9+z)*.4,re*.26,Ee,()=>C(re*.25*z,fe-.04),ht,dt,3,4)};rn(ln,E,-.2+k(3)*.16,st*1.08,.1,Ve);{let Q=h.length/3;for(let Le of[0,1])for(let fe of[-.62,.62]){let re=Le?E:Te(fe*st)-.03;h.push(nt+jt*fe*st-$t*.42,re,Lt+Ht*fe*st-He*.42),u.push($t,0,He),f.push(fe*st/gg,(re-1.9+M(nt,Lt)+x)/mg),p.push(.16)}w.push(Q,Q+1,Q+2,Q+1,Q+3,Q+2)}if(dt>2)continue;let Cn=k(11),Tn=In?3:0;if(Cn<.36){let Q=ln-1.1-Tn-k(12)*4.6,Le=.5+k(13)*.42,fe=st*(.85+k(14)*.3);if(rn(Q,E,Le-.12,fe,0,(Ve+1+(k(15)*2|0))%4),m(nt+$t*(Le-.1),Q,Lt+He*(Le-.1),fe*.56,U),k(16)<.5){let re=Q-1.2-k(17)*2,ht=Le+.55,Re=fe*.8,Ut=Ee.slice();Ee[0]+=jt*st*.4,Ee[1]+=Ht*st*.4,rn(re,E,ht,Re,0,Ve),m(Ee[0]+$t*ht,re,Ee[1]+He*ht,Re*.56,U),Ee.splice(0,6,...Ut)}}else if(Cn<.6&&!In){let Q=ln-1.3-k(12)*4.2;if(rn(ln-.15,Q,.2+k(13)*.2,st*.9,0,(Ve+1)%4),!c||k(18)<.5)for(let Le=0;Le<2;Le++){let fe=.8+k(19+Le)*1.7,re=k(22+Le)*6,ht=(Le-.5)*st*.4;y(Q+.5,Q-fe,.034,Ee,Re=>{let Ut=pg((Q+.5-Re)/(fe+.5),0,1);return[ht+Math.sin(Ut*7+re)*.13*Ut,.42+Math.cos(Ut*6+re)*.11*Ut,...Ee]},0,.7)}}}}B(0),B(1);let D=()=>{let U=new be;U.setAttribute("position",new Xt(h,3)),U.setAttribute("normal",new Xt(u,3)),U.setAttribute("uv",new Xt(f,2)),U.setAttribute("ao",new Xt(p,1)),U.setIndex(w.slice());for(let V of[h,u,f,p,w])V.length=0;return U},_=new pr({map:nB()});_.onBeforeCompile=U=>{U.uniforms.day=t,U.uniforms.now=e,U.vertexShader=`attribute float ao; varying float vA; varying vec3 kP;
`+U.vertexShader.replace("#include <uv_vertex>",`vMapUv = uv * vec2(${(1/So).toFixed(4)}, ${(1/yo).toFixed(6)}); vA = ao;`).replace("#include <project_vertex>",`#include <project_vertex>
kP = (modelMatrix * vec4(transformed, 1.)).xyz;`),U.fragmentShader=`uniform float day, now; varying float vA; varying vec3 kP; ${QA}
`+U.fragmentShader.replace("#include <color_fragment>",`
      { vec2 p = vMapUv * vec2(${So}., ${yo}.); vec2 w = fwidth(p); float f = 1. - smoothstep(.3, .85, max(w.x, w.y)); float x = abs(fract(p.x) - .5), v = fract(p.y - x * 1.1), st = sqrt(sin(3.1416 * v)) * smoothstep(0., .13, x) * smoothstep(.5, .37, x); diffuseColor.rgb *= vA * mix(.86, .42 + .72 * st, f); }`).replace("#include <opaque_fragment>",`{ float h = smoothstep(-1.5, -10.6, kP.y); outgoingLight = mix(outgoingLight, misty(kP, now) * day, h * (.35 + .65 * h)); }
#include <opaque_fragment>`)};let I=new kt(D(),_);I.receiveShadow=!0,I.frustumCulled=!1,i.add(I);for(let[U,V,P,O]of l){x=r(U,9)*3;let G=5,K=(r(U,V)<.5?-1:1)*.46,it=r(V,U)*6;for(let ct=0;ct<G;ct++){let dt=[];y(P-.1,-11,O*.6,dt,k=>{let st=O*(.52+(P-k)*.04),pt=it+ct/G*6.283+(P-k)*K,Dt=Math.cos(pt),nt=Math.sin(pt);return[0,st,U,V,-nt,Dt,Dt,nt]},0,1,1)}}let R=new kt(D(),_);R.receiveShadow=!0,R.castShadow=!c,R.frustumCulled=!1,i.add(R);let T=new kt(new ni(2*A+30,a+14).rotateX(-Math.PI/2),new On({fog:!1,uniforms:{day:t,now:e},vertexShader:"varying vec3 p; void main() { vec4 w = modelMatrix * vec4(position, 1.); p = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform float day, now; varying vec3 p; ${QA}
void main() { gl_FragColor = vec4(misty(p, now) * day, 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));T.position.set(0,-10.8,-a/2),i.add(T);let H=new ui([[.74,-.3],[1.02,-.24],[1.08,-.08],[.96,.08],[.6,.2],[0,.25]].map(([U,V])=>new Et(U,V)),c?8:12);return{mesh:I,ropes:R,snow:rs(v.map(([U,V,P,O,G])=>H.clone().applyMatrix4(new Be().makeRotationY(U*3).scale(new L(O,.55+O*.5,O*.9)).setPosition(U,V+.03,P)))),count:I.geometry.index.count/3}}var zn=new URLSearchParams(location.search),Ie=i=>document.querySelector(i),Y=(i,t,e)=>new L(i,t,e),et=Na.clamp,Pt=Na.lerp,le=i=>i*i*(3-2*i),Eg=7,js=()=>(Eg=Eg*16807%2147483647)/2147483647,Ge=matchMedia("(pointer:coarse)").matches,Kt=zn.has("quest")||/OculusBrowser/.test(navigator.userAgent)&&/\bQuest\b(?! *(2|3|Pro))/.test(navigator.userAgent),Ce=(i,t)=>Kt?t:i,Fe=i=>{if(!Kt)return new Ea(i);let{roughness:t,metalness:e,...n}=i;return new pr(n)},me=new TA({antialias:!0});me.setPixelRatio(Math.min(devicePixelRatio,Ge?1.6:2));me.shadowMap.enabled=!Kt;me.xr.setFramebufferScaleFactor(Ce(1,.9));me.xr.setFoveation(Ce(.6,1));me.shadowMap.type=gr;me.toneMapping=Da;me.toneMappingExposure=1.05;me.xr.enabled=!0;Kt&&(me.debug.checkShaderErrors=!1);document.body.prepend(me.domElement);var sc=me.domElement,se=new ha,jg=new bt("#c39f8c");se.fog=new Aa(jg,24,120);var Ae=new de,Ft=new Nn(66,1,.05,400);Ft.rotation.order="YXZ";Ae.add(Ft);se.add(Ae);var ls=.17,Ss=.125,sn=2.3,he=2.1,os=2.3,Xs=1.75,KA=.3,bn=[],Yt=Object.fromEntries(Object.entries({red:"#a83329",rust:"#c06a45",oat:"#e6d6b8",navy:"#27475a",must:"#dba33a",teal:"#2a8f9e",jade:"#a9c79f",blue:"#4468a8",brown:"#5b3d2c"}).map(([i,t])=>[i,new bt(t)])),eh=(i,t,e)=>new An().setFromRotationMatrix(new Be().makeBasis(i,t,e)),iB=(i,t,e)=>i===0?Math.abs(t)<.85&&e<2.1||Math.abs(Math.abs(t)-1.55)<.4&&e>.85&&e<1.75:i===2?Math.abs(t+.1)<.62&&e>.95&&e<1.75:Math.abs(t)<.75&&e>.85&&e<1.75,sB=(i,t)=>i===3||i===13?Yt.navy:i>5&&i<11&&((t+60)%6===Math.abs(i-8)||(t+60)%6===(6-Math.abs(i-8))%6)?Yt.red:(i===4||i===12)&&t%2?Yt.must:Yt.oat;{let i=Y(0,1,0),t=[[Y(1,0,0),Y(0,0,1),sn,he],[Y(0,0,-1),Y(1,0,0),he,sn],[Y(-1,0,0),Y(0,0,-1),sn,he],[Y(0,0,1),Y(-1,0,0),he,sn]],e=(c,l,A,h)=>bn.push({p:c,q:l,c:A,o:h,a:Math.atan2(c.x,c.z)});t.forEach(([c,l,A,h],u)=>{let f=eh(c,i,l),p=Math.round(A*2/ls),w=u%2?os+Xs:os;for(let g=0;(g+.5)*Ss<w;g++)for(let d=0;d<p;d++){let E=(d+.5)/p*2*A-A,M=(g+.5)*Ss;iB(u,E,M)||M>os&&Math.abs(E)>he*(1-(M-os)/Xs)||e(c.clone().multiplyScalar(E).addScaledVector(l,h).setY(M),f,M>os?g%4===0?Yt.navy:Yt.oat:u===2&&E<.3&&E>-1.25&&g>3&&g<14?Yt.oat:sB(g,d-(p>>1)),M)}});let n=he+KA,s=Xs*n/he,r=Math.hypot(n,s),o=Math.round(r/Ss),a=Math.round((sn+KA)*2/ls);for(let c of[1,-1]){let l=Y(0,-s,c*n).normalize(),A=Y(0,n,c*s).normalize(),h=eh(Y(c,0,0),l.clone().negate(),A);for(let u=0;u<o;u++)for(let f=0;f<a;f++){let p=(u+.5)*Ss,w=Y(0,os+Xs+.1,0).addScaledVector(l,p);w.x=((f+.5)/a-.5)*2*(sn+KA),e(w,h,u%7===5?Yt.oat:u%7===2&&f%2?Yt.rust:Yt.red,w.y+.35)}}bn.sort((c,l)=>Math.round(l.o/Ss)-Math.round(c.o/Ss)||c.a-l.a)}var ke=bn.length,Dn=24,Ro=Math.floor(ke/Dn),Lo=Ss*.98,rB=Ro*Lo,Zt=rB*.68,$g=.7,Mt=-Zt-5.4,Go=.12,of=20,Mg=.055,zi=i=>{let t=et((.1-i)/(Zt+.2),0,1);return .15-1.12*4*t*(1-t)-.1*et((i-.1)/.5,0,1)},nh=Array.from({length:ke},()=>({p:Y(0,0,0),q:new An})),Jt=[],tm=[];{let i=-ls*.4,t=0;for(let e of[.5,1.05,1.5])i+=Math.cos(e)*ls,t+=Math.sin(e)*ls,tm.push([e,i,t])}var qe=0,LA=Y(0,0,0),xg=Y(0,0,0),af=Y(0,0,0);function vg(i){let t=Jt[Jt.length-1],e=t?et(t.h+et(i-t.h,-Mg,Mg),-1.25,1.25):0,n=t?t.x-Math.sin(e)*Lo:0,s=t?t.z-Math.cos(e)*Lo:$g-Lo/2,r=Jt.length;Jt.push({x:n,z:s,h:e});let o=zi(s),a=.02,c=(zi(s-a)-zi(s+a))/(2*a)*Math.cos(e),l=Math.cos(e),A=-Math.sin(e),h=18,u=3;af.set(-Math.sin(e),c,-Math.cos(e)).normalize();for(let f=0;f<Dn;f++){let p=r%2?Dn-1-f:f,w=nh[r*Dn+f],g,d=0;if(p>=u&&p<u+h)g=(p-u-h/2+.5)*ls,LA.set(l,0,A);else{let E=p<u?-1:1,M=p<u?u-p:p-u-h+1,x=tm[M-1],y=le(et((r-1)/9,0,1)),v=[x[0]*y,Pt((M-.5)*ls,x[1],y),x[2]*y];g=E*(h/2*ls+v[1]),d=v[2],LA.set(l*Math.cos(v[0]),E*Math.sin(v[0]),A*Math.cos(v[0])).normalize()}w.p.set(n+l*g,o+d,s+A*g),xg.crossVectors(LA,af).normalize(),w.q.copy(eh(LA,af,xg))}}for(let i of bn)i.p.z+=Mt,i.p.y+=Go;function oB(){let i=[-1,1].map(o=>{let a=new Ne(1,Ge?5:6,Ge?4:5);return a.scale(.056,.105,.046),a.rotateZ(-o*.5),a.translate(o*.042,0,0),a}),t=[],e=[],n=[],s=0;for(let o of i){t.push(...o.attributes.position.array),e.push(...o.attributes.normal.array);for(let a of o.index.array)n.push(a+s);s+=o.attributes.position.count}let r=new be;return r.setAttribute("position",new Xt(t,3)),r.setAttribute("normal",new Xt(e,3)),r.setIndex(n),r}var em=i=>{Kt||(i.vertexShader=`varying vec3 vY;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vY = position;`),i.fragmentShader=`varying vec3 vY;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  { float n = 1. - smoothstep(1.2, 3.6, length(vViewPosition)); if (n > 0.) { float s = vY.x < 0. ? -1. : 1.; vec2 p = vec2(vY.x - s * .042, vY.y); float u = p.x * .8776 - s * p.y * .4794, v = s * p.x * .4794 + p.y * .8776, w = sin(v * 200. + s * (u * 95. + vY.z * 40.)); diffuseColor.rgb *= 1. - n * (.05 + .17 * smoothstep(.1, -.95, w)); } }`))},fs=Fe({roughness:1});fs.onBeforeCompile=i=>{em(i),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`float rim=pow(1.-abs(dot(normalize(normal),normalize(vViewPosition))),2.);outgoingLight+=diffuseColor.rgb*rim*.38;
#include <opaque_fragment>`)};var rc=Fe({roughness:1});rc.onBeforeCompile=i=>{em(i),Kt&&(i.vertexShader=i.vertexShader.replace("#include <beginnormal_vertex>",`mat4 mi = modelViewMatrix * instanceMatrix; float behind = step(0., dot(mi[2].xyz, mi[3].xyz));
#include <beginnormal_vertex>
objectNormal.xy *= 1. - 2. * behind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.z *= 1. - 2. * behind;`)),i.vertexShader=`varying float vIn;
`+i.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
  { vec4 w = modelMatrix * instanceMatrix * vec4(transformed, 1.); float z = abs(w.z - (${Mt.toFixed(3)}));
    float roof = ${(Go+os+Xs+.1).toFixed(3)} - ${(Xs/he).toFixed(4)} * z - w.y; vIn = smoothstep(${Ce("-.015, .025","-.07, -.06")}, min(min(${sn.toFixed(3)} - abs(w.x), ${he.toFixed(3)} - z), roof * .75)) * step(.1, w.y);
    vec2 c = vec2(HWX, HDX) - abs(cameraPosition.xz - vec2(0., HZX)); vIn = max(vIn, smoothstep(-.1, .5, min(c.x, c.y)) * step(max(abs(w.x) - HWX, z - HDX), .4) * step(.1, w.y)); }`.replace(/HWX/g,sn.toFixed(3)).replace(/HDX/g,he.toFixed(3)).replace(/HZX/g,`(${Mt.toFixed(3)})`)),i.fragmentShader=`varying float vIn;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  { ${Ce("","float inn = gl_FrontFacing ? 0. : vIn;")} float red = smoothstep(1.5, 3., diffuseColor.r / max(diffuseColor.g, .001)) * ${Ce("vIn","inn")}; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.115, .05, .05) + diffuseColor.rgb * vec3(.1, .2, .2), red); ${Kt?"diffuseColor.rgb *= 1. - .25 * inn;":""} }`).replace("#include <opaque_fragment>",`float rim=pow(1.-abs(dot(normalize(normal),normalize(vViewPosition))),2.);outgoingLight+=diffuseColor.rgb*rim*.38;
#include <opaque_fragment>`)};var Xe=new xn(oB(),rc,ke);Xe.castShadow=Xe.receiveShadow=!0;Xe.frustumCulled=!1;se.add(Xe);bn.forEach((i,t)=>Xe.setColorAt(t,i.c.clone().multiplyScalar(.9+js()*.2)));var Is=(i,t)=>{let e=[],n=[],s=0,r=[];for(let a of[-1,1]){let c=new Ne(1,i,t);c.scale(.056,.105,.046),c.rotateZ(-a*.5),c.translate(a*.042,0,0),e.push(...c.attributes.position.array),r.push(...c.attributes.normal.array);for(let l of c.index.array)n.push(l+s);s+=c.attributes.position.count}let o=new be;return o.setAttribute("position",new Xt(e,3)),o.setAttribute("normal",new Xt(r,3)),o.setIndex(n),o},nm=(i=5)=>{let t=[],e=[],n=[],s=Y(0,0,0),r=Y(0,0,1);[-1,1].forEach((a,c)=>{for(let l=0;l<=i;l++){let A=l/i*6.2832,h=l<i?Math.sin(A):0,u=l<i?Math.cos(A):0,f=l<i?0:1;s.set(h*.062,u*.106,f*.042).applyAxisAngle(r,-a*.5),t.push(s.x+a*.042,s.y,s.z),s.set(h*.85,u*.5,f?1:.5).applyAxisAngle(r,-a*.5).normalize(),e.push(s.x,s.y,s.z),l<i&&n.push(c*(i+1)+(l+1)%i,c*(i+1)+l,c*(i+1)+i)}});let o=new be;return o.setAttribute("position",new Xt(t,3)),o.setAttribute("normal",new Xt(e,3)),o.setIndex(n),o};Kt&&(rc.side=fs.side=hn,Xe.geometry=nm());var Si=0,_r=null,Ho=null,Fn=[];function dh(){var t;if(Si)return;if(Si=1,vf&&(vf.visible=!1),Kt){for(let e of Fn)e.geometry=nm(e.userData.toy?3:4);return}_r=new xn(Xe.geometry,rc,ke),Ho=new xn(Is(4,2),rc,ke);for(let e of[_r,Ho])e.setColorAt(0,new bt),e.castShadow=e.receiveShadow=!0,e.frustumCulled=!1,e.instanceMatrix.setUsage(CA),se.add(e);Xe.visible=!1;let i=Is(4,3);for(let e of Fn)e.geometry=i,e.castShadow=!1;kf.forEach((e,n)=>{e.geometry=WA(!!n,6),e.castShadow=!1}),ai.shadow.mapSize.setScalar(768),(t=ai.shadow.map)==null||t.dispose(),ai.shadow.map=null,ph=null}var ph=!1,HA=new L;function aB(){let i=Xe.instanceMatrix.array,t=Xe.instanceColor.array,e=(o,a,c)=>{o.instanceMatrix.array.set(i.subarray(c*16,c*16+16),a*16),o.instanceColor.array.set(t.subarray(c*3,c*3+3),a*3)},n=0,s=0,r=ic?5:12;Ft.getWorldPosition(HA);for(let o=0;o<ke;o++){let a=o*16;if(Math.abs(i[a])+Math.abs(i[a+1])+Math.abs(i[a+2])<.01)continue;(i[a+12]-HA.x)**2+(i[a+13]-HA.y)**2+(i[a+14]-HA.z)**2<r?e(_r,n++,o):e(Ho,s++,o)}_r.count=n,Ho.count=s;for(let o of[_r,Ho])for(let[a,c]of[[o.instanceMatrix,16],[o.instanceColor,3]])a.clearUpdateRanges(),o.count&&a.addUpdateRange(0,o.count*c),a.needsUpdate=!0;ph=!0}var Se=300,je=new Be,ie=Y(),ge=Y(),UA=Y(1,1,1),gi=Y(),on=new An,ds=Y(0,1,0),ih=Y(),sh=Y();function im(i,t,e,n,s,r,o){let a=1-s;r.set(0,0,0).addScaledVector(i,a*a*a).addScaledVector(t,3*a*a*s).addScaledVector(e,3*a*s*s).addScaledVector(n,s*s*s),o.set(0,0,0).addScaledVector(i,-a*a).addScaledVector(t,a*a-2*a*s).addScaledVector(e,2*a*s-s*s).addScaledVector(n,s*s).normalize()}var OS=Y(0,0,0);function Bg(i,t,e){im(i.p,ih,sh,t.p,e,ie,ge),e<.5?ie.lerp(i.p,.75):ie.lerp(t.p,.85);let n=le(et(Math.min(e,1-e)/.035,0,1));on.setFromUnitVectors(ds,ge),on.slerpQuaternions(e<.5?i.q:t.q,on,n),je.compose(ie,on,gi.setScalar(Math.max(1e-4,1-n)))}var sm=(()=>{let i=bn.map(n=>n.o),t=new Float32Array(ke),e=90;for(let n=0;n<ke;n++){let s=0,r=0;for(let o=-e;o<=e;o+=6)s+=i[et(n+o,0,ke-1)],r++;t[n]=s/r}return t})();function xf(i,t){i=et(i,0,ke-1);let e=sm[i|0],n=le(et((e-os)/.5,0,1)),s=Math.sin(i*.0042);return t.set(Pt(-1.6+.42*s,1.15*s,n),e+Go+.04,Mt+he*(1-Math.max(0,e-.3-os)/Xs)+.14+KA*n)}function Cg(i,t){let e=Jt.length-1;if(e<0)return t.copy(Em);i=et(i,0,e);let n=Jt[i|0],s=Jt[Math.min(e,(i|0)+1)],r=i%1,o=Pt(n.z,s.z,r);return t.set(Pt(n.x,s.x,r)+.3*Math.sin(i*.45),zi(o)+.1,o)}var ot={F1:0,F2:0,held:!1,rate:0,limit:ke},_s=Ce(Ge?300:420,110),Bi=Ce(Ge?6:8,5),rh=new be;{let i=[];for(let t=0;t<_s;t++)for(let e=0;e<Bi;e++){let n=t*Bi+e,s=t*Bi+(e+1)%Bi;i.push(n,n+Bi,s,s,n+Bi,s+Bi)}for(let t of["position","normal","color"])rh.setAttribute(t,new Xt(new Float32Array((_s+1)*Bi*3),3).setUsage(CA));rh.setIndex(i)}var rm=Fe({roughness:1,vertexColors:!0});rm.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*.32;
#include <opaque_fragment>`)};var er=new kt(rh,rm);er.frustumCulled=!1;er.visible=!1;se.add(er);var _o=Array.from({length:_s+1},()=>Y(0,0,0)),GS=Array.from({length:_s+1},()=>Y(0,0,0)),kS=new bt("#fff"),NA=new bt,Gi=Y(0,0,0),Va=Y(0,0,0),Ja=Y(),Ya=Y();function cB(i,t,e,n,s){let r=Math.max(0,i-Se),o=Math.min(n-1,i);if(er.visible=o>r+2,!er.visible)return;for(let c=0;c<=_s;c++){let l=et((i-Pt(r,o,c/_s))/Se,0,1),A=Math.sin(Math.PI*l);im(t,ih,sh,e,l,_o[c],ge),_o[c].y+=(Math.sin(l*5-s*1.1)*.05-.22*A)*A,_o[c].x+=Math.sin(l*4+s*.8)*.06*A}let a=rh.attributes;Gi.set(0,1,0);for(let c=0;c<=_s;c++){ge.subVectors(_o[Math.min(_s,c+1)],_o[Math.max(0,c-1)]).normalize(),Gi.addScaledVector(ge,-Gi.dot(ge)),Gi.lengthSq()<1e-4&&Gi.set(ge.y,-ge.x,.01),Gi.normalize(),Va.crossVectors(ge,Gi),Xe.getColorAt(Math.round(Pt(r,o,c/_s)),NA);for(let l=0;l<Bi;l++){let A=l/Bi*6.283+c*.42,h=Math.abs(Math.cos(l/Bi*6.283)),u=.03+.024*h,f=.5+.5*h,p=c*Bi+l,w=Math.cos(A),g=Math.sin(A);ie.copy(_o[c]).addScaledVector(Gi,w*u).addScaledVector(Va,g*u),a.position.setXYZ(p,ie.x,ie.y,ie.z),a.normal.setXYZ(p,Gi.x*w+Va.x*g,Gi.y*w+Va.y*g,Gi.z*w+Va.z*g),a.color.setXYZ(p,NA.r*f,NA.g*f,NA.b*f)}}a.position.needsUpdate=a.normal.needsUpdate=a.color.needsUpdate=!0}var Ks={g:null,on:!1,t:0,from:0,to:0},om=[1,1,1,0,1,1,0,1,0,0,1,0,0,1],lB=i=>Ks.on&&i>=Ks.from&&i<Ks.to&&om[(i-Ks.from)/Dn|0],oc={on:!1,from:0,to:0,c:null},AB=[0,0,0,0,1,2,1,0,0,0,0,2],am=i=>oc.c[AB[((i-oc.from)/Dn|0)%12]],Nf=i=>lB(i)?Yt.teal:oc.on&&i>=oc.from&&bn[i].c===Yt.oat?am(i):bn[i].c;function hB(i,t){let e=Ks,n=(r,o)=>{let a=Xe.instanceColor.array;for(let c=r;c<o;c++){let l=Nf(c),A=.9+Oe(c,3)*.2;a[c*3]=l.r*A,a[c*3+1]=l.g*A,a[c*3+2]=l.b*A}Xe.instanceColor.needsUpdate=!0};if(e.on&&!ot.held&&(e.on=!1,n(e.from,e.to),e.to=e.from),!e.on||t>0)return;e.from<0&&(e.from=e.to=et(i-Se*.6,0,ke)|0);let s=et(i-Se*.6,e.from,Math.min(ke,e.from+om.length*Dn))|0;if(s!==e.to){let r=e.to;e.to=s,n(Math.min(r,s),Math.max(r,s))}}function uB(i,t){let e=oc,n=Qt.on&&ut.state===1&&Qt.wool;if(!!n!==e.on){if(e.on){let o=Xe.instanceColor.array;for(let a=e.from;a<e.to;a++)if(bn[a].c===Yt.oat){let c=.9+Oe(a,3)*.2,l=Yt.oat;o[a*3]=l.r*c,o[a*3+1]=l.g*c,o[a*3+2]=l.b*c}Xe.instanceColor.needsUpdate=!0}e.on=!!n,n&&(e.c=n,e.from=e.to=et(i-Se*.6,0,ke)|0)}if(!e.on||t>0)return;let s=et(i-Se*.6,e.from,ke)|0;if(s===e.to)return;let r=Xe.instanceColor.array;for(let o=Math.min(s,e.to);o<Math.max(s,e.to);o++)if(bn[o].c===Yt.oat){let a=.9+Oe(o,3)*.2,c=s>e.to?am(o):Yt.oat;r[o*3]=c.r*a,r[o*3+1]=c.g*a,r[o*3+2]=c.b*a}e.to=s,Xe.instanceColor.needsUpdate=!0}var Po=null,Xa=0;function fB(i){Po=new Array(i);let t=Object.entries(Yt),e=new bt,n=Nf,s=0;for(;s<i;){let r=s,o=Math.round(bn[i-1-s].o/Ss),a=new Map;for(;r<i&&Math.round(bn[i-1-r].o/Ss)===o;)a.set(n(r),(a.get(n(r))||0)+1),r++;let c=[...a].sort((A,h)=>h[1]-A[1]),l=c[1]&&c[1][1]>(r-s)*.3?c[1][0]:c[0][0];for(let A=s;A<r;A++){let h=bn[i-1-A];Po[A]=Math.round((Math.abs(h.p.x)+Math.abs(h.p.z-Mt))/ls)&1?l:c[0][0]}s=r}}function dB(i,t){let e=i>0?et(i-Se*.5,0,t)|0:0;if(e===Xa)return;(!Po||Po.length!==t)&&fB(t);let n=Math.min(e,Xa),s=Math.min(Math.max(e,Xa),t),r=Xe.instanceColor.array;for(let o=n;o<s;o++){let a=e>Xa?Po[o]:Nf(o),c=.9+Oe(o,3)*.2;r[o*3]=a.r*c,r[o*3+1]=a.g*c,r[o*3+2]=a.b*c}Xe.instanceColor.needsUpdate=!0,Xa=e,e||(Po=null)}var yg=16,Ka=-1,OA=-1,Sg=-1,Uo=!0;function pB(i){let{F1:t,F2:e,limit:n}=ot;if(!(t>0&&t<n+Se||e>0&&e<n+Se)&&!Uo&&t===Ka&&e===OA){er.visible=!1;return}let r=et(t-Se,0,n-1)|0;e<=0?(xf(Math.min(t,n-1),Ja),Cg(r/Dn,Ya),ih.copy(Ja).add(ge.set(0,.9,1.9)),sh.copy(Ya).add(ge.set(0,1.15,-1.9))):(Cg(Math.min(e,n-1)/Dn,Ja),xf(n-1-Math.max(0,e-Se),Ya),ih.copy(Ja).add(ge.set(0,1.5,-.6)),sh.copy(Ya).add(ge.set(0,1.1,1.8)));let o=Math.max(0,Jt.length*Dn-1),a=h=>nh[Math.min(h,o)],c=Sg!==n||Ka<0,l=(h,u)=>[Math.max(0,Math.floor(Math.min(h,u)-Se-2)),Math.min(ke,Math.ceil(Math.max(h,u)+2))],A=c?[[0,ke]]:e>0||OA>0?[l(t,Ka),l(e,OA).map((h,u)=>u?Math.min(ke,h+yg*Dn):h)]:[l(t,Ka)];for(let[h,u]of A)for(let f=h;f<u;f++){let p=f<n?et((t-f)/Se,0,1):0,w=f<n?et((e-f)/Se,0,1):0,g=bn[f],d=nh[f];if(w>=1){let E=bn[n-1-f];je.compose(E.p,E.q,UA)}else if(w>0)Bg(d,bn[n-1-f],w);else if(p>=1){let E=e>0?1-(f-e)/Dn/yg:0;if(E>0){let M=le(et((d.p.z+Zt-.1)/1.6,0,1))*le(et(-d.p.z/1.2,0,1)),x=Jt[f/Dn|0],y=E*E*M;ie.copy(d.p),ie.y-=y*1.5+.1*y*Math.sin(f*.7),x&&(ie.x=Pt(ie.x,x.x,y*.4)),on.setFromAxisAngle(Y(1,0,0),y*.9).multiply(d.q),je.compose(ie,on,UA)}else je.compose(d.p,d.q,UA)}else p>0?Bg(g,a(f),p):je.compose(g.p,g.q,UA);je.toArray(Xe.instanceMatrix.array,f*16)}if(uB(t,e),hB(t,e),dB(e,n),cB(e>0?e:t,Ja,Ya,n,i),!Si||Kt){let h=Xe.instanceMatrix;if(c)h.clearUpdateRanges(),h.addUpdateRange(0,ke*16);else for(let[u,f]of A)f>u&&h.addUpdateRange(u*16,(f-u)*16);h.needsUpdate=!0}ph=!1,Sg=n,Ka=t,OA=e,Uo=!1}var cf=new bt("#b7a3a4"),gh={value:1},Of={value:0},Tr=(i,t,e)=>(i.onBeforeCompile=n=>{n.uniforms.day=gh,n.uniforms.now=Of;let s=t!=="fir";n.vertexShader=`varying vec3 kP;varying vec3 kN;varying vec2 kU;
`+n.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
    { vec4 w = vec4(transformed, 1.);
#ifdef USE_INSTANCING
 w = instanceMatrix * w;
#endif
 kP = (modelMatrix * w).xyz; kN = mat3(modelMatrix) * normal; kU = uv; }`),n.fragmentShader=`uniform float day, now;${Kt?"":QA}varying vec3 kP;varying vec3 kN;varying vec2 kU;
    float stitch(vec2 p) { float x = abs(fract(p.x) - .5), v = fract(p.y - x * 1.25); return pow(sin(3.1416 * v), .55) * smoothstep(.0, .1, x) * smoothstep(.5, .4, x); }
  `+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
${Kt?"":`{ vec3 a = abs(kN); ${s?"float drift = .5 + .25 * sin(kP.x * .37 + 1.6 * sin(kP.z * .21)) + .25 * sin(kP.z * .53 - kP.x * .17 + 1.2 * sin(kP.x * .29 + 2.)), side = smoothstep(.04, .3, abs(a.x - a.z)) * .55, lie = smoothstep(.5, .95, drift + .12 * sin(kP.x * 1.9 + 2. * sin(kP.z * 1.3))) * mix(.34, .8, smoothstep(4., 16., length(vViewPosition)));":""} vec2 p = ${s?"a.y > .55 * length(kN) ? (kP.xz + vec2(.9 * sin(kP.z * .23 + .6) + .5 * sin(kP.z * .09 + kP.x * .05), .8 * sin(kP.x * .19 + 1.) + .55 * sin(kP.x * .47 + kP.z * .1))) * vec2(3.1, 4.2) : vec2(a.x > a.z ? kP.z : kP.x, kP.y * .72) * 2.5":"kU * vec2(20., 9.)"};
    float f = 1. - smoothstep(.22, .6, max(fwidth(p.x), fwidth(p.y))); if (f > 0.) diffuseColor.rgb *= mix(1., .7 + .42 * stitch(p), f * ${e.toFixed(2)} * (a.y > .55 * length(kN) ? ${s?".62 * lie":"1."} : ${s?"side":"1."})); ${s?"if (a.y > .55 * length(kN)) { vec2 one = floor(vec2(p.x + .5, p.y - abs(fract(p.x) - .5) * 1.25)); diffuseColor.rgb *= 1. + (fract(sin(dot(one, vec2(12.7, 71.3))) * 4375.5) - .5) * .07 * f * lie; diffuseColor.rgb *= mix(vec3(.93, .965, 1.01), vec3(1.03, 1.01, .985), drift); }":""} }`}`).replace("#include <opaque_fragment>",`${Kt||t!=="land"?"":"{ float far = length(vViewPosition); if (far < 13. && diffuseColor.b > .8) { vec3 g = kP * 26.; vec3 c = floor(g); float h = fract(sin(dot(c, vec3(12.9, 78.2, 37.7))) * 43758.5); if (h > .982) { vec3 v = normalize(vViewPosition); float t = pow(abs(sin(h * 9000. + dot(v, vec3(31., 17., 23.)))), 24.), sunny = smoothstep(.62, .95, outgoingLight.r); vec3 q = fract(g) - .5; outgoingLight += vec3(1.5, 1.25, 1.) * t * sunny * smoothstep(.45, .1, length(q)) * smoothstep(13., 5., far); } } }"}${Kt?`outgoingLight = mix(outgoingLight, vec3(${cf.r.toFixed(3)}, ${cf.g.toFixed(3)}, ${cf.b.toFixed(3)}) * day * .72, .94 * smoothstep(-1.2, -11., kP.y));`:"if (kP.y < -1.5) { float h = smoothstep(-1.5, -10.6, kP.y); outgoingLight = mix(outgoingLight, misty(kP, now) * day, h * (.35 + .65 * h)); }"}
#include <opaque_fragment>`)},i),Oe=(i,t)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5;return e-Math.floor(e)},bs=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=le(i-e),r=le(t-n);return Pt(Pt(Oe(e,n),Oe(e+1,n),s),Pt(Oe(e,n+1),Oe(e+1,n+1),s),r)},_g=new Map,$s=i=>{let t=_g.get(i);return t||_g.set(i,t=gB(i)),t},gB=i=>{let t=et((Math.abs(i)-5.5)/7,0,1),e=bs(i*1.3,4)*.5-.25,n=le(et((Math.abs(i)-34)/17,0,1))*(Zt/2+3);return[-t*(bs(i*.25,1)*5-1.5)+e-n,-Zt+t*(bs(i*.25,9)*5-1.5)+e*(Math.abs(i)>2?1:0)+n,t]};function pn(i,t){let[e,n,s]=$s(i),r=et((Math.hypot(i*1.1,t-Mt)-5)/8,0,1)*s,o=et((Math.hypot(i*1.1,t-Mt)-4.4)/3.5,0,1)*et((Math.abs(i)-2.4)/3,0,1)*le(et((Math.max(t-e,n-t)-1)/4,0,1)),a=o&&bs(i*.3+t*.16,t*.42-i*.1),c=r*(bs(i*.13,t*.13)*2.6-.7)+Math.max(0,Math.abs(i)-24)*.12+o*(a*a*(3-2*a)-.34)*.95,l=Math.min(e-t,t-n);if(l<=0)return c+r*(Math.pow(Math.abs(Math.sin(i*.16+t*.11+2.2*bs(i*.07,t*.07+5))),1.6)-.4)*1.1;let A=Math.min(1,l/1.7);return c-(Math.sqrt(A)*17+Math.min(l,7)*1.6)*(.8+bs(i*.5,t*.7)*.35)}var Pe=Y(3.1,0,-Zt*.47);Pe.y=zi(Pe.z)-.1;var Pn=Y(-2.3,0,-1.7);Pn.y=zi(Pn.z)-.1;var cm=[];function mh(i,t,e,n){let s=new Mi(n,n*1.9,24,9,9),r=s.attributes.position;for(let A=0;A<r.count;A++){let h=r.getY(A),u=h>11.9?1:.8+Oe(Math.round(r.getX(A)*9),Math.round(h*3+r.getZ(A)*9))*.45;r.setX(A,r.getX(A)*u),r.setZ(A,r.getZ(A)*u)}s.computeVertexNormals();let o=new kt(s,Tr(Fe({color:"#66707f",roughness:1,flatShading:!0}),"rock",1));if(o.position.set(i,e-12.12,t),o.receiveShadow=o.castShadow=!0,Kt?se.add(o):cm.push([i,t,e,n]),Kt||Ge){let A=new kt(new Ne(n*1.02,12,6,0,6.3,0,1.571),Fe({color:"#e9eef0",roughness:1}));A.scale.y=.16,A.position.set(i,e-.15,t),A.receiveShadow=!0,se.add(A);return}let a=new ui([[.6,-.34],[.98,-.4],[1.1,-.33],[1.15,-.2],[1.12,-.08],[1.02,0],[.84,.04],[.5,.055],[0,.06]].map(([A,h])=>new Et(A*n,h)),40),c=a.attributes.position;for(let A=0;A<c.count;A++){let h=c.getX(A),u=c.getZ(A),f=Math.atan2(u,h),p=et(Math.hypot(h,u)/n-.7,0,.4),w=Math.sin(f*3+i)*.5+Math.sin(f*5+t)*.3+Math.sin(f*8+i*2)*.2;c.setX(A,h*(1+w*p*.16)),c.setZ(A,u*(1+w*p*.16)),c.getY(A)<-.1&&c.setY(A,c.getY(A)*(1.05+w*.45))}a.computeVertexNormals();let l=new kt(a,Tr(Fe({color:"#f4f7fb",roughness:1}),"land",1));l.position.set(i,e-.05,t),l.castShadow=!0,l.receiveShadow=!0,se.add(l)}mh(Pe.x,Pe.z,Pe.y,.95);mh(Pn.x,Pn.z,Pn.y,.8);mh(8.5,-Zt*.7,-1.6,1.4);zn.get("cam")!=="side"&&mh(-9.5,-Zt*.35,-1.2,1.5);{let i=[],t=[];for(let M=0;M<=Ce(110,76);M++){let x=M/Ce(55,38)-1;i.push(Math.sign(x)*(Math.abs(x)*18+x**4*72))}for(let M=40;M>2.4;M-=Ce(1.7,4))t.push(M);for(let M of[1.6,.9,.35,.02,-.12,-.5,-1,-1.7])t.push(M);for(let M=1;M<9;M++)t.push(-1.7-M/9*(Zt-3.4));for(let M of[-1.7,-1,-.5,-.12,.02,.35,.9,1.6])t.push(-Zt-M);for(let M=-Zt-2.4;M>-115;M-=Ce(1.8,4.5))t.push(M);let e=[],n=[],s=[],r=new bt("#f4f7fb"),o=new bt("#5d6877"),a=new bt("#79808c"),c=new bt,l=(M,x)=>{let[y,v]=$s(M),m=x>-Zt/2?y*et(1-Math.abs(x)/(Zt/2),0,1):(v+Zt)*et(1-Math.abs(x+Zt)/(Zt/2),0,1);return!Kt&&y>v+.3&&x===-.12?Y(M,pn(M,y+.1)-2,y+1.1):!Kt&&y>v+.3&&x===-Zt+.12?Y(M,pn(M,v-.1)-2,v-1.1):Y(M,pn(M,x+m),x+m)},A=Y(0,0,0),h=Y(0,0,0),u=Y(0,0,0),f=[],p=(M,x)=>{var y;return f[y=M*1e3+x]??(f[y]=l(i[M],t[x]))},w=M=>{let y=pn(M.x+.4,M.z)-pn(M.x-.4,M.z),v=pn(M.x,M.z+.4)-pn(M.x,M.z-.4);return Math.abs(y)+Math.abs(v)>1.4?Y(0,1,0):Y(-y,2*.4,-v).normalize()},g=(M,x,y,v)=>{A.crossVectors(h.subVectors(x,M),u.subVectors(y,M)).normalize();let m=(M.y+x.y+y.y)/3;c.copy(v?r:o).lerp(a,v?0:Oe(Math.round(m*.8),3)*.8);for(let B of[M,x,y]){e.push(B.x,B.y,B.z),n.push(c.r,c.g,c.b);let D=v?B.soft??(B.soft=w(B)):A;s.push(D.x,D.y,D.z)}};for(let M=0;M<i.length-1;M++)for(let x=0;x<t.length-1;x++){if(!Kt&&[i[M],i[M+1]].some(H=>(([U,V])=>U>V+.3)($s(H)))&&t[x]<.01&&t[x]>-Zt+.13)continue;let v=p(M,x),m=p(M+1,x),B=p(M,x+1),D=p(M+1,x+1),_=Math.min(v.y,m.y,B.y,D.y),I=Math.max(v.y,m.y,B.y,D.y),R=(t[x]+t[x+1])/2,T=(R>.02||R<-Zt-.02)&&I-_<Ce(4,2.2)||_>-1.6&&I-_<.75||!Kt;g(v,m,B,T),g(m,D,B,T)}let d=new be;d.setAttribute("position",new Xt(e,3)),d.setAttribute("color",new Xt(n,3)),d.setAttribute("normal",new Xt(s,3)),d.boundingSphere=new Ei(Y(0,0,-40),160);let E=new kt(d,Tr(Fe({vertexColors:!0,roughness:1}),"land",1));E.receiveShadow=!0,se.add(E)}if(Kt)for(let i=0;i<1;i++){let t=new kt(new ni(190,Zt+6),new ti({color:"#b9a5a5",transparent:!0,opacity:Ce(.16,.5),depthWrite:!1,fog:!1}));t.rotation.x=-Math.PI/2,t.position.set(0,-11-i*2.2,-Zt/2),se.add(t)}if(!Kt)for(let i of[0,1]){let t=[],e=[],n=[[1.05,-.06],[.6,.06],[.3,.12],[0,.1],[-.2,-.02],[-.26,-.2],[-.12,-.36],[.25,-.5]],s=150,r=c=>{let l=c/s*2-1;return Math.sign(l)*(Math.abs(l)*14+l*l*14)};for(let c=0;c<=s;c++){let l=r(c),A=$s(l)[i],h=i?-1:1,u=-($s(l+.9)[i]-$s(l-.9)[i])/1.8*h,f=h,p=Math.hypot(u,f),w=1-le(et((Math.abs(l)-1.7)/.8,0,1)),g=.75+bs(l*.9,20+i)*.7;u/=p,f/=p;let d=pn(l+u*1.2,A+f*1.2);for(let[E,M]of n){let x=l+u*E*g,y=A+f*E*g;t.push(x,E>.5?Math.min(d+M*g+.02,pn(x,y)+(E>1?-.12:.05))-w*.1:d+M*g+.02-w*.1,y)}}for(let c=0;c<s;c++)for(let l=0;l<n.length-1;l++){let A=c*n.length+l,h=A+n.length;i?e.push(A,A+1,h,h,A+1,h+1):e.push(A,h,A+1,h,h+1,A+1)}let o=new be;o.setAttribute("position",new Xt(t,3)),o.setAttribute("uv",new Xt(new Float32Array(t.length/3*2),2)),o.setIndex(e),o.computeVertexNormals(),o.boundingSphere=new Ei(Y(0,0,-Zt/2),45);let a=new kt(o,Tr(Fe({color:"#f4f7fb",roughness:1,side:hn}),"land",1));a.receiveShadow=!0,se.add(a)}var lm=[],GA=Y(0,0,0),mB=()=>{let i=!0;if(!me.xr.isPresenting&&(Ft.getWorldPosition(GA),GA.z<-Zt-2)){Ft.getWorldDirection(GA);let t=Math.tan(Ft.fov*Math.PI/360);i=Math.acos(et(-GA.z,-1,1))+Math.atan(t*Math.hypot(1,Ft.aspect))>1.5}for(let t of lm)t.visible=i};if(!Kt){let i=wg({scene:se,day:gh,now:Of,edges:$s,ground:pn,hash:Oe,noise:bs,GAP:Zt,coarse:Ge,pillars:cm}),t=new kt(i.snow,Tr(Fe({color:"#f4f7fb",roughness:1}),"land",1));t.receiveShadow=!0,t.frustumCulled=!1,se.add(t),window.__gorge=i,lm.push(i.mesh,i.ropes,t)}var Gf=[{t:[[.08,.27,.36],[.28,.215,.36],[.48,.16,.36],[.68,.105,.36]],snow:1,c:["#3f6a5c","#2f5148"],f:.3},{t:[[.05,.15,.34],[.27,.135,.33],[.49,.11,.32],[.7,.08,.3]],snow:.62,c:["#4f8580","#2c5560"],f:.62},{t:[[.05,.41,.4],[.27,.33,.38],[.5,.23,.4]],snow:1.22,c:["#74884f","#4f6641"],f:.36},{t:[[.1,.24,.3],[.33,.22,.3],[.55,.16,.28],[.75,.1,.27]],snow:.5,c:["#2f4d52","#24403f"],f:.55,lean:.2},{t:[[.27,.29,.62]],egg:1,snow:0,c:["#c98a3c","#a4553a"],f:.74}],Am=(i,t)=>i.lean*i.h*Math.max(0,t)**1.6,WA,kf,zf,Do=null,vf=null,Bf=new bt;{let i=[],t=0;for(;i.length<Ce(120,52);){let a=(js()-.5)*120,c=34-js()*130;if(Math.abs(a)<8||Kt&&c>9||c<8&&c>-Zt-7)continue;let l=2.6+js()*4.5,A=Math.hypot(a,(c+12)*.8)<25,h=Oe(a,c),u=A?[2,1,4,0,3][t++%5]:h<.3?0:h<.52?1:h<.74?2:h<.9?3:4,f=Gf[Kt&&u===4?2:u],p=Object.assign([a,c,l*[1,1.3,.78,1.05,.8][u]],{K:f,close:A,lean:(f.lean||.03)*(Oe(c,a)<.5?-1:1)*(.7+.6*Oe(a,7)),turn:Oe(c,3)*6.28});p.h=p[2],u===1&&c<Mt-9&&Math.abs((a+6.2)/(Mt+8.2-c)-.77)<.16&&(p[0]+=14),i.push(p)}zf=i,WA=(a,c=Ce(11,6))=>{let l=Kt?a?[[0,1.03],[.6,.47]]:[[0,1],[1,0]]:a?[[0,1.02],[.3,.62],[.62,.3],[.5,.34],[0,.5]]:[[0,1],[.36,.55],[.74,.17],[1,0],[.8,.02],[0,.16]],A=new ui(l.map(u=>new Et(...u)).reverse(),c),h=A.attributes.position;for(let u=0;u<h.count;u++){let f=Math.atan2(h.getX(u),h.getZ(u)),p=1+.13*Math.sin(f*5.5);h.setX(u,h.getX(u)*p),h.setZ(u,h.getZ(u)*p)}return A.computeVertexNormals(),A};let e=i.filter(a=>!a.K.egg),n=e.reduce((a,c)=>a+c.K.t.length,0),s=kf=[WA(!1),WA(!0)].map((a,c)=>new xn(a,Tr(Fe({color:c?"#eef3f8":"#ffffff",roughness:1,side:hn}),"fir",1),n)),r=0;for(let a of e)a.K.t.forEach(([c,l,A],h)=>{let u=a.h,f=Am(a,c),p=Math.atan(a.lean*1.6*Math.max(.05,c)**.6),w=Y(a[0]+Math.cos(a.turn)*f,pn(a[0],a[1])+u*c,a[1]+Math.sin(a.turn)*f),g=new An().setFromAxisAngle(Y(Math.sin(a.turn),0,-Math.cos(a.turn)),p).multiply(on.setFromAxisAngle(ds,h*2+a[0]));s[0].setMatrixAt(r,je.compose(w,g,Y(u*l,u*A,u*l))),s[0].setColorAt(r,Bf.set(a.K.c[h%2]).multiplyScalar(.86+Oe(a[0],h)*.2));let d=a.K.snow*(.85+.3*Oe(h,a[1]));s[1].setMatrixAt(r++,je.compose(w.add(Y(0,u*A*(1-d)*1.02,0)),g,Y(u*l*d,u*A*d,u*l*d)))});for(let a of s)a.castShadow=a===s[0],a.frustumCulled=!1,se.add(a);let o=i.filter(a=>a.K.egg);if(o.length){let a=[];for(let l=0;l<=8;l++){let A=l/8*Math.PI;a.push(new Et(Math.sin(A)*(1+.06*Math.cos(A)),.5-.5*Math.cos(A)))}Do=[0,1].map(l=>new xn(new ui(l?a.slice(5):a,11),Tr(Fe({color:l?"#eef3f8":"#ffffff",roughness:1}),"fir",1),o.length)),o.forEach((l,A)=>{let[h,u,f]=l.K.t[0],p=l.h,w=Y(l[0],pn(l[0],l[1])+p*h,l[1]);Do[0].setMatrixAt(A,je.compose(w,on.setFromAxisAngle(ds,l.turn),Y(p*u,p*f,p*u))),Do[0].setColorAt(A,Bf.set(l.K.c[A%2]).multiplyScalar(.9)),Do[1].setMatrixAt(A,je.compose(w,on,Y(p*u*1.05,p*f*1.03,p*u*1.05)))});for(let l of Do)l.castShadow=l===Do[0],l.frustumCulled=!1,se.add(l);let c=new xn(new Mi(.03,.045,.42,7),Fe({color:"#6b4a33",roughness:1}),o.length);o.forEach((l,A)=>c.setMatrixAt(A,je.compose(Y(l[0],pn(l[0],l[1])+l.h*.15,l[1]),on.identity(),gi.setScalar(l.h)))),c.frustumCulled=!1,se.add(c)}}{let i=new kt(new Ne(300,24,16),new On({side:Rn,depthWrite:!1,fog:!1,uniforms:{day:gh},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 d;uniform float day;void main(){float y=normalize(d).y;vec3 c=mix(vec3(.93,.60,.38),vec3(.62,.55,.56),smoothstep(-.02,.16,y));c=mix(c,vec3(.17,.31,.46),smoothstep(.1,.5,y));c=mix(c,vec3(.05,.12,.24),smoothstep(.4,1.,y));vec3 n=normalize(d);c+=vec3(.9,.42,.12)*pow(max(0.,dot(n,normalize(vec3(-.85,.1,-.5)))),7.)*.55;gl_FragColor=vec4(c*day,1.);}"}));se.add(i)}var hm=new xa("#8fb2dc","#6a6478",1.45);se.add(hm);var ai=new Sa("#ffb27a",2.9);ai.position.set(-19,10.5,-Zt/2+12);ai.target.position.set(0,-1,-Zt/2-3);ai.castShadow=!0;ai.shadow.mapSize.setScalar(Ge?1024:2048);Object.assign(ai.shadow.camera,{left:-21,right:21,top:14,bottom:-14,near:1,far:60});ai.shadow.bias=-6e-4;ai.shadow.normalBias=.03;se.add(ai,ai.target);var Vi=(i,t={})=>Fe({color:i,roughness:.85,...t}),As=(i,t,e,n,s,r)=>{let o=new kt(i,t);return o.position.set(e,n,s),o.castShadow=o.receiveShadow=!0,r.add(o),o},lf={},wB=(i,t,e,n,s)=>{let r=lf[n]??(lf[n]=(()=>{let c=new FA(1,1,1,n,.2),l=c.attributes.position.array;return{n:c.attributes.normal.array,s:Int8Array.from(l,Math.sign),uv:new Float32Array(l.length/3*2)}})()),o=new Float32Array(r.n.length),a=[i/2-s,t/2-s,e/2-s];for(let c=0;c<o.length;c++)o[c]=a[c%3]*r.s[c]+r.n[c]*s;return new be().setAttribute("position",new We(o,3)).setAttribute("normal",new We(r.n,3)).setAttribute("uv",new We(r.uv,2))},gn=(i,t,e,n,s,r,o,a=se,c={})=>As(Kt&&Math.min(i,t,e)<.07?new $i(i,t,e):wB(i,t,e,Ce(Ge?2:3,1),Math.min(i,t,e)*.28),Vi(n,c),s,r,o,a),ko=(i,t,e,n,s,r,o=se,a={})=>As(new Mi(i,i,t,Ce(18,8)),Vi(e,a),n,s,r,o),as=(i,t,e,n,s,r,o={})=>As(new ui(i.map(a=>new Et(...a)),Ce(28,9)),Vi(t,{side:hn,...o}),e,n,s,r),ac=(i,t,e,n,s={})=>As(new Li(new hi(i.map(r=>Y(...r))),Ce(24,8),t,Ce(8,4)),Vi(e,s),0,0,0,n);function Vf(i,t,e,n,s){let r=new xn(Xe.geometry,fs,i*t),o=0;for(let a=0;a<t;a++)for(let c=0;c<i;c++)e(c,a,je),r.setMatrixAt(o,je),r.setColorAt(o++,n(c,a));r.castShadow=r.receiveShadow=!0,Fn.push(r),s.add(r)}var cc,an=new de;an.position.set(0,0,Mt);se.add(an);{let i=Y(0,0,0);for(let t=0;t<46;t++){let e=t/46*4,n=e|0,s=(e-n-.5)*2,r=n%2?he:sn,o=n===0?s*sn:n===1?sn:n===2?-s*sn:-sn,a=n===0?he:n===1?-s*he:n===2?-he:s*he,c=As(new wa(.24,Ce(1,0)),Vi("#7a7674",{flatShading:!0}),o*1.03,-.05,a*1.03,an);c.scale.set(1+Oe(t,1)*.4,.7,.8+Oe(t,2)*.3),c.rotation.y=t}}for(let i=0;i<13;i++)gn(.345,.06,he*2-.1,["#8f633d","#9a6d44","#83593a"][i%3],(i-6)*.35,.1,0,an);var pi=new de,Jf="#2b3033",Ts={roughness:.5,metalness:.35};pi.position.set(1.35,.13,-1.4);an.add(pi);gn(.82,.62,.62,Jf,0,.56,0,pi,Ts);gn(.92,.07,.72,"#363c40",0,.89,0,pi,Ts);gn(.88,.06,.68,"#363c40",0,.25,0,pi,Ts);for(let i of[-.33,.33])for(let t of[-.23,.23])as([[.02,0],[.045,.02],[.03,.12],[.06,.24]],Jf,i,0,t,pi,Ts);gn(.52,.4,.05,"#3d4448",0,.57,.315,pi,Ts);var um={value:0},Dg=(i,t,e,n)=>new kt(new ni(i,t),new On({fog:!1,uniforms:{t:um},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float t;void main(){"+e+"}",...n}));{let i=Dg(.38,.26,"vec2 p=vec2(v.x*4.5,v.y*2.4-t*1.9);float n=0.,a=.55;for(int i=0;i<3;i++){vec2 q=floor(p),f=fract(p);f=f*f*(3.-2.*f);n+=a*mix(mix(fract(sin(dot(q,vec2(127.1,311.7)))*43758.5),fract(sin(dot(q+vec2(1.,0.),vec2(127.1,311.7)))*43758.5),f.x),mix(fract(sin(dot(q+vec2(0.,1.),vec2(127.1,311.7)))*43758.5),fract(sin(dot(q+vec2(1.,1.),vec2(127.1,311.7)))*43758.5),f.x),f.y);p=p*2.1+vec2(3.7,-t*.8);a*=.5;}float lean=.05*sin(t*2.3+v.y*4.),tong=.62+.24*sin((v.x+lean)*15.+sin(t*1.7)*1.3)+.12*sin((v.x-lean)*31.-t*3.1);tong*=.35+.65*sin(clamp(v.x,0.,1.)*3.1416);float k=clamp((tong*(.55+n*.75)-v.y*.95)*2.6,0.,1.);vec3 c=mix(vec3(.13,.02,.01),vec3(.85,.17,.02),smoothstep(0.,.3,k));c=mix(c,vec3(1.,.5,.08),smoothstep(.3,.65,k));c=mix(c,vec3(1.,.88,.5),smoothstep(.7,1.,k));c+=vec3(.5,.1,.0)*smoothstep(.16,.0,v.y)*(.6+.4*n);gl_FragColor=vec4(c,1.);",{});i.position.set(0,.57,.343),pi.add(i);let t=Dg(1.7,1.5,"vec2 p=(v-vec2(.5,.95))*vec2(2.,1.1);float a=max(0.,1.-length(p));gl_FragColor=vec4(vec3(1.,.42,.1)*a*a*(.42+.05*sin(t*7.)+.04*sin(t*11.3)),1.);",{transparent:!0,blending:Mo,depthWrite:!1});t.rotation.x=-Math.PI/2,t.position.set(0,.035,1.1),pi.add(t)}for(let i=-2;i<3;i++)gn(.022,.27,.02,Jf,i*.075,.57,.355,pi,Ts);ko(.022,.1,"#b9874a",.3,.57,.36,pi,{metalness:.7,roughness:.3}).rotation.x=1.57;var Pr=new de,ja=as([[.2,0],[.17,.1],[.02,.2]],"#454c50",1.35,5.48,Mt-1.52,se,Ts);Pr.position.set(1.35,1.03,Mt-1.52);ko(.09,4.4,"#34393c",0,2.2,0,Pr,Ts);for(let i of[.7,2,3.7])ko(.105,.06,"#454c50",0,i,0,Pr,Ts);{let i=new de;i.position.set(-.2,.925,.08),pi.add(i);let t={roughness:.28};as([[0,0],[.15,.005],[.175,.05],[.16,.13],[.1,.19],[.07,.2]],"#b8402c",0,0,0,i,t),as([[.075,.2],[.05,.225],[.012,.23],[.022,.26],[0,.272]],"#b8402c",0,0,0,i,t),ac([[-.14,.08,0],[-.21,.12,0],[-.25,.19,0]],.021,"#b8402c",i,t),ac([[-.1,.18,0],[-.09,.31,0],[.09,.31,0],[.1,.18,0]],.011,"#2b3033",i)}for(let i=0;i<7;i++){let t=ko(.07,.42,["#7b5636","#8d6540","#6b4a30"][i%3],.62+(i<4?i:i-3.5)*.145-.02,i<4?.07:.19,.1,pi);t.rotation.x=1.57}{let i=new de;i.position.set(-1.5,.13,-.95),an.add(i);let t="#7c5432";for(let A of[-.5,.5]){for(let h of[-.98,.98])as([[.05,0],[.05,h<0?.95:.55],[.07,h<0?.98:.58],[.05,h<0?1.05:.65],[0,h<0?1.07:.67]],t,A,0,h,i);gn(.06,.2,1.9,t,A,.3,0,i)}gn(.98,.5,.05,"#8a603b",0,.68,-.98,i),gn(.98,.26,.05,"#8a603b",0,.38,.98,i),gn(1,.24,1.86,"#efe4cf",0,.44,0,i),gn(1.035,.3,1.27,"#27475a",0,.425,.285,i),As(new Ne(1,Ce(20,10),Ce(14,6)),Vi("#fbf4e6"),0,.63,-.68,i).scale.set(.36,.1,.22);let n=new An().setFromEuler(new Sn(-Math.PI/2,0,0)),s=[1,-1].map(A=>new An().setFromEuler(new Sn(-Math.PI/2,A*1.35,0,"YXZ"))),r=Ce(19,11),o=Ce(25,15),a=12/(r-1),c=16/(o-1),l=(A,h)=>(h+(A%4<2?A%4:4-A%4))%6<2?Yt.must:h%8===7?Yt.oat:Yt.navy;cc={BW:r,BR:o,old:l,rows:0,im:null},Vf(r,o,(A,h,u)=>{let f=A*a,p=h*c,w=(f-6)*.1,g=Math.max(0,Math.abs(w)-.5);u.compose(Y(Math.sign(w)*Math.min(Math.abs(w),.52),.575-g*1.5+Math.sin(f*1.1+p*.3)*.006,.88-p*.075),n,Y(.6*a,.6*c,.6*(a+c)/2))},l,i),cc.im=Fn[Fn.length-1]}{let i=new de;if(i.position.set(1.5,.13,.75),an.add(i),Kt)as([[0,.7],[.5,.7],[.52,.72],[.5,.745],[0,.745]],"#96683d",0,0,0,i);else{let t=As(new ui([[0,.7],[.49,.7],[.515,.712],[.522,.728],[.505,.745],[.462,.747],[.456,.739],[.448,.739],[.442,.747],[0,.747]].map(n=>new Et(...n)),Ce(144,72)),Vi("#8a5a33",{side:hn}),0,0,0,i),e=t.geometry.attributes.position;t.userData.old=1;for(let n=0;n<e.count;n++){let s=e.getX(n),r=e.getZ(n);if(Math.hypot(s,r)>.47){let a=Math.atan2(s,r),c=1-.034*Math.abs(Math.sin(a*18))-.008*Math.sin(a*5+1);e.setX(n,s*c),e.setZ(n,r*c)}}t.geometry.computeVertexNormals()}as([[.05,.7],[.045,.5],[.08,.4],[.05,.25],[.07,.12]],"#7b5232",0,0,0,i);for(let t=0;t<3;t++){let e=t*2.094+.5;ac([[Math.cos(e)*.04,.18,Math.sin(e)*.04],[Math.cos(e)*.2,.13,Math.sin(e)*.2],[Math.cos(e)*.33,.02,Math.sin(e)*.33]],.032,"#7b5232",i)}if(as([[0,.747],[.047,.747],[.054,.85],[.049,.85],[.043,.76],[0,.76]],"#ddd3bd",-.24,0,.1,i,{roughness:.75}),ac([[-.292,.835,.1],[-.335,.825,.1],[-.335,.78,.1],[-.288,.77,.1]],.0085,"#ddd3bd",i),!Kt){let t=As(new ts(.0515,.0042,6,40),Vi("#27475a",{roughness:.8}),-.24,.851,.1,i);t.rotation.x=1.571;for(let[e,n]of[[2.2,.011],[2.5,.007],[.5,.009],[4.4,.008]])As(new Ne(n,7,5),Vi("#2a2320"),-.24+Math.sin(e)*.0535,.846,.1+Math.cos(e)*.0535,i).scale.set(.75,.8,.75)}as([[0,.745],[.1,.745],[.11,.77],[.05,.8],[.09,.84],[.09,.89],[.05,.91],[.05,.93]],"#8a5c34",.16,0,-.08,i)}var fm=new kt(new ui([[.045,0],[.085,.07],[.075,.14],[.04,.22],[.036,.28]].map(i=>new Et(...i)),20),Vi("#c9a987",{emissive:"#ff8a2c",emissiveIntensity:.42,roughness:1,side:hn,transparent:!0,forceSinglePass:!0,opacity:.5}));fm.position.set(1.66,1.06,.67);an.add(fm);{let i=new de;i.position.set(.72,.13,1.2),i.rotation.y=2.2,an.add(i);let t="#7b5232";as([[0,.42],[.19,.42],[.205,.445],[.19,.47],[0,.46]],"#96683d",0,0,0,i);for(let e=0;e<4;e++){let n=e*1.57+.78;ac([[Math.cos(n)*.13,.43,Math.sin(n)*.13],[Math.cos(n)*.19,0,Math.sin(n)*.19]],.019,t,i)}}{let i=new An,t=new Sn,e=[];for(let n=0;n<9;n++){let s=Math.round(6.283*(n+.7)*.085/.1);for(let r=0;r<s;r++)e.push([n,r/s*6.283])}Vf(e.length,1,(n,s,r)=>{let[o,a]=e[n];i.setFromEuler(t.set(-Math.PI/2,a,0,"YXZ")),r.compose(Y(-Math.sin(a)*(o+.7)*.085+.1,.15,-Math.cos(a)*(o+.7)*.085+.15),i,gi.set(.62,.68,.45))},n=>[Yt.red,Yt.red,Yt.oat,Yt.navy,Yt.oat,Yt.must,Yt.red,Yt.navy,Yt.oat][e[n][0]],an)}var oh=new Ca("#ff9d48",30,13,1.7);oh.position.set(.5,1.7,Mt-.1);se.add(oh);var EB=i=>{i.vertexShader=`attribute vec3 grain;varying vec3 vG;varying vec3 vQ;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vG = grain; vQ = position;`),i.fragmentShader=`varying vec3 vG;varying vec3 vQ;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  { float L = length(vG), n = 1. - smoothstep(2., 6.5, length(vViewPosition)); if (L < 1.5 && n > 0.) { if (L > .5) { vec3 G = vG / L; float a = dot(vQ, G); vec3 p = vQ - a * G; float u = dot(p, vec3(1., 1.27, .83)), w = sin(a * 2.7 + u * 11.) * .5 + sin(a * 6.3 - u * 17.) * .22, r = sin(u * 95. + w * 4.2), f = sin(u * 430. + w * 9. + sin(a * 23.) * .6);
      diffuseColor.rgb *= 1. + n * (.05 - .2 * smoothstep(.1, 1., r) - .07 * smoothstep(0., 1., f)); if (L > 1.15) { float b = fract(p.z / .17 + .5), e = min(b, 1. - b) * .17, i = floor(p.z / .17 + .5); vec2 k = vec2(a - .13 * sin(i * 2.4), (b - .5) * .17 + .02 * sin(i * 5.1)); float d = length(k * vec2(.6, 1.)); diffuseColor.rgb *= (1. - .55 * (1. - smoothstep(.0015, .0045, e))) * (.93 + .11 * sin(i * 3.7)) * (1. - .3 * smoothstep(-.2, .9, sin((u + .05 / (d + .035)) * 60.)) * n) * (1. - .55 * (1. - smoothstep(.006, .016, d))); } } else { float c = sin(vQ.x * 420.) * sin((vQ.y + vQ.z) * 420.); diffuseColor.rgb *= 1. - (1. - smoothstep(1.2, 3., length(vViewPosition))) * .13 * smoothstep(-.3, .8, c); } } }`)},dm=[];function Ws(i,t=[]){let e=(o,a,c,l)=>{let A=new bt().copy(a.color).convertLinearToSRGB(),h=Y();o.computeBoundingBox(),o.boundingBox.getSize(h);let u=(A.r-A.b)/Math.max(A.r,.01)>.35||A.b>A.r&&A.g>.3,f=!u&&(A.r>.8||A.b>A.r+.1);return u?(h.x>=h.y&&h.x>=h.z?h.set(1,0,0):h.y>=h.z?h.set(0,1,0):h.set(0,0,1),h.transformDirection(c),l&&h.multiplyScalar(1.3)):h.set(f?0:3,0,0),h};i.updateMatrixWorld(!0);let n=i.matrixWorld.clone().invert(),s=[[],[]],r=[];(function o(a){var c;for(let l of a.children){if(t.includes(l))continue;o(l);let A=l.material;if(!l.isMesh||l.isInstancedMesh||!(A.isMeshStandardMaterial||A.isMeshLambertMaterial)||A.transparent||A.emissive.getHex())continue;let h=l.geometry;A.flatShading&&(h=h.index?h.toNonIndexed():h.clone(),h.computeVertexNormals());let u=(c=h.index)==null?void 0:c.array,f=h.attributes.position.array,p=h.attributes.normal.array,w=u?u.length:f.length/3,g=l.matrixWorld.clone().premultiply(n),d=g.elements,E=new ce().getNormalMatrix(g).elements,M=new Float32Array(w*3),x=new Float32Array(w*3),y=new Float32Array(w*3),v=Kt?null:new Float32Array(w*3),m=Kt?null:e(h===l.geometry?h:l.geometry,A,l.matrixWorld,l.userData.old),{r:B,g:D,b:_}=A.color;for(let I=0,R=0;I<w;I++,R+=3){let T=(u?u[I]:I)*3,H=f[T],U=f[T+1],V=f[T+2],P=p[T],O=p[T+1],G=p[T+2];M[R]=d[0]*H+d[4]*U+d[8]*V+d[12],M[R+1]=d[1]*H+d[5]*U+d[9]*V+d[13],M[R+2]=d[2]*H+d[6]*U+d[10]*V+d[14];let K=E[0]*P+E[3]*O+E[6]*G,it=E[1]*P+E[4]*O+E[7]*G,ct=E[2]*P+E[5]*O+E[8]*G,dt=1/(Math.sqrt(K*K+it*it+ct*ct)||1);x[R]=K*dt,x[R+1]=it*dt,x[R+2]=ct*dt,y[R]=B,y[R+1]=D,y[R+2]=_,v&&(v[R]=m.x,v[R+1]=m.y,v[R+2]=m.z)}s[A.roughness<.6?1:0].push([M,x,y,v]),r.push(l)}})(i);for(let o of r)o.removeFromParent();s.forEach((o,a)=>{if(!o.length)return;let c=new be;["position","normal","color","grain"].forEach((A,h)=>{if(!o[0][h])return;let u=new Float32Array(o.reduce((p,w)=>p+w[h].length,0)),f=0;for(let p of o)u.set(p[h],f),f+=p[h].length;c.setAttribute(A,new We(u,3))});let l=new kt(c,Fe({vertexColors:!0,roughness:a?.4:.88,metalness:a?.25:0,side:hn}));!Kt&&!a&&dm.push(l.material),l.castShadow=l.receiveShadow=!0,i.add(l)})}var Fo="#8a603b";for(let i of[-1,1])gn(.2,2.32,.3,Fo,i*.93,1.14,he+.03,an),Kt||gn(.34,.16,.42,"#6f4b2d",i*.95,.06,he+.05,an);gn(2.36,.19,.32,Fo,0,2.27,he+.03,an);var Ys=[-.1,.62,-he+.25];if(!Kt){gn(1.56,.05,.34,"#96683d",Ys[0],Ys[1]-.025,Ys[2],an),gn(1.44,.04,.3,"#83593a",Ys[0],.3,Ys[2],an);for(let i of[-.75,.75])gn(.06,.5,.32,"#7b5232",Ys[0]+i,.36,Ys[2],an)}Ws(an);var Cf=[],bg=["red","rust","oat","navy","must","teal","jade","blue","brown"],ys=(i,t)=>{let e=atob(i),n=new Uint8Array(e.length);for(let s=0;s<e.length;s++)n[s]=e.charCodeAt(s);return new t(n.buffer)},pm=Kt?null:Is(5,4),gm=Fe({vertexColors:!0,roughness:.75,side:hn}),cs=[],vr=null;function MB(){let i=et(ot.F1/ke,0,1),t=ot.F2>0||W.homeT>0,e=Math.abs((Rt.k>0||Qt.gust?Mt:at.z)-Mt)<9;Mh.visible=e,vr=null;for(let n of cs){let s=n.userData,r=s.i;if(n===Rt.thing&&(Qt.on||Qt.gust)){s.im.count=s.n,s.im.visible=!Ge||Qt.near||!!Qt.gust,s.fill.visible=!0,s.whole||(s.whole=1,s.fill.geometry.setDrawRange(0,1/0),Vg(n,s.n));continue}let o=W.homeT>0?et((W.homeT-.5-r*.55)/1.25,0,1):t?0:1-et((i-.3-(5-Math.min(r,5))*.05)/.09,0,1);if(s.born!==void 0){let c=et((Ze-s.born)/Qf,0,1);if(o=Math.min(o,c<1?c*(.55+.45*c)+1e-4:1),Ct&&s.tune!==17){let l=Math.floor(o*17-.001);l>(s.tune??-1)&&(s.tune=l,l<16?Zn(l,.5):[60,64,67,72].forEach((A,h)=>mn(wn(A),h*.08,.5)),l===16&&(s.tune=17))}}o>0&&o<1&&W.homeT>0&&(vr=n.getWorldPosition(s.at??(s.at=Y())),Ct&&Ze>(s.next||0)&&(s.next=Ze+1.3+Math.random()*1.4,Ir(.45,$n(vr.x,vr.z)),Vn(1,$n(vr.x,vr.z),.25+Math.random()*.3)));let a=Math.round(s.n*o);if(s.im.count!==a&&(s.im.count=a),s.im.visible=a>0&&(e||!Ge),s.fill.visible=a>0&&e,s.skin){let c=s.skein,l=t&&o<1&&e;if(c.visible=l,l){let h=s.big*Math.cbrt(1-o*.97);c.scale.setScalar(h),c.position.y=s.base+.046*h,c.rotation.set(o*5,o*14,0)}let A=s.pins;if(A.visible=l&&a>3,A.visible){let h=s.im.instanceMatrix.array,u=(a-1)*16+12;(s.hand??(s.hand=Y(h[u],h[u+1],h[u+2]))).lerp(ge.set(h[u],h[u+1],h[u+2]),.35);let[f,p,w]=A.children;for(let g of[f,p]){let d=g.userData.s;g.position.copy(s.hand),g.rotation.set(.45+.1*Math.sin(Ze*15+d),0,-d*(.7+.13*Math.sin(Ze*15+d*1.6)))}w.position.copy(c.position),ge.copy(s.hand).sub(c.position),w.scale.set(1,ge.length(),1),w.quaternion.setFromUnitVectors(ds,ge.normalize())}if(s.shown!==a){s.shown=a;let h=0,u=s.skin.length;if(a<s.n)for(;h<u;){let f=h+u>>1;s.skin[f]<a-6?h=f+1:u=f}else h=u;s.fill.geometry.setDrawRange(0,h*3)}}if(s.rows){let c=a<s.n?s.rows[a]-1.2:1e9,l=0,A=s.tall.length;for(;l<A;){let h=l+A>>1;s.tall[h]<c?l=h+1:A=h}s.fill.geometry.setDrawRange(0,a<s.n?l*3:1/0),s.foot.visible=a>0,s.foot.material.opacity=.55*Math.min(1,a/s.n*8),n===Rt.thing&&Vg(n,a)}}}var Af=null,Ig=null,Tg=null,Rg=null;function mm(i,t,e=pm){let n=new de,s=i.map(([P])=>fg[P]),r=new xn(Kt?Xe.geometry:e,fs,s.reduce((P,O)=>P+ys(O.c,Uint8Array).length,0)),o=Y(),a=Y(),c=Y(),l=new bt,A=[],h=0;i.forEach(([P,O,G,K=0,it=0],ct)=>{var jt;let dt=s[ct],k=(jt=dt.dye)==null?void 0:jt.map(Ht=>new bt().setRGB(Ht[0]/255,Ht[1]/255,Ht[2]/255,Mn)),st=ys(dt.p,Int16Array),pt=ys(dt.u,Int8Array),Dt=ys(dt.n,Int8Array),nt=ys(dt.c,Uint8Array),Lt=new Be().makeRotationY(G).setPosition(O,K,it),ue=(Ht,$t)=>{let He=new Float32Array(Ht.attributes.position.count*3);for(let Te=0;Te<He.length;Te+=3)$t.toArray(He,Te);Ht.setAttribute("color",new We(He,3)),Ht.deleteAttribute("uv"),A.push(Ht.applyMatrix4(Lt))};for(let Ht=0;Ht<nt.length;Ht++,h++)a.fromArray(pt,Ht*3).normalize(),c.fromArray(Dt,Ht*3).normalize(),o.crossVectors(a,c).normalize(),a.crossVectors(c,o),r.setMatrixAt(h,je.makeBasis(o,a,c).scale(gi.setScalar(dt.s)).setPosition(st[Ht*3]/6e4,st[Ht*3+1]/6e4,st[Ht*3+2]/6e4).premultiply(Lt)),r.setColorAt(h,l.copy(k?k[nt[Ht]]:Yt[bg[nt[Ht]]]).multiplyScalar(.92+Oe(Ht,7)*.16));let gt=new be;gt.setAttribute("position",new Xt(Float32Array.from(ys(dt.v,Int16Array),Ht=>Ht/6e4),3)),gt.setIndex(new We(ys(dt.f,Uint16Array),1)),gt.computeVertexNormals(),ue(gt,Yt[dt.base].clone().multiplyScalar(.45));for(let Ht of dt.eyes)ue(new Ne(Ht[6]||.0125,Ce(10,5),Ce(8,4)).translate(Ht[0],Ht[1],Ht[2]),new bt("#14181a"))}),r.castShadow=!1,r.receiveShadow=!0,r.userData.toy=1,Fn.push(r);let u=new kt(rs(A),gm);if(n.add(r,u),t.add(n),t===ps&&i[0][3]<-.3){let[,P,O,G,K]=i[0],it=new kt(new ni(.52,.36).rotateX(-Math.PI/2).rotateY(O).translate(P,G+.004,K),new ti({map:us.material.map,color:"#1a0d06",transparent:!0,opacity:.6,depthWrite:!1}));r.add(it)}n.userData={im:r,fill:u,n:r.count,i:cs.length};let f=r.instanceMatrix.array,p=r.count,w=u.geometry.attributes.position.array,g=u.geometry.index.array,d=g.length/3,E=new Uint16Array(d),M=new Map,x=.03,y=(P,O,G)=>(Math.floor(P/x)+500)*1e6+(Math.floor(O/x)+500)*1e3+Math.floor(G/x)+500,v=Y(),m={},B=9,D=9,_=-9;for(let P=0;P<p;P++){let O=f[P*16+12],G=f[P*16+13],K=f[P*16+14],it=y(O,G,K);M.has(it)?M.get(it).push(P):M.set(it,[P]),v.x+=O/p,v.z+=K/p,B=Math.min(B,G),D=Math.min(D,O),_=Math.max(_,O)}for(let P=0;P<d;P++){let O=0,G=0,K=0,it=9,ct=p;for(let dt=0;dt<3;dt++){let k=g[P*3+dt]*3;O+=w[k]/3,G+=w[k+1]/3,K+=w[k+2]/3}for(let dt=-1;dt<2;dt++)for(let k=-1;k<2;k++)for(let st=-1;st<2;st++)for(let pt of M.get(y(O+dt*x,G+k*x,K+st*x))||[]){let Dt=(f[pt*16+12]-O)**2+(f[pt*16+13]-G)**2+(f[pt*16+14]-K)**2;Dt<it&&(it=Dt,ct=pt)}E[P]=ct}let I=Array.from(E.keys()).sort((P,O)=>E[P]-E[O]),R=new g.constructor(g.length);I.forEach((P,O)=>{R[O*3]=g[P*3],R[O*3+1]=g[P*3+1],R[O*3+2]=g[P*3+2]}),u.geometry.setIndex(new We(R,1));for(let P of ys(s[0].c,Uint8Array))m[P]=(m[P]||0)+1;let T=Object.keys(m).sort((P,O)=>m[O]-m[P])[0];Af||(Af=rs([...Array(9)].map((P,O)=>new ts(.047-O%3*.003,.0085,5,20).applyMatrix4(new Be().makeRotationFromEuler(new Sn(O*1.13,O*2.4,O*.7)))).concat(new Ne(.046,12,8))));let H=new kt(Af,Fe({color:"#"+(s[0].dye?new bt().setRGB(...s[0].dye[T].map(P=>P/255),Mn):Yt[bg[T]]).getHexString(),roughness:1}));H.visible=!1,H.position.set(v.x,B,v.z),n.add(H);let U=new de;for(let P of[1,-1]){let O=new kt(Ig||(Ig=new Mi(.0055,.0055,.24,6).translate(0,.1,0)),Fe({color:"#c99a5b",roughness:.7})),G=new kt(Tg||(Tg=new Ne(.014,8,6).translate(0,.226,0)),Fe({color:"#27475a"}));O.add(G),O.userData.s=P,U.add(O)}let V=new kt(Rg||(Rg=new Mi(.006,.006,1,5).translate(0,.5,0)),H.material);return U.add(V),U.visible=!1,n.add(U),Object.assign(n.userData,{skin:I.map(P=>E[P]),skein:H,pins:U,base:B,big:et((_-D)*4.2,.9,1.5)}),n}var ps=new de;ps.position.set(...Ys);an.add(ps);var Pg=40,kA=null,hf=Kt?[]:[["rabbit",-1.2,.7,.075,.5],["hippo",-.3,.35,-.489,.72],["doll",-.52,.1],["mug",-.08,-.18],["guttus",.42,.5,-.489,.8],["teapot",1.5,-2.7,.255,2.86]],xB=[-1,1].map(i=>{let t=new de;t.position.set(i*.81,.16,he+.02);for(let e=0;e<3;e++)gn(.274,2.06,.045,["#2f6673","#2b5e6b","#33707d"][e],-i*(.135+e*.268),1.04,0,t);for(let e of[.35,1.72])for(let n of[-.035,.035])gn(.76,.12,.03,"#24505c",-i*.405,e,n,t);for(let e of[-.06,.06])As(new Ne(.035,10,8),Vi("#d8a441"),-i*.72,1,e,t);return an.add(t),Ws(t),t.userData.s=i,t}),Qo=new de;{let i=[[0,-1.55,.8,.85,1.75],[0,1.55,.8,.85,1.75],[1,0,1.5,.85,1.75],[2,-.1,1.24,.95,1.75],[3,0,1.5,.85,1.75]],t=.075,e=(...n)=>gn(...n);Qo.position.y=Go+.85;for(let[n,s,r,o,a]of i){let c=new de;c.rotation.y=n*Math.PI/2,Qo.add(c);let l=n%2?sn:he,A=a-o,h=(o+a)/2-.85;for(let u of[-1,1])e(t,A+t,.19,Fo,s+u*r/2,h,l,c),e(r+t,t,u<0?.26:.19,Fo,s,h+u*A/2+(u<0?.035:0),l,c);e(.035,A,.05,Fo,s,h,l,c),e(r,.035,.05,Fo,s,h,l,c)}Ws(Qo),an.add(Qo)}function vB(i,t){let{BW:e,BR:n}=cc,s=n*.8,r=i-(e-1)/2,o=(e-1)/12,a=(t-2.5)/(s-2.5)*-Zt;if(t<2)return Math.abs(r)<.6?Yt.red:Yt.oat;if(t>s)return t>s+1&&Math.abs(r)<2.6||Math.abs(r)<.6?Yt.red:Yt.oat;let c=Jt[0];for(let u of Jt)Math.abs(u.z-a)<Math.abs(c.z-a)&&(c=u);let l=Math.round(c.x*o*1.6);if(Math.abs(r-l)<.6)return Yt.red;let A=Math.abs(a-Pe.z)*(s-2.5)/Zt,h=Math.abs(r-Math.round(Pe.x*o*1.6));return A<1.1&&h<.6+(A<.55)?Yt.rust:Yt.navy}function BB(){let i=cc,t=Jt.length&&qe?Math.floor(et(ot.F2/(ot.limit+Se)*1.15,0,1)*i.BR):0;if(t===i.rows)return;let e=Math.min(t,i.rows),n=Math.max(t,i.rows),s=t>i.rows;for(let r=e;r<n;r++)for(let o=0;o<i.BW;o++)i.im.setColorAt(r*i.BW+o,s?vB(o,r):i.old(o,r));i.im.instanceColor.needsUpdate=!0,i.rows=t}var wm=i=>{let t=bn.findIndex(e=>e.p.y-Go<i);return t<0?ke:t},CB=wm(1.85),Fg=wm(.85),qA=1;function yB(){let i=ot.F2>0?ot.limit-1-(ot.F2-Se):ot.F1;qA=et((Fg-i)/(Fg-CB),0,1),Qo.visible=qA>.02,Qo.scale.y=Math.max(.02,qA)}var Ds=0;function SB(i){let t=pe.on?pe.p.z<Mt+he+1.3:Math.abs(at.x)<1.4&&Math.abs(at.z-Mt-he)<1.3,e=Ds;if(Ds=et(Ds+(W.home&&!t?i:-i*1.6)/1.2,0,1),Ct&&e<1&&Ds===1){let n=$n(0,Mt+he);eC(n,2.4),tr(1900,.1,.035,.06,n,.002,.8)}for(let n of xB)n.rotation.y=n.userData.s*1.9*(1-le(Ds))}var wh=new de;wh.position.set(.62,0,.75);se.add(wh);ko(.07,1.25,"#6b4a2d",0,.6,0,wh);var lc=Fe({color:"#c23a2c",roughness:1,emissive:"#5a120c",emissiveIntensity:.5}),Fr=new de;Fr.position.y=1.08;wh.add(Fr);for(let i=0;i<4;i++){let t=new kt(new ts(.1,.028,Ce(7,5),Ce(18,10)),lc);t.rotation.x=Math.PI/2+(i-1.5)*.1,t.position.y=i*.045,Fr.add(t)}var gc=new kt(new Li(new hi([Y(0,0,.1),Y(-.08,.02,.2),Y(-.14,-.2,.24),Y(-.1,-.45,.26),Y(-.18,-.6,.3)]),20,.027,6),lc);Fr.add(gc);var _B=xf(0,Y()),Em=Y(.62,1.15,.75),zo=(()=>{let i=new dr(Em,Y(.3,-.9,-Zt*.5),_B);if(Kt)return new kt(new Li(i,30,.035,4),lc);let t=Ge?300:620,e=i.getLength(),n=s=>{let r=new ei;return r.getPoint=(o,a=Y())=>{i.getPoint(o,a);let c=o*e*13+s;return a.x+=Math.cos(c)*.024,a.y+=Math.sin(c)*.024,a},new Li(r,t,.029,Ge?4:6)};return new kt(rs([n(0),n(Math.PI)]),lc)})();se.add(zo);var Rr={g:mm([["bird",0,0]],se),from:Y(),t:1,T:1,goal:null,wings:[]};Rr.g.scale.setScalar(.85);Rr.g.children[1].castShadow=!Kt;Rr.g.rotation.order="YZX";for(let i of[-1,1]){let t=new de;t.position.set(.035,.185,i*.06);let e=[3,4,4,3,2,1],n=e.reduce((a,c)=>a+c),s=new xn(Kt?Xe.geometry:pm,fs,n),r=.19,o=0;e.forEach((a,c)=>{for(let l=0;l<a;l++)s.setMatrixAt(o,je.makeBasis(Y(0,i,0),Y(-1,0,0),Y(0,0,i)).scale(gi.setScalar(r)).setPosition(-.03+c*.115*r,-.022-(l+(c>2?(c-2)*.5:0))*.15*r,i*.012)),s.setColorAt(o++,new bt("#3f7186").multiplyScalar(c===1?1.25:.95+Oe(o,3)*.12))}),s.userData.toy=1,Fn.push(s),t.add(s),Rr.g.add(t),t.userData.s=i,Rr.wings.push(t)}var ZA={post:Y(.62,1.215,.75),door:Y(1.09,2.235,Mt+he+.72),roof:Y(-1.25,Go+os+Xs+.13,Mt)};Rr.g.position.copy(ZA.post);function DB(i,t){let e=Rr,n=e.g.position,s=ot.held?W.home?"roof":"door":"post";s!==e.goal&&(Ct&&e.goal&&s!=="post"&&Bm(1/(1+n.distanceTo(at)*.15),$n(n.x,n.z)),s==="post"||!e.goal?(e.t=1,n.copy(ZA.post)):(e.from.copy(n),e.t=0,e.T=Math.max(1.4,n.distanceTo(ZA[s])/2.7)),e.goal=s);let r,o=0;if(e.t<1){e.t=Math.min(1,e.t+i/e.T);let A=ZA[s],h=le(e.t),u=Math.min(.8,e.T*.2);n.lerpVectors(e.from,A,h),n.x=Pt(e.from.x,A.x,h)-(s==="door"?.95*Math.sin(Math.PI*h):0),n.y+=4*u*h*(1-h)+Math.sin(t*17)*.02,r=Math.atan2(A.z-e.from.z,-(A.x-e.from.x)),o=Math.min(1,e.t*9,(1-e.t)*9)}else r=s==="post"?.18+Math.sin(t*.5)*.16:Math.atan2(at.z-n.z,n.x-at.x)+Math.sin(t*.4)*.3;s==="roof"&&e.t===1&&(r=.3);let a=r-e.g.rotation.y;e.g.rotation.y+=Math.atan2(Math.sin(a),Math.cos(a))*Math.min(1,i*5);let c=t%3.1;e.g.rotation.z=o*.12+(e.t===1&&c<.5?Math.sin(c*Math.PI*4)*.07:0);for(let A of e.wings)A.rotation.x=-A.userData.s*o*(1.5+Math.sin(t*21)*.75);if(hf.length&&!--Pg){if(kA=kA||Is(4,3),cs.push(mm([hf.shift()],ps,kA)),Pg=8,Cf.length){let A=Fn.length;if(Cf.shift()(),Si||Ge)for(let h of Fn.slice(A))h.geometry=kA,h.castShadow=!1}if(!hf.length&&!Ge&&!Si)for(let A of dm)A.onBeforeCompile=EB,A.needsUpdate=!0}if(Kt){let A=Ft.getWorldPosition(ie).distanceTo(n)<6&&!(W.home&&s==="roof");e.g.children[0].visible=A;for(let h of e.wings)h.visible=A;cc.im.visible=Ft.getWorldPosition(ie).distanceTo(ge.set(0,1,Mt))<5.5}let l=yr?0:Ft.getWorldPosition(ie).distanceTo(ge.set(0,1,Mt));ps.visible=!yr&&(l<9||Rt.k>0||Qt.gust||ot.F1>ke*.4&&ot.F2<ke*.6)}var kn,ut={state:0,g:new de,legs:[],pos:Pe.clone(),t:0,sit:0,still:0};{let i="#d58a42",t="#b3632c",e="#f1e2c8",n=(()=>{let f=[-1,1].map(M=>{let x=new Ne(1,5,4);return x.scale(.052,.098,.04),x.rotateZ(-M*.5),x.translate(M*.042,0,0),x}),p=[],w=[],g=[],d=0;for(let M of f){p.push(...M.attributes.position.array),w.push(...M.attributes.normal.array);for(let x of M.index.array)g.push(x+d);d+=M.attributes.position.count}let E=new be;return E.setAttribute("position",new Xt(p,3)),E.setAttribute("normal",new Xt(w,3)),E.setIndex(g),E})(),s=kn=(f,p,w,g)=>{let d=[],E=B=>{let D=B*(f.length-1),_=Math.min(f.length-2,D|0),I=le(D-_);return f[_].map((R,T)=>Pt(R,f[_+1][T],I))},M=0;for(let B=1;B<f.length;B++)M+=Math.hypot(f[B][0]-f[B-1][0],f[B][1]-f[B-1][1],(f[B][3]||0)-(f[B-1][3]||0));let x=Math.max(3,Math.round(M/(p*.115)));for(let B=0;B<x;B++){let D=(B+.5)/x,[_,I,R,T=0]=E(D),[H,U,,V=0]=E(Math.min(1,D+.03)),P=Math.max(5,Math.round(3.14*(I+R)/(p*.15)));for(let O=0;O<P;O++){let G=(O+B%2*.5)/P*6.283,K=Math.sin(G),it=Math.cos(G),ct=Y(K*(U-I),H-_,it*(U-I)+V-T).normalize(),dt=Y(it,0,-K),k=Y(0,0,0).crossVectors(dt,ct).normalize();d.push([Y(K*I,_,T+it*R),eh(dt,Y(0,0,0).crossVectors(k,dt).normalize(),k),w(G,D)])}}let y=new xn(n,fs,d.length);d.forEach(([B,D,_],I)=>{y.setMatrixAt(I,je.compose(B,D,gi.setScalar(p))),y.setColorAt(I,new bt(_).multiplyScalar(.93+js()*.12))}),y.castShadow=y.receiveShadow=!0,y.frustumCulled=!1,Fn.push(y),g.add(y);let v=new ui(f.map(B=>new Et(B[1]*.93,B[0])),Ce(12,7)),m=new kt(v,Fe({color:t,roughness:1,side:hn}));return m.scale.z=f[1][2]/f[1][1],f.some(B=>B[3])||g.add(m),y},r=(f,p,w,g,d,E,M,x,y={})=>{let v=new kt(new Ne(1,Ce(18,8),Ce(12,6)),Fe({color:f,roughness:.9,...y}));return v.scale.set(d,E,M),v.position.set(p,w,g),v.castShadow=!0,x.add(v),v},o=ut.torso=new de;o.position.set(0,.23,-.15),ut.g.add(o);let a=new de;a.rotation.x=Math.PI/2,a.position.z=-.09,o.add(a);let c=f=>Math.cos(f)<-.1,l=f=>Math.cos(f)>.72;s([[0,.03,.03],[.03,.095,.1],[.11,.118,.125],[.24,.1,.108],[.36,.108,.118],[.44,.09,.095],[.48,.045,.05]],.3,(f,p)=>l(f)?e:c(f)&&p*6.5%1<.42?t:i,a),r(e,0,-.01,.3,.088,.092,.075,o),r(i,0,.01,.02,.098,.1,.09,o);let A=ut.head=new de;A.position.set(0,.135,.4),o.add(A);let h=new de;h.rotation.x=Math.PI/2,h.position.z=-.1,A.add(h),s([[0,.04,.035],[.03,.1,.088],[.09,.13,.11],[.15,.118,.1],[.19,.075,.068],[.21,.03,.028]],.27,(f,p)=>p>.74&&Math.cos(f)>-.2?e:c(f)&&Math.abs(Math.sin(f*4))>.75&&p<.75?t:i,h);for(let f of[1,-1]){r(e,f*.032,-.036,.098,.036,.027,.026,A),r("#d3dc62",f*.056,.024,.097,.031,.032,.018,A,{roughness:.2}),r("#14181a",f*.056,.024,.112,.013,.026,.008,A,{roughness:.1}),r("#fff",f*.063,.036,.12,.005,.005,.004,A,{emissive:"#fff",emissiveIntensity:.6});let p=new de;(ut.ears??(ut.ears=[])).push(p),p.userData.s=f,p.position.set(f*.075,.085,-.015),p.rotation.set(-.1,f*.25,-f*.3),A.add(p),s([[0,.05,.026],[.04,.037,.021],[.08,.018,.013],[.105,.006,.006]],.22,()=>i,p);let w=r("#d99a8c",0,.032,.021,.024,.036,.007,p);w.rotation.x=-.12;for(let g of[-.012,.004]){let d=new kt(new Mi(.0016,.0016,.13,4),new ti({color:"#f7efe0"}));d.position.set(f*.11,-.036+g,.1),d.rotation.set(0,f*.25,1.57+f*g*9),A.add(d)}for(let g of[!0,!1]){let d=new de;d.position.set(f*.062,g?-.015:.215,g?.3:-.14),(g?o:ut.g).add(d),s([[-.215,.03,.034],[-.2,.036,.042],[-.17,.03,.032],[-.08,.032,.036],[0,g?.042:.06,g?.05:.085],[.05,.03,.04]],.22,(E,M)=>M<.3?e:M*5%1<.35?t:i,d),d.userData.front=g,ut.legs.push(d)}}r("#c9746a",0,-.012,.122,.014,.01,.008,A),ut.tail=new de,ut.tail.position.set(0,.28,-.23),ut.g.add(ut.tail);let u=f=>f>.84?e:f*6%1<.4?t:i;s([[0,.034,.034,0],[.08,.032,.032,-.075],[.18,.031,.031,-.1]],.22,(f,p)=>u(p*.4),ut.tail),ut.tip=new de,ut.tip.position.set(0,.18,-.1),ut.tail.add(ut.tip),s([[0,.031,.031,0],[.1,.032,.032,.025],[.18,.033,.033,.085],[.22,.012,.012,.12]],.22,(f,p)=>u(.4+p*.6),ut.tip);for(let f of ut.legs)Ws(f);Ws(A),Ws(o,[A,...ut.legs]),Ws(ut.tail);{let f=[-1,1].map(p=>new Ne(1,Ce(14,7),Ce(8,4)).scale(.035,.035,.0265).translate(p*.056,0,.097));ut.lids=new kt(rs(f),Fe({color:t,roughness:1})),ut.lids.visible=!1,A.add(ut.lids)}ut.g.position.copy(Pe),ut.g.scale.setScalar(1.3),ut.g.rotation.y=-.7,se.add(ut.g)}zn.has("nocat")&&(ut.g.visible=!1);var uf=Y(0,0,0),vi=Y(0,0,0);function zA(i,t){let e=Jt.length-1,n=et(i,0,e),s=n|0,r=Jt[s],o=Jt[Math.min(e,s+1)],a=n-s,c=Ft.aspect<1&&!me.xr.isPresenting,l=Qt.on?c?.4:.62:c?-.45:-.85,A=Pt(r.h,o.h,a),h=Pt(r.z,o.z,a);return t.set(Pt(r.x,o.x,a)+Math.cos(A)*l,zi(h)+.06,h-Math.sin(A)*l),A}function Wa(i,t,e,n){ut.hop={a:ut.g.position.clone(),b:i.clone(),t:0,T:t,h:e},ut.mode=n}function bB(i,t){let e=ut,n=e.g,s=n.position,r=(w,g,d)=>{let E=Math.atan2(w,g)-n.rotation.y;n.rotation.y+=Math.atan2(Math.sin(E),Math.cos(E))*Math.min(1,i*d)},o=0,a=0,c=0;if(e.state===0&&ot.held&&n.visible){let w=Math.hypot(at.x-Pe.x,at.z-Pe.z);Ct&&t>(e.call||0)&&(e.call&&!Qt.on&&Og(.5/(1+w*.12),$n(s.x,s.z)),e.call=t+(e.call?22+Math.random()*10:1.6)),w<2.5&&(e.state=1,e.t=0,e.mode="ready",Ct&&(Qt.on?[72,76,79].forEach((g,d)=>mn(wn(g),d*.09,.5)):Og(1,$n(s.x,s.z))))}if(e.state){e.t+=i;let w=Math.abs(at.x)<sn&&Math.abs(at.z-Mt)<he,g=oi+16,d=Oo()-3,E=e.hop;if(E){E.t=Math.min(1,E.t+i/E.T);let M=E.t;e.mode==="rim"&&Jt.length&&zA(e.row,E.b),s.lerpVectors(E.a,E.b,M),s.y+=4*E.h*M*(1-M);let x=E.b.x-E.a.x,y=E.b.z-E.a.z;if(r(x,y,12),a=-Math.atan2(E.b.y-E.a.y+4*E.h*(1-2*M),Math.hypot(x,y)+.3)*.75,c=Math.sin(Math.PI*Math.min(1,M*1.15)),e.still=0,M===1&&(e.hop=null,Ct)){let v=$n(s.x,s.z);Vn(.5,v),Vn(.34,v,.11)}}else if(e.mode==="ready")r(at.x-s.x,at.z-s.z,6),e.t>.85&&d>3&&(e.row=et(oi+11,1,d),zA(e.row,vi),Wa(vi,1.15,.8,"rim"),Ct&&Vn(.4,$n(s.x,s.z)));else if(e.mode==="shelf")yf(s),W.home||Wa(vi.set(-.6,.13,Mt+.5),.7,.3,"ground");else if(Qt.on&&W.homeT>.9&&Math.abs(s.z-Mt)<he-.2)Wa(yf(vi),.95,.75,"shelf");else if(e.mode==="rim")if(!Jt.length||ot.F2>0||qe&&g>qe-5){let M=Jt[Jt.length-1];vi.set(M?M.x*.5:0,.02,M?Math.min(M.z-.5,-Zt-1.4):-Zt-1.6),Wa(vi,.6,.35,"ground")}else{let M=et(g,1,Math.max(1,d))-e.row,x=Math.abs(M)<.6?0:et(M*3.2,-27,27);e.row=et(e.row+x*i,0,Jt.length-1);let y=zA(e.row,s),v=x<0?-1:1;o=Math.abs(x)*Lo,o>.15?r(-Math.sin(y)*v,-Math.cos(y)*v,11):e.still>.5&&r(at.x-s.x,at.z-s.z,3)}else{let M=!qe||ot.F2<=0&&g<qe-14,x=Mt+he,y,v;if(M&&Jt.length>6){let _=Math.max(1,Math.min(qe?qe-12:d,d));zA(_,vi),y=vi.x*.6,v=vi.z-1,Math.hypot(vi.x-s.x,vi.z-s.z)<2.2&&(e.row=_,Wa(vi,.6,.5,"rim"))}else w&&at.z<Mt+1.3?(y=-1.25,v=Mt+.45):(y=-.45,v=x-.75);s.z>x-.1!=v>x-.1&&Math.abs(s.x)>.4?(y=0,v=x+(s.z>x?.35:-.3)):s.z>x+.3&&v<x&&(y=0);let m=y-s.x,B=v-s.z,D=Math.hypot(m,B);if(!e.hop){D>.12?(o=Math.min(3.3,.5+D*2.2),s.x+=m/D*Math.min(D,o*i),s.z+=B/D*Math.min(D,o*i),r(m,B,9)):e.still>.5&&r(at.x-s.x,at.z-s.z,2.5);let _=s.z,I=Math.abs(_-Mt)<he&&Math.abs(s.x)<sn?.13:0;s.y=Pt(s.y,I,Math.min(1,i*9))}}}let l=Math.min(1,o);e.still=o>.1||e.hop?0:e.still+i,e.sit=Pt(e.sit,e.still>.5?1:0,Math.min(1,i*(e.hop?14:5)));let A=e.sit,h=e.mode==="ready"&&e.t>.4?Math.min(1,(e.t-.4)*4):0;if(n.rotation.order="YXZ",n.rotation.x=Pt(n.rotation.x,a,Math.min(1,i*12)),e.torso.rotation.x=-.72*A*(1-h*.6),e.torso.position.y=.23-.1*A-.05*h,e.legs.forEach((w,g)=>{let d=Math.sin(t*13+(g%3?Math.PI:0))*.6*l;w.userData.front?(w.rotation.x=d+.72*A-1.15*c,w.scale.y=1+.42*A):(w.rotation.x=d-1.25*A+1.05*c,w.position.y=.215-.13*A,w.position.z=-.14+.03*A)}),e.tail.position.y=.28-.17*A,e.head.rotation.x=.72*A*(1-h*.6),e.tail.rotation.set(Math.sin(t*1.3)*.1-.35*A-.5*c,0,Math.sin(t*(h?9:1.9))*.3),o<.1&&!e.hop){let w=vr||at;uf.set(w.x-s.x,0,w.z-s.z);let g=Math.atan2(uf.x,uf.z)-n.rotation.y;e.head.rotation.y=Pt(e.head.rotation.y,et(Math.atan2(Math.sin(g),Math.cos(g)),-1.1,1.1),Math.min(1,i*4))}else e.head.rotation.y*=.9;let u=et(e.still-.6,0,1),f=t%4.7,p=u*le(et(f<1?f/.4:(1.6-f)/.6,0,1));e.lids.visible=p>.04,e.lids.scale.y=Math.max(.04,p),e.lids.position.y=.024+.034*(1-p),e.ears.forEach((w,g)=>{let d=(t+g*3.1)%6.3,E=d<.5?Math.sin(d/.5*Math.PI*3)*(1-d/.5)*u:0;w.rotation.z=-w.userData.s*(.3+.3*E),w.rotation.y=w.userData.s*(.25+.35*E)}),e.tip.rotation.z=Math.sin(t*2.3)*.28+u*Math.max(0,Math.sin(t*.9))*Math.sin(t*6.5)*.3,e.tip.rotation.x=u*Math.sin(t*1.1)*.2,e.head.rotation.z=u*Math.sin(t*.55)*.09,e.torso.scale.x=1+u*Math.sin(t*2.1)*.012}function mn(i,t,e=1){for(let[n,s]of[[1,.06*e],[2,.016*e],[3,.005*e]]){let r=Ct.createOscillator(),o=Ct.createGain(),a=_i()+t;r.frequency.value=i*n,o.gain.setValueAtTime(0,a),o.gain.linearRampToValueAtTime(s,a+.008),o.gain.exponentialRampToValueAtTime(4e-4,a+1.7/n),r.connect(o).connect(qs),r.start(a),r.stop(a+1.8)}}var Qt={on:!1,gust:0,near:!0,far:0,s:1,r:Y(),home:null,from:Y(),turn:0,wool:null},jA=1.6,No=5.6,yf=i=>ps.localToWorld(i.set(...qf)),nn={eye:Y(0,0,Mt),p:new hi([Y(),Y(.2,1.2,Mt+.1),Y(.02,1.42,Mt+2.3),Y(-.25,2.1,Mt+7),Y(-.4,2.3,-3.4),Y()]),at:new hi([Y(),Y(.12,.9,Mt-1.86),Y(.02,1.05,Mt-1.4),Y(.1,1.3,Mt),Y(.2,1.2,Mt+1),Y()]),to:Y()};function Mm(){let i=Rt.thing,t=Rt.k;if(Rt.open&&fc(),Rt.k=0,Rt.near=0,!Qt.home){let e=ut.lids.visible;ut.lids.visible=!1;let n=Qt.home=ut.g.clone();ut.lids.visible=e,n.position.set(-1.62,.66,Mt-.95),n.rotation.set(0,.75,0),se.add(n),n.traverse(s=>{s.isInstancedMesh&&Fn.push(s)});for(let s of ut.g.children)s.visible=!1}{let e={},n=i.userData,s=n.wools.map(()=>0);for(let o of n.kind)s[o]++;let r=0;n.wools.forEach((o,a)=>{o.getHSL(e,Mn),e.h>.03&&e.h<.13&&e.s>.3&&e.l<.8&&(r+=s[a])}),Qt.home.visible=r<n.kind.length*.35}se.attach(i),Qt.gust=.001,Qt.on=!1,nn.p.points[0].copy(t>.5?ie.copy(Hf).setZ(Hf.z+(Ft.aspect<1?.3:0)):Y(-.1,1.5,Mt+1)),nn.at.points[0].copy(zm),Fr.visible=zo.visible=!1,vh&&(Qt.gust=No),Ct&&OB()}var Qg=[Y(Pe.x-.75,Pe.y+.62,Pe.z+2.15),Y(Pe.x-.08,Pe.y+.22,Pe.z)],Eh=3.1;function xm(i){let t=le(et((i-.55)/4.6,0,1));if(nn.p.points[5].copy(Qg[0]),Ft.aspect<1&&(nn.p.points[5].z+=.7),nn.at.points[5].copy(Qg[1]),nn.p.getPoint(t,nn.eye),nn.at.getPoint(t,nn.to),Qt.eye){let e=le(et((Qt.eye-Eh)/1.5,0,1));ie.copy(Ae.position).setY(Ae.position.y+1.62),nn.eye.lerp(ie,e),nn.eye.y+=.9*Math.sin(Math.PI*e),ie.add(ge.set(-Math.sin(W.yaw)*14,Math.sin(W.pitch)*14,-Math.cos(W.yaw)*14)),nn.to.lerp(ie,e)}}var IB=[[.02,()=>ff(300,.1,1.5,1.3)],[.1,()=>Vn(.7,.1)],[.28,()=>Vn(.8,.16)],[.46,()=>Vn(.9,.1)],[.64,()=>Vn(1,.16)],[.8,()=>{ff(420,.17,1.7,1.1),mn(wn(55),0,.8)}],...[60,62,64,67,69,72,74,76].map((i,t)=>[1+t*.33,()=>mn(wn(i),0,.85)]),[1.9,()=>{hs("tap"+(Math.random()*8|0),di.tap*1.6,.3),ff(360,.17,1.8,1)}],[4.7,()=>mn(wn(67),0,.6)]],ff=(i,t,e,n)=>{tr(i,t,e,0,-.3,n,.9),tr(i*1.5,t*.4,e*.8,.15,.35,n,1.1)};function TB(i,t){for(let[e,n]of IB)i<e&&t>=e&&n()}var Sf={m:null,t:0};function RB(i,t){let e=Sf;if(!e.m){let r=new hi([Y(-.5,0,0),Y(-.2,.1,.05),Y(.05,-.06,-.04),Y(.3,.07,.03),Y(.5,-.02,0)]);e.m=new xn(new Li(r,14,.013,4),Fe({roughness:1}),16),e.m.frustumCulled=!1;let o=[Yt.oat,Yt.red,Yt.must,Yt.oat,Yt.teal];for(let a=0;a<16;a++)e.m.setColorAt(a,o[a%5]);se.add(e.m)}let n=i>.5&&i<No-.5;if(e.m.visible=n,!n)return;ge.copy(nn.to).sub(nn.eye).setY(0).normalize();let s=Math.atan2(-ge.z,ge.x);for(let r=0;r<16;r++){let o=(i*(.55+Oe(r,1)*.35)+Oe(r,2))%1,a=.5+1.3*Oe(r,3),c=r*2.4+i*.9;ie.copy(t).addScaledVector(ge,Pt(-2.2,5,o)),ie.x+=-ge.z*Math.cos(c)*a,ie.z+=ge.x*Math.cos(c)*a,ie.y+=.25+Math.sin(c)*a*.7+.18*Math.sin(i*6+r),on.setFromEuler(new Sn(Math.sin(i*5+r)*.8,s,Math.sin(i*4+r*2)*.35,"YXZ")),e.m.setMatrixAt(r,je.compose(ie,on,gi.set(.36,1.1,1.1).multiplyScalar(Math.sin(o*3.1416)*(.7+.5*Oe(r,5))+.001)))}e.m.instanceMatrix.needsUpdate=!0}var vm={p:null,v:[],t:9};function Yf(i,t,e,n=26,s=1.5){let r=vm;r.p||(r.p=new ur(new be,new Us({color:"#fff",size:.085,transparent:!0,opacity:.9,depthWrite:!1,map:us.material.map})),r.p.geometry.setAttribute("position",new Xt(new Float32Array(90),3)),r.p.frustumCulled=!1,se.add(r.p));let o=r.p.geometry.attributes.position;r.v=[];for(let a=0;a<30;a++){let c=a*2.4,l=a<n?.5+Oe(a,4):0;o.setXYZ(a,i+Math.cos(c)*.2,a<n?t+.06:-99,e+Math.sin(c)*.2),r.v.push([Math.cos(c)*l*1.1,s*(.5+Oe(a,6)*.9),Math.sin(c)*l*1.1])}r.t=0,r.p.visible=!0,o.needsUpdate=!0}function PB(i){let t=vm;if(t.t>1.3||!t.p){t.p&&(t.p.visible=!1);return}t.t+=i;let e=t.p.geometry.attributes.position;t.v.forEach((n,s)=>{n[1]-=4.6*i,e.setXYZ(s,e.getX(s)+n[0]*i,e.getY(s)+n[1]*i,e.getZ(s)+n[2]*i)}),t.p.material.opacity=.9*(1-t.t/1.3),e.needsUpdate=!0}function Xf(){Qt.land=Ze,Qt.shook=!1,Sf.m&&(Sf.m.visible=!1),Yf(Pe.x,Pe.y,Pe.z),Qt.eye=Qt.gust>=No&&!vh?.001:0,Qt.gust=0,Qt.on=!0,Qt.s=jA,Fr.visible=zo.visible=gc.visible=!0,Object.assign(ut,{mode:"",hop:null,state:0}),ut.g.position.copy(Pe),W.used=Ze,Uo=!0,Ct&&(Vn(1.2,$n(Pe.x,Pe.z)),mn(wn(48),0,.7),mn(wn(60),.02,.7))}function FB(i,t){let e=Ks;if(!e.g){if(Ze<.4)return;let o=Kt?0:Ge?5:9;e.g=new kt(rs([new Ne(.2,Kt?8:12,Kt?6:8),...[...Array(o)].map((a,c)=>new ts(.2-c%3*.012,.037,Ge?4:6,Ge?12:26).applyMatrix4(new Be().makeRotationFromEuler(new Sn(c*1.13,c*2.4,c*.7))))]),Fe({color:Yt.teal,roughness:1})),e.g.castShadow=!Ge,se.add(e.g)}let n=e.g;if(!e.on){let o=t%3.4,a=o<.6?Math.sin(o/.6*Math.PI):0;n.visible=!0,n.scale.setScalar(1),n.position.set(Pn.x,Pn.y+.2+a*.22,Pn.z),n.rotation.set(0,Math.floor(t/3.4)*1.3+le(et(o/.6,0,1))*1.3,0),ot.held&&ot.F2<=0&&Jt.length&&Math.hypot(at.x-Pn.x,at.z-Pn.z)<2.2&&(e.on=!0,e.t=0,e.from=-1,Ct&&(Vn(1,-.4),[67,71,74,79].forEach((c,l)=>mn(wn(c),l*.1,.7))));return}if(!n.visible)return;e.t+=i;let s=Math.min(1,e.t/1.15),r=Jt[Math.max(0,Math.min(Jt.length-1,Oo()|0))]||Pn;n.position.set(Pt(Pn.x,r.x,s),Pt(Pn.y+.2,zi(r.z)+.15,s)+3.4*s*(1-s),Pt(Pn.z,r.z,s)),n.rotation.x=s*9,n.scale.setScalar(1-.75*s*s),s===1&&(n.visible=!1)}var Cr={bend:{value:new L},tall:{value:.4},flop:{value:new Je(0,0,0,0)},size:{value:new Et(.4,.4)},f:Y(),fv:Y(),x:0,z:0,vx:0,vz:0,y:0,vy:0,last:Y(),v:Y()},Lg=i=>{let t=i.clone(),e=i.onBeforeCompile;return t.emissive=i.emissive,t.onBeforeCompile=(n,s)=>{e.call(t,n,s),n.uniforms.bend=Cr.bend,n.uniforms.tall=Cr.tall,n.uniforms.flop=Cr.flop,n.uniforms.size=Cr.size,n.vertexShader=`uniform vec3 bend;uniform float tall;uniform vec4 flop;uniform vec2 size;
`+n.vertexShader.replace("#include <project_vertex>",`vec4 mvPosition = vec4(transformed, 1.);
#ifdef USE_INSTANCING
 mvPosition = instanceMatrix * mvPosition;
#endif
 { vec2 out2 = vec2(mvPosition.x / size.x, (mvPosition.y - .42 * size.y) / (.6 * size.y)); float w = smoothstep(.62, 1.12, length(out2)) * smoothstep(.12, .45, mvPosition.y / size.y); w *= w; mvPosition.xyz += flop.xyz * w * size.y + vec3(.5, .8, 1.) * w * flop.w * size.y * sin(flop.w * 40. + mvPosition.x * 9. / size.x + mvPosition.y * 7. / size.y);
   float h = clamp(mvPosition.y / tall, 0., 1.2), a = bend.z * (h - .5), c = cos(a), n = sin(a); mvPosition.xz = mat2(c, -n, n, c) * mvPosition.xz + bend.xy * h * h * tall; mvPosition.y -= dot(bend.xy, bend.xy) * h * h * tall * .4; }
 mvPosition = modelViewMatrix * mvPosition; gl_Position = projectionMatrix * mvPosition;`)},t.customProgramCacheKey=()=>"soft"+i.type+(i===fs),t};function QB(i,t,e,n){let s=Cr,r=ge.copy(i.position).sub(s.last).divideScalar(Math.max(t,.004));if(s.last.copy(i.position),r.length()>14||vh){s.v.set(0,0,0);return}let o=i.rotation.y,a=Math.cos(o),c=Math.sin(o),l=et((r.x-s.v.x)*5,-40,40),A=et((r.z-s.v.z)*5,-40,40),h=et((r.y-s.v.y)*5,-45,45);s.v.copy(r),s.vx+=(-(a*l-c*A)*.9-s.x*150-s.vx*8)*t,s.vz+=(-(c*l+a*A)*.9-s.z*150-s.vz*8)*t,s.vy+=(-h*.8-s.y*190-s.vy*9)*t,s.x=et(s.x+s.vx*t,-.5,.5),s.z=et(s.z+s.vz*t,-.5,.5),s.y=et(s.y+s.vy*t,-.3,.3);{let f=s.f,p=s.fv,w=-(a*l-c*A)*1.5-(Qt.spin||0)*0,g=-(c*l+a*A)*1.5,d=78,E=5.2;p.x+=(w-f.x*d-p.x*E)*t,p.y+=(-h*1.7-f.y*d-p.y*E)*t,p.z+=(g-f.z*d-p.z*E)*t,f.addScaledVector(p,t),f.clampScalar(-.42,.42);let M=o-(s.yaw??o);s.yaw=o,s.sp=Pt(s.sp||0,et(Math.atan2(Math.sin(M),Math.cos(M))/Math.max(t,.004),-14,14),Math.min(1,t*16)),s.flop.value.set(f.x+e*.2*Math.sin(n*9.1),f.y+e*.16*Math.sin(n*11.3+1),f.z+e*.24*Math.sin(n*7.9+2)+et(s.sp*.035,-.3,.3),e*.09),s.size.value.set(Math.max(.05,(i.userData.wide||.4)/2),Math.max(.12,i.userData.high||.4))}s.tall.value=Math.max(.12,i.userData.high||.4),s.bend.value.set(s.x+e*(.2*Math.sin(n*8.3)+.1*Math.sin(n*13.7)),s.z+e*.16*Math.sin(n*6.1+1),e*.5*Math.sin(n*5.2));let u=1+s.y;i.scale.multiply(gi.set(1/Math.sqrt(u),u,1/Math.sqrt(u)))}var tc={m:null,n:0,x:0,z:0,s:1,max:Ce(Ge?60:110,30)};function LB(i,t,e,n,s=0){let r=tc;if(!r.m){let h=document.createElement("canvas");h.width=64,h.height=128;let u=h.getContext("2d");u.fillStyle="#fff",u.fillRect(0,0,64,128),u.filter="blur(3px)";for(let[f,p,w]of[[42,20,34],[98,16,20]])u.fillStyle="#8fa9cc",u.beginPath(),u.ellipse(32,f,p,w,0,0,7),u.fill(),u.fillStyle="#b4c6de",u.beginPath(),u.ellipse(34,f+3,p*.66,w*.7,0,0,7),u.fill();u.filter="none",u.strokeStyle="#8ea6c755",u.lineWidth=2;for(let f=18;f<116;f+=9)if(f<70||f>84){u.beginPath();for(let p of[22,34])u.moveTo(p,f-4),u.lineTo(p+5,f+2),u.lineTo(p+10,f-4);u.stroke()}r.m=new xn(new ni(.21,.42).rotateX(-Math.PI/2),new ti({map:new fr(h),blending:Ll,blendSrc:Hl,blendDst:Ul,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),r.max),r.m.material.map.colorSpace=Oi,r.m.count=0,r.m.frustumCulled=!1,se.add(r.m)}let o=Math.cos(e),a=Math.sin(e),c=i+o*s,l=t-a*s,A=.18;ge.set(pn(c-A,l)-pn(c+A,l),2*A,pn(c,l-A)-pn(c,l+A)).normalize(),on.setFromUnitVectors(ds,ge).multiply(new An().setFromAxisAngle(ds,e)),r.m.setMatrixAt(r.n%r.max,je.compose(ie.set(c,pn(c,l)+.012,l),on,gi.setScalar(n))),r.n++,r.m.count=Math.min(r.max,r.n),r.m.instanceMatrix.needsUpdate=!0}var HB=(i,t)=>{var s;let[e,n]=$s(i);return(t>Math.max(e+.15,ot.F1>0?.85:0)||t<n-.15)&&!(Math.abs(i)<sn+.35&&Math.abs(t-Mt)<he+.35)&&(t>-1||ot.F1<Se||Math.abs(i-(((s=Jt[Jt.length-1])==null?void 0:s.x)||0))>1.6||t<-Zt-.7)};function UB(){let i=tc,t=Math.hypot(at.x-i.x,at.z-i.z);t<.43||(t<2&&HB(at.x,at.z)&&(LB(at.x,at.z,Math.atan2(-(at.x-i.x),-(at.z-i.z)),1,i.s*.11),i.s=-i.s),i.x=at.x,i.z=at.z)}function NB(i,t){UB(),FB(i,t),PB(i);let e=Rt.thing;e&&(Qt.on||Qt.gust||e.userData.im.count>=e.userData.n&&!e.userData.still)?(!Qt.on&&!Qt.gust&&e.scale.setScalar(1),Hg(i,t),Rt.thing===e&&QB(e,i,Qt.gust?le(et(Qt.gust/.7,0,1))*(1-le(et((Qt.gust-4)/1.2,0,1))):0,t)):Hg(i,t)}function Hg(i,t){let e=Rt.thing;if(!e)return;let n=Qt,s=e.userData;if(!n.on&&!n.gust){{let B=(Ze-s.born-Qf-.25)/4,D=et(B,0,1),_=D*D*D*(D*(D*6-15)+10);if(s.im.count>=s.n&&!Rt.busy){let I=e.rotation.y;e.rotation.y=-.12+(D<.5?1.25:1)*Math.sin(_*6.283),n.spin=Pt(n.spin||0,et((e.rotation.y-I)/Math.max(i,.004),-5,5),.15)}}Ze-s.born>Qf+(Rt.open?4.5:1.3)&&!Rt.busy&&!Ci&&(!Rt.open||Ch.dataset.s==="done")&&Mm();return}if(n.gust){let B=n.gust,D=n.gust=Math.min(No,n.gust+i),_=et((D-.75)/3.35,0,1),I=et((D-4.1)/1.35,0,1),R=le(et((D-.75)/.9,0,1));if(xm(D),Ct&&TB(B,D),I)e.position.lerpVectors(n.from,Pe,I),e.position.y+=4*.8*I*(1-I),e.rotation.set(0,Pt(0,-.6,I),Pt(n.turn,-6.283,le(I))),B<4.1&&Ct&&(mn(wn(60),0,.6),Vn(.6,0));else{let T=Math.min(1,D/.5),H=Math.sin(Math.PI*_);ie.copy(nn.to).sub(nn.eye).normalize().multiplyScalar(Pt(1.15,2.5,_)).add(nn.eye),ie.x+=(Math.sin(D*2.1)*.62+Math.sin(D*5.3)*.12)*R,ie.y+=-.12+(Math.sin(D*2.9+.6)*.3-.22*Math.max(0,Math.sin(D*1.7))**6+Math.sin(D*7.1)*.05)*R,yf(e.position).lerp(ie,R),e.position.y+=(1-R)*Math.abs(Math.sin(D*19))*.025*T,e.rotation.set((Math.sin(D*3.7)*.3-6.283*le(et((_-.1)/.3,0,1)))*R,-.12+(Math.sin(D*2.3)*.9+Math.sin(D*7.3)*.15)*R,Pt(Math.sin(D*19)*.13*T,Math.sin(D*5)*.4+Math.sin(D*9.7)*.13-6.283*le(et((_-.52)/.36,0,1)),R)),n.from.copy(e.position),n.turn=e.rotation.z+6.283*(_>.7?1:0)}n.s=Pt(1,jA,le(et((D-1.2)/2.5,0,1))),e.scale.setScalar(n.s),s.foot.visible=!R,Fr.visible=zo.visible=gc.visible=I>0,er.visible=!1,RB(D,e.position),D>=No&&Xf();return}let r=ut.hop,o=ut.g.position,a=Math.min(.4,Math.hypot(o.x-n.r.x,o.z-n.r.z));n.r.copy(o),n.far+=r?0:a/.5;let c=n.go=Pt(n.go||0,!r&&a/Math.max(i,.001)>.25?1:0,Math.min(1,i*9));!r&&a<.001&&c<.1&&(n.far=Math.round(n.far));let l=Math.abs(Math.sin(Math.PI*n.far)),A=t%2.6,h=ut.state||A>.5?0:Math.sin(A/.5*Math.PI),u=Math.max(l*c,h*.8),f=1-.13*Math.max(0,1-u*3)*Math.max(c,h>0?1:0)-(ut.mode==="ready"&&!r?.24*le(et((ut.t-.35)/.35,0,1))*(1-le(et((ut.t-.8)/.06,0,1))):0),p=ut.mode==="shelf";n.s=p?r?Pt(jA,1,r.t):1:Pt(n.s,jA,Math.min(1,i*6)),e.position.copy(o),e.position.y+=u*.17,e.scale.set(n.s*(2-f),n.s*f,n.s*(2-f));let w=n.eye&&n.eye<Eh+.6?Math.atan2(nn.eye.x-o.x,nn.eye.z-o.z):Math.atan2(at.x-o.x,at.z-o.z),g=p?-.12:at.z>o.z-.8?et(w,-.65,.65):w,d=Ze-(n.land??-99),E=!r&&!ut.state&&ut.mode!=="ready",M=E&&d<1.35,x=E&&d>1.35&&d<3.5?le(et((d-1.7)/.35,0,1))*le(et((3.5-d)/.5,0,1)):0,y=E&&d>5&&at.distanceTo(o)>5?.95*le(et((Math.sin(t*.55)-.25)*2.2,0,1))-.5*le(et((-Math.sin(t*.55)-.5)*2.4,0,1)):0,v=(M?.75:g+y)-e.rotation.y,m=E&&d>.4&&d<1.3?Math.sin((d-.4)/.9*3.1416):0;if(m&&!n.shook&&(n.shook=!0,Yf(o.x,o.y+.35,o.z,16,.8)),e.rotation.y+=Math.atan2(Math.sin(v),Math.cos(v))*Math.min(1,i*(E&&d>3.5?3:6)),n.wag=Math.sin(d*36)*.3*m,e.rotation.y+=n.wag-(n.wagged||0),n.wagged=n.wag,e.rotation.x=-.1*x,e.rotation.z=x?.24*x:r?r.T>.9?-6.283*le(r.t):0:(Math.floor(n.far)%2?1:-1)*l*.16*c+(p?0:.045*Math.sin(t*2.1)*(1-c)),Ct&&!r&&Math.floor(n.far)!==n.beat&&(n.beat=Math.floor(n.far),c>.3&&Vn(.3,$n(o.x,o.z))),s.foot.visible=u<.5&&!r,Ct&&at.distanceTo(o)<11&&h>0&&!n.call&&(t/2.6|0)%2){let B=s.voice??(s.voice=[60,62,64,67,69][s.im.count%5]),D=$n(o.x,o.z);Vn(.6,D),mn(wn(B),0,.6),mn(wn(B+7),.16,.6)}n.call=h>0,n.near=Ft.getWorldPosition(ie).distanceTo(o)<7}var OB=()=>{for(let i of[.9,1])Bm(i,0)};function hs(i,t,e=0,n=0,s=1,r=.35){if(!Ac)return;let[o,a]=mc[i],c=Ct.createBufferSource(),l=Ct.createGain(),A=lh(e),h=Ct.createGain(),u=A||l;c.buffer=Ac,c.playbackRate.value=s,l.gain.value=t,h.gain.value=r,c.connect(l),A&&l.connect(A),u.connect(To),u.connect(h).connect(W.inn>.5?Pm:Fm),c.start(_i()+n,o,a)}var Ug={},ec={},Dr=i=>{let t=ec[i]??(ec[i]=Object.keys(mc).filter(r=>r.replace(/\d+$/,"")===i).length),e=_i(),n=[];for(let r=0;r<t;r++)e-Ug[i+r]<10||n.push(i+r);if(!n.length)return null;let s=n[Math.random()*n.length|0];return Ug[s]=e,s},br=()=>.96+Math.random()*.08,GB=(i=.7)=>{let t=_i();for(let e of un.beds)e.cancelScheduledValues(t),e.setTargetAtTime(.5,t,.06),e.setTargetAtTime(1,t+i,.35)},Ng=-99,kB=(i,t,e,n)=>{if(_i()-Ng<14)return;let s=Dr(i);s&&(Ng=_i(),GB(mc[s][1]),hs(s,t,e,0,br(),n))},Og=(i=1,t=0)=>kB("mew",di.mew*i,t,.9),Bm=(i=1,t=0)=>{let e=Dr("flap");e&&hs(e,di.flap*i,t,0,br(),.7)},Ir=(i,t,e=0)=>{let n=Dr("tap");n&&hs(n,di.tap*i,t,e,br(),1.1)},Gg=[64,67,72,71,67,64,65,69,74,72,67,64,69,72,76,74,71,67,65,69,72,71,67,62],wn=i=>440*2**((i-69)/12),zB=[69,64,60,64,69,71,72,69,64,65,62,57,65,69,74,72,69,65,64,68,71,69,64,60],VB={away:[[45,52,60],[41,48,57],[38,45,53],[40,47,56]],home:[[48,55,64],[43,55,62],[41,57,65],[48,55,67]]},JB=()=>ot.held?ot.F2>0||W.homeT>0?"home":"away":"";function Cm(i,t,e){for(let[n,s]of i.entries())for(let r of[-1,1]){let o=Ct.createOscillator(),a=Ct.createGain(),c=Ct.createBiquadFilter(),l=_i();o.type="triangle",o.frequency.value=wn(s),o.detune.value=r*5,c.type="lowpass",c.frequency.value=900,a.gain.setValueAtTime(0,l),a.gain.linearRampToValueAtTime(t*(n?.8:1),l+.9),a.gain.setTargetAtTime(0,l+e-.6,.5),o.connect(c).connect(a).connect(qs),o.start(l),o.stop(l+e+2)}}function Zn(i,t=.55,e=JB()){if(un!=null&&un.lull){let s=_i(),r=un.lull;r.cancelScheduledValues(s),r.setTargetAtTime(.45,s,.25),r.setTargetAtTime(1,s+2.4,1.3)}let n=(i%24+24)%24;if(e){let s=_i(),r=Zn.how!==e;if(r||s-Zn.last>3.4||s<Zn.last){let o=VB[e];Zn.step=r?0:Zn.step+1,Zn.how=e,Zn.last=s,Cm(o[Zn.step%o.length],e==="home"?.0085:.0075,3.6)}}if(e==="away"){mn(wn(zB[n]),0,t*.9);return}mn(wn(Gg[n]),0,t),e==="home"&&mn(wn(Gg[n]+12),.012,t*.4),i%3===0&&mn(wn([48,43,53,48,53,43,53,43][(i/3|0)%8]),0,t*.55)}Zn.how="";Zn.last=-9;Zn.step=0;var YB=4.1,yr=zn.get("cam")==="side",Io=zn.get("cam")==="film",qt=new de,ah=[],_f=[];function ym(){if(ah.length)return;let i=new de,t=new de;i.position.y=.82,t.position.y=-.82,qt.add(i),i.add(t),qt.hips=i;let e="#dba33a",n="#27475a",s="#a83329",r="#e6d6b8",o="#d8a27f",a=(u,f,p,w)=>{let g=new de;return g.position.set(u,f,p),w.add(g),g},c=.36;kn([[.74,.1,.09],[.78,.19,.15],[.9,.2,.155],[1.08,.19,.145],[1.24,.185,.135],[1.33,.13,.1],[1.38,.07,.07]],c,(u,f)=>f<.12?n:f>.55&&f<.68?s:f>.74&&f<.8?r:e,t),kn([[1.36,.105,.1],[1.4,.125,.12],[1.45,.1,.095]],c,(u,f)=>(u*2|0)%2?s:r,t);{let u=a(.09,1.37,.118,t),f=a(0,-.25,.004,u);kn([[-.25,.046,.024],[.02,.045,.026]],.3,(p,w)=>(w*4|0)%2?s:r,u),kn([[-.3,.02,.014],[-.27,.05,.022],[0,.046,.024]],.3,(p,w)=>w<.16||(w*5|0)%2?r:s,f),qt.tail=[u,f]}let l=a(0,0,0,t);qt.noddle=l,kn([[1.42,.05,.05],[1.46,.1,.1],[1.54,.13,.125],[1.62,.125,.12],[1.7,.07,.07]],c*.62,()=>o,l),kn([[1.58,.143,.138],[1.63,.145,.14],[1.7,.125,.12],[1.76,.075,.075],[1.79,.02,.02]],c,(u,f)=>f<.3?r:(f*9|0)%3?"#2f7f86":r,l);let A=qt.pom=a(0,1.775,0,l);kn([[-.005,.02,.02],[.03,.062,.062],[.075,.062,.062],[.115,.018,.018]],c*.8,()=>s,A);let h=(u,f,p,w,g,d=1)=>{let E=new kt(new Ne(w,12,8),Fe({color:g,roughness:.5}));E.position.set(u,f,p),E.scale.z=d,l.add(E)};h(0,1.525,-.137,.019,"#c98262");for(let u of[1,-1])h(u*.072,1.51,-.108,.024,"#d9795f",.4);{let u=new kt(new ts(.034,.0055,6,14,2.2),Fe({color:"#7a2f28"}));u.position.set(0,1.505,-.131),u.rotation.z=3.1416+.47,l.add(u)}for(let u of[1,-1]){let f=new kt(new Ne(.0185,10,8),Fe({color:"#14181a",roughness:.2}));f.position.set(u*.05,1.555,-.124),l.add(f);let p=a(u*.095,.82,0,qt),w=p.shin=a(0,-.38,0,p);kn([[-.4,.076,.078],[-.3,.08,.082],[0,.095,.1]],c,(E,M)=>n,p),kn([[-.34,.062,.062],[-.2,.069,.071],[.03,.077,.079]],c,(E,M)=>n,w),kn([[-.42,.05,.06,-.02],[-.39,.078,.1,-.04],[-.32,.076,.085,-.02],[-.22,.078,.08,0]],c*.9,(E,M)=>M>.8?r:"#7a4a2c",w),ah.push(p);let g=a(u*.2,1.27,0,t);g.rotation.z=u*.22,kn([[-.3,.055,.055],[-.15,.06,.06],[0,.068,.068],[.05,.04,.04]],c*.9,(E,M)=>e,g);let d=a(0,-.29,0,g);d.rotation.x=u>0?1.1:.35,kn([[-.28,.045,.045],[-.2,.05,.05],[0,.055,.055]],c*.9,(E,M)=>M<.3?n:e,d),kn([[-.4,.02,.02],[-.37,.052,.045],[-.3,.055,.05],[-.27,.03,.03]],c*.8,()=>s,d),_f.push(g),g.fore=d}qt.scale.setScalar(1.12),se.add(qt)}(yr||Io)&&ym();Kt||Cf.push(()=>{let i=new de;i.position.set(1.5,.13,.75),an.add(i);let t=(r,o)=>{let a=new de;return a.position.set(r,0,o),i.add(a),a};kn([[.757,.051,.051],[.79,.054,.054],[.832,.056,.056]],.115,(r,o)=>o<.2||o>.8?"#e6d6b8":(r*8+o*2|0)%2?"#a83329":"#e6d6b8",t(-.24,.1)),kn([[.772,.102,.102],[.79,.078,.078],[.802,.058,.058]],.12,(r,o)=>o<.4?"#27475a":"#dba33a",t(.16,-.08));let e=[],n=new An,s=new Sn;for(let r=0;r<8;r++){let o=Math.round(6.283*(r+.6)*.036/.045);for(let a=0;a<o;a++)e.push([r,a/o*6.283])}Vf(e.length,1,(r,o,a)=>{let[c,l]=e[r],A=(c+.6)*.036;n.setFromEuler(s.set(-Math.PI/2,l,0,"YXZ")),a.compose(Y(-Math.sin(l)*A-.02,.75,-Math.cos(l)*A+.02),n,gi.set(.28,.3,.16))},r=>[Yt.red,Yt.oat,Yt.oat,Yt.teal,Yt.oat,Yt.oat,Yt.red,Yt.oat][e[r][0]],i)});if(!Kt&&!Ge){let i=zf.filter(p=>p.close).slice(0,16),t=[],e=Y(0,0,0),n=Y(0,0,0),s=Y(0,0,0),r=new Be,o=new bt("#eef3f8"),a=new bt("#cfd9c6"),c=new bt("#ecd9a8"),l=new bt("#e3d3b4"),A=(p,w,g,d,E,M)=>{let x=(g-p.y0)/p.h,y=Am(p,x);t.push([r.clone().makeBasis(s,e,n).scale(gi.setScalar(E*5.4)).setPosition(w+Math.cos(p.turn)*y,g,d+Math.sin(p.turn)*y),M])};for(let p of i){let[w,g,d]=p,E=p.K,M=Math.min(.5,d*.088),x=new bt(E.c[0]),y=new bt(E.c[1]),v=Gf.indexOf(E);if(p.y0=pn(w,g),E.t.forEach(([m,B,D],_)=>{let I=d*B*1.02,R=d*D,T=p.y0+d*m,H=P=>E.egg?[Math.sin(P*3.1416)*(1+.06*Math.cos(P*3.1416)),.5-.5*Math.cos(P*3.1416)]:[1-P,P],U=E.egg?(I+R/2)*1.55:Math.hypot(I,R),V=Math.round(U/(M*.62));for(let P=0;P<=V+(_>2);P++){let O=Math.min(E.egg?.985:9,(P+.3)/V),[G,K]=H(O),[it,ct]=H(O+.02),dt=Math.max(.012*d,I*G),k=Math.max(4,Math.round(6.283*dt/(M*.82)));for(let st=0;st<k;st++){let pt=(st+P%2*.5)/k*6.283+_,Dt=Math.sin(pt),nt=Math.cos(pt);e.set(Dt*(it-G)*I,(ct-K)*R,nt*(it-G)*I).normalize(),s.set(nt,0,-Dt),n.crossVectors(s,e);let Lt=O>E.f+.09*Math.sin(pt*5)+.16*Math.cos(pt-2.2),ue=v===1?P%4===1?a:(P>>1)%2?x:y:v===2?(st+P*2)%7?x:y:v===3?(st+P)%3?x:y:v===4?(gt=>gt<1?c:gt<2.2?y:x)(Math.abs(st%8-4)+Math.abs(P%8-4)-1):(P+st)%5?x:y;A(p,w+Dt*dt,T+K*R,g+nt*dt,M,Lt?o:ue)}}}),v===1)for(let m=0;m<4;m++)for(let B=0;B<6;B++){let D=(m+.5)/4*3.14,_=B/6*6.283+m,I=Math.sin(_),R=Math.cos(_),T=.035*d;e.set(I*Math.cos(D),Math.sin(D),R*Math.cos(D)).normalize(),s.set(R,0,-I),n.crossVectors(s,e),A(p,w+I*Math.sin(D)*T,p.y0+d*1.02-Math.cos(D)*T,g+R*Math.sin(D)*T,M*.8,l)}}let h=Fe({roughness:1}),u=h.onBeforeCompile;h.onBeforeCompile=(p,w)=>{u.call(h,p,w),p.fragmentShader=p.fragmentShader.replace("#include <lights_fragment_begin>",we.lights_fragment_begin.replace("( NUM_POINT_LIGHTS > 0 )","( 0 > 1 )"))},h.customProgramCacheKey=()=>"fir without the lamp";let f=new xn(Is(4,2),h,t.length);t.forEach(([p,w],g)=>{f.setMatrixAt(g,p),f.setColorAt(g,Bf.copy(w).multiplyScalar(.9+Oe(g,3)*.16))}),f.computeBoundingSphere(),se.add(f),vf=f}var XB={m:null,k:0};function KB(i){if(Kt)return;let t=XB,e=Xe.instanceMatrix.array,n=nh[2],s=Jt.length>1&&ot.F1>Se*.6&&Math.abs(e[46]-n.p.z)<.02&&Math.abs(e[45]-n.p.y)<.02&&e[37]!==0;if(t.k=et(t.k+(s?i:-i*2.5)/.9,0,1),!t.k){t.m&&(t.m.visible=!1);return}if(!t.m){let r=[];for(let o=0;o<12;o++)for(let a of[-1,1]){let c=(o-5.5)*ls*2,l=.34+.2*Oe(o,a+3),A=(Oe(o,a+8)-.5)*.22;r.push(new Li(new hi([Y(c,.07,0),Y(c+a*.012,.06,.07),Y(c+a*.05,.035,.15),Y(c+a*.06+A,.02,.16+l*.5),Y(c+a*.03+A*1.6,.022,.14+l)]),Ge?6:10,.021,Ge?4:6)),a>0&&r.push(new Ne(.045,8,6).translate(c,.062,.075))}t.m=new kt(rs(r.map(o=>(o.deleteAttribute("uv"),o))),Fe({color:Yt.red,roughness:1})),t.m.castShadow=t.m.receiveShadow=!0,se.add(t.m)}t.m.visible=!0,t.m.position.set(Jt[0].x,0,Jt[0].z+Lo*.4),t.m.scale.set(1,1,le(t.k)+.001)}var WB=[1,-1].map(i=>{let t=new de,e=ko(.035,1.9,"#c99a5b",0,.55,0,t),n=new kt(new Ne(.09,12,8),Fe({color:"#27475a"}));return n.position.y=1.5,t.add(n),t.userData.s=i,t.visible=!1,se.add(t),t}),Df=Ce(54,30),ch=new xn(Kt?Is(3,2):Is(5,4),Fe({color:"#dccfcb",roughness:1,emissive:"#8f7470",emissiveIntensity:.35}),Df);ch.frustumCulled=!1;se.add(ch);Ws(Pr);if(Ge)for(let i of[Pr,ja])i.traverse(t=>{t.castShadow=!1});se.add(Pr);var $A=Y(1.35,5.55,Mt-1.52);function qB(){let i=ot.F2>0?ot.limit-1-(ot.F2-Se):ot.F1,t=et(sm[et(i,0,ke-1)|0]+1.75,2.55,5.48);ja.position.y=Pt(ja.position.y,t,.12),$A.y=ja.position.y+.07,Pr.scale.y=(ja.position.y+.02-1.03)/4.4}function ZB(i){let t=(e,n)=>{let s=e*e*.62;return n.set($A.x+e*e*2.9+Math.sin(e*11-i*.7)*s,$A.y-.1+e*3.1+Math.sin(e*9-i*.55)*.22*e,$A.z+Math.cos(e*11-i*.7)*s*.8)};for(let e=0;e<Df;e++){let n=(e+i*.9%1)/Df;t(n,ie),t(Math.min(1,n+.01),ge).sub(ie).normalize(),on.setFromUnitVectors(ds,ge),ch.setMatrixAt(e,je.compose(ie,on,gi.setScalar(Pt(.62,1.25,n)*le(et(Math.min(n*14,(1-n)*3.2),0,1))*Ce(1,1.5)+.001)))}ch.instanceMatrix.needsUpdate=!0}var us=new ur(new be,new Us({color:"#fff",size:.075,transparent:!0,opacity:.8,depthWrite:!1,map:(()=>{let i=document.createElement("canvas");i.width=i.height=32;let t=i.getContext("2d"),e=t.createRadialGradient(16,16,0,16,16,16);return e.addColorStop(0,"#fff"),e.addColorStop(.45,"#fffc"),e.addColorStop(1,"#fff0"),t.fillStyle=e,t.fillRect(0,0,32,32),new fr(i)})()}));{let i=[];for(let t=0;t<Ce(700,200);t++){let e=(js()-.5)*36,n=js()*13-3,s=8-js()*42;Math.abs(e)<sn+.6&&Math.abs(s-Mt)<he+.6&&(e+=e<0?-6:6),i.push(e,n,s)}us.geometry.setAttribute("position",new Xt(i,3)),us.frustumCulled=!1,se.add(us)}var Kf=new kt(new Ne(.026,8,6),new ti({color:"#fff0b8",fog:!1}));Kf.scale.y=1.9;Kf.position.set(1.66,1.16,.67);an.add(Kf);var Mh=new fa(new uo({map:us.material.map,color:"#ff8b34",opacity:.3,transparent:!0,blending:Mo,depthWrite:!1,fog:!1}));Mh.scale.setScalar(.95);Mh.position.set(1.66,1.17,.67);Kt||an.add(Mh);var jB=[0,1].map(i=>{let e=new ur(new be,new Us({color:"#fff4e6",size:i?.2:.11,transparent:!0,opacity:i?.13:.26,depthWrite:!1,map:us.material.map}));return e.geometry.setAttribute("position",new Xt(new Float32Array(21),3)),e.frustumCulled=!1,se.add(e),e});function $B(i){um.value=Of.value=i,jB.forEach((t,e)=>{let n=t.geometry.attributes.position;for(let s=0;s<7;s++){let r=(i*.42+s/7)%1,o=(e+r)*.3;n.setXYZ(s,.885-o*.16+Math.sin(i*1.3+o*9)*.05*o*2,1.27+o,Mt-1.32+Math.sin(i*.9+o*7)*.03)}n.needsUpdate=!0})}var Sm=()=>{};if(Kt){let i=new be,t=new Xt(new Float32Array(18),3);i.setAttribute("position",t),i.setIndex([0,1,2,0,2,3,0,3,4,0,4,5]);let e=new kt(i,new ti({color:"#5f7ea8",transparent:!0,opacity:.5,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));e.frustumCulled=!1,se.add(e);let n=-1;Sm=()=>{let s=Math.max(0,ot.F2>0?ot.F2/(ot.limit+Se):1-Math.max(0,ot.F1-Se)/ke)*3.6,r=s*1.5,o=-s*1.15,a=sn+.1,c=he+.1;Math.abs(s-n)<.01||(n=s,[[-a,c],[a,c],[a+r,c+o],[a+r,-c+o],[-a+r,-c+o],[-a,-c]].forEach(([l,A],h)=>t.setXYZ(h,l,.035,Mt+A)),t.needsUpdate=!0,e.visible=s>.1)}}var Ct,qs,_m=null,_i=()=>_m??Ct.currentTime;function nr(){if(Ct){Ct.state==="suspended"&&Ct.resume();return}if(!zn.has("mute"))try{Tm(new AudioContext)}catch{Ct=null}}var lh=i=>{if(!Ct.createStereoPanner)return null;let t=Ct.createStereoPanner();return t.pan.value=i,t},yi=24e3,Wf=6.2832,Br=Math.random,df=i=>Math.exp(-Wf*i/yi),bf=()=>Br()*2-1,pf={},kg=(i,t,e)=>{let n=Math.round(yi*i),s=Math.round(yi*.5),r=new Float32Array(n+s),o=new Float32Array(n);e(r);let a=0;for(let l=0;l<n;l++)o[l]=l<s?r[l]*Math.sin(l/s*1.5708)+r[n+l]*Math.cos(l/s*1.5708):r[l],a+=o[l]*o[l];let c=10**(t/20)/1.9/Math.sqrt(a/n);for(let l=0;l<n;l++)o[l]*=c;return o},Dm={wind:()=>kg(7,-40,i=>{let t=df(120),e=df(380),n=df(190),s=0,r=0,o=0;for(let a=0;a<i.length;a++)s=s*t+bf()*(1-t),r=r*e+s*(1-e),o=o*n+r*(1-n),i[a]=r-o}),kettle:()=>kg(11,-43,i=>{let t=.05,e=0;for(;t<i.length/yi-.2;){e--<0&&(e=3+Br()*9,t+=.2+Br()*.5),t+=.035+Br()**2*.16;let n=230+Br()*260,s=.014+Br()*.02,r=t*yi|0,o=.3+Br()*.7,a=0;for(let c=0;c<s*6*yi&&r+c<i.length;c++){let l=c/yi;a+=n*(1+l*1.5)/yi,i[r+c]+=Math.sin(a*Wf)*Math.exp(-l/s)*Math.min(1,c/110)*o*.22}}})},bm=i=>pf[i]??(pf[i]=Dm[i]());function Im(i=Object.keys(Dm)){let t=i.shift();t&&setTimeout(()=>{bm(t),Im(i)},160)}function Tm(i){Ct=i,qs=Ct.createGain(),qs.gain.value=1.9;let t=Ct.createDynamicsCompressor();t.threshold.value=-9,t.ratio.value=12,t.knee.value=6,t.attack.value=.003,t.release.value=.16,qs.connect(t).connect(Ct.destination),To=Ct.createGain(),To.gain.value=1.9,To.connect(Ct.destination);let e=(p,w,g)=>{let d=Math.round(Ct.sampleRate*p),E=Ct.createBuffer(2,d,Ct.sampleRate),M=Ct.createConvolver(),x=Math.exp(-Wf*w/Ct.sampleRate),y=0;for(let m=0;m<2;m++){let B=E.getChannelData(m),D=0;for(let _=0;_<d;_++)D=D*x+bf()*(1-x),B[_]=D*Math.min(1,_/Ct.sampleRate/.008)*Math.exp(-5.5*_/d),y+=B[_]*B[_]}let v=g/Math.sqrt(y/2);for(let m=0;m<2;m++){let B=E.getChannelData(m);for(let D=0;D<d;D++)B[D]*=v}return M.normalize=!1,M.buffer=E,M.connect(To),M};Pm=e(.32,2600,.8),Fm=e(.9,1500,.7);let n=Ct.createGain(),s=Ct.createGain();n.connect(qs),s.connect(To);let r=p=>{let w=bm(p),g=Ct.createBuffer(1,w.length,yi);return g.getChannelData(0).set(w),g},o=p=>{let w=Ct.createBufferSource(),g=Ct.createGain(),d=lh(0);w.buffer=r(p),w.loop=!0,g.gain.value=0,w.connect(g),(d?g.connect(d):g).connect(n),w.start(),un[p]=g.gain,un[p+"Pan"]=d==null?void 0:d.pan};un={now:{},beds:[n.gain,s.gain]},o("kettle");for(let p of["fire","purr","yarn"]){let w=Ct.createGain(),g=lh(0);w.gain.value=0,(g?w.connect(g):w).connect(s),un[p]=w.gain,un[p+"Pan"]=g==null?void 0:g.pan,gf[p]=w}Rm=tC().then(p=>{Ac=p;for(let w in gf){let g=Ct.createBufferSource(),d=Ct.createGain(),[E,M]=mc[w];g.buffer=Ac,g.loop=!0,g.loopStart=E,g.loopEnd=E+M,d.gain.value=Qm[w],g.connect(d).connect(gf[w]),g.start(0,E)}},()=>{});let a=Ct.createBufferSource(),c=Ct.createGain(),l=Ct.createBiquadFilter(),A=Ct.createBiquadFilter(),h=Ct.createGain(),u=Ct.createGain();a.buffer=r("wind"),a.loop=!0,l.type=A.type="lowpass",l.frequency.value=640,l.Q.value=.4,A.frequency.value=5e3,A.Q.value=.3,c.gain.value=.72,h.gain.value=1;let f=Ct.createBiquadFilter();f.type="highpass",f.frequency.value=340,f.Q.value=.6,a.connect(f).connect(l).connect(c).connect(A).connect(h).connect(u).connect(n),a.start(),un.lull=u.gain;for(let[p,w,g]of[[.061,.3,130],[.137,.17,70],[.023,.16,60]]){let d=Ct.createOscillator(),E=Ct.createGain(),M=Ct.createGain();d.frequency.value=p,E.gain.value=w,M.gain.value=g,d.connect(E).connect(c.gain),d.connect(M).connect(l.frequency),d.start()}un.wind=h.gain,un.walls=A.frequency,If=Ct.createBuffer(1,yi,yi);{let p=If.getChannelData(0);for(let w=0;w<yi;w++)p[w]=bf()}}var un=null,If=null,Ac=null,Rm=null,To=null,Pm=null,Fm=null,di={snow:.052,wool:.1,puff:.034,tap:.05,mew:.1,flap:.07},gf={},Qm={fire:.15,purr:.15,yarn:.09},mc={fire:[.14,8.5],purr:[8.86,4],yarn:[13.08,11.5],snow0:[24.72,.52],snow1:[25.3,.52],snow2:[25.88,.52],snow3:[26.46,.52],snow4:[27.04,.52],snow5:[27.62,.52],snow6:[28.2,.52],snow7:[28.78,.52],snow8:[29.36,.52],snow9:[29.94,.52],snow10:[30.52,.52],wool0:[31.1,.44],wool1:[31.6,.44],wool2:[32.1,.44],wool3:[32.6,.44],wool4:[33.1,.44],wool5:[33.6,.44],wool6:[34.1,.44],wool7:[34.6,.44],tap0:[35.1,.172],tap1:[35.332,.172],tap2:[35.564,.172],tap3:[35.796,.172],tap4:[36.028,.172],tap5:[36.26,.172],tap6:[36.492,.172],tap7:[36.724,.172],tap8:[36.956,.172],tap9:[37.188,.172],mew0:[37.42,.6128],mew1:[38.0928,.6071],mew2:[38.7599,.5759],flap0:[39.3957,.75],flap1:[40.2058,.75],flap2:[41.0157,.75]},tC=async()=>{let i=window.__recordings??await(await fetch(new URL("sound.mp3",document.baseURI))).arrayBuffer();return new Promise((t,e)=>Ct.decodeAudioData(typeof i=="string"?ys(i,Uint8Array).buffer:i.slice(0),t,e))},$n=(i,t)=>{let e=me.xr.isPresenting?wc():W.yaw,n=i-at.x,s=t-at.z;return et((n*Math.cos(e)-s*Math.sin(e))/(Math.hypot(n,s)+.6),-1,1)*.75},ki=(i,t)=>{let e=un.now;un[i]&&(e[i]!==void 0&&Math.abs(e[i]-t)<Math.max(.004,Math.abs(e[i])*.02)||(e[i]=t,un[i].setTargetAtTime(t,_i(),.3)))};function tr(i,t,e,n=0,s=0,r=.01,o=.8){let a=Ct.createBufferSource(),c=Ct.createBiquadFilter(),l=Ct.createGain(),A=lh(s),h=_i()+n;a.buffer=If,c.type=o<0?"lowpass":"bandpass",c.frequency.setValueAtTime(i,h),c.frequency.exponentialRampToValueAtTime(i*.6,h+r+e),c.Q.value=Math.abs(o),l.gain.setValueAtTime(0,h),l.gain.linearRampToValueAtTime(t,h+r),l.gain.exponentialRampToValueAtTime(3e-4,h+r+e),a.connect(c).connect(l),(A?l.connect(A):l).connect(qs),a.start(h,Math.random()*.7),a.stop(h+r+e+.01)}var Vn=(i,t,e=0)=>{let n=Dr("wool")||"wool"+(Math.random()*ec.wool|0);hs(n,di.wool*i,t,e,.82*br(),.7)};function mf(i,t){if(Ac)for(let e=0;e<9;e++)hs("wool"+(Math.random()*ec.wool|0),di.wool*i*(.5+e*.07),t,.5*(1-(1-e/9)**1.6),1.15+e*.1,.5)}function eC(i,t=1){let e=_i();for(let[n,s,r]of[[92,.11,.24],[171,.06,.13],[318,.034,.08]]){let o=Ct.createOscillator(),a=Ct.createGain();o.frequency.setValueAtTime(n*1.25,e),o.frequency.exponentialRampToValueAtTime(n,e+.04),a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(s*t,e+.004),a.gain.exponentialRampToValueAtTime(4e-4,e+r),o.connect(a).connect(qs),o.start(e),o.stop(e+r+.02)}tr(520,.07*t,.09,0,i,.003,.7),Vn(1.1,i,.02),Ir(1.7,i,.13),Ir(1.1,i,.2)}var wf=0;function Lm(i){let t=.8+Math.random()*.4,e=(wf=1-wf)*.16-.08;if(i==="snow"){let n=wf?Dr("snow"):null;n?hs(n,di.snow*t,e,0,br(),.25):tr(430*t,di.puff*t,.16,0,e,.05,.7)}else if(i==="wool"){let n=Dr("wool");n?hs(n,di.wool*t,e,0,br(),.5):tr(300*t,di.puff*t,.14,0,e,.05,.6)}else{let n=Dr("wool");n&&hs(n,di.wool*.7*t,e,0,.88*br(),.8),tr(260*t,.05*t,.13,0,e,.05,-.6)}}document.addEventListener("visibilitychange",()=>{!Ct||Ct.startRendering||me.xr.isPresenting||(document.hidden?Ct.suspend():Ct.resume())});window.__sound={loud:Qm,vol:di,cuts:mc,play:(i,t,e,n)=>hs(i,t,e,0,1,n),note:(i,t,e)=>Zn(i,t,e),step:i=>Lm(i),puff:()=>tr(430,di.puff,.16,0,0,.05,.7),level:(i,t)=>{un.now={},ki(i,t)},inn:i=>{W.inn=i},start:(i,t=48e3)=>(Tm(new OfflineAudioContext(2,Math.ceil(i*t),t)),Rm),at:i=>_m=i,only:i=>{for(let t of["wind","fire","purr","kettle","yarn"])un[t].value=t===i?1:0},end:async()=>{let i=await Ct.startRendering(),t=new Int16Array(i.length*2),e=0;for(let r=0;r<2;r++){let o=i.getChannelData(r);for(let a=0;a<o.length;a++)e=Math.max(e,Math.abs(o[a])),t[a*2+r]=et(o[a],-1,1)*32767}let n="",s=new Uint8Array(t.buffer);for(let r=0;r<s.length;r+=32768)n+=String.fromCharCode(...s.subarray(r,r+32768));return{peak:e,pcm:btoa(n)}}};var th=0,qa=0;function nC(i){if(!Ct)return;let t=ot.F2>0,e=t?bn[et(ot.limit-1-(ot.F2-Se),0,ke-1)|0].p:null,n=Jt[et(Oo(),0,Jt.length-1)|0];if(!n||ot.rate<40){if(ki("yarn",0),ot.held&&zi(at.z)<1&&at.z<-1&&at.z>-Zt+1&&i>qa){if(qa){let l=Math.random()-.5;Vn(2+Math.random(),l),Math.random()<.6&&Ir(1.8,-l,.5+Math.random()*.4)}qa=i+(qa?.55+Math.random()*.7:.3)}return}qa=0,!t&&i>(mf.at||0)&&(mf(.95,$n(0,Mt)),mf.at=i+1.9+Math.random()*.9);let s=e?e.x:n.x,r=e?e.z:n.z,o=Math.hypot(s-at.x,r-at.z),a=et(ot.rate/300,.3,1)/(1+(o/3.4)**2)*(t?.4*et(1-ot.F2/(ot.limit+Se)/.38,0,1):1),c=$n(s,r);if(ki("yarn",a),ki("yarnPan",c),!(t||i<th)){if(th&&a>.1){let l=.8+Math.random()*.5;Ir(a*l,c),Math.random()<.25&&Ir(a*l*.5,c,.16+Math.random()*.16)}th=i+3.2+Math.random()*4.5}}var W={x:-.35,z:3.9,yaw:0,pitch:0,inn:0},ri={},Zs={x:0,y:0},at=Y();Ae.position.set(W.x,0,W.z);var oi=0;function Ah(i,t){let e=1e9,n=0;for(let s=Math.max(0,oi-30);s<Math.min(Jt.length,oi+30);s++){let r=Jt[s],o=(r.x-i)**2+(r.z-t)**2;o<e&&(e=o,n=s)}return[n,Math.sqrt(e)]}var Oo=()=>et((ot.F1-Se)/Dn,0,Jt.length);function Tf(i,t){if(t>0)return Math.abs(i)<6&&t<9&&!(Math.hypot(i-.62,t-.75)<.28);if(t>-Zt){if(!ot.held||ot.F2>1)return!1;let[r,o]=Ah(i,t);return o<.78&&r<Oo()-3}if(Math.abs(i)>7||t<Mt-6)return!1;let e=Math.abs(i),n=t-Mt;return!((Math.abs(e-sn)<.65&&Math.abs(n)<he+.65||Math.abs(Math.abs(n)-he)<.65&&e<sn+.65)&&!(n>0&&e<.45)||e<sn&&Math.abs(n)<he&&(i<-.85&&n<.2||i>.75&&n<-.85||i>.85&&n>.2))}function iC(i,t){let e=Ae.position,n=at.x,s=at.z,r=(a,c)=>Tf(n+a,s+c)&&(e.x+=a,e.z+=c,!0),o=Math.hypot(i,t);if(Tf(n,s))W.ok=[n,s];else if(W.ok&&me.xr.isPresenting){let a=W.ok[0]-n,c=W.ok[1]-s,l=Math.hypot(a,c)||1;e.x+=a/l*Math.min(o,l),e.z+=c/l*Math.min(o,l);return}if(!r(i,t)){if(t<0&&s>-.1&&s<.6&&ot.held&&Jt.length){let a=Jt.find(c=>c.z<s-.25);if(a&&Math.abs(a.x-n)>.05&&Math.abs(a.x-n)<2.5&&r(Math.sign(a.x-n)*Math.min(o,Math.abs(a.x-n)),0))return}if(s<.4&&s>-Zt-.2&&ot.held){let a=Jt[Math.min(Ah(n,s)[0]+(t<0?3:-3),Jt.length-1)]??Jt[0];if(a){let c=a.x-n,l=a.z-s,A=Math.hypot(c,l)||1;if(c*i+l*t>0&&r(c/A*o*.8,l/A*o*.8))return;let h=Jt[Ah(n,s)[0]],u=-Math.sin(h.h),f=-Math.cos(h.h),p=i*u+t*f,w=h.x-n,g=h.z-s,d=Math.hypot(w,g)||1;if(Math.abs(p)>o*.15&&r(u*p*.85+w/d*o*.35,f*p*.85+g/d*o*.35))return}}Math.abs(s-Mt-he)<.8&&Math.abs(n)>.2&&Math.abs(n)<1.3&&r(-Math.sign(n)*o*.8,0)||r(0,t)||r(i,0)}}var si=Y(),zg={x:-.35,z:3.9},Hm=()=>innerWidth<innerHeight&&!me.xr.isPresenting?-.1:0;W.yaw=Hm();W.aim=!0;var wc=()=>(Ft.getWorldDirection(si),Math.atan2(-si.x,-si.z));function Um(i){let t=Ae.position,e=t.x-at.x,n=t.z-at.z,s=Math.cos(i),r=Math.sin(i);Ae.rotation.y+=i,t.x=at.x+e*s+n*r,t.z=at.z-e*r+n*s}function Nm(i,t,e){me.xr.isPresenting?(Um(e-wc()),Ae.position.x+=i-at.x,Ae.position.z+=t-at.z):(Ae.position.x=i,Ae.position.z=t,W.yaw=e,W.pitch=0),at.x=i,at.z=t,W.ok=null}var bo=0,Ci=null;function xh(){!W.end||Ci===hc||(Ci=hc)}var pe={on:!1,done:!1,t:0,inn:1,hop:0,p:Y(),p0:Y(),q0:new An,way:null,aim:Y()},vh=matchMedia("(prefers-reduced-motion: reduce)").matches,sC=new _n,Rf=Y(0,1.62,Mt+1.2),rC=Y(0,1.05,Mt-3);function oC(){!Ge&&!Si&&ym(),Ft.updateWorldMatrix(!0,!1),Ft.getWorldPosition(pe.p0),Ft.getWorldQuaternion(pe.q0),Object.assign(pe,{on:!0,done:!0,t:0,inn:W.inn,hop:0});let i=Ft.aspect<1,t=ut.state?i?Y(.9,1.7,Mt+9.6):Y(2.4,1.8,Mt+8.4):i?Y(2.6,.6,Pe.z+3.9):Y(2.2,.4,Pe.z+3.6);pe.aim.copy(ut.state?Y(.15,i?1.1:1.35,Mt):i?Y(2.2,-.2,Mt):Y(3.2,-1.25,Mt)),pe.way=new hi([Rf,Y(0,1.64,Mt+he+.9),Y(t.x*.12,1.7,Mt+he+2.6),Y(t.x*.5,Pt(1.8,t.y,.5),Pt(Mt+he+2.6,t.z,.5)),t],!1,"centripetal")}function aC(i){let t=pe,e=t.t+=i,n=le(et(e/2.6,0,1));t.way.getPointAt(le(et((e-1.8)/11,0,1)),t.p).sub(Rf),ie.lerpVectors(t.p0,Rf,n),t.p.add(ie),sC.position.copy(t.p),ge.lerpVectors(rC,t.aim,le(et((e-3.5)/8,0,1))),je.lookAt(t.p,ge,ds),on.setFromRotationMatrix(je),Ft.quaternion.slerpQuaternions(t.q0,on,n),Ft.position.copy(t.p).sub(Ae.position),t.inn=Pt(t.inn,et(1.6-Math.max(Math.abs(t.p.x)-1.2,Math.abs(t.p.z-Mt)-1.2),0,1),Math.min(1,i*2)),t.hop=et(t.hop+(Ds===1&&t.p.z>Mt+he+2?i/1.1:0),0,1)}var Om=()=>{pe.on&&!Ci&&(Ci=()=>{pe.on=!1})};function hc(){tc.n=0,tc.m&&(tc.m.count=0),Object.assign(ot,{F1:0,F2:0,held:!1,rate:0,limit:ke}),Jt.length=0,qe=0,oi=0,Uo=!0,zo.visible=gc.visible=!0,Ie("#t").style.opacity=1,Object.assign(ut,{mode:"",hop:null,row:0,call:0,state:0,t:0,sit:0,still:0}),ut.g.position.copy(Pe),ut.g.rotation.set(0,-.7,0),Ds=0,th=0,Object.assign(W,{home:!1,homeT:0,end:!1,last:null,inn:0}),Nm(zg.x,zg.z,Hm()),W.aim=!0,W.back=!1,pe.on=pe.done=!1,Ae.position.y=0}var Pf=()=>!ot.held&&!Rt.open&&!Qt.gust&&Math.hypot(at.x-.62,at.z-.75)<2.6;function Bh(){return Pf()?(ot.held=!0,zo.visible=gc.visible=!1,Ie("#t").style.opacity=0,!0):!1}addEventListener("keydown",i=>{ri[i.code]=1,nr(),W.end&&(i.code==="Enter"||i.code==="KeyR")?(i.preventDefault(),xh()):(i.code==="KeyE"||i.code==="Space"||i.code==="Enter")&&Bh(),/^Arrow|Space/.test(i.code)&&i.preventDefault()});var Rt={asked:!1,can:!1,open:!1,k:0,thing:null,work:null,busy:!1},Ch=Ie("#k"),qf=[.42,0,0],cC=["1","2","3","4","5"],nc=(i,t,e="")=>{Ch.dataset.s=i,Ie("#k p").textContent=t,Ie("#k small").textContent=e};function lC(){Rt.asked=!0,!(Kt||location.protocol==="file:"||!window.Worker||!window.OffscreenCanvas||!window.WebAssembly||!window.createImageBitmap)&&fetch(new URL("keepsake/find.onnx",document.baseURI),{method:"HEAD"}).then(i=>{i.ok&&(Rt.can=!0,AC())},()=>{})}var AC=()=>{Rt.can&&(Ie("#e .y").style.display="inline-block")},hC=()=>{let i=Rt.can&&!ot.held&&!Rt.open&&!Qt.gust&&!Qt.eye&&!me.xr.isPresenting;i!==Rt.offered&&(Rt.offered=i,Ie("#y").style.display=i?"block":"none")};function Ff(){if(!(Rt.open||Qt.gust||!(W.end||!ot.held)||me.xr.isPresenting)){Rt.open=!0,document.body.classList.add("keep"),pe.on&&Om();for(let i in ri)ri[i]=0;if(!Ie("#k .r").children.length)for(let i of cC){let t=document.createElement("button"),e=new URL("keepsake/"+i+".jpg",document.baseURI).href;t.style.backgroundImage=`url(${e})`,t.setAttribute("aria-label","Museum photograph "+i),t.onclick=()=>jf(fetch(e).then(n=>n.blob())),Ie("#k .r").append(t)}Zf()}}var Zf=(i,t)=>{Gm(null),Ie("#k .h").classList.toggle("on",!!t),nc("pick",i||(W.end?"There is wool left. Show me something you love.":"Show me something you love."),"Your picture never leaves this device."+(Rt.work?"":" The first time loads 12 MB.")+(Ge?"":" You can also drop one here.")),Ie("#k .f").textContent="Choose a picture",Ie("#k .n").textContent="Not now"},uc={on:!1,t:0,at:0,got:[],now:"",cell:0},uC={cut:1,depth:1.7,wool:1};function Gm(i){if(uc.on=!!i,Ie("#k .v").classList.toggle("on",!!i),!i)return;let t=230/Math.max(i.width,i.height),e=Math.max(8,Math.round(i.width*t)),n=Math.max(8,Math.round(i.height*t)),s=[...document.querySelectorAll("#k .v canvas")].map(r=>(r.width=e,r.height=n,r.getContext("2d",{willReadFrequently:!0})));s[0].drawImage(i,0,0,e,n),s[1].globalAlpha=.45,s[1].drawImage(i,0,0,e,n),s[1].globalAlpha=1,Ie("#k .w").textContent="",Object.assign(uc,{c:s,w:e,h:n,d:s[0].getImageData(0,0,e,n).data,t:0,at:0,got:[],now:"",cell:0,balls:0,hill:null}),[1,2].forEach(r=>Ie(`#k .v figure:nth-child(${r+1})`).classList.remove("in"))}var VA=(i,t)=>uc.got.push([i,t]);function fC(i){if(!uc.on||!Rt.busy)return;let t=uc,{c:e,w:n,h:s}=t;if(t.t+=i,t.at+=i,(!t.now||t.at>=uC[t.now])&&t.got.length){let[o,a]=t.got.shift();if(o==="done")return a();if(t.now=o,t.at=0,t.x=a,Ct&&mn(wn({cut:64,depth:67,wool:72}[o]),0,.45),o==="cut"){t.cut=a,t.edge=[];for(let c=1;c<a.h-1;c++)for(let l=1;l<a.w-1;l++){let A=(h,u)=>a.d[(u*a.w+h)*4+3]>127;A(l,c)&&!(A(l-1,c)&&A(l+1,c)&&A(l,c-1)&&A(l,c+1))&&t.edge.push(l,c)}Ie("#k .v figure:nth-child(2)").classList.add("in")}o==="depth"&&Ie("#k .v figure:nth-child(3)").classList.add("in"),nc("work",{cut:"This is it. The rest can go.",depth:"And how round is it? I have to guess.",wool:`${dC[a.length]||a.length} ${a.length===1?"wool":"wools"} will do. Needles!`}[o]),Ie("#k .b i").style.width={cut:"91%",depth:"95%",wool:"100%"}[o]}let r=et(t.at/.7,0,1);if(t.now)if(t.now==="cut"){let o=t.cut,a=e[1].createImageData(o.w,o.h),c=a.data,l=1-r*r;for(let h=0;h<c.length;h+=4){let u=o.d[h+3]/255,f=u+(1-u)*l*.8;c[h]=28+(o.d[h]-28)*f,c[h+1]=43+(o.d[h+1]-43)*f,c[h+2]=49+(o.d[h+2]-49)*f,c[h+3]=255}(o.w!==n||o.h!==s)&&(e[1].canvas.width=o.w,e[1].canvas.height=o.h),e[1].putImageData(a,0,0),e[1].fillStyle="#ffd76a";let A=o.h*(1-r*1.02);for(let h=0;h<t.edge.length;h+=2)t.edge[h+1]>A&&e[1].fillRect(t.edge[h]-1,t.edge[h+1]-1,2.6,2.6)}else if(t.now==="depth"){let o=t.cut,a=o.w,c=o.h,l=e[2].createImageData(a,c),A=l.data;if(!t.hill){let g=t.x;for(let d=0;d<4;d++){let E=g,M=d&1;g=new Float32Array(E.length);for(let x=0;x<c;x++)for(let y=0;y<a;y++){let v=0;for(let m=-3;m<=3;m++){let B=M?y:et(y+m,0,a-1),D=M?et(x+m,0,c-1):x;v+=E[D*a+B]}g[x*a+y]=v/7}}t.hill=g}let h=t.hill,u=.3-2.6*le(et(t.at/1.5,0,1)),f=Math.cos(u)*.72,p=Math.sin(u)*.72,w=.69;for(let g=0;g<c;g++)for(let d=0;d<a;d++){let E=g*a+d,M=E*4,x=t.x[E]>.03,y=h[E]*r;if(A[M+3]=255,!x){A[M]=28,A[M+1]=43,A[M+2]=49;continue}let v=((h[E-1]||0)-(h[E+1]||0))*13*r,m=((h[E-a]||0)-(h[E+a]||0))*13*r,B=Math.hypot(v,m,1),D=Math.max(0,(v*f+m*p+w)/B),_=Math.max(0,(v*f+m*p+w+1)/B/Math.hypot(f,p,w+1))**24*.16,I=Math.abs(y*11%1-.5)<.1&&y<.97?.84:1,R=(.3+.82*D)*I;for(let T=0;T<3;T++)A[M+T]=Math.min(255,(Pt([118,74,62][T],[236,178,128][T],y)*R+255*_)*(.72+.28*Math.min(1,y*3.2)))}e[2].canvas.width=a,e[2].canvas.height=c,e[2].putImageData(l,0,0)}else for(let o=Math.ceil(et(t.at/.55,0,1)*t.x.length);t.balls<o;t.balls++){let[a,c,l]=t.x[t.balls],A=document.createElement("i");A.style.color=`rgb(${a},${c},${l})`,Ie("#k .w").append(A),Ct&&Ir(.5,0,.02)}else{let c=Math.floor(n/8),l=Math.floor(s/6),A=Math.floor(c*l*(1-Math.exp(-t.t/5))),h=e[1],u=t.d;for(h.lineCap="round",h.lineWidth=4.1;t.cell<A;t.cell++){let f=t.cell%c,p=l-1-(t.cell/c|0),w=f*8+8/2+(n-c*8)/2,g=p*6+6/2,d=(Math.min(s-1,g|0)*n+Math.min(n-1,w|0))*4;h.fillStyle=`rgb(${u[d]*.55|0},${u[d+1]*.55|0},${u[d+2]*.55|0})`,h.fillRect(w-8/2,g-6/2,8,6),h.strokeStyle=`rgb(${u[d]},${u[d+1]},${u[d+2]})`,h.beginPath(),h.moveTo(w-2.6,g-2.4),h.lineTo(w,g+2),h.lineTo(w+2.6,g-2.4),h.stroke()}}}var dC=["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine"];function fc(){Rt.open=!1,document.body.classList.remove("keep"),W.used=Ze}async function km(i){if(Rt.work)return Rt.work;let t=await fetch(i+"work.js");if(!t.ok)throw 0;let e=URL.createObjectURL(new Blob([await t.text()],{type:"text/javascript"}));return Rt.work??(Rt.work=new Worker(e))}async function jf(i){if(nr(),Ct&&(Vn(1.2,0),mn(wn(67),0,.8),mn(wn(72),.14,.8)),Rt.busy)return;Rt.busy=!0,W.end&&(Ci=hc);let t=Ie("#k .b i");t.style.width="0",nc("work","Finding my glasses\u2026");let e=(l,A)=>{Rt.busy=!1,Zf(l,A)},n;try{n=await createImageBitmap(await i)}catch{return e("I cannot open that one. Try a photo, JPG or PNG.")}Gm(n);let s=new URL("keepsake/",document.baseURI).href;try{await km(s)}catch{return e("My needles did not arrive. Please try again.")}let r=Rt.work,o=0,a=()=>{clearTimeout(o),o=setTimeout(()=>{r.terminate(),Rt.work=null,e("That took too long on this device. The others are still here.")},9e4)},c=()=>clearTimeout(o);a(),r.onerror=()=>{c(),r.terminate(),Rt.work=null,e("My needles did not arrive. Please try again.")},r.onmessage=({data:l})=>{if(a(),l.load!==void 0){t.style.width=l.load*82+"%";return}if(l.seen&&VA("cut",l.seen),l.depth)return VA("depth",l.depth);if(l.wool)return VA("wool",l.wool);if(l.step){l.step==="look"&&(t.style.width="88%",nc("work","Looking at it closely\u2026"));return}if(c(),l.error)return r.onerror();if(l.done.fail)return e("This one won\u2019t knit well. Try it from the side, with one thing in the picture.",!0);VA("done",()=>{Rt.busy=!1,Lf(l.done),nc("done","Yours, row by row."),Ie("#k .f").textContent="Another picture",Ie("#k .n").textContent="Done"})},r.postMessage({pic:n,from:s,opt:Ge||Si?{rows:64,size:.43,grid:116,fine:288}:{rows:76,size:.43,grid:138,fine:320}},[n])}function pC(i){let t=new de,e=new xn(Si||Ge?Is(4,2):Is(5,3),Lg(fs),i.p.length),n=Y(),s=Y(),r=Y(),o=new bt,a=i.dye.map(d=>new bt().setRGB(d[0]/255,d[1]/255,d[2]/255,Mn));i.p.forEach((d,E)=>{s.set(...i.u[E]),r.set(...i.n[E]),n.crossVectors(s,r).normalize(),s.crossVectors(r,n),e.setMatrixAt(E,je.makeBasis(n,s,r).scale(gi.setScalar(i.s)).setPosition(d[0],d[1],d[2])),e.setColorAt(E,o.copy(a[i.c[E]]).multiplyScalar(.95+Oe(E,7)*.1))});let c=new be,l=Float32Array.from(i.core.v.flat()),A=l.length/3,h=[],u=new Float32Array(A*3),f=(d,E)=>{let M=new Float32Array(d.attributes.position.count*3);for(let x=0;x<M.length;x+=3)E.toArray(M,x);d.setAttribute("color",new We(M,3)),d.deleteAttribute("uv"),h.push(d)};i.core.c.forEach((d,E)=>o.copy(a[d]).multiplyScalar(.62).toArray(u,E*3)),c.setAttribute("position",new We(l,3)),c.setAttribute("color",new We(u,3)),c.setIndex(new We((A>65535?Uint32Array:Uint16Array).from(i.core.f.flat()),1)),c.computeVertexNormals(),h.push(c);for(let[d,E,M]of i.eyes)f(new Ne(M,16,12).translate(d[0],d[1],d[2]),new bt("#14181a")),f(new Ne(M*.27,8,6).translate(d[0]+E[0]*M*.78-M*.3,d[1]+E[1]*M*.78+M*.42,d[2]+E[2]*M*.78),new bt("#fff"));if(i.nose){let[d,E,M]=i.nose;f(new Ne(M,16,12).scale(1.15,.8,.8).rotateY(Math.atan2(E[0],E[2])).translate(d[0],d[1],d[2]),new bt("#1d1716"))}let p=new kt(rs(h),Lg(gm));e.receiveShadow=!0,e.computeBoundingSphere(),Cr.bend.value.set(0,0,0),t.add(e,p);let w=Math.max(...i.p.map(d=>Math.abs(d[0])))*2,g=new kt(new ni(1,1).rotateX(-Math.PI/2),new ti({map:us.material.map,color:"#1a0d06",transparent:!0,opacity:.55,depthWrite:!1}));return g.scale.set(w*1.25,1,.2),g.position.y=.0025,t.add(g),t.userData={im:e,fill:p,foot:g,wide:w,rows:i.r,tall:i.core.l,high:Math.max(...i.p.map(d=>d[1])),place:i.p,kind:i.c,wools:a},t}var Qf=5.2,hh=null;function gC(){let i=new de,t=new de,e=Fe({color:"#c23a2c",roughness:1});for(let a=0;a<9;a++){let c=new kt(new ts(.047-a%3*.003,.0085,6,26),e);c.rotation.set(a*1.13,a*2.4,a*.7),t.add(c)}t.add(new kt(new Ne(.046,14,10),e));let n=40,s=new Li(new hi([Y(0,0,0),Y(0,1,0)]),n,.0042,6),r=new kt(s,e);r.frustumCulled=!1;let o=[1,-1].map(a=>{let c=new de;return c.add(new kt(new Mi(.0034,.0034,.17,7).translate(0,.075,0),Fe({color:"#c99a5b",roughness:.7})),new kt(new Ne(.0085,10,8).translate(0,.162,0),Fe({color:"#27475a"}))),c.userData.s=a,i.add(c),c});return i.add(t,r),ps.add(i),hh={g:i,ball:t,mat:e,line:r,pins:o,n,at:Y(),a:Y(),b:Y(),c:Y(),to:Y(),turn:0,had:0}}function Vg(i,t){let e=hh||gC(),n=i.userData,s=t>0&&t<n.n,r=t/n.n,o=Pt(1,.5,r);if(!s&&e.had===t){e.line.visible=!1;for(let w of e.pins)w.visible=!1;return}let a=Math.max(qf[0]+n.wide/2+.07,.56);e.ball.position.set(Math.min(a,.7),.05*o,.07),e.ball.scale.setScalar(o),e.turn+=(t-e.had)*.02,e.had=t,e.ball.rotation.set(e.turn*.3,e.turn,0),e.g.visible=!0,e.line.visible=s;for(let w of e.pins)w.visible=s;if(!s)return;e.at.fromArray(n.place[t]),i.localToWorld(e.at),ps.worldToLocal(e.at),(!e.to.lengthSq()||e.to.distanceTo(e.at)>.6)&&e.to.copy(e.at),e.to.lerp(e.at,.3),e.mat.color.lerp(n.wools[n.kind[t]],.12),e.a.copy(e.ball.position),e.a.y+=.05*o,e.a.x+=.02*Math.sin(e.turn*2),e.b.copy(e.at);let c=e.a.distanceTo(e.b),l=e.line.geometry,A=l.attributes.position,h=l.attributes.normal,u=7,f=0,p=.05+.02*Math.sin(Ze*5);for(let w=0;w<=e.n;w++){let g=w/e.n,d=4*g*(1-g),E=(x,y)=>y.set(Pt(e.a.x,e.b.x,x)+Math.sin(x*9-Ze*7)*.006*4*x*(1-x),Pt(e.a.y,e.b.y,x)-p*4*x*(1-x)*Math.min(1,c*3)+.05*Math.sin(Math.PI*x)*(1-x),Pt(e.a.z,e.b.z+.012,x)+.05*4*x*(1-x));E(g,ie),E(Math.min(1,g+.01),ge),g>.99&&ge.copy(e.b),ge.sub(ie).normalize(),e.c.set(-ge.y,ge.x,0).normalize(),on.setFromAxisAngle(ge,0);let M=Y(0,0,0).crossVectors(ge,e.c);ie.y<.006&&(ie.y=.006);for(let x=0;x<u;x++,f++){let y=x/6*6.283,v=Math.cos(y),m=-Math.sin(y);h.setXYZ(f,e.c.x*v+M.x*m,e.c.y*v+M.y*m,e.c.z*v+M.z*m),A.setXYZ(f,ie.x+h.getX(f)*.0042,ie.y+h.getY(f)*.0042,ie.z+h.getZ(f)*.0042)}}A.needsUpdate=h.needsUpdate=!0;for(let w of e.pins){let g=w.userData.s;w.position.copy(e.to),w.position.z+=.014,w.rotation.set(.62+.1*Math.sin(Ze*15+g),0,-g*(.72+.13*Math.sin(Ze*15+g*1.6)))}}function mC({kind:i,wools:t}){let e=t.map(()=>0);for(let r of i)e[r]++;let n=(r,o)=>Math.hypot(r.r**.45-o.r**.45,r.g**.45-o.g**.45,r.b**.45-o.b**.45),s=[];for(let r=0;r<3;r++){let o=null,a=0;t.forEach((c,l)=>{let A=Math.sqrt(e[l])*Math.min(...(r?s:[Yt.red,Yt.navy]).map(h=>n(c,h)),.35);A>a&&e[l]>i.length*.02&&(a=A,o=c)}),s.push(o||s[0]||t[0])}return s}function Lf(i){if(Rt.thing){let s=Rt.thing;s.removeFromParent(),s.userData.im.geometry.dispose(),s.userData.im.dispose(),s.userData.fill.geometry.dispose(),s.userData.foot.geometry.dispose(),s.userData.foot.material.dispose(),Qt.on=!1,cs.splice(cs.indexOf(s),1),Fn.splice(Fn.indexOf(s.userData.im),1)}let t=pC(i),{im:e,fill:n}=t.userData;return e.count=0,n.visible=!1,t.position.set(...qf),t.rotation.y=-.12,ps.add(t),Object.assign(t.userData,{n:i.p.length,i:6,born:Ze+.5}),cs.push(t),Fn.push(e),Rt.thing=t,Qt.wool=mC(t.userData),t}var wC=Y(.42,1.26,Mt-.62),EC=Y(.3,.74,Mt-2),Hf=Y(.36,1.12,Mt-1.12),zm=Y(.38,.5,Mt-2);function MC(i,t,e){if(t){Rt.open&&fc(),Rt.k=0;return}Rt.open&&(W.used=Ze),e>.05&&!Rt.busy&&Rt.open&&fc(),Rt.k=et(Rt.k+(Rt.open&&!pe.on?i:-i)/(Math.abs(at.z-Mt)>4?1.8:1.1),0,1);let n=le(Rt.k);if(pe.on||!n)return;Rt.near=et((Rt.near||0)+(Ch.dataset.s==="done"?i:-i)/1.6,0,1);let s=le(Rt.near);ie.copy(wC).lerp(Hf,s),Ft.aspect<1&&(ie.z+=Pt(.5,.3,s)),je.lookAt(ie,ge.copy(EC).lerp(zm,s),ds),on.setFromRotationMatrix(je),Ft.quaternion.slerp(on,n),ie.sub(Ae.position),Ft.position.lerp(ie,n)}function xC(i,t){if(i>.05&&Qt.gust>.8){Xf(),Qt.eye=0;return}if(Qt.eye){if(i>.05||ot.held||Rt.open||Qt.eye>Eh+1.5){Qt.eye=0;return}Qt.eye+=t}xm(Qt.eye?No:Qt.gust),je.lookAt(nn.eye,nn.to,ds),on.setFromRotationMatrix(je),Ft.quaternion.copy(on),Ft.position.copy(nn.eye).sub(Ae.position)}{let i=e=>document.body.classList.toggle("over",e&&Rt.open&&!Rt.busy),t=0;addEventListener("dragover",e=>{e.preventDefault(),clearTimeout(t),Rt.open||Ff(),i(!0)}),addEventListener("dragleave",()=>{clearTimeout(t),t=setTimeout(i,120,!1)}),addEventListener("drop",e=>{e.preventDefault(),i(!1);let n=e.dataTransfer.files[0];n&&(W.end||!ot.held)&&(nr(),Ff(),jf(n))})}for(let i of["#e .y","#y"])Ie(i).addEventListener("click",()=>{nr(),Ff()});Ie("#k .n").addEventListener("click",fc);Ie("#k .f").addEventListener("click",()=>{if(Ch.dataset.s==="done")return Zf();Ie("#k input").click();let i=new URL("keepsake/",document.baseURI).href;km(i).then(t=>{Rt.busy||t.postMessage({from:i})},()=>{})});Ie("#k input").addEventListener("change",i=>{let t=i.target.files[0];i.target.value="",t&&jf(t)});Ie("#e button").addEventListener("click",()=>{nr(),xh()});addEventListener("keyup",i=>ri[i.code]=0);addEventListener("blur",()=>{for(let i in ri)ri[i]=0});var jn=null;sc.addEventListener("pointerdown",i=>{nr(),jn={id:i.pointerId,x:i.clientX,y:i.clientY,d:0},sc.setPointerCapture(i.pointerId)});sc.addEventListener("pointermove",i=>{if(!jn||jn.id!==i.pointerId)return;let t=i.clientX-jn.x,e=i.clientY-jn.y;jn.x=i.clientX,jn.y=i.clientY,jn.d+=Math.abs(t)+Math.abs(e),W.yaw+=t*.0036,W.pitch=et(W.pitch+e*.0024,-1.15,.6),W.looked=performance.now(),jn.d>8&&(W.aim=!1)});sc.addEventListener("pointerup",()=>{jn&&jn.d<9&&Bh(),jn=null});sc.addEventListener("pointercancel",()=>jn=null);var dc=Ie("#s"),Vm=Ie("#s i"),uh=null,Jm=i=>{let t=dc.getBoundingClientRect(),e=(i.clientX-t.left)/56-1,n=(i.clientY-t.top)/56-1,s=Math.max(1,Math.hypot(e,n));Zs.x=e/s,Zs.y=n/s,Vm.style.transform=`translate(${Zs.x*34}px,${Zs.y*34}px)`};dc.addEventListener("pointerdown",i=>{nr(),uh=i.pointerId,dc.setPointerCapture(uh),Jm(i)});dc.addEventListener("pointermove",i=>{i.pointerId===uh&&Jm(i)});for(let i of["pointerup","pointercancel"])dc.addEventListener(i,()=>{uh=null,Zs.x=Zs.y=0,Vm.style.transform=""});navigator.xr&&navigator.xr.isSessionSupported("immersive-vr").then(i=>{if(!i)return;let t=Ie("#x");t.style.display="block",t.onclick=async()=>{var n;nr();let e;try{e=await navigator.xr.requestSession("immersive-vr",{requiredFeatures:["local-floor"],optionalFeatures:["hand-tracking"]})}catch{Km("The headset did not start. Please try once more.");return}zn.has("full")||dh();try{(n=e.supportedFrameRates)!=null&&n.includes(72)&&e.updateTargetFrameRate(72).catch(()=>{})}catch{}W.enter=!0,await me.xr.setSession(e)}}).catch(()=>{});me.xr.addEventListener("sessionend",()=>{W.yaw=wc(),W.pitch=0,Ae.rotation.y=0,Ae.position.x=at.x,Ae.position.z=at.z,qn.visible=pc.visible=!1;for(let i of Sr)i.held=!1;$f()});var Sr=[0,1].map(i=>{let t=me.xr.getController(i);t.add(new kt(new Ne(.045,12,9),lc));let e=new kt(new Mi(.003,.003,1.6,5),new ti({color:"#fff3da"}));e.rotation.x=Math.PI/2,e.position.z=-.8,e.visible=!1,t.add(e),Ae.add(t);let n={c:t,ray:e,held:!1,turned:!1,on:!1};for(let s of["selectstart","squeezestart"])t.addEventListener(s,()=>{s==="selectstart"&&(n.held=!0),W.end?n.on&&xh():Bh()});return t.addEventListener("selectend",()=>n.held=!1),t.addEventListener("disconnected",()=>{n.held=!1}),n}),Ym=(i,t,e)=>{let n=new kt(i,new On({side:hn,transparent:!0,depthTest:!1,depthWrite:!1,fog:!1,uniforms:{k:{value:0}},vertexShader:"varying vec3 v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);v=p.xyz;gl_Position=projectionMatrix*p;}",fragmentShader:"uniform float k;varying vec3 v;void main(){"+t+"gl_FragColor=vec4(.03,.055,.085,a);}"}));return n.renderOrder=e,n.frustumCulled=!1,n.visible=!1,Ft.add(n),n},pc=Ym(new Ne(.4,32,10,0,6.2832,.38,1.7).rotateX(-Math.PI/2),"float a=k*smoothstep(.48,.8,acos(clamp(-normalize(v).z,-1.,1.)));",997),Jg=Ym(new Ne(.4,12,8),"float a=k;",1e3),yh=document.createElement("canvas");yh.width=1280;yh.height=512;var vC=yh.getContext("2d"),Sh=new fr(yh);Sh.colorSpace=Mn;Sh.anisotropy=4;var qn=new kt(new ni(1.4,.56),new ti({map:Sh,transparent:!0,depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1}));qn.renderOrder=998;qn.visible=!1;qn.rotation.order="YXZ";Ae.add(qn);var Yg=(i,t,e,n,s,r)=>{i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()},Uf="",xr=0,Ef=!1,Mf=new _a;function BC(i,t,e){let n=i+t+e;if(n===Uf)return;Uf=n;let s=vC,r=58;s.clearRect(0,0,1280,512),s.font=r+"px Georgia, serif",s.textAlign="center",s.textBaseline="middle";let o=[""];for(let A of i.split(" ")){let h=(o[o.length-1]+" "+A).trim();s.measureText(h).width>1080?o.push(A):o[o.length-1]=h}let a=o.length*74+56+(t?150:0),c=Math.max(t?560:0,...o.map(A=>s.measureText(A).width))+100,l=256-a/2;if(s.fillStyle="#1c2b31e6",s.beginPath(),Yg(s,640-c/2,l,c,a,22),s.fill(),s.fillStyle="#fff8ec",o.forEach((A,h)=>s.fillText(A,640,l+28+37+h*74)),t){let A=l+28+o.length*74+14;s.fillStyle=e?"#ffd76a":"#fff8ec",s.beginPath(),Yg(s,410,A,460,108,16),s.fill(),s.fillStyle="#1c2b31",s.fillText(t,640,A+56)}Sh.needsUpdate=!0}function CC(i){for(let r of Sr)r.on=!1,r.ray.visible=W.end,W.end&&qn.visible&&(Mf.ray.origin.setFromMatrixPosition(r.c.matrixWorld),Mf.ray.direction.set(0,0,-1).transformDirection(r.c.matrixWorld),r.on=Mf.intersectObject(qn).length>0);let t=W.end?Xm():fh;if(!t){qn.visible=!1;return}BC(t,W.end?"Walk again":"",Sr.some(r=>r.on));let e=wc()-Ae.rotation.y,n=Math.atan2(Math.sin(e-xr),Math.cos(e-xr));qn.visible?(Math.abs(n)>(W.end?.9:.45)&&(Ef=!0),Math.abs(n)<.06&&(Ef=!1),Ef&&(xr+=n*Math.min(1,i*3.5))):xr=e;let s=Ft.position;ge.set(s.x-Math.sin(xr)*1.75,s.y-(W.end?.12:.66),s.z-Math.cos(xr)*1.75),qn.visible?qn.position.lerp(ge,Math.min(1,i*7)):qn.position.copy(ge),qn.rotation.set(W.end?-.05:-.32,xr,0),qn.visible=!0}var Xm=()=>ut.state?"The kettle is on. Goodnight, both of you.":"Goodnight. Somebody is still out in the snow.",fh="",Km=i=>{i!==fh&&(fh=i,Ie("#h").textContent=i,Ie("#h").style.opacity=i?1:0)},ic=0,Xg=!1,JA=0,YA=0,Wm=58,Kg=0,Ze=0,XA=0,Za=0,$a=me.getPixelRatio();function Wg(i,t,e,n){let s=t-i;return Math.abs(s)<.5?t:i+et(s*Math.min(1,n*5),-e*n,e*n)}var qg=()=>Pt(-Zt*.62,-Zt*.85,et(-at.z/Zt,0,1));function Zg(i){var m,B,D;let t=i/1e3,e=t-Kg,n=et(e||.016,.001,.05);Kg=t,Ze+=n;let s=me.xr.isPresenting;if(s){if(me.xr.updateCamera(Ft),W.enter&&((m=me.xr.getFrame())!=null&&m.getViewerPose(me.xr.getReferenceSpace()))){let _=Ae.position.x,I=Ae.position.z;W.enter=!1,Ft.getWorldPosition(at),Nm(_,I,W.yaw),Ft.updateWorldMatrix(!0,!1)}Ft.getWorldPosition(at)}else Ft.position.set(0,1.62,0),Ft.rotation.set(W.pitch,W.yaw,0),at.copy(Ae.position);let r=(ri.KeyW||ri.ArrowUp?1:0)-(ri.KeyS||ri.ArrowDown?1:0)-Zs.y,o=(ri.KeyD?1:0)-(ri.KeyA?1:0)+Zs.x,a=(ri.ArrowLeft?1:0)-(ri.ArrowRight?1:0);if(W.yaw+=a*n*1.6,a&&(W.aim=!1),W.aim&&ot.held&&!s&&(W.yaw-=W.yaw*Math.min(1,n*1.6)),s){let _=[...me.xr.getSession().inputSources],I=_.filter(R=>{var T;return((T=R.gamepad)==null?void 0:T.axes.length)>3});for(let R of I){let[,,T,H]=R.gamepad.axes,U=Sr[_.indexOf(R)]??Sr[0],V=R.handedness==="left"&&I.length>1;Math.abs(H)>.15&&(r-=H),V?Math.abs(T)>.15&&(o+=T):Math.abs(T)<.4?U.turned=!1:!U.turned&&Math.abs(T)>.7&&Math.abs(T)>Math.abs(H)&&(U.turned=!0,Um(-Math.sign(T)*Math.PI/6),Ae.updateMatrixWorld(!0)),W.end&&((B=R.gamepad.buttons[4])!=null&&B.pressed)&&xh()}!I.length&&ot.held&&!W.end&&Sr.some(R=>R.held)&&(r+=1),!I.length&&!ot.held&&!Pf()&&Sr.some(R=>R.held)&&(r+=1)}if(zn.has("auto")){XA+=window.__hold>Ze?0:n;let _=null,I=ut.state&&at.z>-Zt-3?-.13:-.05;if(window.__hold>Ze||(XA>1&&!ot.held?at.z>1.3?_=[0,0]:Bh()&&(XA=100):ot.held&&XA>100.9&&(_=zn.has("nocat")||zn.has("straight")?at.z>Mt+.35?[0,Mt+.2]:null:Io&&!Ks.on&&!ut.state?[Pn.x+.7,Pn.z]:at.z>-.8&&!ut.state?[.3,-3]:ut.state?at.z>-Zt-.5?[0,-Zt-1.2]:at.z>Mt+.35?[0,Mt+.2]:null:[Pe.x-1.3,Pe.z-.4],ut.state&&ut.t<2.5&&(_=null))),_){let R=-Math.atan2(_[0]-at.x,at.z-_[1]),T=R-W.yaw;W.yaw+=Math.atan2(Math.sin(T),Math.cos(T))*Math.min(1,n*(Io?2.6:1.8)),r=Math.abs(T)<.9?.8:.3}else if(ut.state&&at.z>-Zt){let R=Math.atan2(at.x-ut.g.position.x,at.z-ut.g.position.z),T=Math.atan2(Math.sin(R-W.yaw),Math.cos(R-W.yaw));W.yaw+=T*Math.min(1,n*3.2),I=-.2}else if(at.z<Mt+.5){let R=W.homeT>1.5?1.35:2.75;W.yaw+=et(R-W.yaw,-.75*n,.75*n),I=W.homeT>1.5?-.36:-.1}W.pitch+=(I-W.pitch)*Math.min(1,n*2)}let c=Math.hypot(r,o);if((c>.05||jn||a)&&(W.used=Ze,Om()),s&&(pe.on=!1),c>.05&&!s&&!zn.has("auto")&&!jn&&performance.now()-(W.looked||0)>900&&(W.pitch+=(-.06-W.pitch)*Math.min(1,n*1.1)),c>.05){let _=(s?1.6:2)*n*Math.min(1,c)/c;s?Ft.getWorldDirection(si):si.set(-Math.sin(W.yaw),0,-Math.cos(W.yaw)),si.y=0,si.normalize(),iC((si.x*r-si.z*o)*_,(si.z*r+si.x*o)*_)}let l=ot.F1,A=ot.F2,h=Math.hypot(at.x,at.z-Mt);if(ot.held&&ot.F2<=0){at.z>.2?oi=0:at.z>-Zt?oi=Ah(at.x,at.z)[0]:qe&&(oi=Math.max(oi,qe-16));let _=at.z>.5?Math.max(4,Math.round(of-(at.z-.5)*11)):oi+of;if(qe&&_<qe-22&&(qe=0,ot.limit=ke,ot.F1=Math.min(ot.F1,Jt.length*Dn+Se)),!qe){s&&Ft.getWorldDirection(si);let I=s?Math.atan2(-si.x,-si.z):Math.atan2(Math.sin(W.yaw),Math.cos(W.yaw)),R=Math.abs(I)<1.5;for(Jt.length>_+1&&(Jt.length=Math.max(_,Math.ceil((ot.F1-Se)/Dn)),Uo=!0);Jt.length<Math.min(_,Ro)&&(R||!Jt.length);){vg(et(I,-1.2,1.2)),Uo=!0;let T=Jt[Jt.length-1];if(T.z<-Zt-.5&&Math.abs(T.x)<6.4){for(qe=Math.min(Ro,Jt.length+14);Jt.length<qe;)vg(0);ot.limit=qe*Dn;break}}}ot.F1=Wg(ot.F1,qe?ot.limit+Se:Math.min(_,Jt.length)*Dn+Se,1500,n)}let u=qe&&ot.F1>=ot.limit+Se-1;u?(ot.F2>=ot.limit+Se-1&&(W.lock=!0),at.z>Mt+he+.8&&(W.lock=!1),ot.F2=Wg(ot.F2,W.lock?ot.limit+Se:at.z<-Zt-.3?et((4.6-h)/2.1,0,1)*(ot.limit+Se):0,640,n)):W.lock=!1,ot.rate=(Math.abs(ot.F1-l)+Math.abs(ot.F2-A))/n,pB(t),nC(t);let f=ot.held&&at.z<$g&&at.z>-Zt-.7,p=f?Math.max(zi(at.z)+.05,at.z>0||at.z<-Zt?0:-9):Math.abs(at.x)<sn&&Math.abs(at.z-Mt)<he?.13:pn(at.x,at.z);!W.pose&&(!s||Tf(at.x,at.z))&&(Ae.position.y=Pt(Ae.position.y,p,Math.min(1,n*12)));let w=ot.held&&ot.F2<=0&&ot.F1>Se&&!u;for(let _ of WB)if(_.visible=w,w){let I=_.userData.s,R=Jt[Math.min(Jt.length-1,Oo()|0)],T=Math.sin(t*11*I+I)*Math.min(1,ot.rate/200);_.position.set(R.x+Math.cos(R.h)*I*.3,zi(R.z)+.1,R.z-Math.sin(R.h)*I*.3),_.rotation.set(-.25+T*.12,R.h,-I*(.95+T*.14))}bB(n,t),NB(n,t),DB(n,t),BB(),ZB(t),$B(t),KB(n),SB(n),yB(),MB(),qB(),fC(n);let g=qe&&ot.F2>=ot.limit+Se-1,d=()=>pe.on?pe.inn:Qt.gust?et(1.6-Math.max(Math.abs(nn.eye.x)-1.2,Math.abs(nn.eye.z-Mt)-1.2),0,1):Math.max(W.inn,le(Rt.k));if(Ct){let _=d(),I=pe.on?Math.hypot(pe.p.x,pe.p.z-Mt):Rt.k>.6?1.2:Math.hypot(at.x,at.z-Mt),R=et(1.25-I/5,0,1),T=qe?et(ot.F2/(ot.limit+Se),0,1):0,H=_*T,U=Math.hypot(at.x-ut.g.position.x,at.z-ut.g.position.z),V=ut.state&&!Qt.on&&ut.still>.4&&I<4&&_>.3;{let O=Qt.gust,G=O?le(et(O/.8,0,1))*(1-le(et((O-3.6)/1.9,0,1))):0;ki("wind",Pt(.62*Pt(1,W.end?.16:.24,H),1.35,G))}{let O=ot.held?g?W.note:ot.F2>0?100+(ot.F2/290|0):Oo()/7|0:-1;if(O!==W.note&&(O>(W.note??-1)&&O!==0&&O!==100&&Zn(O>99?(W.base??0)+O-100:W.base=O,O>99?.5:.55),W.note=O),g){let G=W.homeT<2.2?-1:(W.homeT-2.2)/.56|0;G!==W.coda&&(W.coda=G,G>=0&&G<24&&Zn(G,.42),G===24&&([48,55,60,64,67,72].forEach((K,it)=>mn(wn(K),it*.07,.6)),Cm([48,55,64],.012,3.2)))}else W.coda=-1}ki("walls",Pt(5e3,330,Math.sqrt(H))),ki("fire",R*Pt(.3,1,Math.min(1,_*1.6))),ki("kettle",et(1.3-I/4,0,1)*H),ki("purr",V?et(1.5/(1+U*U*.4),.12,1):0),ki("firePan",$n(1.35,Mt-1.4)),ki("purrPan",$n(ut.g.position.x,ut.g.position.z));let P=O=>Ae.position.distanceToSquared(O);W.last||(W.last=Ae.position.clone()),P(W.last)>.5&&(W.last.copy(Ae.position),Lm(f?"wool":I<2.6?"wood":"snow"))}g&&!W.home&&Ct&&[262,330,392,523,ut.state?659:392].forEach((_,I)=>mn(_,.15+I*.19)),W.home=g,g&&(W.back=!0),g||(pe.done=!1),W.homeT=g?(W.homeT||0)+n:0,W.end=W.homeT>6.5,Ie("#e").className=W.end?"on":"",W.end&&(Ie("#e p").textContent=Xm()),W.end&&!pe.done&&!Ci&&!s&&!yr&&!Kt&&!vh&&Ze-(W.used||0)>2.5&&oC(),W.end||(pe.on=!1),pe.on&&aC(n),pe.was!==pe.on&&(pe.was=pe.on,document.body.classList.toggle("tour",pe.on),ot.held&&(Ie("#t").style.opacity=pe.on?1:0)),(W.end||Ze>.2)&&!Rt.asked&&lC(),hC(),(Rt.open||Rt.k>0)&&MC(n,s,c),s&&(Qt.eye=0),(Qt.gust||Qt.eye)&&!s&&xC(c,n);let E=W.dusk=Pt(W.dusk||0,g?1:0,Math.min(1,n*(g?.35:1.5)));if(gh.value=Pt(1,.5,E),se.fog.color.copy(jg).multiplyScalar(Pt(1,.55,E)),hm.intensity=Pt(1.45,.85,E),ai.intensity=Pt(2.9,1.1,E),(Ci||bo>0)&&(bo=et(bo+(Ci?n:-n)/.5,0,1),bo===1&&Ci&&(Ci(),Ci=null)),Jg.visible=bo>0,Jg.material.uniforms.k.value=le(bo),s){let _=pc.material.uniforms.k;_.value=Pt(_.value,c>.05?.9:0,Math.min(1,n*7)),pc.visible=_.value>.02}let M=et(1.6-Math.max(Math.abs(at.x)-1.2,Math.abs(at.z-Mt)-1.2),0,1);W.inn=Pt(W.inn||0,M,Math.min(1,n*2));let x=Wm+(s?0:16*d());!yr&&Math.abs(Ft.fov-x)>.05&&!s&&(Ft.fov=x,Ft.updateProjectionMatrix()),oh.color.setRGB(1,Pt(.34,.58,d()),Pt(.07,.3,d())),oh.intensity=Pt(30,13,d())*(pe.on?1-.8*le(Ds)*et(pe.p.z-Mt-he,0,1)*(1-le(et(pe.hop*1.6-.4,0,1)))+.9*le(et(pe.hop*1.6-.4,0,1)):1)+Math.sin(t*7)*.5+Math.sin(t*13.7)*.4;let y=us.geometry.attributes.position;for(let _=0;_<y.count;_++){let I=y.getY(_)-n*(.35+_%5*.07);I<-4&&(I+=13),y.setY(_,I)}y.needsUpdate=!0,Km(W.end||Qt.gust||Qt.eye&&Qt.eye<Eh?"":ot.held?at.z>-.5&&ot.F2===0?"Now walk home. Your house is becoming your bridge.":ot.F2>=ot.limit+Se-1?ut.state?"Home, both of you. Your walk is on the blanket.":"Home. Your walk is on the blanket. But who is still out there?":Jt.length>=Ro&&!qe&&oi>Ro-of-2?"Out of wool. Go back a little and take a shorter way.":at.z>-Zt&&ot.held&&!qe&&oi>12&&oi<44?ut.state||!ut.g.visible?"It goes where you look. A detour costs more of the house.":Qt.on?"It goes where you look. Fetch what you love.":"It goes where you look. A detour to the cat costs more of the house.":qe&&ot.F2<1&&at.z<-Zt?W.back?"Your house is your bridge again.":"That was your house. Look back, then go in to the stove.":qe&&at.z<-Zt&&ot.rate===0?"Step inside.":"":Pf()?s?"Pull a trigger to take the loose end":Ge?"Tap to take the loose end":"Click, or press E, to take the loose end":s?"Your house is over there. Left stick walks, right stick turns.":Ge?(Qt.on?"The wind took it. Bring it home. ":"Your house is over there. ")+"Walk to the post. Drag to look.":(Qt.on?"The wind took it. Bring it home. ":"Your house is over there. ")+"Walk to the post: W, or arrow up. Drag to look."),s&&CC(n),Kt&&(ai.intensity*=1-.7*W.inn*et(ot.F2>0?ot.F2/(ot.limit+Se):1-ot.F1/ke,0,1),Sm()),e>0&&e<.5&&!zn.has("film")&&++JA>20&&(Za=Za*.94+e*.06,s&&Si&&!ic&&JA>150&&Za>.0165&&(ic=1),JA>50&&Za>.028&&(JA=0,Za=.016,!Si&&!zn.has("full")?dh():!s&&$a>1&&($a=Math.max(1,$a-.25),me.setPixelRatio($a)))),_r&&(ph===null||YA%6===0)&&aB();let v=yr?{p:innerWidth<innerHeight?[-4.4,6.2,9.6]:[-13,3.9,qg()+5.5],at:innerWidth<innerHeight?[.1,-.2,-Zt*.6]:[1,.5,qg()-.8],fov:innerWidth<innerHeight?60:58}:Io?(D=window.__shot)==null?void 0:D.call(window,t,n):null;if(yr||Io){let _=ut.state===1&&ut.t<2.7,I=Math.min(.3,Math.hypot(Ae.position.x-(qt.px??Ae.position.x),Ae.position.z-(qt.pz??Ae.position.z))),R=I>.002,T=Math.max(n,.001);qt.px=Ae.position.x,qt.pz=Ae.position.z,qt.visible=!!v&&Math.hypot(v.p[0]-Ae.position.x,v.p[2]-Ae.position.z)>1.1,qt.position.copy(Ae.position),qt.rotation.y=W.yaw;let H=qt.sw=Pt(qt.sw||0,R?1:0,1-Math.exp(-n*7)),U=qt.kn=Pt(qt.kn||0,ot.held&&ot.F2<=0&&!_?.25+.75*H:0,.08),V=qt.hug=Pt(qt.hug||0,_?1:0,.1),P=qt.awe=Pt(qt.awe||0,ot.F2>0&&!W.home?1:0,.05),O=qt.f=(qt.f||0)+I*YB,G=Math.sin(O),K=Math.cos(O),it=.4*H,ct=et((W.yaw-(qt.yw??W.yaw))/T,-3,3);qt.yw=W.yaw,ah.forEach((nt,Lt)=>{let ue=Lt?-1:1,gt=Math.max(0,ue*Math.cos(O+.35));nt.rotation.x=ue*G*it+gt*.34*H+.02,nt.rotation.z=-.035*K*H,nt.shin.rotation.x=-(gt**1.4*1+.06)*H,nt.position.y=.82+ue*K*.012*H});let dt=-.9*(1-Math.cos(G*it))*1.1-.008*H;if(qt.position.y+=dt,qt.position.x+=Math.cos(W.yaw)*-K*.03*H,qt.position.z+=Math.sin(W.yaw)*K*.03*H,qt.hips.rotation.set(-.075*H-.02*Math.cos(2*O)*H,.1*G*H,.05*K*H+.015*Math.sin(t*.8)*(1-H)-ct*.03*H),_f.forEach((nt,Lt)=>{let ue=Lt?-1:1;nt.rotation.x=.42*U-ue*Math.sin(O-.25)*Pt(.5,.12,U)*H+.03*Math.sin(t*1.6+Lt)+P*.1+V*(Lt?.1:.62+.22*Math.sin(t*5)),nt.rotation.z=ue*(.16+P*.12+.03*H*Math.cos(2*O)),nt.fore.rotation.x=Pt(.3+.16*H*(1-ue*G),1.05,U)+U*.16*Math.sin(t*9+Lt*3.14)+V*.2}),qt.hips.rotation.x-=V*.2,qt.noddle.rotation.set(.05*H+.025*Math.cos(2*O+.6)*H,(1-H)*(.42*Math.sin(t*.9)+.14*Math.sin(t*2.1))-.07*G*H,-.04*K*H),V>.01){let nt=Math.atan2(Ae.position.x-ut.g.position.x,Ae.position.z-ut.g.position.z)-W.yaw;qt.noddle.rotation.y=Pt(qt.noddle.rotation.y,et(Math.atan2(Math.sin(nt),Math.cos(nt)),-1.1,1.1),V),qt.noddle.rotation.x+=V*.1}let k=qt.wag??(qt.wag=[0,0,0,0,0,0,0,0]),st=(nt,Lt,ue,gt)=>{for(let jt=0;jt<2;jt++)k[nt+1]+=((Lt-k[nt])*ue-k[nt+1]*gt)*T/2,k[nt]+=k[nt+1]*T/2;return k[nt]},pt=I/T,Dt=Math.cos(2*O)*H;qt.tail[0].rotation.set(Math.min(-.02,st(0,-.07-Math.min(.34,pt*.13)-Dt*.13-.02*Math.sin(t*1.7),60,5)),0,st(2,-K*.16*H+ct*.2,50,4)),qt.tail[1].rotation.set(et(k[0]*.6-k[1]*.09,-.7,.12),0,k[2]*.5-k[3]*.06),qt.pom.rotation.set(st(4,-.12*H-Dt*.2,130,6),0,st(6,-K*.2*H+ct*.16,130,6)),qt.scale.y=1.12*(1+.006*Math.sin(t*2.2)),v&&(Ft.position.set(...v.p).sub(Ae.position),Ft.up.set(0,1,0),Ft.lookAt(...v.at),Ft.fov!==v.fov&&(Ft.fov=v.fov,Ft.updateProjectionMatrix()),ps.visible=Io)}if(Kt||mB(),YA++,(Ge||Si)&&(me.shadowMap.autoUpdate=!1,me.shadowMap.needsUpdate=YA%(ic?9:3)===0||YA<3),pe.hop>0&&pe.on&&ut.state){let _=Qt.on,I=_?Rt.thing:ut.g,R=ie.copy(I.position),T=I.rotation.y,H=ut.head.rotation.y,U=pe.hop,V=I.scale.x;_&&(I.scale.setScalar(1.5),I.userData.foot.visible=!1),I.position.set(_?1.74:1.54,Pt(.35,_?1:.87,1-(1-U)**2),Mt+1.28),I.rotation.y=.12,ut.head.rotation.y=.1+.55*Math.sin(Math.max(0,pe.t-7)*1.3),fs.emissive.set("#6b3514");let P=ah.length>0,O=qt.visible,G=P&&qt.position.toArray(),K=qt.rotation.y,it=pe.t;if(P){let ct=le(et(Math.sin(it*.55-.4)*3,0,1));qt.visible=!0,qt.position.set(-1.8,Pt(-.62,-.24,U),Mt+1.6),qt.rotation.y=Math.PI+.3,qt.hips.rotation.set(0,0,.02*Math.sin(it)),qt.noddle.rotation.set(.04,.16*Math.sin(it*.7),.05*Math.sin(it*1.1)),_f.forEach((dt,k)=>{dt.rotation.x=k?.2:Pt(.2,2.35,ct),dt.rotation.z=(k?-1:1)*Pt(.16,k?.16:.3,ct),dt.fore.rotation.x=.5,dt.fore.rotation.z=k?0:ct*.4*Math.sin(it*8)})}me.render(se,Ft),P&&(qt.visible=O,qt.position.fromArray(G),qt.rotation.y=K),fs.emissive.set("#000"),I.position.copy(R),I.scale.setScalar(V),I.rotation.y=T,ut.head.rotation.y=H}else if(pe.on&&!ut.state){let _=Qt.on?Rt.thing:ut.g,I=_.rotation.y,R=ut.head.rotation.y;_.rotation.y=-2.75,ut.head.rotation.y=Math.sin(t*.35)*.18,me.render(se,Ft),_.rotation.y=I,ut.head.rotation.y=R}else me.render(se,Ft);Xg||(Xg=!0,document.body.classList.add("on"),zn.has("mute")||Im())}function $f(){if(me.xr.isPresenting)return;let i=innerWidth,t=innerHeight;me.setSize(i,t),Ft.aspect=i/t,Ft.fov=Wm=i<t?74:58,Ft.updateProjectionMatrix()}addEventListener("resize",$f);$f();(zn.has("lite")||Kt)&&dh();window.__world={toys:cs,land:()=>{Qt.land=Ze,Qt.shook=!1,Cr.vy=-4,Yf(Pe.x,Pe.y,Pe.z)},blue:Ks,BALL:Pn,teal:()=>{let i=Xe.instanceColor.array,t=Yt.teal,e=0;for(let n=0;n<ke;n++)Math.abs(i[n*3]/t.r-i[n*3+2]/t.b)<.02&&Math.abs(i[n*3+1]/t.g-i[n*3+2]/t.b)<.02&&e++;return e},reset:hc,firs:()=>zf.map(i=>[i[0],i[1],i.h,Gf.indexOf(i.K)]),keepShow:Lf,keep:Rt,lost:Qt,lose:i=>{Lf(i),Mm(),Xf()},fresh:()=>{fc(),Rt.k=0,Rt.busy=!1;let i=Rt.thing;i&&(i.removeFromParent(),cs.splice(cs.indexOf(i),1),Fn.splice(Fn.indexOf(i.userData.im),1),Rt.thing=null),hh&&(hh.g.visible=!1),Object.assign(Qt,{on:!1,gust:0}),Qt.home&&Qt.home.removeFromParent(),Qt.home=null;for(let t of ut.g.children)t.visible=!0;hc()},eyes:(i,t=0,e=0)=>{let n=Ft.rotation.clone();Ft.rotation.x+=e,Ft.rotation.y+=t,Ft.updateMatrixWorld();let s=Ft.position.clone(),r=Ft.aspect,o=Ft.fov,a=Y(1,0,0).applyQuaternion(Ft.quaternion);Ft.aspect=innerWidth/2/innerHeight,Ft.fov=84,Ft.updateProjectionMatrix();for(let c of[-1,1])Ft.position.copy(s).addScaledVector(a,c*.032),me.render(se,Ft),i(c);Ft.position.copy(s),Ft.rotation.copy(n),Ft.aspect=r,Ft.fov=o,Ft.updateProjectionMatrix(),me.render(se,Ft)},things:()=>cs.map(i=>i.userData.im.count/i.userData.n),setLite:dh,path:i=>Jt[i]&&[Jt[i].x,Jt[i].z,Jt[i].h].map(t=>+t.toFixed(2)),triangles:()=>{let i={};return se.traverse(t=>{var s;if(!t.isMesh||!t.visible)return;let e=(((s=t.geometry.index)==null?void 0:s.count)??t.geometry.attributes.position.count)/3*(t.isInstancedMesh?t.count:1),n=[Xe,_r,Ho].includes(t)?"wool":kf.includes(t)?"trees":Fn.includes(t)?"rug, blanket, cat":t===er?"strand":"rest";i[n]=Math.round((i[n]||0)+e*(t.castShadow?2:1))}),i},N:ke,GAP:Zt,HZ:Mt,AIR:Se,ROWS:Ro,CAT:[Pe.x,Pe.z],state:()=>({eyeY:at.y,...ot,lite:Si,lean:ic,tiny:Kt,lock:!!W.lock,ac:Ct==null?void 0:Ct.state,mix:un==null?void 0:un.now,end:!!W.end,dusk:W.dusk,board:qn.visible&&Uf,tunnel:pc.visible&&pc.material.uniforms.k.value,eye:Ft.getWorldPosition(new L).y,yaw:wc(),geos:me.info.memory.geometries,pitch:W.pitch,t:Ze,at:oi,landed:qe,rows:Jt.length,cat:ut.state,catAt:ut.g.position.toArray().map(i=>+i.toFixed(2)),catMode:ut.hop?"leap":ut.mode,door:Ds,pane:qA,lids:ut.lids.visible,snowIn:(()=>{let i=us.geometry.attributes.position,t=0;for(let e=0;e<i.count;e++)Math.abs(i.getX(e))<sn&&Math.abs(i.getZ(e)-Mt)<he&&t++;return t})(),x:at.x,y:Ae.position.y,z:at.z,hint:fh,calls:me.info.render.calls,tris:me.info.render.triangles,ratio:$a}),touring:()=>pe.on&&pe.t,stand:(i,t)=>{pe.on=!1,W.pose=!1,Ae.position.set(i,0,t),W.yaw=0,W.pitch=0},nearCat:()=>{W.pose=!0;let i=ut.g;Ae.position.set(i.position.x+Math.sin(i.rotation.y+.6)*1.3,i.position.y-.85,i.position.z+Math.cos(i.rotation.y+.6)*1.3),W.yaw=i.rotation.y+.6,W.pitch=-.3},look:(i,t)=>{pe.on=!1,W.aim=!1,W.yaw=i,W.pitch=t}};zn.has("film")?window.__frame=Zg:me.setAnimationLoop(Zg);
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
