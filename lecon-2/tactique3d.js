(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var sf=0,Iu=1,rf=2;var ws=1,af=2,Tr=3,bi=0,Kt=1,Tt=2,Es=0,Ar=1,Pu=2,Lu=3,Du=4,vl=5;var Rs=100,of=101,lf=102,cf=103,uf=104,hf=200,_l=201,df=202,ff=203,Fu=204,Ua=205,pf=206,mf=207,gf=208,bf=209,xf=210,vf=211,_f=212,yf=213,Sf=214,qo=0,Xo=1,jo=2,ir=3,Ko=4,Jo=5,Yo=6,$o=7,yl=0,Mf=1,Tf=2,xi=0,Nu=1,Uu=2,Ou=3,Bu=4,ku=5,zu=6,Oa=7,mu="attached",Af="detached",Gu=300,Cs=301,wr=302,Sl=303,Ml=304,ci=1e3,Un=1001,sr=1002,Ut=1003,Tl=1004;var Is=1005;var Gt=1006,Er=1007;var Gn=1008;var Tn=1009,Hu=1010,Vu=1011,Rr=1012,Al=1013,ei=1014,xn=1015,ti=1016,wl=1017,El=1018,Ps=1020,Wu=35902,qu=35899,Xu=1021,ju=1022,Hn=1023,Di=1026,zi=1027,Cr=1028,Rl=1029,is=1030,Cl=1031;var Il=1033,Ba=33776,ka=33777,za=33778,Ga=33779,Pl=35840,Ll=35841,Dl=35842,Fl=35843,Nl=36196,Ul=37492,Ol=37496,Bl=37488,kl=37489,Ha=37490,zl=37491,Gl=37808,Hl=37809,Vl=37810,Wl=37811,ql=37812,Xl=37813,jl=37814,Kl=37815,Jl=37816,Yl=37817,$l=37818,Zl=37819,Ql=37820,ec=37821,tc=36492,nc=36494,ic=36495,sc=36283,rc=36284,Va=36285,ac=36286;var ps=2300,ms=2301,Vo=2302,gu=2303,bu=2400,xu=2401,vu=2402,wf=2500;var Ku=0,Wa=1,Ir=2,Ef=3200;var qa=0,Rf=1,Gi="",It="srgb",mn="srgb-linear",ta="linear",St="srgb";var Wo=7680;var Cf=519,If=512,Pf=513,Lf=514,Ju=515,Df=516,Ff=517,Yu=518,$u=519,Zu=35044,Pr=35048;var Qu="300 es",On=2e3,rr=2001;function Sm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Mm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nf(){let i=ar("canvas");return i.style.display="block",i}var hd={},or=null;function na(...i){let e="THREE."+i.shift();or?or("log",e,...i):console.log(e,...i)}function Uf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ve(...i){i=Uf(i);let e="THREE."+i.shift();if(or)or("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Je(...i){i=Uf(i);let e="THREE."+i.shift();if(or)or("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function fs(...i){let e=i.join(" ");e in hd||(hd[e]=!0,Ve(...i))}function Of(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Bf={[qo]:qo,[jo]:Yo,[Ko]:Ko,[ir]:Jo,[Xo]:Xo,[Yo]:jo,[$o]:$o,[Jo]:ir},ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dd=1234567,$r=Math.PI/180,gs=180/Math.PI;function ni(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function eh(i,e){return(i%e+e)%e}function Tm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Am(i,e,t){return i!==e?(t-i)/(e-i):0}function Zr(i,e,t){return(1-t)*i+t*e}function wm(i,e,t,n){return Zr(i,e,1-Math.exp(-t*n))}function Em(i,e=1){return e-Math.abs(eh(i,e*2)-e)}function Rm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Cm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Im(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Pm(i,e){return i+Math.random()*(e-i)}function Lm(i){return i*(.5-Math.random())}function Dm(i){i!==void 0&&(dd=i);let e=dd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Fm(i){return i*$r}function Nm(i){return i*gs}function Um(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Om(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function th(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Bm(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*h,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*u,o*c);break;default:Ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function oc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function nh(i,e){if(e.constructor===Float32Array)return i;let t=oc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ih(i,e){if(e.constructor===Float32Array)return i;let t=oc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var lc={DEG2RAD:$r,RAD2DEG:gs,generateUUID:ni,clamp:ut,euclideanModulo:eh,mapLinear:Tm,inverseLerp:Am,lerp:Zr,damp:wm,pingpong:Em,smoothstep:Rm,smootherstep:Cm,randInt:Im,randFloat:Pm,randFloatSpread:Lm,seededRandom:Dm,degToRad:Fm,radToDeg:Nm,isPowerOfTwo:Um,ceilPowerOfTwo:Om,floorPowerOfTwo:th,setQuaternionFromProperEuler:Bm,normalize:ih,denormalize:nh},de=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],b=r[a+3];if(h!==b||l!==d||c!==f||u!==p){let g=l*d+c*f+u*p+h*b;g<0&&(d=-d,f=-f,p=-p,b=-b,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),S=Math.sin(v);m=Math.sin(m*v)/S,o=Math.sin(o*v)/S,l=l*m+d*o,c=c*m+f*o,u=u*m+p*o,h=h*m+b*o}else{l=l*m+d*o,c=c*m+f*o,u=u*m+p*o,h=h*m+b*o;let v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+u*h+l*f-c*d,e[t+1]=l*p+u*d+c*h-o*f,e[t+2]=c*p+u*f+o*d-l*h,e[t+3]=u*p-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Hc.copy(this).projectOnVector(e),this.sub(Hc)}reflect(e){return this.sub(Hc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hc=new L,fd=new Xt,Qe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],b=s[0],g=s[3],m=s[6],v=s[1],S=s[4],_=s[7],T=s[2],w=s[5],x=s[8];return r[0]=a*b+o*v+l*T,r[3]=a*g+o*S+l*w,r[6]=a*m+o*_+l*x,r[1]=c*b+u*v+h*T,r[4]=c*g+u*S+h*w,r[7]=c*m+u*_+h*x,r[2]=d*b+f*v+p*T,r[5]=d*g+f*S+p*w,r[8]=d*m+f*_+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,p=t*h+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return e[0]=h*b,e[1]=(s*c-u*n)*b,e[2]=(o*n-s*a)*b,e[3]=d*b,e[4]=(u*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=f*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return fs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vc.makeScale(e,t)),this}rotate(e){return fs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vc.makeRotation(-e)),this}translate(e,t){return fs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Vc=new Qe,pd=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),md=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function km(){let i={enabled:!0,workingColorSpace:mn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===St&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===St&&(s.r=nr(s.r),s.g=nr(s.g),s.b=nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gi?ta:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[mn]:{primaries:e,whitePoint:n,transfer:ta,toXYZ:pd,fromXYZ:md,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:e,whitePoint:n,transfer:St,toXYZ:pd,fromXYZ:md,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:It}}}),i}var ct=km();function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Hs,Zo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Hs===void 0&&(Hs=ar("canvas")),Hs.width=e.width,Hs.height=e.height;let s=Hs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Hs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ar("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Li(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Li(t[n]/255)*255):t[n]=Li(t[n]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},zm=0,lr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=ni(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wc(s[a].image)):r.push(Wc(s[a]))}else r=Wc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Wc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}var Gm=0,qc=new L,Bt=class i extends ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Un,s=Un,r=Gt,a=Gn,o=Hn,l=Tn,c=i.DEFAULT_ANISOTROPY,u=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=ni(),this.name="",this.source=new lr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qc).x}get height(){return this.source.getSize(qc).y}get depth(){return this.source.getSize(qc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ci:e.x=e.x-Math.floor(e.x);break;case Un:e.x=e.x<0?0:1;break;case sr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ci:e.y=e.y-Math.floor(e.y);break;case Un:e.y=e.y<0?0:1;break;case sr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=Gu;Bt.DEFAULT_ANISOTROPY=1;var yt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],b=l[2],g=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-b)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+b)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,_=(f+1)/2,T=(m+1)/2,w=(u+d)/4,x=(h+b)/4,M=(p+g)/4;return S>_&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=w/n,r=x/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=M/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=M/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-p)*(g-p)+(h-b)*(h-b)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(h-b)/v,this.z=(d-u)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qo=class extends ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Bt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Gt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new lr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends Qo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ia=class extends Bt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var el=class extends Bt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var We=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,u,h,d,f,p,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,h,d,f,p,b,g)}set(e,t,n,s,r,a,o,l,c,u,h,d,f,p,b,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=p,m[11]=b,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Vs.setFromMatrixColumn(e,0).length(),r=1/Vs.setFromMatrixColumn(e,1).length(),a=1/Vs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,f=a*h,p=o*u,b=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+p*c,t[5]=d-b*c,t[9]=-o*l,t[2]=b-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,p=c*u,b=c*h;t[0]=d+b*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-p,t[6]=b+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,p=c*u,b=c*h;t[0]=d-b*o,t[4]=-a*h,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*u,t[9]=b-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,f=a*h,p=o*u,b=o*h;t[0]=l*u,t[4]=p*c-f,t[8]=d*c+b,t[1]=l*h,t[5]=b*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,b=o*c;t[0]=l*u,t[4]=b-d*h,t[8]=p*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+p,t[10]=d-b*h}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,b=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+b,t[5]=a*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=o*u,t[10]=b*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hm,e,Vm)}lookAt(e,t,n){let s=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),ji.crossVectors(n,wn),ji.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),ji.crossVectors(n,wn)),ji.normalize(),go.crossVectors(wn,ji),s[0]=ji.x,s[4]=go.x,s[8]=wn.x,s[1]=ji.y,s[5]=go.y,s[9]=wn.y,s[2]=ji.z,s[6]=go.z,s[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],b=n[6],g=n[10],m=n[14],v=n[3],S=n[7],_=n[11],T=n[15],w=s[0],x=s[4],M=s[8],C=s[12],R=s[1],P=s[5],z=s[9],$=s[13],D=s[2],G=s[6],H=s[10],V=s[14],ne=s[3],X=s[7],te=s[11],K=s[15];return r[0]=a*w+o*R+l*D+c*ne,r[4]=a*x+o*P+l*G+c*X,r[8]=a*M+o*z+l*H+c*te,r[12]=a*C+o*$+l*V+c*K,r[1]=u*w+h*R+d*D+f*ne,r[5]=u*x+h*P+d*G+f*X,r[9]=u*M+h*z+d*H+f*te,r[13]=u*C+h*$+d*V+f*K,r[2]=p*w+b*R+g*D+m*ne,r[6]=p*x+b*P+g*G+m*X,r[10]=p*M+b*z+g*H+m*te,r[14]=p*C+b*$+g*V+m*K,r[3]=v*w+S*R+_*D+T*ne,r[7]=v*x+S*P+_*G+T*X,r[11]=v*M+S*z+_*H+T*te,r[15]=v*C+S*$+_*V+T*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],b=e[7],g=e[11],m=e[15],v=l*f-c*d,S=o*f-c*h,_=o*d-l*h,T=a*f-c*u,w=a*d-l*u,x=a*h-o*u;return t*(b*v-g*S+m*_)-n*(p*v-g*T+m*w)+s*(p*S-b*T+m*x)-r*(p*_-b*w+g*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],b=e[13],g=e[14],m=e[15],v=t*o-n*a,S=t*l-s*a,_=t*c-r*a,T=n*l-s*o,w=n*c-r*o,x=s*c-r*l,M=u*b-h*p,C=u*g-d*p,R=u*m-f*p,P=h*g-d*b,z=h*m-f*b,$=d*m-f*g,D=v*$-S*z+_*P+T*R-w*C+x*M;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/D;return e[0]=(o*$-l*z+c*P)*G,e[1]=(s*z-n*$-r*P)*G,e[2]=(b*x-g*w+m*T)*G,e[3]=(d*w-h*x-f*T)*G,e[4]=(l*R-a*$-c*C)*G,e[5]=(t*$-s*R+r*C)*G,e[6]=(g*_-p*x-m*S)*G,e[7]=(u*x-d*_+f*S)*G,e[8]=(a*z-o*R+c*M)*G,e[9]=(n*R-t*z-r*M)*G,e[10]=(p*w-b*_+m*v)*G,e[11]=(h*_-u*w-f*v)*G,e[12]=(o*C-a*P-l*M)*G,e[13]=(t*P-n*C+s*M)*G,e[14]=(b*S-p*T-g*v)*G,e[15]=(u*T-h*S+d*v)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,p=r*h,b=a*u,g=a*h,m=o*h,v=l*c,S=l*u,_=l*h,T=n.x,w=n.y,x=n.z;return s[0]=(1-(b+m))*T,s[1]=(f+_)*T,s[2]=(p-S)*T,s[3]=0,s[4]=(f-_)*w,s[5]=(1-(d+m))*w,s[6]=(g+v)*w,s[7]=0,s[8]=(p+S)*x,s[9]=(g-v)*x,s[10]=(1-(d+b))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Vs.set(s[0],s[1],s[2]).length(),o=Vs.set(s[4],s[5],s[6]).length(),l=Vs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Kn.copy(this);let c=1/a,u=1/o,h=1/l;return Kn.elements[0]*=c,Kn.elements[1]*=c,Kn.elements[2]*=c,Kn.elements[4]*=u,Kn.elements[5]*=u,Kn.elements[6]*=u,Kn.elements[8]*=h,Kn.elements[9]*=h,Kn.elements[10]*=h,t.setFromRotationMatrix(Kn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=On,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,b;if(l)p=r/(a-r),b=a*r/(a-r);else if(o===On)p=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===rr)p=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=On,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,b;if(l)p=1/(a-r),b=a/(a-r);else if(o===On)p=-2/(a-r),b=-(a+r)/(a-r);else if(o===rr)p=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Vs=new L,Kn=new We,Hm=new L(0,0,0),Vm=new L(1,1,1),ji=new L,go=new L,wn=new L,gd=new We,bd=new Xt,Sn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bd.setFromEuler(this),this.setFromQuaternion(bd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var sa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Wm=0,xd=new L,Ws=new Xt,wi=new We,bo=new L,Gr=new L,qm=new L,Xm=new Xt,vd=new L(1,0,0),_d=new L(0,1,0),yd=new L(0,0,1),Sd={type:"added"},jm={type:"removed"},qs={type:"childadded",child:null},Xc={type:"childremoved",child:null},Pt=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new Sn,n=new Xt,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new Qe}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.premultiply(Ws),this}rotateX(e){return this.rotateOnAxis(vd,e)}rotateY(e){return this.rotateOnAxis(_d,e)}rotateZ(e){return this.rotateOnAxis(yd,e)}translateOnAxis(e,t){return xd.copy(e).applyQuaternion(this.quaternion),this.position.add(xd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vd,e)}translateY(e){return this.translateOnAxis(_d,e)}translateZ(e){return this.translateOnAxis(yd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?bo.copy(e):bo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Gr,bo,this.up):wi.lookAt(bo,Gr,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),Ws.setFromRotationMatrix(wi),this.quaternion.premultiply(Ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sd),qs.child=e,this.dispatchEvent(qs),qs.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jm),Xc.child=e,this.dispatchEvent(Xc),Xc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sd),qs.child=e,this.dispatchEvent(qs),qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,e,qm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,Xm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Pt.DEFAULT_UP=new L(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=class extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Km={type:"move"},cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,n),m=this._getHandJoint(c,b);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Km)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Rn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},xo={h:0,s:0,l:0};function jc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var De=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=eh(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=jc(a,r,e+1/3),this.g=jc(a,r,e),this.b=jc(a,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=It){function n(r){r!==void 0&&parseFloat(r)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){let n=kf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Li(e.r),this.g=Li(e.g),this.b=Li(e.b),this}copyLinearToSRGB(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return ct.workingToColorSpace(ln.copy(this),e),Math.round(ut(ln.r*255,0,255))*65536+Math.round(ut(ln.g*255,0,255))*256+Math.round(ut(ln.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(ln.copy(this),t);let n=ln.r,s=ln.g,r=ln.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=It){ct.workingToColorSpace(ln.copy(this),e);let t=ln.r,n=ln.g,s=ln.b;return e!==It?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ki),this.setHSL(Ki.h+e,Ki.s+t,Ki.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ki),e.getHSL(xo);let n=Zr(Ki.h,xo.h,t),s=Zr(Ki.s,xo.s,t),r=Zr(Ki.l,xo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new De;De.NAMES=kf;var bs=class extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Jn=new L,Ei=new L,Kc=new L,Ri=new L,Xs=new L,js=new L,Md=new L,Jc=new L,Yc=new L,$c=new L,Zc=new yt,Qc=new yt,eu=new yt,Qi=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Jn.subVectors(e,t),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Jn.subVectors(s,t),Ei.subVectors(n,t),Kc.subVectors(e,t);let a=Jn.dot(Jn),o=Jn.dot(Ei),l=Jn.dot(Kc),c=Ei.dot(Ei),u=Ei.dot(Kc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-o*u)*d,p=(a*u-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ri.x),l.addScaledVector(a,Ri.y),l.addScaledVector(o,Ri.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Zc.setScalar(0),Qc.setScalar(0),eu.setScalar(0),Zc.fromBufferAttribute(e,t),Qc.fromBufferAttribute(e,n),eu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Zc,r.x),a.addScaledVector(Qc,r.y),a.addScaledVector(eu,r.z),a}static isFrontFacing(e,t,n,s){return Jn.subVectors(n,t),Ei.subVectors(e,t),Jn.cross(Ei).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Jn.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Xs.subVectors(s,n),js.subVectors(r,n),Jc.subVectors(e,n);let l=Xs.dot(Jc),c=js.dot(Jc);if(l<=0&&c<=0)return t.copy(n);Yc.subVectors(e,s);let u=Xs.dot(Yc),h=js.dot(Yc);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Xs,a);$c.subVectors(e,r);let f=Xs.dot($c),p=js.dot($c);if(p>=0&&f<=p)return t.copy(r);let b=f*c-l*p;if(b<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(js,o);let g=u*p-f*h;if(g<=0&&h-u>=0&&f-p>=0)return Md.subVectors(r,s),o=(h-u)/(h-u+(f-p)),t.copy(s).addScaledVector(Md,o);let m=1/(g+b+d);return a=b*m,o=d*m,t.copy(n).addScaledVector(Xs,a).addScaledVector(js,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},In=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Yn):Yn.fromBufferAttribute(r,a),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vo.copy(n.boundingBox)),vo.applyMatrix4(e.matrixWorld),this.union(vo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hr),_o.subVectors(this.max,Hr),Ks.subVectors(e.a,Hr),Js.subVectors(e.b,Hr),Ys.subVectors(e.c,Hr),Ji.subVectors(Js,Ks),Yi.subVectors(Ys,Js),cs.subVectors(Ks,Ys);let t=[0,-Ji.z,Ji.y,0,-Yi.z,Yi.y,0,-cs.z,cs.y,Ji.z,0,-Ji.x,Yi.z,0,-Yi.x,cs.z,0,-cs.x,-Ji.y,Ji.x,0,-Yi.y,Yi.x,0,-cs.y,cs.x,0];return!tu(t,Ks,Js,Ys,_o)||(t=[1,0,0,0,1,0,0,0,1],!tu(t,Ks,Js,Ys,_o))?!1:(yo.crossVectors(Ji,Yi),t=[yo.x,yo.y,yo.z],tu(t,Ks,Js,Ys,_o))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ci=[new L,new L,new L,new L,new L,new L,new L,new L],Yn=new L,vo=new In,Ks=new L,Js=new L,Ys=new L,Ji=new L,Yi=new L,cs=new L,Hr=new L,_o=new L,yo=new L,us=new L;function tu(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){us.fromArray(i,r);let o=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),l=e.dot(us),c=t.dot(us),u=n.dot(us);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var qt=new L,So=new de,Jm=0,bt=class extends ui{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zu,this.updateRanges=[],this.gpuType=xn,this.version=0,this._normalizationScale=e!==void 0?oc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)So.fromBufferAttribute(this,t),So.applyMatrix3(e),this.setXY(t,So.x,So.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):nh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ih(e,this.array)}};var ra=class extends bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var aa=class extends bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var qe=class extends bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ym=new In,Vr=new L,nu=new L,cn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ym.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vr.subVectors(e,this.center);let t=Vr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Vr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vr.copy(e.center).add(nu)),this.expandByPoint(Vr.copy(e.center).sub(nu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},$m=0,Nn=new We,iu=new Pt,$s=new L,En=new In,Wr=new In,en=new L,ht=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sm(e)?aa:ra)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Nn.makeRotationFromQuaternion(e),this.applyMatrix4(Nn),this}rotateX(e){return Nn.makeRotationX(e),this.applyMatrix4(Nn),this}rotateY(e){return Nn.makeRotationY(e),this.applyMatrix4(Nn),this}rotateZ(e){return Nn.makeRotationZ(e),this.applyMatrix4(Nn),this}translate(e,t,n){return Nn.makeTranslation(e,t,n),this.applyMatrix4(Nn),this}scale(e,t,n){return Nn.makeScale(e,t,n),this.applyMatrix4(Nn),this}lookAt(e){return iu.lookAt(e),iu.updateMatrix(),this.applyMatrix4(iu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Wr.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(En.min,Wr.min),En.expandByPoint(en),en.addVectors(En.max,Wr.max),En.expandByPoint(en)):(En.expandByPoint(Wr.min),En.expandByPoint(Wr.max))}En.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)en.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(en));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)en.fromBufferAttribute(o,c),l&&($s.fromBufferAttribute(e,c),en.add($s)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new bt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new L,l[C]=new L;let u=new L,h=new L,d=new L,f=new de,p=new de,b=new de,g=new L,m=new L;function v(C,R,P){c[C]=c[R]=c[P]=1,u.fromBufferAttribute(n,C),h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,P),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,R),b.fromBufferAttribute(r,P),h.sub(u),d.sub(u),p.sub(f),b.sub(f);let z=1/(p.x*b.y-b.x*p.y);isFinite(z)&&(g.copy(h).multiplyScalar(b.y).addScaledVector(d,-p.y).multiplyScalar(z),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-b.x).multiplyScalar(z),o[C].add(g),o[R].add(g),o[P].add(g),l[C].add(m),l[R].add(m),l[P].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let C=0,R=S.length;C<R;++C){let P=S[C],z=P.start,$=P.count;for(let D=z,G=z+$;D<G;D+=3)v(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let _=new L,T=new L,w=new L,x=new L;function M(C){w.fromBufferAttribute(s,C),x.copy(w);let R=o[C];_.copy(R),_.sub(w.multiplyScalar(w.dot(R))).normalize(),T.crossVectors(x,R);let z=T.dot(l[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,z)}for(let C=0,R=n.count;C<R;++C)c[C]&&M(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,u=new L,h=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),b=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let b=0,g=l.length;b<g;b++){o.isInterleavedBufferAttribute?f=l[b]*o.data.stride+o.offset:f=l[b]*u;for(let m=0;m<u;m++)d[p++]=c[f++]}return new bt(d,u,h)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ur=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Zu,this.updateRanges=[],this.version=0,this.uuid=ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Td(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Td(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Td(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ni()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var pn=new L,hr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?oc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){na("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){na("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):nh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ih(e,this.data.array)}},su=new L,Zm=new L,Qm=new Qe,$n=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=su.subVectors(n,t).cross(Zm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(su),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Qm.getNormalMatrix(e),s=this.coplanarPoint(su).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},eg=0,gn=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=ni(),this.name="",this.type="Material",this.blending=Ar,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fu,this.blendDst=Ua,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wo,this.stencilZFail=Wo,this.stencilZPass=Wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new De().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new $n().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new de().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ii=new L,ru=new L,Mo=new L,To=new L,xs=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,t),Ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ru.copy(e).add(t).multiplyScalar(.5),Mo.copy(t).sub(e).normalize(),To.copy(this.origin).sub(ru);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Mo),o=To.dot(this.direction),l=-To.dot(Mo),c=To.lengthSq(),u=Math.abs(1-a*a),h,d,f,p;if(u>0)if(h=a*l-o,d=a*o-l,p=r*u,h>=0)if(d>=-p)if(d<=p){let b=1/u;h*=b,d*=b,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ru).addScaledVector(Mo,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ii.subVectors(e.center,this.origin);let n=Ii.dot(this.direction),s=Ii.dot(Ii)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,b=t.y-a.y,g=t.z-a.z,m=n.x-a.x,v=n.y-a.y,S=n.z-a.z,_=Math.abs(l),T=Math.abs(c),w=Math.abs(u),x,M,C,R,P,z,$,D,G,H,V,ne;if(_>=T&&_>=w?(C=l,z=h,G=p,ne=m,l>=0?(x=c,M=u,R=d,P=f,$=b,D=g,H=v,V=S):(x=u,M=c,R=f,P=d,$=g,D=b,H=S,V=v)):T>=w?(C=c,z=d,G=b,ne=v,c>=0?(x=u,M=l,R=f,P=h,$=g,D=p,H=S,V=m):(x=l,M=u,R=h,P=f,$=p,D=g,H=m,V=S)):(C=u,z=f,G=g,ne=S,u>=0?(x=l,M=c,R=h,P=d,$=p,D=b,H=m,V=v):(x=c,M=l,R=d,P=h,$=b,D=p,H=v,V=m)),C===0)return null;let X=x/C,te=M/C,K=1/C,Me=R-X*z,be=P-te*z,W=$-X*G,xe=D-te*G,Re=H-X*ne,Be=V-te*ne,ye=Re*xe-Be*W,ke=Me*Be-be*Re,ft=W*be-xe*Me;if(s){if(ye<0||ke<0||ft<0)return null}else if((ye<0||ke<0||ft<0)&&(ye>0||ke>0||ft>0))return null;let ze=ye+ke+ft;if(ze===0)return null;let Ye=K*(ye*z+ke*G+ft*ne);return(ze>0?Ye<0:Ye>0)?null:this.at(Ye/ze,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},un=class extends gn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ad=new We,hs=new xs,Ao=new cn,wd=new L,wo=new L,Eo=new L,Ro=new L,au=new L,Co=new L,Ed=new L,Io=new L,Mt=class extends Pt{constructor(e=new ht,t=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Co.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(au.fromBufferAttribute(h,e),a?Co.addScaledVector(au,u):Co.addScaledVector(au.sub(t),u))}t.add(Co)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(r),hs.copy(e.ray).recast(e.near),!(Ao.containsPoint(hs.origin)===!1&&(hs.intersectSphere(Ao,wd)===null||hs.origin.distanceToSquared(wd)>(e.far-e.near)**2))&&(Ad.copy(r).invert(),hs.copy(e.ray).applyMatrix4(Ad),!(n.boundingBox!==null&&hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,b=d.length;p<b;p++){let g=d[p],m=a[g.materialIndex],v=Math.max(g.start,f.start),S=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=v,T=S;_<T;_+=3){let w=o.getX(_),x=o.getX(_+1),M=o.getX(_+2);s=Po(this,m,e,n,c,u,h,w,x,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let g=p,m=b;g<m;g+=3){let v=o.getX(g),S=o.getX(g+1),_=o.getX(g+2);s=Po(this,a,e,n,c,u,h,v,S,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,b=d.length;p<b;p++){let g=d[p],m=a[g.materialIndex],v=Math.max(g.start,f.start),S=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=v,T=S;_<T;_+=3){let w=_,x=_+1,M=_+2;s=Po(this,m,e,n,c,u,h,w,x,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),b=Math.min(l.count,f.start+f.count);for(let g=p,m=b;g<m;g+=3){let v=g,S=g+1,_=g+2;s=Po(this,a,e,n,c,u,h,v,S,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function tg(i,e,t,n,s,r,a,o){let l;if(e.side===Kt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===bi,o),l===null)return null;Io.copy(o),Io.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Io);return c<t.near||c>t.far?null:{distance:c,point:Io.clone(),object:i}}function Po(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,wo),i.getVertexPosition(l,Eo),i.getVertexPosition(c,Ro);let u=tg(i,e,t,n,wo,Eo,Ro,Ed);if(u){let h=new L;Qi.getBarycoord(Ed,wo,Eo,Ro,h),s&&(u.uv=Qi.getInterpolatedAttribute(s,o,l,c,h,new de)),r&&(u.uv1=Qi.getInterpolatedAttribute(r,o,l,c,h,new de)),a&&(u.normal=Qi.getInterpolatedAttribute(a,o,l,c,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};Qi.getNormal(wo,Eo,Ro,d.normal),u.face=d,u.barycoord=h}return u}var qr=new yt,Rd=new yt,Cd=new yt,ng=new yt,Id=new We,Lo=new L,ou=new cn,Pd=new We,lu=new xs,oa=class extends Mt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=mu,this.bindMatrix=new We,this.bindMatrixInverse=new We,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new In),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Lo),this.boundingBox.expandByPoint(Lo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new cn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Lo),this.boundingSphere.expandByPoint(Lo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ou.copy(this.boundingSphere),ou.applyMatrix4(s),e.ray.intersectsSphere(ou)!==!1&&(Pd.copy(s).invert(),lu.copy(e.ray).applyMatrix4(Pd),!(this.boundingBox!==null&&lu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,lu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new yt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===mu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Af?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ve("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Rd.fromBufferAttribute(s.attributes.skinIndex,e),Cd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(qr.copy(t),t.set(0,0,0,0)):(qr.set(t.x,t.y,t.z,1),t.set(0,0,0)),qr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Cd.getComponent(r);if(a!==0){let o=Rd.getComponent(r);Id.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(ng.copy(qr).applyMatrix4(Id),a)}}return t.isVector4&&(t.w=qr.w),t.applyMatrix4(this.bindMatrixInverse)}},dr=class extends Pt{constructor(){super(),this.isBone=!0,this.type="Bone"}},hi=class extends Bt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Ut,u=Ut,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ld=new We,ig=new We,la=class i{constructor(e=[],t=[]){this.uuid=ni(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ve("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new We)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new We;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:ig;Ld.multiplyMatrices(o,t[r]),Ld.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new hi(t,e,e,Hn,xn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ve("Skeleton: No bone found with UUID:",r),a=new dr),this.bones.push(a),this.boneInverses.push(new We().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Pn=class extends bt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Zs=new We,Dd=new We,Do=[],Fd=new In,sg=new We,Xr=new Mt,jr=new cn,Zn=class extends Mt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,sg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new In),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zs),Fd.copy(e.boundingBox).applyMatrix4(Zs),this.boundingBox.union(Fd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new cn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zs),jr.copy(e.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Xr.geometry=this.geometry,Xr.material=this.material,Xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(n),e.ray.intersectsSphere(jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zs),Dd.multiplyMatrices(n,Zs),Xr.matrixWorld=Dd,Xr.raycast(e,Do);for(let a=0,o=Do.length;a<o;a++){let l=Do[a];l.instanceId=r,l.object=this,t.push(l)}Do.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Pn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hi(new Float32Array(s*this.count),s,this.count,Cr,xn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ds=new cn,rg=new de(.5,.5),Fo=new L,es=class{constructor(e=new $n,t=new $n,n=new $n,s=new $n,r=new $n,a=new $n){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=On,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],p=r[8],b=r[9],g=r[10],m=r[11],v=r[12],S=r[13],_=r[14],T=r[15];if(s[0].setComponents(c-a,f-u,m-p,T-v).normalize(),s[1].setComponents(c+a,f+u,m+p,T+v).normalize(),s[2].setComponents(c+o,f+h,m+b,T+S).normalize(),s[3].setComponents(c-o,f-h,m-b,T-S).normalize(),n)s[4].setComponents(l,d,g,_).normalize(),s[5].setComponents(c-l,f-d,m-g,T-_).normalize();else if(s[4].setComponents(c-l,f-d,m-g,T-_).normalize(),t===On)s[5].setComponents(c+l,f+d,m+g,T+_).normalize();else if(t===rr)s[5].setComponents(l,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){ds.center.set(0,0,0);let t=rg.distanceTo(e.center);return ds.radius=.7071067811865476+t,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Fo.x=s.normal.x>0?e.max.x:e.min.x,Fo.y=s.normal.y>0?e.max.y:e.min.y,Fo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Fo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nd=new We,tl=class i{constructor(){this.coordinateSystem=On,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Nd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new es),n[s].setFromProjectionMatrix(Nd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new es),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var fr=class extends gn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},nl=new L,il=new L,Ud=new We,Kr=new xs,No=new cn,cu=new L,Od=new L,vs=class extends Pt{constructor(e=new ht,t=new fr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)nl.fromBufferAttribute(t,s-1),il.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=nl.distanceTo(il);e.setAttribute("lineDistance",new qe(n,1))}else Ve("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(s),No.radius+=r,e.ray.intersectsSphere(No)===!1)return;Ud.copy(s).invert(),Kr.copy(e.ray).applyMatrix4(Ud);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let b=f,g=p-1;b<g;b+=c){let m=u.getX(b),v=u.getX(b+1),S=Uo(this,e,Kr,l,m,v,b);S&&t.push(S)}if(this.isLineLoop){let b=u.getX(p-1),g=u.getX(f),m=Uo(this,e,Kr,l,b,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let b=f,g=p-1;b<g;b+=c){let m=Uo(this,e,Kr,l,b,b+1,b);m&&t.push(m)}if(this.isLineLoop){let b=Uo(this,e,Kr,l,p-1,f,p-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Uo(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(nl.fromBufferAttribute(o,s),il.fromBufferAttribute(o,r),t.distanceSqToSegment(nl,il,cu,Od)>n)return;cu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(cu);if(!(c<e.near||c>e.far))return{distance:c,point:Od.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Bd=new L,kd=new L,ca=class extends vs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Bd.fromBufferAttribute(t,s),kd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Bd.distanceTo(kd);e.setAttribute("lineDistance",new qe(n,1))}else Ve("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ua=class extends vs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},pr=class extends gn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zd=new We,_u=new xs,Oo=new cn,Bo=new L,_s=class extends Pt{constructor(e=new ht,t=new pr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(s),Oo.radius+=r,e.ray.intersectsSphere(Oo)===!1)return;zd.copy(s).invert(),_u.copy(e.ray).applyMatrix4(zd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,b=f;p<b;p++){let g=c.getX(p);Bo.fromBufferAttribute(h,g),Gd(Bo,g,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let p=d,b=f;p<b;p++)Bo.fromBufferAttribute(h,p),Gd(Bo,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Gd(i,e,t,n,s,r,a){let o=_u.distanceSqToPoint(i);if(o<t){let l=new L;_u.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ha=class extends Bt{constructor(e=[],t=Cs,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},di=class extends Bt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fi=class extends Bt{constructor(e,t,n=ei,s,r,a,o=Ut,l=Ut,c,u=Di,h=1){if(u!==Di&&u!==zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new lr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},da=class extends Fi{constructor(e,t=ei,n=Cs,s,r,a=Ut,o=Ut,l,c=Di){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},fa=class extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fi=class i extends ht{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(u,3)),this.setAttribute("uv",new qe(h,2));function p(b,g,m,v,S,_,T,w,x,M,C){let R=_/x,P=T/M,z=_/2,$=T/2,D=w/2,G=x+1,H=M+1,V=0,ne=0,X=new L;for(let te=0;te<H;te++){let K=te*P-$;for(let Me=0;Me<G;Me++){let be=Me*R-z;X[b]=be*v,X[g]=K*S,X[m]=D,c.push(X.x,X.y,X.z),X[b]=0,X[g]=0,X[m]=w>0?1:-1,u.push(X.x,X.y,X.z),h.push(Me/x),h.push(1-te/M),V+=1}}for(let te=0;te<M;te++)for(let K=0;K<x;K++){let Me=d+K+G*te,be=d+K+G*(te+1),W=d+(K+1)+G*(te+1),xe=d+(K+1)+G*te;l.push(Me,be,xe),l.push(be,W,xe),ne+=6}o.addGroup(f,ne,C),f+=ne,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var pa=class i extends ht{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new L,u=new de;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new qe(a,3)),this.setAttribute("normal",new qe(o,3)),this.setAttribute("uv",new qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},mr=class i extends ht{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],p=0,b=[],g=n/2,m=0;v(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new qe(h,3)),this.setAttribute("normal",new qe(d,3)),this.setAttribute("uv",new qe(f,2));function v(){let _=new L,T=new L,w=0,x=(t-e)/n;for(let M=0;M<=r;M++){let C=[],R=M/r,P=R*(t-e)+e;for(let z=0;z<=s;z++){let $=z/s,D=$*l+o,G=Math.sin(D),H=Math.cos(D);T.x=P*G,T.y=-R*n+g,T.z=P*H,h.push(T.x,T.y,T.z),_.set(G,x,H).normalize(),d.push(_.x,_.y,_.z),f.push($,1-R),C.push(p++)}b.push(C)}for(let M=0;M<s;M++)for(let C=0;C<r;C++){let R=b[C][M],P=b[C+1][M],z=b[C+1][M+1],$=b[C][M+1];(e>0||C!==0)&&(u.push(R,P,$),w+=3),(t>0||C!==r-1)&&(u.push(P,z,$),w+=3)}c.addGroup(m,w,0),m+=w}function S(_){let T=p,w=new de,x=new L,M=0,C=_===!0?e:t,R=_===!0?1:-1;for(let z=1;z<=s;z++)h.push(0,g*R,0),d.push(0,R,0),f.push(.5,.5),p++;let P=p;for(let z=0;z<=s;z++){let D=z/s*l+o,G=Math.cos(D),H=Math.sin(D);x.x=C*H,x.y=g*R,x.z=C*G,h.push(x.x,x.y,x.z),d.push(0,R,0),w.x=G*.5+.5,w.y=H*.5*R+.5,f.push(w.x,w.y),p++}for(let z=0;z<s;z++){let $=T+z,D=P+z;_===!0?u.push(D,D+1,$):u.push(D+1,D,$),M+=3}c.addGroup(m,M,_===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ma=class i extends ht{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new qe(r,3)),this.setAttribute("normal",new qe(r.slice(),3)),this.setAttribute("uv",new qe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let S=new L,_=new L,T=new L;for(let w=0;w<t.length;w+=3)f(t[w+0],S),f(t[w+1],_),f(t[w+2],T),l(S,_,T,v)}function l(v,S,_,T){let w=T+1,x=[];for(let M=0;M<=w;M++){x[M]=[];let C=v.clone().lerp(_,M/w),R=S.clone().lerp(_,M/w),P=w-M;for(let z=0;z<=P;z++)z===0&&M===w?x[M][z]=C:x[M][z]=C.clone().lerp(R,z/P)}for(let M=0;M<w;M++)for(let C=0;C<2*(w-M)-1;C++){let R=Math.floor(C/2);C%2===0?(d(x[M][R+1]),d(x[M+1][R]),d(x[M][R])):(d(x[M][R+1]),d(x[M+1][R+1]),d(x[M+1][R]))}}function c(v){let S=new L;for(let _=0;_<r.length;_+=3)S.x=r[_+0],S.y=r[_+1],S.z=r[_+2],S.normalize().multiplyScalar(v),r[_+0]=S.x,r[_+1]=S.y,r[_+2]=S.z}function u(){let v=new L;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let _=g(v)/2/Math.PI+.5,T=m(v)/Math.PI+.5;a.push(_,1-T)}p(),h()}function h(){for(let v=0;v<a.length;v+=6){let S=a[v+0],_=a[v+2],T=a[v+4],w=Math.max(S,_,T),x=Math.min(S,_,T);w>.9&&x<.1&&(S<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,S){let _=v*3;S.x=e[_+0],S.y=e[_+1],S.z=e[_+2]}function p(){let v=new L,S=new L,_=new L,T=new L,w=new de,x=new de,M=new de;for(let C=0,R=0;C<r.length;C+=9,R+=6){v.set(r[C+0],r[C+1],r[C+2]),S.set(r[C+3],r[C+4],r[C+5]),_.set(r[C+6],r[C+7],r[C+8]),w.set(a[R+0],a[R+1]),x.set(a[R+2],a[R+3]),M.set(a[R+4],a[R+5]),T.copy(v).add(S).add(_).divideScalar(3);let P=g(T);b(w,R+0,v,P),b(x,R+2,S,P),b(M,R+4,_,P)}}function b(v,S,_,T){T<0&&v.x===1&&(a[S]=v.x-1),_.x===0&&_.z===0&&(a[S]=T/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ve("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(a-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new de:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],a=[],o=new L,l=new We;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ut(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ut(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},gr=class extends Ln{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new de){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},sl=class extends gr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function sh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,f*=u,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Hd=new L,Vd=new L,uu=new sh,hu=new sh,du=new sh,ts=class extends Ln{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Vd.subVectors(s[0],s[1]).add(s[0]),c=Vd);let h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Hd.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Hd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),f),b=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);b<1e-4&&(b=1),p<1e-4&&(p=b),g<1e-4&&(g=b),uu.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,p,b,g),hu.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,p,b,g),du.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,p,b,g)}else this.curveType==="catmullrom"&&(uu.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),hu.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),du.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(uu.calc(l),hu.calc(l),du.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Wd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function ag(i,e){let t=1-i;return t*t*e}function og(i,e){return 2*(1-i)*i*e}function lg(i,e){return i*i*e}function Qr(i,e,t,n){return ag(i,e)+og(i,t)+lg(i,n)}function cg(i,e){let t=1-i;return t*t*t*e}function ug(i,e){let t=1-i;return 3*t*t*i*e}function hg(i,e){return 3*(1-i)*i*i*e}function dg(i,e){return i*i*i*e}function ea(i,e,t,n,s){return cg(i,e)+ug(i,t)+hg(i,n)+dg(i,s)}var ga=class extends Ln{constructor(e=new de,t=new de,n=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ea(e,s.x,r.x,a.x,o.x),ea(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rl=class extends Ln{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ea(e,s.x,r.x,a.x,o.x),ea(e,s.y,r.y,a.y,o.y),ea(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ba=class extends Ln{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},al=class extends Ln{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends Ln{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Qr(e,s.x,r.x,a.x),Qr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},va=class extends Ln{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Qr(e,s.x,r.x,a.x),Qr(e,s.y,r.y,a.y),Qr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends Ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(Wd(o,l.x,c.x,u.x,h.x),Wd(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new de().fromArray(s))}return this}},ol=Object.freeze({__proto__:null,ArcCurve:sl,CatmullRomCurve3:ts,CubicBezierCurve:ga,CubicBezierCurve3:rl,EllipseCurve:gr,LineCurve:ba,LineCurve3:al,QuadraticBezierCurve:xa,QuadraticBezierCurve3:va,SplineCurve:_a}),ll=class extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ol[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ol[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ya=class extends ll{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ba(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new xa(this.currentPoint.clone(),new de(e,t),new de(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new ga(this.currentPoint.clone(),new de(e,t),new de(n,s),new de(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new _a(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new gr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},kn=class extends ya{constructor(e){super(e),this.uuid=ni(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ya().fromJSON(s))}return this}};function fg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=zf(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=xg(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,h=l;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<o&&(o=f),p<l&&(l=p),f>u&&(u=f),p>h&&(h=p)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return Sa(r,a,t,o,l,c,0),a}function zf(i,e,t,n,s){let r;if(s===Cg(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=qd(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=qd(a/n|0,i[a],i[a+1],r);return r&&br(r,r.next)&&(Ta(r),r=r.next),r}function ys(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(br(t,t.next)||Nt(t.prev,t,t.next)===0)){if(Ta(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Sa(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Mg(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?mg(i,n,s,r):pg(i)){e.push(l.i,i.i,c.i),Ta(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=gg(ys(i),e),Sa(i,e,t,n,s,r,2)):a===2&&bg(i,e,t,n,s,r):Sa(ys(i),e,t,n,s,r,1);break}}}function pg(i){let e=i.prev,t=i,n=i.next;if(Nt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),h=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&Jr(s,o,r,l,a,c,p.x,p.y)&&Nt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function mg(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Nt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(u,h,d),b=Math.max(o,l,c),g=Math.max(u,h,d),m=yu(f,p,e,t,n),v=yu(b,g,e,t,n),S=i.prevZ,_=i.nextZ;for(;S&&S.z>=m&&_&&_.z<=v;){if(S.x>=f&&S.x<=b&&S.y>=p&&S.y<=g&&S!==s&&S!==a&&Jr(o,u,l,h,c,d,S.x,S.y)&&Nt(S.prev,S,S.next)>=0||(S=S.prevZ,_.x>=f&&_.x<=b&&_.y>=p&&_.y<=g&&_!==s&&_!==a&&Jr(o,u,l,h,c,d,_.x,_.y)&&Nt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;S&&S.z>=m;){if(S.x>=f&&S.x<=b&&S.y>=p&&S.y<=g&&S!==s&&S!==a&&Jr(o,u,l,h,c,d,S.x,S.y)&&Nt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=b&&_.y>=p&&_.y<=g&&_!==s&&_!==a&&Jr(o,u,l,h,c,d,_.x,_.y)&&Nt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function gg(i,e){let t=i;do{let n=t.prev,s=t.next.next;!br(n,s)&&Hf(n,t,t.next,s)&&Ma(n,s)&&Ma(s,n)&&(e.push(n.i,t.i,s.i),Ta(t),Ta(t.next),t=i=s),t=t.next}while(t!==i);return ys(t)}function bg(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&wg(a,o)){let l=Vf(a,o);a=ys(a,a.next),l=ys(l,l.next),Sa(a,e,t,n,s,r,0),Sa(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function xg(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=zf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Ag(c))}s.sort(vg);for(let r=0;r<s.length;r++)t=_g(s[r],t);return t}function vg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function _g(i,e){let t=yg(i,e);if(!t)return e;let n=Vf(t,i);return ys(n,n.next),ys(t,t.next)}function yg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(br(i,t))return t;do{if(br(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Gf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);Ma(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&Sg(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function Sg(i,e){return Nt(i.prev,i,e.prev)<0&&Nt(e.next,i,i.next)<0}function Mg(i,e,t,n){let s=i;do s.z===0&&(s.z=yu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Tg(s)}function Tg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function yu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Ag(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Gf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Jr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Gf(i,e,t,n,s,r,a,o)}function wg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Eg(i,e)&&(Ma(i,e)&&Ma(e,i)&&Rg(i,e)&&(Nt(i.prev,i,e.prev)||Nt(i,e.prev,e))||br(i,e)&&Nt(i.prev,i,i.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function br(i,e){return i.x===e.x&&i.y===e.y}function Hf(i,e,t,n){let s=zo(Nt(i,e,t)),r=zo(Nt(i,e,n)),a=zo(Nt(t,n,i)),o=zo(Nt(t,n,e));return!!(s!==r&&a!==o||s===0&&ko(i,t,e)||r===0&&ko(i,n,e)||a===0&&ko(t,i,n)||o===0&&ko(t,e,n))}function ko(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function zo(i){return i>0?1:i<0?-1:0}function Eg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Hf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ma(i,e){return Nt(i.prev,i,i.next)<0?Nt(i,e,i.next)>=0&&Nt(i,i.prev,e)>=0:Nt(i,e,i.prev)<0||Nt(i,i.next,e)<0}function Rg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Vf(i,e){let t=Su(i.i,i.x,i.y),n=Su(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function qd(i,e,t,n){let s=Su(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ta(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Su(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Cg(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Mu=class{static triangulate(e,t,n=2){return fg(e,t,n)}},Bn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Xd(e),jd(n,e);let a=e.length;t.forEach(Xd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,jd(n,t[l]);let o=Mu.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Xd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function jd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ns=class i extends ht{constructor(e=new kn([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new qe(s,3)),this.setAttribute("uv",new qe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Ig,S,_=!1,T,w,x,M;if(m){S=m.getSpacedPoints(u),_=!0,d=!1;let re=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(u,re),w=new L,x=new L,M=new L}d||(g=0,f=0,p=0,b=0);let C=o.extractPoints(c),R=C.shape,P=C.holes;if(!Bn.isClockWise(R)){R=R.reverse();for(let re=0,pe=P.length;re<pe;re++){let ge=P[re];Bn.isClockWise(ge)&&(P[re]=ge.reverse())}}function $(re){let ge=10000000000000001e-36,Ie=re[0];for(let Te=1;Te<=re.length;Te++){let $e=Te%re.length,Ge=re[$e],rt=Ge.x-Ie.x,lt=Ge.y-Ie.y,pt=rt*rt+lt*lt,O=Math.max(Math.abs(Ge.x),Math.abs(Ge.y),Math.abs(Ie.x),Math.abs(Ie.y)),Lt=ge*O*O;if(pt<=Lt){re.splice($e,1),Te--;continue}Ie=Ge}}$(R),P.forEach($);let D=P.length,G=R;for(let re=0;re<D;re++){let pe=P[re];R=R.concat(pe)}function H(re,pe,ge){return pe||Je("ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(pe,ge)}let V=R.length;function ne(re,pe,ge){let Ie,Te,$e,Ge=re.x-pe.x,rt=re.y-pe.y,lt=ge.x-re.x,pt=ge.y-re.y,O=Ge*Ge+rt*rt,Lt=Ge*pt-rt*lt;if(Math.abs(Lt)>Number.EPSILON){let st=Math.sqrt(O),B=Math.sqrt(lt*lt+pt*pt),U=pe.x-rt/st,oe=pe.y+Ge/st,ue=ge.x-pt/B,_e=ge.y+lt/B,E=((ue-U)*pt-(_e-oe)*lt)/(Ge*pt-rt*lt);Ie=U+Ge*E-re.x,Te=oe+rt*E-re.y;let y=Ie*Ie+Te*Te;if(y<=2)return new de(Ie,Te);$e=Math.sqrt(y/2)}else{let st=!1;Ge>Number.EPSILON?lt>Number.EPSILON&&(st=!0):Ge<-Number.EPSILON?lt<-Number.EPSILON&&(st=!0):Math.sign(rt)===Math.sign(pt)&&(st=!0),st?(Ie=-rt,Te=Ge,$e=Math.sqrt(O)):(Ie=Ge,Te=rt,$e=Math.sqrt(O/2))}return new de(Ie/$e,Te/$e)}let X=[];for(let re=0,pe=G.length,ge=pe-1,Ie=re+1;re<pe;re++,ge++,Ie++)ge===pe&&(ge=0),Ie===pe&&(Ie=0),X[re]=ne(G[re],G[ge],G[Ie]);let te=[],K,Me=X.concat();for(let re=0,pe=D;re<pe;re++){let ge=P[re];K=[];for(let Ie=0,Te=ge.length,$e=Te-1,Ge=Ie+1;Ie<Te;Ie++,$e++,Ge++)$e===Te&&($e=0),Ge===Te&&(Ge=0),K[Ie]=ne(ge[Ie],ge[$e],ge[Ge]);te.push(K),Me=Me.concat(K)}let be;if(g===0)be=Bn.triangulateShape(G,P);else{let re=[],pe=[];for(let ge=0;ge<g;ge++){let Ie=ge/g,Te=f*Math.cos(Ie*Math.PI/2),$e=p*Math.sin(Ie*Math.PI/2)+b;for(let Ge=0,rt=G.length;Ge<rt;Ge++){let lt=H(G[Ge],X[Ge],$e);ke(lt.x,lt.y,-Te),Ie===0&&re.push(lt)}for(let Ge=0,rt=D;Ge<rt;Ge++){let lt=P[Ge];K=te[Ge];let pt=[];for(let O=0,Lt=lt.length;O<Lt;O++){let st=H(lt[O],K[O],$e);ke(st.x,st.y,-Te),Ie===0&&pt.push(st)}Ie===0&&pe.push(pt)}}be=Bn.triangulateShape(re,pe)}let W=be.length,xe=p+b;for(let re=0;re<V;re++){let pe=d?H(R[re],Me[re],xe):R[re];_?(x.copy(T.normals[0]).multiplyScalar(pe.x),w.copy(T.binormals[0]).multiplyScalar(pe.y),M.copy(S[0]).add(x).add(w),ke(M.x,M.y,M.z)):ke(pe.x,pe.y,0)}for(let re=1;re<=u;re++)for(let pe=0;pe<V;pe++){let ge=d?H(R[pe],Me[pe],xe):R[pe];_?(x.copy(T.normals[re]).multiplyScalar(ge.x),w.copy(T.binormals[re]).multiplyScalar(ge.y),M.copy(S[re]).add(x).add(w),ke(M.x,M.y,M.z)):ke(ge.x,ge.y,h/u*re)}for(let re=g-1;re>=0;re--){let pe=re/g,ge=f*Math.cos(pe*Math.PI/2),Ie=p*Math.sin(pe*Math.PI/2)+b;for(let Te=0,$e=G.length;Te<$e;Te++){let Ge=H(G[Te],X[Te],Ie);ke(Ge.x,Ge.y,h+ge)}for(let Te=0,$e=P.length;Te<$e;Te++){let Ge=P[Te];K=te[Te];for(let rt=0,lt=Ge.length;rt<lt;rt++){let pt=H(Ge[rt],K[rt],Ie);_?ke(pt.x,pt.y+S[u-1].y,S[u-1].x+ge):ke(pt.x,pt.y,h+ge)}}}Re(),Be();function Re(){let re=s.length/3;if(d){let pe=0,ge=V*pe;for(let Ie=0;Ie<W;Ie++){let Te=be[Ie];ft(Te[2]+ge,Te[1]+ge,Te[0]+ge)}pe=u+g*2,ge=V*pe;for(let Ie=0;Ie<W;Ie++){let Te=be[Ie];ft(Te[0]+ge,Te[1]+ge,Te[2]+ge)}}else{for(let pe=0;pe<W;pe++){let ge=be[pe];ft(ge[2],ge[1],ge[0])}for(let pe=0;pe<W;pe++){let ge=be[pe];ft(ge[0]+V*u,ge[1]+V*u,ge[2]+V*u)}}n.addGroup(re,s.length/3-re,0)}function Be(){let re=s.length/3,pe=0;ye(G,pe),pe+=G.length;for(let ge=0,Ie=P.length;ge<Ie;ge++){let Te=P[ge];ye(Te,pe),pe+=Te.length}n.addGroup(re,s.length/3-re,1)}function ye(re,pe){let ge=re.length;for(;--ge>=0;){let Ie=ge,Te=ge-1;Te<0&&(Te=re.length-1);for(let $e=0,Ge=u+g*2;$e<Ge;$e++){let rt=V*$e,lt=V*($e+1),pt=pe+Ie+rt,O=pe+Te+rt,Lt=pe+Te+lt,st=pe+Ie+lt;ze(pt,O,Lt,st)}}}function ke(re,pe,ge){l.push(re),l.push(pe),l.push(ge)}function ft(re,pe,ge){Ye(re),Ye(pe),Ye(ge);let Ie=s.length/3,Te=v.generateTopUV(n,s,Ie-3,Ie-2,Ie-1);Xe(Te[0]),Xe(Te[1]),Xe(Te[2])}function ze(re,pe,ge,Ie){Ye(re),Ye(pe),Ye(Ie),Ye(pe),Ye(ge),Ye(Ie);let Te=s.length/3,$e=v.generateSideWallUV(n,s,Te-6,Te-3,Te-2,Te-1);Xe($e[0]),Xe($e[1]),Xe($e[3]),Xe($e[1]),Xe($e[2]),Xe($e[3])}function Ye(re){s.push(l[re*3+0]),s.push(l[re*3+1]),s.push(l[re*3+2])}function Xe(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Pg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ol[s.type]().fromJSON(s)),new i(n,e.options)}},Ig={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new de(r,a),new de(o,l),new de(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],b=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new de(a,1-l),new de(c,1-h),new de(d,1-p),new de(b,1-m)]:[new de(o,1-l),new de(u,1-h),new de(f,1-p),new de(g,1-m)]}};function Pg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var xr=class i extends ma{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Aa=class i extends ma{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},zn=class i extends ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,f=[],p=[],b=[],g=[];for(let m=0;m<u;m++){let v=m*d-a;for(let S=0;S<c;S++){let _=S*h-r;p.push(_,-v,0),b.push(0,0,1),g.push(S/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let S=v+c*m,_=v+c*(m+1),T=v+1+c*(m+1),w=v+1+c*m;f.push(S,_,w),f.push(_,T,w)}this.setIndex(f),this.setAttribute("position",new qe(p,3)),this.setAttribute("normal",new qe(b,3)),this.setAttribute("uv",new qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var wa=class i extends ht{constructor(e=new kn([new de(0,.5),new de(-.5,-.5),new de(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new qe(s,3)),this.setAttribute("normal",new qe(r,3)),this.setAttribute("uv",new qe(a,2));function c(u){let h=s.length/3,d=u.extractPoints(t),f=d.shape,p=d.holes;Bn.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){let v=p[g];Bn.isClockWise(v)===!0&&(p[g]=v.reverse())}let b=Bn.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){let v=p[g];f=f.concat(v)}for(let g=0,m=f.length;g<m;g++){let v=f[g];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let g=0,m=b.length;g<m;g++){let v=b[g],S=v[0]+h,_=v[1]+h,T=v[2]+h;n.push(S,_,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Lg(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function Lg(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Qn=class i extends ht{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new L,d=new L,f=[],p=[],b=[],g=[];for(let m=0;m<=n;m++){let v=[],S=m/n,_=a+S*o,T=e*Math.cos(_),w=Math.sqrt(e*e-T*T),x=0;m===0&&a===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let C=M/t,R=s+C*r;h.x=-w*Math.cos(R),h.y=T,h.z=w*Math.sin(R),p.push(h.x,h.y,h.z),d.copy(h).normalize(),b.push(d.x,d.y,d.z),g.push(C+x,1-S),v.push(c++)}u.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let S=u[m][v+1],_=u[m][v],T=u[m+1][v],w=u[m+1][v+1];(m!==0||a>0)&&f.push(S,_,w),(m!==n-1||l<Math.PI)&&f.push(_,T,w)}this.setIndex(f),this.setAttribute("position",new qe(p,3)),this.setAttribute("normal",new qe(b,3)),this.setAttribute("uv",new qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ea=class i extends ht{constructor(e=new va(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,l=new L,c=new de,u=new L,h=[],d=[],f=[],p=[];b(),this.setIndex(p),this.setAttribute("position",new qe(h,3)),this.setAttribute("normal",new qe(d,3)),this.setAttribute("uv",new qe(f,2));function b(){for(let S=0;S<t;S++)g(S);g(r===!1?t:0),v(),m()}function g(S){u=e.getPointAt(S/t,u);let _=a.normals[S],T=a.binormals[S];for(let w=0;w<=s;w++){let x=w/s*Math.PI*2,M=Math.sin(x),C=-Math.cos(x);l.x=C*_.x+M*T.x,l.y=C*_.y+M*T.y,l.z=C*_.z+M*T.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}function m(){for(let S=1;S<=t;S++)for(let _=1;_<=s;_++){let T=(s+1)*(S-1)+(_-1),w=(s+1)*S+(_-1),x=(s+1)*S+_,M=(s+1)*(S-1)+_;p.push(T,w,M),p.push(w,x,M)}}function v(){for(let S=0;S<=t;S++)for(let _=0;_<=s;_++)c.x=S/t,c.y=_/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ol[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ls(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Kd(s))s.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Kd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function hn(i){let e={};for(let t=0;t<i.length;t++){let n=Ls(i[t]);for(let s in n)e[s]=n[s]}return e}function Kd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Dg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function rh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var Wf={clone:Ls,merge:hn},Fg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ng=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ht=class extends gn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fg,this.fragmentShader=Ng,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ls(e.uniforms),this.uniformsGroups=Dg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new De().setHex(s.value);break;case"v2":this.uniforms[n].value=new de().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new yt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new We().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},cl=class extends Ht{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},sn=class extends gn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qa,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bn=class extends sn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return fs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){fs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ra=class extends gn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qa,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=yl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vr=class extends gn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ef,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ul=class extends gn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Zi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Yr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Ug(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Jd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Og(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var pi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},hl=class extends pi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bu,endingEnd:bu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case xu:r=e,o=2*t-n;break;case vu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xu:a=e,l=2*n-t;break;case vu:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),b=p*p,g=b*p,m=-d*g+2*d*b-d*p,v=(1+d)*g+(-1.5-2*d)*b+(-.5+d)*p+1,S=(-1-f)*g+(1.5+f)*b+.5*p,_=f*g-f*b;for(let T=0;T!==o;++T)r[T]=m*a[u+T]+v*a[c+T]+S*a[l+T]+_*a[h+T];return r}},dl=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},fl=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},pl=class extends pi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(s-t),b=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*b+a[l+g]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let b=a[c+p],g=a[l+p],m=f*d+p*2,v=h[m],S=h[m+1],_=e*d+p*2,T=u[_],w=u[_+1],x=kg(n,t,v,T,s);r[p]=qf(x,b,S,w,g)}return r}};function qf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Bg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function kg(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=qf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Bg(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Mn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zi(t,this.TimeBufferType),this.values=Zi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Zi(e.times,Array),values:Zi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Yr(e.settings)&&(n.settings={inTangents:Zi(e.settings.inTangents,Array),outTangents:Zi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new pl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ps:t=this.InterpolantFactoryMethodDiscrete;break;case ms:t=this.InterpolantFactoryMethodLinear;break;case Vo:t=this.InterpolantFactoryMethodSmooth;break;case gu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ve("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ps;case this.InterpolantFactoryMethodLinear:return ms;case this.InterpolantFactoryMethodSmooth:return Vo;case this.InterpolantFactoryMethodBezier:return gu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Yr(this.settings)&&(Yd(this.settings.inTangents,e),Yd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Yr(this.settings)&&($d(this.settings.inTangents,e),$d(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Je("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Je("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Mm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Je("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Vo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let b=t[h+p];if(b!==t[d+p]||b!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Yr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Yd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function $d(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=ms;var Ni=class extends Mn{constructor(e,t,n){super(e,t,n)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=ps;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Ca=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};Ca.prototype.ValueTypeName="color";var Ui=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};Ui.prototype.ValueTypeName="number";var ml=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Xt.slerpFlat(r,0,a,c-o,a,c,l);return r}},mi=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ml(this.times,this.values,this.getValueSize(),e)}};mi.prototype.ValueTypeName="quaternion";mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends Mn{constructor(e,t,n){super(e,t,n)}};Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=ps;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};Bi.prototype.ValueTypeName="vector";var _r=class{constructor(e="",t=-1,n=[],s=wf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ni(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Gg(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Mn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=Ug(l);l=Jd(l,1,u),c=Jd(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Ui(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function zg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ui;case"vector":case"vector2":case"vector3":case"vector4":return Bi;case"color":return Ca;case"quaternion":return mi;case"bool":case"boolean":return Ni;case"string":return Oi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Gg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=zg(i.type);if(i.times===void 0){let n=[],s=[];Og(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Yr(i.settings)&&(t.settings={inTangents:Zi(i.settings.inTangents,Float32Array),outTangents:Zi(i.settings.outTangents,Float32Array)}),t}var li={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Zd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Zd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Zd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var gl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xf=new gl,gi=class{constructor(e){this.manager=e!==void 0?e:Xf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};gi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pi={},Tu=class extends Error{constructor(e,t){super(e),this.response=t}},yr=class extends gi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=li.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Pi[e]!==void 0){Pi[e].push({onLoad:t,onProgress:n,onError:s});return}Pi[e]=[],Pi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ve("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Pi[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,b=0,g=new ReadableStream({start(m){v();function v(){h.read().then(({done:S,value:_})=>{if(S)m.close();else{b+=_.byteLength;let T=new ProgressEvent("progress",{lengthComputable:p,loaded:b,total:f});for(let w=0,x=u.length;w<x;w++){let M=u[w];M.onProgress&&M.onProgress(T)}m.enqueue(_),v()}},S=>{m.error(S)})}}});return new Response(g)}else throw new Tu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{li.add(`file:${e}`,c);let u=Pi[e];delete Pi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=Pi[e];if(u===void 0)throw this.manager.itemError(e),c;delete Pi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Qs=new WeakMap,bl=class extends gi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=li.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Qs.get(a);h===void 0&&(h=[],Qs.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=ar("img");function l(){u(),t&&t(this);let h=Qs.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Qs.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),li.remove(`image:${e}`);let d=Qs.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(h)}Qs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),li.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ia=class extends gi{constructor(e){super(e)}load(e,t,n,s){let r=new Bt,a=new bl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ss=class extends Pt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Pa=class extends Ss{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},fu=new We,Qd=new L,ef=new L,Sr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new es,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Qd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qd),ef.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ef),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){fu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(fu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===rr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(fu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Go=new L,Ho=new Xt,oi=new L,La=class extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Go,Ho,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Go,Ho,oi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Go,Ho,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Go,Ho,oi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},$i=new L,tf=new de,nf=new de,jt=class extends La{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($r*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gs*2*Math.atan(Math.tan($r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($i.x,$i.y).multiplyScalar(-e/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($i.x,$i.y).multiplyScalar(-e/$i.z)}getViewSize(e,t){return this.getViewBounds(e,tf,nf),t.subVectors(nf,tf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($r*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Au=class extends Sr{constructor(){super(new jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=gs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Da=class extends Ss{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Au}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},wu=class extends Sr{constructor(){super(new jt(90,1,.5,500)),this.isPointLightShadow=!0}},Fa=class extends Ss{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new wu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ms=class extends La{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Eu=class extends Sr{constructor(){super(new Ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ts=class extends Ss{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new Eu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ki=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},As=class extends ht{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var pu=new WeakMap,Na=class extends gi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ve("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ve("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=li.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{pu.has(a)===!0?(s&&s(pu.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return li.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),pu.set(l,c),li.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});li.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var er=-90,tr=1,Mr=class extends Pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new jt(er,tr,e,t);s.layers=this.layers,this.add(s);let r=new jt(er,tr,e,t);r.layers=this.layers,this.add(r);let a=new jt(er,tr,e,t);a.layers=this.layers,this.add(a);let o=new jt(er,tr,e,t);o.layers=this.layers,this.add(o);let l=new jt(er,tr,e,t);l.layers=this.layers,this.add(l);let c=new jt(er,tr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},xl=class extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ah="\\[\\]\\.:\\/",Hg=new RegExp("["+ah+"]","g"),oh="[^"+ah+"]",Vg="[^"+ah.replace("\\.","")+"]",Wg=/((?:WC+[\/:])*)/.source.replace("WC",oh),qg=/(WCOD+)?/.source.replace("WCOD",Vg),Xg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oh),jg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oh),Kg=new RegExp("^"+Wg+qg+Xg+jg+"$"),Jg=["material","materials","bones","map"],Ru=class{constructor(e,t,n){let s=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Hg,"")}static parseTrackName(e){let t=Kg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Jg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=Ru;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var O_=new Float32Array(1);var Cu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function lh(i,e,t,n){let s=Yg(n);switch(t){case Xu:return i*e;case Cr:return i*e/s.components*s.byteLength;case Rl:return i*e/s.components*s.byteLength;case is:return i*e*2/s.components*s.byteLength;case Cl:return i*e*2/s.components*s.byteLength;case ju:return i*e*3/s.components*s.byteLength;case Hn:return i*e*4/s.components*s.byteLength;case Il:return i*e*4/s.components*s.byteLength;case Ba:case ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case za:case Ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ll:case Fl:return Math.max(i,16)*Math.max(e,8)/4;case Pl:case Dl:return Math.max(i,8)*Math.max(e,8)/2;case Nl:case Ul:case Bl:case kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ol:case Ha:case zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ql:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case jl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case $l:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ql:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ec:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case tc:case nc:case ic:return Math.ceil(i/4)*Math.ceil(e/4)*16;case sc:case rc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Va:case ac:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Yg(i){switch(i){case Tn:case Hu:return{byteLength:1,components:1};case Rr:case Vu:case ti:return{byteLength:2,components:1};case wl:case El:return{byteLength:2,components:4};case ei:case Al:case xn:return{byteLength:4,components:1};case Wu:case qu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function pp(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function e0(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<h.length;f++){let p=h[d],b=h[f];b.start<=p.start+p.count+1?p.count=Math.max(p.count,b.start+b.count-p.start):(++d,h[d]=b)}h.length=d+1;for(let f=0,p=h.length;f<p;f++){let b=h[f];i.bufferSubData(c,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var t0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,n0=`#ifdef USE_ALPHAHASH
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
#endif`,i0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,s0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,r0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,a0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,o0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,l0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,c0=`#ifdef USE_BATCHING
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
#endif`,u0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,h0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,d0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,f0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,p0=`#ifdef USE_IRIDESCENCE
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
#endif`,m0=`#ifdef USE_BUMPMAP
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
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,S0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,M0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,T0=`#define PI 3.141592653589793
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
} // validated`,A0=`vec3 transformedNormal = objectNormal;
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
#endif`,w0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,E0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,R0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,C0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,I0="gl_FragColor = linearToOutputTexel( gl_FragColor );",P0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,L0=`#ifdef USE_ENVMAP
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
#endif`,D0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,F0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,U0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,B0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,k0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,z0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,G0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,H0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,V0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,W0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,q0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,X0=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,j0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,K0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,J0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$0=`PhysicalMaterial material;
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
#endif`,Z0=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Q0=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,e1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,t1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,n1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,i1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,s1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,o1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,l1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,c1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,u1=`#if defined( USE_POINTS_UV )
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
#endif`,h1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,d1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,f1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,p1=`#if defined( USE_MORPHCOLORS )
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
#endif`,m1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g1=`#ifdef USE_MORPHTARGETS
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
#endif`,b1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,v1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,M1=`#ifdef USE_NORMALMAP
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
#endif`,T1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,A1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,w1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,R1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,C1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,I1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,P1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,L1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,D1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,N1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,U1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,O1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,k1=`float getShadowMask() {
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
}`,z1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,G1=`#ifdef USE_SKINNING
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
#endif`,H1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,V1=`#ifdef USE_SKINNING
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
#endif`,W1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,q1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,X1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,j1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,K1=`#ifdef USE_TRANSMISSION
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
#endif`,J1=`#ifdef USE_TRANSMISSION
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
#endif`,Y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,eb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tb=`uniform sampler2D t2D;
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
}`,nb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ib=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ab=`#include <common>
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
}`,ob=`#if DEPTH_PACKING == 3200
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
}`,lb=`#define DISTANCE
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
}`,cb=`#define DISTANCE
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
}`,ub=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,db=`uniform float scale;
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
}`,fb=`uniform vec3 diffuse;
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
}`,pb=`#include <common>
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
}`,mb=`uniform vec3 diffuse;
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
}`,gb=`#define LAMBERT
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
}`,xb=`#define MATCAP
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
}`,vb=`#define MATCAP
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
}`,_b=`#define NORMAL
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
}`,yb=`#define NORMAL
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
}`,Sb=`#define PHONG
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
}`,Mb=`#define PHONG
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
}`,Tb=`#define STANDARD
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
}`,Ab=`#define STANDARD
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
}`,wb=`#define TOON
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
}`,Eb=`#define TOON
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
}`,Rb=`uniform float size;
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
}`,Cb=`uniform vec3 diffuse;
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
}`,Ib=`#include <common>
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
}`,Pb=`uniform vec3 color;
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
}`,Lb=`uniform float rotation;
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
}`,Db=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:t0,alphahash_pars_fragment:n0,alphamap_fragment:i0,alphamap_pars_fragment:s0,alphatest_fragment:r0,alphatest_pars_fragment:a0,aomap_fragment:o0,aomap_pars_fragment:l0,batching_pars_vertex:c0,batching_vertex:u0,begin_vertex:h0,beginnormal_vertex:d0,bsdfs:f0,iridescence_fragment:p0,bumpmap_pars_fragment:m0,clipping_planes_fragment:g0,clipping_planes_pars_fragment:b0,clipping_planes_pars_vertex:x0,clipping_planes_vertex:v0,color_fragment:_0,color_pars_fragment:y0,color_pars_vertex:S0,color_vertex:M0,common:T0,defaultnormal_vertex:A0,displacementmap_pars_vertex:w0,displacementmap_vertex:E0,emissivemap_fragment:R0,emissivemap_pars_fragment:C0,colorspace_fragment:I0,colorspace_pars_fragment:P0,envmap_fragment:L0,envmap_common_pars_fragment:D0,envmap_pars_fragment:F0,envmap_pars_vertex:N0,envmap_physical_pars_fragment:X0,envmap_vertex:U0,fog_vertex:O0,fog_pars_vertex:B0,fog_fragment:k0,fog_pars_fragment:z0,gradientmap_pars_fragment:G0,lightmap_pars_fragment:H0,lights_lambert_fragment:V0,lights_lambert_pars_fragment:W0,lights_pars_begin:q0,lights_toon_fragment:j0,lights_toon_pars_fragment:K0,lights_phong_fragment:J0,lights_phong_pars_fragment:Y0,lights_physical_fragment:$0,lights_physical_pars_fragment:Z0,lights_fragment_begin:Q0,lights_fragment_maps:e1,lights_fragment_end:t1,lightprobes_pars_fragment:n1,logdepthbuf_fragment:i1,logdepthbuf_pars_fragment:s1,logdepthbuf_pars_vertex:r1,logdepthbuf_vertex:a1,map_fragment:o1,map_pars_fragment:l1,map_particle_fragment:c1,map_particle_pars_fragment:u1,metalnessmap_fragment:h1,metalnessmap_pars_fragment:d1,morphinstance_vertex:f1,morphcolor_vertex:p1,morphnormal_vertex:m1,morphtarget_pars_vertex:g1,morphtarget_vertex:b1,normal_fragment_begin:x1,normal_fragment_maps:v1,normal_pars_fragment:_1,normal_pars_vertex:y1,normal_vertex:S1,normalmap_pars_fragment:M1,clearcoat_normal_fragment_begin:T1,clearcoat_normal_fragment_maps:A1,clearcoat_pars_fragment:w1,iridescence_pars_fragment:E1,opaque_fragment:R1,packing:C1,premultiplied_alpha_fragment:I1,project_vertex:P1,dithering_fragment:L1,dithering_pars_fragment:D1,roughnessmap_fragment:F1,roughnessmap_pars_fragment:N1,shadowmap_pars_fragment:U1,shadowmap_pars_vertex:O1,shadowmap_vertex:B1,shadowmask_pars_fragment:k1,skinbase_vertex:z1,skinning_pars_vertex:G1,skinning_vertex:H1,skinnormal_vertex:V1,specularmap_fragment:W1,specularmap_pars_fragment:q1,tonemapping_fragment:X1,tonemapping_pars_fragment:j1,transmission_fragment:K1,transmission_pars_fragment:J1,uv_pars_fragment:Y1,uv_pars_vertex:$1,uv_vertex:Z1,worldpos_vertex:Q1,background_vert:eb,background_frag:tb,backgroundCube_vert:nb,backgroundCube_frag:ib,cube_vert:sb,cube_frag:rb,depth_vert:ab,depth_frag:ob,distance_vert:lb,distance_frag:cb,equirect_vert:ub,equirect_frag:hb,linedashed_vert:db,linedashed_frag:fb,meshbasic_vert:pb,meshbasic_frag:mb,meshlambert_vert:gb,meshlambert_frag:bb,meshmatcap_vert:xb,meshmatcap_frag:vb,meshnormal_vert:_b,meshnormal_frag:yb,meshphong_vert:Sb,meshphong_frag:Mb,meshphysical_vert:Tb,meshphysical_frag:Ab,meshtoon_vert:wb,meshtoon_frag:Eb,points_vert:Rb,points_frag:Cb,shadow_vert:Ib,shadow_frag:Pb,sprite_vert:Lb,sprite_frag:Db},Ce={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},_i={basic:{uniforms:hn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:hn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new De(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:hn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:hn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:hn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new De(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:hn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:hn([Ce.points,Ce.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:hn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:hn([Ce.common,Ce.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:hn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:hn([Ce.sprite,Ce.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:hn([Ce.common,Ce.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:hn([Ce.lights,Ce.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};_i.physical={uniforms:hn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var cc={r:0,b:0,g:0},Fb=new We,mp=new Qe;mp.set(-1,0,0,0,1,0,0,0,1);function Nb(i,e,t,n,s,r){let a=new De(0),o=s===!0?0:1,l,c,u=null,h=0,d=null;function f(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let _=v.backgroundBlurriness>0;S=e.get(S,_)}return S}function p(v){let S=!1,_=f(v);_===null?g(a,o):_&&_.isColor&&(g(_,1),S=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(v,S){let _=f(S);_&&_.isCubeTexture?(c===void 0&&(c=new Mt(new fi(1,1,1),new Ht({name:"BackgroundCubeMaterial",uniforms:Ls(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Fb.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(mp),c.material.toneMapped=ct.getTransfer(_.colorSpace)!==St,(u!==_||h!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,h=_.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Mt(new zn(2,2),new Ht({name:"BackgroundMaterial",uniforms:Ls(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ct.getTransfer(_.colorSpace)!==St,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||h!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,h=_.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,S){v.getRGB(cc,rh(i)),t.buffers.color.setClear(cc.r,cc.g,cc.b,S,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,S=1){a.set(v),o=S,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:p,addToRenderList:b,dispose:m}}function Ub(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(P,z,$,D,G){let H=!1,V=h(P,D,$,z);r!==V&&(r=V,c(r.object)),H=f(P,D,$,G),H&&p(P,D,$,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,_(P,z,$,D),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function h(P,z,$,D){let G=D.wireframe===!0,H=n[z.id];H===void 0&&(H={},n[z.id]=H);let V=P.isInstancedMesh===!0?P.id:0,ne=H[V];ne===void 0&&(ne={},H[V]=ne);let X=ne[$.id];X===void 0&&(X={},ne[$.id]=X);let te=X[G];return te===void 0&&(te=d(l()),X[G]=te),te}function d(P){let z=[],$=[],D=[];for(let G=0;G<t;G++)z[G]=0,$[G]=0,D[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:$,attributeDivisors:D,object:P,attributes:{},index:null}}function f(P,z,$,D){let G=r.attributes,H=z.attributes,V=0,ne=$.getAttributes();for(let X in ne)if(ne[X].location>=0){let K=G[X],Me=H[X];if(Me===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(Me=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(Me=P.instanceColor)),K===void 0||K.attribute!==Me||Me&&K.data!==Me.data)return!0;V++}return r.attributesNum!==V||r.index!==D}function p(P,z,$,D){let G={},H=z.attributes,V=0,ne=$.getAttributes();for(let X in ne)if(ne[X].location>=0){let K=H[X];K===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(K=P.instanceColor));let Me={};Me.attribute=K,K&&K.data&&(Me.data=K.data),G[X]=Me,V++}r.attributes=G,r.attributesNum=V,r.index=D}function b(){let P=r.newAttributes;for(let z=0,$=P.length;z<$;z++)P[z]=0}function g(P){m(P,0)}function m(P,z){let $=r.newAttributes,D=r.enabledAttributes,G=r.attributeDivisors;$[P]=1,D[P]===0&&(i.enableVertexAttribArray(P),D[P]=1),G[P]!==z&&(i.vertexAttribDivisor(P,z),G[P]=z)}function v(){let P=r.newAttributes,z=r.enabledAttributes;for(let $=0,D=z.length;$<D;$++)z[$]!==P[$]&&(i.disableVertexAttribArray($),z[$]=0)}function S(P,z,$,D,G,H,V){V===!0?i.vertexAttribIPointer(P,z,$,G,H):i.vertexAttribPointer(P,z,$,D,G,H)}function _(P,z,$,D){b();let G=D.attributes,H=$.getAttributes(),V=z.defaultAttributeValues;for(let ne in H){let X=H[ne];if(X.location>=0){let te=G[ne];if(te===void 0&&(ne==="instanceMatrix"&&P.instanceMatrix&&(te=P.instanceMatrix),ne==="instanceColor"&&P.instanceColor&&(te=P.instanceColor)),te!==void 0){let K=te.normalized,Me=te.itemSize,be=e.get(te);if(be===void 0)continue;let W=be.buffer,xe=be.type,Re=be.bytesPerElement,Be=xe===i.INT||xe===i.UNSIGNED_INT||te.gpuType===Al;if(te.isInterleavedBufferAttribute){let ye=te.data,ke=ye.isInterleavedBuffer===!0?ye.stride:ye.itemSize,ft=te.offset;if(ye.isInstancedInterleavedBuffer||ye.isInstancedBufferAttribute){for(let ze=0;ze<X.locationSize;ze++)m(X.location+ze,ye.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let ze=0;ze<X.locationSize;ze++)g(X.location+ze);i.bindBuffer(i.ARRAY_BUFFER,W);for(let ze=0;ze<X.locationSize;ze++)S(X.location+ze,Me/X.locationSize,xe,K,ke*Re,(ft+Me/X.locationSize*ze)*Re,Be)}else{if(te.isInstancedBufferAttribute){for(let ye=0;ye<X.locationSize;ye++)m(X.location+ye,te.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ye=0;ye<X.locationSize;ye++)g(X.location+ye);i.bindBuffer(i.ARRAY_BUFFER,W);for(let ye=0;ye<X.locationSize;ye++)S(X.location+ye,Me/X.locationSize,xe,K,Me*Re,Me/X.locationSize*ye*Re,Be)}}else if(V!==void 0){let K=V[ne];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(X.location,K);break;case 3:i.vertexAttrib3fv(X.location,K);break;case 4:i.vertexAttrib4fv(X.location,K);break;default:i.vertexAttrib1fv(X.location,K)}}}}v()}function T(){C();for(let P in n){let z=n[P];for(let $ in z){let D=z[$];for(let G in D){let H=D[G];for(let V in H)u(H[V].object),delete H[V];delete D[G]}}delete n[P]}}function w(P){if(n[P.id]===void 0)return;let z=n[P.id];for(let $ in z){let D=z[$];for(let G in D){let H=D[G];for(let V in H)u(H[V].object),delete H[V];delete D[G]}}delete n[P.id]}function x(P){for(let z in n){let $=n[z];for(let D in $){let G=$[D];if(G[P.id]===void 0)continue;let H=G[P.id];for(let V in H)u(H[V].object),delete H[V];delete G[P.id]}}}function M(P){for(let z in n){let $=n[z],D=P.isInstancedMesh===!0?P.id:0,G=$[D];if(G!==void 0){for(let H in G){let V=G[H];for(let ne in V)u(V[ne].object),delete V[ne];delete G[H]}delete $[D],Object.keys($).length===0&&delete n[z]}}}function C(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:b,enableAttribute:g,disableUnusedAttributes:v}}function Ob(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Bb(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Hn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Tn&&x!==xn&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ve("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:_,maxSamples:T,samples:w}}function kb(i){let e=this,t=null,n=0,s=!1,r=!1,a=new $n,o=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,b=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{let v=r?0:n,S=v*4,_=m.clippingState||null;l.value=_,_=u(p,d,S,f);for(let T=0;T!==S;++T)_[T]=t[T];m.clippingState=_,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,p){let b=h!==null?h.length:0,g=null;if(b!==0){if(g=l.value,p!==!0||g===null){let m=f+b*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,_=f;S!==b;++S,_+=4)a.copy(h[S]).applyMatrix4(v,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}var Ka=class extends Cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ha(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fi(5,5,5),r=new Ht({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:Es});r.uniforms.tEquirect.value=t;let a=new Mt(s,r),o=t.minFilter;return t.minFilter===Gn&&(t.minFilter=Gt),new Mr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},jf=256,zb=3,Gb=20,gp=256,bp=16,Hb=3,Vb=new L,Wb=new De,Dr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Mr(1,10,null),this._boxMesh=new Mt(new fi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Vb}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(Wb));let g=new Mr(n,s,u);return g.position.copy(o),g.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=b,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(jf,th(e))}_fromTexture(e,t){e.mapping===Cs||e.mapping===wr?this._setSize(e.image.length===0?jf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Kf(e,!1,!1),n=Math.log2(e)-zb;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Kf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Cs||e.mapping===wr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=qb(),this._integrationMaterial=Xb());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/bp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Hb)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(gp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=jb());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Kf(i,e,t){return new Ka(i,{minFilter:Gn,generateMipmaps:e,type:ti,colorSpace:mn,depthBuffer:t})}function Ja(i,e,t){return new Ht({name:i,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:Kt,blending:Es,depthTest:!1,depthWrite:!1})}function qb(){return Ja("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gp}u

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
	`)}function Xb(){return Ja("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bp}},`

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
	`)}function jb(){return Ja("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Gb}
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
	`)}function Jf(){return Ja("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Yf(){return Ja("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Kb(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Sl||f===Ml)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let b=new Ka(p.height);return b.fromEquirectangularTexture(i,d),e.set(d,b),d.addEventListener("dispose",c),o(b.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Sl||f===Ml,b=f===Cs||f===wr;if(p||b){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Dr(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return p&&v&&v.height>0||b&&v&&l(v)?(n===null&&(n=new Dr(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function o(d,f){return f===Sl?d.mapping=Cs:f===Ml&&(d.mapping=wr),d}function l(d){let f=0,p=6;for(let b=0;b<p;b++)d[b]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Jb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&fs("WebGLRenderer: "+n+" extension not supported."),s}}}function Yb(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let b=r.get(p);b&&(e.remove(b),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function u(p){let b=p.attributes;for(let g in b)e.update(b[g],i.ARRAY_BUFFER)}function h(p){let b=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=b!==null?b.array.length:g.array.length/3-1,S=g.count>=65535?aa:ra,_=new S(Math.ceil(v/3)*6,1),T=_.array;if(b!==null){let x=b.array;m=b.version;for(let M=0,C=0;M<v;M+=3){let R=x[M+0],P=x[M+1],z=x[M+2];T[C++]=R,T[C++]=P,T[C++]=P,T[C++]=z,T[C++]=z,T[C++]=R}}else{m=g.version;for(let x=0,M=0;x<v;x+=3){let C=x+0,R=x+1,P=x+2;T[M++]=C,T[M++]=R,T[M++]=R,T[M++]=P,T[M++]=P,T[M++]=C}}_.version=m;let w=r.get(p);w&&e.remove(w),r.set(p,_)}function d(p){let b=r.get(p);if(b){let g=p.index;g!==null&&b.version<g.version&&h(p)}else h(p);return r.get(p)}function f(){for(let p in s){let b=s[p].deref();b!==void 0&&l(b)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function $b(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*a),t.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*a,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let b=0;for(let g=0;g<f;g++)b+=d[g];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Zb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Qb(i,e,t){let n=new WeakMap,s=new yt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let C=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;f===!0&&(S=1),p===!0&&(S=2),b===!0&&(S=3);let _=o.attributes.position.count*S,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let w=new Float32Array(_*T*4*h),x=new ia(w,_,T,h);x.type=xn,x.needsUpdate=!0;let M=S*4;for(let R=0;R<h;R++){let P=g[R],z=m[R],$=v[R],D=_*T*4*R;for(let G=0;G<P.count;G++){let H=G*M;f===!0&&(s.fromBufferAttribute(P,G),w[D+H+0]=s.x,w[D+H+1]=s.y,w[D+H+2]=s.z,w[D+H+3]=0),p===!0&&(s.fromBufferAttribute(z,G),w[D+H+4]=s.x,w[D+H+5]=s.y,w[D+H+6]=s.z,w[D+H+7]=0),b===!0&&(s.fromBufferAttribute($,G),w[D+H+8]=s.x,w[D+H+9]=s.y,w[D+H+10]=s.z,w[D+H+11]=$.itemSize===4?s.w:1)}}d={count:h,texture:x,size:new de(_,T)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<c.length;b++)f+=c[b];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function ex(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var tx={[Nu]:"LINEAR_TONE_MAPPING",[Uu]:"REINHARD_TONE_MAPPING",[Ou]:"CINEON_TONE_MAPPING",[Bu]:"ACES_FILMIC_TONE_MAPPING",[zu]:"AGX_TONE_MAPPING",[Oa]:"NEUTRAL_TONE_MAPPING",[ku]:"CUSTOM_TONE_MAPPING"};function nx(i,e,t,n,s,r){let a=new Cn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new ht;u.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new qe([0,2,0,0,2,0],2));let h=new cl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Mt(u,h),f=new Ms(-1,1,1,-1,0,1),p=null,b=null,g=!1,m,v=null,S=[],_=!1;this.setSize=function(T,w){a.setSize(T,w),o!==null&&o.setSize(T,w),l!==null&&l.setSize(T,w);for(let x=0;x<S.length;x++){let M=S[x];M.setSize&&M.setSize(T,w)}},this.setEffects=function(T){S=T,_=S.length>0&&S[0].isRenderPass===!0;let w=a.width,x=a.height;S.length>0&&o===null&&(o=new Cn(w,x,{type:ti,depthBuffer:!1,stencilBuffer:!1}),l=new Cn(w,x,{type:ti,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&S.some(C=>C.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new Fi(w,x),r===!0&&(c.format=zi,c.type=Ps)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let C=0;C<S.length;C++){let R=S[C];R.setSize&&R.setSize(w,x),M&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(T,w){if(g||T.toneMapping===xi&&S.length===0)return!1;if(v=w,w!==null){let x=w.width,M=w.height;(a.width!==x||a.height!==M)&&this.setSize(x,M)}return _===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=xi,!0},this.hasRenderPass=function(){return _},this.end=function(T,w){T.toneMapping=m,g=!0;let x=a,M=o;for(let C=0;C<S.length;C++){let R=S[C];R.enabled!==!1&&(R.render(T,M,x,w),R.needsSwap!==!1&&(x=M,M=M===o?l:o))}if(p!==T.outputColorSpace||b!==T.toneMapping){p=T.outputColorSpace,b=T.toneMapping,h.defines={},ct.getTransfer(p)===St&&(h.defines.SRGB_TRANSFER="");let C=tx[b];C&&(h.defines[C]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(v),T.render(d,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var xp=new Bt,vp=new Fi(1,1),_p=new da(1),yp=new ia,Sp=new el,Mp=new ha,$f=[],Zf=[],Qf=new Float32Array(16),ep=new Float32Array(9),tp=new Float32Array(4);function Fr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=$f[s];if(r===void 0&&(r=new Float32Array(s),$f[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function dc(i,e){let t=Zf[e];t===void 0&&(t=new Int32Array(e),Zf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ix(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2fv(this.addr,e),Yt(t,e)}}function rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;i.uniform3fv(this.addr,e),Yt(t,e)}}function ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4fv(this.addr,e),Yt(t,e)}}function ox(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(Jt(t,n))return;tp.set(n),i.uniformMatrix2fv(this.addr,!1,tp),Yt(t,n)}}function lx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(Jt(t,n))return;ep.set(n),i.uniformMatrix3fv(this.addr,!1,ep),Yt(t,n)}}function cx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(Jt(t,n))return;Qf.set(n),i.uniformMatrix4fv(this.addr,!1,Qf),Yt(t,n)}}function ux(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2iv(this.addr,e),Yt(t,e)}}function dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3iv(this.addr,e),Yt(t,e)}}function fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4iv(this.addr,e),Yt(t,e)}}function px(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2uiv(this.addr,e),Yt(t,e)}}function gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3uiv(this.addr,e),Yt(t,e)}}function bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4uiv(this.addr,e),Yt(t,e)}}function fc(i){return i.version===0&&(i.compareFunction=$u,i.needsUpdate=!0),i}function xx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=fc(vp):r=xp,t.setTexture2D(e||r,s)}function vx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Sp,s)}function _x(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=fc(_p):r=Mp,t.setTextureCube(e||r,s)}function yx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||yp,s)}function Sx(i){switch(i){case 5126:return ix;case 35664:return sx;case 35665:return rx;case 35666:return ax;case 35674:return ox;case 35675:return lx;case 35676:return cx;case 5124:case 35670:return ux;case 35667:case 35671:return hx;case 35668:case 35672:return dx;case 35669:case 35673:return fx;case 5125:return px;case 36294:return mx;case 36295:return gx;case 36296:return bx;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return vx;case 35680:case 36300:case 36308:case 36293:return _x;case 36289:case 36303:case 36311:case 36292:return yx}}function Mx(i,e){i.uniform1fv(this.addr,e)}function Tx(i,e){let t=Fr(e,this.size,2);i.uniform2fv(this.addr,t)}function Ax(i,e){let t=Fr(e,this.size,3);i.uniform3fv(this.addr,t)}function wx(i,e){let t=Fr(e,this.size,4);i.uniform4fv(this.addr,t)}function Ex(i,e){let t=Fr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Rx(i,e){let t=Fr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Cx(i,e){let t=Fr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ix(i,e){i.uniform1iv(this.addr,e)}function Px(i,e){i.uniform2iv(this.addr,e)}function Lx(i,e){i.uniform3iv(this.addr,e)}function Dx(i,e){i.uniform4iv(this.addr,e)}function Fx(i,e){i.uniform1uiv(this.addr,e)}function Nx(i,e){i.uniform2uiv(this.addr,e)}function Ux(i,e){i.uniform3uiv(this.addr,e)}function Ox(i,e){i.uniform4uiv(this.addr,e)}function Bx(i,e,t){let n=this.cache,s=e.length,r=dc(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=fc(vp):a=xp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function kx(i,e,t){let n=this.cache,s=e.length,r=dc(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Sp,r[a])}function zx(i,e,t){let n=this.cache,s=e.length,r=dc(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=fc(_p):a=Mp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Gx(i,e,t){let n=this.cache,s=e.length,r=dc(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||yp,r[a])}function Hx(i){switch(i){case 5126:return Mx;case 35664:return Tx;case 35665:return Ax;case 35666:return wx;case 35674:return Ex;case 35675:return Rx;case 35676:return Cx;case 5124:case 35670:return Ix;case 35667:case 35671:return Px;case 35668:case 35672:return Lx;case 35669:case 35673:return Dx;case 5125:return Fx;case 36294:return Nx;case 36295:return Ux;case 36296:return Ox;case 35678:case 36198:case 36298:case 36306:case 35682:return Bx;case 35679:case 36299:case 36307:return kx;case 35680:case 36300:case 36308:case 36293:return zx;case 36289:case 36303:case 36311:case 36292:return Gx}}var hh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Sx(t.type)}},dh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Hx(t.type)}},fh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},ch=/(\w+)(\])?(\[|\.)?/g;function np(i,e){i.seq.push(e),i.map[e.id]=e}function Vx(i,e,t){let n=i.name,s=n.length;for(ch.lastIndex=0;;){let r=ch.exec(n),a=ch.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){np(t,c===void 0?new hh(o,i,e):new dh(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new fh(o),np(t,h)),t=h}}}var Lr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Vx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function ip(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Wx=37297,qx=0;function Xx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var sp=new Qe;function jx(i){ct._getMatrix(sp,ct.workingColorSpace,i);let e=`mat3( ${sp.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case ta:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function rp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Xx(i.getShaderSource(e),o)}else return r}function Kx(i,e){let t=jx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Jx={[Nu]:"Linear",[Uu]:"Reinhard",[Ou]:"Cineon",[Bu]:"ACESFilmic",[zu]:"AgX",[Oa]:"Neutral",[ku]:"Custom"};function Yx(i,e){let t=Jx[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var uc=new L;function $x(){ct.getLuminanceCoefficients(uc);let i=uc.x.toFixed(4),e=uc.y.toFixed(4),t=uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ja).join(`
`)}function Qx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ev(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ja(i){return i!==""}function ap(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function op(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var tv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ph(i){return i.replace(tv,nv)}function nv(i,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ph(t)}var iv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lp(i){return i.replace(iv,sv)}function sv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var rv={[ws]:"SHADOWMAP_TYPE_PCF",[Tr]:"SHADOWMAP_TYPE_VSM"};function av(i){return rv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ov={[wr]:"ENVMAP_MODE_REFRACTION"};function lv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ov[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var cv={[yl]:"ENVMAP_BLENDING_MULTIPLY",[Mf]:"ENVMAP_BLENDING_MIX",[Tf]:"ENVMAP_BLENDING_ADD"};function uv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":cv[i.combine]||"ENVMAP_BLENDING_NONE"}function hv(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=av(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=lv(t),h=uv(t),d=Zx(t),f=Qx(r),p=s.createProgram(),b,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ja).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ja).join(`
`),g.length>0&&(g+=`
`)):(b=[cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ja).join(`
`),g=[cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xi?"#define TONE_MAPPING":"",t.toneMapping!==xi?ot.tonemapping_pars_fragment:"",t.toneMapping!==xi?Yx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,Kx("linearToOutputTexel",t.outputColorSpace),$x(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ja).join(`
`)),a=ph(a),a=ap(a,t),a=op(a,t),o=ph(o),o=ap(o,t),o=op(o,t),a=lp(a),o=lp(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",t.glslVersion===Qu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+b+a,S=m+g+o,_=ip(s,s.VERTEX_SHADER,v),T=ip(s,s.FRAGMENT_SHADER,S);s.attachShader(p,_),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(R){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",z=s.getShaderInfoLog(_)||"",$=s.getShaderInfoLog(T)||"",D=P.trim(),G=z.trim(),H=$.trim(),V=!0,ne=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,_,T);else{let X=rp(s,_,"vertex"),te=rp(s,T,"fragment");Je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+X+`
`+te)}else D!==""?Ve("WebGLProgram: Program Info Log:",D):(G===""||H==="")&&(ne=!1);ne&&(R.diagnostics={runnable:V,programLog:D,vertexShader:{log:G,prefix:b},fragmentShader:{log:H,prefix:g}})}s.deleteShader(_),s.deleteShader(T),x=new Lr(s,p),M=ev(s,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,Wx)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qx++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=T,this}var dv=0,mh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gh(e),t.set(e,n)),n}},gh=class{constructor(e){this.id=dv++,this.code=e,this.usedTimes=0}};function fv(i){return i===is||i===Ha||i===Va}function pv(i,e,t,n,s,r){let a=new sa,o=new mh,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,M,C,R,P,z){let $=R.fog,D=P.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=e.get(x.envMap||G,H),ne=d[x.type],X=n.precision;x.precision!==null&&(X=n.getMaxPrecision(x.precision),X!==x.precision&&Ve("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let te=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,K=te!==void 0?te.length:0,Me=0;D.morphAttributes.position!==void 0&&(Me=1),D.morphAttributes.normal!==void 0&&(Me=2),D.morphAttributes.color!==void 0&&(Me=3);let be,W,xe,Re;if(ne){let ve=_i[ne];be=ve.vertexShader,W=ve.fragmentShader}else{be=x.vertexShader,W=x.fragmentShader;let ve=o.getVertexShaderStage(x),at=o.getFragmentShaderStage(x);o.update(x,ve,at),xe=ve.id,Re=at.id}let Be=i.getRenderTarget(),ye=i.state.buffers.depth.getReversed(),ke=P.isInstancedMesh===!0,ft=P.isBatchedMesh===!0,ze=!!x.map,Ye=!!x.matcap,Xe=!!V,re=Xe&&V.isPMREMTexture===!0,pe=!!x.aoMap,ge=!!x.lightMap,Ie=!!x.bumpMap&&x.wireframe===!1,Te=!!x.normalMap,$e=!!x.displacementMap,Ge=!!x.emissiveMap,rt=!!x.metalnessMap,lt=!!x.roughnessMap,pt=x.anisotropy>0,O=x.clearcoat>0,Lt=x.diffuseRoughness>0,st=x.dispersion>0,B=x.retroreflectivity>0,U=x.iridescence>0,oe=x.sheen>0,ue=x.transmission>0,_e=pt&&!!x.anisotropyMap,E=O&&!!x.clearcoatMap,y=O&&!!x.clearcoatNormalMap,F=O&&!!x.clearcoatRoughnessMap,ie=Lt&&!!x.diffuseRoughnessMap,Q=U&&!!x.iridescenceMap,ae=U&&!!x.iridescenceThicknessMap,ce=oe&&!!x.sheenColorMap,q=oe&&!!x.sheenRoughnessMap,Y=!!x.specularMap,se=!!x.specularColorMap,I=!!x.specularIntensityMap,Z=ue&&!!x.transmissionMap,k=ue&&!!x.thicknessMap,le=!!x.gradientMap,fe=!!x.alphaMap,he=x.alphaTest>0,Ee=!!x.alphaHash,je=!!x.extensions,me=xi;x.toneMapped&&(Be===null||Be.isXRRenderTarget===!0)&&(me=i.toneMapping);let Fe=re?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,et={shaderID:ne,shaderType:x.type,shaderName:x.name,vertexShader:be,fragmentShader:W,defines:x.defines,customVertexShaderID:xe,customFragmentShaderID:Re,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:ft,batchingColor:ft&&P._colorsTexture!==null,instancing:ke,instancingColor:ke&&P.instanceColor!==null,instancingMorph:ke&&P.morphTexture!==null,outputColorSpace:Be===null?i.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ze,matcap:Ye,envMap:Xe,envMapMode:Xe&&V.mapping,envMapPMREM:re,envMapMaxLod:re?Fe.length-1:null,envMapSize:re?Fe[0].width:null,aoMap:pe,lightMap:ge,bumpMap:Ie,normalMap:Te,displacementMap:$e,emissiveMap:Ge,normalMapObjectSpace:Te&&x.normalMapType===Rf,normalMapTangentSpace:Te&&x.normalMapType===qa,packedNormalMap:Te&&x.normalMapType===qa&&fv(x.normalMap.format),metalnessMap:rt,roughnessMap:lt,anisotropy:pt,anisotropyMap:_e,clearcoat:O,clearcoatMap:E,clearcoatNormalMap:y,clearcoatRoughnessMap:F,diffuseRoughness:Lt,diffuseRoughnessMap:ie,dispersion:st,retroreflection:B,iridescence:U,iridescenceMap:Q,iridescenceThicknessMap:ae,sheen:oe,sheenColorMap:ce,sheenRoughnessMap:q,specularMap:Y,specularColorMap:se,specularIntensityMap:I,transmission:ue,transmissionMap:Z,thicknessMap:k,gradientMap:le,opaque:x.transparent===!1&&x.blending===Ar&&x.alphaToCoverage===!1,alphaMap:fe,alphaTest:he,alphaHash:Ee,combine:x.combine,mapUv:ze&&f(x.map.channel),aoMapUv:pe&&f(x.aoMap.channel),lightMapUv:ge&&f(x.lightMap.channel),bumpMapUv:Ie&&f(x.bumpMap.channel),normalMapUv:Te&&f(x.normalMap.channel),displacementMapUv:$e&&f(x.displacementMap.channel),emissiveMapUv:Ge&&f(x.emissiveMap.channel),metalnessMapUv:rt&&f(x.metalnessMap.channel),roughnessMapUv:lt&&f(x.roughnessMap.channel),anisotropyMapUv:_e&&f(x.anisotropyMap.channel),clearcoatMapUv:E&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:q&&f(x.sheenRoughnessMap.channel),specularMapUv:Y&&f(x.specularMap.channel),specularColorMapUv:se&&f(x.specularColorMap.channel),specularIntensityMapUv:I&&f(x.specularIntensityMap.channel),transmissionMapUv:Z&&f(x.transmissionMap.channel),thicknessMapUv:k&&f(x.thicknessMap.channel),alphaMapUv:fe&&f(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Te||pt),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(ze||fe),fog:!!$,useFog:x.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&Te===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ye,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:Me,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:z.filter(ve=>ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:me,decodeVideoTexture:ze&&x.map.isVideoTexture===!0&&ct.getTransfer(x.map.colorSpace)===St,decodeVideoTextureEmissive:Ge&&x.emissiveMap.isVideoTexture===!0&&ct.getTransfer(x.emissiveMap.colorSpace)===St,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Tt,flipSided:x.side===Kt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:je&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&x.extensions.multiDraw===!0||ft)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return et.vertexUv1s=l.has(1),et.vertexUv2s=l.has(2),et.vertexUv3s=l.has(3),l.clear(),et}function b(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)M.push(C),M.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(g(M,x),m(M,x),M.push(i.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function g(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function m(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let M=d[x.type],C;if(M){let R=_i[M];C=Wf.clone(R.uniforms)}else C=x.uniforms;return C}function S(x,M){let C=u.get(M);return C!==void 0?++C.usedTimes:(C=new hv(i,M,x,s),c.push(C),u.set(M,C)),C}function _(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:b,getUniforms:v,acquireProgram:S,releaseProgram:_,releaseShaderCache:T,programs:c,dispose:w}}function mv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function gv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function up(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function hp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,b,g,m){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:b,renderOrder:d.renderOrder,z:g,group:m},i[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=a(d),v.groupOrder=b,v.renderOrder=d.renderOrder,v.z=g,v.group=m),e++,v}function l(d,f,p,b,g,m,v){v.reversedDepth===!0&&(g=-g);let S=o(d,f,p,b,g,m);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):t.push(S)}function c(d,f,p,b,g,m){let v=o(d,f,p,b,g,m);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function u(d,f){t.length>1&&t.sort(d||gv),n.length>1&&n.sort(f||up),s.length>1&&s.sort(f||up)}function h(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function bv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new hp,i.set(n,[a])):s>=r.length?(a=new hp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function xv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new De};break;case"SpotLight":t={position:new L,direction:new L,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function vv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var _v=0;function yv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Sv(i){let e=new xv,t=vv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new We,a=new We;function o(c){let u=0,h=0,d=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let f=0,p=0,b=0,g=0,m=0,v=0,S=0,_=0,T=0,w=0,x=0,M=0,C=0,R=0;c.sort(yv);for(let z=0,$=c.length;z<$;z++){let D=c[z],G=D.color,H=D.intensity,V=D.distance,ne=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===is?ne=D.shadow.map.texture:ne=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=G.r*H,h+=G.g*H,d+=G.b*H;else if(D.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(D.sh.coefficients[X],H);R++}else if(D.isSunLight){let X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let te=D.shadow,K=t.get(D);K.shadowIntensity=te.intensity,K.shadowBias=te.bias,K.shadowNormalBias=te.normalBias,K.shadowRadius=te.radius,K.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),n.sunShadow[p]=K,n.sunShadowMap[p]=ne;let Me=te.getViewportCount();for(let be=0;be<Me;be++)n.sunShadowMatrix[b+be]=te.getMatrix(be),n.sunShadowCascade[b+be]=te._cascadeData[be];b+=Me,p++}n.sun[f]=X,f++}else if(D.isDirectionalLight){let X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let te=D.shadow,K=t.get(D);K.shadowIntensity=te.intensity,K.shadowBias=te.bias,K.shadowNormalBias=te.normalBias,K.shadowRadius=te.radius,K.shadowMapSize=te.mapSize,n.directionalShadow[g]=K,n.directionalShadowMap[g]=ne,n.directionalShadowMatrix[g]=D.shadow.matrix,T++}n.directional[g]=X,g++}else if(D.isSpotLight){let X=e.get(D);X.position.setFromMatrixPosition(D.matrixWorld),X.color.copy(G).multiplyScalar(H),X.distance=V,X.coneCos=Math.cos(D.angle),X.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),X.decay=D.decay,n.spot[v]=X;let te=D.shadow;if(D.map&&(n.spotLightMap[M]=D.map,M++,te.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[v]=te.matrix,D.castShadow){let K=t.get(D);K.shadowIntensity=te.intensity,K.shadowBias=te.bias,K.shadowNormalBias=te.normalBias,K.shadowRadius=te.radius,K.shadowMapSize=te.mapSize,n.spotShadow[v]=K,n.spotShadowMap[v]=ne,x++}v++}else if(D.isRectAreaLight){let X=e.get(D);X.color.copy(G).multiplyScalar(H),X.halfWidth.set(D.width*.5,0,0),X.halfHeight.set(0,D.height*.5,0),n.rectArea[S]=X,S++}else if(D.isPointLight){let X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),X.distance=D.distance,X.decay=D.decay,D.castShadow){let te=D.shadow,K=t.get(D);K.shadowIntensity=te.intensity,K.shadowBias=te.bias,K.shadowNormalBias=te.normalBias,K.shadowRadius=te.radius,K.shadowMapSize=te.mapSize,K.shadowCameraNear=te.camera.near,K.shadowCameraFar=te.camera.far,n.pointShadow[m]=K,n.pointShadowMap[m]=ne,n.pointShadowMatrix[m]=D.shadow.matrix,w++}n.point[m]=X,m++}else if(D.isHemisphereLight){let X=e.get(D);X.skyColor.copy(D.color).multiplyScalar(H),X.groundColor.copy(D.groundColor).multiplyScalar(H),n.hemi[_]=X,_++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let P=n.hash;(P.sunLength!==f||P.directionalLength!==g||P.pointLength!==m||P.spotLength!==v||P.rectAreaLength!==S||P.hemiLength!==_||P.numSunShadows!==p||P.numDirectionalShadows!==T||P.numPointShadows!==w||P.numSpotShadows!==x||P.numSpotMaps!==M||P.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=g,n.spot.length=v,n.rectArea.length=S,n.point.length=m,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-C,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,P.sunLength=f,P.directionalLength=g,P.pointLength=m,P.spotLength=v,P.rectAreaLength=S,P.hemiLength=_,P.numSunShadows=p,P.numDirectionalShadows=T,P.numPointShadows=w,P.numSpotShadows=x,P.numSpotMaps=M,P.numLightProbes=R,n.version=_v++)}function l(c,u){let h=0,d=0,f=0,p=0,b=0,g=0,m=u.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let _=c[v];if(_.isSunLight){let T=n.sun[h];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(m),h++}else if(_.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),d++}else if(_.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let T=n.rectArea[b];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),b++}else if(_.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function dp(i){let e=new Sv(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Mv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new dp(i),e.set(s,[o])):r>=a.length?(o=new dp(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Tv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Av=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,wv=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Ev=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],fp=new We,Xa=new L,uh=new L;function Rv(i,e,t){let n=new es,s=new de,r=new de,a=new yt,o=new vr,l=new ul,c={},u=t.maxTextureSize,h={[bi]:Kt,[Kt]:bi,[Tt]:Tt},d=new Ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:Tv,fragmentShader:Av}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new ht;p.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Mt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ws;let m=this.type;this.render=function(w,x,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===af&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ws);let C=i.getRenderTarget(),R=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Es),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let $=m!==this.type;$&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(G=>G.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,G=w.length;D<G;D++){let H=w[D],V=H.shadow;if(V===void 0){Ve("WebGLShadowMap:",H,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ne=V.getFrameExtents();s.multiply(ne),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ne.x),s.x=r.x*ne.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ne.y),s.y=r.y*ne.y,V.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=X,V.map===null||$===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Tr){if(H.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Cn(s.x,s.y,{format:is,type:ti,minFilter:Gt,magFilter:Gt,generateMipmaps:!1}),V.map.texture.name=H.name+".shadowMap",V.map.depthTexture=new Fi(s.x,s.y,xn),V.map.depthTexture.name=H.name+".shadowMapDepth",V.map.depthTexture.format=Di,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ut,V.map.depthTexture.magFilter=Ut}else H.isPointLight?(V.map=new Ka(s.x),V.map.depthTexture=new da(s.x,ei)):(V.map=new Cn(s.x,s.y),V.map.depthTexture=new Fi(s.x,s.y,ei)),V.map.depthTexture.name=H.name+".shadowMap",V.map.depthTexture.format=Di,this.type===ws?(V.map.depthTexture.compareFunction=X?Yu:Ju,V.map.depthTexture.minFilter=Gt,V.map.depthTexture.magFilter=Gt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ut,V.map.depthTexture.magFilter=Ut);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let te=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();H.isPointLight!==!0&&V.updateMatrices(H,M);let K=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:M.layers;for(let Me=0;Me<te;Me++){let be=V.getCamera(Me);if(H.isPointLight){let W=V.camera,xe=V.matrix,Re=H.distance||W.far;Re!==W.far&&(W.far=Re,W.updateProjectionMatrix()),Xa.setFromMatrixPosition(H.matrixWorld),W.position.copy(Xa),uh.copy(W.position),uh.add(wv[Me]),W.up.copy(Ev[Me]),W.lookAt(uh),W.updateMatrixWorld(),xe.makeTranslation(-Xa.x,-Xa.y,-Xa.z),fp.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),V._frustum.setFromProjectionMatrix(fp,W.coordinateSystem,W.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,Me),i.clear();else{Me===0&&(i.setRenderTarget(V.map),i.clear());let W=V.getViewport(Me);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),z.viewport(a)}n=V.getFrustum(Me),_(x,M,be,H,K,this.type)}V.isPointLightShadow!==!0&&this.type===Tr&&v(V,M),V.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(C,R,P)};function v(w,x){let M=e.update(b);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Cn(s.x,s.y,{format:is,type:ti}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,M,d,b,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,M,f,b,null)}function S(w,x,M,C){let R=null,P=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)R=P;else if(R=M.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let z=R.uuid,$=x.uuid,D=c[z];D===void 0&&(D={},c[z]=D);let G=D[$];G===void 0&&(G=R.clone(),D[$]=G,x.addEventListener("dispose",T)),R=G}if(R.visible=x.visible,R.wireframe=x.wireframe,C===Tr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:h[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let z=i.properties.get(R);z.light=M}return R}function _(w,x,M,C,R,P){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&P===Tr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let D=e.update(w),G=w.material;if(Array.isArray(G)){let H=D.groups;for(let V=0,ne=H.length;V<ne;V++){let X=H[V],te=G[X.materialIndex];if(te&&te.visible){let K=S(w,te,C,P);w.onBeforeShadow(i,w,x,M,D,K,X),i.renderBufferDirect(M,null,D,K,w,X),w.onAfterShadow(i,w,x,M,D,K,X)}}}else if(G.visible){let H=S(w,G,C,P);w.onBeforeShadow(i,w,x,M,D,H,null),i.renderBufferDirect(M,null,D,H,w,null),w.onAfterShadow(i,w,x,M,D,H,null)}}let $=w.children;for(let D=0,G=$.length;D<G;D++)_($[D],x,M,C,R,P)}function T(w){w.target.removeEventListener("dispose",T);for(let M in c){let C=c[M],R=w.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function Cv(i,e){function t(){let I=!1,Z=new yt,k=null,le=new yt(0,0,0,0);return{setMask:function(fe){k!==fe&&!I&&(i.colorMask(fe,fe,fe,fe),k=fe)},setLocked:function(fe){I=fe},setClear:function(fe,he,Ee,je,me){me===!0&&(fe*=je,he*=je,Ee*=je),Z.set(fe,he,Ee,je),le.equals(Z)===!1&&(i.clearColor(fe,he,Ee,je),le.copy(Z))},reset:function(){I=!1,k=null,le.set(-1,0,0,0)}}}function n(){let I=!1,Z=!1,k=null,le=null,fe=null;return{setReversed:function(he){if(Z!==he){let Ee=e.get("EXT_clip_control");he?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),Z=he;let je=fe;fe=null,this.setClear(je)}},getReversed:function(){return Z},setTest:function(he){he?ye(i.DEPTH_TEST):ke(i.DEPTH_TEST)},setMask:function(he){k!==he&&!I&&(i.depthMask(he),k=he)},setFunc:function(he){if(Z&&(he=Bf[he]),le!==he){switch(he){case qo:i.depthFunc(i.NEVER);break;case Xo:i.depthFunc(i.ALWAYS);break;case jo:i.depthFunc(i.LESS);break;case ir:i.depthFunc(i.LEQUAL);break;case Ko:i.depthFunc(i.EQUAL);break;case Jo:i.depthFunc(i.GEQUAL);break;case Yo:i.depthFunc(i.GREATER);break;case $o:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}le=he}},setLocked:function(he){I=he},setClear:function(he){fe!==he&&(fe=he,Z&&(he=1-he),i.clearDepth(he))},reset:function(){I=!1,k=null,le=null,fe=null,Z=!1}}}function s(){let I=!1,Z=null,k=null,le=null,fe=null,he=null,Ee=null,je=null,me=null;return{setTest:function(Fe){I||(Fe?ye(i.STENCIL_TEST):ke(i.STENCIL_TEST))},setMask:function(Fe){Z!==Fe&&!I&&(i.stencilMask(Fe),Z=Fe)},setFunc:function(Fe,et,ve){(k!==Fe||le!==et||fe!==ve)&&(i.stencilFunc(Fe,et,ve),k=Fe,le=et,fe=ve)},setOp:function(Fe,et,ve){(he!==Fe||Ee!==et||je!==ve)&&(i.stencilOp(Fe,et,ve),he=Fe,Ee=et,je=ve)},setLocked:function(Fe){I=Fe},setClear:function(Fe){me!==Fe&&(i.clearStencil(Fe),me=Fe)},reset:function(){I=!1,Z=null,k=null,le=null,fe=null,he=null,Ee=null,je=null,me=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],b=null,g=!1,m=null,v=null,S=null,_=null,T=null,w=null,x=null,M=new De(0,0,0),C=0,R=!1,P=null,z=null,$=null,D=null,G=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,ne=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=ne>=1):X.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=ne>=2);let te=null,K={},Me=i.getParameter(i.SCISSOR_BOX),be=i.getParameter(i.VIEWPORT),W=new yt().fromArray(Me),xe=new yt().fromArray(be);function Re(I,Z,k,le){let fe=new Uint8Array(4),he=i.createTexture();i.bindTexture(I,he),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ee=0;Ee<k;Ee++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,le,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(Z+Ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return he}let Be={};Be[i.TEXTURE_2D]=Re(i.TEXTURE_2D,i.TEXTURE_2D,1),Be[i.TEXTURE_CUBE_MAP]=Re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Be[i.TEXTURE_2D_ARRAY]=Re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Be[i.TEXTURE_3D]=Re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ye(i.DEPTH_TEST),a.setFunc(ir),Ie(!1),Te(Iu),ye(i.CULL_FACE),pe(Es);function ye(I){u[I]!==!0&&(i.enable(I),u[I]=!0)}function ke(I){u[I]!==!1&&(i.disable(I),u[I]=!1)}function ft(I,Z){return d[I]!==Z?(i.bindFramebuffer(I,Z),d[I]=Z,I===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Z),I===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Z),!0):!1}function ze(I,Z){let k=p,le=!1;if(I){k=f.get(Z),k===void 0&&(k=[],f.set(Z,k));let fe=I.textures;if(k.length!==fe.length||k[0]!==i.COLOR_ATTACHMENT0){for(let he=0,Ee=fe.length;he<Ee;he++)k[he]=i.COLOR_ATTACHMENT0+he;k.length=fe.length,le=!0}}else k[0]!==i.BACK&&(k[0]=i.BACK,le=!0);le&&i.drawBuffers(k)}function Ye(I){return b!==I?(i.useProgram(I),b=I,!0):!1}let Xe={[Rs]:i.FUNC_ADD,[of]:i.FUNC_SUBTRACT,[lf]:i.FUNC_REVERSE_SUBTRACT};Xe[cf]=i.MIN,Xe[uf]=i.MAX;let re={[hf]:i.ZERO,[_l]:i.ONE,[df]:i.SRC_COLOR,[Fu]:i.SRC_ALPHA,[xf]:i.SRC_ALPHA_SATURATE,[gf]:i.DST_COLOR,[pf]:i.DST_ALPHA,[ff]:i.ONE_MINUS_SRC_COLOR,[Ua]:i.ONE_MINUS_SRC_ALPHA,[bf]:i.ONE_MINUS_DST_COLOR,[mf]:i.ONE_MINUS_DST_ALPHA,[vf]:i.CONSTANT_COLOR,[_f]:i.ONE_MINUS_CONSTANT_COLOR,[yf]:i.CONSTANT_ALPHA,[Sf]:i.ONE_MINUS_CONSTANT_ALPHA};function pe(I,Z,k,le,fe,he,Ee,je,me,Fe){if(I===Es){g===!0&&(ke(i.BLEND),g=!1);return}if(g===!1&&(ye(i.BLEND),g=!0),I!==vl){if(I!==m||Fe!==R){if((v!==Rs||T!==Rs)&&(i.blendEquation(i.FUNC_ADD),v=Rs,T=Rs),Fe)switch(I){case Ar:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pu:i.blendFunc(i.ONE,i.ONE);break;case Lu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Du:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Je("WebGLState: Invalid blending: ",I);break}else switch(I){case Ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Lu:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Du:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",I);break}S=null,_=null,w=null,x=null,M.set(0,0,0),C=0,m=I,R=Fe}return}fe=fe||Z,he=he||k,Ee=Ee||le,(Z!==v||fe!==T)&&(i.blendEquationSeparate(Xe[Z],Xe[fe]),v=Z,T=fe),(k!==S||le!==_||he!==w||Ee!==x)&&(i.blendFuncSeparate(re[k],re[le],re[he],re[Ee]),S=k,_=le,w=he,x=Ee),(je.equals(M)===!1||me!==C)&&(i.blendColor(je.r,je.g,je.b,me),M.copy(je),C=me),m=I,R=!1}function ge(I,Z){I.side===Tt?ke(i.CULL_FACE):ye(i.CULL_FACE);let k=I.side===Kt;Z&&(k=!k),Ie(k),I.blending===Ar&&I.transparent===!1?pe(Es):pe(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let le=I.stencilWrite;o.setTest(le),le&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ge(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ye(i.SAMPLE_ALPHA_TO_COVERAGE):ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(I){P!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),P=I)}function Te(I){I!==sf?(ye(i.CULL_FACE),I!==z&&(I===Iu?i.cullFace(i.BACK):I===rf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ke(i.CULL_FACE),z=I}function $e(I){I!==$&&(V&&i.lineWidth(I),$=I)}function Ge(I,Z,k){I?(ye(i.POLYGON_OFFSET_FILL),(D!==Z||G!==k)&&(D=Z,G=k,a.getReversed()&&(Z=-Z,k=-k),i.polygonOffset(Z,k))):ke(i.POLYGON_OFFSET_FILL)}function rt(I){I?ye(i.SCISSOR_TEST):ke(i.SCISSOR_TEST)}function lt(I){I===void 0&&(I=i.TEXTURE0+H-1),te!==I&&(i.activeTexture(I),te=I)}function pt(I,Z,k){k===void 0&&(te===null?k=i.TEXTURE0+H-1:k=te);let le=K[k];le===void 0&&(le={type:void 0,texture:void 0},K[k]=le),(le.type!==I||le.texture!==Z)&&(te!==k&&(i.activeTexture(k),te=k),i.bindTexture(I,Z||Be[I]),le.type=I,le.texture=Z)}function O(){let I=K[te];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Lt(){try{i.compressedTexImage2D(...arguments)}catch(I){Je("WebGLState:",I)}}function st(){try{i.compressedTexImage3D(...arguments)}catch(I){Je("WebGLState:",I)}}function B(){try{i.texSubImage2D(...arguments)}catch(I){Je("WebGLState:",I)}}function U(){try{i.texSubImage3D(...arguments)}catch(I){Je("WebGLState:",I)}}function oe(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Je("WebGLState:",I)}}function ue(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Je("WebGLState:",I)}}function _e(){try{i.texStorage2D(...arguments)}catch(I){Je("WebGLState:",I)}}function E(){try{i.texStorage3D(...arguments)}catch(I){Je("WebGLState:",I)}}function y(){try{i.texImage2D(...arguments)}catch(I){Je("WebGLState:",I)}}function F(){try{i.texImage3D(...arguments)}catch(I){Je("WebGLState:",I)}}function ie(I){return h[I]!==void 0?h[I]:i.getParameter(I)}function Q(I,Z){h[I]!==Z&&(i.pixelStorei(I,Z),h[I]=Z)}function ae(I){W.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),W.copy(I))}function ce(I){xe.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),xe.copy(I))}function q(I,Z){let k=c.get(Z);k===void 0&&(k=new WeakMap,c.set(Z,k));let le=k.get(I);le===void 0&&(le=i.getUniformBlockIndex(Z,I.name),i.uniformBlockBinding(Z,le,le),k.set(I,le))}function Y(I,Z,k){let fe=c.get(Z).get(I);l[fe]!==k&&(i.bindBufferBase(i.UNIFORM_BUFFER,fe,k),l[fe]=k)}function se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},te=null,K={},d={},l={},f=new WeakMap,p=[],b=null,g=!1,m=null,v=null,S=null,_=null,T=null,w=null,x=null,M=new De(0,0,0),C=0,R=!1,P=null,z=null,$=null,D=null,G=null,W.set(0,0,i.canvas.width,i.canvas.height),xe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ye,disable:ke,bindFramebuffer:ft,drawBuffers:ze,useProgram:Ye,setBlending:pe,setMaterial:ge,setFlipSided:Ie,setCullFace:Te,setLineWidth:$e,setPolygonOffset:Ge,setScissorTest:rt,activeTexture:lt,bindTexture:pt,unbindTexture:O,compressedTexImage2D:Lt,compressedTexImage3D:st,texImage2D:y,texImage3D:F,pixelStorei:Q,getParameter:ie,updateUBOMapping:q,uniformBlockBinding:Y,texStorage2D:_e,texStorage3D:E,texSubImage2D:B,texSubImage3D:U,compressedTexSubImage2D:oe,compressedTexSubImage3D:ue,scissor:ae,viewport:ce,reset:se}}function Iv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,u=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,b=new FinalizationRegistry(E=>p.delete(E)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,y){return g?new OffscreenCanvas(E,y):ar("canvas")}function v(E,y,F){let ie=1,Q=_e(E);if((Q.width>F||Q.height>F)&&(ie=F/Math.max(Q.width,Q.height)),ie<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ae=Math.floor(ie*Q.width),ce=Math.floor(ie*Q.height);d===void 0&&(d=m(ae,ce));let q=y?m(ae,ce):d;return q.width=ae,q.height=ce,q.getContext("2d").drawImage(E,0,0,ae,ce),Ve("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ae+"x"+ce+")."),q}else return"data"in E&&Ve("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),E;return E}function S(E){return E.generateMipmaps}function _(E){i.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(E,y,F,ie,Q,ae=!1){if(E!==null){if(i[E]!==void 0)return i[E];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ce;ie&&(ce=e.get("EXT_texture_norm16"),ce||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=y;if(y===i.RED&&(F===i.FLOAT&&(q=i.R32F),F===i.HALF_FLOAT&&(q=i.R16F),F===i.UNSIGNED_BYTE&&(q=i.R8),F===i.UNSIGNED_SHORT&&ce&&(q=ce.R16_EXT),F===i.SHORT&&ce&&(q=ce.R16_SNORM_EXT)),y===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.R8UI),F===i.UNSIGNED_SHORT&&(q=i.R16UI),F===i.UNSIGNED_INT&&(q=i.R32UI),F===i.BYTE&&(q=i.R8I),F===i.SHORT&&(q=i.R16I),F===i.INT&&(q=i.R32I)),y===i.RG&&(F===i.FLOAT&&(q=i.RG32F),F===i.HALF_FLOAT&&(q=i.RG16F),F===i.UNSIGNED_BYTE&&(q=i.RG8),F===i.UNSIGNED_SHORT&&ce&&(q=ce.RG16_EXT),F===i.SHORT&&ce&&(q=ce.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RG8UI),F===i.UNSIGNED_SHORT&&(q=i.RG16UI),F===i.UNSIGNED_INT&&(q=i.RG32UI),F===i.BYTE&&(q=i.RG8I),F===i.SHORT&&(q=i.RG16I),F===i.INT&&(q=i.RG32I)),y===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RGB8UI),F===i.UNSIGNED_SHORT&&(q=i.RGB16UI),F===i.UNSIGNED_INT&&(q=i.RGB32UI),F===i.BYTE&&(q=i.RGB8I),F===i.SHORT&&(q=i.RGB16I),F===i.INT&&(q=i.RGB32I)),y===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),F===i.UNSIGNED_INT&&(q=i.RGBA32UI),F===i.BYTE&&(q=i.RGBA8I),F===i.SHORT&&(q=i.RGBA16I),F===i.INT&&(q=i.RGBA32I)),y===i.RGB&&(F===i.UNSIGNED_SHORT&&ce&&(q=ce.RGB16_EXT),F===i.SHORT&&ce&&(q=ce.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),y===i.RGBA){let Y=ae?ta:ct.getTransfer(Q);F===i.FLOAT&&(q=i.RGBA32F),F===i.HALF_FLOAT&&(q=i.RGBA16F),F===i.UNSIGNED_BYTE&&(q=Y===St?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&ce&&(q=ce.RGBA16_EXT),F===i.SHORT&&ce&&(q=ce.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function x(E,y){let F;return E?y===null||y===ei||y===Ps?F=i.DEPTH24_STENCIL8:y===xn?F=i.DEPTH32F_STENCIL8:y===Rr&&(F=i.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ei||y===Ps?F=i.DEPTH_COMPONENT24:y===xn?F=i.DEPTH_COMPONENT32F:y===Rr&&(F=i.DEPTH_COMPONENT16),F}function M(E,y){return S(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ut&&E.minFilter!==Gt?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function C(E){let y=new WeakRef(E);n.get(E).__ref=y,p.add(y),b.register(E,y,y)}function R(E){let y=n.get(E).__ref;y!==void 0&&(p.delete(y),b.unregister(y))}function P(E){$(E.target)}function z(E){D(E.target)}function $(E){E.removeEventListener("dispose",P),R(E),H(E),E.isVideoTexture&&u.delete(E),E.isHTMLTexture&&h.delete(E)}function D(E){E.removeEventListener("dispose",z),R(E),ne(E)}function G(){for(let E of p){let y=E.deref();y!==void 0&&(y.isRenderTarget===!0?D(y):$(y))}p.clear(),h.clear()}function H(E){let y=n.get(E);if(y.__webglInit===void 0)return;let F=E.source,ie=f.get(F);if(ie){let Q=ie[y.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&V(E),Object.keys(ie).length===0&&f.delete(F)}n.remove(E)}function V(E){let y=n.get(E);i.deleteTexture(y.__webglTexture);let F=E.source,ie=f.get(F);delete ie[y.__cacheKey],a.memory.textures--}function ne(E){let y=n.get(E);y.__depthDisposeCallback&&y.__depthDisposeCallback();let F=E.depthTexture;if(F&&F.renderTarget===E&&$(F),E.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(y.__webglFramebuffer[Q]))for(let ae=0;ae<y.__webglFramebuffer[Q].length;ae++)i.deleteFramebuffer(y.__webglFramebuffer[Q][ae]);else i.deleteFramebuffer(y.__webglFramebuffer[Q]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[Q])}else{if(Array.isArray(y.__webglFramebuffer))for(let Q=0;Q<y.__webglFramebuffer.length;Q++)i.deleteFramebuffer(y.__webglFramebuffer[Q]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Q=0;Q<y.__webglColorRenderbuffer.length;Q++)y.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[Q]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let ie=E.textures;for(let Q=0,ae=ie.length;Q<ae;Q++){let ce=n.get(ie[Q]);ce.__webglTexture&&(i.deleteTexture(ce.__webglTexture),a.memory.textures--),n.remove(ie[Q])}n.remove(E)}let X=0;function te(){X=0}function K(){return X}function Me(E){X=E}function be(){let E=X;return E>=s.maxTextures&&Ve("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,E}function W(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.mipmapsAutoUpdate),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function xe(E,y){let F=n.get(E);if(E.isVideoTexture&&oe(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&F.__version!==E.version){let ie=E.image;if(ie===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(F,E,y);return}}else E.isExternalTexture&&(F.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+y)}function Re(E,y){let F=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){ge(F,E,y);return}else E.isExternalTexture&&(F.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+y)}function Be(E,y){let F=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){ge(F,E,y);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+y)}function ye(E,y){let F=n.get(E);if(E.version>0&&F.__version!==E.version){Ie(F,E,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+y)}let ke={[ci]:i.REPEAT,[Un]:i.CLAMP_TO_EDGE,[sr]:i.MIRRORED_REPEAT},ft={[Ut]:i.NEAREST,[Tl]:i.NEAREST_MIPMAP_NEAREST,[Is]:i.NEAREST_MIPMAP_LINEAR,[Gt]:i.LINEAR,[Er]:i.LINEAR_MIPMAP_NEAREST,[Gn]:i.LINEAR_MIPMAP_LINEAR},ze={[If]:i.NEVER,[$u]:i.ALWAYS,[Pf]:i.LESS,[Ju]:i.LEQUAL,[Lf]:i.EQUAL,[Yu]:i.GEQUAL,[Df]:i.GREATER,[Ff]:i.NOTEQUAL};function Ye(E,y){if(y.type===xn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Gt||y.magFilter===Er||y.magFilter===Is||y.magFilter===Gn||y.minFilter===Gt||y.minFilter===Er||y.minFilter===Is||y.minFilter===Gn)&&Ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,ke[y.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,ke[y.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,ke[y.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,ft[y.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,ft[y.minFilter]),y.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,ze[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ut||y.minFilter!==Is&&y.minFilter!==Gn||y.type===xn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Xe(E,y){let F=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",P),C(y));let ie=y.source,Q=f.get(ie);Q===void 0&&(Q={},f.set(ie,Q));let ae=W(y);if(ae!==E.__cacheKey){Q[ae]===void 0&&(Q[ae]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),Q[ae].usedTimes++;let ce=Q[E.__cacheKey];ce!==void 0&&(Q[E.__cacheKey].usedTimes--,ce.usedTimes===0&&V(y)),E.__cacheKey=ae,E.__webglTexture=Q[ae].texture}return F}function re(E,y,F){return Math.floor(Math.floor(E/F)/y)}function pe(E,y,F,ie){let ae=E.updateRanges;if(ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,F,ie,y.data);else{ae.sort((I,Z)=>I.start-Z.start);let ce=0;for(let I=1;I<ae.length;I++){let Z=ae[ce],k=ae[I],le=Z.start+Z.count,fe=re(k.start,y.width,4),he=re(Z.start,y.width,4);k.start<=le+1&&fe===he&&re(k.start+k.count-1,y.width,4)===fe?Z.count=Math.max(Z.count,k.start+k.count-Z.start):(++ce,ae[ce]=k)}ae.length=ce+1;let q=t.getParameter(i.UNPACK_ROW_LENGTH),Y=t.getParameter(i.UNPACK_SKIP_PIXELS),se=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let I=0,Z=ae.length;I<Z;I++){let k=ae[I],le=Math.floor(k.start/4),fe=Math.ceil(k.count/4),he=le%y.width,Ee=Math.floor(le/y.width),je=fe,me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,he),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(i.TEXTURE_2D,0,he,Ee,je,me,F,ie,y.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(i.UNPACK_SKIP_ROWS,se)}}function ge(E,y,F){let ie=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ie=i.TEXTURE_3D);let Q=Xe(E,y),ae=y.source;t.bindTexture(ie,E.__webglTexture,i.TEXTURE0+F);let ce=n.get(ae);if(ae.version!==ce.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let me=ct.getPrimaries(ct.workingColorSpace),Fe=y.colorSpace===Gi?null:ct.getPrimaries(y.colorSpace),et=y.colorSpace===Gi||me===Fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let Y=v(y.image,!1,s.maxTextureSize);Y=ue(y,Y);let se=r.convert(y.format,y.colorSpace),I=r.convert(y.type),Z=w(y.internalFormat,se,I,y.normalized,y.colorSpace,y.isVideoTexture);Ye(ie,y);let k,le=y.mipmaps,fe=y.isVideoTexture!==!0,he=ce.__version===void 0||Q===!0,Ee=ae.dataReady,je=M(y,Y);if(y.isDepthTexture)Z=x(y.format===zi,y.type),he&&(fe?t.texStorage2D(i.TEXTURE_2D,1,Z,Y.width,Y.height):t.texImage2D(i.TEXTURE_2D,0,Z,Y.width,Y.height,0,se,I,null));else if(y.isDataTexture)if(le.length>0){fe&&he&&t.texStorage2D(i.TEXTURE_2D,je,Z,le[0].width,le[0].height);for(let me=0,Fe=le.length;me<Fe;me++)k=le[me],fe?Ee&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,k.width,k.height,se,I,k.data):t.texImage2D(i.TEXTURE_2D,me,Z,k.width,k.height,0,se,I,k.data);y.generateMipmaps=!1}else fe?(he&&t.texStorage2D(i.TEXTURE_2D,je,Z,Y.width,Y.height),Ee&&pe(y,Y,se,I)):t.texImage2D(i.TEXTURE_2D,0,Z,Y.width,Y.height,0,se,I,Y.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){fe&&he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,Z,le[0].width,le[0].height,Y.depth);for(let me=0,Fe=le.length;me<Fe;me++)if(k=le[me],y.format!==Hn)if(se!==null)if(fe){if(Ee)if(y.layerUpdates.size>0){let et=lh(k.width,k.height,y.format,y.type);for(let ve of y.layerUpdates){let at=k.data.subarray(ve*et/k.data.BYTES_PER_ELEMENT,(ve+1)*et/k.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,ve,k.width,k.height,1,se,at)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,k.width,k.height,Y.depth,se,k.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,Z,k.width,k.height,Y.depth,0,k.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?Ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,k.width,k.height,Y.depth,se,I,k.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,Z,k.width,k.height,Y.depth,0,se,I,k.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{fe&&he&&t.texStorage2D(i.TEXTURE_2D,je,Z,le[0].width,le[0].height);for(let me=0,Fe=le.length;me<Fe;me++)k=le[me],y.format!==Hn?se!==null?fe?Ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,k.width,k.height,se,k.data):t.compressedTexImage2D(i.TEXTURE_2D,me,Z,k.width,k.height,0,k.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Ee&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,k.width,k.height,se,I,k.data):t.texImage2D(i.TEXTURE_2D,me,Z,k.width,k.height,0,se,I,k.data)}else if(y.isDataArrayTexture)if(fe){if(he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,Z,Y.width,Y.height,Y.depth),Ee)if(y.layerUpdates.size>0){let me=lh(Y.width,Y.height,y.format,y.type);for(let Fe of y.layerUpdates){let et=Y.data.subarray(Fe*me/Y.data.BYTES_PER_ELEMENT,(Fe+1)*me/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Fe,Y.width,Y.height,1,se,I,et)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,se,I,Y.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Z,Y.width,Y.height,Y.depth,0,se,I,Y.data);else if(y.isData3DTexture)fe?(he&&t.texStorage3D(i.TEXTURE_3D,je,Z,Y.width,Y.height,Y.depth),Ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,se,I,Y.data)):t.texImage3D(i.TEXTURE_3D,0,Z,Y.width,Y.height,Y.depth,0,se,I,Y.data);else if(y.isFramebufferTexture){if(he)if(fe)t.texStorage2D(i.TEXTURE_2D,je,Z,Y.width,Y.height);else{let me=Y.width,Fe=Y.height;for(let et=0;et<je;et++)t.texImage2D(i.TEXTURE_2D,et,Z,me,Fe,0,se,I,null),me>>=1,Fe>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in i){let me=i.canvas;if(me.hasAttribute("layoutsubtree")||me.setAttribute("layoutsubtree","true"),Y.parentNode!==me){me.appendChild(Y),h.add(y),me.onpaint=Fe=>{let et=Fe.changedElements;for(let ve of h)et.includes(ve.image)&&(ve.needsUpdate=!0)},me.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Y);else{let et=i.RGBA,ve=i.RGBA,at=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,et,ve,at,Y)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(le.length>0){if(fe&&he){let me=_e(le[0]);t.texStorage2D(i.TEXTURE_2D,je,Z,me.width,me.height)}for(let me=0,Fe=le.length;me<Fe;me++)k=le[me],fe?Ee&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,se,I,k):t.texImage2D(i.TEXTURE_2D,me,Z,se,I,k);y.generateMipmaps=!1}else if(fe){if(he){let me=_e(Y);t.texStorage2D(i.TEXTURE_2D,je,Z,me.width,me.height)}Ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,se,I,Y)}else t.texImage2D(i.TEXTURE_2D,0,Z,se,I,Y);S(y)&&y.mipmapsAutoUpdate===!0&&_(ie),ce.__version=ae.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function Ie(E,y,F){if(y.image.length!==6)return;let ie=Xe(E,y),Q=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+F);let ae=n.get(Q);if(Q.version!==ae.__version||ie===!0){t.activeTexture(i.TEXTURE0+F);let ce=ct.getPrimaries(ct.workingColorSpace),q=y.colorSpace===Gi?null:ct.getPrimaries(y.colorSpace),Y=y.colorSpace===Gi||ce===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let se=y.isCompressedTexture||y.image[0].isCompressedTexture,I=y.image[0]&&y.image[0].isDataTexture,Z=[];for(let ve=0;ve<6;ve++)!se&&!I?Z[ve]=v(y.image[ve],!0,s.maxCubemapSize):Z[ve]=I?y.image[ve].image:y.image[ve],Z[ve]=ue(y,Z[ve]);let k=Z[0],le=r.convert(y.format,y.colorSpace),fe=r.convert(y.type),he=w(y.internalFormat,le,fe,y.normalized,y.colorSpace),Ee=y.isVideoTexture!==!0,je=ae.__version===void 0||ie===!0,me=Q.dataReady,Fe=M(y,k);Ye(i.TEXTURE_CUBE_MAP,y);let et;if(y.isDepthTexture){if(he=x(y.format===zi,y.type),je)if(Ee)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,he,k.width,k.height);else for(let ve=0;ve<6;ve++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,he,k.width,k.height,0,le,fe,null)}else if(se){Ee&&je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,he,k.width,k.height);for(let ve=0;ve<6;ve++){et=Z[ve].mipmaps;for(let at=0;at<et.length;at++){let Dt=et[at];y.format!==Hn?le!==null?Ee?me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,at,0,0,Dt.width,Dt.height,le,Dt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,at,he,Dt.width,Dt.height,0,Dt.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,at,0,0,Dt.width,Dt.height,le,fe,Dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,at,he,Dt.width,Dt.height,0,le,fe,Dt.data)}}}else{if(et=y.mipmaps,Ee&&je){et.length>0&&Fe++;let ve=_e(Z[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,he,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(I){Ee?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Z[ve].width,Z[ve].height,le,fe,Z[ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,he,Z[ve].width,Z[ve].height,0,le,fe,Z[ve].data);for(let at=0;at<et.length;at++){let si=et[at].image[ve].image;Ee?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,at+1,0,0,si.width,si.height,le,fe,si.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,at+1,he,si.width,si.height,0,le,fe,si.data)}}else{Ee?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,le,fe,Z[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,he,le,fe,Z[ve]);for(let at=0;at<et.length;at++){let Dt=et[at];Ee?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,at+1,0,0,le,fe,Dt.image[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,at+1,he,le,fe,Dt.image[ve])}}}S(y)&&y.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),ae.__version=Q.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function Te(E,y,F,ie,Q,ae){let ce=r.convert(F.format,F.colorSpace),q=r.convert(F.type),Y=w(F.internalFormat,ce,q,F.normalized,F.colorSpace),se=n.get(y),I=n.get(F);if(I.__renderTarget=y,!se.__hasExternalTextures){let Z=Math.max(1,y.width>>ae),k=Math.max(1,y.height>>ae);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,ae,Y,Z,k,y.depth,0,ce,q,null):t.texImage2D(Q,ae,Y,Z,k,0,ce,q,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),U(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,Q,I.__webglTexture,0,B(y)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,Q,I.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function $e(E,y,F){if(i.bindRenderbuffer(i.RENDERBUFFER,E),y.depthBuffer){let ie=y.depthTexture,Q=ie&&ie.isDepthTexture?ie.type:null,ae=x(y.stencilBuffer,Q),ce=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;U(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,B(y),ae,y.width,y.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,B(y),ae,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ae,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,E)}else{let ie=y.textures;for(let Q=0;Q<ie.length;Q++){let ae=ie[Q],ce=r.convert(ae.format,ae.colorSpace),q=r.convert(ae.type),Y=w(ae.internalFormat,ce,q,ae.normalized,ae.colorSpace);U(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,B(y),Y,y.width,y.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,B(y),Y,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Y,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ge(E,y,F){let ie=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(y.depthTexture);Q.__renderTarget=y;let ae=ie?y.depthTexture.image[0]:y.depthTexture.image;(!Q.__webglTexture||ae.width!==y.width||ae.height!==y.height)&&(ae.width=y.width,ae.height=y.height,y.depthTexture.needsUpdate=!0),ie?ye(y.depthTexture,0):xe(y.depthTexture,0);let ce=Q.__webglTexture,q=B(y),Y=ie?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,se=y.depthTexture.format===zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===Di)U(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,Y,ce,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,se,Y,ce,0);else if(y.depthTexture.format===zi)U(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,Y,ce,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,se,Y,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rt(E){let y=n.get(E),F=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let ie=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ie){let Q=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ie.removeEventListener("dispose",Q)};ie.addEventListener("dispose",Q),y.__depthDisposeCallback=Q}y.__boundDepthTexture=ie}if(E.depthTexture&&!y.__autoAllocateDepthBuffer)if(F)for(let ie=0;ie<6;ie++)Ge(y.__webglFramebuffer[ie],E,ie);else E.texture.mipmaps.length>0?Ge(y.__webglFramebuffer[0],E,0):Ge(y.__webglFramebuffer,E,0);else if(F){y.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[ie]),y.__webglDepthbuffer[ie]===void 0)y.__webglDepthbuffer[ie]=i.createRenderbuffer(),$e(y.__webglDepthbuffer[ie],E,!1);else{let Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=y.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ae)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),$e(y.__webglDepthbuffer,E,!1);else{let Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(E,y,F){let ie=n.get(E);y!==void 0&&Te(ie.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&rt(E)}function pt(E){let y=E.texture,F=n.get(E),ie=n.get(y);E.addEventListener("dispose",z),C(E);let Q=E.textures,ae=E.isWebGLCubeRenderTarget===!0,ce=Q.length>1;if(ce||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=y.version,a.memory.textures++),ae){F.__webglFramebuffer=[];for(let q=0;q<6;q++)if(y.mipmaps.length>0){F.__webglFramebuffer[q]=[];for(let Y=0;Y<y.mipmaps.length;Y++)F.__webglFramebuffer[q][Y]=i.createFramebuffer()}else F.__webglFramebuffer[q]=i.createFramebuffer()}else{if(y.mipmaps.length>0){F.__webglFramebuffer=[];for(let q=0;q<y.mipmaps.length;q++)F.__webglFramebuffer[q]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(ce)for(let q=0,Y=Q.length;q<Y;q++){let se=n.get(Q[q]);se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&U(E)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let q=0;q<Q.length;q++){let Y=Q[q];F.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[q]);let se=r.convert(Y.format,Y.colorSpace),I=r.convert(Y.type),Z=w(Y.internalFormat,se,I,Y.normalized,Y.colorSpace,E.isXRRenderTarget===!0),k=B(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,k,Z,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,F.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),$e(F.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,y);for(let q=0;q<6;q++)if(y.mipmaps.length>0)for(let Y=0;Y<y.mipmaps.length;Y++)Te(F.__webglFramebuffer[q][Y],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,Y);else Te(F.__webglFramebuffer[q],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);S(y)?_(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(ce){for(let q=0,Y=Q.length;q<Y;q++){let se=Q[q],I=n.get(se),Z=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Z=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,I.__webglTexture),Ye(Z,se),Te(F.__webglFramebuffer,E,se,i.COLOR_ATTACHMENT0+q,Z,0),S(se)&&_(Z)}t.unbindTexture()}else{let q=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(q=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(q,ie.__webglTexture),Ye(q,y),y.mipmaps.length>0)for(let Y=0;Y<y.mipmaps.length;Y++)Te(F.__webglFramebuffer[Y],E,y,i.COLOR_ATTACHMENT0,q,Y);else Te(F.__webglFramebuffer,E,y,i.COLOR_ATTACHMENT0,q,0);S(y)?_(q):y.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&rt(E)}function O(E){let y=E.textures;for(let F=0,ie=y.length;F<ie;F++){let Q=y[F];if(S(Q)&&Q.mipmapsAutoUpdate===!0){let ae=T(E),ce=n.get(Q).__webglTexture;t.bindTexture(ae,ce),_(ae),t.unbindTexture()}}}let Lt=[];function st(E){if(E.samples>0){if(U(E)===!1){let y=E.textures,F=E.width,ie=E.height,Q=i.COLOR_BUFFER_BIT,ae=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=n.get(E),q=y.length>1;if(q)for(let se=0;se<y.length;se++)t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let se=0;se<y.length;se++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ce.__webglColorRenderbuffer[se]);let I=n.get(y[se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,F,ie,0,0,F,ie,Q,i.NEAREST),l===!0&&(Lt.length=0,Lt.push(i.COLOR_ATTACHMENT0+se),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Lt.push(ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Lt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let se=0;se<y.length;se++){t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,ce.__webglColorRenderbuffer[se]);let I=n.get(y[se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.TEXTURE_2D,I,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function B(E){return Math.min(s.maxSamples,E.samples)}function U(E){let y=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function oe(E){let y=a.render.frame;u.get(E)!==y&&(u.set(E,y),E.update())}function ue(E,y){let F=E.colorSpace,ie=E.format,Q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||F!==mn&&F!==Gi&&(ct.getTransfer(F)===St?(ie!==Hn||Q!==Tn)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",F)),y}function _e(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=be,this.resetTextureUnits=te,this.getTextureUnits=K,this.setTextureUnits=Me,this.setTexture2D=xe,this.setTexture2DArray=Re,this.setTexture3D=Be,this.setTextureCube=ye,this.rebindTextures=lt,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=U,this.dispose=G}function Pv(i,e){function t(n,s=Gi){let r,a=ct.getTransfer(s);if(n===Tn)return i.UNSIGNED_BYTE;if(n===wl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===El)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hu)return i.BYTE;if(n===Vu)return i.SHORT;if(n===Rr)return i.UNSIGNED_SHORT;if(n===Al)return i.INT;if(n===ei)return i.UNSIGNED_INT;if(n===xn)return i.FLOAT;if(n===ti)return i.HALF_FLOAT;if(n===Xu)return i.ALPHA;if(n===ju)return i.RGB;if(n===Hn)return i.RGBA;if(n===Di)return i.DEPTH_COMPONENT;if(n===zi)return i.DEPTH_STENCIL;if(n===Cr)return i.RED;if(n===Rl)return i.RED_INTEGER;if(n===is)return i.RG;if(n===Cl)return i.RG_INTEGER;if(n===Il)return i.RGBA_INTEGER;if(n===Ba||n===ka||n===za||n===Ga)if(a===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pl||n===Ll||n===Dl||n===Fl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nl||n===Ul||n===Ol||n===Bl||n===kl||n===Ha||n===zl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Nl||n===Ul)return a===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ol)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Bl)return r.COMPRESSED_R11_EAC;if(n===kl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ha)return r.COMPRESSED_RG11_EAC;if(n===zl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Gl||n===Hl||n===Vl||n===Wl||n===ql||n===Xl||n===jl||n===Kl||n===Jl||n===Yl||n===$l||n===Zl||n===Ql||n===ec)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Gl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ql)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Kl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$l)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ql)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ec)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tc||n===nc||n===ic)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===tc)return a===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ic)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sc||n===rc||n===Va||n===ac)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===sc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ac)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Lv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dv=`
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

}`,bh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new fa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ht({vertexShader:Lv,fragmentShader:Dv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xh=class extends ui{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,b=typeof XRWebGLBinding<"u",g=new bh,m={},v=t.getContextAttributes(),S=null,_=null,T=[],w=[],x=new de,M=null,C=null,R=new jt;R.viewport=new yt;let P=new jt;P.viewport=new yt;let z=[R,P],$=new xl,D=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let xe=T[W];return xe===void 0&&(xe=new cr,T[W]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(W){let xe=T[W];return xe===void 0&&(xe=new cr,T[W]=xe),xe.getGripSpace()},this.getHand=function(W){let xe=T[W];return xe===void 0&&(xe=new cr,T[W]=xe),xe.getHandSpace()};function H(W){let xe=w.indexOf(W.inputSource);if(xe===-1)return;let Re=T[xe];Re!==void 0&&(Re.update(W.inputSource,W.frame,c||a),Re.dispatchEvent({type:W.type,data:W.inputSource}))}function V(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",ne);for(let W=0;W<T.length;W++){let xe=w[W];xe!==null&&(w[W]=null,T[W].disconnect(xe))}D=null,G=null,g.reset();for(let W in m)delete m[W];if(e.setRenderTarget(S),f=null,d=null,h=null,s=null,_=null,be.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),C!==null){let W=C.camera;W.fov=C.fov,W.zoom=C.zoom,W.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&b&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",V),s.addEventListener("inputsourceschange",ne),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Be=null,ye=null;v.depth&&(ye=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=v.stencil?zi:Di,Be=v.stencil?Ps:ei);let ke={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(ke),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Cn(d.textureWidth,d.textureHeight,{format:Hn,type:Tn,depthTexture:new Fi(d.textureWidth,d.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Re={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Re),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Cn(f.framebufferWidth,f.framebufferHeight,{format:Hn,type:Tn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),be.setContext(s),be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ne(W){for(let xe=0;xe<W.removed.length;xe++){let Re=W.removed[xe],Be=w.indexOf(Re);Be>=0&&(w[Be]=null,T[Be].disconnect(Re))}for(let xe=0;xe<W.added.length;xe++){let Re=W.added[xe],Be=w.indexOf(Re);if(Be===-1){for(let ke=0;ke<T.length;ke++)if(ke>=w.length){w.push(Re),Be=ke;break}else if(w[ke]===null){w[ke]=Re,Be=ke;break}if(Be===-1)break}let ye=T[Be];ye&&ye.connect(Re)}}function X(W,xe){xe===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(xe.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let xe=W.near,Re=W.far;g.texture!==null&&(g.depthNear>0&&(xe=g.depthNear),g.depthFar>0&&(Re=g.depthFar)),$.near=P.near=R.near=xe,$.far=P.far=R.far=Re,(D!==$.near||G!==$.far)&&(s.updateRenderState({depthNear:$.near,depthFar:$.far}),D=$.near,G=$.far),$.layers.mask=W.layers.mask|6,R.layers.mask=$.layers.mask&-5,P.layers.mask=$.layers.mask&-3;let Be=W.parent,ye=$.cameras;X($,Be);for(let ke=0;ke<ye.length;ke++)X(ye[ke],Be);$.projectionMatrix.copy(R.projectionMatrix),$.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&W.isPerspectiveCamera&&(C={camera:W,fov:W.fov,zoom:W.zoom}),te(W,$,Be)};function te(W,xe,Re){Re===null?W.matrix.copy(xe.matrixWorld):(W.matrix.copy(Re.matrixWorld),W.matrix.invert(),W.matrix.multiply(xe.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(xe.projectionMatrix),W.projectionMatrixInverse.copy(xe.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=gs*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh($)},this.getCameraTexture=function(W){return m[W]};let K=null;function Me(W,xe){if(u=xe.getViewerPose(c||a),p=xe,u!==null){let Re=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Be=!1;Re.length!==$.cameras.length&&($.cameras.length=0,Be=!0);for(let ze=0;ze<Re.length;ze++){let Ye=Re[ze],Xe=null;if(f!==null)Xe=f.getViewport(Ye);else{let pe=h.getViewSubImage(d,Ye);Xe=pe.viewport,ze===0&&(e.setRenderTargetTextures(_,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(_))}let re=z[ze];re===void 0&&(re=new jt,re.layers.enable(ze),re.viewport=new yt,z[ze]=re),re.matrix.fromArray(Ye.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(Ye.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),ze===0&&($.matrix.copy(re.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),Be===!0&&$.cameras.push(re)}let ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){h=n.getBinding();let ze=h.getDepthInformation(Re[0]);ze&&ze.isValid&&ze.texture&&g.init(ze,s.renderState)}if(ye&&ye.includes("camera-access")&&b){e.state.unbindTexture(),h=n.getBinding();for(let ze=0;ze<Re.length;ze++){let Ye=Re[ze].camera;if(Ye){let Xe=m[Ye];Xe||(Xe=new fa,m[Ye]=Xe);let re=h.getCameraImage(Ye);Xe.sourceTexture=re}}}}for(let Re=0;Re<T.length;Re++){let Be=w[Re],ye=T[Re];Be!==null&&ye!==void 0&&ye.update(Be,xe,c||a)}K&&K(W,xe),xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xe}),p=null}let be=new pp;be.setAnimationLoop(Me),this.setAnimationLoop=function(W){K=W},this.dispose=function(){}}},Fv=new We,Tp=new Qe;Tp.set(-1,0,0,0,1,0,0,0,1);function Nv(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,rh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,S,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),b(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,S):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Kt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Kt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),S=v.envMap,_=v.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(Fv.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Tp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=S*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Kt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function b(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Uv(i,e,t,n){let s={},r={};function a(v,S){let _=S.program;n.uniformBlockBinding(v,_,s[v.id])}function o(v,S){let _=s[v.id];_===void 0&&(p(v),_=l(v),s[v.id]=_,v.addEventListener("dispose",g));let T=S.program;n.updateUBOMapping(v,T);let w=e.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){let S=i.createBuffer(),_=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,_,T),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(v){let S=s[v.id],_=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let w=0,x=_.length;w<x;w++){let M=_[w];if(Array.isArray(M))for(let C=0,R=M.length;C<R;C++)u(M[C],w,C,T);else u(M,w,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,S,_,T){if(d(v,S,_,T)===!0){let w=v.__offset,x=v.value;if(Array.isArray(x)){let M=0;for(let C=0;C<x.length;C++){let R=x[C],P=b(R,!0);h(R,v.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function h(v,S,_){typeof v=="number"||typeof v=="boolean"?S[_]=v:v.isMatrix3?(S[_]=v.elements[0],S[_+1]=v.elements[1],S[_+2]=v.elements[2],S[_+3]=0,S[_+4]=v.elements[3],S[_+5]=v.elements[4],S[_+6]=v.elements[5],S[_+7]=0,S[_+8]=v.elements[6],S[_+9]=v.elements[7],S[_+10]=v.elements[8],S[_+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-_),_):v.toArray(S,_)}function d(v,S,_,T){let w=v.value,x=S+"_"+_;if(Array.isArray(w)){T[x]===void 0&&(T[x]=[]);let M=T[x],C=!1;for(let R=0;R<w.length;R++)f(w[R],M,R)===!0&&(C=!0);return C}return f(w,T,x)}function f(v,S,_){if(S[_]===void 0)return typeof v=="number"||typeof v=="boolean"?S[_]=v:ArrayBuffer.isView(v)?S[_]=v.slice():S[_]=v.clone(),!0;{let T=S[_];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return S[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function p(v){let S=v.uniforms,_=0,T=16;for(let x=0,M=S.length;x<M;x++){let C=Array.isArray(S[x])?S[x]:[S[x]];for(let R=0,P=C.length;R<P;R++){let z=C[R],$=Array.isArray(z.value)?z.value:[z.value],D=Array.isArray(S[x])||Array.isArray(z.value),G=_;for(let V=0,ne=$.length;V<ne;V++){let X=$[V],te=b(X,D),K=_%T,Me=K%te.boundary,be=K+Me;_+=Me,be!==0&&T-be<te.storage&&(_+=T-be),V===0&&(G=_),_+=te.storage}let H=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new H((_-G)/Float32Array.BYTES_PER_ELEMENT),z.__offset=G}}let w=_%T;return w>0&&(_+=T-w),v.__size=_,v.__cache={},this}function b(v,S){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(v){let S=v.target;S.removeEventListener("dispose",g),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var Ov=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function Bv(){return vi===null&&(vi=new hi(Ov,16,16,is,ti),vi.name="DFG_LUT",vi.minFilter=Gt,vi.magFilter=Gt,vi.wrapS=Un,vi.wrapT=Un,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var hc=class{constructor(e={}){let{canvas:t=Nf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Tn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let b=f,g=new Set([Il,Cl,Rl]),m=new Set([Tn,ei,Rr,Ps,wl,El]),v=new Uint32Array(4),S=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},T=null,w=null,x=[],M=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,z=null,$=null,D=null,G=null;this._outputColorSpace=It;let H=0,V=0,ne=null,X=-1,te=null,K=new yt,Me=new yt,be=null,W=new De(0),xe=0,Re=t.width,Be=t.height,ye=1,ke=null,ft=null,ze=new yt(0,0,Re,Be),Ye=new yt(0,0,Re,Be),Xe=!1,re=new es,pe=new tl,ge=!1,Ie=!1,Te=new We,$e=new L,Ge=new yt,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function pt(){return ne===null?ye:1}let O=n;function Lt(A,N){return t.getContext(A,N)}let st,B,U,oe,ue,_e,E,y,F,ie,Q,ae,ce,q,Y,se,I,Z,k,le,fe,he,Ee;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",et,!1),t.addEventListener("webglcontextcreationerror",ve,!1),O===null){let N="webgl2";if(O=Lt(N,A),O===null)throw Lt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(A){throw t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Je("WebGLRenderer: "+A.message),A}function je(){st=new Jb(O),st.init(),fe=new Pv(O,st),B=new Bb(O,st,e,fe),U=new Cv(O,st),B.reversedDepthBuffer&&d&&U.buffers.depth.setReversed(!0),$=O.createFramebuffer(),D=O.createFramebuffer(),G=O.createFramebuffer(),oe=new Zb(O),ue=new mv,_e=new Iv(O,st,U,ue,B,fe,oe),E=new Kb(R),y=new e0(O),he=new Ub(O,y),F=new Yb(O,y,oe,he),ie=new ex(O,F,y,he,oe),Z=new Qb(O,B,_e),Y=new kb(ue),Q=new pv(R,E,st,B,he,Y),ae=new Nv(R,ue),ce=new bv,q=new Mv(st),I=new Nb(R,E,U,ie,p,l),se=new Rv(R,ie,B),Ee=new Uv(O,oe,B,U),k=new Ob(O,st,oe),le=new $b(O,st,oe),oe.programs=Q.programs,R.capabilities=B,R.extensions=st,R.properties=ue,R.renderLists=ce,R.shadowMap=se,R.state=U,R.info=oe}b!==Tn&&(C=new nx(b,t.width,t.height,o,s,r));let me=new xh(R,O);this.xr=me,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let A=st.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=st.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(A){A!==void 0&&(ye=A,this.setSize(Re,Be,!1))},this.getSize=function(A){return A.set(Re,Be)},this.setSize=function(A,N,ee=!0){if(me.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=A,Be=N,t.width=Math.floor(A*ye),t.height=Math.floor(N*ye),ee===!0&&(t.style.width=A+"px",t.style.height=N+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,N)},this.getDrawingBufferSize=function(A){return A.set(Re*ye,Be*ye).floor()},this.setDrawingBufferSize=function(A,N,ee){Re=A,Be=N,ye=ee,t.width=Math.floor(A*ee),t.height=Math.floor(N*ee),this.setViewport(0,0,A,N)},this.setEffects=function(A){if(b===Tn){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let N=0;N<A.length;N++)if(A[N].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(K)},this.getViewport=function(A){return A.copy(ze)},this.setViewport=function(A,N,ee,j){A.isVector4?ze.set(A.x,A.y,A.z,A.w):ze.set(A,N,ee,j),U.viewport(K.copy(ze).multiplyScalar(pt()).round())},this.getScissor=function(A){return A.copy(Ye)},this.setScissor=function(A,N,ee,j){A.isVector4?Ye.set(A.x,A.y,A.z,A.w):Ye.set(A,N,ee,j),U.scissor(Me.copy(Ye).multiplyScalar(pt()).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(A){U.setScissorTest(Xe=A)},this.setOpaqueSort=function(A){ke=A},this.setTransparentSort=function(A){ft=A},this.getClearColor=function(A){return A.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(A=!0,N=!0,ee=!0){let j=0;if(A){let J=!1;if(ne!==null){let we=ne.texture.format;J=g.has(we)}if(J){let we=ne.texture.type,Ne=m.has(we),Ae=I.getClearColor(),Pe=I.getClearAlpha(),He=Ae.r,tt=Ae.g,mt=Ae.b;Ne?(v[0]=He,v[1]=tt,v[2]=mt,v[3]=Pe,O.clearBufferuiv(O.COLOR,0,v)):(S[0]=He,S[1]=tt,S[2]=mt,S[3]=Pe,O.clearBufferiv(O.COLOR,0,S))}else j|=O.COLOR_BUFFER_BIT}N&&(j|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(j|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&O.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),z=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),I.dispose(),ce.dispose(),q.dispose(),_e.dispose(),ue.dispose(),E.dispose(),ie.dispose(),F.dispose(),he.dispose(),Ee.dispose(),Q.dispose(),me.dispose(),me.removeEventListener("sessionstart",ho),me.removeEventListener("sessionend",zr),Fn.stop()};function Fe(A){A.preventDefault(),na("WebGLRenderer: Context Lost."),P=!0}function et(){na("WebGLRenderer: Context Restored."),P=!1;let A=oe.autoReset,N=se.enabled,ee=se.autoUpdate,j=se.needsUpdate,J=se.type;je(),oe.autoReset=A,se.enabled=N,se.autoUpdate=ee,se.needsUpdate=j,se.type=J}function ve(A){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function at(A){let N=A.target;N.removeEventListener("dispose",at),Dt(N)}function Dt(A){si(A),ue.remove(A)}function si(A){let N=ue.get(A).programs;N!==void 0&&(N.forEach(function(ee){Q.releaseProgram(ee)}),A.isShaderMaterial&&Q.releaseShaderCache(A))}this.renderBufferDirect=function(A,N,ee,j,J,we){N===null&&(N=rt);let Ne=J.isMesh&&J.matrixWorld.determinantAffine()<0,Ae=vm(A,N,ee,j,J);U.setMaterial(j,Ne);let Pe=ee.index,He=1;if(j.wireframe===!0){if(Pe=F.getWireframeAttribute(ee),Pe===void 0)return;He=2}let tt=ee.drawRange,mt=ee.attributes.position,Ue=tt.start*He,gt=(tt.start+tt.count)*He;we!==null&&(Ue=Math.max(Ue,we.start*He),gt=Math.min(gt,(we.start+we.count)*He)),Pe!==null?(Ue=Math.max(Ue,0),gt=Math.min(gt,Pe.count)):mt!=null&&(Ue=Math.max(Ue,0),gt=Math.min(gt,mt.count));let Wt=gt-Ue;if(Wt<0||Wt===1/0)return;he.setup(J,j,Ae,ee,Pe);let Et,At=k;if(Pe!==null&&(Et=y.get(Pe),At=le,At.setIndex(Et)),J.isMesh)j.wireframe===!0?(U.setLineWidth(j.wireframeLinewidth*pt()),At.setMode(O.LINES)):At.setMode(O.TRIANGLES);else if(J.isLine){let rn=j.linewidth;rn===void 0&&(rn=1),U.setLineWidth(rn*pt()),J.isLineSegments?At.setMode(O.LINES):J.isLineLoop?At.setMode(O.LINE_LOOP):At.setMode(O.LINE_STRIP)}else J.isPoints?At.setMode(O.POINTS):J.isSprite&&At.setMode(O.TRIANGLES);if(J.isBatchedMesh)if(st.get("WEBGL_multi_draw"))At.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let rn=J._multiDrawStarts,Oe=J._multiDrawCounts,fn=J._multiDrawCount,_t=Pe?y.get(Pe).bytesPerElement:1,os=ue.get(j).currentProgram.getUniforms();for(let an=0;an<fn;an++)os.setValue(O,"_gl_DrawID",an),At.render(rn[an]/_t,Oe[an])}else if(J.isInstancedMesh)At.renderInstances(Ue,Wt,J.count);else if(ee.isInstancedBufferGeometry){let rn=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Oe=Math.min(ee.instanceCount,rn);At.renderInstances(Ue,Wt,Oe)}else At.render(Ue,Wt)};function kr(A,N,ee,j){z!==null&&A.isNodeMaterial&&z.setObject(j,A),ge===!0&&Y.setState(A,ee,!1),A.transparent===!0&&A.side===Tt&&A.forceSinglePass===!1?(A.side=Kt,A.needsUpdate=!0,Xn(A,N,j),A.side=bi,A.needsUpdate=!0,Xn(A,N,j),A.side=Tt):Xn(A,N,j)}this.compile=function(A,N,ee=null){ee===null&&(ee=A),z!==null&&z.renderStart(A,N,ee),w=q.get(ee),w.init(N),M.push(w),ee.traverseVisible(function(J){J.isLight&&J.layers.test(N.layers)&&(w.pushLight(J),J.castShadow&&w.pushShadow(J))}),A!==ee&&A.traverseVisible(function(J){J.isLight&&J.layers.test(N.layers)&&(w.pushLight(J),J.castShadow&&w.pushShadow(J))}),w.setupLights(),z!==null&&z.updateLights(w.state.lightsArray),Ie=this.localClippingEnabled,ge=Y.init(this.clippingPlanes,Ie),ge===!0&&Y.setGlobalState(this.clippingPlanes,N),z!==null&&se.render(w.state.shadowsArray,ee,N);let j=new Set;return A.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let we=J.material;if(we)if(Array.isArray(we))for(let Ne=0;Ne<we.length;Ne++){let Ae=we[Ne];kr(Ae,ee,N,J),j.add(Ae)}else kr(we,ee,N,J),j.add(we)}),w=M.pop(),z!==null&&z.renderEnd(),j},this.compileAsync=function(A,N,ee=null){let j=this.compile(A,N,ee);return new Promise(J=>{function we(){if(j.forEach(function(Ne){let Pe=ue.get(Ne).currentProgram;(Pe===void 0||Pe.isReady())&&j.delete(Ne)}),j.size===0){J(A);return}setTimeout(we,10)}st.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let Gs=null;function uo(A){Gs&&Gs(A)}function ho(){Fn.stop()}function zr(){Fn.start()}let Fn=new pp;Fn.setAnimationLoop(uo),typeof self<"u"&&Fn.setContext(self),this.setAnimationLoop=function(A){Gs=A,me.setAnimationLoop(A),A===null?Fn.stop():Fn.start()},me.addEventListener("sessionstart",ho),me.addEventListener("sessionend",zr),this.render=function(A,N){if(N!==void 0&&N.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;z!==null&&z.renderStart(A,N);let ee=me.enabled===!0&&me.isPresenting===!0,j=C!==null&&(ne===null||ee)&&C.begin(R,ne);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(N),N=me.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,N,ne),w=q.get(A,M.length),w.init(N),w.state.textureUnits=_e.getTextureUnits(),M.push(w),Te.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?pe.setFromArrayCamera(N):re.setFromProjectionMatrix(Te,On,N.reversedDepth),Ie=this.localClippingEnabled,ge=Y.init(this.clippingPlanes,Ie),T=ce.get(A,x.length),T.init(),x.push(T),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){let Ne=R.xr.getDepthSensingMesh();Ne!==null&&as(Ne,N,-1/0,R.sortObjects)}as(A,N,0,R.sortObjects),T.finish(),z!==null&&z.updateLights(w.state.lightsArray),R.sortObjects===!0&&T.sort(ke,ft),lt=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,lt&&I.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),ge===!0&&Y.beginShadows();let J=w.state.shadowsArray;if(se.render(J,A,N),ge===!0&&Y.endShadows(),(j&&C.hasRenderPass())===!1){let Ne=T.opaque,Ae=T.transmissive;if(w.setupLights(),N.isArrayCamera){let Pe=N.cameras;if(Ae.length>0)for(let He=0,tt=Pe.length;He<tt;He++){let mt=Pe[He];Ke(Ne,Ae,A,mt)}lt&&I.render(A);for(let He=0,tt=Pe.length;He<tt;He++){let mt=Pe[He];fo(T,A,mt,mt.viewport)}}else Ae.length>0&&Ke(Ne,Ae,A,N),lt&&I.render(A),fo(T,A,N)}ne!==null&&V===0&&(_e.updateMultisampleRenderTarget(ne),_e.updateRenderTargetMipmap(ne)),j&&C.end(R),A.isScene===!0&&A.onAfterRender(R,A,N),he.resetDefaultState(),X=-1,te=null,M.pop(),M.length>0?(w=M[M.length-1],_e.setTextureUnits(w.state.textureUnits),ge===!0&&Y.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,z!==null&&z.renderEnd()};function as(A,N,ee,j){if(A.visible===!1)return;if(A.layers.test(N.layers)){if(A.isGroup)ee=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(N);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){let Ne=N.isArrayCamera?pe:re;if(!A.frustumCulled||A.intersectsFrustum(Ne)){j&&Ge.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Te);let Ae=ie.update(A),Pe=A.material;Pe.visible&&T.push(A,Ae,Pe,ee,Ge.z,null,N)}}else if(A.isMesh||A.isLine||A.isPoints){let Ne=N.isArrayCamera?pe:re;if(!A.frustumCulled||A.intersectsFrustum(Ne)){let Ae=ie.update(A),Pe=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ge.copy(A.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Ge.copy(Ae.boundingSphere.center)),Ge.applyMatrix4(A.matrixWorld).applyMatrix4(Te)),Array.isArray(Pe)){let He=Ae.groups;for(let tt=0,mt=He.length;tt<mt;tt++){let Ue=He[tt],gt=Pe[Ue.materialIndex];gt&&gt.visible&&T.push(A,Ae,gt,ee,Ge.z,Ue,N)}}else Pe.visible&&T.push(A,Ae,Pe,ee,Ge.z,null,N)}}}let we=A.children;for(let Ne=0,Ae=we.length;Ne<Ae;Ne++)as(we[Ne],N,ee,j)}function fo(A,N,ee,j){let{opaque:J,transmissive:we,transparent:Ne}=A;w.setupLightsView(ee),ge===!0&&Y.setGlobalState(R.clippingPlanes,ee),j&&U.viewport(K.copy(j)),J.length>0&&zt(J,N,ee),we.length>0&&zt(we,N,ee),Ne.length>0&&zt(Ne,N,ee),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function Ke(A,N,ee,j){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[j.id]===void 0){let Ue=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[j.id]=new Cn(1,1,{generateMipmaps:!0,type:Ue?ti:Tn,minFilter:Gn,samples:Math.max(4,B.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}let we=w.state.transmissionRenderTarget[j.id],Ne=j.viewport||K;we.setSize(Ne.z*R.transmissionResolutionScale,Ne.w*R.transmissionResolutionScale);let Ae=R.getRenderTarget(),Pe=R.getActiveCubeFace(),He=R.getActiveMipmapLevel();R.setRenderTarget(we),R.getClearColor(W),xe=R.getClearAlpha(),xe<1&&R.setClearColor(16777215,.5),R.clear(),lt&&I.render(ee);let tt=R.toneMapping;R.toneMapping=xi;let mt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),w.setupLightsView(j),ge===!0&&Y.setGlobalState(R.clippingPlanes,j),zt(A,ee,j),_e.updateMultisampleRenderTarget(we),_e.updateRenderTargetMipmap(we),st.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let gt=0,Wt=N.length;gt<Wt;gt++){let Et=N[gt],{object:At,geometry:rn,material:Oe,group:fn}=Et;if(Oe.side===Tt&&At.layers.test(j.layers)){let _t=Oe.side;Oe.side=Kt,Oe.needsUpdate=!0,ri(At,ee,j,rn,Oe,fn),Oe.side=_t,Oe.needsUpdate=!0,Ue=!0}}Ue===!0&&(_e.updateMultisampleRenderTarget(we),_e.updateRenderTargetMipmap(we))}R.setRenderTarget(Ae,Pe,He),R.setClearColor(W,xe),mt!==void 0&&(j.viewport=mt),R.toneMapping=tt}function zt(A,N,ee){let j=N.isScene===!0?N.overrideMaterial:null;for(let J=0,we=A.length;J<we;J++){let Ne=A[J],{object:Ae,geometry:Pe,group:He}=Ne,tt=Ne.material;tt.allowOverride===!0&&j!==null&&(tt=j),Ae.layers.test(ee.layers)&&ri(Ae,N,ee,Pe,tt,He)}}function ri(A,N,ee,j,J,we){z!==null&&J.isNodeMaterial&&z.setObject(A,J),A.onBeforeRender(R,N,ee,j,J,we),A.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),J.onBeforeRender(R,N,ee,j,A,we),J.transparent===!0&&J.side===Tt&&J.forceSinglePass===!1?(J.side=Kt,J.needsUpdate=!0,R.renderBufferDirect(ee,N,j,J,A,we),J.side=bi,J.needsUpdate=!0,R.renderBufferDirect(ee,N,j,J,A,we),J.side=Tt):R.renderBufferDirect(ee,N,j,J,A,we),A.onAfterRender(R,N,ee,j,J,we)}function ai(A){let N=0;for(let ee of A)ee.texture!==null&&N++;return N}function Xn(A,N,ee){N.isScene!==!0&&(N=rt);let j=ue.get(A),J=w.state.lights,we=w.state.shadowsArray,Ne=J.state.version,Ae=Q.getParameters(A,J.state,we,N,ee,w.state.lightProbeGridArray),Pe=Q.getProgramCacheKey(Ae),He=j.programs;j.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?N.environment:null,j.fog=N.fog;let tt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;j.envMap=E.get(A.envMap||j.environment,tt),j.envMapRotation=j.environment!==null&&A.envMap===null?N.environmentRotation:A.envMapRotation,He===void 0&&(A.addEventListener("dispose",at),He=new Map,j.programs=He,j.programVariants=new Map);let mt=He.get(Pe);if(mt!==void 0){if(j.currentProgram===mt&&j.lightsStateVersion===Ne)return ld(A,Ae),mt}else Ae.uniforms=Q.getUniforms(A),z!==null&&A.isNodeMaterial&&z.build(A,ee,Ae),A.onBeforeCompile(Ae,R),mt=Q.acquireProgram(Ae,Pe),He.set(Pe,mt),j.uniforms=Ae.uniforms;let Ue=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ue.clippingPlanes=Y.uniform),ld(A,Ae),j.needsLights=ym(A),j.lightsStateVersion=Ne,j.needsLights&&(Ue.ambientLightColor.value=J.state.ambient,Ue.lightProbe.value=J.state.probe,Ue.sunLights.value=J.state.sun,Ue.sunLightShadows.value=J.state.sunShadow,Ue.directionalLights.value=J.state.directional,Ue.directionalLightShadows.value=J.state.directionalShadow,Ue.spotLights.value=J.state.spot,Ue.spotLightShadows.value=J.state.spotShadow,Ue.rectAreaLights.value=J.state.rectArea,Ue.ltc_1.value=J.state.rectAreaLTC1,Ue.ltc_2.value=J.state.rectAreaLTC2,Ue.pointLights.value=J.state.point,Ue.pointLightShadows.value=J.state.pointShadow,Ue.hemisphereLights.value=J.state.hemi,Ue.sunShadowMatrix.value=J.state.sunShadowMatrix,Ue.sunShadowCascade.value=J.state.sunShadowCascade,Ue.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ue.spotLightMatrix.value=J.state.spotLightMatrix,Ue.spotLightMap.value=J.state.spotLightMap,Ue.pointShadowMatrix.value=J.state.pointShadowMatrix),j.numLightProbeGrids=ai(w.state.lightProbeGridArray),j.currentProgram=mt,j.uniformsList=null,mt}function po(A,N,ee,j,J){let we=ue.get(A),Ne=we.currentProgram.id+","+j+","+J,Ae=we.programVariants.get(Ne);return Ae===void 0?(Ae=Xn(A,N,ee),we.programVariants.set(Ne,Ae)):(we.currentProgram=Ae,we.uniformsList=null,we.outputColorSpace=j,we.toneMapping=J),Ae}function od(A){if(A.uniformsList===null){let N=A.currentProgram.getUniforms();A.uniformsList=Lr.seqWithValue(N.seq,A.uniforms)}return A.uniformsList}function ld(A,N){let ee=ue.get(A);ee.outputColorSpace=N.outputColorSpace,ee.batching=N.batching,ee.batchingColor=N.batchingColor,ee.instancing=N.instancing,ee.instancingColor=N.instancingColor,ee.instancingMorph=N.instancingMorph,ee.skinning=N.skinning,ee.morphTargets=N.morphTargets,ee.morphNormals=N.morphNormals,ee.morphColors=N.morphColors,ee.morphTargetsCount=N.morphTargetsCount,ee.numClippingPlanes=N.numClippingPlanes,ee.numIntersection=N.numClipIntersection,ee.vertexAlphas=N.vertexAlphas,ee.vertexTangents=N.vertexTangents,ee.toneMapping=N.toneMapping}function vm(A,N,ee,j,J){N.isScene!==!0&&(N=rt),_e.resetTextureUnits();let we=N.fog,Ne=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?N.environment:null,Ae=ne===null?R.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:ct.workingColorSpace,Pe=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,He=E.get(j.envMap||Ne,Pe),tt=j.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,mt=!!ee.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ue=!!ee.morphAttributes.position,gt=!!ee.morphAttributes.normal,Wt=!!ee.morphAttributes.color,Et=xi;j.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Et=R.toneMapping);let At=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,rn=At!==void 0?At.length:0,Oe=ue.get(j),fn=w.state.lights;if(ge===!0&&(Ie===!0||A!==te)){let Ft=A===te&&j.id===X;Y.setState(j,A,Ft)}let _t=!1,os=!1;j.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==fn.state.version||J.isBatchedMesh&&Oe.batching===!1||!J.isBatchedMesh&&Oe.batching===!0||J.isBatchedMesh&&Oe.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Oe.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Oe.instancing===!1||!J.isInstancedMesh&&Oe.instancing===!0||J.isSkinnedMesh&&Oe.skinning===!1||!J.isSkinnedMesh&&Oe.skinning===!0||J.isInstancedMesh&&Oe.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Oe.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Oe.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Oe.instancingMorph===!1&&J.morphTexture!==null||Oe.envMap!==He||j.fog===!0&&Oe.fog!==we||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==Y.numPlanes||Oe.numIntersection!==Y.numIntersection)||Oe.vertexAlphas!==tt||Oe.vertexTangents!==mt||Oe.morphTargets!==Ue||Oe.morphNormals!==gt||Oe.morphColors!==Wt||Oe.morphTargetsCount!==rn||Oe.numLightProbeGrids!==ai(w.state.lightProbeGridArray)?_t=!0:(Oe.outputColorSpace!==Ae||Oe.toneMapping!==Et)&&(os=!0):(_t=!0,Oe.__version=j.version);let an=Oe.currentProgram;(_t===!0||os===!0)&&(an=os===!0?po(j,N,J,Ae,Et):Xn(j,N,J),z&&j.isNodeMaterial&&z.onUpdateProgram(j,an,Oe));let mo=!1,Xi=!1,ls=!1,vt=an.getUniforms(),nn=Oe.uniforms;if(U.useProgram(an.program)&&(mo=!0,Xi=!0,ls=!0),j.id!==X&&(X=j.id,Xi=!0),mo||te!==A){U.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),vt.setValue(O,"projectionMatrix",A.projectionMatrix),vt.setValue(O,"viewMatrix",A.matrixWorldInverse);let Qt=vt.map.cameraPosition;Qt!==void 0&&Qt.setValue(O,$e.setFromMatrixPosition(A.matrixWorld)),B.logarithmicDepthBuffer&&vt.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&vt.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),te!==A&&(te=A,Xi=!0,ls=!0)}if(Oe.needsLights&&(fn.state.sunShadowMap.length>0&&vt.setValue(O,"sunShadowMap",fn.state.sunShadowMap,_e),fn.state.directionalShadowMap.length>0&&vt.setValue(O,"directionalShadowMap",fn.state.directionalShadowMap,_e),fn.state.spotShadowMap.length>0&&vt.setValue(O,"spotShadowMap",fn.state.spotShadowMap,_e),fn.state.pointShadowMap.length>0&&vt.setValue(O,"pointShadowMap",fn.state.pointShadowMap,_e)),J.isSkinnedMesh){vt.setOptional(O,J,"bindMatrix"),vt.setOptional(O,J,"bindMatrixInverse");let Ft=J.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),vt.setValue(O,"boneTexture",Ft.boneTexture,_e))}J.isBatchedMesh&&(vt.setOptional(O,J,"batchingTexture"),vt.setValue(O,"batchingTexture",J._matricesTexture,_e),vt.setOptional(O,J,"batchingIdTexture"),vt.setValue(O,"batchingIdTexture",J._indirectTexture,_e),vt.setOptional(O,J,"batchingColorTexture"),J._colorsTexture!==null&&vt.setValue(O,"batchingColorTexture",J._colorsTexture,_e));let jn=ee.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&Z.update(J,ee,an),(Xi||Oe.receiveShadow!==J.receiveShadow)&&(Oe.receiveShadow=J.receiveShadow,vt.setValue(O,"receiveShadow",J.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&N.environment!==null&&(nn.envMapIntensity.value=N.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=Bv()),Xi){if(vt.setValue(O,"toneMappingExposure",R.toneMappingExposure),Oe.needsLights&&_m(nn,ls),we&&j.fog===!0&&ae.refreshFogUniforms(nn,we),ae.refreshMaterialUniforms(nn,j,ye,Be,w.state.transmissionRenderTarget[A.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let Ft=_,Qt=0;for(let Ai of w.state.lightProbeGridArray)Ai.texture!==null&&(Ft.textures[Qt]=Ai.texture,Ft.min[Qt]=Ai.boundingBox.min,Ft.max[Qt]=Ai.boundingBox.max,Ft.resolution[Qt]=Ai.resolution,Qt++);for(let Ai in Ft)Ft[Ai].length=Qt;nn.probesSH.value=Ft.textures,nn.probesMin.value=Ft.min,nn.probesMax.value=Ft.max,nn.probesResolution.value=Ft.resolution}Lr.upload(O,od(Oe),nn,_e)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Lr.upload(O,od(Oe),nn,_e),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&vt.setValue(O,"center",J.center),vt.setValue(O,"modelViewMatrix",J.modelViewMatrix),vt.setValue(O,"normalMatrix",J.normalMatrix),vt.setValue(O,"modelMatrix",J.matrixWorld),j.uniformsGroups!==void 0){let Ft=j.uniformsGroups;for(let Qt=0,Ai=Ft.length;Qt<Ai;Qt++){let ud=Ft[Qt];Ee.update(ud,an),Ee.bind(ud,an)}}return an}function _m(A,N){A.ambientLightColor.needsUpdate=N,A.lightProbe.needsUpdate=N,A.sunLights.needsUpdate=N,A.sunLightShadows.needsUpdate=N,A.directionalLights.needsUpdate=N,A.directionalLightShadows.needsUpdate=N,A.pointLights.needsUpdate=N,A.pointLightShadows.needsUpdate=N,A.spotLights.needsUpdate=N,A.spotLightShadows.needsUpdate=N,A.rectAreaLights.needsUpdate=N,A.hemisphereLights.needsUpdate=N}function ym(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(A,N,ee){let j=ue.get(A);j.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),ue.get(A.texture).__webglTexture=N,ue.get(A.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:ee,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,N){let ee=ue.get(A);ee.__webglFramebuffer=N,ee.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(A,N=0,ee=0){ne=A,H=N,V=ee;let j=null,J=!1,we=!1;if(A){let Ae=ue.get(A);if(Ae.__useDefaultFramebuffer!==void 0){U.bindFramebuffer(O.FRAMEBUFFER,Ae.__webglFramebuffer),K.copy(A.viewport),Me.copy(A.scissor),be=A.scissorTest,U.viewport(K),U.scissor(Me),U.setScissorTest(be),X=-1;return}else if(Ae.__webglFramebuffer===void 0)_e.setupRenderTarget(A);else if(Ae.__hasExternalTextures)_e.rebindTextures(A,ue.get(A.texture).__webglTexture,ue.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let tt=A.depthTexture;if(Ae.__boundDepthTexture!==tt){if(tt!==null&&ue.has(tt)&&(A.width!==tt.image.width||A.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");_e.setupDepthRenderbuffer(A)}}let Pe=A.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(we=!0);let He=ue.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(He[N])?j=He[N][ee]:j=He[N],J=!0):A.samples>0&&_e.useMultisampledRTT(A)===!1?j=ue.get(A).__webglMultisampledFramebuffer:Array.isArray(He)?j=He[ee]:j=He,K.copy(A.viewport),Me.copy(A.scissor),be=A.scissorTest}else K.copy(ze).multiplyScalar(ye).floor(),Me.copy(Ye).multiplyScalar(ye).floor(),be=Xe;if(ee!==0&&(j=$),U.bindFramebuffer(O.FRAMEBUFFER,j)&&U.drawBuffers(A,j),U.viewport(K),U.scissor(Me),U.setScissorTest(be),J){let Ae=ue.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,Ae.__webglTexture,ee)}else if(we){let Ae=N;for(let Pe=0;Pe<A.textures.length;Pe++){let He=ue.get(A.textures[Pe]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Pe,He.__webglTexture,ee,Ae)}}else if(A!==null&&ee!==0){let Ae=ue.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ae.__webglTexture,ee)}X=-1};function cd(A){let N=ue.get(A);return(N.__readFormat!==A.format||N.__readType!==A.type)&&(N.__readFormat=A.format,N.__readType=A.type,N.__formatReadable=B.textureFormatReadable(A.format),N.__typeReadable=B.textureTypeReadable(A.type)),N}this.readRenderTargetPixels=function(A,N,ee,j,J,we,Ne,Ae=0){if(!(A&&A.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=ue.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ne!==void 0&&(Pe=Pe[Ne],Array.isArray(Pe)&&(Pe=Pe[0])),Pe){U.bindFramebuffer(O.FRAMEBUFFER,Pe);try{let He=A.textures[Ae],tt=He.format,mt=He.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ae);let Ue=cd(He);if(Ue.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ue.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=A.width-j&&ee>=0&&ee<=A.height-J&&O.readPixels(N,ee,j,J,fe.convert(tt),fe.convert(mt),we)}finally{let He=ne!==null?ue.get(ne).__webglFramebuffer:null;U.bindFramebuffer(O.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(A,N,ee,j,J,we,Ne,Ae=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=ue.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ne!==void 0&&(Pe=Pe[Ne],Array.isArray(Pe)&&(Pe=Pe[0])),Pe)if(N>=0&&N<=A.width-j&&ee>=0&&ee<=A.height-J){U.bindFramebuffer(O.FRAMEBUFFER,Pe);let He=A.textures[Ae],tt=He.format,mt=He.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ae);let Ue=cd(He);if(Ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let gt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,gt),O.bufferData(O.PIXEL_PACK_BUFFER,we.byteLength,O.STREAM_READ),O.readPixels(N,ee,j,J,fe.convert(tt),fe.convert(mt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Wt=ne!==null?ue.get(ne).__webglFramebuffer:null;U.bindFramebuffer(O.FRAMEBUFFER,Wt);let Et=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Of(O,Et,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,gt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,we),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(gt),O.deleteSync(Et),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,N=null,ee=0){let j=Math.pow(2,-ee),J=Math.floor(A.image.width*j),we=Math.floor(A.image.height*j),Ne=N!==null?N.x:0,Ae=N!==null?N.y:0;_e.setTexture2D(A,0),O.copyTexSubImage2D(O.TEXTURE_2D,ee,0,0,Ne,Ae,J,we),U.unbindTexture()},this.copyTextureToTexture=function(A,N,ee=null,j=null,J=0,we=0){let Ne,Ae,Pe,He,tt,mt,Ue,gt,Wt,Et=A.isCompressedTexture?A.mipmaps[we]:A.image;if(ee!==null)Ne=ee.max.x-ee.min.x,Ae=ee.max.y-ee.min.y,Pe=ee.isBox3?ee.max.z-ee.min.z:1,He=ee.min.x,tt=ee.min.y,mt=ee.isBox3?ee.min.z:0;else{let vt=Math.pow(2,-J);Ne=Math.floor(Et.width*vt),Ae=Math.floor(Et.height*vt),A.isDataArrayTexture?Pe=Et.depth:A.isData3DTexture?Pe=Math.floor(Et.depth*vt):Pe=1,He=0,tt=0,mt=0}j!==null?(Ue=j.x,gt=j.y,Wt=j.z):(Ue=0,gt=0,Wt=0);let At=fe.convert(N.format),rn=fe.convert(N.type),Oe;N.isData3DTexture?(_e.setTexture3D(N,0),Oe=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(_e.setTexture2DArray(N,0),Oe=O.TEXTURE_2D_ARRAY):(_e.setTexture2D(N,0),Oe=O.TEXTURE_2D),U.activeTexture(O.TEXTURE0),U.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),U.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),U.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);let fn=U.getParameter(O.UNPACK_ROW_LENGTH),_t=U.getParameter(O.UNPACK_IMAGE_HEIGHT),os=U.getParameter(O.UNPACK_SKIP_PIXELS),an=U.getParameter(O.UNPACK_SKIP_ROWS),mo=U.getParameter(O.UNPACK_SKIP_IMAGES);U.pixelStorei(O.UNPACK_ROW_LENGTH,Et.width),U.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Et.height),U.pixelStorei(O.UNPACK_SKIP_PIXELS,He),U.pixelStorei(O.UNPACK_SKIP_ROWS,tt),U.pixelStorei(O.UNPACK_SKIP_IMAGES,mt);let Xi=A.isDataArrayTexture||A.isData3DTexture,ls=N.isDataArrayTexture||N.isData3DTexture;if(A.isDepthTexture){let vt=ue.get(A),nn=ue.get(N),jn=ue.get(vt.__renderTarget),Ft=ue.get(nn.__renderTarget);U.bindFramebuffer(O.READ_FRAMEBUFFER,jn.__webglFramebuffer),U.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Qt=0;Qt<Pe;Qt++)Xi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ue.get(A).__webglTexture,J,mt+Qt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ue.get(N).__webglTexture,we,Wt+Qt)),O.blitFramebuffer(He,tt,He+Ne,tt+Ae,Ue,gt,Ue+Ne,gt+Ae,O.DEPTH_BUFFER_BIT,O.NEAREST);U.bindFramebuffer(O.READ_FRAMEBUFFER,null),U.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(J!==0||A.isRenderTargetTexture||ue.has(A)){let vt=ue.get(A),nn=ue.get(N);U.bindFramebuffer(O.READ_FRAMEBUFFER,D),U.bindFramebuffer(O.DRAW_FRAMEBUFFER,G);for(let jn=0;jn<Pe;jn++)Xi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,vt.__webglTexture,J,mt+jn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,vt.__webglTexture,J),ls?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,nn.__webglTexture,we,Wt+jn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,nn.__webglTexture,we),J!==0?O.blitFramebuffer(He,tt,He+Ne,tt+Ae,Ue,gt,Ue+Ne,gt+Ae,O.COLOR_BUFFER_BIT,O.NEAREST):ls?O.copyTexSubImage3D(Oe,we,Ue,gt,Wt+jn,He,tt,Ne,Ae):O.copyTexSubImage2D(Oe,we,Ue,gt,He,tt,Ne,Ae);U.bindFramebuffer(O.READ_FRAMEBUFFER,null),U.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ls?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(Oe,we,Ue,gt,Wt,Ne,Ae,Pe,At,rn,Et.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(Oe,we,Ue,gt,Wt,Ne,Ae,Pe,At,Et.data):O.texSubImage3D(Oe,we,Ue,gt,Wt,Ne,Ae,Pe,At,rn,Et):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,we,Ue,gt,Ne,Ae,At,rn,Et.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,we,Ue,gt,Et.width,Et.height,At,Et.data):O.texSubImage2D(O.TEXTURE_2D,we,Ue,gt,Ne,Ae,At,rn,Et);U.pixelStorei(O.UNPACK_ROW_LENGTH,fn),U.pixelStorei(O.UNPACK_IMAGE_HEIGHT,_t),U.pixelStorei(O.UNPACK_SKIP_PIXELS,os),U.pixelStorei(O.UNPACK_SKIP_ROWS,an),U.pixelStorei(O.UNPACK_SKIP_IMAGES,mo),we===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&O.generateMipmap(Oe),U.unbindTexture()},this.initRenderTarget=function(A){ue.get(A).__webglFramebuffer===void 0&&_e.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?_e.setTextureCube(A,0):A.isData3DTexture?_e.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?_e.setTexture2DArray(A,0):_e.setTexture2D(A,0),U.unbindTexture()},this.resetState=function(){H=0,V=0,ne=null,U.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var Ap={},kv=i=>Ap[i]||(Ap[i]=(e=>[e.r,e.g,e.b])(new De(i))),Se=Math.PI,Le=i=>{let e=Math.sin(i*127.1+11.7)*43758.5453;return e-Math.floor(e)},zv=new Sn,Gv=new Xt,Hv=new L,Vv=new L(1,1,1),nt=class{constructor(){this.p=[],this.n=[],this.c=[],this.helices=[],this.base=new We,this.sym=!1}geo(e,t,n=0,s=0,r=0,a=0,o=0,l=0,c){e.index?e=e.toNonIndexed():e=e.clone(),e.applyMatrix4(new We().compose(Hv.set(n,s,r),Gv.setFromEuler(zv.set(a,o,l)),c?new L(...c):Vv)),e.applyMatrix4(this.base);let u=e.attributes.position.array,h=e.attributes.normal.array;for(let d=0;d<u.length;d+=9){let f=(u[d]+u[d+3]+u[d+6])/3,p=(u[d+1]+u[d+4]+u[d+7])/3,b=(u[d+2]+u[d+5]+u[d+8])/3,g=kv(typeof t=="function"?t(f,p,b,(h[d]+h[d+3]+h[d+6])/3,(h[d+1]+h[d+4]+h[d+7])/3,(h[d+2]+h[d+5]+h[d+8])/3):t);for(let m=0;m<9;m++)this.p.push(u[d+m]),this.n.push(h[d+m]);this.c.push(...g,...g,...g)}return this}b(e,t,n,s,r=0,a=0,o=0,l,c,u){return this.geo(new fi(t,n,s),e,r,a,o,l,c,u)}b2(e,t,n,s,r,a,o,l=0,c=0,u=0){return this.b(e,t,n,s,r,a,o,l,c,u),this.b(e,t,n,s,-r,a,o,l,-c,-u)}cy(e,t,n,s,r=0,a=0,o=0,l,c,u,h=14){return this.geo(new mr(t,n,s,h),e,r,a,o,l,c,u)}sp(e,t,n,s,r,a=1,o=1,l=1,c=12,u=9,h){return this.geo(new Qn(t,c,u,0,2*Se,0,h?Se/2:Se),e,n,s,r,0,0,0,[a,o,l])}bar(e,t,n,s,r,a=6){let o=new L(...s),l=new L(...r),c=l.clone().sub(o),u=new mr(n,t,c.length(),a);return u.applyQuaternion(new Xt().setFromUnitVectors(new L(0,1,0),c.normalize())),this.geo(u,e,...o.add(l).multiplyScalar(.5).toArray())}peau(e,t,n=!0,s=!1){let r=e[0].length,a=[],o=[],l=e.flat().reduce((h,d)=>h.map((f,p)=>f+d[p]),[0,0,0]).map(h=>h/(r*e.length));e.forEach(h=>h.forEach(d=>a.push(...d)));for(let h=0;h<e.length-1;h++)for(let d=0;d<r-(s?1:0);d++){let f=h*r+d,p=h*r+(d+1)%r,b=f+r,g=p+r;o.push(f,p,g,f,g,b)}let c=0;for(let h=0;h<o.length;h+=3){let d=g=>[0,1,2].map(m=>a[o[h+g]*3+m]-l[m]),[f,p,b]=[d(0),d(1),d(2)];c+=f[0]*(p[1]*b[2]-p[2]*b[1])-f[1]*(p[0]*b[2]-p[2]*b[0])+f[2]*(p[0]*b[1]-p[1]*b[0])}if(c<0)for(let h=0;h<o.length;h+=3)[o[h],o[h+1]]=[o[h+1],o[h]];let u=new ht;if(u.setAttribute("position",new qe(a,3)),u.setIndex(o),u.computeVertexNormals(),this.geo(u,t),n)for(let h of[e[0],e[e.length-1]])this.poly(h,t);return this}poly(e,t){let n=e.reduce((a,o)=>[a[0]+o[0]/e.length,a[1]+o[1]/e.length,a[2]+o[2]/e.length],[0,0,0]),s=[];e.forEach((a,o)=>s.push(...n,...a,...e[(o+1)%e.length]));let r=new ht;return r.setAttribute("position",new qe(s,3)),r.computeVertexNormals(),this.geo(r,t)}fus(e,t,n=20,s=0){return this.peau(e.map(([r,a,o,l,c=2])=>Array.from({length:n},(u,h)=>{let d=(h+.5)/n*2*Se,f=Math.cos(d),p=Math.sin(d),b=g=>Math.sign(g)*Math.abs(g)**(2/c);return[s+o*b(f),a+l*b(p),r]})),t)}aile(e,t,n){let s=[[0,0],[.05,.5],[.2,.95],[.4,1],[.7,.55],[1,.04]],r=([o,l,c,u,h],d)=>[...s.map(([f,p])=>[o*d,l+p*h*.62,c-f*u]),...s.slice(1,5).reverse().map(([f,p])=>[o*d,l-p*h*.38,c-f*u])],a=[];for(let o=0;o<e.length-1;o++){let l=Math.max(1,Math.round(Math.abs(e[o+1][0]-e[o][0])/1.1));for(let c=0;c<l;c++)a.push(e[o].map((u,h)=>u+(e[o+1][h]-u)*c/l))}return a.push(e[e.length-1]),this.peau(a.map(o=>r(o,1)),t),n||this.peau(a.map(o=>r(o,-1)),t),this}derive(e,t){let n=[[0,0],[.2,1],[.5,.9],[1,.05]];return this.peau(e.map(([s,r,a,o])=>[...n.map(([l,c])=>[c*o/2,s,r-l*a]),...n.slice(1,3).reverse().map(([l,c])=>[-c*o/2,s,r-l*a])]),t)}plat(e,t,n,s,r,a,o,l){let c=new wa(new kn(e.map(u=>new de(...u))));return this.geo(c,t,n,s,r,a,o,l)}rond(e,t,n,s,r,a,o,l,c=24){return this.geo(new pa(t,c),e,n,s,r,a,o,l)}insigne(e,t,n,s,r,a){let o=a?[0,a*Se/2,0]:[-Se/2,0,0],l=u=>a?[n+a*u,s,r]:[n,s+u,r],c=(u,h)=>[[-h,-u],[h,-u],[h,-h],[u,-h],[u,h],[h,h],[h,u],[-h,u],[-h,h],[-u,h],[-u,-h],[-h,-h]];return e==="de"&&(this.plat(c(t,t*.42),"#ffffff",...l(.02),...o),this.plat(c(t,t*.22),"#0d0f12",...l(.045),...o)),e==="jp"&&(this.rond("#ffffff",t*1.1,...l(.02),...o),this.rond("#d8101f",t,...l(.045),...o)),(e==="gb"||e==="fr")&&(e==="gb"?["#1f3f9a","#ffffff","#c8202c"]:["#c8202c","#ffffff","#2450b8"]).forEach((h,d)=>this.rond(h,t*(1-d*.33),...l(.02+d*.02),...o)),(e==="us"||e==="us41")&&(this.rond("#17336f",t,...l(.02),...o),this.plat(Array.from({length:10},(u,h)=>{let d=h*Se/5+Se/2,f=h%2?t*.39:t*.97;return[Math.cos(d)*f,Math.sin(d)*f]}),"#ffffff",...l(.045),...o),e==="us41"&&this.rond("#cf2030",t*.3,...l(.07),...o)),this}helice(e,t,n,s){return this.helices.push([e,t,n,s]),this}fin(){let e=new ht;return e.setAttribute("position",new qe(this.p,3)),e.setAttribute("normal",new qe(this.n,3)),e.setAttribute("color",new qe(this.c,3)),e.computeBoundingSphere(),e.helices=this.helices,e}};var Ds=(i,e,t=1,n=0)=>(s,r,a)=>Math.sin(s*.9*t+n)+Math.sin(a*.7*t+s*.5*t+1.3)+Math.sin((s-a)*.45*t+2)>.25?i:e,Ze={},_h=Ze,ii="#a9d3e6",pc="#4a4e52",$t="#17191b",Ya="#1d1d1c";function gc(i,e,t,n){i.peau(e.map(([s,r,a],o)=>{let l=t*(a<.1?.75:1);return[[l,r,s],[l*.92,r+a*.62,s],[l*.5,r+a,s],[-l*.5,r+a,s],[-l*.92,r+a*.62,s],[-l,r,s]]}),ii),e.slice(1,-1).forEach(([s,r,a])=>{let o=t*1.02;i.bar(n,.035,.035,[o,r,s],[o*.93,r+a*.63,s],4).bar(n,.035,.035,[o*.93,r+a*.63,s],[o*.5,r+a*1.02,s],4).bar(n,.035,.035,[o*.5,r+a*1.02,s],[-o*.5,r+a*1.02,s],4).bar(n,.035,.035,[-o*.5,r+a*1.02,s],[-o*.93,r+a*.63,s],4).bar(n,.035,.035,[-o*.93,r+a*.63,s],[-o,r,s],4)})}var Fs=(i,e)=>(t,n,s,r,a)=>a>-.3?i(t,n,s):e;Ze.stuka=()=>{let i=new nt,e=Ds("#4d5f43","#3a4836",1),t=Fs(e,"#8fb4c4");i.fus([[4.35,.05,.3,.3],[4.2,0,.55,.62],[3.4,-.02,.62,.78,2.4],[2,0,.64,.82,2.4],[.6,.05,.62,.8,2.3],[-1.6,.1,.55,.68],[-3.6,.22,.36,.46],[-5.9,.38,.1,.2]],t),i.sp(e(0,0,0),.3,0,.05,4.35,1,1,1.6),i.fus([[4.1,-.62,.3,.16],[3.9,-.72,.42,.34],[3,-.76,.4,.3],[2.2,-.6,.2,.12]],"#8fb4c4",12),i.b($t,.6,.42,.05,0,-.74,4.02),i.aile([[.45,-.3,1.75,2.95,.42],[2.1,-.92,1.65,2.75,.4],[6.1,-.02,1.1,1.75,.22],[6.85,.12,.75,1.1,.1]],t),i.b2("#39452f",3.9,.05,.34,4.3,-.55,-1.12,0,0,.22),i.aile([[.1,.42,-4.55,1.3,.13],[2.35,.42,-4.7,.95,.08]],t),i.b2(e(1,1,1),.06,.5,.6,2.36,.42,-5.1),i.bar(pc,.05,.05,[.25,0,-4.8],[1.4,.42,-5],5).bar(pc,.05,.05,[-.25,0,-4.8],[-1.4,.42,-5],5),i.derive([[.3,-4.3,1.6,.2],[1.2,-4.75,1.35,.15],[1.95,-5.15,.85,.08]],t),i.b("#f0c52a",.17,.5,.02,0,1,-6.02),gc(i,[[1.75,.72,.05],[1.05,.74,.78],[.2,.74,.86],[-.7,.72,.84],[-1.6,.68,.7],[-2.3,.62,.05]],.5,"#39452f"),i.bar($t,.03,.03,[0,1.25,-1.9],[0,1.45,-3],5);for(let n of[1,-1])i.fus([[2.15,-1.35,.1,.3],[1.9,-1.4,.24,.55],[1.35,-1.4,.27,.62],[.8,-1.35,.18,.42],[.35,-1.2,.05,.16]],"#4a5b45",12,n*2.1),i.cy(Ya,.38,.38,.2,n*2.1,-1.72,1.55,0,0,Se/2);i.cy("#5a5f55",.2,.2,1.5,0,-1.05,.7,Se/2).cy("#5a5f55",.02,.2,.45,0,-1.05,1.65,Se/2),i.b2("#5a5f55",.16,.16,.9,4.2,-.65,.3);for(let n of[1,-1])i.insigne("de",.62,n*5,.06,.3).insigne("de",.48,n*.5,.22,-2.9,n);return i.helice(0,.05,4.55,1.7).fin()};Ze.bombardier=()=>{let i=new nt,e=Ds("#56664a","#414e3b",.8),t=Fs(e,"#93b5c2");i.fus([[8.1,.1,.15,.2],[7.7,.1,.6,.62],[6.9,.1,.82,.85],[6,.1,.92,.95]],(n,s,r,a,o)=>Math.abs(r*2.2%1)<.14||Math.abs(n)<.06?"#39452f":ii,20),i.fus([[6,.1,.92,.95],[3,.12,.98,1.02],[0,.15,.95,1],[-4,.3,.65,.75],[-8.2,.55,.14,.25]],t,22),i.aile([[.5,-.35,3.2,4.4,.62],[3.2,-.25,2.9,4,.55],[8,.25,1.8,2.7,.32],[10.6,.52,.7,1.3,.12]],t),i.aile([[.1,.6,-6.2,2,.18],[3.2,.62,-6.6,1.2,.1],[3.9,.62,-7,.6,.06]],t),i.derive([[.7,-5.9,2.4,.25],[2.2,-6.8,1.7,.18],[2.9,-7.5,.8,.08]],t);for(let n of[1,-1])i.fus([[4.9,-.2,.3,.35],[4.6,-.2,.52,.6],[3,-.25,.55,.62],[.5,-.25,.35,.35],[-.8,-.2,.08,.1]],t,14,n*2.75),i.insigne("de",.8,n*7.6,.42,.6).insigne("de",.6,n*.84,.3,-3,n),i.helice(n*2.75,-.2,5.05,1.75);return gc(i,[[-.2,.95,.05],[-.8,1,.5],[-1.7,.98,.5],[-2.3,.92,.05]],.5,"#39452f"),i.fus([[1.8,-.9,.1,.1],[1.2,-1.05,.5,.42],[-1.4,-1.05,.5,.42],[-2.6,-.8,.1,.08]],"#93b5c2",12),i.fin()};var yh=i=>()=>{let e=new nt,t=Fs(i.dessus,i.dessous);e.fus([[2.75,0,.5,.5],[2.6,0,.64,.64],[1.7,0,.68,.68]],i.capot,20),e.fus([[1.7,0,.64,.66],[.5,0,.58,.7],[-1.6,.06,.46,.58],[-4,.2,.22,.32],[-5.5*i.L,.3,.05,.1]],t,20),e.sp(i.cone,.24,0,0,2.85,1,1,1.7),e.cy($t,.42,.42,.02,0,0,2.77,Se/2),e.aile([[.35,-.42,1.75,2.5,.34],[3.2,-.15,1.55,2,.26],[5.4*i.E,.1,1.1,1.3,.14],[6*i.E,.16,.6,.6,.06]],t),e.aile([[.1,.3,-3.9,1.2,.12],[2.1,.32,-4.15,.75,.07],[2.45,.32,-4.5,.35,.04]],t),e.derive([[.25,-3.7,1.7,.16],[1.1,-4.3,1.15,.11],[1.6,-4.85,.5,.05]],t),gc(e,i.long?[[1,.6,.05],[.55,.6,.6],[-.4,.62,.68],[-1.5,.6,.62],[-2.4,.56,.5],[-3,.5,.05]]:[[.95,.6,.05],[.5,.6,.66],[-.4,.62,.7],[-1.3,.58,.4],[-1.9,.5,.05]],.42,i.cadre);for(let n of[1,-1])e.insigne("jp",.62,n*4.1,.1,.6).insigne("jp",.46,n*.42,.15,-2.1,n),i.spats&&(e.fus([[1.75,-1.25,.08,.16],[1.45,-1.3,.2,.42],[1,-1.3,.18,.38],[.5,-1.2,.05,.12]],i.dessous,10,n*1.9),e.cy(Ya,.32,.32,.16,n*1.9,-1.55,1.2,0,0,Se/2).bar(i.dessous,.12,.1,[n*1.9,-.3,1.1],[n*1.9,-1.2,1.15]));return i.torpille&&e.cy("#8d9197",.23,.23,4.6,0,-.9,.3,Se/2).sp("#6d2b22",.23,0,-.9,2.6,1,1,1.8).b("#7a5a35",.7,.05,.5,0,-.9,-2.05).b("#7a5a35",.05,.7,.5,0,-.9,-2.05),i.bombe&&e.cy("#474c50",.2,.2,1.3,0,-.75,.4,Se/2).cy("#474c50",.02,.2,.4,0,-.75,1.25,Se/2),e.helice(0,0,2.95,1.5).fin()},wp=()=>"#c3c9bd";Ze.zero=yh({dessus:wp,dessous:"#d2d7cc",capot:"#1d2530",cone:"#a9adb0",cadre:"#8f968c",L:.82,E:1});Ze.kate=yh({dessus:Ds("#2f5a36","#3b6b3f",.6),dessous:"#c2c8c0",capot:"#1d2530",cone:"#8c2f22",cadre:"#2f5a36",L:.95,E:1.25,long:1,torpille:1});Ze.val=yh({dessus:wp,dessous:"#d2d7cc",capot:"#1d2530",cone:"#8c2f22",cadre:"#8f968c",L:.92,E:1.18,long:1,spats:1,bombe:1});Ze.p40=()=>{let i=new nt,e=Fs(Ds("#5d6440","#4f5738",.6),"#9aa3a6");i.fus([[4.4,0,.2,.2],[4,-.05,.45,.5],[3,-.15,.52,.72],[1,0,.5,.68],[-1.6,.08,.4,.52],[-4.6,.25,.07,.15]],e),i.b($t,.5,.36,.05,0,-.55,3.72),i.aile([[.35,-.4,1.6,2.6,.34],[4.4,.05,1.1,1.7,.2],[5.65,.18,.5,.7,.06]],e),i.aile([[.1,.3,-3.3,1.1,.1],[1.9,.3,-3.6,.6,.06]],e),i.derive([[.25,-3.1,1.5,.15],[1.4,-3.9,.8,.07]],e),gc(i,[[.9,.6,.05],[.4,.62,.55],[-.6,.62,.55],[-1.5,.5,.05]],.4,"#4f5738");for(let t of[1,-1])i.insigne("us41",.62,t*4.1,.14,.1).insigne("us41",.42,t*.4,.12,-2,t),i.bar(pc,.07,.07,[t*1.4,-.5,.9],[t*1.4,-1.35,1]).cy(Ya,.35,.35,.18,t*1.4,-1.35,1,0,0,Se/2);return i.b(pc,.16,3.2,.06,0,0,4.5,0,0,.7),i.fin()};var Wv=(i,e)=>(t,n,s,r,a)=>{for(let[o,l]of e)if(Math.abs(t)>o&&Math.abs(t)<l)return Math.floor((Math.abs(t)-o)/(l-o)*5)%2?"#1c1e20":"#f2f2ee";return i(t,n,s,r,a)};Ze.c47=()=>{let i=new nt,e=Fs(Ds("#5c6342","#525a3c",.3),"#8c969b"),t=(s,r,a,o,l)=>a<-2.8&&a>-4.8?Math.floor((a+4.8)/.4)%2?"#1c1e20":"#f2f2ee":e(s,r,a,o,l),n=[[9.4,-.1,.2,.25],[9,-.05,.75,.8],[8,.05,1.1,1.2],[6.6,.2,1.22,1.4],[3,.2,1.25,1.45],[0,.2,1.24,1.42]];for(let s=-.4;s>-5;s-=.4)n.push([s,.2+-s*.03,1.22+s*.04,1.4+s*.05]);n.push([-8,.6,.4,.6],[-10,.8,.06,.2]),i.fus(n,t,22),i.aile([[.8,-.7,3.6,4.6,.75],[4.2,-.7,3.5,4.4,.6],...[0,1,2,3,4,5].map(s=>[5.6+s*.46,-.6+s*.05,3.1-s*.18,4-s*.12,.52-s*.02]),[13,.35,.4,1.8,.2],[14.3,.5,-.4,.7,.06]],Wv(e,[[5.6,7.901]])),i.aile([[.2,.8,-7,2.4,.2],[3.8,.85,-7.6,1.3,.1]],e),i.derive([[.9,-5.6,3.6,.25],[2,-7.2,2.6,.2],[3.7,-8.4,1.1,.08]],e),i.b(ii,1.75,.5,.7,0,1.12,7.6,-.45);for(let s=0;s<6;s++)i.b2(ii,.06,.32,.42,1.24,.5,5-s*1.15);for(let s of[1,-1])i.fus([[5.4,-.55,.5,.5],[5.2,-.55,.72,.72],[4,-.6,.74,.74],[1.6,-.7,.5,.5],[-.6,-.7,.08,.1]],e,16,s*2.9),i.insigne("us",.95,s*10,.24,.1).insigne("us",.75,s*1.14,.4,-1.7,s),i.helice(s*2.9,-.55,5.6,1.75);return i.fin()};Ze.b17=()=>{let i=new nt,e=Fs(Ds("#5a6040","#50573a",.25),"#8b9498");i.fus([[10,.1,.2,.25],[9.6,.1,.7,.75],[8.6,.15,1,1.05]],ii,18),i.fus([[8.6,.15,1,1.05],[5,.3,1.15,1.3],[0,.3,1.15,1.3],[-6,.5,.6,.8],[-11.5,.8,.15,.35]],e,22),i.aile([[.8,-.4,4,5.6,.9],[7,.15,3,4.2,.6],[14,.75,1.4,2.4,.26],[15.8,.9,.4,1,.08]],e),i.aile([[.2,.8,-8,3,.25],[5.6,.85,-9,1.5,.1],[6.5,.85,-9.6,.7,.06]],e),i.derive([[.8,-3.2,7.4,.3],[1.8,-6.2,5,.26],[4.2,-8.6,2.6,.16],[5,-9.5,1.1,.06]],e),i.b(ii,1.3,.6,.9,0,1.55,5.6,-.35).sp("#50573a",.55,0,1.6,4.2,1,.8,1).sp(ii,.6,0,-1.05,-1.5);for(let t of[1,-1]){for(let[n,s,r]of[[3.4,-.15,5.3],[6.9,.15,4.7]])i.fus([[r,s,.5,.5],[r-.25,s,.72,.72],[r-1.5,s,.7,.7],[r-4,s,.35,.35],[r-5,s,.06,.08]],e,14,t*n),i.helice(t*n,s,r+.2,1.75);i.insigne("us",1.05,t*12,.88,.7).insigne("us",.8,t*.93,.5,-3.4,t)}return i.fin()};Ze.blenheim=()=>{let i=new nt,e=Fs(Ds("#5b4a33","#3f5236",.8),"#8fa6ae");i.fus([[5.6,.1,.15,.2],[5.2,.1,.55,.6],[4,.1,.68,.8]],ii,16),i.fus([[4,.1,.68,.8],[0,.15,.66,.8],[-3,.3,.42,.5],[-6.8,.5,.07,.14]],e,18),i.aile([[.5,-.1,2.4,3.1,.5],[3,0,2.2,2.9,.42],[7.6,.5,1,1.4,.18],[8.6,.6,.5,.6,.05]],e),i.aile([[.1,.5,-5,1.5,.14],[2.9,.5,-5.4,.8,.07]],e),i.derive([[.5,-4.6,1.9,.18],[2.1,-5.7,.9,.08]],e),i.sp(ii,.5,0,.95,-.6,1,.8,1.2);for(let t of[1,-1])i.fus([[3.9,0,.4,.4],[3.7,0,.62,.62],[2.5,0,.6,.6],[.4,0,.1,.15]],e,14,t*2.2),i.insigne("gb",.85,t*6,.52,.55).insigne("gb",.5,t*.5,.3,-2,t),i.helice(t*2.2,0,4.1,1.6);return i.fin()};function Sh(i,e,t,n,s,r,a,o){let l=[[-t/2+.15,.02],[t/2-.45,.02],[t/2-.05,n*.45],[t/2,n*.8],[t/2-.3,n],[-t/2+.25,n],[-t/2,n*.75],[-t/2-.02,n*.4]],c=new kn(l.map(u=>new de(-u[0],u[1])));for(let u of[1,-1]){i.geo(new ns(c,{depth:s,bevelEnabled:!1}),"#2e2b28",u*e-s/2,0,0,0,Se/2);for(let h=0;h<r;h++){let d=-t/2+.55+h*(t-1.15)/(r-1);i.cy(a,o,o,.1,u*(e+s/2+.02),o+.08,d,0,0,Se/2,14).cy($t,o*.35,o*.35,.14,u*(e+s/2+.02),o+.08,d,0,0,Se/2,8)}for(let h of[t/2-.38,-t/2+.38])i.cy(a,n*.33,n*.33,.1,u*(e+s/2+.03),n*.64,h,0,0,Se/2,14).cy($t,n*.12,n*.12,.14,u*(e+s/2+.03),n*.64,h,0,0,Se/2,8);for(let h=0;h<26;h++){let d=-t/2+.3+h*(t-.65)/25;i.b("#45403a",s+.03,.05,.06,u*e,n+.01,d)}}}Ze.panzer=()=>{let i=new nt,e="#6f7b80",t="#59646a",n="#838f94";Sh(i,1.18,5.5,.98,.4,8,t,.24),i.b(e,1.9,.75,5.3,0,.75,0).b(e,2.9,.08,5.5,0,1.06,0).b(e,2.55,.48,3.6,0,1.33,-.35).b(n,2.55,.06,3.6,0,1.6,-.35).b(e,1.9,.5,.12,0,1.02,2.62,-.5).b(e,1.9,.1,1.1,0,1.18,2.05,.12).b(t,2.3,.12,1.3,0,1.66,-1.7);for(let s=0;s<6;s++)i.b($t,.8,.03,.06,.55,1.73,-1.25-s*.16).b($t,.8,.03,.06,-.55,1.73,-1.25-s*.16);i.peau([[1.62],[2.18]].map(([s],r)=>{let a=r?.86:1;return[[.95*a,s,1*a],[1.05*a,s,-.2],[.8*a,s,-1.15*a],[-.8*a,s,-1.15*a],[-1.05*a,s,-.2],[-.95*a,s,1*a]]}),e),i.b(t,1.1,.46,.3,0,1.92,.98).cy(t,.1,.12,.5,0,1.94,1.3,Se/2).cy($t,.055,.065,2,0,1.94,2.3,Se/2).cy($t,.085,.085,.16,0,1.94,3.3,Se/2).cy(t,.36,.4,.28,0,2.3,-.55).cy(n,.3,.3,.05,0,2.46,-.55).b(t,1.5,.34,.4,0,1.9,-1.32),i.b2(n,.5,.12,.4,1.2,1.17,2.2).b2("#6b5236",.1,.1,1.7,1.33,1.17,.2).cy("#3a3a38",.14,.14,.8,0,1.5,-2.75,0,0,Se/2);for(let s of[1,-1])i.insigne("de",.27,s*1.285,1.34,.5,s);return i.insigne("de",.4,.05,1.65,.95),i.fin()};Ze.sherman=()=>{let i=new nt,e="#66703f",t="#525b34",n="#7a8450";Sh(i,1.12,5.8,1,.44,6,t,.27);let s=(r,a)=>i.geo(new ns(new kn(r.map(o=>new de(-o[0],o[1]))),{depth:a,bevelEnabled:!1}),(o,l,c,u,h)=>h>.9?n:e,-a/2,0,0,0,Se/2);s([[-2.75,1.1],[-2.6,1.72],[1.25,1.78],[2.55,1.16],[2.55,1.06],[-2.75,1.06]],2.62),s([[-2.7,.45],[2.3,.45],[2.85,.8],[2.8,1.1],[-2.7,1.1]],1.75),i.cy(e,.38,.38,1.75,0,.84,2.62,0,0,Se/2).b(t,.5,.35,.3,.55,1.72,1.45).b(t,.5,.35,.3,-.55,1.72,1.45).cy($t,.03,.03,.5,-.6,1.4,2.3,Se/2),i.fus([[1.35,2.05,.5,.25],[1.1,2.08,.82,.4],[.2,2.1,1.02,.46],[-.8,2.1,.95,.44],[-1.5,2.1,.6,.3]],e,18).b(t,.95,.5,.25,0,2.08,1.25).cy($t,.06,.075,2.3,0,2.1,2.4,Se/2).cy(t,.32,.32,.14,.35,2.56,-.25).bar($t,.035,.03,[.35,2.8,-.5],[.35,2.85,.8],5);for(let r of[1,-1])i.insigne("us",.33,r*1.31,1.45,-.4,r);return i.insigne("us",.5,0,1.79,-1.7),i.fin()};function bc(i,e){for(let[t,n,s,r]of e)for(let a of[1,-1])i.cy(Ya,s,s,r,a*t,s,n,0,0,Se/2,14).cy("#6a6a60",s*.5,s*.5,r+.03,a*t,s,n,0,0,Se/2,10)}var Ep=(i,e,t)=>()=>{let n=new nt;if(bc(n,[[.85,2,.45,.24],[.85,-1.5,.45,.4]]),n.b($t,.8,.15,5.6,0,.7,0).b(i,1.15,.62,1.3,0,1.12,2.35).b($t,.8,.45,.05,0,1.1,3.01).b2(i,.42,.1,1.3,.8,.98,2.05).b(i,1.75,.7,1.2,0,1.15,1.1).b(ii,1.55,.55,1,0,1.75,1.05).b(i,1.72,.08,1.15,0,2.06,1.05).b2(i,.08,.55,.08,.8,1.75,1.6).b(i,2.2,.5,3.4,0,1.2,-1.3).b2("#e9e6d0",.2,.2,.05,.45,1.1,3.05),n.peau([.4,-.7,-1.8,-3].map((s,r)=>{let a=r%2?.97:1;return[[1.1,1.45,s],[1.08*a,2.1,s],[.7*a,2.55*a,s],[-.7*a,2.55*a,s],[-1.08*a,2.1,s],[-1.1,1.45,s]]}),e),t)for(let s of[1,-1])n.insigne(t,.32,s*1.105,1.85,-1.2,s);return n.fin()};Ze.camion=Ep("#5b6468","#777a66");Ze.camionus=Ep("#66703f","#8a875f","us");Ze.semichenille=()=>{let i=new nt,e="#6f7b80",t="#59646a";bc(i,[[.85,2.1,.46,.24]]),i.base.makeTranslation(0,0,-.95),Sh(i,.86,3.6,.78,.3,5,t,.3),i.base.identity(),i.b(e,1.5,.5,5.5,0,.85,0),i.peau([[3,.75,1.2,.5],[2.1,.75,1.5,.72],[1.4,.7,1.7,.95],[-2.7,.7,1.9,.95],[-2.95,.8,1.7,.8]].map(([n,s,r,a])=>[[r*.42,s,n],[r*.58,s+a*.45,n],[r*.46,s+a,n],[-r*.46,s+a,n],[-r*.58,s+a*.45,n],[-r*.42,s,n]]),e),i.b("#2f3436",1.35,.06,3.6,0,1.63,-1).b(e,1.5,.5,.06,0,1.75,1.25,-.35);for(let n of[1,-1]){for(let s=0;s<4;s++)i.sp("#4d5a4e",.15,n*.45,1.86,.2-s*.75,1,.9,1.1,8,6).b("#6d7465",.4,.36,.26,n*.45,1.6,.2-s*.75);i.insigne("de",.27,n*1.06,1.1,-.9,n)}return i.bar($t,.035,.025,[0,1.95,1],[0,2,1.9],5).b(e,.6,.4,.04,0,1.95,1.25),i.fin()};Ze.jeep=()=>{let i=new nt,e="#66703f";bc(i,[[.62,1.05,.36,.18],[.62,-1.05,.36,.18]]),i.b(e,1.35,.4,3,0,.68,0).b(e,1.1,.2,1.1,0,.93,.95).b(ii,1.2,.45,.04,0,1.2,.35,-.15).b2("#4d5430",.45,.4,.45,.33,1,-.35).cy(Ya,.34,.34,.16,0,.95,-1.6,Se/2),i.insigne("us",.3,0,1.04,.95);for(let t of[.33,-.33])i.sp("#5c6238",.15,t,1.62,-.35).b("#77734f",.4,.5,.26,t,1.3,-.35);return i.fin()};var Rp=i=>()=>{let e=new nt;return bc(e,[[.95,0,.6,.16]]),e.b(i,2,.16,.2,0,.62,0).b(i,1.8,1,.06,0,1.15,.45,-.25).b(i,.35,.3,1.8,0,1.05,-.2,-.22).cy(i,.1,.13,2.6,0,1.55,1.7,Se/2-.22).cy($t,.11,.11,.12,0,1.83,2.96,Se/2-.22),e.bar(i,.1,.08,[.25,.55,-.3],[.95,.12,-3],6).bar(i,.1,.08,[-.25,.55,-.3],[-.95,.12,-3],6),e.fin()};Ze.canon=Rp("#5d676b");Ze.canonfr=Rp("#7b8466");var qv={de:{v:"#7b8773",p:"#6c7467",c:"#5d6b62",s:"#3b3a30"},fr:{v:"#a5975f",p:"#968a56",c:"#747d4e",s:"#6d5a35"},us:{v:"#a39c69",p:"#808154",c:"#6b7541",s:"#6d6a41"}};function Mh(i,e,t){let n=qv[e],s="#d2a07c",r="#2f261d",a=(b,g,m,...v)=>{for(let S=0;S<v.length-1;S++)i.bar(b,g,m,v[S],v[S+1],7)},o={court1:{h:[0,.92,0],c:[0,1.38,.16],j:[[.1,.55,.32],[.1,.1,.12],[-.1,.5,-.1],[-.1,.28,-.5]],b:[[.3,1.15,.02],[.12,1.1,.36],[-.3,1.12,.1],[-.1,1.02,.42]],f:[[.28,.98,-.02],[-.2,1.18,.62]]},court2:{h:[0,.92,0],c:[0,1.38,.16],j:[[.1,.5,-.1],[.1,.28,-.5],[-.1,.55,.32],[-.1,.1,.12]],b:[[.3,1.15,.02],[.12,1.1,.36],[-.3,1.12,.1],[-.1,1.02,.42]],f:[[.28,.98,-.02],[-.2,1.18,.62]]},genou:{h:[0,.52,0],c:[0,.98,.08],j:[[.12,.5,.4],[.12,.06,.38],[-.12,.08,.05],[-.12,.06,-.42]],b:[[.3,.82,.14],[.1,.98,.42],[-.28,.85,.3],[-.02,.98,.68]],f:[[.1,.96,-.05],[.03,1.06,1]]},debout:{h:[0,.92,0],c:[0,1.4,0],j:[[.11,.5,.02],[.12,.08,0],[-.11,.5,.02],[-.12,.08,0]],b:[[.3,1.14,0],[.16,1.1,.3],[-.3,1.14,0],[-.12,1,.28]],f:[[.25,.92,.22],[-.22,1.34,.28]]}}[t];if(t==="couche"){i.bar(n.v,.19,.16,[0,.17,.35],[0,.16,-.25],9),a(n.p,.1,.08,[.1,.12,-.25],[.17,.1,-.7],[.2,.09,-1.1]),a(n.p,.1,.08,[-.1,.12,-.25],[-.2,.1,-.7],[-.26,.09,-1.1]),i.b2(r,.1,.1,.22,.23,.08,-1.18),a(n.v,.065,.05,[.18,.2,.32],[.28,.08,.6],[.08,.2,.8]),a(n.v,.065,.05,[-.18,.2,.32],[-.26,.08,.66],[-.03,.2,.95]),i.sp(s,.115,0,.33,.55),i.sp(n.c,.15,0,.36,.55,1,.95,1.15,12,6,1),i.bar("#4c3823",.03,.02,[.05,.24,.55],[.02,.26,1.45],5).b(n.s,.3,.16,.3,0,.36,.1);return}a(n.p,.105,.085,[.09,o.h[1],o.h[2]],o.j[0]),a(n.p,.085,.065,o.j[0],o.j[1]),a(n.p,.105,.085,[-.09,o.h[1],o.h[2]],o.j[2]),a(n.p,.085,.065,o.j[2],o.j[3]),i.b(r,.11,.1,.26,o.j[1][0],o.j[1][1]-.04,o.j[1][2]+.05).b(r,.11,.1,.26,o.j[3][0],o.j[3][1]-.04,o.j[3][2]+.05);let l=o.h,c=o.c;i.peau([0,.35,.8,1].map((b,g)=>{let m=[.17,.18,.23,.14][g],v=[.12,.12,.14,.09][g],S=l[1]-.06+(c[1]+.06-l[1])*b,_=l[2]+(c[2]-l[2])*b;return Array.from({length:10},(T,w)=>[Math.cos(w*Se/5)*m,S,_+Math.sin(w*Se/5)*v])}),n.v),i.cy("#3a2f22",.185,.185,.06,0,l[1]+.02,l[2]+.01,0,0,0,10),a(n.v,.068,.058,[.22,c[1]-.08,c[2]],o.b[0]),a(n.v,.055,.045,o.b[0],o.b[1]),a(n.v,.068,.058,[-.22,c[1]-.08,c[2]],o.b[2]),a(n.v,.055,.045,o.b[2],o.b[3]),i.sp(s,.05,...o.b[1]).sp(s,.05,...o.b[3]);let u=c[1]+.17,h=c[2]+.05;i.cy(s,.05,.06,.1,0,u-.1,h-.02).sp(s,.115,0,u,h,.9,1.1,1),i.sp(n.c,.15,0,u+.035,h,1,.95,1.12,12,6,1).cy(n.c,.152,e==="de"?.185:.17,e==="de"?.07:.03,0,u+.01,h,0,0,0,12),e==="fr"&&i.b(n.c,.03,.05,.24,0,u+.18,h),i.b(n.s,.32,.38,.15,0,c[1]-.16,c[2]-.19).cy(n.s,.06,.06,.34,0,c[1]+.06,c[2]-.19,0,0,Se/2,8);let[d,f]=o.f,p=d.map((b,g)=>d[g]+(f[g]-d[g])*.55);i.bar("#5b4227",.035,.028,d,p,5).bar("#23231f",.017,.014,p,f,5)}for(let i of["de","fr","us"])for(let e of["court1","court2","genou","debout","couche"])Ze[`${i}_${e}`]=()=>{let t=new nt;return Mh(t,i,e),t.fin()};var Xv=(i,e,t)=>t.forEach(([n,s,r,a=0,o="genou"])=>{i.base.makeRotationY(a).setPosition(n,s,r),Mh(i,e,o),i.base.identity()});Ze.canot=()=>{let i=new nt,e="#4f5a50",t=[];for(let n=0;n<=28;n++){let s=n/28*2*Se,r=Math.cos(s),a=Math.sin(s),o=h=>Math.sign(h)*Math.abs(h)**.62,l=o(r)*.85,c=o(a)*2.6,u=Math.max(0,Math.abs(a)-.75)*.9;t.push(Array.from({length:9},(h,d)=>{let f=d/9*2*Se;return[l+Math.cos(f)*.26*r,.3+u+Math.sin(f)*.26,c+Math.cos(f)*.26*a]}))}return i.peau(t,e,!1).b("#3c443d",1.5,.06,4.6,0,.15,0),Xv(i,"de",[[.45,.12,1.5],[-.45,.12,1.1],[.45,.12,.3],[-.45,.12,-.1],[.45,.12,-.9],[-.45,.12,-1.4]]),i.bar("#8a6a42",.03,.03,[.6,.9,.4],[1.4,-.1,.2],5).bar("#8a6a42",.03,.03,[-.6,.9,0],[-1.4,-.1,-.2],5).bar("#8a6a42",.03,.03,[.6,.9,-.8],[1.4,-.1,-1],5),i.fin()};Ze.ponton=()=>{let i=new nt;i.fus([[3.6,.15,.1,.1,3],[3,-.05,.55,.45,4],[-3,-.05,.55,.45,4],[-3.6,.15,.1,.1,3]].map(e=>e),"#59645f",12),i.p.length=i.n.length=i.c.length=0,i.peau([[4.4,.5,.15],[3.8,.95,.7],[-3.8,.95,.7],[-4.4,.5,.15]].map(([e,t,n])=>[[e,.55,t*.8],[e,.55-n,t*.55],[e,.55-n,-t*.55],[e,.55,-t*.8]]),"#5a6661");for(let e=0;e<20;e++)i.b(e%2?"#a88a5c":"#957849",4,.12,.28,0,.78,-2.86+e*.3);return i.b2("#6f5735",.16,.2,6,1.95,.92,0).b2("#54605b",.2,.25,6,1.2,.62,0),i.fin()};Ze.bunker=()=>{let i=new nt,e=(t,n,s,r,a)=>a>.5?"#8b9270":Le(Math.round(t*2)+Math.round(n*3)*7)>.5?"#a9a696":"#9c998a";i.peau([0,2.6,3.2].map((t,n)=>{let s=[1.06,1,.9][n];return[[5*s,t,3.2*s],[5*s,t,-4*s],[-5*s,t,-4*s],[-5*s,t,3.2*s],[-3.2*s,t,4.6*s],[3.2*s,t,4.6*s]]}),e),i.b("#c0bcaa",10.6,.5,1.4,0,2.95,4).b("#101110",4.4,.75,.3,0,1.75,4.78).b("#8d8a7b",5.2,.22,.7,0,1.25,4.7).b("#8d8a7b",5.2,.22,.7,0,2.3,4.7).cy($t,.09,.12,2.6,0,1.75,5.5,Se/2).b2("#8d8a7b",1.4,2.4,1.8,5.4,1.1,2.6);for(let t=0;t<16;t++)i.sp("#6f8248",.8+Le(t)*.6,-4.4+Le(t+9)*8.8,3.1,-3.4+Le(t+20)*5.6,1,.3,1,7,5);return i.fin()};Ze.sacs=()=>{let i=new nt;for(let e=0;e<4;e++)for(let t=0;t<9-e;t++){let n=-.9+(t+e*.5)*.225;i.sp(t%2?"#b5a476":"#a3936a",.36,Math.sin(n)*3,.16+e*.26,Math.cos(n)*3-1.8,1.2,.5,.7,7,5)}return i.fin()};Ze.herisson=()=>{let i=new nt,e="#6d4a35";for(let t of[[1,1,.2],[-1,1,.5],[.1,1,-1.1]]){let n=Math.hypot(...t),s=t.map(r=>r/n*1.1);i.base.makeTranslation(0,.85,0),i.bar(e,.1,.1,s.map(r=>-r),s,4),i.base.identity()}return i.fin()};Ze.pieu=()=>new nt().bar("#6b5136",.17,.14,[0,-.3,-1.6],[0,2.7,1.2],8).bar("#5c452e",.12,.12,[.05,0,1],[0,1.9,.4],7).cy("#3a3f3b",.3,.3,.16,0,2.85,1.3,.7).fin();Ze.barbele=()=>{let i=new nt;for(let t=0;t<3;t++)i.bar("#5a4028",.06,.05,[-3+t*3,0,0],[-3+t*3,1.3,0],5);let e=[];for(let t=0;t<=90;t++){let n=t*.7;e.push(new L(-3.4+t/90*6.8,.6+Math.cos(n)*.5,Math.sin(n)*.5))}return i.geo(new Ea(new ts(e),180,.025,3),"#6a6f74"),i.fin()};Ze.lcvp=()=>{let i=new nt,e="#7f8b91",t="#66727a",n=[[4.6,.55,1.45],[2.5,.1,1.62],[-4.4,0,1.62],[-5.4,.1,1.5]];i.peau(n.map(([r,a,o])=>[[o,1.75,r],[o*.85,a-.35,r],[-o*.85,a-.35,r],[-o,1.75,r]]),(r,a,o,l,c)=>c>.5?"#4b555b":a<.35?"#4a565d":e),i.b2(t,.16,.25,9.6,1.6,1.85,-.3).b(e,2.7,.12,2.6,0,1.55,5.3,-.85).b2(t,.1,.1,2.6,1.2,1.63,5.35,-.85).b(t,3,.1,1.7,0,1.75,-4.4).b(e,.9,.6,.7,.7,2,-3.6);let s=[];for(let r=0;r<9;r++)for(let a of[-.95,0,.95])s.push([a,.75,3-r*.72,0,"debout"]);return s.filter((r,a)=>a%2===0).forEach(r=>{i.base.makeTranslation(r[0],r[1],r[2]),i.b("#8f8a5c",.46,.6,.3,0,.95,0).sp("#5a6236",.16,0,1.42,0,1,.95,1.1,8,5).b("#6d6a41",.36,.42,.2,0,1,-.24),i.base.identity()}),i.b("#ffffff",.02,.7,.5,1.64,1.3,-2.6).b("#ffffff",.02,.7,.5,-1.64,1.3,-2.6),i.fin()};Ze.lcvpvide=()=>{let i=new nt,e="#7f8b91",t="#66727a";return i.peau([[4.6,.3,1.45],[2.5,.1,1.62],[-4.4,0,1.62],[-5.4,.1,1.5]].map(([n,s,r])=>[[r,1.75,n],[r*.85,s-.35,n],[r*.8,s+.1,n],[-r*.8,s+.1,n],[-r*.85,s-.35,n],[-r,1.75,n]]),e,!1,!0),i.b("#4b555b",2.7,.1,9.4,0,.25,-.3).b2(t,.16,1.5,9.6,1.55,1.1,-.3).b(e,2.7,.12,2.6,0,.05,5.8,.22).b(t,3,1.4,.2,0,1,-5.2).b(e,.9,1.4,.7,.7,1.4,-3.9),i.fin()};Ze.lct=()=>{let i=new nt,e="#8794a0",t="#667584";i.peau([[24,1.8,4],[20,.4,4.8],[-24,0,4.8],[-28,.8,4.2]].map(([n,s,r])=>[[r,3.4,n],[r*.94,s-.6,n],[-r*.94,s-.6,n],[-r,3.4,n]]),(n,s,r,a,o)=>o>.5?"#59646c":e),i.b2(t,.7,1.6,46,4.5,4,0).b(e,8,.3,6,0,4.4,25.4,-.9).b(e,7.5,3.4,8,0,5,-22).b("#a3b0ba",5,2.2,4,0,7.4,-21).bar(t,.15,.1,[0,8,-22],[0,15,-22]).cy(t,.7,.8,3,2.4,7.5,-25);for(let n of[14,5,-4])i.b("#66703f",2.8,1.5,5.8,0,4,n).sp("#66703f",1.1,0,5,n+.2,1,.5,1.1).cy($t,.12,.14,3,0,5.1,n+2.4,Se/2);return i.fin()};function xc(i,e,t,n,s={}){let a=[],o=[],l=s.proue||2.2,c=s.poupe||.5;for(let d=0;d<=30;d++){let f=d/30,p=e/2-f*e,b=Math.min(1,f*l)**.62,g=Math.min(1,(1-f)/.3*(1-c)+c),m=Math.max(.03,Math.sin(b*Se/2))*g*t/2,v=m*(.55+.45*Math.min(1,f*3.2)),S=n*(1+(s.tonture||.28)*Math.max(0,1-f*2.6)**2+.05*Math.max(0,f-.7)),_=p+(f<.02?n*.35:0);a.push([[m,S,_],[(m+v)/2,S*.45,p],[v,0,p-(f<.1?n*.12:0)],[v*.8,-2,p],[-v*.8,-2,p],[-v,0,p-(f<.1?n*.12:0)],[-(m+v)/2,S*.45,p],[-m,S,_]]),o.push([m*.97,S-.25,_])}i.peau(a,(d,f,p)=>f<-.1?s.bas||"#6b2a22":s.coque||"#5f6c78",!1,!0),i.poly(a[30],s.coque||"#5f6c78");let u=[];for(let d=0;d<30;d++){let[f,p,b]=o[d],[g,m,v]=o[d+1];u.push(f,p,b,-g,m,v,-f,p,b,f,p,b,g,m,v,-g,m,v)}let h=new ht;h.setAttribute("position",new qe(u,3)),h.computeVertexNormals();for(let d=1;d<h.attributes.normal.array.length;d+=3)h.attributes.normal.array[d]=Math.abs(h.attributes.normal.array[d]);return i.geo(h,s.pont||"#b08d5e"),d=>{let f=Math.max(0,Math.min(30,Math.round((e/2-d)/e*30)));return o[f][1]}}function mc(i,e,t,n,s,r,a,o,l,c=0){i.base.makeRotationY(l).setPosition(t,n,s),c&&i.cy(e,r*.85,r*.85,c+1,0,-c/2-.3,0,0,0,0,20),i.peau([0,.55,1].map((u,h)=>{let d=[1,1,.88][h],f=u*r*.62;return[[r*.72*d,f,r*.95*d],[r*d,f,0],[r*.75*d,f,-r*1.05*d],[-r*.75*d,f,-r*1.05*d],[-r*d,f,0],[-r*.72*d,f,r*.95*d]]}),e);for(let u=0;u<a;u++){let h=(u-(a-1)/2)*r*.5;i.cy("#4a545d",r*.055,r*.085,o,h,r*.36,r*.8+o/2,Se/2-.05,0,0,8)}i.base.identity()}var vh=(i,e,t,n,s,r=3.2)=>{i.bar(e,.7,.45,[0,t,n+1],[0,t+s,n],7).bar(e,.5,.35,[r,t,n-3.5],[.6,t+s,n],6).bar(e,.5,.35,[-r,t,n-3.5],[-.6,t+s,n],6),i.b(e,6,2.6,5,0,t+s+1,n).b("#2c3338",6.1,.8,5.1,0,t+s+1.3,n).b(e,5,1.6,4,0,t+s+3.2,n).b(e,6.6,.3,5.6,0,t+s-.4,n)},Cp=(i={})=>()=>{let e=new nt,t=i.c||"#6b7a88",n=i.cl||"#8b9aa7",s=xc(e,186,32,7.5,{coque:t,proue:2.6,poupe:.35,pont:"#a48e6e"});for(let[r,a,o]of[[58,0,0],[45,4,0],[-42,4,Se],[-56,0,Se]])mc(e,t,0,s(r)+a,r,6.2,3,13,o,a);e.b(t,20,4.2,58,0,s(0)+2,1).b(n,14,3.4,40,0,s(0)+5.6,4).b("#a98a60",13.6,.15,39,0,s(0)+7.35,4),e.b(n,11,3.4,8,0,s(0)+9,22).b(n,9,2.8,6,0,s(0)+12,22).b("#2c3338",9.1,.9,6.1,0,s(0)+12.3,22).b(n,13,.4,5,0,s(0)+10.8,23),vh(e,n,s(0)+6,17,21,4),vh(e,n,s(0)+6,-15,20,4),e.cy(t,3,3.4,13,0,s(0)+13,2,0,0,0,18).cy("#1c2023",3.1,3.1,1.6,0,s(0)+19.2,2,0,0,0,18).cy("#0a0b0c",2.6,2.6,.1,0,s(0)+20.05,2);for(let r=0;r<6;r++)for(let a of[1,-1])e.cy("#4a545d",.2,.28,6,a*12.2,s(0)+2.2,24-r*9,0,0,a*Se/2-a*.08,8).b(t,2.5,2.4,3.4,a*10.2,s(0)+2,24-r*9);for(let r=0;r<4;r++)for(let a of[1,-1])e.fus([[3.2,s(0)+5.4,.1,.4],[1.6,s(0)+5.1,1,.8],[-2.4,s(0)+5.1,1,.8],[-3.2,s(0)+5.3,.5,.5]].map(([o,...l])=>[o+13-r*8,...l]),"#d9dcd8",8,a*8.6);return e.bar("#57636d",.35,.25,[0,s(-85),-84],[0,s(-85)+9,-91],6).b("#57636d",1.2,.5,16,6,s(-76)+2,-76).b("#57636d",1.2,.5,16,-6,s(-76)+2,-76),e.bar("#7a8791",.12,.1,[0,s(88),90],[0,s(88)+7,90],5),e.fin()};Ze.cuirasse=Cp();Ze.croiseur=Cp({c:"#7d8c99",cl:"#a0adb7"});Ze.epave=()=>{let i=new nt;return vh(i,"#4b4d4e",1,17,17,4),i.b("#4a4540",14,5,30,0,0,12,.05,0,.12),mc(i,"#54585a",0,1.5,-42,6.2,3,13,Se,3),mc(i,"#54585a",0,0,-56,6.2,3,13,Se+.1),i.b("#3f3b38",24,1.6,60,0,-.6,-45,.02).b("#3a3532",10,6,10,2,0,34,.3,.4,.2).cy("#3c3f41",3,3.3,9,1,4,0,.15,0,.1),i.fin()};Ze.porteavions=()=>{let i=new nt,e="#6c7276",t=258;xc(i,250,27,13,{coque:e,pont:"#5b6064",proue:3.2,poupe:.4}),i.b(e,25,7,190,0,14.5,-8);for(let s=0;s<16;s++)i.b2("#474c50",.3,3,7,12.6,14.5,80-s*11.4);let n=new kn([[-13,-t/2+6],[-11,-t/2],[11,-t/2],[13,-t/2+6],[15,-60],[15,70],[11,t/2-14],[9,t/2-6],[-9,t/2-6],[-11,t/2-14],[-15,70],[-15,-60]].map(s=>new de(...s)));i.geo(new ns(n,{depth:1,bevelEnabled:!1,curveSegments:2}),(s,r,a,o,l)=>Math.abs(l)>.5?"#c4a77c":"#5b6064",0,20,0,Se/2);for(let s=-110;s<116;s+=9)i.b("#a9845a",28,.06,.35,0,20.02,s);i.b("#f4f1e6",.7,.1,200,0,20.06,2).b2("#f4f1e6",.5,.1,170,9,20.06,-10);for(let s=0;s<7;s++)i.b(s%2?"#f4f1e6":"#d3202c",3.4,.1,9,-12+s*4,20.07,-118);i.rond("#f4f1e6",11.5,0,20.12,96,-Se/2,0,0,40).rond("#d8101f",10.5,0,20.16,96,-Se/2,0,0,40);for(let s of[62,0,-66])i.b("#a3835a",13,.08,13,0,20.08,s).b("#7d6242",12,.1,12,0,20.09,s);i.b("#7c8387",4.5,9,14,15.5,24,42).b("#969da1",5.5,2.6,9,15.5,29.5,42).b("#23282b",5.6,1,9.1,15.5,29.9,42).bar("#5b6064",.5,.25,[15.5,30,38],[15.5,44,37],6).b("#5b6064",6,.3,.5,15.5,39,37);for(let s of[20,10])i.cy("#474c50",2.1,2.1,10,17.5,15.5,s,0,0,1.15).cy("#111",1.8,1.8,.2,22.1,13.5,s,0,0,1.15);for(let[s,r]of[[14.5,88],[-14.5,88],[14.5,-70],[-14.5,-70],[-14.5,20]])i.cy("#5b6064",2.6,2.6,1.5,s,17.5,r).bar("#33383b",.16,.12,[s,18.5,r],[s+Math.sign(s)*4,21,r],5);return i.fin()};var Ip=(i,e)=>()=>{let t=new nt,n=xc(t,114,12,5,{coque:i,pont:"#6f7a80",proue:1.9,poupe:.55,tonture:.5});for(let[s,r,a]of[[38,0,0],[30,2.4,0],[-28,2.4,Se],[-40,0,Se]])r&&t.b(e,6,r,7,0,n(s)+r/2,s),mc(t,i,0,n(s)+r,s,2.3,1,5.5,a);t.b(e,8,3,12,0,n(18)+1.5,18).b(e,6,2.6,7,0,n(18)+4.3,19).b("#23282b",6.1,.8,7.1,0,n(18)+4.7,19).bar(e,.4,.2,[0,n(18)+5,15],[0,n(18)+19,13],6).b(e,5,.25,.3,0,n(18)+14,13.5);for(let s of[6,-8])t.cy(i,1.7,2,8,0,n(0)+5,s,-.1,0,0,14).cy("#15181a",1.75,1.75,1.1,0,n(0)+8.6,s-.4,-.1,0,0,14);t.b(e,6,2.2,20,0,n(0)+1,-1).b(e,5,2.4,7,0,n(-20)+1.2,-20).cy("#4a545d",1.1,1.1,6,0,n(0)+3.2,-1,Se/2);for(let s of[1,-1])t.fus([[2.8,n(0)+2.8,.1,.3],[1.2,n(0)+2.6,.8,.6],[-2.6,n(0)+2.6,.7,.5]].map(([r,...a])=>[r+4,...a]),"#d9dcd8",8,s*4.6);return t.fin()};Ze.destroyer=Ip("#7e8e9c","#a2b0bb");Ze.destroyerj=Ip("#62696e","#7e868b");Ze.transport=()=>{let i=new nt,e="#76848f",t="#a9b5bd",n=xc(i,134,18,8.5,{coque:e,pont:"#8c8064",proue:3,poupe:.5});i.b(t,15,5,20,0,n(0)+2.5,0).b(t,13,3,13,0,n(0)+6.5,2).b("#23282b",13.1,.9,13.1,0,n(0)+6.9,2).b(t,11,2.4,7,0,n(0)+9.2,4).cy(e,2.4,2.6,9,0,n(0)+11,-3,0,0,0,16).cy("#15181a",2.45,2.45,1.4,0,n(0)+15.4,-3,0,0,0,16);for(let s of[46,26,-24,-44]){i.b("#6f6a55",9,1,11,0,n(s)+.6,s+(s>0?-7:7)).bar("#8c98a1",.5,.35,[0,n(s),s],[0,n(s)+17,s],7).b("#8c98a1",7,.4,.5,0,n(s)+11,s);for(let r of[1,-1])i.bar("#8c98a1",.22,.18,[r*2.5,n(s)+2,s],[r*3.4,n(s)+13,s-8],5)}for(let s=0;s<5;s++)for(let r of[1,-1])i.fus([[4,n(0)+5,.5,.5],[3,n(0)+5,1.2,.8],[-4,n(0)+5,1.2,.8]].map(([a,...o])=>[a+22-s*11,...o]),"#7f8b91",8,r*9.4);return i.fin()};Ze.ballon=()=>{let i=new nt;return i.fus([[9,0,.3,.3],[7,0,2.4,2.4],[3,0,3.4,3.4],[-2,0,3,3],[-7,0,1.2,1.3],[-9,0,.2,.2]],"#c5ccd0",18),i.aile([[1,0,-4.5,4.5,1],[5,.3,-6,3,.5]],"#b4bcc1").derive([[-.5,-4.5,4.5,1],[-4.8,-6,3,.5]],"#b4bcc1"),i.bar("#8c9499",.06,.06,[0,-3,0],[0,-60,0],4),i.fin()};Ze.para=()=>{let i=new nt,e=16,t=[];for(let n=0;n<=6;n++){let s=n/6*Se*.48;t.push(Array.from({length:e},(r,a)=>{let o=a/e*2*Se,l=4.2*Math.sin(s+.02)*(1+(n===6?.05*Math.cos(o*8):0));return[Math.cos(o)*l,6+3.4*Math.cos(s),Math.sin(o)*l]}))}i.peau(t,(n,s,r)=>Math.floor((Math.atan2(r,n)+Se)/(Se/8)+.5)%2?"#8a9558":"#a3ab6e",!1);for(let n=0;n<8;n++){let s=n/8*2*Se;i.bar("#e8e6d8",.02,.02,[Math.cos(s)*4.15,6.2,Math.sin(s)*4.15],[0,1.6,0],3)}return Mh(i,"us","debout"),i.fin()};Ze.caisson=()=>{let i=new nt;i.b("#a5a69c",17,14,60,0,3,0).b("#8a8b82",13,.4,55,0,10.1,0);for(let e=0;e<6;e++)i.b("#a5a69c",16,.8,.8,0,10.2,-25+e*10);return i.cy("#5a625c",2.4,2.4,1.6,0,11,22).bar("#33383b",.2,.16,[0,12,22],[0,14.5,27],5),i.fin()};Ze.mur=()=>{let i=new nt;i.b("#ffffff",1,1,1,0,.5,0);let e=new kn([[-.5,0],[.5,0],[0,.5]].map(t=>new de(...t)));i.geo(new ns(e,{depth:1,bevelEnabled:!1}),"#ffffff",-.5,1,0,0,Se/2);for(let t of[.51,-.51])for(let n of[-.32,0,.32])i.plat([[-.06,-.16],[.06,-.16],[.06,.16],[-.06,.16]],"#3d4a55",n,.5,t,0,t<0?Se:0,0);return i.fin()};Ze.toit=()=>{let i=new nt;for(let e of[1,-1])i.poly([[-.54,1.56,0],[.54,1.56,0],[.54,.95,e*.6],[-.54,.95,e*.6]],"#ffffff");return i.b("#c9b8a6",.07,.4,.09,.28,1.55,.08),i.fin()};Ze.arbre=()=>{let i=new nt;i.cy("#5f4a33",.3,.45,3,0,1.5,0,0,0,0,6);let e=["#4f7f36","#5f933f","#41702f","#6da048"];for(let t=0;t<7;t++){let n=t*2.4,s=new xr(1.7+Le(t)*.8,t<4?1:0),r=s.attributes.position;for(let a=0;a<r.count;a++){let o=1+(Le(Math.round(r.getX(a)*31)+Math.round(r.getY(a)*57)+Math.round(r.getZ(a)*91))-.5)*.35;r.setXYZ(a,r.getX(a)*o,r.getY(a)*o,r.getZ(a)*o)}s.setAttribute("normal",new bt(Float32Array.from(r.array,(a,o)=>a/2.1),3)),i.geo(s,(a,o)=>e[Math.floor(Le(Math.round(a*5+o*9)+t)*4)],t?Math.cos(n)*1.7:0,4+(t?Le(t+5)*2.6:3.2),t?Math.sin(n)*1.7:0)}return i.fin()};Ze.bosquet=()=>{let i=new nt,e=["#4b7a34","#5a8c3c","#3f6c2f","#699c45"];for(let t=0;t<5;t++){let n=t*2.4,s=new xr(2+Le(t)*.8,t?0:1),r=s.attributes.position;s.setAttribute("normal",new bt(Float32Array.from(r.array,a=>a/2.4),3)),i.geo(s,(a,o)=>e[Math.floor(Le(Math.round(a*5+o*9)+t)*4)],t?Math.cos(n)*1.9:0,t?2.2+Le(t+5)*1.6:4.4,t?Math.sin(n)*1.9:0)}return i.fin()};Ze.palmier=()=>{let i=new nt;i.bar("#8a7150",.3,.2,[0,0,0],[.6,5,.2],6).bar("#8a7150",.2,.16,[.6,5,.2],[1.5,9,.5],6);for(let e=0;e<9;e++){let t=e*Se*2/9,n=Math.cos(t),s=Math.sin(t),r=a=>[1.5+n*a,9+.8*Math.sin(a*1.1)-a*a*.1,.5+s*a];for(let a=0;a<4;a++){let o=r(a),l=r(a+1),c=.5-a*.1;i.poly([[o[0]-s*c,o[1],o[2]+n*c],[o[0]+s*c,o[1],o[2]-n*c],[l[0]+s*c*.7,l[1],l[2]-n*c*.7],[l[0]-s*c*.7,l[1],l[2]+n*c*.7]],e%2?"#5d9440":"#4a7f36")}}return i.fin()};Ze.hangar=()=>{let i=new nt,e=[];for(let t of[-18,18])e.push(Array.from({length:12},(n,s)=>{let r=s/11*Se;return[Math.cos(r)*16,4+Math.sin(r)*8,t]}).concat([[-16,0,t],[16,0,t]]));i.peau(e,(t,n,s,r,a,o)=>Math.abs(o)>.5?"#d8d2bd":a>.1?Math.floor((s+18)/3)%2?"#7d9a8e":"#8ba79b":"#cfc8b1"),i.b("#454d50",22,7,.3,0,3.5,18.1);for(let t=0;t<6;t++)i.b("#5f696c",.3,7,.4,-10+t*4,3.5,18.15);return i.fin()};Ze.cuve=()=>new nt().cy("#ecebe2",12,12,10,0,5,0,0,0,0,28).cy("#c9cbc5",.5,12.2,1.6,0,10.8,0,0,0,0,28).bar("#9da19b",.3,.3,[12.3,0,0],[12.3,10,0],5).fin();Ze.phare=()=>new nt().cy("#f0eee6",2.5,3.4,26,0,13,0).fin();function Th(i,e){if(e===Ku)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ir||e===Wa){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Ir)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Pp(i){let e=new Map,t=new Map,n=i.clone();return Lp(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Lp(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Lp(i.children[n],e.children[n],t)}var vc=class extends gi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ph(t)}),this.register(function(t){return new Lh(t)}),this.register(function(t){return new Dh(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new Nh(t)}),this.register(function(t){return new Uh(t)}),this.register(function(t){return new Oh(t)}),this.register(function(t){return new Bh(t)}),this.register(function(t){return new Ih(t)}),this.register(function(t){return new kh(t)}),this.register(function(t){return new Fh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new zh(t)}),this.register(function(t){return new Rh(t)}),this.register(function(t){return new _c(t,dt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new _c(t,dt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new qh(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=ki.extractUrlBase(e);a=ki.resolveURL(c,this.path)}else a=ki.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new yr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Op){try{a[dt.KHR_BINARY_GLTF]=new Xh(e)}catch(h){s&&s(h);return}r=JSON.parse(a[dt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Qh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case dt.KHR_MATERIALS_UNLIT:a[h]=new Ch;break;case dt.KHR_DRACO_MESH_COMPRESSION:a[h]=new jh(r,this.dracoLoader);break;case dt.KHR_TEXTURE_TRANSFORM:a[h]=new Kh;break;case dt.KHR_MESH_QUANTIZATION:a[h]=new Jh;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function jv(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Ot(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var dt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Rh=class{constructor(e){this.parser=e,this.name=dt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new De(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],mn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ts(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Fa(u),c.distance=h;break;case"spot":c=new Da(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),yi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Ch=class{constructor(){this.name=dt.KHR_MATERIALS_UNLIT}getMaterialType(){return un}extendParams(e,t,n){let s=[];e.color=new De(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],mn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,It))}return Promise.all(s)}},Ih=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Ph=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new de(r,r)}return Promise.all(s)}},Lh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Dh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Fh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Nh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new De(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],mn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,It)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Uh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Oh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new De().setRGB(r[0],r[1],r[2],mn),Promise.all(s)}},Bh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IOR}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},kh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new De().setRGB(r[0],r[1],r[2],mn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,It)),Promise.all(s)}},zh=class{constructor(e){this.parser=e,this.name=dt.EXT_MATERIALS_BUMP}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Gh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Hh=class{constructor(e){this.parser=e,this.name=dt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Vh=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Wh=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},_c=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},qh=class{constructor(e){this.name=dt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Vn.TRIANGLES&&c.mode!==Vn.TRIANGLE_STRIP&&c.mode!==Vn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let p of h){let b=new We,g=new L,m=new Xt,v=new L(1,1,1),S=new Zn(p.geometry,p.material,d);for(let T=0;T<d;T++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,T),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,T),l.SCALE&&v.fromBufferAttribute(l.SCALE,T),S.setMatrixAt(T,b.compose(g,m,v));let _=null;for(let T in l)if(T==="_COLOR_0"){let w=l[T];S.instanceColor=new Pn(w.array,w.itemSize,w.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(_===null){let x=S.geometry;_=new ht,_.name=x.name;for(let M in x.attributes)_.setAttribute(M,x.attributes[M]);for(let M in x.morphAttributes)_.morphAttributes[M]=x.morphAttributes[M];x.index!==null&&_.setIndex(x.index),_.morphTargetsRelative=x.morphTargetsRelative;for(let M of x.groups)_.addGroup(M.start,M.count,M.materialIndex);x.boundingBox!==null&&(_.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(_.boundingSphere=x.boundingSphere.clone()),_.drawRange.start=x.drawRange.start,_.drawRange.count=x.drawRange.count,_.userData=Object.assign({},x.userData),S.geometry=_}let w=l[T];_.setAttribute(T,new Pn(w.array,w.itemSize,w.normalized))}Pt.prototype.copy.call(S,p),this.parser.assignFinalMaterial(S),f.push(S)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Op="glTF",$a=12,Dp={JSON:1313821514,BIN:5130562},Xh=class{constructor(e){this.name=dt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,$a),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Op)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-$a,r=new DataView(e,$a),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Dp.JSON){let c=new Uint8Array(e,$a+a,o);this.content=n.decode(c)}else if(l===Dp.BIN){let c=$a+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},jh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=dt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let h=$h[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=$h[u]||u.toLowerCase();if(a[u]!==void 0){let d=n.accessors[e.attributes[u]],f=Ur[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let p in f.attributes){let b=f.attributes[p],g=l[p];g!==void 0&&(b.normalized=g)}h(f)},o,c,mn,d)})})}},Kh=class{constructor(){this.name=dt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Jh=class{constructor(){this.name=dt.KHR_MESH_QUANTIZATION}},yc=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,p=e*c,b=p-c,g=-2*f+3*d,m=f-d,v=1-g,S=m-d+h;for(let _=0;_!==o;_++){let T=a[b+_+o],w=a[b+_+l]*u,x=a[p+_+o],M=a[p+_]*u;r[_]=v*T+S*w+g*x+m*M}return r}},Kv=new Xt,Yh=class extends yc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Kv.fromArray(r).normalize().toArray(r),r}},Vn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ur={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Fp={9728:Ut,9729:Gt,9984:Tl,9985:Er,9986:Is,9987:Gn},Np={33071:Un,33648:sr,10497:ci},Ah={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},$h={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ss={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Jv={CUBICSPLINE:void 0,LINEAR:ms,STEP:ps},wh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Yv(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new sn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:bi})),i.DefaultMaterial}function Ns(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function yi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function $v(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function Zv(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Qv(i){let e,t=i.extensions&&i.extensions[dt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Eh(t.attributes):e=i.indices+":"+Eh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Eh(i.targets[n]);return e}function Eh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Zh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function e_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var t_=new We,Qh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new jv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Ia(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Na(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new yr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Ns(r,o,s),yi(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())r(u,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[dt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(ki.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Ah[s.type],o=Ur[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new bt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Ah[s.type],c=Ur[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,b,g;if(f&&f!==h){let m=Math.floor(d/f),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,S=t.cache.get(v);S||(b=new c(o,m*f,s.count*f/u),S=new ur(b,f/u),t.cache.add(v,S)),g=new hr(S,l,d%f/u,p)}else o===null?b=new c(s.count*l):b=new c(o,d,s.count*l),g=new bt(b,l,p);if(s.sparse!==void 0){let m=Ah.SCALAR,v=Ur[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,T=new v(a[1],S,s.sparse.count*m),w=new c(a[2],_,s.sparse.count*l);o!==null&&(g=new bt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let x=0,M=T.length;x<M;x++){let C=T[x];if(g.setX(C,w[x*l]),l>=2&&g.setY(C,w[x*l+1]),l>=3&&g.setZ(C,w[x*l+2]),l>=4&&g.setW(C,w[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return u.magFilter=Fp[d.magFilter]||Gt,u.minFilter=Fp[d.minFilter]||Gn,u.wrapS=Np[d.wrapS]||ci,u.wrapT=Np[d.wrapT]||ci,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Ut&&u.minFilter!==Gt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let b=f;t.isImageBitmapLoader===!0&&(b=function(g){let m=new Bt(g);m.needsUpdate=!0,f(m)}),t.load(ki.resolveURL(d,r.path),b,void 0,p)})})}let h=u.then(function(d){return c===!0&&o.revokeObjectURL(l),yi(d,a),d.userData.mimeType=a.mimeType||e_(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[dt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[dt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[dt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new pr,gn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new fr,gn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return sn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[dt.KHR_MATERIALS_UNLIT]){let h=s[dt.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new De(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],mn),o.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,It)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Tt);let u=r.alphaMode||wh.OPAQUE;if(u===wh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===wh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==un&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new de(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==un&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==un){let h=r.emissiveFactor;o.emissive=new De().setRGB(h[0],h[1],h[2],mn)}return r.emissiveTexture!==void 0&&a!==un&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,It)),Promise.all(c).then(function(){let h=new a(o);return r.name&&(h.name=r.name),yi(h,r),t.associations.set(h,{materials:e}),r.extensions&&Ns(s,h,r),h})}createUniqueName(e){let t=wt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[dt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Up(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=Qv(c),h=s[u];if(h)a.push(h.promise);else{let d;c.extensions&&c.extensions[dt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Up(new ht,c,t),c.mode===Vn.TRIANGLE_STRIP?d=d.then(f=>Th(f,Wa)):c.mode===Vn.TRIANGLE_FAN&&(d=d.then(f=>Th(f,Ir))),s[u]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?Yv(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,p=u.length;f<p;f++){let b=u[f],g=a[f],m,v=c[f];if(g.mode===Vn.TRIANGLES||g.mode===Vn.TRIANGLE_STRIP||g.mode===Vn.TRIANGLE_FAN||g.mode===void 0){let S=r.isSkinnedMesh===!0,_=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");S&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=S&&_?new oa(b,v):new Mt(b,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===Vn.LINES)m=new ca(b,v);else if(g.mode===Vn.LINE_STRIP)m=new vs(b,v);else if(g.mode===Vn.LINE_LOOP)m=new ua(b,v);else if(g.mode===Vn.POINTS)m=new _s(b,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&Zv(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),yi(m,r),g.extensions&&Ns(s,m,g),t.assignFinalMaterial(m),h.push(m)}for(let f=0,p=h.length;f<p;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Ns(s,h[0],r),h[0];let d=new Rn;r.extensions&&Ns(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=h.length;f<p;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new jt(lc.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ms(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),yi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h){o.push(h);let d=new We;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new la(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],p=s.samplers[f.sampler],b=f.target,g=b.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,v=s.parameters!==void 0?s.parameters[p.output]:p.output;b.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),c.push(p),u.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],p=h[2],b=h[3],g=h[4],m=[];for(let S=0,_=d.length;S<_;S++){let T=d[S],w=f[S],x=p[S],M=b[S],C=g[S];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let R=n._createAnimationTracks(T,w,x,M,C);if(R)for(let P=0;P<R.length;P++)m.push(R[P])}let v=new _r(r,void 0,m);return yi(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,t_)});for(let f=0,p=h.length;f<p;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,p=h[0];u.pivot=new L().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new dr:c.length>1?u=new Rn:c.length===1?u=c[0]:u=new Pt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),yi(u,r),r.extensions&&Ns(n,u,r),r.matrix!==void 0){let h=new We;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Rn;n.name&&(r.name=s.createUniqueName(n.name)),yi(r,n),n.extensions&&Ns(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){let d=l[u];d.parent!==null?r.add(Pp(d)):r.add(d)}let c=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof gn||d instanceof Bt)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}ss[r.path]===ss.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(ss[r.path]){case ss.weights:u=Ui;break;case ss.rotation:u=mi;break;case ss.translation:case ss.scale:u=Bi;break;default:n.itemSize===1?u=Ui:u=Bi;break}let h=s.interpolation!==void 0?Jv[s.interpolation]:ms,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let b=new u(l[f]+"."+ss[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Zh(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof mi?Yh:yc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function n_(i,e,t){let n=e.attributes,s=new In;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),o.normalized){let u=Zh(Ur[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new L,l=new L;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let b=Zh(Ur[d.componentType]);l.multiplyScalar(b)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new cn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Up(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=$h[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ct.workingColorSpace!==mn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ct.workingColorSpace}" not supported.`),yi(i,e),n_(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?$v(i,e.targets,t):i})}var Bp=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var v=new Uint8Array(m.length),S=0;S<m.length;++S){var _=m.charCodeAt(S);v[S]=_>96?_-97:_>64?_-39:_+4}for(var T=0,S=0;S<m.length;++S)v[T++]=v[S]<60?n[v[S]]:(v[S]-60)*64+v[++S];return v.buffer.slice(0,T)}function l(m,v,S,_,T,w,x){var M=m.exports.sbrk,C=_+3&-4,R=M(C*T),P=M(w.length),z=new Uint8Array(m.exports.memory.buffer);z.set(w,P);var $=v(R,_,T,P,w.length);if($==0&&x&&x(R,C,T),S.set(z.subarray(R,R+_*T)),M(R-M(0)),$!=0)throw new Error("Malformed buffer data: "+$)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],d=0;function f(m){var v={object:new Worker(m),pending:0,requests:{}};return v.object.onmessage=function(S){var _=S.data;v.pending-=_.count,v.requests[_.id][_.action](_.value),delete v.requests[_.id]},v}function p(m){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),S=new Blob([v],{type:"text/javascript"}),_=URL.createObjectURL(S),T=h.length;T<m;++T)h[T]=f(_);for(var T=m;T<h.length;++T)h[T].object.postMessage({});h.length=m,URL.revokeObjectURL(_)}function b(m,v,S,_,T){for(var w=h[0],x=1;x<h.length;++x)h[x].pending<w.pending&&(w=h[x]);return new Promise(function(M,C){var R=new Uint8Array(S),P=++d;w.pending+=m,w.requests[P]={resolve:M,reject:C},w.object.postMessage({id:P,count:m,size:v,source:R,mode:_,filter:T},[R.buffer])})}function g(m){var v=m.data;self.ready.then(function(S){if(!v.id)return self.close();try{var _=new Uint8Array(v.count*v.size);l(S,S.exports[v.mode],_,v.count,v.size,v.source,S.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:_},[_.buffer])}catch(T){self.postMessage({id:v.id,count:v.count,action:"reject",value:T})}})}return{ready:a,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,v,S,_,T){l(r,r.exports.meshopt_decodeVertexBuffer,m,v,S,_,r.exports[c[T]])},decodeIndexBuffer:function(m,v,S,_){l(r,r.exports.meshopt_decodeIndexBuffer,m,v,S,_)},decodeIndexSequence:function(m,v,S,_){l(r,r.exports.meshopt_decodeIndexSequence,m,v,S,_)},decodeGltfBuffer:function(m,v,S,_,T,w){l(r,r.exports[u[T]],m,v,S,_,r.exports[c[w]])},decodeGltfBufferAsync:function(m,v,S,_,T){return h.length>0?b(m,v,S,u[_],c[T]):a.then(function(){var w=new Uint8Array(m*v);return l(r,r.exports[u[_]],w,m,v,S,r.exports[c[T]]),w})}}})();var Us=i=>window.T3D_FICHIERS?.[i]||(document.querySelector('script[src*="tactique3d"]')?.src||"").replace(/tactique3d.*$/,"3d/")+i,i_="stuka bombardier zero kate val b17 blenheim planeur c47 p40 panzer sherman semichenille camion camionus jeep canon canonfr canot ponton lcvp lcvpvide lct bunker para croiseur cuirasse epave destroyer destroyerj porteavions de_debout de_court1 de_court2 de_genou de_couche us_debout us_court1 us_court2 us_genou us_couche fr_genou fr_debout".split(" "),Gp=new Map,Sc=new Map,kp=null,Za=null,Hp=i=>Gp.get(i),s_=i=>{if(Za)return Za;let e=new bs,t=new Ht({side:Kt,vertexShader:"varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 v;void main(){float y=normalize(v).y;vec3 c=mix(vec3(.95,.97,1.),vec3(.34,.55,.9),smoothstep(0.,.8,y));c=mix(c,vec3(.33,.31,.24),smoothstep(.02,-.12,y));c+=vec3(9.,8.,6.4)*pow(max(0.,dot(normalize(v),normalize(vec3(-.55,.62,.4)))),90.);gl_FragColor=vec4(c,1.);}"});e.add(new Mt(new Qn(5,48,32),t));let n=new Dr(i);return Za=n.fromScene(e,.02).texture,n.dispose(),Za},r_=i=>{let e=new sn({map:i,vertexColors:!0,roughness:.62,metalness:.08,side:Tt,envMap:Za,envMapIntensity:.75});return e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*.16;")},e},Vp=(i,e)=>(s_(i),kp||=new vc().setMeshoptDecoder(Bp),Promise.all(e.filter(t=>i_.includes(t)).map(t=>(Sc.has(t)||Sc.set(t,kp.loadAsync(Us("m/"+t+".glb")).then(n=>{let s=n.scene.getObjectByName("a"),r=n.scene.getObjectByName("b"),a=s.material.map;a.anisotropy=4,s.geometry.computeBoundingSphere(),Gp.set(t,{a:s.geometry,b:r?.geometry,mat:r_(a),helices:n.scene.userData.helices||[],r:s.geometry.boundingSphere.radius})}).catch(()=>{Sc.delete(t)})),Sc.get(t))))),Ac=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]},td=(i,e)=>{let t=new di(i);return t.colorSpace=It,t.anisotropy=8,e&&(t.wrapS=t.wrapT=ci),t},nd=i=>{let e;return()=>e||=i()},Mc=nd(()=>{let[i,e]=Ac(1024,512),[t,n]=Ac(1024,512),s=["#33491f","#3e5a26","#4b6b2e","#5a7d38","#6b8f45","#809f55"];e.fillStyle="#43602a",e.fillRect(0,0,1024,512),n.fillStyle="#000",n.fillRect(0,0,1024,512),n.fillStyle=n.strokeStyle="#fff";let r=(o,l,c,u)=>{for(let h of[e,n])h.save(),h.translate(o,l),h.rotate(c),h.beginPath(),h.ellipse(0,0,u,u*.48,0,0,7),h.fill(),h.restore()};for(let o=0;o<2600;o++){let l=Le(o)*2*Se,c=Math.sqrt(Le(o+3e3))*238*(.74+.16*Math.sin(l*5+1)+.1*Math.sin(l*11)),u=256+Math.cos(l)*c,h=256+Math.sin(l)*c,d=o/2600*2.6+(1-(h+u*.4)/700)*2+Le(o+40)*1.4-.3;e.fillStyle=s[Math.max(0,Math.min(5,Math.floor(d)))],r(u,h,Le(o+9e3)*7,8+Le(o+6e3)*9)}for(let o=0;o<150;o++){let l=o/150,c=506-l*500,u=120*Math.sin(Math.min(1,l*3+.15)*Se/2)*(1-l*l*.75);for(let h of[1,-1])for(let d of[e,n])d===e&&(e.strokeStyle=["#4a6f30","#5d8a3c","#3d5f2a","#739c4b"][(o+(h>0?1:0))%4]),d.lineWidth=d===e?8:5.5,d.beginPath(),d.moveTo(640,c),d.quadraticCurveTo(640+h*u*.5,c-22,640+h*u,c+18),d.stroke()}e.strokeStyle="#a8a158";for(let o of[e,n])o.lineWidth=8,o.beginPath(),o.moveTo(640,512),o.lineTo(640,8),o.stroke();n.fillRect(800,0,224,512),e.fillStyle="#75624a",e.fillRect(800,0,224,512);for(let o=0;o<500;o++)e.fillStyle=Le(o)>.5?"rgba(40,30,20,.35)":"rgba(190,170,140,.25)",e.fillRect(800+Le(o+50)*224,Le(o+700)*512,3+Le(o)*5,14+Le(o+9)*40);let a=td(i);return a.alpha=new di(t),a}),a_=[0,0,.5,1],zp=[.5,0,.75,1],o_=[.82,.05,.98,.95],rs=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[]}q(e,[t,n,s,r],a=1,o,l=a){let c=e.map(d=>new L(...d)),u=o||c[1].clone().sub(c[0]).cross(c[3].clone().sub(c[0])).normalize(),h=[[t,n],[s,n],[s,r],[t,r]];for(let d of[0,1,2,0,2,3]){this.p.push(...e[d]);let f=Array.isArray(u)?u[d]:u;this.n.push(f.x,f.y,f.z),this.u.push(...h[d]);let p=d<2?a:l,b=Array.isArray(p)?p:[p,p,p];this.c.push(...b)}return this}tronc(e,t,n,s,r=6){for(let a=0;a<r;a++){let o=d=>{let f=d/r*2*Se;return[Math.cos(f),Math.sin(f)]},[l,c]=o(a),[u,h]=o(a+1);this.q([[e[0]+l*n,e[1],e[2]+c*n],[e[0]+u*n,e[1],e[2]+h*n],[t[0]+u*s,t[1],t[2]+h*s],[t[0]+l*s,t[1],t[2]+c*s]],o_,.8,[new L(l,0,c),new L(u,0,h),new L(u,0,h),new L(l,0,c)])}return this}touffe(e,t,n,s,r,a,o){let l=new L(e-r[0],(t-r[1])*1.1+.25,n-r[2]).normalize(),c=new L(Math.cos(o),.25*Math.sin(o*3),Math.sin(o)),u=c.clone().sub(l.clone().multiplyScalar(c.dot(l)*.72)).normalize(),h=l.clone().cross(u).normalize(),d=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([p,b])=>[e+(u.x*p+h.x*b)*s,t+(u.y*p+h.y*b)*s,n+(u.z*p+h.z*b)*s]),f=d.map(p=>new L(p[0]-r[0],p[1]-r[1]+.8,p[2]-r[2]).normalize());return this.q(d,a_,a,f)}fin(e,t={}){let n=new ht;return n.setAttribute("position",new qe(this.p,3)),n.setAttribute("normal",new qe(this.n,3)),n.setAttribute("uv",new qe(this.u,2)),n.setAttribute("color",new qe(this.c,3)),n.mat=()=>t.alphaTest?new Ra({map:e(),alphaMap:e().alpha,vertexColors:!0,side:Tt,...t}):new sn({map:e(),vertexColors:!0,roughness:.9,side:Tt,...t}),n}},Tc={alphaTest:.42},ed=(i,e,t,n,s,r,a=1)=>{for(let o=0;o<s;o++){let l=o*2.399,c=1-(o+.5)/s*1.55,u=Math.sqrt(Math.max(.05,1-c*c)),h=.72+Le(o+r)*.3;i.touffe(e[0]+Math.cos(l)*u*t*h,e[1]+c*n*h,e[2]+Math.sin(l)*u*t*h,t*a*(.5+Le(o*3+r)*.18),e,.62+.42*(c*.5+.5)+(Le(o+r*7)-.5)*.16,o*1.7+r)}},Wp={arbre:()=>{let i=new rs;return i.tronc([0,0,0],[0,4,0],.42,.26),ed(i,[0,6,0],3.1,3.3,34,1),i.fin(Mc,Tc)},bosquet:()=>{let i=new rs;for(let[e,t,n,s,r]of[[0,0,2.5,4.2,1],[2.1,1.1,1.9,3.1,5],[-1.7,1.7,2,3.4,9],[-.6,-2.2,1.9,3,13]])i.tronc([e,0,t],[e,s-1,t],.22,.14,4),ed(i,[e,s,t],n,n*.95,n>2.2?15:10,r);return i.fin(Mc,Tc)},foret:()=>{let i=new rs;for(let[t,n,s,r,a]of[[0,0,2.5,4.2,1],[2.1,1.1,1.9,3.1,5],[-1.7,1.7,2,3.4,9],[-.6,-2.2,1.9,3,13]])ed(i,[t,r,n],s,s*.95,s>2.2?6:4,a,1.45);let e=i.fin(Mc,Tc);return e.ombre=()=>{let t=[];for(let[s,r,a,o]of[[0,0,3,4.2],[2.1,1.1,2.3,3.1],[-1.7,1.7,2.4,3.4],[-.6,-2.2,2.3,3]])t.push(...new Aa(a,0).translate(s,o,r).attributes.position.array);let n=new ht;return n.setAttribute("position",new qe(t,3)),n},e},palmier:()=>{let i=new rs;i.tronc([0,0,0],[.6,5,.2],.3,.2).tronc([.6,5,.2],[1.5,9,.5],.2,.15);for(let e=0;e<13;e++){let t=e*2.399,n=Math.cos(t),s=Math.sin(t),r=.35+Le(e)*.5,a=o=>[1.5+n*o*1.05,9+o*r-o*o*.17,.5+s*o*1.05];for(let o=0;o<4;o++){let l=a(o),c=a(o+1),u=.85;i.q([[l[0]-s*u,l[1]-.15,l[2]+n*u],[l[0]+s*u,l[1]-.15,l[2]-n*u],[c[0]+s*u,c[1]-.15,c[2]-n*u],[c[0]-s*u,c[1]-.15,c[2]+n*u]],[zp[0],o/4,zp[2],(o+1)/4],1.05)}}return i.fin(Mc,Tc)},mur:()=>{let i=new rs,e=[0,0,.625,1],t=[.625,0,1,1],n=[.66,.72,.98,.98];for(let s of[1,-1])i.q([[-.5*s,0,.5*s],[.5*s,0,.5*s],[.5*s,1,.5*s],[-.5*s,1,.5*s]],e).q([[.5*s,0,.5*s],[.5*s,0,-.5*s],[.5*s,1,-.5*s],[.5*s,1,.5*s]],t),i.q([[.5*s,1,.5],[.5*s,1,-.5],[.5*s,1.5,0],[.5*s,1.5,0]],n);return i.fin(l_)},toit:()=>{let i=new rs,e=[.02,.02,.1,.1];for(let l of[1,-1])i.q([[-.55,.93,l*.61],[.55,.93,l*.61],[.55,1.56,0],[-.55,1.56,0]].map(c=>l>0?c:[-c[0],c[1],c[2]]),[0,0,1,1]),i.q([[-.55,.88,l*.6],[.55,.88,l*.6],[.55,.94,l*.615],[-.55,.94,l*.615]],[0,.02,1,.06],.55);let t=.045,n=.085,s=1.25,r=1.82,a=.3,o=.06;for(let[l,c,u,h]of[[-t,n,t,n],[t,n,t,-n],[t,-n,-t,-n],[-t,-n,-t,n]])i.q([[a+l,s,o+c],[a+u,s,o+h],[a+u,r,o+h],[a+l,r,o+c]],e,[1.1,.8,.7]);return i.q([[a-t,r,o+n],[a+t,r,o+n],[a+t,r,o-n],[a-t,r,o-n]],e,.3),i.fin(c_)}},l_=nd(()=>{let[i,e]=Ac(1024,512);e.fillStyle="#f4f0e6",e.fillRect(0,0,1024,512);for(let s=0;s<2600;s++){e.fillStyle=Le(s)>.5?"rgba(120,100,70,.05)":"rgba(255,255,255,.09)";let r=6+Le(s+9)*34;e.beginPath(),e.ellipse(Le(s+100)*1024,Le(s+5e3)*512,r,r*.6,0,0,7),e.fill()}let t=e.createLinearGradient(0,512,0,380);t.addColorStop(0,"rgba(70,60,48,.6)"),t.addColorStop(1,"rgba(70,60,48,0)"),e.fillStyle=t,e.fillRect(0,380,1024,132),e.fillStyle="#b8ab93",e.fillRect(0,486,1024,26);for(let s of[0,624,640,1008])for(let r=0;r<512;r+=32)e.fillStyle=r%64?"#d2c5ac":"#c4b69c",e.fillRect(s,r,r%64?16:24,30);let n=(s,r,a,o,l)=>{e.fillStyle="#cdbfa5",e.fillRect(s-8,r-10,a+16,o+22),e.fillStyle="#26323b",e.fillRect(s,r,a,o),e.fillStyle="rgba(150,190,215,.5)",e.beginPath(),e.moveTo(s,r),e.lineTo(s+a,r),e.lineTo(s,r+o*.7),e.fill(),e.strokeStyle="#efe9da",e.lineWidth=5,e.strokeRect(s,r,a,o),e.beginPath(),e.moveTo(s+a/2,r),e.lineTo(s+a/2,r+o),e.moveTo(s,r+o*.5),e.lineTo(s+a,r+o*.5),e.stroke();for(let c of[s-a*.5-9,s+a+9]){e.fillStyle=l,e.fillRect(c,r-4,a*.5,o+8),e.fillStyle="rgba(0,0,0,.22)";for(let u=0;u<o;u+=9)e.fillRect(c+3,r+u,a*.5-6,3)}};for(let s of[80,290,500])n(s,70,54,100,"#5f7a6c");for(let s of[80,500])n(s,296,54,110,"#5f7a6c");return e.fillStyle="#cdbfa5",e.fillRect(274,280,86,210),e.fillStyle="#5b4030",e.fillRect(284,290,66,200),e.fillStyle="#26323b",e.fillRect(292,300,50,44),n(790,90,50,90,"#5f7a6c"),n(790,300,50,96,"#5f7a6c"),td(i)}),c_=nd(()=>{let[i,e]=Ac(1024,512);e.fillStyle="#8c8c8c",e.fillRect(0,0,1024,512);for(let t=0;t<22;t++)for(let n=-1;n<46;n++){let s=176+Le(n*7+t*131)*74,r=n*23+t%2*11.5,a=t*24;e.fillStyle=`rgb(${s},${s-Le(n+t*9)*10},${s-Le(n+t*5)*16})`,e.beginPath(),e.moveTo(r,a),e.lineTo(r+22,a),e.lineTo(r+22,a+18),e.quadraticCurveTo(r+11,a+30,r,a+18),e.fill(),e.fillStyle="rgba(0,0,0,.28)",e.fillRect(r,a,23,5),e.fillRect(r+21,a,2,20)}for(let t=0;t<90;t++)e.fillStyle=Le(t)>.6?"rgba(80,100,50,.16)":"rgba(30,25,20,.13)",e.beginPath(),e.ellipse(Le(t+20)*1024,Le(t+90)*512,20+Le(t)*50,10+Le(t+5)*26,0,0,7),e.fill();return td(i)}),wc=()=>{let e=new Uint8Array(589824),t=(r,a)=>{let o=Math.sin(r*127.1+a*311.7)*43758.5453;return o-Math.floor(o)},n=(r,a)=>{let o=Math.floor(r),l=Math.floor(a),c=r-o,u=a-l;return c=c*c*(3-2*c),u=u*u*(3-2*u),(t(o,l)*(1-c)+t(o+1,l)*c)*(1-u)+(t(o,l+1)*(1-c)+t(o+1,l+1)*c)*u};for(let r=0;r<4;r++){let a=new Float32Array(36864);for(let o=0;o<192;o++)for(let l=0;l<192;l++){let c=l/192*2-1,u=o/192*2-1,h=r*37.3,d=0,f=.5,p=2.3;for(let g=0;g<5;g++){let m=Math.abs(n(c*p+h,u*p+h*.7+g*9)*2-1);d+=f*(1-m),f*=.52,p*=2.05}let b=Math.hypot(c,u)+(n(c*2.1+h+50,u*2.1)-.5)*.5;a[o*192+l]=Math.max(0,Math.min(1,(1-b)*1.55*(.35+d*.95)))}for(let o=0;o<192;o++)for(let l=0;l<192;l++){let c=a[o*192+l],u=(f,p)=>a[Math.max(0,Math.min(191,o+p))*192+Math.max(0,Math.min(191,l+f))],h=0;for(let f of[3,7,14])h+=c-u(-f,f);let d=((o+(r>>1)*192)*192*2+l+r%2*192)*4;e[d]=c*255,e[d+1]=Math.max(0,Math.min(255,128+h*150)),e[d+3]=255}}let s=new hi(e,384,384);return s.minFilter=s.magFilter=Gt,s.needsUpdate=!0,s};var u_=100;async function qp(i,e,t=1.5){let n=await(await fetch(e)).arrayBuffer(),s=new DataView(n),r=s.getUint32(0,!0),a=4,o=0,l=0,c=[];for(let M=0;M<r;M++){let C=s.getUint8(a),R=[C,s.getUint8(a+1)/4,s.getUint8(a+2),s.getUint8(a+3),s.getUint8(a+4),a+5];a+=5+C*4;let P=C===4&&R[4]===0;R.push(P),o+=C*3+(P?2:0),l+=C*6+(P?18:(C-2)*3),c.push(R)}let u=new Float32Array(o*3),h=new Float32Array(o*4),d=new Float32Array(o*2),f=new Uint32Array(l),p=0,b=0,g=i.u*t;for(let M=0;M<r;M++){let[C,R,P,z,$,D,G]=c[M],H=[],V=1e9;for(let be=0;be<C;be++){let W=(s.getUint16(D+be*4,!0)/65535-.5)*u_,xe=(s.getUint16(D+be*4+2,!0)/65535-.5)*i.D;H.push([W,xe]),V=Math.min(V,i.alt(W,xe))}let ne=M*.61803%1,X=R*g,te=(be,W,xe,Re,Be)=>(u.set([be,W,xe],p*3),h.set([V-.02,X,P===255?99:P/30,z===255?99:z/30],p*4),d.set([$*4+Be,ne],p*2),p++),K=p;for(let[be,W]of H)te(be,0,W,0,0);for(let[be,W]of H)te(be,1,W,1,1);for(let[be,W]of H)te(be,1,W,1,2);for(let be=0;be<C;be++){let W=(be+1)%C;f.set([K+be,K+C+be,K+W,K+W,K+C+be,K+C+W],b),b+=6}let Me=K+2*C;if(G){let be=Math.hypot(H[1][0]-H[0][0],H[1][1]-H[0][1]),W=Math.hypot(H[2][0]-H[1][0],H[2][1]-H[1][1]),xe=be>=W?0:1,Re=1+4.2/R,Be=(pe,ge)=>[(H[pe][0]+H[ge][0])/2,(H[pe][1]+H[ge][1])/2],ye=[0,1,2,3].map(pe=>(pe+xe)%4),ke=te(...(pe=>[pe[0],Re,pe[1]])(Be(ye[3],ye[0])),1,2),ft=te(...(pe=>[pe[0],Re,pe[1]])(Be(ye[1],ye[2])),1,2),[ze,Ye,Xe,re]=ye.map(pe=>Me+pe);f.set([ze,ke,Ye,Ye,ke,ft,Xe,ft,re,re,ft,ke,re,ke,ze,Ye,ft,Xe],b),b+=18}else{let be=Bn.triangulateShape(H.map(W=>new de(W[0],W[1])),[]);for(let[W,xe,Re]of be)f.set([Me+W,Me+Re,Me+xe],b),b+=3}}let m=new ht;m.setAttribute("position",new bt(u,3)),m.setAttribute("aB",new bt(h,4)),m.setAttribute("aS",new bt(d,2)),m.setIndex(new bt(f.subarray(0,b),1)),m.boundingSphere=new cn(new L,90);let v=i.villeU={vRQ:{value:0},vVQ:{value:-999},vOQ:{value:0},vTyQ:{value:0},vCQ:{value:new yt},vEQ:{value:i.o.effondre?1:0},uS:i.unif.uS,uO:i.unif.uO,vDQ:{value:i.D}},S="attribute vec4 aB;attribute vec2 aS;uniform float vRQ,vVQ,vOQ,vTyQ,vEQ,uO,vDQ;uniform sampler2D uS;uniform vec4 vCQ;varying vec3 vCo;float hz(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}",_=`vec3 transformed=position;{float R=position.x<vVQ?vOQ:vRQ;float a=smoothstep(aB.z,aB.z+.05,R);if(vCQ.w>.5&&aB.z<90.)a=smoothstep(0.,1.3,vCQ.z-distance(position.xz,vCQ.xy));float b=smoothstep(aB.w,aB.w+.10,R);float ro=mod(aS.x,4.),ty=floor(aS.x/4.+.01);float r=hz(floor(position*vec3(97.,1.,97.)));float h=aB.y*position.y*mix(mix(1.,.5,a*vEQ*step(aB.w,90.)),ro>1.5?.20:.24+.5*r*r,b);float doc=uO>0.?uO*texture2D(uS,vec2(position.x/100.+.5,.5-position.z/vDQ)).a:0.;transformed.y=aB.x+(h+(ro>1.5?.03*b:0.))*(1.-doc)-.4*smoothstep(.9,1.,doc);
    vec3 mur=ty<.5?vec3(.90,.83,.70):ty<2.5?vec3(.50,.62,.72):vec3(.38,.47,.27);vec3 toit=ty<.5?vec3(.83,.66,.53):ty<2.5?vec3(.40,.53,.64):vec3(.29,.38,.20);vec3 c=ro>1.5?toit:mur;c*=.9+.2*aS.y;
    vec3 ca=ro>1.5?vec3(.93,.52,.08):vec3(.84,.50,.15);if(vEQ>.5&&aB.w<90.)ca=ro>1.5?vec3(.30,.13,.52):vec3(.24,.11,.42);c=mix(c,ca*(.92+.16*aS.y),a);c=mix(c,ro>1.5?vec3(.075,.045,.04):vec3(.16,.10,.09)*(.8+.5*aS.y),b);vCo=c;}`,T=new sn({roughness:.9,flatShading:!0,side:Tt});T.onBeforeCompile=M=>{Object.assign(M.uniforms,v,i.unif),M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
`+S+"varying vec3 vQ;").replace("#include <begin_vertex>",_+"vQ=transformed;"),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vCo,vQ;uniform vec3 uF,uB;`).replace("#include <map_fragment>","diffuseColor.rgb*=vCo;").replace("#include <dithering_fragment>","float fo=min(uB.x-abs(vQ.x),uB.y-abs(vQ.z))/uB.z;gl_FragColor.rgb=mix(sRGBTransferOETF(vec4(uF,1.)).rgb,gl_FragColor.rgb,smoothstep(0.,1.,fo));")};let w=new vr({side:Tt});w.onBeforeCompile=M=>{Object.assign(M.uniforms,v),M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
`+S).replace("#include <begin_vertex>",_)};let x=new Mt(m,T);x.customDepthMaterial=w,x.castShadow=x.receiveShadow=!0,x.frustumCulled=!1,i.scene.add(x),i.libere.push(m,T,w)}var Ec=class{constructor(e,t=1200){this.n=t;let n=this.g=new ht,s=(r,a)=>{let o=new bt(new Float32Array(t*a),a);return o.setUsage(Pr),n.setAttribute(r,o),o};this.p=s("position",3),this.d=s("dir",3),this.c=s("col",4),this.m=new Ht({transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,uniforms:{t:{value:9},asp:{value:1.5}},vertexShader:"attribute vec3 dir;attribute vec4 col;varying vec4 c;varying vec2 s;uniform float t,asp;void main(){c=col;vec4 a=projectionMatrix*modelViewMatrix*vec4(position,1.),b=projectionMatrix*modelViewMatrix*vec4(position+dir*.2,1.);vec2 v=(b.xy/b.w-a.xy/a.w)*vec2(asp,1.);float l=length(v);s=l>1e-6?vec2(v.x,-v.y)/l:vec2(0.);gl_Position=a;gl_PointSize=t*4.4;}",fragmentShader:`varying vec4 c;varying vec2 s;void main(){vec2 p=(gl_PointCoord-.5)*4.4;float us=c.w,l=-dot(p,s),e=abs(p.x*s.y-p.y*s.x);float d=mix(length(p)*2.,(abs(l)*.8+e)*1.55,us),w=fwidth(d);vec3 bord=mix(vec3(1.),vec3(.004,.02,.08),us);float tete=1.-smoothstep(1.-w,1.,d);float q=clamp(l/2.1,0.,1.),tr=(1.-smoothstep(.12,.24,e/(1.-q*.75+.01)))*step(.05,l)*(1.-q)*.8*step(.5,length(s));vec3 k=mix(c.rgb,bord,smoothstep(.62-w,.62+w,d));vec3 kt=mix(mix(c.rgb,vec3(1.),.25),c.rgb,us);float al=max(tete,tr);if(al<.02)discard;gl_FragColor=vec4(mix(kt,k,tete),al);
#include <colorspace_fragment>
}`}),this.o=new _s(n,this.m),this.o.frustumCulled=!1,this.o.renderOrder=9,e.add(this.o),this.k=0,this._=new De}vide(){this.k=0}met(e,t,n,s,r=0,a=0,o=0,l=0){if(this.k>=this.n)return;let c=Math.hypot(a,o,l)||1;this._.set(s),this.p.setXYZ(this.k,e,t,n),this.d.setXYZ(this.k,a/c,o/c,l/c),this.c.setXYZW(this.k,this._.r,this._.g,this._.b,r),this.k++}fin(e,t){this.o.visible=this.k>0,this.g.setDrawRange(0,this.k);for(let n of[this.p,this.d,this.c])n.needsUpdate=!0;this.m.uniforms.t.value=e,this.m.uniforms.asp.value=t||1.5}},Rc=class{constructor(e){let t={transparent:!0,depthWrite:!1,toneMapped:!1,side:Tt};this.s=new Mt(new Qn(1,96,64),new Ht({...t,uniforms:{a:{value:1}},vertexShader:"varying vec3 n,v;varying float y;void main(){vec4 q=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*position);v=normalize(-q.xyz);y=(modelMatrix*vec4(position,1.)).y;gl_Position=projectionMatrix*q;}",fragmentShader:`uniform float a;varying vec3 n,v;varying float y;void main(){if(y<0.)discard;float f=pow(1.-abs(dot(normalize(n),normalize(v))),3.);gl_FragColor=vec4(.80,.012,.02,(.07+.55*f)*a);
#include <colorspace_fragment>
}`})),this.f=new Mt(new zn(2,2).rotateX(-Math.PI/2),new Ht({...t,depthTest:!1,uniforms:{r:{value:1},l:{value:4},e:{value:.4}},vertexShader:"varying vec2 p;uniform float r;void main(){p=position.xz*r*1.05;gl_Position=projectionMatrix*modelViewMatrix*vec4(p.x,0.,p.y,1.);}",fragmentShader:`uniform float r,l,e;varying vec2 p;void main(){float d=length(p),w=fwidth(d),q=r-d;if(q<-w)discard;float t=smoothstep(l,0.,q),b=1.-smoothstep(e,e+w,q);gl_FragColor=vec4(mix(vec3(.80,.012,.02),mix(vec3(.80,.012,.02),vec3(1.),smoothstep(e*.72,e*.72+w,q)),b),max(t*t*.62,b)*smoothstep(-w,0.,q));if(gl_FragColor.a<.01)discard;
#include <colorspace_fragment>
}`})),this.s.renderOrder=7,this.f.renderOrder=4;for(let n of[this.s,this.f])n.frustumCulled=!1,n.visible=!1,e.add(n)}vide(){this.s.visible=this.f.visible=!1}met(e,t,n,s,r,a,o=1){if(r>0&&(this.s.visible=o>.01,this.s.position.set(e,t+s,n),this.s.scale.setScalar(r),this.s.material.uniforms.a.value=o),a>0){this.f.visible=!0,this.f.position.set(e,t+.2,n);let l=this.f.material.uniforms;l.r.value=a,l.l.value=Math.min(9,a),l.e.value=.75}}},Cc=class{constructor(e,t=160){this.n=t;let n=new zn(2,2).rotateX(-Math.PI/2),s=this.g=new As;s.index=n.index,s.setAttribute("position",n.attributes.position);let r=(a,o)=>{let l=new Pn(new Float32Array(t*o),o);return l.setUsage(Pr),s.setAttribute(a,l),l};this.a=r("iP",4),this.r=r("iR",4),this.c=r("iC",3),this.d=r("iD",3),this.m=new Ht({transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,side:Tt,vertexShader:"attribute vec4 iP,iR;attribute vec3 iC,iD;varying vec2 p;varying vec4 r;varying vec3 c,d;void main(){p=position.xz*iP.w;r=iR;c=iC;d=iD;gl_Position=projectionMatrix*modelViewMatrix*vec4(iP.xyz+vec3(p.x,0.,p.y),1.);}",fragmentShader:`varying vec2 p;varying vec4 r;varying vec3 c,d;void main(){float l=length(p),w=fwidth(l),g=step(p.x,0.),R=mix(r.y,r.x,g);if(R<=0.)discard;float a=1.-smoothstep(R-w,R+w,l);float b=max(w*1.6,.045);vec3 k=mix(d,c,g);if(g<.5&&r.z>.5&&r.z<1.5){float s=abs(fract((p.x+p.y)*1.15)-.5)*2.;k=mix(k,vec3(1.),smoothstep(.62,.72,s)*.55);}float e=smoothstep(R-b-w,R-b,l);if(r.x>0.&&r.y>0.&&r.z<1.5)e=max(e,1.-smoothstep(w*.7,w*1.6,abs(p.x)));gl_FragColor=vec4(mix(k,vec3(1.),e),a*mix(r.w,1.,e));if(gl_FragColor.a<.01)discard;
#include <colorspace_fragment>
}`}),this.o=new Mt(s,this.m),this.o.frustumCulled=!1,this.o.renderOrder=3,e.add(this.o),this.k=0,this._=new De}vide(){this.k=0}met(e,t,n,s,r,a,o,l={}){if(this.k>=this.n||s<=0&&r<=0)return;let c=this.k++;this.a.setXYZW(c,e,t,n,Math.max(s,r)*1.08),this.r.setXYZW(c,s,r,l.raye?1:o?0:2,l.a??.85),this._.set(a),this.c.setXYZ(c,this._.r,this._.g,this._.b),this._.set(o||a),this.d.setXYZ(c,this._.r,this._.g,this._.b)}fin(){this.g.instanceCount=this.k,this.o.visible=this.k>0;for(let e of[this.a,this.r,this.c,this.d])e.needsUpdate=!0}};var it=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),vn=i=>(i=it(i))*i*(3-2*i),xt=(i,e,t)=>i+(e-i)*t,Wn=100;var h_={axe:"#17b07f",all:"#2f74f0",fr:"#2f74f0",urss:"#e0473c",neutre:"#ffffff",mer:"#bfe6ff"},Si=L,Ic=i=>new Promise((e,t)=>{let n=new Image;n.onload=()=>e(n),n.onerror=()=>t(new Error(i)),n.src=Us(i)}),d_=async i=>{let e=Us(i);return typeof e=="object"?e:(await fetch(e)).json()},Xp="float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float bru(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}",Pc=class{constructor(e,t){Object.assign(this,{nom:e,o:t,pret:null,scene:new bs})}charge(e){return this.pret||=this._charge(e).catch(t=>{throw this.pret=null,t})}async _charge(e){let t=this.o,[n,s,r]=await Promise.all([Ic(this.nom+".webp"),Ic(this.nom+"_h.png"),t.objets?d_(this.nom+"_o.json"):null,...(t.plages||[]).map(async G=>(this.plages||={})[G]=await Ic(G+".webp"))]),a=s.width,o=s.height,l=document.createElement("canvas");l.width=a,l.height=o;let c=l.getContext("2d",{willReadFrequently:!0});c.drawImage(s,0,0);let u=c.getImageData(0,0,a,o).data;this.u=Wn/(t.l*1e3),this.D=Wn*t.h/t.l;let h=this.u*t.ex,d=this.H=new Float32Array(a*o),f=this.eau=new Float32Array(a*o),p=t.zero??0;for(let G=0;G<a*o;G++)d[G]=(t.min+(u[G*4]*256+u[G*4+1])/65535*(t.max-t.min)-p)*h,f[G]=u[G*4+2]/255;this.w=a,this.h=o;let b=this.tx=new Bt(n);b.colorSpace=It,b.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),b.needsUpdate=!0;let g=this.calque=document.createElement("canvas");g.width=1500,g.height=Math.round(1500*t.h/t.l),this.pinceau=g.getContext("2d"),this.ct=new di(g),this.ct.colorSpace=It,this.ct.anisotropy=4;let m=Math.max(1,a/(t.maille||420)),v=Math.floor(a/m),S=Math.floor(o/m),_=new Float32Array((v+1)*(S+1)*3),T=new Float32Array((v+1)*(S+1)*2),w=new Float32Array((v+1)*(S+1)),x=new Float32Array(_.length),M=new Uint32Array(v*S*6),C=Wn/a*1.2,R=0;for(let G=0;G<=S;G++)for(let H=0;H<=v;H++){let V=G*(v+1)+H,ne=(H/v-.5)*Wn,X=(G/S-.5)*this.D;_.set([ne,this.alt(ne,X),X],V*3),T.set([H/v,1-G/S],V*2),w[V]=this.lire(f,ne,X);let te=this.alt(ne-C,X)-this.alt(ne+C,X),K=this.alt(ne,X-C)-this.alt(ne,X+C),Me=Math.hypot(te,K,2*C);if(x.set([te/Me,2*C/Me,K/Me],V*3),H<v&&G<S){let be=V+v+1;M.set([V,be,V+1,V+1,be,be+1],R),R+=6}}let P=new ht;P.setAttribute("position",new bt(_,3)),P.setAttribute("normal",new bt(x,3)),P.setAttribute("uv",new bt(T,2)),P.setAttribute("aEau",new bt(w,1)),P.setIndex(new bt(M,1));let z=this.unif={uT:{value:0},uC:{value:this.ct},uF:{value:new De(t.fond)},uB:{value:new L(Wn/2,this.D/2,t.fondu||0)},uN:{value:new de(t.grain||0,t.grainF||8)},uV:{value:t.vagues??1},uE:{value:0},uS:{value:null},uO:{value:0}};this.srcP=null;let $=new sn({map:b,roughness:.93});$.onBeforeCompile=G=>{Object.assign(G.uniforms,z),G.vertexShader=G.vertexShader.replace("#include <common>",`#include <common>
attribute float aEau;varying float vE;varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vE=aEau;vP=position;`),G.fragmentShader=G.fragmentShader.replace("#include <common>",`#include <common>
uniform float uT,uV,uE,uO;uniform sampler2D uC,uS;uniform vec3 uF,uB;uniform vec2 uN;varying float vE;varying vec3 vP;${Xp}`).replace("#include <map_fragment>",`#include <map_fragment>
float eau=smoothstep(.35,.75,vE);{float n=bru(vP.xz*uN.y)*.5+bru(vP.xz*uN.y*2.7)*.3+bru(vP.xz*uN.y*7.1)*.2;diffuseColor.rgb*=1.+(n-.5)*uN.x*(1.-eau);vec4 k=texture2D(uC,vMapUv);k.a*=max(1.-eau,uE);diffuseColor.rgb=mix(diffuseColor.rgb,k.a>.001?k.rgb:vec3(0.),k.a);}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.32,eau);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{vec2 q=vP.xz*uV;float a=bru(q*2.2+uT*.35)-bru(q*2.2+vec2(.35,0.)+uT*.35),b=bru(q*2.4-uT*.3)-bru(q*2.4+vec2(0.,.35)-uT*.3);normal=normalize(normal+(viewMatrix*vec4(a,0.,b,0.)).xyz*.55*eau);}`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
if(uO>0.){vec4 s=texture2D(uS,vMapUv);gl_FragColor.rgb=mix(gl_FragColor.rgb,sRGBTransferOETF(vec4(s.rgb,1.)).rgb,s.a*uO);}if(uB.z>0.){float f=min(uB.x-abs(vP.x),uB.y-abs(vP.z))/uB.z;gl_FragColor.rgb=mix(sRGBTransferOETF(vec4(uF,1.)).rgb,gl_FragColor.rgb,smoothstep(0.,1.,f));}`)};let D=new Mt(P,$);return D.receiveShadow=!0,this.scene.add(D),this.libere=[P,$,b,this.ct],t.fondu||this.socle(),this.ciel(),t.mer!==void 0&&this.ocean(),t.decor&&t.decor(this,r),t.ville&&await qp(this,Us(t.ville),t.villeEx),t.lignes&&this.frontieres(t.lignes),this.fait=!0,this}document(e){return this.srcP||=Ic(e).then(t=>{let n=new Bt(t);n.colorSpace=It,n.anisotropy=8,n.needsUpdate=!0,this.unif.uS.value=n,this.libere.push(n)}).catch(t=>{throw this.srcP=null,t})}lire(e,t,n){let{w:s,h:r}=this,a=it((t/Wn+.5)*s-.5,0,s-1.001),o=it((n/this.D+.5)*r-.5,0,r-1.001),l=a|0,c=o|0,u=a-l,h=o-c,d=c*s+l;return(e[d]*(1-u)+e[d+1]*u)*(1-h)+(e[d+s]*(1-u)+e[d+s+1]*u)*h}alt(e,t){return this.lire(this.H,e,t)}ll(e,t){let n=this.o.b;return[((e-n[0])/(n[2]-n[0])-.5)*Wn,((n[3]-t)/(n[3]-n[1])-.5)*this.D]}f(e,t){return[(e-.5)*Wn,(t-.5)*Wn*this.o.h/this.o.l]}socle(){let n=[],s=[],r=new De,a=(h,d,f,p)=>{for(let b=0;b<160;b++){let g=[b/160,(b+1)/160].map(S=>{let _=xt(h,f,S),T=xt(d,p,S);return[_,this.alt(_,T),T,this.lire(this.eau,_,T)]}),[m,v]=g;for(let[S,_]of[[m,m[1]],[m,-2.6],[v,v[1]],[v,v[1]],[m,-2.6],[v,-2.6]])n.push(S[0],_,S[2]),r.set(S[3]>.5?_===-2.6?"#062a4a":"#0f5b86":_===-2.6?"#3b2c22":"#8a6a4a"),s.push(r.r,r.g,r.b)}},o=Wn/2,l=this.D/2;a(-o,l,o,l),a(o,l,o,-l),a(o,-l,-o,-l),a(-o,-l,-o,l);let c=new ht;c.setAttribute("position",new qe(n,3)),c.setAttribute("color",new qe(s,3));let u=new un({vertexColors:!0,side:Tt});this.scene.add(new Mt(c,u)),this.libere.push(c,u)}ciel(){let e=this.o,t=new Ht({side:Kt,depthWrite:!1,toneMapped:!1,uniforms:{a:{value:new De(e.fond)},b:{value:new De(e.zenith||e.fond)}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}",fragmentShader:`varying vec3 v;uniform vec3 a,b;void main(){float y=normalize(v).y;gl_FragColor=vec4(mix(a,b,smoothstep(0.,.55,y)),1.);
#include <colorspace_fragment>
}`}),n=new Qn(10,24,16);this.dome=new Mt(n,t),this.dome.renderOrder=-10,this.dome.frustumCulled=!1,this.scene.add(this.dome),this.libere.push(n,t)}ocean(){let e=this.o,t=new hi(Float32Array.from(this.H),this.w,this.h,Cr,xn);t.flipY=!1,t.minFilter=t.magFilter=Ut,t.needsUpdate=!0;let n=new zn(Wn,this.D,1,1);n.rotateX(-Se/2);let s=new sn({transparent:!0,roughness:.3,color:"#ffffff"});s.onBeforeCompile=a=>{Object.assign(a.uniforms,this.unif,{uH:{value:t},uS:{value:new de(this.w,this.h)},uK:{value:1/(this.u*e.ex)},uM:{value:this.u}}),this.merU=a.uniforms,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=(modelMatrix*vec4(position,1.)).xyz;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform float uT,uK,uM;uniform sampler2D uH;uniform vec2 uS;uniform vec3 uF,uB;varying vec3 vP;${Xp}float hh(vec2 p){vec2 q=clamp((p/vec2(uB.x*2.,uB.y*2.)+.5)*uS-.5,vec2(0.),uS-1.001),i=floor(q),f=q-i;ivec2 n=ivec2(i);return mix(mix(texelFetch(uH,n,0).r,texelFetch(uH,n+ivec2(1,0),0).r,f.x),mix(texelFetch(uH,n+ivec2(0,1),0).r,texelFetch(uH,n+ivec2(1,1),0).r,f.x),f.y);}`).replace("#include <map_fragment>","vec2 pm=vP.xz/uM;float pr=(vP.y-hh(vP.xz))*uK;float n1=bru(pm*.05+uT*.12),n2=bru(pm*.35-uT*.3),n3=bru(pm*1.3+uT*.5);pr+=sin(uT*.9+n1*5.)*.18;if(pr<0.)discard;vec3 cm=mix(vec3(.12,.47,.48),vec3(.012,.19,.31),smoothstep(0.,5.5,pr));cm*=.82+.36*n1;float ph=pr*3.2+uT*1.1+n1*3.5;float cr=pow(.5+.5*sin(ph),14.)*smoothstep(2.2,.3,pr)*smoothstep(.3,.95,n2*.7+n3*.3);float bord=smoothstep(.42,.03,pr)*(.55+.45*n3);float mou=smoothstep(.78,.95,n2*.6+n3*.4)*.3;float ec=clamp(cr*1.1+bord+mou,0.,1.);diffuseColor.rgb=mix(cm,vec3(.93,.96,.95),ec);diffuseColor.a=clamp(.55+pr*.35+ec,0.,.97);").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{float a=bru(pm*.12+uT*.25)-bru(pm*.12+vec2(.3,0.)+uT*.25)+.5*(bru(pm*.7+uT*.6)-bru(pm*.7+vec2(.3,0.)+uT*.6)),b=bru(pm*.13-uT*.2)-bru(pm*.13+vec2(0.,.3)-uT*.2);normal=normalize(normal+(viewMatrix*vec4(a,0.,b,0.)).xyz*.8);}`).replace("#include <dithering_fragment>","float f=min(uB.x-abs(vP.x),uB.y-abs(vP.z))/uB.z;gl_FragColor.rgb=mix(sRGBTransferOETF(vec4(uF,1.)).rgb,gl_FragColor.rgb,smoothstep(0.,1.,f));gl_FragColor.a=mix(1.,gl_FragColor.a,smoothstep(0.,1.,f));")},this.niveau=e.mer*this.u*e.ex;let r=this.mer=new Mt(n,s);r.position.y=this.niveau,r.receiveShadow=!0,r.renderOrder=1,this.scene.add(r),this.libere.push(n,s,t)}semis(e,t,n=!0){if(!t.length)return;let s=(Wp[e]||_h[e])(),r=s.mat?s.mat():new sn({vertexColors:!0,roughness:.85,side:Tt}),a=new Zn(s,r,t.length),o=new We,l=new Xt,c=new Si(0,1,0),u=new De;if(t.forEach(([h,d,f,p,b,g,m],v)=>{o.compose(new Si(h,this.alt(h,d),d),l.setFromAxisAngle(c,f),new Si(p,b,g)),a.setMatrixAt(v,o),m&&a.setColorAt(v,u.set(m))}),a.castShadow=n&&!s.ombre,a.receiveShadow=!0,a.frustumCulled=!1,this.scene.add(a),this.libere.push(s,r,a),n&&s.ombre){let h=s.ombre(),d=new un({colorWrite:!1,depthWrite:!1}),f=new Zn(h,d,t.length);f.instanceMatrix=a.instanceMatrix,f.castShadow=!0,f.frustumCulled=!1,this.scene.add(f),this.libere.push(h,d,f)}}frontieres(e){let t=[];for(let r of e){let a=r.map(o=>this.ll(...o));for(let o=0;o<a.length-1;o++){let[l,c]=[a[o],a[o+1]];if([l,c].some(b=>Math.abs(b[0])>Wn/2||Math.abs(b[1])>this.D/2))continue;let u=c[0]-l[0],h=c[1]-l[1],d=Math.hypot(u,h)||1,f=[-h/d*.09,u/d*.09],p=b=>this.alt(...b)+.06;t.push(l[0]+f[0],p(l),l[1]+f[1],l[0]-f[0],p(l),l[1]-f[1],c[0]+f[0],p(c),c[1]+f[1],c[0]+f[0],p(c),c[1]+f[1],l[0]-f[0],p(l),l[1]-f[1],c[0]-f[0],p(c),c[1]-f[1])}}let n=new ht;n.setAttribute("position",new qe(t,3));let s=new un({color:"#ffffff",transparent:!0,opacity:.72,side:Tt,depthWrite:!1});this.scene.add(new Mt(n,s)),this.libere.push(n,s)}jette(){this.libere?.forEach(e=>e.dispose()),this.scene.clear(),this.pret=null,this.fait=!1,this.H=this.eau=null,this.libere=null}},f_=()=>{let i=document.createElement("canvas");i.width=128,i.height=512;let e=i.getContext("2d");for(let t=0;t<900;t++){let n=Le(t),s=10+n*46,r=Le(t+1e3)<.5?-1:1,a=Le(t+2e3)<.62,o=64+(a?r*s*(.85+Le(t+3e3)*.2):(Le(t+3e3)-.5)*24),l=n*505,c=2+Le(t+4e3)*6,u=(1-n)*(a?.34:.42),h=e.createRadialGradient(o,l,0,o,l,c);h.addColorStop(0,`rgba(255,255,255,${u})`),h.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=h,e.fillRect(o-c,l-c,2*c,2*c)}return new di(i)},p_=()=>{let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d");e.translate(64,64);for(let t=0;t<60;t++)for(let n=0;n<3;n++)e.fillStyle=`rgba(20,22,24,${.05*(1-t/60)})`,e.beginPath(),e.moveTo(0,0),e.arc(0,0,62,n*2.0944,n*2.0944+.12+t*.012),e.fill();return e.fillStyle="rgba(30,32,35,.13)",e.beginPath(),e.arc(0,0,62,0,7),e.fill(),e.strokeStyle="rgba(240,200,60,.5)",e.lineWidth=3,e.beginPath(),e.arc(0,0,60,0,7),e.stroke(),new di(i)},Lc=class{constructor(){this.g=new Rn,this.pools={},this.mat=new sn({vertexColors:!0,roughness:.68,metalness:.06,side:Tt}),this.mat.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <emissivemap_fragment>","diffuseColor.rgb*=1.18;totalEmissiveRadiance+=diffuseColor.rgb*.2;")},this.mm=new We,this.q=new Xt,this.eu=new Sn(0,0,0,"YXZ"),this.v=new Si,this.s=new Si,this.routes=new Map,this.rubans=new Map,this.etq=[];let e=this.nB=2600,t=new zn(1,1),n=this.bg=new As;n.index=t.index,n.setAttribute("position",t.attributes.position),n.setAttribute("uv",t.attributes.uv);let s=(a,o)=>{let l=new Pn(new Float32Array(e*o),o);return l.setUsage(Pr),n.setAttribute(a,l),l};this.aP=s("iP",4),this.aC=s("iC",4),this.aX=s("iX",3),this.bouf=new Mt(n,new Ht({transparent:!0,depthWrite:!1,blending:vl,blendSrc:_l,blendDst:Ua,uniforms:{m:{value:wc()},uJ:{value:1}},vertexShader:"attribute vec4 iP,iC;attribute vec3 iX;varying vec2 u,p;varying vec4 c;varying float l;void main(){c=iC;l=iX.y;float t=floor(iX.z+.5);float a=iX.x,co=cos(a),si=sin(a);p=position.xy*2.;u=(uv+vec2(mod(t,2.),floor(t/2.)))*.5;vec4 q=modelViewMatrix*vec4(iP.xyz,1.);q.xy+=mat2(co,si,-si,co)*position.xy*iP.w;gl_Position=projectionMatrix*q;vec4 k=q;k.z=min(k.z+iP.w*1.15,-.05);k=projectionMatrix*k;gl_Position.z=k.z/k.w*gl_Position.w;}",fragmentShader:`uniform sampler2D m;uniform float uJ;varying vec2 u,p;varying vec4 c;varying float l;void main(){vec2 t=texture2D(m,u).rg;float d=t.r,a=mix(smoothstep(.04,.62,d),min(1.,d*d*1.9),l)*c.a;float o=mix(.42,1.5,t.g)*(.86+.22*p.y);vec3 f=mix(c.rgb*(.75+d),vec3(1.,.8,.42),smoothstep(.55,1.05,d+l*.12)*.8)*1.5;gl_FragColor=vec4(mix(c.rgb*o*uJ,f,l),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor=vec4(gl_FragColor.rgb*a,a*(1.-l*.35));}`})),this.bouf.frustumCulled=!1,this.bouf.renderOrder=6,this.g.add(this.bouf),this.B=[];let r=(a,o,l)=>{let c=new zn(1,1),u=new un({map:a,transparent:!0,depthWrite:!1,side:Tt,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),h=new Zn(c,u,o);return h.frustumCulled=!1,h.renderOrder=l,h.count=0,this.g.add(h),h};this.sil=r(f_(),500,2),this.hel=r(p_(),400,5),this.tr=new Zn(new fi(1,1,1),new un({color:"#ffffff",toneMapped:!1}),900),this.tr.frustumCulled=!1,this.tr.setColorAt(0,new De("#fff")),this.g.add(this.tr),this.nuee=new Ec(this.g),this.disques=new Cc(this.g),this.onde=new Rc(this.g)}debut(e,t,n){this.M=e,this.legende=null,this.hud=null,this.bas=null,this.coupe=null,this.nuee.vide(),this.disques.vide(),this.onde.vide(),e.unif&&(e.unif.uO.value=0),e.villeU&&(e.villeU.vCQ.value.w=0,e.villeU.vVQ.value=-999,e.villeU.vOQ.value=0),this.oeil=n?.position,this.s_=t;for(let s in this.pools)this.pools[s].count=0;this.B.length=0,this.sil.count=this.hel.count=this.tr.count=0,this.etq=[],this.rubans.forEach(s=>s.vu=!1),this.peint=null}fin(e){for(let r in this.pools){let a=this.pools[r];a.visible=a.count>0,a.instanceMatrix.needsUpdate=!0}for(let r of[this.sil,this.hel,this.tr])r.visible=r.count>0,r.instanceMatrix.needsUpdate=!0;this.tr.instanceColor&&(this.tr.instanceColor.needsUpdate=!0);let t=e.position,n=this.B;for(let r of n)r.d=(r.x-t.x)**2+(r.y-t.y)**2+(r.z-t.z)**2;n.sort((r,a)=>a.d-r.d);let s=Math.min(n.length,this.nB);for(let r=0;r<s;r++){let a=n[r];this.aP.setXYZW(r,a.x,a.y,a.z,a.t),this.aC.setXYZW(r,a.c[0],a.c[1],a.c[2],a.a),this.aX.setXYZ(r,a.r,a.l,a.k)}this.bg.instanceCount=s,this.aP.needsUpdate=this.aC.needsUpdate=this.aX.needsUpdate=!0,this.bouf.visible=s>0,this.rubans.forEach(r=>r.m.visible=r.vu),this.nuee.fin((this.ptt||11)*(this.ppx||1),this.asp),this.disques.fin()}pool(e,t){let n=t?e:e.replace(/~$/,""),s=this.pools[n];if(!s||s.count>=s.instanceMatrix.count){let r=s?s.count*2:48,a=new Zn(s?s.geometry:t?e.endsWith("~")?t.b:t.a:_h[n](),t?t.mat:this.mat,r);if(a.count=0,a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,a.detail=!!t,s){for(let o=0;o<s.count;o++)s.getMatrixAt(o,this.mm),a.setMatrixAt(o,this.mm);a.count=s.count,this.g.remove(s),s.dispose()}this.g.add(a),s=this.pools[n]=a}return s}pose(e,t,n,s,r=0,a=1,o=0,l=0){let c=this.M.o.ob*a,u=Hp(e),h=u?.b&&this.oeil&&u.r*c/Math.hypot(t-this.oeil.x,n-this.oeil.y,s-this.oeil.z)<.02;u&&this.pools[e]&&!this.pools[e].detail&&(this.g.remove(this.pools[e]),this.pools[e].dispose(),delete this.pools[e]);let d=this.pool(h?e+"~":e,u),f=new We().compose(this.v.set(t,n,s),this.q.setFromEuler(this.eu.set(-o,r,l)),this.s.set(c,c,c));d.setMatrixAt(d.count++,f);for(let[p,b,g,m]of(u?u.helices:d.geometry.helices)||[])this.hel.count<400&&(this.mm.makeRotationZ(this.s_*23+p).scale(this.s.set(m*2,m*2,1)).setPosition(p,b,g),this.hel.setMatrixAt(this.hel.count++,this.mm.premultiply(f)));return{x:t,y:n,z:s,cap:r,k:c}}sol(e,t,n,s=0,r=1,a=0){let o=this.M.o.ob*r*2.2,l=Math.sin(s)*o,c=Math.cos(s)*o,u=(h,d)=>this.M.alt(h,d);return this.pose(e,t,u(t,n)+a,n,s,r,Math.atan2(u(t+l,n+c)-u(t-l,n-c),2*o),-Math.atan2(u(t+c,n-l)-u(t-c,n+l),2*o))}nav(e,t,n,s=0,r=1,a=100,o=1,l=0){let c=this.s_,u=this.M.niveau||0;return o&&this.sillage(t,n,s,a*this.M.o.ob*r,o),this.pose(e,t,u,n,s,r,Math.sin(c*.9+l)*.012,Math.sin(c*.7+l*2)*.02)}sillage(e,t,n,s,r=1){if(this.sil.count>=500)return;let a=s*2.6*r,o=s*.62;this.mm.makeRotationX(-Se/2);let l=new We().makeRotationY(n).multiply(this.mm).multiply(new We().makeScale(o,-a,1));l.setPosition(e+Math.sin(n)*(s*.5-a/2),(this.M.niveau||0)+.02,t+Math.cos(n)*(s*.5-a/2)),this.sil.setMatrixAt(this.sil.count++,l)}route(e){let t=JSON.stringify(e),n=this.routes.get(t);if(!n){let s=new ts(e.map(r=>new Si(r[0],r[2]||0,r[1])),!1,"centripetal");s.arcLengthDivisions=60,n=r=>{r=it(r);let a=s.getPointAt(r),o=s.getPointAt(Math.max(0,r-.01)),l=s.getPointAt(Math.min(1,r+.01));return{x:a.x,z:a.z,y:a.y,cap:Math.atan2(l.x-o.x,l.z-o.z),pente:Math.atan2(l.y-o.y,Math.hypot(l.x-o.x,l.z-o.z))}},this.routes.set(t,n)}return n}bouffee(e,t,n,s,r,a,o=0,l=0,c=0){a>.004&&this.B.length<this.nB&&this.B.push({x:e,y:t,z:n,t:s,c:r,a,l:o,r:l,k:c&3,d:0})}explosion(e,t,n,s,r=1,a="terre",o=0){let l=this.s_-s;if(l<0||l>7)return;let c=Le(s*13+e+n)*100,u=a==="eau",h=(f,p)=>Le(c+f*3.7+p*17);if(l<.16&&!u&&this.bouffee(e,t+r*.5,n,r*3.4,[1,.86,.5],1-l/.16,1,c,1),!u)for(let f=0;f<7;f++){let p=l*2.4,b=1-Math.exp(-p),g=h(f,1)*2*Se,m=it(1-l/.8);this.bouffee(e+Math.cos(g)*r*.6*b,t+r*(.4+h(f,2)*1.2)*b,n+Math.sin(g)*r*.6*b,r*(.7+b*.9),[1,.12+.4*m*m,.01+.14*m*m],m**1.4*.85,.85,h(f,3)*6+l,f)}let d=u?12:11;for(let f=0;f<d;f++){let p=1-Math.exp(-l*(u?2.2:1.1)),b=h(f,4)*2*Se,g=r*(u?.45:.9)*h(f,5),m=u?r*3.4*h(f,6)*Math.max(0,l*1.9-l*l*.62):r*(.4+2.6*h(f,6))*p,v=u?it(1-l/2.8):it(1-l/(3.5+3*h(f,7)))*it(l*6),S=u?[.8,.88,.93]:a==="noir"?[.07,.065,.06]:[.2+.1*h(f,8),.165+.08*h(f,8),.125+.05*h(f,8)];this.bouffee(e+Math.cos(b)*g*(1+p)+l*r*.12,t+Math.max(.05*r,m),n+Math.sin(b)*g*(1+p),r*(.8+1.9*p*(u?.7:1)),S,v*(u?.6:.78),0,h(f,9)*6+l*.15,f)}if(!u&&l<1.6)for(let f=0;f<9;f++){let p=f/9*2*Se,b=1-Math.exp(-l*3);this.bouffee(e+Math.cos(p)*r*2.4*b,t+r*.2,n+Math.sin(p)*r*2.4*b,r*.9,[.5,.44,.35],.3*(1-l/1.6),0,p,f)}}fumee(e,t,n,s=1,{s0:r=0,c:a=[.09,.085,.08],h:o=9,n:l=16,v:c=.16,vent:u=[.5,-.15],feu:h=1,a:d=.7,g:f=0}={}){let p=this.s_-r;if(p<0)return;let b=it(p/2.5);for(let g=0;g<l;g++){let m=(p*c+g/l)%1;if(p*c<m-.001&&r>0)continue;let v=Le(g*7+e*3),S=m**.85;this.bouffee(e+(u[0]*m*m*o*.55+(v-.5)*.7*(1+m*2))*s,t+(.3+S*o)*s,n+(u[1]*m*m*o*.55+(Le(g*3+n)-.5)*.7*(1+m*2))*s,s*(1.1+m*4.6),[a[0]+m*.13,a[1]+m*.13,a[2]+m*.135],d*b*Math.sin(Math.min(1,m*5)*Se/2)*(1-m)**.8,0,v*6+p*.12,g)}if(h)for(let g=0;g<6;g++){let m=(p*1.5+g/6)%1;this.bouffee(e+(Le(g+e)-.5)*s*1.1,t+(.25+m*1.7)*s,n+(Le(g*5+n)-.5)*s*1.1,s*(1.35-m*.8)*h,[1,.1+.3*(1-m),.015],(1-m)*.85*b,.85,g+p*2,g)}}eclair(e,t,n,s,r,a=.13){let o=this.s_-r;o<0||o>1.2||(o<a&&this.bouffee(e,t,n,s*1.6,[1,.82,.45],1,1,r*9,2),this.bouffee(e+o*s*.4,t+o*s*.3,n,s*(.7+o*1.6),[.62,.6,.56],.45*(1-o/1.2),0,r,1))}tir(e,t,n,s=.5,r=.12,a=.05,o="#ffd27a"){let l=(this.s_-n)/s;if(l<0||l>1||this.tr.count>=900)return;let c=this.v.set(...e),u=new Si(...t),h=u.sub(c),d=h.length(),f=new We().compose(new Si(...e).addScaledVector(h,it(l)),this.q.setFromUnitVectors(new Si(0,0,1),h.clone().normalize()),new Si(a,a,r*d));this.tr.setMatrixAt(this.tr.count,f),this.tr.setColorAt(this.tr.count++,new De(o))}rafales(e,t,n,s,r=7,a={}){let o=Math.floor((this.s_-n)*r);for(let l=Math.max(0,o-5);l<=o;l++){let c=n+l/r;if(c>s||c<n)continue;let u=a.ecart??1;this.tir(e,[t[0]+(Le(l+e[0])-.5)*u,t[1],t[2]+(Le(l*3+e[2])-.5)*u],c,a.d||.45,a.L||.16,a.e||.05,a.c),this.s_-c<.08&&this.bouffee(...e,a.f||.5,[1,.8,.4],1,1,l,2)}}flak(e,t,n,s,r,a,o,l=.5){for(let c=0;c<r;c++){let u=a+(o-a)*Le(c*3+r),h=this.s_-u;if(h<0||h>2.6)continue;let d=e+(Le(c)-.5)*s*2,f=t+(Le(c+50)-.5)*s*.6,p=n+(Le(c+90)-.5)*s*2;h<.1&&this.bouffee(d,f,p,l*1.5,[1,.7,.3],1,1,c,1);for(let b=0;b<3;b++)this.bouffee(d+(Le(b+c)-.5)*l,f+(Le(b*3+c)-.5)*l,p,l*(.9+h*.5),[.1,.1,.11],.75*(1-h/2.6),0,b+c,b)}}ruban(e,t,{c:n=h_.axe,l:s=1,p:r=1,de:a=0,tete:o=1,haut:l=.25,arc:c=0,a:u=.95,file:h=1,bord:d="#ffffff"}={}){let f=this.rubans.get(e),p=72;if(!f){let ne=new ht,X=(p+1)*2+9,te=[],K=(p+1)*2;te.push(K,K+1,K+2,K,K+2,K+3,K,K+3,K+4,K,K+4,K+5,K,K+5,K+1);for(let be=0;be<p;be++){let W=be*2;te.push(W,W+1,W+2,W+1,W+3,W+2)}ne.setAttribute("position",new bt(new Float32Array(X*3),3)),ne.setAttribute("uv",new bt(new Float32Array(X*2),2)),ne.setIndex(te);let Me=new Ht({transparent:!0,side:Tt,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,toneMapped:!1,uniforms:{c:{value:new De},b:{value:new De},a:{value:1},s:{value:0},f:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 u;uniform vec3 c,b;uniform float a,s,f;void main(){float d=abs(u.y);float w=fwidth(d);float e=smoothstep(.76-w,.76+w,d);float h=smoothstep(.42,.5,abs(fract(u.x*.42-s*.6+d*.42)-.5)*2.)*f;vec3 k=mix(c,c*1.35+.1,1.-h);k=mix(k*(.93+.14*(1.-d)),b,e);gl_FragColor=vec4(k,a);
#include <colorspace_fragment>
}`});f={m:new Mt(ne,Me),g:ne},f.m.frustumCulled=!1,f.m.renderOrder=4,this.g.add(f.m),this.rubans.set(e,f)}if(f.vu=r>a+.005&&u>0,!f.vu)return;let b=this.route(t),g=this.M,m=f.m.material.uniforms,v=f.g.attributes.position,S=f.g.attributes.uv;m.c.value.set(n),m.b.value.set(d),m.a.value=u,m.s.value=this.s_,m.f.value=h,(!f.L||f.P!==t)&&(f.P=t,f.L=t.slice(1).reduce((ne,X,te)=>ne+Math.hypot(X[0]-t[te][0],X[1]-t[te][1]),0));let _=f.L,T=o?Math.min(s*2.1,_*.4)/_:0,w=Math.max(a+.002,r-T),x=(ne,X,te)=>Math.max(g.niveau||0,g.alt(ne,X))+l+c*Math.sin(te*Se);for(let ne=0;ne<=p;ne++){let X=o&&ne===p,te=X?xt(w,r,.42):xt(a,w,Math.min(1,ne/(p-1))),K=b(te),Me=Math.cos(K.cap),be=-Math.sin(K.cap),W=s/2*(o?.72+.28*te:1)*(X?.6:1),xe=Math.max(x(K.x+Me*W,K.z+be*W,te),x(K.x-Me*W,K.z-be*W,te),x(K.x,K.z,te));v.setXYZ(ne*2,K.x+Me*W,xe,K.z+be*W),v.setXYZ(ne*2+1,K.x-Me*W,xe,K.z-be*W);let Re=X?.1:1;S.setXY(ne*2,te*_/s,Re),S.setXY(ne*2+1,te*_/s,-Re)}let M=(p+1)*2,C=b(w),R=b(Math.min(1,r)),P=Math.cos(C.cap),z=-Math.sin(C.cap),$=v.getY(M-3),D=Math.sin(C.cap),G=Math.cos(C.cap),H=o?s*1.15:0,V=Math.max($,x(R.x,R.z,r));[[C.x+D*s*.75,$,C.z+G*s*.75,0],[C.x-P*H-D*s*.15,$,C.z-z*H-G*s*.15,1],[R.x,V,R.z,1],[R.x,V,R.z,1],[C.x+P*H-D*s*.15,$,C.z+z*H-G*s*.15,1],[C.x+D*s*.02,$,C.z+G*s*.02,1]].forEach((ne,X)=>{v.setXYZ(M+X,ne[0],ne[1],ne[2]),S.setXY(M+X,0,ne[3])}),v.needsUpdate=S.needsUpdate=!0}dit(e,t,n,s,r="",{y:a,h:o=1.4,gros:l=0}={}){this.etq.push({id:e,x:t,z:n,y:(a??Math.max(this.M.alt(t,n),this.M.niveau||0))+o,txt:s,camp:r,gros:l})}peindre(e,t,n=0){this.peint=[e,t,n]}};var jp=[{n:"Cologne",p:[6.95,50.93],uk:[10,2,11,6,12,4,13,15,14,8,15,7,16,1,17,4,18,4,19,6,20,7,21,17,22,12,23,10,24,3,25,3,26,5,27,3,28,1,29,3,30,2,31,7,32,2,33,6,34,4,35,2,36,3,37,1,40,2,41,5,42,6,43,1,44,1,45,9,46,9,47,8,48,7,49,6,50,6,51,9,52,6,53,4,54,7,55,5,56,7,57,3,58,3,59,6,61,11,62,3,63,6,64,5,65,4,66,1],us:[51,1,52,1,53,1,54,2,56,1,59,1,60,1,61,8,62,1,63,2,64,6,66,2],t:[38181,14421],r:[288,27]},{n:"Berlin",p:[13.42,52.53],uk:[10,2,11,5,12,11,13,10,14,10,15,2,16,3,17,1,18,2,19,3,20,5,21,1,22,1,23,2,24,5,26,1,36,1,40,3,42,3,43,1,44,6,45,6,46,1,47,9,48,6,49,6,50,9,51,5,52,10,53,5,54,7,55,3,56,5,57,7,58,9,59,9,60,6,61,7,62,5,63,1,64,8,65,14,66,29,67,16],us:[42,1,51,1,54,6,55,1,56,5,57,1,58,1,59,2,60,2,61,1,63,1,65,2,66,4],t:[50085,21150],r:[261,28]},{n:"Duisbourg",p:[6.75,51.43],uk:[10,3,11,7,12,2,13,14,14,12,15,4,16,4,17,3,18,2,19,1,20,1,21,8,22,6,23,8,25,2,26,2,27,1,30,5,31,2,33,2,34,6,35,2,36,3,38,1,39,3,40,3,41,4,42,3,43,3,44,1,45,7,46,8,47,9,48,5,49,2,50,7,51,8,52,7,53,7,54,11,55,6,56,1,57,2,58,9,59,3,60,3,61,4,62,8,63,9,64,3,65,4],us:[62,2,64,2,65,2],t:[47925,678],r:[241,6]},{n:"Hambourg",p:[10,53.55],uk:[10,7,11,5,12,10,13,19,14,10,15,1,16,2,17,1,18,5,19,6,20,7,21,3,22,2,23,3,24,7,25,3,26,3,27,1,28,2,31,2,32,1,33,2,34,2,35,1,36,1,38,1,40,2,41,1,42,2,43,1,45,2,46,8,47,2,50,1,52,2,54,1,55,3,56,1,57,1,58,3,59,5,60,4,61,7,62,1,63,2,64,2,65,1,66,8,67,6],us:[45,1,46,3,51,1,55,1,57,2,58,2,59,4,61,3,62,4,63,1,64,1,65,1,66,4,67,1],t:[25303,16188],r:[173,29]},{n:"Br\xEAme",p:[8.72,53.08],uk:[10,5,11,5,12,8,13,11,14,5,15,5,16,7,17,4,18,5,19,3,20,7,21,8,22,8,23,5,24,3,25,4,26,1,27,1,28,4,29,2,31,2,33,6,34,6,35,3,36,3,37,1,38,1,39,1,40,1,41,2,43,1,46,1,47,2,49,2,50,1,52,1,53,1,56,1,57,1,58,2,59,1,65,8,66,15,67,2],us:[41,1,43,1,45,4,49,1,50,4,51,6,55,1,57,2,58,1,59,2,60,2,61,2,63,2,65,1,66,3],t:[11580,13620],r:[166,33]},{n:"Essen",p:[7,51.43],uk:[10,4,11,9,12,3,13,10,14,7,15,3,16,2,17,4,18,1,20,1,21,8,22,4,23,8,24,2,25,2,26,4,27,1,28,2,29,2,30,5,31,4,32,1,33,5,34,6,35,3,36,4,37,3,39,3,40,12,41,6,42,9,43,2,44,1,45,2,46,1,50,6,51,1,52,3,53,4,54,3,55,5,59,1,60,3,61,5,62,2,63,2,64,1,65,3,66,3],us:[57,1,66,2],t:[40886,726],r:[186,3]},{n:"Mannheim",p:[8.47,49.48],uk:[10,1,11,11,12,14,13,6,14,5,15,10,16,2,17,2,19,2,20,4,22,3,23,7,24,2,25,4,26,2,29,3,32,1,33,1,34,1,35,1,39,1,41,1,43,3,47,4,48,2,49,1,50,2,51,1,53,2,54,1,55,4,56,9,57,2,58,1,59,3,60,3,61,5,62,2,63,4,64,7,65,4,66,5],us:[45,1,48,1,51,2,52,1,53,1,54,2,55,1,56,1,58,2,59,3,60,8,61,1,62,1,63,2,64,5,65,3,66,1],t:[23995,16946],r:[149,36]},{n:"D\xFCsseldorf",p:[6.78,51.22],uk:[10,2,11,1,12,1,13,5,14,7,15,5,16,2,17,5,18,6,19,2,20,3,21,13,22,7,23,6,24,1,25,4,26,2,27,1,30,1,31,2,33,2,34,2,35,2,36,1,39,3,40,3,41,4,42,2,44,3,45,5,46,4,47,4,48,5,49,4,50,8,51,5,52,5,53,2,54,6,55,2,56,4,57,1,58,1,59,2,60,1,61,11,62,2,63,2,64,2,65,2],us:[51,1,54,1,60,1,64,3,65,1],t:[21040,844],r:[176,7]},{n:"Emden",p:[7.22,53.38],uk:[10,1,11,2,12,5,13,7,14,4,15,2,16,5,17,4,18,5,19,9,20,8,21,9,22,8,23,4,24,3,25,8,26,5,27,2,28,8,29,2,30,3,31,2,33,6,34,7,35,3,36,3,37,2,38,2,39,1,40,1,41,1,42,1,48,3,49,6,50,2,52,2,53,1,59,1,60,4,61,2,64,3,65,2,66,1],us:[41,1,44,4,45,1,48,1,49,2,51,1,53,1,59,1,66,1],t:[3745,3427],r:[160,13]},{n:"Hanovre",p:[9.73,52.38],uk:[10,2,11,8,12,9,13,8,14,3,15,2,16,1,17,2,18,2,19,1,20,1,21,3,22,3,23,5,25,1,26,1,27,2,28,1,35,1,37,1,42,1,48,2,49,3,50,4,51,1,52,2,53,2,54,4,55,5,56,2,58,1,59,2,60,2,61,3,62,12,63,5,64,7,65,8,66,9],us:[46,2,48,2,52,1,53,1,54,1,55,1,56,1,57,1,59,2,60,2,61,2,62,2,63,2,66,4],t:[16323,6725],r:[132,24]},{n:"Kiel",p:[10.15,54.33],uk:[10,1,11,6,12,4,13,9,14,5,15,2,16,1,18,3,19,6,20,6,21,9,22,3,23,6,24,6,25,3,26,6,28,3,29,3,30,2,31,2,34,1,36,2,37,1,40,1,42,1,43,1,44,1,46,2,52,2,53,2,54,3,55,1,57,3,58,1,59,5,60,1,62,1,66,3,67,8,68,1],us:[44,2,45,2,46,2,50,1,51,2,52,2,56,3,58,2,59,5,60,1,66,1,67,2],t:[18819,10631],r:[127,25]},{n:"Osnabr\xFCck",p:[8.05,52.28],uk:[10,2,11,9,12,8,13,11,14,5,15,1,17,1,20,1,21,3,22,6,23,3,24,1,26,2,28,2,33,1,34,1,35,2,36,1,37,1,38,1,40,1,42,2,47,1,51,2,54,2,55,7,56,1,57,1,60,3,61,3,62,5,63,6,64,4,65,11,66,11],us:[41,1,51,1,52,1,54,2,56,3,59,1,60,2,61,3,62,3,64,2,65,5,66,4],t:[4872,6048],r:[122,28]},{n:"Dortmund",p:[7.45,51.52],uk:[10,4,11,9,12,6,13,7,14,4,15,1,19,1,21,7,22,3,23,3,25,1,26,1,27,1,29,1,30,1,31,3,34,1,35,1,41,2,42,3,44,3,45,1,48,1,49,4,50,3,52,2,53,1,54,6,55,1,56,2,59,5,60,5,61,4,62,7,63,2,64,5,65,7,66,6],us:[61,1,65,2,66,4],t:[29624,2803],r:[125,7]},{n:"Wilhelmshaven",p:[8.13,53.53],uk:[10,4,11,4,12,6,13,10,14,6,15,1,16,6,17,4,18,2,19,5,20,1,21,7,22,6,23,4,24,3,25,4,26,3,27,4,28,1,29,4,30,1,31,1,33,1,34,4,35,1,36,4,38,1,41,4,43,2,47,1,52,1,55,1,58,1,61,3,66,2],us:[40,1,41,1,42,2,44,2,45,2,46,1,50,1,53,1,54,1,56,1,59,1,65,1,66,1],t:[8297,4784],r:[113,16]},{n:"Gelsenkirchen",p:[7.08,51.5],uk:[10,4,11,8,12,1,13,10,14,11,15,4,16,1,17,1,18,1,21,2,23,1,30,2,33,2,45,1,46,3,48,2,49,1,50,1,57,6,58,10,60,3,61,1,62,4,63,2,64,1,65,6,66,5],us:[47,1,50,3,52,1,59,1,61,1,62,5,65,2,66,1],t:[26157,4081],r:[94,15]},{n:"Coblence",p:[7.6,50.35],uk:[11,3,12,3,13,5,14,1,15,2,20,1,22,3,23,5,24,1,27,1,29,1,31,3,33,1,34,1,35,1,37,1,43,1,50,1,52,3,60,1,61,2,62,2,63,5,64,5,65,2,66,2],us:[53,1,55,2,58,2,60,5,61,3,62,5,63,10,64,9,65,1,66,1],t:[3055,8122],r:[57,39]},{n:"Aix-la-Chapelle",p:[6.08,50.78],uk:[15,4,17,1,18,1,19,3,20,4,21,4,22,8,23,7,24,3,25,3,26,1,27,1,28,1,29,2,30,1,31,3,33,2,35,1,36,1,37,1,40,2,41,2,46,3,53,4,54,15,55,4,56,3,57,1,58,5],us:[52,1,54,1,58,1,59,1],t:[7458,96],r:[91,4]},{n:"Francfort",p:[8.67,50.1],uk:[10,1,11,6,12,2,15,3,20,2,22,4,23,6,24,5,25,3,29,1,31,1,35,1,36,1,39,1,43,1,49,2,50,3,51,2,52,1,53,2,54,3,58,3,59,3,60,3,61,2,63,2,64,1,65,3,66,2],us:[49,1,52,1,53,4,54,3,56,1,59,1,60,1,62,1,63,3,64,2,65,1,66,5],t:[17412,11966],r:[70,24]},{n:"Hamm",p:[7.8,51.67],uk:[10,4,11,17,12,18,13,11,14,3,15,2,21,1,22,1,23,1,24,1,42,1,54,1,63,1,66,2],us:[41,1,42,1,54,1,55,1,56,1,60,3,61,5,62,5,64,2,65,2,66,2],t:[1809,10885],r:[64,24]},{n:"Magdebourg",p:[11.63,52.13],uk:[11,5,12,6,13,9,14,2,15,2,19,1,21,2,23,3,24,1,49,1,51,1,52,2,53,1,54,1,60,1,64,2,65,6,66,5,67,3],us:[53,1,55,1,56,1,57,2,59,2,60,3,61,1,64,3,65,5,66,2,67,1],t:[4569,9185],r:[54,22]},{n:"Oberhausen",p:[6.82,51.52],uk:[10,1,11,2,12,1,13,5,14,2,16,1,17,2,21,2,23,1,30,4,33,4,34,1,36,1,42,1,45,2,46,1,49,1,52,1,54,5,55,1,56,1,57,1,59,6,60,2,61,3,62,2,63,2,64,1,65,2,66,2],us:[57,1,61,1,62,2,63,1,64,2],t:[8679,1274],r:[61,7]},{n:"Munich",p:[11.58,48.13],uk:[12,1,14,1,16,1,23,2,30,1,35,1,36,1,39,1,42,1,43,2,46,2,48,1,49,2,53,1,54,3,55,1,62,1,63,1,64,1,66,1,67,6],us:[34,1,41,1,49,1,53,1,54,1,57,2,58,7,60,1,61,3,62,6,63,1,65,2,66,1,67,3],t:[8753,17150],r:[32,31]},{n:"Brunswick",p:[10.5,52.25],uk:[11,4,17,1,19,2,22,1,23,2,24,1,28,1,48,1,50,1,52,3,53,2,55,1,56,1,59,1,60,3,61,3,62,2,65,1,66,3],us:[52,2,53,4,54,4,55,4,56,2,57,1,59,2,61,1,62,1,66,3],t:[6835,10064],r:[34,24]},{n:"Stuttgart",p:[9.18,48.78],uk:[11,2,12,3,13,1,14,1,25,2,32,3,38,1,39,1,42,1,43,1,44,1,49,1,50,1,53,3,54,2,55,1,58,4,60,1,61,2,62,3,63,2,64,3,65,2,66,2],us:[48,1,53,1,58,3,59,1,60,2,63,2,64,1,66,1],t:[23520,3354],r:[44,12]},{n:"Cassel",p:[9.47,51.32],uk:[10,2,11,1,12,1,13,2,17,1,23,1,24,1,35,1,38,1,49,2,50,1,54,2,60,1,61,2,62,1,63,1,64,3,65,2,66,5],us:[46,3,55,1,59,1,60,3,61,3,63,4,64,3,65,2,66,1],t:[6271,12780],r:[31,21]},{n:"Sarrebruck",p:[6.98,49.23],uk:[14,1,15,1,23,3,24,2,25,2,29,1,31,1,32,3,34,1,35,1,36,3,37,1,42,1,43,1,53,1,55,1,57,1,58,1,59,1,61,6,64,2],us:[53,1,56,3,57,1,58,4,59,3,61,1,62,2],t:[5235,6586],r:[35,15]},{n:"Karlsruhe",p:[8.38,49.02],uk:[15,1,23,5,24,2,25,2,29,1,32,3,36,2,39,1,41,1,43,1,47,1,52,1,55,1,58,2,60,6,61,2,62,3,63,2,65,1],us:[56,1,59,1,60,3,61,1,62,1,64,1,65,1],t:[10015,2896],r:[38,9]},{n:"Krefeld",p:[6.37,51.33],uk:[10,1,11,6,12,8,13,7,14,1,16,1,17,2,22,1,23,1,50,2,52,3,53,4,54,4,64,2],us:[63,1,65,1],t:[1574,298],r:[43,2]},{n:"Bochum",p:[7.2,51.52],uk:[12,1,14,1,15,1,22,1,30,1,35,1,40,1,41,3,42,5,44,1,45,1,48,1,50,7,51,3,54,1,58,1,60,2,61,1,62,3,63,2,64,2,66,2],us:[47,1,65,1],t:[11625,332],r:[42,2]},{n:"Mayence",p:[8.28,50],uk:[14,2,15,1,20,1,23,4,24,1,25,1,26,1,31,1,32,1,35,2,36,1,39,2,54,2,59,1,60,1,64,2,65,5],us:[60,4,61,2,63,4,64,1],t:[3668,3212],r:[29,11]},{n:"Nuremberg",p:[11.08,49.45],uk:[14,1,15,1,25,2,35,1,41,1,42,2,43,1,47,2,54,1,60,1,61,1,62,3,63,2,64,2,65,6,66,3,67,1],us:[60,1,61,1,65,3,67,1],t:[14849,6152],r:[31,6]},{n:"Leuna-Merseburg",p:[12,51.35],uk:[11,3,12,1,13,4,14,4,22,1,63,1,64,1,67,1],us:[56,2,58,5,59,1,60,3,61,1,62,5,63,2],t:[5523,12069],r:[16,19]},{n:"L\xFCbeck",p:[10.69,53.87],uk:[10,1,12,1,13,2,14,2,18,2,19,2,20,2,23,1,24,2,26,2,30,1,34,1,36,2,37,1,40,1,43,1,46,1,60,2,66,3,67,3],us:[59,1,62,1],t:[923,203],r:[33,2]},{n:"Bielefeld",p:[8.53,52.03],uk:[10,2,11,1,15,1,22,3,36,1,52,1,62,1,63,1,65,1,66,2],us:[52,1,56,1,60,1,61,3,62,3,63,1,64,4,65,3,66,3],t:[277,5817],r:[14,20]},{n:"Leipzig",p:[12.38,51.33],uk:[11,2,12,1,13,3,14,2,24,2,49,1,51,3,52,1,53,1,54,1,60,1,66,1,67,1],us:[53,1,56,2,57,1,58,3,60,1,62,2,65,1,66,1,67,1],t:[6852,5029],r:[20,13]},{n:"Leverkusen",p:[7,51.02],uk:[11,2,21,1,26,1,34,1,47,1,50,3,51,4,56,7,57,1,59,3,61,3],us:[51,1,61,1],t:[5780,239],r:[27,2]},{n:"Bottrop",p:[6.98,51.53],uk:[10,2,11,3,12,2,13,2,16,1,17,1,21,1,33,1,58,1,60,3,61,2,62,1,65,1,66,2],us:[61,1,62,3,66,2],t:[4299,1173],r:[23,6]},{n:"Darmstadt",p:[8.65,49.87],uk:[11,1,12,1,20,1,22,1,25,1,29,1,31,1,35,2,36,1,48,1,49,1,54,1,55,1,59,1,60,1,65,1,66,1],us:[58,2,60,3,61,1,63,2],t:[1747,1822],r:[18,8]},{n:"Pforzheim",p:[8.7,48.9],uk:[32,1,54,1,55,1,61,7,62,1,64,1,65,1,66,1],us:[61,1,63,1,64,3,65,3,66,1],t:[1816,642],r:[14,9]},{n:"Ratisbonne",p:[12.12,49.02],uk:[12,1,16,1,25,1,67,1],us:[47,1,53,2,58,1,61,2,62,2,63,3,64,1,65,3,66,1,67,2],t:[394,7736],r:[4,18]},{n:"Rostock",p:[12.13,54.09],uk:[24,5,26,1,31,4,32,1,37,1,40,1,43,1,51,1,52,1],us:[53,2,55,2,59,2],t:[1075,1781],r:[16,6]},{n:"Augsbourg",p:[10.88,48.37],uk:[11,2,31,1,35,1,53,1,67,1],us:[51,1,53,1,54,1,55,2,57,1,58,4,61,1,62,1,64,1,65,2,66,1],t:[2760,4650],r:[6,16]},{n:"Heilbronn",p:[9.22,49.14],uk:[15,1,23,1,25,1,47,1,51,1,60,3,61,4,63,1],us:[58,1,60,1,63,1,64,3,65,1,66,1],t:[1487,1251],r:[13,8]},{n:"Wanne-Eickel",p:[7.17,51.52],uk:[10,1,11,2,14,3,16,1,58,1,59,2,60,2,61,1,62,3,64,1,65,3,66,1],us:[],t:[8147,0],r:[21,0]},{n:"Stettin",p:[14.57,53.42],uk:[12,2,13,3,14,1,23,1,24,5,43,1,52,1,59,2,60,1],us:[53,1,55,1,56,1,61,1],t:[5359,701],r:[17,4]},{n:"M\xFClheim",p:[6.88,51.43],uk:[10,1,11,2,13,2,14,1,15,1,21,1,23,1,30,1,32,1,33,1,42,2,45,1,61,1,62,1],us:[65,1,66,1],t:[1879,186],r:[17,2]},{n:"Schweinfurt",p:[10.25,50.05],uk:[53,2,54,1,55,1,61,2,62,1],us:[47,1,49,1,53,1,54,2,55,1,58,2,61,1,65,2],t:[3241,3422],r:[7,11]},{n:"Blechhammer",p:[18.3,50.33],uk:[],us:[58,1,59,3,60,1,61,3,62,4,63,6],t:[0,6784],r:[0,18]},{n:"Hagen",p:[7.47,51.37],uk:[18,1,22,2,31,1,42,1,49,1,55,1,62,3,63,2,66,2],us:[65,1,66,1],t:[4504,514],r:[14,2]},{n:"Wurtzbourg",p:[9.93,49.8],uk:[12,1,23,1,43,1,65,4,66,2],us:[58,1,65,1,66,4],t:[591,1132],r:[9,6]},{n:"Ulm",p:[10,48.4],uk:[58,1,63,1],us:[58,2,59,1,60,2,61,1,65,2,66,2,67,2],t:[1434,4158],r:[2,12]},{n:"Chemnitz",p:[12.95,50.87],uk:[13,1,14,1,65,2,66,1,67,1],us:[56,1,60,1,65,2,66,3],t:[4297,3419],r:[6,7]},{n:"Friedrichshafen",p:[9.5,47.65],uk:[45,1,49,1,55,1],us:[54,2,55,1,58,2,59,1,64,1,65,1],t:[1473,3322],r:[3,8]},{n:"Fribourg",p:[9.29,53.83],uk:[11,1,12,1,49,2,55,1,62,1,66,1],us:[63,1,64,1,65,1],t:[1915,302],r:[7,3]},{n:"Dresde",p:[13.75,51.05],uk:[12,1,14,1,65,1],us:[61,1,64,1,65,2,66,1,67,1],t:[2966,4180],r:[3,6]},{n:"Wuppertal",p:[7.1,51.25],uk:[31,2,44,2,45,2,48,1,62,1],us:[],t:[4007,0],r:[8,0]},{n:"Peenem\xFCnde",p:[13.77,54.15],uk:[47,1],us:[58,1,59,2],t:[2162,1673],r:[1,3]}],id=[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[16,0],[20,0],[445,0],[1351,0],[1004,0],[1619,0],[1180,0],[726,0],[1293,0],[1282,0],[1316,0],[1688,0],[2920,0],[4097,0],[3522,0],[4491,0],[2588,0],[2575,0],[1489,0],[905,0],[1102,0],[685,0],[3340,0],[3549,0],[3053,0],[8712,0],[6032,35],[5287,0],[6312,0],[3742,0],[918,0],[2062,28],[3743,169],[6758,256],[9495,479],[10757,189],[13378,1121],[15764,1528],[16067,2132],[18435,1369],[13495,1267],[16779,3818],[13778,4979],[13871,8543],[17719,7964],[13731,12424],[22041,13040],[15544,13787],[9623,18730],[5565,14833],[15998,31800],[16252,26538],[22134,38270],[55799,48920],[59270,38977],[55167,48478],[37511,40345],[51926,62008],[81145,95365],[34332,49261],[259,0]],sd=[[[59782,0,0],[6174,0,0],[75,0,0]],[[58934,555,293],[6145,16,13],[70,5,0]],[[51327,2855,5600],[5851,130,193],[70,5,0]],[[51315,2864,5603],[5755,195,224],[45,18,12]],[[42758,4763,12261],[5163,317,694],[45,18,12]],[[34430,6314,19038],[5057,350,767],[45,18,12]],[[32356,8032,19394],[4850,510,814],[33,27,15]],[[30621,9072,20089],[3040,1226,1908],[20,30,25]]];var Kp={hiroshima:{b:[132.405,34.352,132.505,34.425],l:9.186,h:8.098,u:"km",min:0,max:414.28},tokyo:{b:[139.738,35.648,139.862,35.738],l:11.211,h:9.985,u:"km",min:0,max:44.97},reich:{b:[-3.6,46.4,21.8,56.2],l:1767.89,h:1086.33,min:0,max:3775},ruhr:{b:[6.4,51.08,8.3,51.8],l:131.84,h:79.81,min:0,max:757},hambourg:{b:[9.9,53.5,10.11,53.6],l:13.889,h:11.126,min:0,max:55.08}},Dc={uk:[["RAF Bardney",-.292,53.225],["RAF Binbrook",-.209,53.446],["RAF Bourn",-.041,52.216],["RAF Coningsby",-.166,53.093],["RAF Downham Market",.407,52.609],["RAF East Kirkby",-.001,53.139],["RAF Elsham Wolds",-.422,53.606],["RAF Elvington",-.971,53.924],["RAF Lakenheath",.561,52.409],["RAF Leeming",-1.536,54.292],["RAF Linton-on-Ouse",-1.253,54.049],["RAF Lissett",-.273,54.005],["RAF Marham",.551,52.648],["RAF Middleton St George",-1.429,54.509],["RAF Mildenhall",.481,52.365],["RAF Pocklington",-.799,53.928],["RAF Scampton",-.551,53.308],["RAF Syerston",-.912,53.023],["RAF Waddington",-.531,53.172],["RAF Wickenby",-.349,53.317],["RAF Woodhall Spa",-.184,53.132],["RAF Wyton",-.108,52.357]],us:[["RAF Bassingbourn",-.053,52.097],["RAF Bury St Edmunds",.762,52.244],["RAF Chelveston",-.533,52.302],["RAF Deenethorpe",-.585,52.502],["RAF Framlingham",1.408,52.198],["RAF Grafton Underwood",-.65,52.421],["RAF Great Ashfield",.944,52.256],["RAF Hardwick",1.311,52.471],["RAF Hethel",1.171,52.564],["RAF Horsham St Faith",1.283,52.676],["RAF Kimbolton",-.383,52.315],["RAF Knettishall",.889,52.376],["RAF Lavenham",.769,52.137],["RAF Molesworth",-.405,52.379],["RAF Polebrook",-.39,52.469],["RAF Ridgewell",.54,52.04],["RAF Thurleigh",-.475,52.23]]};var Yp=[136,132,127,123,118,115,108,98,91,87,82,79,79,89,101,106,108,114,120,127,141,156,159,160,163,166,170,168,161,152,139,129,125,117,109,102,93,82,73,71,74,78,77,66,56,45,31,12,3,3,3,3,0,2,3,3,3,0,3,3,3,3,3,3,3,3,3,3,3,3,3,1,0,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,1,0,0,0,1,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,1,0,0,3,3,3,5,22,35,41,50,56,60,60,54,43,29,22,10,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,4,7,11,13,11,8,6,5,4,3,3,3,3,3,3,3,3,3],Jp="...............................................222..~....~........22222~~2222222222222222222~~~~222222222222222222222222222222222222222222.2.~~~2222...........00.00.11111111.111.000....................",qn=122,Hi=500,dn=156,Fc=Yp.length,Qa=i=>Hi+(i*40-4e3)/1e3*qn,$p=i=>dn-Yp[i]/1e3*qn,Mi=i=>70+i*65;var m_=(i,e)=>{let t=Qa(i),n=$p(i),s=e?4:9;return`M${(t-2).toFixed(1)} ${(n+.5).toFixed(1)}v${-s}h4v${s}z`};function Zp(i,e,t,n,s){if(!i.fait){let u=`M${Qa(0)} ${dn+14}`;for(let b=0;b<Fc;b++)u+=`L${Qa(b).toFixed(1)} ${$p(b).toFixed(1)}`;u+=`L${Qa(Fc-1)} ${dn+14}z`;let h="";for(let b=0;b<Fc;b++)Jp[b]==="~"&&(h+=`M${(Qa(b)-2.6).toFixed(1)} ${dn-1.2}h5.2v5h-5.2z`);let d=[-4,-3,-2,-1,1,2,3,4].map(b=>`<g data-km="${Math.abs(b)}"><path d="M${Hi+b*qn} ${dn+14}v5" stroke="#fff"/><text x="${Hi+b*qn*(Math.abs(b)===4?.955:1)}" y="${dn+33}" text-anchor="middle">${Math.abs(b)} km</text></g>`).join(""),f=Array.from({length:14},(b,g)=>`<path d="M${Mi(g)} 231v8" stroke="#c9d3ee"/><text x="${Mi(g)}" y="254" text-anchor="middle" class="p">${g}${g===13?" s":""}</text>`).join(""),p=[[0,"Chaleur","middle"],...s.map(([b,g])=>[n(g),b,"middle"]),[n(5),"5 km","middle"]].map(([b,g,m])=>`<g data-ev="${b}"><circle cx="${Mi(b)}" cy="235" r="5.5"/><text x="${m==="start"?Mi(b)-8:Mi(b)}" y="219" text-anchor="${m}">${g}</text></g>`).join("");i.innerHTML=`<svg viewBox="0 0 1000 262" role="img" aria-label="Vue en coupe de la ville : l'explosion a lieu \xE0 580 m\xE8tres de haut, puis l'onde de choc descend et s'\xE9tend au ras du sol. Dessous, une frise de 0 \xE0 13 secondes."><defs><clipPath id="cpH"><path d="M0 0H1000V${dn}H0z"/></clipPath></defs><g clip-path="url(#cpH)"><circle class="on" cx="${Hi}" cy="${dn-.58*qn}" r="0"/><circle class="bf" cx="${Hi}" cy="${dn-.58*qn}" r="0"/></g><path d="${u}" fill="#b9a780"/><path d="${h}" fill="#3aa0c8"/><path class="m0" fill="#efd9bd"/><path class="m1" fill="#f29a1f"/><path class="m2" fill="#b98af5"/><path d="M${Hi} ${dn-6}V${dn-.58*qn+7}" stroke="#ffc247" stroke-width="1.4" stroke-dasharray="4 4"/><circle cx="${Hi}" cy="${dn-.58*qn}" r="4.5" fill="#ffc247"/><text class="bo" x="${Hi+34}" y="${dn-.58*qn+5}">Explosion : 580 m de haut</text><text x="14" y="22" class="t">Vue en coupe</text><text x="14" y="41" class="p">Hauteurs \xE0 l\u2019\xE9chelle, b\xE2timents agrandis</text><text x="14" y="${dn-30}" class="p">Nord-ouest</text><text x="986" y="${dn-30}" class="p" text-anchor="end">Sud-est</text><text x="${Hi+2.13*qn}" y="${dn-20}" class="p" text-anchor="middle">Colline Hijiyama</text>${d}<path d="M${Mi(0)} 235H${Mi(13)}" stroke="#8fa0cc" stroke-width="3"/><path class="av" stroke="#e0182b" stroke-width="5"/>${f}${p}<path class="cu" stroke="#fff" stroke-width="2.5"/></svg>`,i.fait={on:i.querySelector(".on"),bf:i.querySelector(".bf"),m:[0,1,2].map(b=>i.querySelector(".m"+b)),km:[...i.querySelectorAll("[data-km]")],ev:[...i.querySelectorAll("[data-ev]")],av:i.querySelector(".av"),cu:i.querySelector(".cu"),g:-1}}let r=i.fait,[a,o]=t(e),l=Math.max(0,Math.min(13,e));r.on.setAttribute("r",(a*qn).toFixed(1)),r.bf.setAttribute("r",e>0&&e<3?(.2*Math.min(1,e)*qn).toFixed(1):0),r.bf.style.opacity=e<1?.95:Math.max(0,.95*(3-e)/2),r.av.setAttribute("d",`M${Mi(0)} 235H${Mi(l)}`),r.cu.setAttribute("d",`M${Mi(l)} 225V245`);let c=Math.round(o*25);if(c!==r.g){r.g=c;let u=["","",""];for(let h=0;h<Fc;h++){let d=Jp[h];if(d==="."||d==="~")continue;let f=Math.abs(h*40-4e3)/1e3<o?+d:0;u[f]+=m_(h,f===2)}r.m.forEach((h,d)=>h.setAttribute("d",u[d])),r.km.forEach(h=>h.classList.toggle("ok",+h.dataset.km<=o))}r.ev.forEach(u=>u.classList.toggle("ok",e>=0&&e>=+u.dataset.ev))}var qi="#1b3a9e",Ti="#45d0ff",g_="#12946a",eo=(i,e)=>new Pc(i,{...Kp[i],...e}),Qp={fond:"#123b66",zenith:"#0c2749"},hm={reich:()=>eo("reich",{...Qp,ex:20,ob:.02,vagues:.7}),ruhr:()=>eo("ruhr",{...Qp,ex:6,ob:.02,vagues:.7}),hambourg:()=>eo("hambourg",{fond:"#c9dbe6",zenith:"#6f9fc6",ex:2,ob:.02,fondu:6,grain:.12,grainF:10,maille:500,vagues:1.5,ville:"hambourg_b.bin",villeEx:1.6}),tokyo:()=>eo("tokyo",{fond:"#c9dbe6",zenith:"#6f9fc6",ex:2,ob:.02,fondu:6,grain:.12,grainF:10,maille:500,vagues:1.5,ville:"tokyo_b.bin",villeEx:2.2}),hiroshima:()=>eo("hiroshima",{fond:"#c9dbe6",zenith:"#6f9fc6",ex:1.5,ob:.02,fondu:6,grain:.12,grainF:10,maille:500,vagues:1.5,ville:"hiroshima_b.bin",villeEx:2.2,effondre:1})},Br=i=>Math.round(i).toLocaleString("fr-FR"),tn=(i,e,t)=>it((i-e)/t),b_=["janvier","f\xE9vrier","mars","avril","mai","juin","juillet","ao\xFBt","septembre","octobre","novembre","d\xE9cembre"],so=i=>(i=Math.floor(it(i,0,68)+1e-6),b_[(i+8)%12]+" "+(1939+Math.floor((i+8)/12))),ro=i=>i[0].toUpperCase()+i.slice(1),x_=id.reduce((i,[e,t])=>{let n=i[i.length-1];return i.push([n[0]+e,n[1]+t]),i},[[0,0]]),em=(i,e)=>{let t=0;for(let n=0;n<i.length&&!(i[n]>e);n+=2)t+=i[n+1];return t},Rt=(i,e)=>`<b class="h-t">${i}</b><div class="h-l">${e.map(([t,n,s])=>`<span class="${s||""}"><b>${t}</b> ${n}</span>`).join("")}</div>`,v_=(i,e)=>{let s="";id.forEach(([a,o],l)=>{if(l>i)return;e==="uk"&&(o=0),e==="us"&&(a=0);let c=a/1e5*64,u=o/1e5*64;s+=`<rect class="uk" x="${l*3.2}" y="${66-c}" width="2.5" height="${c}"/><rect class="us" x="${l*3.2}" y="${66-c-u}" width="2.5" height="${u}"/>`});let r=[1940,1941,1942,1943,1944,1945].map((a,o)=>`<text x="${(4+o*12)*3.2-(o===5?6:0)}" y="78">${a}</text>`).join("");return`<figure class="h-c"><svg viewBox="0 0 222 82" aria-hidden="true"><line x1="0" x2="221" y1="66.5" y2="66.5"/>${s}${r}</svg><figcaption>Tonnes de bombes par mois</figcaption></figure>`},tm=i=>Math.sqrt(i)*.15,__=new Set(["Berlin","Hambourg","Cologne","Essen","Munich","Br\xEAme","Kiel","Mannheim","Stuttgart","Francfort","Dresde","Leuna-Merseburg","Hanovre","Nuremberg","Leipzig"]);function to(i,e,t,n={}){let s=jp.filter(r=>r.n!=="Fribourg").map(r=>[r,em(r.uk,t),em(r.us,t)]).filter(([r,a,o])=>a+o>0&&(!n.seul||n.seul(r))).sort((r,a)=>a[1]+a[2]-r[1]-r[2]);for(let[r,a,o]of s){if(i.filtre==="uk"&&(o=0),i.filtre==="us"&&(a=0),!(a+o))continue;let[l,c]=e.ll(...r.p),u=e.alt(l,c)+.1,h=n.k||1;i.disques.met(l,u,c,tm(a)*h,tm(o)*h,qi,Ti,{raye:1,a:.86}),n.noms!==0&&(n.tous||__.has(r.n))&&i.dit("v"+r.n,l,c,n.chiffres?`${r.n} \xB7 ${a+o}`:r.n,"",{h:.9,gros:a+o>120?1:0})}}var no=[["uk","Royal Air Force : moiti\xE9 gauche"],["us","US Army Air Forces : moiti\xE9 droite"],["taille","Aire du disque : jours ou nuits de bombardement"]];function nm(i,e,t,n,s,r,a=0){if(i.filtre&&i.filtre!==r)return;let o=Dc[r],[l,c]=e.ll(...n);for(let u=0;u<t;u++){let h=o[u%o.length],[d,f]=e.ll(h[1],h[2]),p=Le(u+a*77),b=s*1.5-p*.5;if(b<=0||b>=1)continue;let g=b<.5?vn(b*2):vn(2-b*2),m=l-d,v=c-f,S=Math.sin(g*Se)*(Le(u*3+5)-.5)*5+(b>.5?1.6*Math.sin(g*Se):0)+(Le(u*5)-.5)*.9,_=Math.hypot(m,v)||1,T=b<.5?1:-1,w=d+m*g-v/_*S,x=f+v*g+m/_*S;i.nuee.met(w,e.alt(w,x)+.5+Math.sin(g*Se)*2,x,r==="uk"?qi:Ti,r==="us"?1:0,m*T,0,v*T)}}function Vi(i,e,t,n=1){i.filtre&&i.filtre!==t||Dc[t].slice(0,Math.ceil(n*Dc[t].length)).forEach(([,s,r])=>{let[a,o]=e.ll(s,r);i.disques.met(a,e.alt(a,o)+.15,o,.42,.42,t==="uk"?"#0d1f5c":Ti,null,{a:1})})}var y_=(i,e,t,n,s,r)=>{let[a,o]=e.ll(...t),l=n/e.o.l*100;i.disques.met(a,e.alt(a,o)+.1,o,l,l,s,null,{a:r})},im=[[0,"\xC9t\xE9 1943","P-47 et r\xE9servoirs largables",600],[.33,"F\xE9vrier 1944","P-38",940],[.6,"Mars 1944","P-51 Mustang",1050]],S_={nom:"L\u2019Allemagne sous les bombes, 1939-1945",alt:"Carte anim\xE9e en relief de l\u2019Allemagne : villes bombard\xE9es, a\xE9rodromes de d\xE9part et nombre de raids britanniques et am\xE9ricains.",objets:"blenheim b17",id:"bombes",filtre:1,frise:"Faire d\xE9filer le temps",cote:1,pas:[{m:"reich",d:15,t:["1939-1941","L\u2019Allemagne bombarde la premi\xE8re.","Varsovie, Rotterdam, Londres et Coventry : d\xE8s le d\xE9but de la guerre, des villes sont vis\xE9es.","Au Royaume-Uni, le Blitz tue entre 40 000 et 43 000 civils de septembre 1940 \xE0 mai 1941.","Quel pays bombarde des villes le premier ?"],cam:i=>[[0,...i.ll(12,52),82,.1,.95],[.5,...i.ll(8,52),66,.02,1.05],[1,...i.ll(2.5,52.3),42,-.1,.85]],n(i,e,t,n){let s=[[.04,21,52.23,"Varsovie \xB7 septembre 1939"],[.3,4.48,51.92,"Rotterdam \xB7 14 mai 1940"],[.45,-.12,51.51,"Londres \xB7 1940-1941"],[.62,-1.51,52.41,"Coventry \xB7 437 bombardiers, novembre 1940"]];for(let[r,a,o,l]of s){let c=vn(tn(i,r,.08));if(c<=0)continue;let[u,h]=n.ll(a,o);t.disques.met(u,n.alt(u,h)+.1,h,1.5*c,1.5*c,g_,null,{a:.85}),t.dit(l,u,h,l,"axe",{h:1,gros:1})}t.legende=[["axe","Ville bombard\xE9e par l\u2019Allemagne"]]}},{m:"reich",d:22,t:["Aller plus loin","Les bombardiers d\xE9collent de l\u2019est de l\u2019Angleterre.","De jour, ils ont besoin de chasseurs d\u2019escorte. En 1944, ces chasseurs vont enfin jusqu\u2019\xE0 Berlin.","Les bombardiers aussi changent : un Wellington emporte environ 2 tonnes de bombes, un Lancaster plus de 6 tonnes.","Pourquoi les Alli\xE9s ne peuvent-ils pas frapper toute l\u2019Allemagne d\xE8s 1940 ?"],cam:i=>[[0,...i.ll(0,52.8),24,0,.95],[.3,...i.ll(.4,52.7),26,.05,.95],[.5,...i.ll(7,51.5),88,.05,1.15],[1,...i.ll(7.5,51.5),94,0,1.2]],n(i,e,t,n){Vi(t,n,"uk",tn(i,.02,.15)),Vi(t,n,"us",tn(i,.12,.15));let s=[1,52.4],r=null;if(i>.38){let a=(i-.38)/.62;im.forEach(([o,l,c,u],h)=>{let d=vn(tn(a,o,.22));if(d<=0)return;r=[l,c,u];let f=xt(h?im[h-1][3]:60,u,d);y_(t,n,s,f,["#0e7fc0","#2a63d6","#1b3a9e"][h],h===2?.16:.2);let[p,b]=n.ll(s[0]+u/111*Math.cos(-.35+h*.33)/.62,s[1]+u/111*Math.sin(-.35+h*.33));d>.9&&t.dit("r"+h,p,b,`${l} : ${Br(u)} km`,"all",{h:.6,gros:h===2?1:0})});for(let[o,l,c]of[["Berlin",13.4,52.52],["Hambourg",10,53.55],["Cologne",6.95,50.93],["Munich",11.58,48.14]]){let[u,h]=n.ll(l,c);t.disques.met(u,n.alt(u,h)+.1,h,.55,.55,"#3b2320",null,{a:1}),t.dit(o,u,h,o,"",{h:.5})}t.hud=Rt(r?r[0]:"Avant l\u2019\xE9t\xE9 1943",r?[[Br(r[2])+" km","environ : rayon d\u2019action de l\u2019escorte"],[r[1],""]]:[["Sans escorte","au-dessus de l\u2019Allemagne"]])}else t.dit("est",...n.ll(-.2,53.35),"A\xE9rodromes de l\u2019est de l\u2019Angleterre","all",{h:1.6,gros:1});t.legende=[["uk","A\xE9rodromes de la RAF (britanniques)"],["us","A\xE9rodromes de l\u2019USAAF (am\xE9ricains)"],...i>.38?[["clair","Jusqu\u2019o\xF9 vont les chasseurs d\u2019escorte"]]:[]]}},{m:"reich",d:24,date:i=>ro(so(sm(i))),t:["1940-1942","Des raids nocturnes, puis des villes enti\xE8res vis\xE9es.","Le 30 mai 1942, 1 047 avions partent bombarder Cologne en une seule nuit.","Le 14 f\xE9vrier 1942, une directive britannique d\xE9signe les villes et le moral des ouvriers comme objectifs. Sur 1 047 avions, 868 atteignent Cologne.","Que change la nuit du 30 mai 1942 ?"],cam:i=>[[0,...i.ll(8.5,51.8),82,0,1.1],[.35,...i.ll(7,51.9),72,0,1.05],[.5,...i.ll(3.8,52.1),46,-.08,.85],[.85,...i.ll(5.2,51.7),40,.1,.8],[1,...i.ll(8.5,51.6),74,0,1.1]],n(i,e,t,n){let s=sm(i),r=tn(i,.38,.47);if(Vi(t,n,"uk"),to(t,n,s,{noms:r>0&&r<1?0:1}),r>0&&r<1){nm(t,n,1047,[6.95,50.93],r,"uk");let[a,o]=n.ll(6.95,50.93);t.dit("cible",a,o,"Cologne \xB7 30 mai 1942","all",{h:2.4,gros:1}),t.hud=Rt("Nuit du 30 au 31 mai 1942",[["1 047","avions de la RAF : un point\xA0=\xA0un\xA0avion","uk"],["1 478","tonnes de bombes"]])}else Nc(t,s);t.legende=no}},{m:"reich",d:24,date:i=>ro(so(xt(40,51,it(i*1.25)))),t:["1943","La Royal Air Force la nuit, l\u2019US Army Air Forces le jour.","La nuit, on vise une zone. Le jour, on vise une usine, mais les pertes sont \xE9normes.","Le 14 octobre 1943, 291 B-17 partent pour Schweinfurt et ses usines de roulements \xE0 billes. 60 sont abattus au-dessus de l\u2019Allemagne.","Pourquoi bombarder de jour co\xFBte-t-il si cher ?"],cam:i=>[[0,...i.ll(8.8,51.6),80,0,1.1],[.4,...i.ll(8,51.6),70,.05,1],[.6,...i.ll(5.5,51.3),50,.12,.85],[1,...i.ll(8.5,51.5),74,0,1.1]],n(i,e,t,n){let s=xt(40,51,it(i*1.25)),r=tn(i,.45,.5);Vi(t,n,"uk"),Vi(t,n,"us"),to(t,n,r>0?Math.min(s,49):s,{noms:r>0&&r<1?0:1}),r>0&&r<1?(nm(t,n,291,[10.23,50.05],r,"us",3),t.dit("cible",...n.ll(10.23,50.05),"Schweinfurt \xB7 14 octobre 1943","all",{h:2,gros:1}),t.hud=Rt("14 octobre 1943, en plein jour",[["291","B-17 de l\u2019USAAF : un losange\xA0=\xA0un\xA0avion","us"],["60","abattus au-dessus de l\u2019Allemagne"]])):Nc(t,s),t.legende=no}},{m:"ruhr",d:20,t:["La Ruhr, 1943","Frapper le c\u0153ur industriel : charbon, acier, armes.","De mars \xE0 juillet 1943, 18 506 sorties sont lanc\xE9es contre la r\xE9gion.","Environ 21 000 personnes sont tu\xE9es. Dans la nuit du 16 au 17 mai, 19 Lancaster attaquent les barrages, dont celui de la M\xF6hne.","Pourquoi la Ruhr est-elle une cible prioritaire ?"],cam:i=>[[0,0,0,92,.05,1.05],[.45,...i.ll(7.05,51.46),54,-.1,.9],[.8,...i.ll(7.62,51.47),62,.08,.95],[1,0,0,84,0,1.1]],n(i,e,t,n){to(t,n,xt(41,46,it(i*1.4)),{k:1.5,noms:0}),[["Essen",7.01,51.455,"Essen \xB7 usines Krupp"],["Dortmund",7.46,51.51,"Dortmund \xB7 acier"],["Duisbourg",6.76,51.43,"Duisbourg \xB7 port fluvial"],["Gels",7.09,51.53,"Gelsenkirchen \xB7 carburant"],["Hamm",7.81,51.68,"Hamm \xB7 gare de triage"],["Dus",6.78,51.22,"D\xFCsseldorf \xB7 armement"],["Mohne",8.06,51.49,"Barrage de la M\xF6hne"]].forEach(([r,a,o,l],c)=>{if(i>.08+c*.09){let[u,h]=n.ll(a,o);r==="Mohne"&&t.disques.met(u,n.alt(u,h)+.1,h,1.2,1.2,"#3b2320",null,{a:1}),t.dit(r,u,h,l,r==="Mohne"?"all":"",{h:1.2,gros:r==="Essen"?1:0})}}),t.hud=Rt("5 mars - 31 juillet 1943",[["18 506","sorties d\u2019avions"],["872","avions perdus"],["21 000","morts environ, au sol"]]),t.legende=no}},{m:"reich",d:24,date:i=>ro(so(xt(52,67,it(i*1.15)))),t:["1944-1945","Carburant et chemins de fer : l\u2019\xE9conomie s\u2019effondre.","Les raids ne s\u2019arr\xEAtent presque plus. Sans essence ni trains, les usines ne servent plus \xE0 rien.","Du 13 au 15 f\xE9vrier 1945, 772 bombardiers britanniques et 527 am\xE9ricains frappent Dresde : jusqu\u2019\xE0 25 000 morts.","Quelles cibles paralysent vraiment l\u2019Allemagne ?"],cam:i=>[[0,...i.ll(9,51.4),84,0,1.1],[.5,...i.ll(11,51.2),60,-.1,.9],[.8,...i.ll(12.2,51.2),44,.1,.8],[1,...i.ll(9,51.2),84,0,1.2]],n(i,e,t,n){let s=xt(52,67,it(i*1.15));Vi(t,n,"uk"),Vi(t,n,"us"),to(t,n,s),s>65.3&&t.dit("vDresde",...n.ll(13.74,51.05),"Dresde \xB7 13-15 f\xE9vrier 1945","all",{h:1.6,gros:1}),Nc(t,s),t.legende=no}},{m:"reich",d:42,date:i=>ro(so(i*68)),t:["Toute la guerre","Cinq ans et demi de bombardements, mois par mois.","Glisse le curseur : le nombre de raids et les tonnes augmentent d\u2019abord lentement, puis d\u2019un coup en 1944.","Les disques comptent les jours ou les nuits o\xF9 la ville a re\xE7u des bombes, petits raids compris.","\xC0 partir de quand les bombardements deviennent-ils massifs ?"],cam:i=>[[0,...i.ll(8.2,51.4),86,0,1.25],[.7,...i.ll(8.8,51.2),78,.06,1.15],[1,...i.ll(8.8,51.2),80,0,1.3]],n(i,e,t,n){let s=i*68;Vi(t,n,"uk"),s>35&&Vi(t,n,"us"),to(t,n,s,{chiffres:1}),Nc(t,s),t.legende=no}}]};function sm(i){return i<.38?xt(8,31,i/.38):i<.85?32:xt(32,39,(i-.85)/.15)}function Nc(i,e){let t=Math.floor(it(e,0,68)),[n,s]=x_[t+1];i.hud=Rt(ro(so(t)),[[Br(Math.round(n/100)*100),"tonnes largu\xE9es par la RAF","uk"],[Br(Math.round(s/100)*100),"tonnes largu\xE9es par l\u2019USAAF","us"]].filter(r=>!i.filtre||r[2]===i.filtre)),i.bas=v_(t,i.filtre)}var Bc={hammer:[10.028,53.547],hamm:[10.057,53.556],roth:[10.043,53.536],borg:[10.037,53.557],barm:[10.045,53.582],wands:[10.078,53.573],altona:[9.945,53.551],eims:[9.951,53.574],hoh:[9.973,53.585],blohm:[9.956,53.5405],neuhof:[9.952,53.518],centre:[9.993,53.551],gare:[10.007,53.5527],ponts:[10.022,53.535],port:[9.985,53.532],eilb:[10.052,53.568]},dm=[["raf","Royal Air Force (RAF), britannique : surtout la nuit"],["usa","US Army Air Forces (USAAF), am\xE9ricaine : le jour"]],oo=[["civil","Logements et b\xE2timents civils"],["indus","Industrie et port"],["milit","Sites militaires"],["endo","Endommag\xE9"],["detr","D\xE9truit"]],rd=[dm[0],...oo],rm=[...dm,...oo],Vt=(i,e,t,n,s={})=>i.dit(t,...e.ll(...Bc[t]),n,s.c||"",{h:s.h||1.6,gros:s.g?1:0}),io=i=>{let e=Math.min(6,Math.floor(i)),t=i-e;return`<figure class="h-g">${["Civil","Industrie, port","Militaire"].map((s,r)=>{let a=sd[e][r],o=sd[e+1][r],l=a.map((u,h)=>xt(u,o[h],it((t-.1)/.75))),c=l[0]+l[1]+l[2];return`<div class="h-b"><span>${s}</span><i><u class="${["civil","indus","milit"][r]}" style="width:${l[0]/c*100}%"></u><u class="endo" style="width:${l[1]/c*100}%"></u><u class="detr" style="width:${l[2]/c*100}%"></u></i></div>`}).join("")}<figcaption>\xC9tat des b\xE2timents de la maquette : relev\xE9 de 1944 au centre et \xE0 l\u2019est, estimation ailleurs</figcaption></figure>`};function Os(i,e,t,n,{de:s=[-12,-46],vers:r=[8,46],l:a=20,c:o=qi,y:l=5,id:c=0,long:u=.5}={}){let h=r[0]-s[0],d=r[1]-s[1],f=Math.hypot(h,d);for(let p=0;p<t;p++){let b=n*(1+u)-Le(p*1.7+c)*u;if(b<=0||b>=1)continue;let g=(Le(p*3.1+c)+Le(p*7.3+c)-1)*a;i.nuee.met(s[0]+h*b-d/f*g,l+(Le(p+9)-.5)*1.6,s[1]+d*b+h/f*g,o,o===Ti?1:0,h,0,d)}}var kt=(i,e,t=0,n=-999)=>{i.villeU&&(i.villeU.vRQ.value=e,i.villeU.vOQ.value=t,i.villeU.vVQ.value=n)},kc=(i,e,t,n=.3)=>t.forEach(([s,r],a)=>{let[o,l]=e.ll(s,r);i.fumee(o,e.alt(o,l)+.1,l,.9,{feu:0,h:5,n:9,v:.09,a:n,c:[.34,.33,.33],vent:[.9,.3],s0:-40-a})}),am=[[0,"1940 : premiers raids",200,qi],[1,"24-25 juillet 1943",791,qi],[2,"25 et 26 juillet, de jour",144,Ti],[3,"27-28 juillet",787,qi],[4,"29-30 juillet",777,qi],[5,"2-3 ao\xFBt",740,qi],[6,"1944-1945",307,qi]],M_={nom:"Hambourg, raid apr\xE8s raid",alt:"Maquette anim\xE9e en relief de Hambourg : b\xE2timents intacts, endommag\xE9s et d\xE9truits apr\xE8s chaque raid.",objets:"b17",id:"hambourg",frise:"Faire d\xE9filer le temps",cote:1,pas:[{m:"hambourg",d:24,t:["La ville avant","Un grand port, des usines et des quartiers ouvriers.","Au sud du fleuve, les chantiers navals construisent des sous-marins. Au nord et \xE0 l\u2019est vivent les habitants.","Hambourg est la deuxi\xE8me ville d\u2019Allemagne. Proche de la mer et travers\xE9e par l\u2019Elbe, elle est facile \xE0 rep\xE9rer depuis le ciel.","Pourquoi Hambourg est-elle une cible ?"],cam:i=>[[0,...i.ll(9.99,53.548),64,-.5,.75],[.35,...i.ll(9.965,53.541),24,-.2,.42],[.68,...i.ll(10.03,53.548),22,.5,.45],[1,...i.ll(10,53.552),78,0,.95]],n(i,e,t,n){kt(n,0),Vt(t,n,"blohm","Chantier Blohm & Voss : sous-marins",{c:"all",g:1}),i>.3&&(Vt(t,n,"ponts","Ponts de l\u2019Elbe"),Vt(t,n,"gare","Gare centrale")),i>.5&&(Vt(t,n,"hammer","Hammerbrook, quartier ouvrier",{g:1}),Vt(t,n,"altona","Altona"),Vt(t,n,"barm","Barmbek"),Vt(t,n,"neuhof","Centrale \xE9lectrique de Neuhof")),t.legende=oo.slice(0,3)}},{m:"hambourg",d:24,date:i=>i<.34?"11-12 mai 1941":i<.67?"26-27 juillet 1942":"3-4 mars 1943",t:["1941 - mars 1943","Des raids de plus en plus lourds, mais impr\xE9cis.","92 avions en mai 1941, 403 en juillet 1942, 417 en mars 1943.","En mars 1943, les radars confondent un banc de vase avec les docks : la plupart des bombes tombent \xE0 21 km, pr\xE8s de Wedel. En juillet 1942, 337 habitants meurent.","Que montre le raid de mars 1943 ?"],cam:i=>[[0,...i.ll(10,53.552),72,0,.9],[1,...i.ll(9.985,53.55),62,.18,.75]],n(i,e,t,n){let s=Math.min(2,Math.floor(i*3)),r=i*3-s,a=[["Nuit du 11 au 12 mai 1941",92,""],["Nuit du 26 au 27 juillet 1942",403,"337 morts, 823 maisons d\xE9truites"],["Nuit du 3 au 4 mars 1943",417,"la plupart des bombes tombent \xE0 21 km de l\xE0"]][s];kt(n,[.02+r*.25,.27+r*.5,.77+r*.2][s]),Os(t,n,a[1],r,{id:s*50,l:20,...s===2?{de:[-95,-46],vers:[-40,46],l:60}:{}}),t.hud=Rt(a[0],[[a[1],"avions de la RAF : un point\xA0=\xA0un\xA0avion","uk"],...a[2]?[["",a[2]]]:[]]),t.bas=io([.02+r*.25,.27+r*.5,.77+r*.2][s]),s===2&&t.dit("wedel",-46,0,"\u2190 Wedel, \xE0 21 km","all",{h:2,gros:1}),t.legende=rd}},{m:"hambourg",d:28,date:i=>i<.55?"Nuit du 24 au 25 juillet 1943":i<.78?"25 juillet 1943, de jour":"26 juillet 1943, de jour",t:["24-26 juillet 1943","La ville la nuit, le port le jour.","791 avions de la RAF touchent le centre et l\u2019ouest. Puis 90 et 54 avions de l\u2019USAAF attaquent les chantiers navals.","Des bandes d\u2019aluminium largu\xE9es du ciel aveuglent les radars allemands. Environ 1 500 personnes meurent la premi\xE8re nuit.","Britanniques et Am\xE9ricains visent-ils la m\xEAme chose ?"],cam:i=>[[0,...i.ll(9.98,53.552),82,0,.95],[.27,...i.ll(9.98,53.553),80,0,.95],[.48,...i.ll(9.955,53.564),32,-.3,.62],[.6,...i.ll(9.96,53.548),46,.05,.7],[1,...i.ll(9.957,53.539),26,.3,.55]],n(i,e,t,n){let s=i<.55,r=s?i/.55:i<.78?(i-.55)/.23:(i-.78)/.22,a=s?1+tn(r,.3,.6):i<.78?2+r*.5:2.5+r*.5;kt(n,a),s?Os(t,n,791,r,{de:[-34,-46],vers:[-6,46],l:20}):Os(t,n,i<.78?90:54,r,{de:[-30,-40],vers:[-14,48],l:6,c:Ti,id:9,long:.3}),t.hud=s?Rt("Nuit du 24 au 25 juillet 1943",[["791","avions de la RAF : un point\xA0=\xA0un\xA0avion","uk"],["1 500","morts environ"]]):Rt(i<.78?"25 juillet 1943, de jour":"26 juillet 1943, de jour",[[i<.78?"90":"54","B-17 de l\u2019USAAF : un losange\xA0=\xA0un\xA0avion","us"],["",i<.78?"chantiers navals, dans la fum\xE9e":"chantiers et centrale de Neuhof"]]),t.bas=io(a),s?(Vt(t,n,"altona","Altona",{g:1}),Vt(t,n,"eims","Eimsb\xFCttel"),Vt(t,n,"centre","Centre-ville")):(Vt(t,n,"blohm","Blohm & Voss",{g:1,c:"all"}),Vt(t,n,"neuhof","Neuhof",{c:"all"})),a>1.6&&kc(t,n,[[9.948,53.556],[9.962,53.57]]),t.legende=rm}},{m:"hambourg",d:30,date:()=>"Nuit du 27 au 28 juillet 1943",t:["27-28 juillet 1943","En une nuit, les quartiers ouvriers de l\u2019est disparaissent.","Ces logements sont le but du raid. Les incendies se rejoignent et forment une temp\xEAte de feu : la chaleur et le manque d\u2019air tuent jusque dans les abris.","Une source compte 18 474 morts cette nuit-l\xE0, d\u2019autres jusqu\u2019\xE0 40 000. Le bilan de toute la s\xE9rie de raids est estim\xE9 entre 35 000 et 40 000 morts.","Qui sont les victimes de cette nuit ?"],cam:i=>[[0,...i.ll(10.015,53.552),82,0,.95],[.3,...i.ll(10.02,53.552),78,.05,.95],[.52,...i.ll(10.04,53.55),36,.35,.6],[.78,...i.ll(10.038,53.548),15,.8,.42],[1,...i.ll(10.03,53.551),40,.35,.8]],n(i,e,t,n){let s=tn(i,0,.6),r=3+tn(i,.2,.6);kt(n,r),Os(t,n,787,s,{de:[6,-46],vers:[22,46],l:18,id:20}),t.hud=Rt("Nuit du 27 au 28 juillet 1943",[["787","avions de la RAF : un point\xA0=\xA0un\xA0avion","uk"],["18 500 \xE0 40 000","morts selon les sources"]]),t.bas=io(r),Vt(t,n,"hammer","Hammerbrook",{g:1}),Vt(t,n,"hamm","Hamm"),Vt(t,n,"roth","Rothenburgsort"),Vt(t,n,"borg","Borgfelde"),r>3.6&&kc(t,n,[[10.03,53.548],[10.056,53.553],[10.045,53.537]]),t.legende=rd}},{m:"hambourg",d:26,date:i=>i<.6?"Nuit du 29 au 30 juillet 1943":"Nuit du 2 au 3 ao\xFBt 1943",t:["29 juillet - 3 ao\xFBt","Le nord-est est touch\xE9 \xE0 son tour, puis l\u2019orage disperse les avions.","777 avions, puis 740 dont environ 400 seulement atteignent la ville.","Environ 900 000 habitants fuient Hambourg. En dix jours, 214 350 logements sur 414 500 sont d\xE9truits.","Que deviennent les habitants ?"],cam:i=>[[0,...i.ll(10.03,53.556),80,0,.95],[.25,...i.ll(10.03,53.556),78,0,.95],[.5,...i.ll(10.055,53.576),32,.4,.58],[.68,...i.ll(10,53.553),82,0,1],[1,...i.ll(10,53.553),84,0,1.05]],n(i,e,t,n){let s=i<.6,r=s?i/.6:(i-.6)/.4,a=s?4+tn(r,.3,.6):5+tn(r,.3,.6);kt(n,a),Os(t,n,s?777:400,r,s?{de:[18,-46],vers:[30,46],l:18,id:40}:{de:[-10,-46],vers:[10,46],l:62,id:60}),t.hud=s?Rt("Nuit du 29 au 30 juillet 1943",[["777","avions de la RAF : un point\xA0=\xA0un\xA0avion","uk"],["","Barmbek et Wandsbek"]]):Rt("Nuit du 2 au 3 ao\xFBt 1943",[["740","avions partis","uk"],["400","environ arrivent : un point\xA0=\xA0un\xA0avion","uk"]]),t.bas=io(a),Vt(t,n,"barm","Barmbek",{g:s}),Vt(t,n,"wands","Wandsbek"),Vt(t,n,"eilb","Eilbek"),kc(t,n,[[10.045,53.58],[10.06,53.57]]),t.legende=rd}},{m:"hambourg",d:26,t:["Vis\xE9 / touch\xE9","Parfois les bombes manquent leur but. Parfois le but, ce sont les logements.","Le 24 juillet, on vise le centre et on touche l\u2019ouest. Le 27 juillet, les quartiers ouvriers de l\u2019est sont vis\xE9s et d\xE9truits.","Le 24 juillet, moins de la moiti\xE9 des avions bombardent \xE0 moins de 5 km du centre. Le 27, les points vis\xE9s sont les quartiers d\u2019habitation les plus denses : Hammerbrook, Hamm, Borgfelde, Rothenburgsort.","Les habitants sont-ils touch\xE9s par erreur ?"],cam:i=>[[0,...i.ll(10,53.546),88,0,1.25],[1,...i.ll(10,53.546),86,0,1.3]],n(i,e,t,n){kt(n,6),[["24-25 juillet",Bc.centre,[9.954,53.567],"Touch\xE9 : Altona, Eimsb\xFCttel",5.4],["25-26 juillet",Bc.blohm,Bc.neuhof,"Touch\xE9 : centrale de Neuhof",2.4],["27-28 juillet",null,[10.043,53.548],"Vis\xE9 et touch\xE9 : quartiers ouvriers",5.8]].forEach(([r,a,o,l,c],u)=>{let h=tn(i,.04+u*.3,.2);if(h<=0)return;let d=n.ll(...o);if(a){let f=n.ll(...a);t.disques.met(f[0],2.2,f[1],1.9,1.9,"#1b3a9e",null,{a:.45}),t.ruban("vt"+u,[f,[(f[0]+d[0])/2+1,(f[1]+d[1])/2-1],d],{c:"#1b3a9e",l:1.3,p:h,arc:2,haut:2}),t.dit("vz"+u,...f,u?"Vis\xE9 : chantiers navals":"Vis\xE9 : le centre","all",{y:2,h:1})}else t.disques.met(d[0],2.3,d[1],6.6,6.6,"#1b3a9e",null,{a:.3});h>.7&&(t.disques.met(d[0],2.2,d[1],c,c,"#7a1f14",null,{a:.35}),t.dit("t"+u,...d,l,"vise",{y:2,gros:1})),t.hud=Rt((u===1?"USAAF, de jour : ":"RAF, de nuit : ")+r,[])}),t.legende=[["uk","Zone vis\xE9e (position approch\xE9e)"],["touche","Zone surtout touch\xE9e"],...oo.slice(3)]}},{m:"hambourg",d:22,date:()=>"Apr\xE8s | Avant",t:["Avant / apr\xE8s","La m\xEAme ville, avant et apr\xE8s dix jours de raids.","Glisse le curseur pour d\xE9placer la limite.","\xC0 Hammerbrook, 36 % des habitants sont tu\xE9s. Apr\xE8s la guerre, le quartier est reconstruit pour des entreprises, presque plus pour des logements.","Quels quartiers ont presque disparu ?"],cam:i=>[[0,...i.ll(10.03,53.552),40,0,.7],[1,...i.ll(10.03,53.552),40,0,.7]],n(i,e,t,n){let[s,r]=n.ll(10.03,53.552),a=s+xt(-26,26,vn(i));kt(n,0,6,a),t.ruban("vol",[[a,-n.D/2+2],[a+.01,0],[a,n.D/2-2]],{c:"#ffffff",l:.45,tete:0,haut:1.4,file:0}),t.dit("ap",a-7,r+8,"Apr\xE8s","vise",{y:2,gros:1}),t.dit("av",a+7,r+8,"Avant","all",{y:2,gros:1}),Vt(t,n,"hammer","Hammerbrook"),Vt(t,n,"hamm","Hamm"),t.legende=oo}},{m:"hambourg",d:40,date:i=>am[Math.min(6,Math.floor(i*7))][1],t:["Toute la guerre","Raid apr\xE8s raid, la ville s\u2019effondre.","Apr\xE8s ao\xFBt 1943, Hambourg est encore attaqu\xE9e 69 fois, surtout le port, les chantiers et les raffineries.","En cinq ans, les Britanniques y larguent environ 22 900 tonnes de bombes. Les chantiers de sous-marins ne ferment vraiment qu\u2019au d\xE9but de 1945.","Que reste-t-il de la ville en 1945 ?"],cam:i=>[[0,...i.ll(10,53.553),80,0,.95],[.5,...i.ll(10.01,53.553),74,.15,.85],[1,...i.ll(10,53.552),80,0,1.05]],n(i,e,t,n){let s=Math.min(6,Math.floor(i*7)),r=i*7-s,a=am[s],o=Math.min(7,s+r);kt(n,o),Os(t,n,a[2],r,{id:s*31,l:s===5?60:22,c:a[3],de:[[-10,-46],[-34,-46],[-26,-46],[6,-46],[18,-46],[-10,-46],[-30,-46]][s],vers:[[4,46],[-6,46],[-14,46],[22,46],[30,46],[10,46],[-8,46]][s]}),t.hud=Rt(a[1],[[(s===0?"plus de ":"")+a[2],s===2?"B-17 de l\u2019USAAF, en deux raids":s===6?"avions le 28 juillet 1944, l\u2019un des 69 raids":"avions de la RAF : un point\xA0=\xA0un\xA0avion",a[3]===Ti?"us":"uk"]]),t.bas=io(o),t.legende=rm}}]},T_={asa:[139.7967,35.7148],sumi:[139.8035,35.7015],fuka:[139.799,35.6755],joto:[139.829,35.685],koto:[139.8045,35.7125],gare:[139.7671,35.6812],pal:[139.7528,35.6852],ueno:[139.7735,35.7155],muko:[139.815,35.7245],baie:[139.822,35.655],fleuve:[139.7885,35.688]},Zt=(i,e,t,n,s={})=>i.dit("k"+t,...e.ll(...T_[t]),n,s.c||"",{h:s.h||1.4,gros:s.g?1:0}),Or=[["civil","Maisons, surtout en bois"],["endo","Gagn\xE9 par le feu"],["detr","Br\xFBl\xE9"]],A_=[["usa","B-29 de l\u2019US Army Air Forces (USAAF), am\xE9ricaine"],...Or],w_=[["Fukagawa",30065],["Honjo",25017],["J\u014Dt\u014D",13757],["Asakusa",9343],["Les 31 autres",13254]],om=()=>`<figure class="h-g h-m">${w_.map(([i,e])=>`<div class="h-b"><span>${i}</span><i><u class="detr" style="width:${e/30065*62}%"></u><b>${Br(e)}</b></i></div>`).join("")}<figcaption>Morts dus aux raids, par arrondissement. Relev\xE9 incomplet : 91\xA0436 au total</figcaption></figure>`,E_=(i,e,t)=>{let[n,s]=e.ll(139.8015,35.6965),r=21.4,a=28.5,o=[[n-r,s-a],[n+r,s-a],[n+r,s+a],[n-r,s+a],[n-r,s-a]];for(let l=0;l<4;l++){let c=it(t*4-l);c>0&&i.ruban("z"+l,[o[l],[(o[l][0]+o[l+1][0])/2,(o[l][1]+o[l+1][1])/2],o[l+1]],{c:"#45d0ff",l:.7,p:c,arc:0,haut:1.6,tete:0,file:0})}return[n,s,r,a]},R_={nom:"Tokyo, 10 mars 1945",alt:"Maquette anim\xE9e en relief de Tokyo : maisons intactes puis br\xFBl\xE9es pendant le raid du 10 mars 1945.",objets:"b17",id:"tokyo",frise:"Faire d\xE9filer le temps",cote:1,pas:[{m:"tokyo",d:22,date:()=>"Avant mars 1945",t:["La ville avant","Une capitale de maisons en bois, coup\xE9e de canaux.","\xC0 l\u2019est, entre les rivi\xE8res, vivent les ouvriers et les artisans. C\u2019est l\u2019un des endroits les plus peupl\xE9s du monde.","Environ 1,1 million d\u2019habitants vivent dans la zone qui sera vis\xE9e. Beaucoup de petits ateliers y travaillent pour les usines de guerre. 200 000 maisons ont \xE9t\xE9 d\xE9molies dans la ville pour cr\xE9er des coupe-feu.","Pourquoi cette ville peut-elle br\xFBler si vite ?"],cam:i=>[[0,...i.ll(139.8,35.692),88,-.4,.8],[.4,...i.ll(139.797,35.708),26,-.2,.45],[.72,...i.ll(139.808,35.683),24,.4,.48],[1,...i.ll(139.8,35.693),90,0,.95]],n(i,e,t,n){kt(n,0),Zt(t,n,"fleuve","Fleuve Sumida",{g:1}),(i<.2||i>.78)&&(Zt(t,n,"pal","Palais imp\xE9rial"),Zt(t,n,"baie","Baie de Tokyo")),i>.2&&Zt(t,n,"asa","Asakusa",{g:1}),i>.45&&(Zt(t,n,"sumi","Honjo"),Zt(t,n,"fuka","Fukagawa"),Zt(t,n,"joto","J\u014Dt\u014D")),t.legende=Or.slice(0,1)}},{m:"tokyo",d:30,date:i=>i<.72?"Nuit du 9 au 10 mars 1945":"10 mars 1945, au matin",t:["Le raid","279 bombardiers, une seule nuit.","Le raid commence \xE0 0 h 08. Les B-29 volent bas et larguent des bombes incendiaires. En 30 minutes, les pompiers sont d\xE9pass\xE9s.","325 B-29 sont partis des \xEEles Mariannes, \xE0 une altitude d\u2019attaque de 1 500 \xE0 2 100 m\xE8tres. Un vent violent, avec des rafales de 72 \xE0 108 km/h, r\xE9unit les incendies.","Pourquoi utiliser des bombes incendiaires ?"],cam:i=>[[0,...i.ll(139.8,35.692),90,0,.95],[.35,...i.ll(139.803,35.692),82,.1,.85],[.6,...i.ll(139.803,35.7),40,.45,.6],[.8,...i.ll(139.808,35.69),30,.75,.5],[1,...i.ll(139.803,35.692),80,.15,.95]],n(i,e,t,n){let s=tn(i,0,.72),r=tn(i,.1,.66);kt(n,r),Os(t,n,279,s,{de:[30,46],vers:[-6,-46],l:24,c:Ti,id:80,long:1.1}),t.hud=Rt(i<.72?"Nuit du 9 au 10 mars 1945":"10 mars 1945, au matin",[["279","B-29 au-dessus de la ville : un losange\xA0=\xA0un\xA0avion","us"],...i>.72?[["41 km\xB2","br\xFBl\xE9s en une nuit"]]:[["1 510","tonnes de bombes"]]]),Zt(t,n,"asa","Asakusa",{g:1}),Zt(t,n,"sumi","Honjo"),Zt(t,n,"fuka","Fukagawa"),Zt(t,n,"joto","J\u014Dt\u014D"),r>.6&&kc(t,n,[[139.8,35.705],[139.815,35.69],[139.797,35.68],[139.826,35.7]],.26),t.legende=A_}},{m:"tokyo",d:24,date:()=>"Nuit du 9 au 10 mars 1945",t:["Fuir","Les refuges deviennent des pi\xE8ges.","Les habitants courent vers les ponts, les canaux, les parcs, les temples et les \xE9coles. Le feu les rattrape.","La plupart des victimes meurent en essayant de fuir. Ce sont surtout des femmes, des enfants et des personnes \xE2g\xE9es. Des milliers d\u2019autres sont pourtant sauv\xE9es par l\u2019eau des canaux.","O\xF9 pouvait-on se mettre \xE0 l\u2019abri ?"],cam:i=>[[0,...i.ll(139.8,35.705),44,.1,.7],[.35,...i.ll(139.8,35.7135),17,-.3,.5],[.7,...i.ll(139.803,35.682),24,.4,.55],[1,...i.ll(139.803,35.695),62,.1,.85]],n(i,e,t,n){kt(n,1),Zt(t,n,"koto","Pont Kototoi",{g:1}),Zt(t,n,"asa","Temple Sens\u014D-ji",{g:1}),i>.35&&t.dit("can",...n.ll(139.806,35.6815),"Canaux de Fukagawa","",{h:1.4,gros:1}),t.hud=Rt("Le bilan de la nuit",[["90 000 \xE0 100 000","morts : estimation la plus courante"],["1 million","de personnes sans abri"]]),t.legende=Or}},{m:"tokyo",d:22,date:()=>"10 mars 1945",t:["Vis\xE9 / touch\xE9","La zone vis\xE9e est une zone d\u2019habitation.","Le rectangle mesure environ 6,4 km sur 4,8 km. Il contient peu de grandes usines, mais beaucoup de logements et de petits ateliers.","L\u2019arm\xE9e am\xE9ricaine veut arr\xEAter les ateliers, priver les usines d\u2019ouvriers et pousser le Japon \xE0 se rendre. Jusque-l\xE0, elle visait surtout des usines, de jour et de tr\xE8s haut, avec peu de r\xE9sultats.","Les habitants sont-ils touch\xE9s par erreur ?"],cam:i=>[[0,...i.ll(139.803,35.692),88,0,1.2],[1,...i.ll(139.803,35.692),86,0,1.28]],n(i,e,t,n){kt(n,tn(i,.5,.35));let[s,r,a,o]=E_(t,n,tn(i,.06,.3));i>.1&&t.dit("zv",s,r-o,"Zone vis\xE9e (position approch\xE9e)","all",{y:2,h:1,gros:1}),t.hud=Rt("Zone vis\xE9e",[["1,1 million","d\u2019habitants"]]),i>.55&&(t.bas=om()),t.legende=[["zone","Zone vis\xE9e"],...Or]}},{m:"tokyo",d:22,date:()=>"Apr\xE8s | Avant",t:["Avant / apr\xE8s","La m\xEAme ville, avant et apr\xE8s une seule nuit.","Glisse le curseur pour d\xE9placer la limite.","267 171 b\xE2timents sont d\xE9truits cette nuit-l\xE0, un quart de tous ceux de Tokyo.","Que reste-t-il des quartiers de l\u2019est ?"],cam:i=>[[0,...i.ll(139.805,35.694),52,0,.75],[1,...i.ll(139.805,35.694),52,0,.75]],n(i,e,t,n){let[s,r]=n.ll(139.805,35.694),a=s+xt(-32,32,vn(i));kt(n,0,1,a),t.ruban("vol",[[a,-n.D/2+2],[a+.01,0],[a,n.D/2-2]],{c:"#ffffff",l:.45,tete:0,haut:1.4,file:0}),t.dit("ap",a-7,r+8,"Apr\xE8s","vise",{y:2,gros:1}),t.dit("av",a+7,r+8,"Avant","all",{y:2,gros:1}),Zt(t,n,"asa","Asakusa"),Zt(t,n,"joto","J\u014Dt\u014D"),t.legende=Or}},{m:"tokyo",d:24,date:i=>i<.4?"10 mars 1945":i<.9?"Avril et mai 1945":"Fin mai 1945",t:["Fin mai 1945","D\u2019autres raids br\xFBlent une grande partie de l\u2019ouest.","\xC0 la fin de mai, la moiti\xE9 de Tokyo est d\xE9truite. L\u2019arm\xE9e am\xE9ricaine ne juge plus utile de la bombarder.","Plus de 4 millions de personnes ont perdu leur logement. \xC0 Hambourg, la nuit la plus meurtri\xE8re mobilise 787 avions ; \xE0 Tokyo, 279 avions font bien plus de victimes.","Pourquoi Tokyo n\u2019est-elle plus une cible ?"],cam:i=>[[0,...i.ll(139.8,35.693),80,.1,.85],[.5,...i.ll(139.79,35.694),78,-.15,.85],[1,...i.ll(139.8,35.692),90,0,1]],n(i,e,t,n){kt(n,1+tn(i,.35,.55)),t.hud=Rt(i<.4?"Apr\xE8s le 10 mars 1945":"Fin mai 1945",i<.4?[["41 km\xB2","br\xFBl\xE9s en une nuit"]]:[["50,8 %","de la ville d\xE9truits"]]),t.bas=om(),Zt(t,n,"pal","Palais imp\xE9rial"),Zt(t,n,"gare","Gare de Tokyo"),Zt(t,n,"ueno","Ueno"),Zt(t,n,"sumi","Honjo"),t.legende=Or}}]},Wi={zero:[132.45462,34.39468],dome:[132.45362,34.39548],pont:[132.4524,34.3966],chat:[132.4596,34.4017],port:[132.468,34.361],gare:[132.4755,34.3975],cons:[132.4335,34.3585],hiji:[132.4735,34.3835],ota:[132.4635,34.4175],ujina:[132.4665,34.369],nakaj:[132.4522,34.3925]},An=(i,e,t,n,s={})=>i.dit("k"+t,...e.ll(...Wi[t]),n,s.c||"",{h:s.h||1.4,gros:s.g?1:0}),Bs=[["civil","Maisons, surtout en bois"],["indus","Grands b\xE2timents : usines, \xE9coles, d\xE9p\xF4ts"],["milit","Casernes et \xE9tat-major"]],Uc=[...Bs,["endo","Touch\xE9, d\xE9truit en partie"],["detr","Totalement d\xE9truit"]],lm=(i,e,t,n=.001,s="#ffffff",r="",a="")=>{let[o,l]=e.ll(...Wi.zero),c=t/e.o.l*100;i.disques.met(o,e.alt(o,l)+.25,l,c,c,s,null,{a:n}),a&&i.dit("an"+r,o-c*.2,l+c*.98,a,"all",{y:.6,h:.8,gros:1})},ao=(()=>{let i=Math.cbrt(75e5),e=[[0,0]],t=s=>808*(1+(s/4.5)**2)/Math.sqrt((1+(s/.048)**2)*(1+(s/.32)**2)*(1+(s/1.35)**2)),n=0;for(let s=5;s<9e3;s+=5){let r=346*Math.sqrt(1+.8571428571428571*t(s/i));n+=5/r,e.push([n,s+5,r])}return e})(),cm=i=>{if(i<=0)return[0,0,0];let e=0,t=ao.length-1;for(;t-e>1;){let a=e+t>>1;ao[a][0]<=i?e=a:t=a}let n=ao[e],s=ao[t],r=xt(n[1],s[1],it((i-n[0])/(s[0]-n[0])));return[r/1e3,r>580?Math.sqrt(r*r-580*580)/1e3:0,s[2]]},um=i=>{let e=Math.hypot(i*1e3,580);return ao.find(t=>t[1]>=e)[0]},Oc=(i,e=1)=>i.toLocaleString("fr-FR",{minimumFractionDigits:e,maximumFractionDigits:e}),C_=[["Hambourg","27-28 juillet 1943",787,"uk"],["Tokyo","9-10 mars 1945",279,"us"],["Hiroshima","6 ao\xFBt 1945",1,"us"]],I_=()=>`<figure class="h-g h-m">${C_.map(([i,e,t,n])=>`<div class="h-b"><span>${i}</span><i><u style="background:${n==="uk"?"#4f74e8":Ti};width:${Math.max(.6,t/787*58)}%"></u><b>${t}</b></i></div>`).join("")}<figcaption>Avions qui bombardent, en une attaque. Bleu fonc\xE9 : RAF. Bleu clair : USAAF</figcaption></figure>`,P_={nom:"Hiroshima, 6 ao\xFBt 1945",alt:"Maquette anim\xE9e en relief de Hiroshima : la ville intacte, puis d\xE9truite par une seule bombe atomique le 6 ao\xFBt 1945.",objets:"b17",id:"hiroshima",frise:"Faire d\xE9filer le temps",cote:1,pas:[{m:"hiroshima",d:22,date:()=>"Avant le 6 ao\xFBt 1945",t:["La ville avant","Une ville de rivi\xE8res, de maisons en bois et de casernes.","Environ 350\xA0000 personnes s\u2019y trouvent le matin du 6 ao\xFBt : habitants, soldats, travailleurs venus des environs.","L\u2019\xE9tat-major qui commande la d\xE9fense du sud du Japon est install\xE9 au ch\xE2teau. La ville n\u2019a presque pas \xE9t\xE9 bombard\xE9e jusque-l\xE0 : les habitants s\u2019en \xE9tonnent.","Hiroshima est-elle une ville civile ou une ville militaire ?"],cam:i=>[[0,...i.ll(132.455,34.387),84,-.3,.85],[.4,...i.ll(132.457,34.399),28,-.2,.5],[.7,...i.ll(132.455,34.385),40,.35,.55],[1,...i.ll(132.455,34.389),80,0,.95]],n(i,e,t,n){kt(n,0),(i<.2||i>.6)&&(An(t,n,"port","Port d\u2019Ujina"),An(t,n,"cons","Chantier naval"),An(t,n,"gare","Gare")),An(t,n,"chat","Ch\xE2teau : \xE9tat-major",{g:1,c:"all"}),i>.2&&An(t,n,"nakaj","Quartier de Nakajima",{g:1}),t.legende=Bs}},{m:"hiroshima",d:18,date:()=>"6 ao\xFBt 1945, 8\xA0h\xA015",t:["8\xA0h\xA015","Trois avions. Une seule bombe.","L\u2019alerte est lev\xE9e depuis 7\xA0h\xA031. Beaucoup d\u2019habitants sont dehors.","Un B-29 porte la bombe. Les deux autres mesurent et photographient. L\u2019\xE9quipage vise le pont Aioi, en forme de T. La bombe explose \xE0 environ 580 m\xE8tres au-dessus du sol.","Pourquoi les habitants ne se m\xE9fient-ils pas de trois avions ?"],cam:i=>[[0,...i.ll(132.475,34.393),66,.1,.8],[1,...i.ll(132.459,34.391),40,0,.75]],n(i,e,t,n){kt(n,0);let[s,r]=n.ll(...Wi.zero);[[0,0],[5,-5],[7,5]].forEach(([a,o])=>{let l=s+xt(42,0,it(i*1.1))+a,c=r+o-xt(4,0,it(i*1.15));t.nuee.met(l,3.2,c,Ti,1,-1,0,.08),a||t.dit("eg",l,c,"L\u2019avion qui porte la bombe","all",{y:3.4,h:3,gros:1})}),An(t,n,"pont","Pont Aioi : point vis\xE9",{g:1,c:"all"}),i>.5&&An(t,n,"chat","Ch\xE2teau"),t.hud=Rt("6 ao\xFBt 1945, 8\xA0h\xA015",[["3","B-29 : un losange = un avion","us"],["1","seule bombe"]]),t.legende=[["usa","B-29 de l\u2019US Army Air Forces (USAAF), am\xE9ricaine"],...Bs]}},{m:"hiroshima",d:20,reel:1,date:i=>i*20<3?"Avant l\u2019explosion":`${Oc(Math.min(17,i*20-3))} s apr\xE8s l\u2019explosion`,t:["L\u2019onde de choc","En temps r\xE9el : une seconde du film dure une seconde.","L\u2019explosion comprime l\u2019air. Ce front d\u2019air renverse les maisons. Il atteint 2\xA0kilom\xE8tres en moins de 5\xA0secondes.","La chaleur arrive avant, \xE0 la vitesse de la lumi\xE8re. \xC0 500 m\xE8tres, la pression atteint 11 tonnes par m\xE8tre carr\xE9. Apr\xE8s le souffle, un vent violent repart vers le centre.","\xC0 2 kilom\xE8tres, combien de temps a-t-on pour se mettre \xE0 l\u2019abri ?"],cam:i=>[[0,...i.ll(132.4565,34.3815),94,-.2,.78],[1,...i.ll(132.4565,34.3815),96,.2,.78]],n(i,e,t,n){let s=i*20-3,[r,a,o]=cm(s),[l,c]=n.ll(...Wi.zero),u=n.alt(l,c),h=100/n.o.l;kt(n,0),n.villeU&&n.villeU.vCQ.value.set(l,c,a*h,1);for(let d=1;d<=4;d++)t.disques.met(l,u+.15,c,d*h,d*h,"#ffffff",null,{a:.001}),t.dit("km"+d,l-d*h*.5,c+d*h*.866,d+" km","",{y:.5,h:.5});s>0&&t.onde.met(l,u,c,.58*h,r*h,a*h,it((9-s)/3)),t.dit("zero",l,c,s<0?"L\u2019explosion aura lieu ici, \xE0 580 m de haut":"Sous l\u2019explosion","all",{h:1.6,gros:1}),[["chat","Ch\xE2teau"],["gare","Gare"],["ujina","Port d\u2019Ujina"]].forEach(([d,f])=>{let[p,b]=n.ll(...Wi[d]),g=um(Math.hypot(p-l,b-c)/h);An(t,n,d,s>=g?`${f} : ${Oc(g)} s`:f,{c:s>=g?"vise":"",g:s>=g})}),t.hud=s<0?Rt("6 ao\xFBt 1945, 8\xA0h\xA015",[[Math.ceil(-s),"s avant l\u2019explosion"]]):a<5?Rt("Temps r\xE9el",[[Oc(s)+" s","apr\xE8s l\u2019explosion"],[Oc(a)+" km","parcourus au sol"],[Br(Math.round(o*3.6/50)*50)+" km/h","environ"]]):Rt("En 13 secondes",[["5 km","parcourus : toute la ville est touch\xE9e"]]),t.coupe=d=>Zp(d,s,cm,um,[["chat","Ch\xE2teau"],["gare","Gare"],["ujina","Port d\u2019Ujina"]].map(([f,p])=>{let[b,g]=n.ll(...Wi[f]);return[p,Math.hypot(b-l,g-c)/h]})),t.ruban("cp",[[l-4*h*.81,c-4*h*.58],[l,c+.01],[l+4*h*.81,c+4*h*.58]],{c:"#ffc247",l:.55,tete:0,haut:.5,file:0}),t.legende=[["coupe","Ligne de la coupe"],["souffle","Onde de choc"],["souf","B\xE2timent renvers\xE9"],["endo","B\xE2timent endommag\xE9"],Bs[0],Bs[1]]}},{m:"hiroshima",d:24,date:i=>i<.15?"6 ao\xFBt 1945, 8\xA0h\xA015":i<.85?"Dans la journ\xE9e du 6 ao\xFBt":"Le soir du 6 ao\xFBt",t:["Chaleur et incendies","Apr\xE8s le souffle, la ville br\xFBle toute la journ\xE9e.","La chaleur de la bombe a enflamm\xE9 les maisons et br\xFBl\xE9 la peau jusqu\u2019\xE0 3,5\xA0kilom\xE8tres. Les incendies se rejoignent.","Les maisons en bois sont d\xE9truites jusqu\u2019\xE0 2 kilom\xE8tres. Quelques b\xE2timents en b\xE9ton restent debout, vides et br\xFBl\xE9s : l\u2019un d\u2019eux est devenu le D\xF4me de Hiroshima.","Quels sont les trois effets imm\xE9diats de la bombe ?"],cam:i=>[[0,...i.ll(132.455,34.39),82,0,.98],[.5,...i.ll(132.455,34.394),26,.5,.5],[1,...i.ll(132.455,34.389),82,.1,.95]],n(i,e,t,n){kt(n,1+tn(i,.08,.72)),t.dit("zero",...n.ll(...Wi.zero),"Sous l\u2019explosion","all",{h:2,gros:1}),i>.28&&i<.8&&An(t,n,"dome","Le futur D\xF4me",{h:1}),t.hud=Rt("Les incendies",[["11 \xE0 12 km\xB2","de ville d\xE9truits"]]),t.legende=[["souf","Renvers\xE9 par le souffle"],["detr","Br\xFBl\xE9, totalement d\xE9truit"],["endo","Touch\xE9, d\xE9truit en partie"],Bs[0],Bs[1]]}},{m:"hiroshima",d:24,date:()=>"6 ao\xFBt 1945",t:["Selon la distance","Plus on est pr\xE8s, moins on a de chances de survivre.","\xC0 1,2 kilom\xE8tre, environ la moiti\xE9 des personnes meurent le jour m\xEAme. Plus pr\xE8s, 80 \xE0 100 %.","51\xA0787 b\xE2timents sur 76\xA0327 sont totalement d\xE9truits ou br\xFBl\xE9s. Neuf b\xE2timents sur dix subissent des d\xE9g\xE2ts tr\xE8s graves.","Que se passe-t-il \xE0 2 kilom\xE8tres du centre ?"],cam:i=>[[0,...i.ll(132.455,34.393),46,0,1.1],[1,...i.ll(132.455,34.392),56,0,1.15]],n(i,e,t,n){kt(n,2),i>.55&&lm(t,n,2,.001,"#ffffff","2","2 km : presque tout est d\xE9truit"),i>.12&&lm(t,n,1.2,.12,"#ffffff","1","1,2 km : 1 personne sur 2 meurt le jour m\xEAme"),t.dit("zero",...n.ll(...Wi.zero),"Sous l\u2019explosion","all",{h:1.2,gros:1}),t.legende=Uc}},{m:"hiroshima",d:22,date:()=>"Apr\xE8s | Avant",t:["Avant / apr\xE8s","La m\xEAme ville, avant et apr\xE8s une seule bombe.","Glisse le curseur pour d\xE9placer la limite.","Le quartier de Nakajima, tr\xE8s habit\xE9, a disparu. Le parc de la Paix occupe aujourd\u2019hui sa place.","Que reste-t-il au centre de la ville ?"],cam:i=>[[0,...i.ll(132.456,34.392),56,0,.8],[1,...i.ll(132.456,34.392),56,0,.8]],n(i,e,t,n){let[s,r]=n.ll(132.456,34.392),a=s+xt(-36,36,vn(i));kt(n,0,2,a),t.ruban("vol",[[a,-n.D/2+2],[a+.01,0],[a,n.D/2-2]],{c:"#ffffff",l:.45,tete:0,haut:1.4,file:0}),t.dit("ap",a-7,r+8,"Apr\xE8s","vise",{y:2,gros:1}),t.dit("av",a+7,r+8,"Avant","all",{y:2,gros:1}),An(t,n,"chat","Ch\xE2teau"),An(t,n,"dome","Le futur D\xF4me",{h:1}),t.legende=Uc}},{m:"hiroshima",d:24,date:i=>i<.45?"6 ao\xFBt 1945":"Fin d\xE9cembre 1945",t:["Les victimes","La bombe continue de tuer apr\xE8s l\u2019explosion.","Les radiations rendent malades des personnes qui semblaient indemnes. Beaucoup meurent dans les semaines suivantes.","Environ 9 morts sur 10 sont des civils. Parmi les victimes, il y a aussi des Cor\xE9ens, alors colonis\xE9s par le Japon, des Ta\xEFwanais, des Chinois et des prisonniers am\xE9ricains. Le nombre exact de morts reste inconnu.","Pourquoi le nombre exact de morts est-il inconnu ?"],cam:i=>[[0,...i.ll(132.455,34.393),30,.3,.6],[1,...i.ll(132.455,34.39),76,.1,.95]],n(i,e,t,n){kt(n,2),An(t,n,"nakaj","Quartier de Nakajima",{g:1}),An(t,n,"chat","Ch\xE2teau"),i>.5&&An(t,n,"hiji","Colline Hijiyama"),t.hud=Rt(i<.45?"Ce matin-l\xE0":"Fin d\xE9cembre 1945",i<.45?[["350\xA0000","personnes environ dans la ville"]]:[["140\xA0000","morts environ, selon la ville de Hiroshima"],["90\xA0000 \xE0 166\xA0000","selon les estimations"]]),t.legende=Uc}},{m:"hiroshima",d:22,date:i=>i<.4?"6 ao\xFBt 1945":i<.7?"9 ao\xFBt 1945":"15 ao\xFBt 1945",t:["Une arme nouvelle","Un seul avion suffit d\xE9sormais \xE0 d\xE9truire une ville.","Le 9 ao\xFBt, une deuxi\xE8me bombe atomique d\xE9truit Nagasaki. Le 15 ao\xFBt, le Japon annonce sa capitulation.","Les \xC9tats-Unis veulent obtenir une capitulation rapide. L\u2019URSS entre aussi en guerre contre le Japon le 8 ao\xFBt. Le r\xF4le exact de la bombe et sa n\xE9cessit\xE9 font encore d\xE9bat entre historiens.","Qu\u2019est-ce qui change avec la bombe atomique ?"],cam:i=>[[0,...i.ll(132.455,34.39),78,-.1,.9],[1,...i.ll(132.455,34.388),88,.1,1]],n(i,e,t,n){kt(n,2),t.hud=i<.4?Rt("6 ao\xFBt 1945 : Hiroshima",[["1","bombe atomique"]]):i<.7?Rt("9 ao\xFBt 1945 : Nagasaki",[["60\xA0000 \xE0 80\xA0000","morts, selon les estimations"]]):Rt("15 ao\xFBt 1945",[["","le Japon annonce sa capitulation"]]),t.dit("zero",...n.ll(...Wi.zero),"Hiroshima","all",{h:2,gros:1}),t.bas=I_(),t.legende=Uc.slice(3)}}]},ad={bombes:S_,hambourg:M_,tokyo:R_,hiroshima:P_};var ks=(i,e)=>`<li><i style="background:${i}"></i>${e}</li>`,fm={hambourg:{m:"hambourg",R:7,an:"1944",titre:"D\xE9g\xE2ts des bombes \xE0 Hambourg",orig:"\xAB Bomb Damage Hamburg \xBB, feuille 2",alt:"Plan de Hambourg de 1944 : les b\xE2timents touch\xE9s sont colori\xE9s en rouge et en bleu.",id:[["Auteur","Minist\xE8re de la Guerre britannique"],["Date","1944, deuxi\xE8me \xE9dition"],["Nature","Plan de ville imprim\xE9, avec les d\xE9g\xE2ts ajout\xE9s en couleur"]],leg:ks("#a8323a","Rouge : murs encore debout")+ks("#3a4aa8","Bleu : b\xE2timent d\xE9moli"),sur:"Les b\xE2timents d\xE9truits au centre et \xE0 l\u2019est.",rec:"L\u2019ouest de la ville, que cette feuille ne montre pas, les b\xE2timents endommag\xE9s et la date de chaque destruction.",q:"Pourquoi les Britanniques dressent-ils la carte d\u2019une ville qu\u2019ils ont eux-m\xEAmes bombard\xE9e ?",r:"Cette carte leur montre l\u2019\xE9tendue des destructions. Elle compte les b\xE2timents, pas les habitants : il faut d\u2019autres documents pour conna\xEEtre le sort des civils.",url:"https://ibccdigitalarchive.lincoln.ac.uk/omeka/collections/document/18200",cred:"War Office, IBCC Digital Archive, CC BY-NC 4.0. Image recadr\xE9e et cal\xE9e sur le relief."},tokyo:{m:"tokyo",R:2,an:"1946",titre:"Les zones br\xFBl\xE9es de Tokyo",orig:"\xAB Tokyo and Vicinity \xBB",alt:"Carte de Tokyo de f\xE9vrier 1946 : les zones br\xFBl\xE9es sont en orange.",id:[["Auteur","Nippon Map Co., entreprise japonaise, pour l\u2019arm\xE9e am\xE9ricaine"],["Date","F\xE9vrier 1946, Japon occup\xE9"],["Nature","Plan de ville japonais, avec des noms ajout\xE9s en anglais"],["Pour qui ?","Les militaires alli\xE9s seulement : c\u2019est \xE9crit sur la carte"]],leg:ks("#eba63c","Orange : zone br\xFBl\xE9e")+ks("#7d8a4a","Vert : ras\xE9 pour arr\xEAter le feu"),sur:"Les zones br\xFBl\xE9es, les canaux et le rivage.",rec:"Chaque maison, les trajets des avions et l\u2019avanc\xE9e du feu.",q:"Cette carte montre-t-elle seulement le raid du 10 mars 1945 ?",r:"Non. Elle date de 1946 et montre les zones br\xFBl\xE9es pendant toute la guerre. Il faut la croiser avec d\u2019autres sources pour isoler le 10 mars.",url:"https://purl.stanford.edu/jx217xm7539",cred:"Stanford University Libraries, domaine public."},hiroshima:{m:"hiroshima",R:2,an:"1946",titre:"Plan de Hiroshima",orig:"\xAB Hiroshima \xBB, plans de villes du Japon",alt:"Carte de Hiroshima de 1946 : les zones d\xE9truites sont couvertes de hachures rouges.",id:[["Auteur","Service des cartes de l\u2019arm\xE9e am\xE9ricaine"],["Date","1946, premi\xE8re \xE9dition"],["Nature","Carte tir\xE9e de cartes japonaises et de photographies a\xE9riennes am\xE9ricaines"]],leg:ks("repeating-linear-gradient(45deg,#d0455a 0 2px,#fff 2px 5px)","Hachures rouges : zone totalement d\xE9truite")+ks("radial-gradient(#d0455a 1.2px,#fff 1.5px) 0 0/5px 5px","Points rouges : zone d\xE9truite en partie")+ks("#222","Noir : grands b\xE2timents"),sur:"Les zones d\xE9truites, les rivi\xE8res, le rivage et les grands b\xE2timents.",rec:"Chaque maison, l\u2019onde de choc (calcul\xE9e) et l\u2019avanc\xE9e du feu.",q:"Que ne dit pas la l\xE9gende de cette carte ?",r:"Elle parle de \xAB zone bombard\xE9e \xBB, sans nommer la bombe atomique ni les victimes. C\u2019est une carte militaire : elle d\xE9crit un terrain.",url:"https://purl.stanford.edu/tg289tg2255",cred:"Army Map Service, Stanford University Libraries, domaine public."}},pm=i=>`<span class="film-t">Document d\u2019\xE9poque, ${i.an}</span><h5 tabindex="-1">${i.titre}</h5><p class="o">${i.orig}</p><dl>${i.id.map(([e,t])=>`<div><dt>${e}</dt><dd>${t}</dd></div>`).join("")}</dl><p class="lt">L\xE9gende traduite</p><ul class="lg">${i.leg}</ul><div class="vr"><p><b>Vient du document</b>${i.sur}</p><p><b>Reconstitu\xE9</b>${i.rec}</p></div><p class="qn">${i.q}</p><button class="rvoir rs" aria-expanded="false">Voir une r\xE9ponse</button><p class="re" hidden>${i.r}</p><p class="cr">${i.cred} <a href="${i.url}" target="_blank" rel="noopener">Voir l\u2019original</a></p>`.replace(/« /g,"\xAB\xA0").replace(/ ([»?:])/g,"\xA0$1");var mm=matchMedia("(prefers-reduced-motion:reduce)").matches,gm,bm,yn=null,Ct,_n,Dn,co,zs=null,zc=null,lo={},YS=34*Se/180;function L_(){if(yn)return!0;try{let i=document.createElement("canvas"),e=i.getContext("webgl2",{antialias:!0,powerPreference:"high-performance",alpha:!1,failIfMajorPerformanceCaveat:!1});if(!e)return!1;let t=e.getExtension("WEBGL_debug_renderer_info");if(!/[?&]3d/.test(location.search)&&!window.T3D_FICHIERS&&t&&/swiftshader|llvmpipe|basic render|softpipe/i.test(e.getParameter(t.UNMASKED_RENDERER_WEBGL)))return!1;yn=new hc({canvas:i,context:e,antialias:!0})}catch{return!1}return yn.shadowMap.enabled=!0,yn.shadowMap.type=ws,yn.toneMapping=Oa,Ct=new Lc,_n=new jt(34,1,.1,900),Dn=new Ts("#fff2dc",3.1),Dn.castShadow=!0,Dn.shadow.radius=3,Dn.shadow.mapSize.set(2048,2048),co=new Pa("#dcebff","#97886a",1.75),Ct.g.add(Dn,Dn.target,co),!0}var Gc=i=>lo[i]||=bm[i](),D_={jour:["#fff2dc",3.1,"#dcebff","#97886a",1.75,1],aube:["#ffd2a0",2.7,"#cfdcf5","#8d8272",1.55,1],nuit:["#b4ccff",1.6,"#8ea6de","#525c7c",1.35,.5]},F_=i=>{let e=new Set(i.pas.flatMap(t=>[t.m,...(t.ech||[]).map(n=>n[0])]));for(let t in lo)!e.has(t)&&lo[t].H&&(lo[t].scene.remove(Ct.g),lo[t].jette())};function xm(i,e){return gm=i,bm=e,location.protocol==="file:"&&!window.T3D_FICHIERS||!L_()?!1:(document.querySelectorAll("[data-tac]").forEach(t=>{let n=gm[t.dataset.tac],s=n.pas.length,r="",a=0,o=0,l=!1,c=!1,u=!1,h=0,d=0,f=null,p=null,b=!1,g=1,m=[],v=0,S=!1,_=new Map,T={x:0,z:0,d:60,a:0,i:1},w=fm[t.dataset.tac],x=!1,M=1;if(t.className="film tac tac3",t.setAttribute("role","group"),t.setAttribute("aria-label",n.nom),t.innerHTML=`<div class="scene"><div class="ecran" tabindex="0" role="application" aria-label="${n.alt} Fl\xE8ches du clavier pour tourner, plus et moins pour approcher."><canvas></canvas><div class="etqs"></div><div class="hud3" hidden></div><div class="leg3" hidden></div><div class="ech3" hidden><b></b><i></i><span></span></div><p class="charge" role="status">Chargement de la carte en relief\u2026</p><div class="vues" role="group" aria-label="Point de vue"><button data-v="ciel">Vue du ciel</button><button data-v="oblique">Vue oblique</button><button data-v="sol">Au ras du sol</button></div><div class="coupe3" hidden></div><div class="zooms"><button data-z="+" aria-label="Approcher">+</button><button data-z="-" aria-label="\xC9loigner">\u2212</button></div>${n.filtre?'<div class="filtre3" role="group" aria-label="Aviations affich\xE9es"><button data-f="" aria-pressed="true">Les deux</button><button data-f="uk" aria-pressed="false">RAF</button><button data-f="us" aria-pressed="false">USAAF</button></div>':""}<button class="recentre" hidden>Recentrer</button><span class="aide">Glisser pour tourner la carte</span></div><div class="cote"><span class="film-t">${n.nom}</span><div class="texte" aria-live="polite"></div></div></div><div class="regie"><button class="lire" aria-label="Lire l'animation"><i></i></button><div class="etapes">${n.pas.map(B=>`<button><i></i><span>${B.t[0]}</span></button>`).join("")}</div><button class="outil revoir">Revoir l'\xE9tape</button>${w?'<button class="outil vsrc" aria-expanded="false">Voir la source</button>':""}</div>${n.frise?`<label class="frise3"><span>${n.frise}</span><input type="range" min="0" max="1000" value="0" step="1"><output></output></label>`:""}`,n.cote){let B=t.querySelector(".cote"),U=document.createElement("div");U.className="bas3",B.append(t.querySelector(".leg3"),U),B.classList.add("plein")}let C=B=>t.querySelector(B),R=C(".ecran"),P=C("canvas"),z=P.getContext("2d"),$=C(".etqs"),D=[...t.querySelectorAll(".etapes button")],G=new Map,H=()=>{if(n.pas[a].ech){let[E,y,F,ie,Q]=n.pas[a].fin(f);return{x:E,z:y,d:F,a:ie,i:Q}}let B=n.pas[a].cam(f),U=0;for(;U<B.length-2&&o>B[U+1][0];)U++;let oe=B[U],ue=B[U+1],_e=vn((o-oe[0])/(ue[0]-oe[0]));return{x:xt(oe[1],ue[1],_e),z:xt(oe[2],ue[2],_e),d:xt(oe[3],ue[3],_e),a:xt(oe[4],ue[4],_e),i:xt(oe[5],ue[5],_e)}},V=()=>{let B=f.D/2-2;T.x=it(T.x,-48,48),T.z=it(T.z,-B,B),T.d=it(T.d,f.o.fondu?5:12,f.o.b&&f.D>80?190:120),T.i=it(T.i,.1,1.5)},ne=()=>{p=null;let B=n.pas[a];B.ech&&!b&&(o=Math.max(o,B.arrive+.3),Object.assign(T,H())),b||(b=!0,C(".recentre").hidden=!1),C(".aide").hidden=!0},X=(B,U=900)=>{if(mm)return Object.assign(T,B),K();p={o:{...T},b:B,t:performance.now(),dur:U},ge()},te=(B,U)=>{let oe=Ct.etq,ue=[],_e=new L,E=new Set;oe.sort((y,F)=>F.gros-y.gros);for(let y of[C(".hud3"),C(".vues"),C(".zooms"),C(".filtre3"),C(".recentre"),C(".aide"),C(".leg3"),C(".ech3"),C(".coupe3")])if(y&&y.offsetWidth&&!C(".cote").contains(y)){let F=y.classList.contains("zooms")?B-14-y.offsetWidth/2:y.offsetLeft+y.offsetWidth/2,ie=y.classList.contains("zooms")?U/2+y.offsetHeight/2:y.offsetTop+y.offsetHeight;ue.push([F,ie+10,y.offsetWidth/2,y.offsetHeight+12])}for(let y of oe){let F=G.get(y.id);F||(F=document.createElement("span"),$.append(F),G.set(y.id,F),F.tx=""),F.tx!==y.txt+y.camp+y.gros&&(F.textContent=y.txt,F.className="etq "+y.camp+(y.gros?" gd":""),F.tx=y.txt+y.camp+y.gros,F.l=F.offsetWidth,F.h=F.offsetHeight),E.add(y.id),_e.set(y.x,y.y,y.z).project(_n);let ie=(_e.x+1)*B/2,Q=(1-_e.y)*U/2,ae=(F.l||(F.l=F.offsetWidth))/2+5,ce=(F.h||(F.h=F.offsetHeight))+14,q=_e.z<1&&_e.z>-1&&ie>-ae*.5&&ie<B+ae*.5&&Q>0&&Q<U+10;ie=it(ie,ae,B-ae),Q-ce<4&&(Q=ce+4);let Y=(se,I)=>ue.some(Z=>Math.abs(Z[0]-se)<Z[2]+ae&&I-ce<Z[1]&&I>Z[1]-Z[3]);if(q&&Y(ie,Q)){q=!1;for(let[se,I]of[[0,-ce],[0,ce],[-ae,0],[ae,0],[0,-2*ce],[0,2*ce],[-ae,-ce],[-1.6*ae,0]])if(Q+I-ce>4&&Q+I<U-8&&ie+se-ae>=0&&ie+se+ae<=B&&!Y(ie+se,Q+I)){ie+=se,Q+=I,q=!0;break}}F.style.visibility=q?"visible":"hidden",q&&(ue.push([ie,Q,ae,ce]),F.style.transform=`translate(-50%,-100%) translate(${ie.toFixed(1)}px,${(Q-9).toFixed(1)}px)`)}G.forEach((y,F)=>{E.has(F)||(y.style.visibility="hidden")})};function K(){let B=R.clientWidth,U=R.clientHeight,oe=n.pas[a];if(!B||!U||!f?.fait)return;let ue=Math.min(devicePixelRatio||1,2)*(l||p||_.size?g:1),_e=Math.round(B*ue),E=Math.round(U*ue);(P.width!==_e||P.height!==E)&&(P.width=_e,P.height=E);let y=yn.getSize(new de);(y.x!==_e||y.y!==E)&&yn.setSize(_e,E,!1);let F=o*oe.d,ie=B/U,Q=ie<1.35?1.35/ie:1;if(C(".ech3").hidden=!oe.ech||b,t.classList.toggle("monte",!!oe.ech&&!b),t.classList.toggle("lgd",!!oe.lgd),oe.ech&&!b)be(oe,F,ie,Q);else{if(!b&&!p&&Object.assign(T,H()),p){let he=vn((performance.now()-p.t)/p.dur);for(let Ee in p.b)T[Ee]=xt(p.o[Ee],p.b[Ee],he);he>=1&&(p=null)}V(),Me(f,T,T.d*Q,ie,F,oe,()=>{if(!x)return oe.n(o,F,Ct,f,it((o-(oe.arrive||0))/(1-(oe.arrive||0))));f.villeU.vRQ.value=w.R,f.unif.uO.value=f.unif.uS.value?M:0}),z.globalAlpha=1,z.drawImage(yn.domElement,0,0)}let ae=Ct.legende,ce=C(".leg3"),q=ae?ae.map(he=>he[0]+he[1]).join():"";ce.cl!==q&&(ce.cl=q,ce.hidden=!ae,ce.innerHTML=ae?ae.map(([he,Ee])=>`<span><i class="${he}"></i>${Ee}</span>`).join(""):"");let Y=C(".hud3"),se=Ct.hud||"";Y.tx!==se&&(Y.tx=se,Y.hidden=!se,Y.innerHTML=se);let I=C(".coupe3"),Z=Ct.coupe;I.hidden===!!Z&&(I.hidden=!Z,R.classList.toggle("a-coupe",!!Z)),Z&&Z(I);let k=C(".bas3"),le=Ct.bas||"";k&&k.tx!==le&&(k.tx=le,k.innerHTML=le);let fe=C(":scope>.frise3");if(fe){let he=fe.children[1];(document.activeElement!==he||l)&&(he.value=o*1e3);let Ee=oe.date?oe.date(o):oe.t[0];fe.tx!==Ee&&(fe.tx=Ee,fe.children[2].textContent=Ee,he.setAttribute("aria-valuetext",Ee)),he.style.setProperty("--p",o*100+"%")}te(B,U),D[a].firstChild.style.setProperty("--p",o),t.dataset.t=(a+o).toFixed(2)}function Me(B,U,oe,ue,_e,E,y){let F=D_[E.nuit?"nuit":E.aube?"aube":"jour"];Dn.color.set(F[0]),Dn.intensity=F[1],co.color.set(F[2]),co.groundColor.set(F[3]),co.intensity=F[4],Ct.bouf.material.uniforms.uJ.value=F[5];let ie=Math.max(B.alt(U.x,U.z),B.niveau||0),Q=U.x+Math.sin(U.a)*Math.cos(U.i)*oe,ae=U.z+Math.cos(U.a)*Math.cos(U.i)*oe;_n.aspect=ue,_n.near=oe*.03,_n.far=oe*5+160,_n.position.set(Q,Math.max(ie+Math.sin(U.i)*oe,Math.max(B.alt(Q,ae),B.niveau||0)+.35),ae),_n.lookAt(U.x,ie+oe*.012,U.z),_n.updateProjectionMatrix(),_n.updateMatrixWorld(),B.dome.position.copy(_n.position),Ct.g.parent!==B.scene&&B.scene.add(Ct.g),Ct.ppx=Math.min(devicePixelRatio||1,2)*(yn.domElement.height>900?1.15:1),Ct.debut(B,_e,_n),Ct.asp=_n.aspect,Ct.filtre=r,y(),B.unif.uT.value=_e+a*20;let ce=Ct.peint?.[0]||"";if(B.unif.uE.value=Ct.peint?.[2]||0,B.cle!==ce){B.cle=ce;let le=B.pinceau;le.clearRect(0,0,B.calque.width,B.calque.height),ce&&Ct.peint[1](le),B.ct.needsUpdate=!0}let q=Math.min(62,oe*(.62+.5*(1-Math.sin(U.i)))),Y=Dn.shadow,se=q*2/2048*8,I=Math.round(U.x/se)*se,Z=Math.round(U.z/se)*se;Dn.target.position.set(I,ie,Z),Dn.position.set(I-q*1.1,ie+q*(E.aube?.75:1.5),Z+q*.75);let k=Y.camera;k.left=k.bottom=-q,k.right=k.top=q,k.near=.1,k.far=q*5,k.updateProjectionMatrix(),Y.normalBias=q/2048*2.2,Y.bias=-4e-4,Ct.fin(_n),yn.render(B.scene,_n)}function be(B,U,oe,ue){let E=B.ech.map(([Ke,zt,ri,ai])=>({M:Gc(Ke),c:zt,nom:ri,n:ai})),y=E.length-1,F=E[y],[ie,Q,ae,ce,q]=B.fin(F.M),Y=.6115*ae*F.M.o.l/100,se=it((o-B.arrive)/(1-B.arrive)),I=it(o/B.arrive),Z=Ke=>.6115*Ke.M.o.l/100/ue,k=Ke=>Math.min(100/(.6115*oe),Ke.M.D/.6115)*(Ke.M.o.fondu?.72:.92),le=Ke=>{for(let zt=1;zt<=y;zt++)if(E[zt].M.o.l/E[zt-1].M.o.l>8&&Ke>Math.log(k(E[zt-1])*.8*Z(E[zt-1]))&&Ke<Math.log(5*Z(E[zt])))return .28;return 1},fe=Math.log(B.km),he=Math.log(Y),Ee=200,je=0;for(let Ke=0;Ke<Ee;Ke++)je+=le(xt(fe,he,(Ke+.5)/Ee));let me=(I*I*(3-2*I)*.5+I*.5)*je,Fe=0;for(;Fe<Ee;){let Ke=le(xt(fe,he,(Fe+.5)/Ee));if(me<Ke){Fe+=me/Ke;break}me-=Ke,Fe++}let et=Math.exp(xt(fe,he,it(Fe/Ee))),ve=0,at=0,Dt=Ke=>et/.6115*100/Ke.M.o.l*ue,si=Ke=>{let zt=Dt(Ke),[ri,ai]=Ke.c(Ke.M),Xn={x:ri,z:ai,a:0,i:xt(B.i0,1.52,vn(I/.22))};if(Ke===F){let po=it(zt/(ae*ue));Xn.x=xt(ri,ie,po),Xn.z=xt(ai,Q,po),Xn.i=xt(1.52,q,vn(se/.6)),Xn.a=ce*vn(se/.6)}return[Xn,zt]};for(;ve<y;ve++){let Ke=E[ve],zt=Math.min(100/(.6115*oe),Ke.M.D/.6115)*(Ke.M.o.fondu?.72:.92);if(at=vn((Dt(Ke)/zt-.6)/.4),at<1)break;at=0}let kr=(Ke,zt)=>{let[ri,ai]=si(Ke);Me(Ke.M,ri,ai,oe,U,B,()=>Ke===F?B.n(o,U,Ct,Ke.M,se):Ke.n?.(U,Ct,Ke.M)),z.globalAlpha=zt,z.drawImage(yn.domElement,0,0),z.globalAlpha=1,Ke===F&&Object.assign(T,ri,{d:ai/ue})};if(kr(E[ve],1),at>0){let Ke=[Ct.etq,Ct.legende,_n.position.clone()];kr(E[ve+1],at),at<.5&&W(E[ve],Ke)}let Gs=at>.5?ve+1:ve,uo=Ke=>Ke>0&&E[Ke].M.o.l/E[Ke-1].M.o.l>8,ho=Ke=>uo(Ke)?it(1.2-Dt(E[Ke])/(5*ue)):0,zr=Math.max(at*(1-at)*4*(ve<y&&uo(ve+1)?1:.3),ho(Gs));zr>.02&&Re(Math.min(.92,zr*1.1),it((Math.log(Dt(E[Gs]))+1)/3.2));let Fn=xe(et),as=C(".ech3"),fo=R.clientHeight/(et*ue)*Fn;as.children[0].textContent=E[at>.5?ve+1:ve].nom,as.children[1].style.width=fo.toFixed(0)+"px",as.children[2].textContent=Fn<1?Fn*1e3+" m":Fn.toLocaleString("fr-FR")+" km"}let W=(B,[U,oe])=>{Ct.etq=U,Ct.legende=oe},xe=B=>{let U=B*.24,oe=10**Math.floor(Math.log10(U));return(U/oe>=5?5:U/oe>=2?2:1)*oe},Re=(B,U)=>{let oe=P.width,ue=P.height;if(!zc){let E=wc().image,y=document.createElement("canvas");y.width=y.height=E.width;let F=y.getContext("2d"),ie=F.createImageData(E.width,E.width);for(let Q=0;Q<E.data.length;Q+=4){let ae=150+E.data[Q+1]/255*105;ie.data.set([ae,ae,Math.min(255,ae+6),Math.min(255,E.data[Q]*1.25)],Q)}F.putImageData(ie,0,0),zc=y}let _e=zc.width/2;for(let E=0;E<26;E++){let y=E*2.399,F=Math.sqrt(E/26)*.72*(1.25-U*.3),ie=oe*(.8-U*.3)*(.8+E%4*.15);z.globalAlpha=Math.min(1,B*1.1),z.drawImage(zc,E%2*_e,(E>>1)%2*_e,_e,_e,oe/2+Math.cos(y)*F*oe*.75-ie/2,ue/2+Math.sin(y)*F*ue-ie/2,ie,ie)}z.globalAlpha=1},Be=B=>ye&&[n.pas[B].m,...(n.pas[B].ech||[]).map(U=>U[0])].every(U=>Gc(U).fait),ye=!1,ke=async B=>{let U=[...new Set([n.pas[B].m,...(n.pas[B].ech||[]).map(oe=>oe[0])])].map(Gc);await Promise.all([Vp(yn,n.objets.split(" ")).then(()=>{ye=!0}),...U.map(oe=>oe.fait?0:oe.charge(yn))])},ft=async()=>{let B=++v,U=Gc(n.pas[a].m);if(!Be(a)){t.classList.add("attend");try{await ke(a)}catch{return C(".charge").textContent="La carte n'a pas pu \xEAtre charg\xE9e. V\xE9rifier la connexion, puis recliquer sur l'\xE9tape.",!1}if(B!==v)return!1}return t.classList.remove("attend"),f=U,K(),!0},ze=()=>{let B=n.pas[a].t;C(".texte").innerHTML=`<p class="date">${B[0]}</p>`+(u?`<p class="gros">${B[1]}</p><p>${B[2]} <span class="plus">${B[3]}</span></p>`:`<p class="demande">${B[4]}</p><button class="rvoir">Voir la r\xE9ponse</button>`);let U=C(".rvoir");U&&(U.onclick=()=>{u=!0,ze();let oe=C(".texte");oe.tabIndex=-1,oe.focus({preventScroll:!0})}),D.forEach((oe,ue)=>{oe.className=ue<a?"vu":ue===a?"ici":"",oe.setAttribute("aria-current",ue===a?"step":"false"),oe.setAttribute("aria-label",n.pas[ue].t[0])})},Ye=()=>{t.classList.toggle("joue",l),C(".lire").setAttribute("aria-label",l?"Mettre en pause l'animation":"Lire l'animation")},Xe=()=>{let B=l;l=!1,Ye(),B&&g<1&&!d&&ge()},re=B=>{d=0;let U=Math.max(0,B-h);if(h=B,l){if(o+=Math.min(n.pas[a].reel?1500:250,U)/(n.pas[a].d*1e3),o>=1)if(o=1,!c||a===s-1)Xe();else return K(),Ge();U<2e3&&m.push(U),m.length>14&&([...m].sort((ue,_e)=>ue-_e)[7]>42&&(g>.75?g-=.2:Dn.castShadow?Dn.castShadow=!1:g>.5&&(g-=.1)),m=[])}K(),(l||p)&&(pe=1,ge(),pe=0)},pe=0,ge=()=>{d||(pe||(h=performance.now()),d=requestAnimationFrame(re))},Ie=()=>{zs&&zs!==Xe&&zs(),zs=Xe,F_(n)},Te=async()=>{if(Ie(),l=!0,Ye(),!await ft()){t.classList.contains("attend")&&Xe();return}l&&ge(),a+1<s&&ke(a+1).catch(()=>{})},$e=B=>{let U=n.pas[a].m;a=B,o=0,(n.pas[B].m!==U||!b)&&rt(!1),ze()},Ge=()=>{$e(a+1),Te()};function rt(B=!0){if(b=!1,C(".recentre").hidden=!0,B&&f?.fait){let U=H();U.a=T.a+Math.atan2(Math.sin(U.a-T.a),Math.cos(U.a-T.a)),X(U)}else p=null}let lt=B=>{Xe(),u=!1,c=!1,b=!1,$e(B),mm?(o=.8,Ie(),ft()):Te()};if(D.forEach((B,U)=>B.onclick=()=>lt(U)),w){let B=C(".vsrc"),U={x:0,y:0,z:1},oe=null,ue,_e,E,y=()=>{if(!ue.naturalWidth)return;let q=R.clientWidth,Y=R.clientHeight,se=Math.min(q/ue.naturalWidth,Y/ue.naturalHeight)||1,I=ue.naturalWidth*se*U.z,Z=ue.naturalHeight*se*U.z,k=Math.max(0,(I-q)/2),le=Math.max(0,(Z-Y)/2);U.x=it(U.x,-k,k),U.y=it(U.y,-le,le),ue.style.width=I+"px",ue.style.height=Z+"px",ue.style.left=(q-I)/2+U.x+"px",ue.style.top=(Y-Z)/2+U.y+"px"},F=(q,Y=0,se=0)=>{let I=U.z;U.z=it(U.z*q,1,14);let Z=U.z/I;U.x=Y-(Y-U.x)*Z,U.y=se-(se-U.y)*Z,y()},ie=async q=>{if(t.classList.toggle("srdoc",q),oe.querySelectorAll("[data-s]").forEach(Y=>Y.setAttribute("aria-pressed",Y.dataset.s==="doc"===q)),q)return y();Ie(),oe.querySelector(".sr-e").textContent="Chargement du document\u2026";try{await ft(),await f.document(`source_${t.dataset.tac}_calee.webp`)}catch{oe.querySelector(".sr-e").textContent="Le document n\u2019a pas pu \xEAtre charg\xE9.";return}oe.querySelector(".sr-e").textContent="",x&&K()},Q=()=>{oe=document.createElement("div"),oe.className="src3d",oe.innerHTML=`<div class="doc3" tabindex="0" role="application" aria-label="${w.alt} Fl\xE8ches pour se d\xE9placer, plus et moins pour zoomer."><img alt="" draggable="false"></div><div class="sr-b" role="group" aria-label="Affichage du document"><button data-s="doc">Le document</button><button data-s="sup">Comparer avec la maquette</button></div><div class="sr-z"><button data-q="1.5" aria-label="Agrandir le document">+</button><button data-q=".6667" aria-label="R\xE9duire le document">\u2212</button></div><p class="sr-e" role="status"></p><label class="frise3 sr-c"><span>Carte de ${w.an}</span><input type="range" min="0" max="100" value="0" aria-label="Passer de la carte d\u2019\xE9poque \xE0 la maquette 3D"><span>Maquette 3D</span></label>`,R.append(oe),_e=document.createElement("div"),_e.className="fiche3",_e.innerHTML=pm(w),C(".cote").prepend(_e),ue=oe.querySelector("img"),ue.onload=y,ue.onerror=()=>{oe.querySelector(".sr-e").textContent="Le document n\u2019a pas pu \xEAtre charg\xE9."},ue.src=Us(`source_${t.dataset.tac}.webp`),oe.querySelectorAll("[data-s]").forEach(k=>k.onclick=()=>ie(k.dataset.s==="doc")),oe.querySelectorAll("[data-q]").forEach(k=>k.onclick=()=>F(+k.dataset.q));let q=_e.querySelector(".rs");q.onclick=()=>{let k=_e.querySelector(".re");k.hidden=!k.hidden,q.setAttribute("aria-expanded",!k.hidden),q.textContent=k.hidden?"Voir une r\xE9ponse":"Cacher la r\xE9ponse"};let Y=oe.querySelector(".sr-c input");Y.oninput=()=>{M=1-Y.value/100,Y.style.setProperty("--p",Y.value+"%"),f?.fait&&K()};for(let k of["pointerdown","pointermove","keydown","wheel"])oe.querySelector(".sr-c").addEventListener(k,le=>le.stopPropagation());let se=oe.querySelector(".doc3"),I=new Map,Z=0;for(let k of["pointerdown","pointermove","pointerup","pointercancel","wheel","keydown"])se.addEventListener(k,le=>le.stopPropagation());se.addEventListener("pointerdown",k=>{I.set(k.pointerId,[k.clientX,k.clientY]),se.setPointerCapture(k.pointerId),Z=0});for(let k of["pointerup","pointercancel"])se.addEventListener(k,le=>{I.delete(le.pointerId),Z=0});se.addEventListener("pointermove",k=>{let le=I.get(k.pointerId);if(!le)return;let fe=k.clientX-le[0],he=k.clientY-le[1];if(I.set(k.pointerId,[k.clientX,k.clientY]),I.size===2){let[Ee,je]=[...I.values()],me=Math.hypot(Ee[0]-je[0],Ee[1]-je[1]),Fe=se.getBoundingClientRect();Z&&F(me/Z,(Ee[0]+je[0])/2-Fe.left-Fe.width/2,(Ee[1]+je[1])/2-Fe.top-Fe.height/2),Z=me,U.x+=fe/2,U.y+=he/2}else U.x+=fe,U.y+=he;y()}),se.addEventListener("wheel",k=>{if(!(document.fullscreenElement===t||document.activeElement===se))return;k.preventDefault();let le=se.getBoundingClientRect();F(Math.exp(-Math.sign(k.deltaY)*Math.min(120,Math.abs(k.deltaY))*.002),k.clientX-le.left-le.width/2,k.clientY-le.top-le.height/2)},{passive:!1}),se.addEventListener("keydown",k=>{let le={ArrowLeft:()=>U.x+=60,ArrowRight:()=>U.x-=60,ArrowUp:()=>U.y+=60,ArrowDown:()=>U.y-=60,"+":()=>F(1.3),"=":()=>F(1.3),"-":()=>F(.7692307692307692)}[k.key];le&&(k.preventDefault(),le(),y())}),new ResizeObserver(()=>{x&&y()}).observe(R)},ae=q=>{Xe(),p=null,oe||Q(),x||(E={E:{...T},libre:b}),x=!0,M=1;let Y=oe.querySelector(".sr-c input");return Y.value=0,Y.style.setProperty("--p","0%"),b=!0,Object.assign(T,{x:0,z:4,d:118,a:0,i:1.28}),U.x=U.y=0,U.z=1,t.classList.add("source"),B.textContent="Revenir au film",B.setAttribute("aria-expanded","true"),ie(q)},ce=()=>{x=!1,t.classList.remove("source","srdoc"),B.textContent="Voir la source",B.setAttribute("aria-expanded","false"),Object.assign(T,E.E),b=E.libre,C(".recentre").hidden=!b,f?.fait&&(Ie(),K())};B.onclick=()=>{if(x)return ce();ae(!0),_e.querySelector("h5").focus({preventScroll:!0})},t.addEventListener("keydown",q=>{x&&q.key==="Escape"&&document.fullscreenElement!==t&&(ce(),B.focus())}),t.source3=async(q,Y=0)=>{await ae(q);let se=oe.querySelector(".sr-c input");se.value=Y,se.oninput()}}C(".revoir").onclick=()=>{let B=u;lt(a),u=B,ze()},C(".lire").onclick=()=>{if(l)return Xe();c=!0,u=!0,o>=1?$e(a===s-1?0:a+1):ze(),Te()},C(":scope>.frise3 input")?.addEventListener("input",async B=>{let U=B.target.value/1e3;Xe(),c=!1,!((!f?.fait||!Be(a))&&!await ft())&&(Ie(),o=U,K())});let pt=null,O=B=>{f?.fait&&(ne(),B(),V(),l||ge())},Lt=(B,U)=>{let oe=T.d*.61/R.clientHeight;T.x-=(Math.cos(T.a)*B+Math.sin(T.a)*U)*oe,T.z-=(-Math.sin(T.a)*B+Math.cos(T.a)*U)*oe};R.addEventListener("pointerdown",B=>{if(!B.target.closest("button")){if(!f?.fait)return ft();_.set(B.pointerId,[B.clientX,B.clientY]),B.pointerType!=="touch"&&R.setPointerCapture(B.pointerId),pt=null}}),R.addEventListener("contextmenu",B=>B.preventDefault()),R.addEventListener("pointermove",B=>{let U=_.get(B.pointerId);if(!U)return;let oe=B.clientX-U[0],ue=B.clientY-U[1];!oe&&!ue||(_.set(B.pointerId,[B.clientX,B.clientY]),O(()=>{if(_.size===2){let[_e,E]=[..._.values()],y=Math.hypot(_e[0]-E[0],_e[1]-E[1]);pt&&(T.d*=pt/y),pt=y,Lt(oe/2,ue/2)}else B.buttons===2||B.shiftKey?Lt(oe,ue):(T.a-=oe*.005,T.i+=ue*.004)}))});for(let B of["pointerup","pointercancel"])R.addEventListener(B,U=>{_.delete(U.pointerId),pt=null,g<1&&ge()});R.addEventListener("wheel",B=>{(document.fullscreenElement===t||R.contains(document.activeElement)||document.activeElement===R)&&(B.preventDefault(),O(()=>T.d*=Math.exp(Math.sign(B.deltaY)*Math.min(120,Math.abs(B.deltaY))*.0013)))},{passive:!1}),R.addEventListener("keydown",B=>{if(B.target!==R)return;let U={ArrowLeft:()=>T.a-=.15,ArrowRight:()=>T.a+=.15,ArrowUp:()=>T.i+=.1,ArrowDown:()=>T.i-=.1,"+":()=>T.d*=.82,"=":()=>T.d*=.82,"-":()=>T.d*=1.22}[B.key];U&&(B.preventDefault(),B.stopPropagation(),O(U))}),t.querySelectorAll("[data-f]").forEach(B=>B.onclick=()=>{r=B.dataset.f,t.querySelectorAll("[data-f]").forEach(U=>U.setAttribute("aria-pressed",U===B)),f?.fait&&K()}),t.querySelectorAll("[data-z]").forEach(B=>B.onclick=()=>{if(!f?.fait)return;ne();let U=T.d*(B.dataset.z==="+"?.72:1.38);X({d:it(U,f.o.fondu?5:12,190)},350)}),t.querySelectorAll("[data-v]").forEach(B=>B.onclick=()=>{if(!f?.fait)return;ne();let U=B.dataset.v,oe=f.o.fondu?[46,26,12]:[f.D>80?150:84,56,24];X(U==="ciel"?{a:Math.round(T.a/(2*Se))*2*Se,i:1.5,d:oe[0]}:U==="oblique"?{i:.72,d:oe[1]}:n.pas[a].ech?{i:.5,d:48}:{i:.2,d:oe[2]})}),C(".recentre").onclick=()=>{rt(),C(".vues button").focus({preventScroll:!0})},new IntersectionObserver(B=>{S=B[0].isIntersecting,S||Xe()}).observe(t);let st=new IntersectionObserver(B=>{B[0].isIntersecting&&(st.disconnect(),!(v||l)&&(o=.62,ft()))},{rootMargin:"500px"});st.observe(t),new ResizeObserver(()=>{if(G.forEach(B=>B.l=B.h=0),f?.fait&&!d){if(zs&&zs!==Xe&&!S)return;K()}}).observe(R),document.fonts?.ready.then(()=>{G.forEach(B=>B.l=B.h=0),f?.fait&&!d&&K()}),t.film3={va:(B,U,oe)=>(Xe(),b=!1,a=B,o=U,u=!!oe,ze(),ft()),vue:B=>{b=!0,Object.assign(T,B),K()},E:T,info:()=>({...yn.info.render,qual:g})},ze(),Ye()}),yn.domElement.addEventListener("webglcontextlost",t=>{t.preventDefault(),zs?.(),document.querySelectorAll(".tac3").forEach(n=>{n.classList.add("attend"),n.querySelector(".charge").textContent="La carte 3D s\u2019est arr\xEAt\xE9e. Recharger la page."})}),!0)}var N_=document.currentScript?.src||"";function U_(){document.querySelectorAll("[data-tac]").forEach(i=>{let e=ad[i.dataset.tac],t=e.pas.length,n=0;i.className="film fixe",i.setAttribute("role","group"),i.setAttribute("aria-label",e.nom),i.innerHTML=`<div class="scene"><div class="ecran"><img alt=""></div><div class="cote plein" aria-live="polite"><p class="fx-n">${e.nom}</p><p class="fx-d"></p><p class="fx-g"></p><p class="fx-p"></p><p class="fx-p plus"></p></div></div><div class="regie"><button type="button">Pr\xE9c\xE9dente</button><span class="fx-c"></span><button type="button">Suivante</button></div>`;let s=o=>i.querySelector(o),r=i.querySelectorAll("button"),a=o=>{n=(o+t)%t;let l=e.pas[n].t;s("img").src=new URL("3d/vues/"+i.dataset.tac+"-"+n+".webp",N_||location.href),s("img").alt=l[0]+". "+l[1],s(".fx-d").textContent=l[0],s(".fx-g").textContent=l[1],s(".fx-p").textContent=l[2],s(".fx-p.plus").textContent=l[3],s(".fx-c").textContent=`${n+1} / ${t}`};r[0].onclick=()=>a(n-1),r[1].onclick=()=>a(n+1),a(0)})}window.TAC3D=xm(ad,hm)||U_();})();
