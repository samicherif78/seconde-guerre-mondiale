(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Jd=0,bh=1,Yd=2;var Ts=1,Zd=2,vr=3,gi=0,Yt=1,kt=2,As=0,yr=1,xh=2,_h=3,vh=4,dc=5;var ws=100,$d=101,Qd=102,ef=103,tf=104,nf=200,fc=201,sf=202,rf=203,yh=204,Na=205,af=206,of=207,cf=208,lf=209,hf=210,uf=211,df=212,ff=213,pf=214,Oo=0,Bo=1,ko=2,er=3,zo=4,Go=5,Ho=6,Vo=7,pc=0,mf=1,gf=2,bi=0,Mh=1,Sh=2,Th=3,Ah=4,wh=5,Eh=6,Ua=7,nh="attached",bf="detached",Rh=300,Es=301,Mr=302,mc=303,gc=304,ci=1e3,Bn=1001,tr=1002,Bt=1003,bc=1004;var Rs=1005;var Ht=1006,Sr=1007;var Gn=1008;var Mn=1009,Ch=1010,Ih=1011,Tr=1012,xc=1013,$n=1014,xn=1015,Qn=1016,_c=1017,vc=1018,Cs=1020,Lh=35902,Ph=35899,Dh=1021,Fh=1022,Hn=1023,Pi=1026,Gi=1027,Ar=1028,yc=1029,ns=1030,Mc=1031;var Sc=1033,Oa=33776,Ba=33777,ka=33778,za=33779,Tc=35840,Ac=35841,wc=35842,Ec=35843,Rc=36196,Cc=37492,Ic=37496,Lc=37488,Pc=37489,Ga=37490,Dc=37491,Fc=37808,Nc=37809,Uc=37810,Oc=37811,Bc=37812,kc=37813,zc=37814,Gc=37815,Hc=37816,Vc=37817,Wc=37818,qc=37819,Xc=37820,jc=37821,Kc=36492,Jc=36494,Yc=36495,Zc=36283,$c=36284,Ha=36285,Qc=36286;var ps=2300,ms=2301,No=2302,ih=2303,sh=2400,rh=2401,ah=2402,xf=2500;var Nh=0,Va=1,wr=2,_f=3200;var Wa=0,vf=1,Hi="",Ft="srgb",pn="srgb-linear",$r="linear",St="srgb";var Uo=7680;var yf=519,Mf=512,Sf=513,Tf=514,Uh=515,Af=516,wf=517,Oh=518,Bh=519,kh=35044,zh=35048;var Gh="300 es",kn=2e3,nr=2001;function Yp(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Zp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ir(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ef(){let s=ir("canvas");return s.style.display="block",s}var id={},sr=null;function Qr(...s){let e="THREE."+s.shift();sr?sr("log",e,...s):console.log(e,...s)}function Rf(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function We(...s){s=Rf(s);let e="THREE."+s.shift();if(sr)sr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Qe(...s){s=Rf(s);let e="THREE."+s.shift();if(sr)sr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function fs(...s){let e=s.join(" ");e in id||(id[e]=!0,We(...s))}function Cf(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var If={[Oo]:Oo,[ko]:Ho,[zo]:zo,[er]:Go,[Bo]:Bo,[Ho]:ko,[Vo]:Vo,[Go]:er},li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sd=1234567,Kr=Math.PI/180,gs=180/Math.PI;function ei(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[s&255]+an[s>>8&255]+an[s>>16&255]+an[s>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function ft(s,e,t){return Math.max(e,Math.min(t,s))}function Hh(s,e){return(s%e+e)%e}function $p(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Qp(s,e,t){return s!==e?(t-s)/(e-s):0}function Jr(s,e,t){return(1-t)*s+t*e}function em(s,e,t,n){return Jr(s,e,1-Math.exp(-t*n))}function tm(s,e=1){return e-Math.abs(Hh(s,e*2)-e)}function nm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function im(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function sm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function rm(s,e){return s+Math.random()*(e-s)}function am(s){return s*(.5-Math.random())}function om(s){s!==void 0&&(sd=s);let e=sd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function cm(s){return s*Kr}function lm(s){return s*gs}function hm(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function um(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Vh(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function dm(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(i){case"XYX":s.set(o*h,c*u,c*d,o*l);break;case"YZY":s.set(c*d,o*h,c*u,o*l);break;case"ZXZ":s.set(c*u,c*d,o*h,o*l);break;case"XZX":s.set(o*h,c*p,c*f,o*l);break;case"YXY":s.set(c*f,o*h,c*p,o*l);break;case"ZYZ":s.set(c*p,c*f,o*h,o*l);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function el(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wh(s,e){if(e.constructor===Float32Array)return s;let t=el(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function qh(s,e){if(e.constructor===Float32Array)return s;let t=el(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var tl={DEG2RAD:Kr,RAD2DEG:gs,generateUUID:ei,clamp:ft,euclideanModulo:Hh,mapLinear:$p,inverseLerp:Qp,lerp:Jr,damp:em,pingpong:tm,smoothstep:nm,smootherstep:im,randInt:sm,randFloat:rm,randFloatSpread:am,seededRandom:om,degToRad:cm,radToDeg:lm,isPowerOfTwo:hm,ceilPowerOfTwo:um,floorPowerOfTwo:Vh,setQuaternionFromProperEuler:dm,normalize:qh,denormalize:Wh},le=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||c!==d||l!==f||h!==p){let g=c*d+l*f+h*p+u*x;g<0&&(d=-d,f=-f,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let b=Math.acos(g),y=Math.sin(b);m=Math.sin(m*b)/y,o=Math.sin(o*b)/y,c=c*m+d*o,l=l*m+f*o,h=h*m+p*o,u=u*m+x*o}else{c=c*m+d*o,l=l*m+f*o,h=h*m+p*o,u=u*m+x*o;let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+c*f-l*d,e[t+1]=c*p+h*d+l*u-o*f,e[t+2]=l*p+h*f+o*d-c*u,e[t+3]=h*p-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(r/2),d=c(n/2),f=c(i/2),p=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=i+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Cl.copy(this).projectOnVector(e),this.sub(Cl)}reflect(e){return this.sub(Cl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cl=new L,rd=new Xt,it=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=i[0],g=i[3],m=i[6],b=i[1],y=i[4],_=i[7],T=i[2],w=i[5],v=i[8];return r[0]=a*x+o*b+c*T,r[3]=a*g+o*y+c*w,r[6]=a*m+o*_+c*v,r[1]=l*x+h*b+u*T,r[4]=l*g+h*y+u*w,r[7]=l*m+h*_+u*v,r[2]=d*x+f*b+p*T,r[5]=d*g+f*y+p*w,r[8]=d*m+f*_+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,p=t*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(i*l-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=d*x,e[4]=(h*t-i*c)*x,e[5]=(i*r-o*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return fs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Il.makeScale(e,t)),this}rotate(e){return fs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Il.makeRotation(-e)),this}translate(e,t){return fs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Il.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Il=new it,ad=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),od=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fm(){let s={enabled:!0,workingColorSpace:pn,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===St&&(i.r=Li(i.r),i.g=Li(i.g),i.b=Li(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===St&&(i.r=Qs(i.r),i.g=Qs(i.g),i.b=Qs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Hi?$r:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[pn]:{primaries:e,whitePoint:n,transfer:$r,toXYZ:ad,fromXYZ:od,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:St,toXYZ:ad,fromXYZ:od,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),s}var dt=fm();function Li(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Qs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ks,Wo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ks===void 0&&(ks=ir("canvas")),ks.width=e.width,ks.height=e.height;let i=ks.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ks}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ir("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Li(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Li(t[n]/255)*255):t[n]=Li(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},pm=0,rr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=ei(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Ll(i[a].image)):r.push(Ll(i[a]))}else r=Ll(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ll(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Wo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}var mm=0,Pl=new L,Vt=class s extends li{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Bn,i=Bn,r=Ht,a=Gn,o=Hn,c=Mn,l=s.DEFAULT_ANISOTROPY,h=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=ei(),this.name="",this.source=new rr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pl).x}get height(){return this.source.getSize(Pl).y}get depth(){return this.source.getSize(Pl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ci:e.x=e.x-Math.floor(e.x);break;case Bn:e.x=e.x<0?0:1;break;case tr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ci:e.y=e.y-Math.floor(e.y);break;case Bn:e.y=e.y<0?0:1;break;case tr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=Rh;Vt.DEFAULT_ANISOTROPY=1;var Tt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,_=(f+1)/2,T=(m+1)/2,w=(h+d)/4,v=(u+x)/4,S=(p+g)/4;return y>_&&y>T?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=w/n,r=v/n):_>T?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=w/i,r=S/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=v/r,i=S/r),this.set(n,i,r,t),this}let b=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(u-x)/b,this.z=(d-h)/b,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qo=class extends li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Vt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ht,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new rr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends qo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ea=class extends Vt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xo=class extends Vt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ke=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,o,c,l,h,u,d,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,h,u,d,f,p,x,g)}set(e,t,n,i,r,a,o,c,l,h,u,d,f,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/zs.setFromMatrixColumn(e,0).length(),r=1/zs.setFromMatrixColumn(e,1).length(),a=1/zs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,x=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+p*l,t[5]=d-x*l,t[9]=-o*c,t[2]=x-d*l,t[6]=p+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,p=l*h,x=l*u;t[0]=d+x*o,t[4]=p*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=x+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,p=l*h,x=l*u;t[0]=d-x*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,x=o*u;t[0]=c*h,t[4]=p*l-f,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=f*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,p=o*c,x=o*l;t[0]=c*h,t[4]=x-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+p,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*c,f=a*l,p=o*c,x=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gm,e,bm)}lookAt(e,t,n){let i=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Xi.crossVectors(n,Rn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Xi.crossVectors(n,Rn)),Xi.normalize(),oo.crossVectors(Rn,Xi),i[0]=Xi.x,i[4]=oo.x,i[8]=Rn.x,i[1]=Xi.y,i[5]=oo.y,i[9]=Rn.y,i[2]=Xi.z,i[6]=oo.z,i[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],b=n[3],y=n[7],_=n[11],T=n[15],w=i[0],v=i[4],S=i[8],C=i[12],R=i[1],F=i[5],B=i[9],W=i[13],D=i[2],U=i[6],q=i[10],z=i[14],te=i[3],H=i[7],Z=i[11],J=i[15];return r[0]=a*w+o*R+c*D+l*te,r[4]=a*v+o*F+c*U+l*H,r[8]=a*S+o*B+c*q+l*Z,r[12]=a*C+o*W+c*z+l*J,r[1]=h*w+u*R+d*D+f*te,r[5]=h*v+u*F+d*U+f*H,r[9]=h*S+u*B+d*q+f*Z,r[13]=h*C+u*W+d*z+f*J,r[2]=p*w+x*R+g*D+m*te,r[6]=p*v+x*F+g*U+m*H,r[10]=p*S+x*B+g*q+m*Z,r[14]=p*C+x*W+g*z+m*J,r[3]=b*w+y*R+_*D+T*te,r[7]=b*v+y*F+_*U+T*H,r[11]=b*S+y*B+_*q+T*Z,r[15]=b*C+y*W+_*z+T*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],x=e[7],g=e[11],m=e[15],b=c*f-l*d,y=o*f-l*u,_=o*d-c*u,T=a*f-l*h,w=a*d-c*h,v=a*u-o*h;return t*(x*b-g*y+m*_)-n*(p*b-g*T+m*w)+i*(p*y-x*T+m*v)-r*(p*_-x*w+g*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+i*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],x=e[13],g=e[14],m=e[15],b=t*o-n*a,y=t*c-i*a,_=t*l-r*a,T=n*c-i*o,w=n*l-r*o,v=i*l-r*c,S=h*x-u*p,C=h*g-d*p,R=h*m-f*p,F=u*g-d*x,B=u*m-f*x,W=d*m-f*g,D=b*W-y*B+_*F+T*R-w*C+v*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/D;return e[0]=(o*W-c*B+l*F)*U,e[1]=(i*B-n*W-r*F)*U,e[2]=(x*v-g*w+m*T)*U,e[3]=(d*w-u*v-f*T)*U,e[4]=(c*R-a*W-l*C)*U,e[5]=(t*W-i*R+r*C)*U,e[6]=(g*_-p*v-m*y)*U,e[7]=(h*v-d*_+f*y)*U,e[8]=(a*B-o*R+l*S)*U,e[9]=(n*R-t*B-r*S)*U,e[10]=(p*w-x*_+m*b)*U,e[11]=(u*_-h*w-f*b)*U,e[12]=(o*C-a*F-c*S)*U,e[13]=(t*F-n*C+i*S)*U,e[14]=(x*y-p*T-g*b)*U,e[15]=(h*T-u*y+d*b)*U,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,p=r*u,x=a*h,g=a*u,m=o*u,b=c*l,y=c*h,_=c*u,T=n.x,w=n.y,v=n.z;return i[0]=(1-(x+m))*T,i[1]=(f+_)*T,i[2]=(p-y)*T,i[3]=0,i[4]=(f-_)*w,i[5]=(1-(d+m))*w,i[6]=(g+b)*w,i[7]=0,i[8]=(p+y)*v,i[9]=(g-b)*v,i[10]=(1-(d+x))*v,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=zs.set(i[0],i[1],i[2]).length(),o=zs.set(i[4],i[5],i[6]).length(),c=zs.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Xn.copy(this);let l=1/a,h=1/o,u=1/c;return Xn.elements[0]*=l,Xn.elements[1]*=l,Xn.elements[2]*=l,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=u,Xn.elements[9]*=u,Xn.elements[10]*=u,t.setFromRotationMatrix(Xn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,i,r,a,o=kn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),p,x;if(c)p=r/(a-r),x=a*r/(a-r);else if(o===kn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===nr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=kn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),p,x;if(c)p=1/(a-r),x=a/(a-r);else if(o===kn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===nr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},zs=new L,Xn=new Ke,gm=new L(0,0,0),bm=new L(1,1,1),Xi=new L,oo=new L,Rn=new L,cd=new Ke,ld=new Xt,_n=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ft(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ld.setFromEuler(this),this.setFromQuaternion(ld,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var ta=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},xm=0,hd=new L,Gs=new Xt,Ai=new Ke,co=new L,Br=new L,_m=new L,vm=new Xt,ud=new L(1,0,0),dd=new L(0,1,0),fd=new L(0,0,1),pd={type:"added"},ym={type:"removed"},Hs={type:"childadded",child:null},Dl={type:"childremoved",child:null},Nt=class s extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new L,t=new _n,n=new Xt,i=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ke},normalMatrix:{value:new it}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.premultiply(Gs),this}rotateX(e){return this.rotateOnAxis(ud,e)}rotateY(e){return this.rotateOnAxis(dd,e)}rotateZ(e){return this.rotateOnAxis(fd,e)}translateOnAxis(e,t){return hd.copy(e).applyQuaternion(this.quaternion),this.position.add(hd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ud,e)}translateY(e){return this.translateOnAxis(dd,e)}translateZ(e){return this.translateOnAxis(fd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?co.copy(e):co.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(Br,co,this.up):Ai.lookAt(co,Br,this.up),this.quaternion.setFromRotationMatrix(Ai),i&&(Ai.extractRotation(i.matrixWorld),Gs.setFromRotationMatrix(Ai),this.quaternion.premultiply(Gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pd),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ym),Dl.child=e,this.dispatchEvent(Dl),Dl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pd),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,e,_m),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,vm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Nt.DEFAULT_UP=new L(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mm={type:"move"},ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new In,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new In,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new In,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Mm)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new In;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},lo={h:0,s:0,l:0};function Fl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=dt.workingColorSpace){if(e=Hh(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Fl(a,r,e+1/3),this.g=Fl(a,r,e),this.b=Fl(a,r,e-1/3)}return dt.colorSpaceToWorking(this,i),this}setStyle(e,t=Ft){function n(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=Lf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Li(e.r),this.g=Li(e.g),this.b=Li(e.b),this}copyLinearToSRGB(e){return this.r=Qs(e.r),this.g=Qs(e.g),this.b=Qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return dt.workingToColorSpace(on.copy(this),e),Math.round(ft(on.r*255,0,255))*65536+Math.round(ft(on.g*255,0,255))*256+Math.round(ft(on.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(on.copy(this),t);let n=on.r,i=on.g,r=on.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=Ft){dt.workingToColorSpace(on.copy(this),e);let t=on.r,n=on.g,i=on.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ji),this.setHSL(ji.h+e,ji.s+t,ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ji),e.getHSL(lo);let n=Jr(ji.h,lo.h,t),i=Jr(ji.s,lo.s,t),r=Jr(ji.l,lo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Be;Be.NAMES=Lf;var bs=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},jn=new L,wi=new L,Nl=new L,Ei=new L,Vs=new L,Ws=new L,md=new L,Ul=new L,Ol=new L,Bl=new L,kl=new Tt,zl=new Tt,Gl=new Tt,$i=class s{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),jn.subVectors(e,t),i.cross(jn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){jn.subVectors(i,t),wi.subVectors(n,t),Nl.subVectors(e,t);let a=jn.dot(jn),o=jn.dot(wi),c=jn.dot(Nl),l=wi.dot(wi),h=wi.dot(Nl),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,p=(a*h-o*c)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,Ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ei.x),c.addScaledVector(a,Ei.y),c.addScaledVector(o,Ei.z),c)}static getInterpolatedAttribute(e,t,n,i,r,a){return kl.setScalar(0),zl.setScalar(0),Gl.setScalar(0),kl.fromBufferAttribute(e,t),zl.fromBufferAttribute(e,n),Gl.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(kl,r.x),a.addScaledVector(zl,r.y),a.addScaledVector(Gl,r.z),a}static isFrontFacing(e,t,n,i){return jn.subVectors(n,t),wi.subVectors(e,t),jn.cross(wi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),jn.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;Vs.subVectors(i,n),Ws.subVectors(r,n),Ul.subVectors(e,n);let c=Vs.dot(Ul),l=Ws.dot(Ul);if(c<=0&&l<=0)return t.copy(n);Ol.subVectors(e,i);let h=Vs.dot(Ol),u=Ws.dot(Ol);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Vs,a);Bl.subVectors(e,r);let f=Vs.dot(Bl),p=Ws.dot(Bl);if(p>=0&&f<=p)return t.copy(r);let x=f*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(n).addScaledVector(Ws,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return md.subVectors(r,i),o=(u-h)/(u-h+(f-p)),t.copy(i).addScaledVector(md,o);let m=1/(g+x+d);return a=x*m,o=d*m,t.copy(n).addScaledVector(Vs,a).addScaledVector(Ws,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Kn):Kn.fromBufferAttribute(r,a),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ho.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ho.copy(n.boundingBox)),ho.applyMatrix4(e.matrixWorld),this.union(ho)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(kr),uo.subVectors(this.max,kr),qs.subVectors(e.a,kr),Xs.subVectors(e.b,kr),js.subVectors(e.c,kr),Ki.subVectors(Xs,qs),Ji.subVectors(js,Xs),ls.subVectors(qs,js);let t=[0,-Ki.z,Ki.y,0,-Ji.z,Ji.y,0,-ls.z,ls.y,Ki.z,0,-Ki.x,Ji.z,0,-Ji.x,ls.z,0,-ls.x,-Ki.y,Ki.x,0,-Ji.y,Ji.x,0,-ls.y,ls.x,0];return!Hl(t,qs,Xs,js,uo)||(t=[1,0,0,0,1,0,0,0,1],!Hl(t,qs,Xs,js,uo))?!1:(fo.crossVectors(Ki,Ji),t=[fo.x,fo.y,fo.z],Hl(t,qs,Xs,js,uo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ri=[new L,new L,new L,new L,new L,new L,new L,new L],Kn=new L,ho=new Pn,qs=new L,Xs=new L,js=new L,Ki=new L,Ji=new L,ls=new L,kr=new L,uo=new L,fo=new L,hs=new L;function Hl(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){hs.fromArray(s,r);let o=i.x*Math.abs(hs.x)+i.y*Math.abs(hs.y)+i.z*Math.abs(hs.z),c=e.dot(hs),l=t.dot(hs),h=n.dot(hs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var qt=new L,po=new le,Sm=0,At=class extends li{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=kh,this.updateRanges=[],this.gpuType=xn,this.version=0,this._normalizationScale=e!==void 0?el(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)po.fromBufferAttribute(this,t),po.applyMatrix3(e),this.setXY(t,po.x,po.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Wh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):qh(e,this.array)}};var na=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ia=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ye=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},Tm=new Pn,zr=new L,Vl=new L,vn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Tm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zr.subVectors(e,this.center);let t=zr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(zr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zr.copy(e.center).add(Vl)),this.expandByPoint(zr.copy(e.center).sub(Vl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Am=0,On=new Ke,Wl=new Nt,Ks=new L,Cn=new Pn,Gr=new Pn,tn=new L,bt=class s extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yp(e)?ia:na)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,n){return On.makeTranslation(e,t,n),this.applyMatrix4(On),this}scale(e,t,n){return On.makeScale(e,t,n),this.applyMatrix4(On),this}lookAt(e){return Wl.lookAt(e),Wl.updateMatrix(),this.applyMatrix4(Wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ye(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Gr.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(Cn.min,Gr.min),Cn.expandByPoint(tn),tn.addVectors(Cn.max,Gr.max),Cn.expandByPoint(tn)):(Cn.expandByPoint(Gr.min),Cn.expandByPoint(Gr.max))}Cn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)tn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(tn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)tn.fromBufferAttribute(o,l),c&&(Ks.fromBufferAttribute(e,l),tn.add(Ks)),i=Math.max(i,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new At(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new L,c[C]=new L;let h=new L,u=new L,d=new L,f=new le,p=new le,x=new le,g=new L,m=new L;function b(C,R,F){l[C]=l[R]=l[F]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,F),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,F),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let B=1/(p.x*x.y-x.x*p.y);isFinite(B)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(B),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(B),o[C].add(g),o[R].add(g),o[F].add(g),c[C].add(m),c[R].add(m),c[F].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,R=y.length;C<R;++C){let F=y[C],B=F.start,W=F.count;for(let D=B,U=B+W;D<U;D+=3)b(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let _=new L,T=new L,w=new L,v=new L;function S(C){w.fromBufferAttribute(i,C),v.copy(w);let R=o[C];_.copy(R),_.sub(w.multiplyScalar(w.dot(R))).normalize(),T.crossVectors(v,R);let B=T.dot(c[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,B)}for(let C=0,R=n.count;C<R;++C)l[C]&&S(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new L,r=new L,a=new L,o=new L,c=new L,l=new L,h=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,p=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*h;for(let m=0;m<h;m++)d[p++]=l[f++]}return new At(d,h,u)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},or=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=kh,this.updateRanges=[],this.version=0,this.uuid=ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=gd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=gd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function gd(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=ei()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var fn=new L,cr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?el(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Qr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new At(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Qr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Wh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):qh(e,this.data.array)}},ql=new L,wm=new L,Em=new it,Jn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=ql.subVectors(n,t).cross(wm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(ql),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Em.getNormalMatrix(e),i=this.coplanarPoint(ql).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Rm=0,mn=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=ei(),this.name="",this.type="Material",this.blending=yr,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yh,this.blendDst=Na,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Uo,this.stencilZFail=Uo,this.stencilZPass=Uo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Jn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ci=new L,Xl=new L,mo=new L,go=new L,xs=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Xl.copy(e).add(t).multiplyScalar(.5),mo.copy(t).sub(e).normalize(),go.copy(this.origin).sub(Xl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(mo),o=go.dot(this.direction),c=-go.dot(mo),l=go.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*c-o,d=a*o-c,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Xl).addScaledVector(mo,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ci.subVectors(e.center,this.origin);let n=Ci.dot(this.direction),i=Ci.dot(Ci)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,x=t.y-a.y,g=t.z-a.z,m=n.x-a.x,b=n.y-a.y,y=n.z-a.z,_=Math.abs(c),T=Math.abs(l),w=Math.abs(h),v,S,C,R,F,B,W,D,U,q,z,te;if(_>=T&&_>=w?(C=c,B=u,U=p,te=m,c>=0?(v=l,S=h,R=d,F=f,W=x,D=g,q=b,z=y):(v=h,S=l,R=f,F=d,W=g,D=x,q=y,z=b)):T>=w?(C=l,B=d,U=x,te=b,l>=0?(v=h,S=c,R=f,F=u,W=g,D=p,q=y,z=m):(v=c,S=h,R=u,F=f,W=p,D=g,q=m,z=y)):(C=h,B=f,U=g,te=y,h>=0?(v=c,S=l,R=u,F=d,W=p,D=x,q=m,z=b):(v=l,S=c,R=d,F=u,W=x,D=p,q=b,z=m)),C===0)return null;let H=v/C,Z=S/C,J=1/C,we=R-H*B,Ne=F-Z*B,X=W-H*U,ge=D-Z*U,Fe=q-H*te,ke=z-Z*te,Ee=Fe*ge-ke*X,Xe=we*ke-Ne*Fe,vt=X*Ne-ge*we;if(i){if(Ee<0||Xe<0||vt<0)return null}else if((Ee<0||Xe<0||vt<0)&&(Ee>0||Xe>0||vt>0))return null;let Je=Ee+Xe+vt;if(Je===0)return null;let ot=J*(Ee*B+Xe*U+vt*te);return(Je>0?ot<0:ot>0)?null:this.at(ot/Je,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cn=class extends mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bd=new Ke,us=new xs,bo=new vn,xd=new L,xo=new L,_o=new L,vo=new L,jl=new L,yo=new L,_d=new L,Mo=new L,It=class extends Nt{constructor(e=new bt,t=new cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){yo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(jl.fromBufferAttribute(u,e),a?yo.addScaledVector(jl,h):yo.addScaledVector(jl.sub(t),h))}t.add(yo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(r),us.copy(e.ray).recast(e.near),!(bo.containsPoint(us.origin)===!1&&(us.intersectSphere(bo,xd)===null||us.origin.distanceToSquared(xd)>(e.far-e.near)**2))&&(bd.copy(r).invert(),us.copy(e.ray).applyMatrix4(bd),!(n.boundingBox!==null&&us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,us)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],b=Math.max(g.start,f.start),y=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=b,T=y;_<T;_+=3){let w=o.getX(_),v=o.getX(_+1),S=o.getX(_+2);i=So(this,m,e,n,l,h,u,w,v,S),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let b=o.getX(g),y=o.getX(g+1),_=o.getX(g+2);i=So(this,a,e,n,l,h,u,b,y,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],b=Math.max(g.start,f.start),y=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let _=b,T=y;_<T;_+=3){let w=_,v=_+1,S=_+2;i=So(this,m,e,n,l,h,u,w,v,S),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let b=g,y=g+1,_=g+2;i=So(this,a,e,n,l,h,u,b,y,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function Cm(s,e,t,n,i,r,a,o){let c;if(e.side===Yt?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===gi,o),c===null)return null;Mo.copy(o),Mo.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Mo);return l<t.near||l>t.far?null:{distance:l,point:Mo.clone(),object:s}}function So(s,e,t,n,i,r,a,o,c,l){s.getVertexPosition(o,xo),s.getVertexPosition(c,_o),s.getVertexPosition(l,vo);let h=Cm(s,e,t,n,xo,_o,vo,_d);if(h){let u=new L;$i.getBarycoord(_d,xo,_o,vo,u),i&&(h.uv=$i.getInterpolatedAttribute(i,o,c,l,u,new le)),r&&(h.uv1=$i.getInterpolatedAttribute(r,o,c,l,u,new le)),a&&(h.normal=$i.getInterpolatedAttribute(a,o,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new L,materialIndex:0};$i.getNormal(xo,_o,vo,d.normal),h.face=d,h.barycoord=u}return h}var Hr=new Tt,vd=new Tt,yd=new Tt,Im=new Tt,Md=new Ke,To=new L,Kl=new vn,Sd=new Ke,Jl=new xs,sa=class extends It{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=nh,this.bindMatrix=new Ke,this.bindMatrixInverse=new Ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Pn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,To),this.boundingBox.expandByPoint(To)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new vn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,To),this.boundingSphere.expandByPoint(To)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kl.copy(this.boundingSphere),Kl.applyMatrix4(i),e.ray.intersectsSphere(Kl)!==!1&&(Sd.copy(i).invert(),Jl.copy(e.ray).applyMatrix4(Sd),!(this.boundingBox!==null&&Jl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Jl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Tt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===nh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===bf?this.bindMatrixInverse.copy(this.bindMatrix).invert():We("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;vd.fromBufferAttribute(i.attributes.skinIndex,e),yd.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Hr.copy(t),t.set(0,0,0,0)):(Hr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Hr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=yd.getComponent(r);if(a!==0){let o=vd.getComponent(r);Md.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Im.copy(Hr).applyMatrix4(Md),a)}}return t.isVector4&&(t.w=Hr.w),t.applyMatrix4(this.bindMatrixInverse)}},lr=class extends Nt{constructor(){super(),this.isBone=!0,this.type="Bone"}},hi=class extends Vt{constructor(e=null,t=1,n=1,i,r,a,o,c,l=Bt,h=Bt,u,d){super(null,a,o,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Td=new Ke,Lm=new Ke,ra=class s{constructor(e=[],t=[]){this.uuid=ei(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){We("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Lm;Td.multiplyMatrices(o,t[r]),Td.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new hi(t,e,e,Hn,xn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(We("Skeleton: No bone found with UUID:",r),a=new lr),this.bones.push(a),this.boneInverses.push(new Ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Yn=class extends At{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Js=new Ke,Ad=new Ke,Ao=[],wd=new Pn,Pm=new Ke,Vr=new It,Wr=new vn,Zn=class extends It{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Pm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Js),wd.copy(e.boundingBox).applyMatrix4(Js),this.boundingBox.union(wd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Js),Wr.copy(e.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(Wr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Vr.geometry=this.geometry,Vr.material=this.material,Vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(n),e.ray.intersectsSphere(Wr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Js),Ad.multiplyMatrices(n,Js),Vr.matrixWorld=Ad,Vr.raycast(e,Ao);for(let a=0,o=Ao.length;a<o;a++){let c=Ao[a];c.instanceId=r,c.object=this,t.push(c)}Ao.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Yn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new hi(new Float32Array(i*this.count),i,this.count,Ar,xn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ds=new vn,Dm=new le(.5,.5),wo=new L,Qi=class{constructor(e=new Jn,t=new Jn,n=new Jn,i=new Jn,r=new Jn,a=new Jn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=kn,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],b=r[12],y=r[13],_=r[14],T=r[15];if(i[0].setComponents(l-a,f-h,m-p,T-b).normalize(),i[1].setComponents(l+a,f+h,m+p,T+b).normalize(),i[2].setComponents(l+o,f+u,m+x,T+y).normalize(),i[3].setComponents(l-o,f-u,m-x,T-y).normalize(),n)i[4].setComponents(c,d,g,_).normalize(),i[5].setComponents(l-c,f-d,m-g,T-_).normalize();else if(i[4].setComponents(l-c,f-d,m-g,T-_).normalize(),t===kn)i[5].setComponents(l+c,f+d,m+g,T+_).normalize();else if(t===nr)i[5].setComponents(c,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){ds.center.set(0,0,0);let t=Dm.distanceTo(e.center);return ds.radius=.7071067811865476+t,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(wo.x=i.normal.x>0?e.max.x:e.min.x,wo.y=i.normal.y>0?e.max.y:e.min.y,wo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(wo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ed=new Ke,jo=class s{constructor(){this.coordinateSystem=kn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];Ed.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Qi),n[i].setFromProjectionMatrix(Ed,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Qi),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var hr=class extends mn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ko=new L,Jo=new L,Rd=new Ke,qr=new xs,Eo=new vn,Yl=new L,Cd=new L,_s=class extends Nt{constructor(e=new bt,t=new hr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Ko.fromBufferAttribute(t,i-1),Jo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ko.distanceTo(Jo);e.setAttribute("lineDistance",new Ye(n,1))}else We("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(i),Eo.radius+=r,e.ray.intersectsSphere(Eo)===!1)return;Rd.copy(i).invert(),qr.copy(e.ray).applyMatrix4(Rd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=l){let m=h.getX(x),b=h.getX(x+1),y=Ro(this,e,qr,c,m,b,x);y&&t.push(y)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(f),m=Ro(this,e,qr,c,x,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=l){let m=Ro(this,e,qr,c,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=Ro(this,e,qr,c,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ro(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(Ko.fromBufferAttribute(o,i),Jo.fromBufferAttribute(o,r),t.distanceSqToSegment(Ko,Jo,Yl,Cd)>n)return;Yl.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Yl);if(!(l<e.near||l>e.far))return{distance:l,point:Cd.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Id=new L,Ld=new L,aa=class extends _s{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Id.fromBufferAttribute(t,i),Ld.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Id.distanceTo(Ld);e.setAttribute("lineDistance",new Ye(n,1))}else We("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},oa=class extends _s{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ur=class extends mn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Pd=new Ke,oh=new xs,Co=new vn,Io=new L,ca=class extends Nt{constructor(e=new bt,t=new ur){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Co.copy(n.boundingSphere),Co.applyMatrix4(i),Co.radius+=r,e.ray.intersectsSphere(Co)===!1)return;Pd.copy(i).invert(),oh.copy(e.ray).applyMatrix4(Pd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let p=d,x=f;p<x;p++){let g=l.getX(p);Io.fromBufferAttribute(u,g),Dd(Io,g,c,i,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,x=f;p<x;p++)Io.fromBufferAttribute(u,p),Dd(Io,p,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Dd(s,e,t,n,i,r,a){let o=oh.distanceSqToPoint(s);if(o<t){let c=new L;oh.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var la=class extends Vt{constructor(e=[],t=Es,n,i,r,a,o,c,l,h){super(e,t,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ui=class extends Vt{constructor(e,t,n,i,r,a,o,c,l){super(e,t,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Di=class extends Vt{constructor(e,t,n=$n,i,r,a,o=Bt,c=Bt,l,h=Pi,u=1){if(h!==Pi&&h!==Gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ha=class extends Di{constructor(e,t=$n,n=Es,i,r,a=Bt,o=Bt,c,l=Pi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ua=class extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},di=class s extends bt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(u,2));function p(x,g,m,b,y,_,T,w,v,S,C){let R=_/v,F=T/S,B=_/2,W=T/2,D=w/2,U=v+1,q=S+1,z=0,te=0,H=new L;for(let Z=0;Z<q;Z++){let J=Z*F-W;for(let we=0;we<U;we++){let Ne=we*R-B;H[x]=Ne*b,H[g]=J*y,H[m]=D,l.push(H.x,H.y,H.z),H[x]=0,H[g]=0,H[m]=w>0?1:-1,h.push(H.x,H.y,H.z),u.push(we/v),u.push(1-Z/S),z+=1}}for(let Z=0;Z<S;Z++)for(let J=0;J<v;J++){let we=d+J+U*Z,Ne=d+J+U*(Z+1),X=d+(J+1)+U*(Z+1),ge=d+(J+1)+U*Z;c.push(we,Ne,ge),c.push(Ne,X,ge),te+=6}o.addGroup(f,te,C),f+=te,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var da=class s extends bt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new L,h=new le;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ye(a,3)),this.setAttribute("normal",new Ye(o,3)),this.setAttribute("uv",new Ye(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},dr=class s extends bt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],g=n/2,m=0;b(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ye(u,3)),this.setAttribute("normal",new Ye(d,3)),this.setAttribute("uv",new Ye(f,2));function b(){let _=new L,T=new L,w=0,v=(t-e)/n;for(let S=0;S<=r;S++){let C=[],R=S/r,F=R*(t-e)+e;for(let B=0;B<=i;B++){let W=B/i,D=W*c+o,U=Math.sin(D),q=Math.cos(D);T.x=F*U,T.y=-R*n+g,T.z=F*q,u.push(T.x,T.y,T.z),_.set(U,v,q).normalize(),d.push(_.x,_.y,_.z),f.push(W,1-R),C.push(p++)}x.push(C)}for(let S=0;S<i;S++)for(let C=0;C<r;C++){let R=x[C][S],F=x[C+1][S],B=x[C+1][S+1],W=x[C][S+1];(e>0||C!==0)&&(h.push(R,F,W),w+=3),(t>0||C!==r-1)&&(h.push(F,B,W),w+=3)}l.addGroup(m,w,0),m+=w}function y(_){let T=p,w=new le,v=new L,S=0,C=_===!0?e:t,R=_===!0?1:-1;for(let B=1;B<=i;B++)u.push(0,g*R,0),d.push(0,R,0),f.push(.5,.5),p++;let F=p;for(let B=0;B<=i;B++){let D=B/i*c+o,U=Math.cos(D),q=Math.sin(D);v.x=C*q,v.y=g*R,v.z=C*U,u.push(v.x,v.y,v.z),d.push(0,R,0),w.x=U*.5+.5,w.y=q*.5*R+.5,f.push(w.x,w.y),p++}for(let B=0;B<i;B++){let W=T+B,D=F+B;_===!0?h.push(D,D+1,W):h.push(D+1,D,W),S+=3}l.addGroup(m,S,_===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var fa=class s extends bt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),l(n),h(),this.setAttribute("position",new Ye(r,3)),this.setAttribute("normal",new Ye(r.slice(),3)),this.setAttribute("uv",new Ye(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let y=new L,_=new L,T=new L;for(let w=0;w<t.length;w+=3)f(t[w+0],y),f(t[w+1],_),f(t[w+2],T),c(y,_,T,b)}function c(b,y,_,T){let w=T+1,v=[];for(let S=0;S<=w;S++){v[S]=[];let C=b.clone().lerp(_,S/w),R=y.clone().lerp(_,S/w),F=w-S;for(let B=0;B<=F;B++)B===0&&S===w?v[S][B]=C:v[S][B]=C.clone().lerp(R,B/F)}for(let S=0;S<w;S++)for(let C=0;C<2*(w-S)-1;C++){let R=Math.floor(C/2);C%2===0?(d(v[S][R+1]),d(v[S+1][R]),d(v[S][R])):(d(v[S][R+1]),d(v[S+1][R+1]),d(v[S+1][R]))}}function l(b){let y=new L;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(b),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let b=new L;for(let y=0;y<r.length;y+=3){b.x=r[y+0],b.y=r[y+1],b.z=r[y+2];let _=g(b)/2/Math.PI+.5,T=m(b)/Math.PI+.5;a.push(_,1-T)}p(),u()}function u(){for(let b=0;b<a.length;b+=6){let y=a[b+0],_=a[b+2],T=a[b+4],w=Math.max(y,_,T),v=Math.min(y,_,T);w>.9&&v<.1&&(y<.2&&(a[b+0]+=1),_<.2&&(a[b+2]+=1),T<.2&&(a[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function f(b,y){let _=b*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function p(){let b=new L,y=new L,_=new L,T=new L,w=new le,v=new le,S=new le;for(let C=0,R=0;C<r.length;C+=9,R+=6){b.set(r[C+0],r[C+1],r[C+2]),y.set(r[C+3],r[C+4],r[C+5]),_.set(r[C+6],r[C+7],r[C+8]),w.set(a[R+0],a[R+1]),v.set(a[R+2],a[R+3]),S.set(a[R+4],a[R+5]),T.copy(b).add(y).add(_).divideScalar(3);let F=g(T);x(w,R+0,b,F),x(v,R+2,y,F),x(S,R+4,_,F)}}function x(b,y,_,T){T<0&&b.x===1&&(a[y]=b.x-1),_.x===0&&_.z===0&&(a[y]=T/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}};var Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),c=t||(a.isVector2?new le:new L);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,i=[],r=[],a=[],o=new L,c=new Ke;for(let f=0;f<=e;f++){let p=f/e;i[f]=this.getTangentAt(p,new L)}r[0]=new L,a[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ft(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,p))}a[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(ft(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(i[p],f*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},fr=class extends Dn{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new le){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Yo=class extends fr{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Xh(){let s=0,e=0,t=0,n=0;function i(r,a,o,c){s=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var Fd=new L,Nd=new L,Zl=new Xh,$l=new Xh,Ql=new Xh,es=class extends Dn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new L){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%r]:(Nd.subVectors(i[0],i[1]).add(i[0]),l=Nd);let u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Fd.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Fd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Zl.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,p,x,g),$l.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,p,x,g),Ql.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Zl.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),$l.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Ql.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Zl.calc(c),$l.calc(c),Ql.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new L().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ud(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,c=s*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*s+t}function Fm(s,e){let t=1-s;return t*t*e}function Nm(s,e){return 2*(1-s)*s*e}function Um(s,e){return s*s*e}function Yr(s,e,t,n){return Fm(s,e)+Nm(s,t)+Um(s,n)}function Om(s,e){let t=1-s;return t*t*t*e}function Bm(s,e){let t=1-s;return 3*t*t*s*e}function km(s,e){return 3*(1-s)*s*s*e}function zm(s,e){return s*s*s*e}function Zr(s,e,t,n,i){return Om(s,e)+Bm(s,t)+km(s,n)+zm(s,i)}var pa=class extends Dn{constructor(e=new le,t=new le,n=new le,i=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new le){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zr(e,i.x,r.x,a.x,o.x),Zr(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zo=class extends Dn{constructor(e=new L,t=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zr(e,i.x,r.x,a.x,o.x),Zr(e,i.y,r.y,a.y,o.y),Zr(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ma=class extends Dn{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$o=class extends Dn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ga=class extends Dn{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Yr(e,i.x,r.x,a.x),Yr(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ba=class extends Dn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Yr(e,i.x,r.x,a.x),Yr(e,i.y,r.y,a.y),Yr(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends Dn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Ud(o,c.x,l.x,h.x,u.x),Ud(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new le().fromArray(i))}return this}},Qo=Object.freeze({__proto__:null,ArcCurve:Yo,CatmullRomCurve3:es,CubicBezierCurve:pa,CubicBezierCurve3:Zo,EllipseCurve:fr,LineCurve:ma,LineCurve3:$o,QuadraticBezierCurve:ga,QuadraticBezierCurve3:ba,SplineCurve:xa}),ec=class extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Qo[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},_a=class extends ec{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ma(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new ga(this.currentPoint.clone(),new le(e,t),new le(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new pa(this.currentPoint.clone(),new le(e,t),new le(n,i),new le(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new xa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,a,o,c),this}absellipse(e,t,n,i,r,a,o,c){let l=new fr(e,t,n,i,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},zn=class extends _a{constructor(e){super(e),this.uuid=ei(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new _a().fromJSON(i))}return this}};function Gm(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Pf(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Xm(s,e,r,t)),s.length>80*t){o=s[0],c=s[1];let h=o,u=c;for(let d=t;d<i;d+=t){let f=s[d],p=s[d+1];f<o&&(o=f),p<c&&(c=p),f>h&&(h=f),p>u&&(u=p)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return va(r,a,t,o,c,l,0),a}function Pf(s,e,t,n,i){let r;if(i===i0(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=Od(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Od(a/n|0,s[a],s[a+1],r);return r&&pr(r,r.next)&&(Ma(r),r=r.next),r}function vs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(pr(t,t.next)||Ot(t.prev,t,t.next)===0)){if(Ma(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function va(s,e,t,n,i,r,a){if(!s)return;!a&&r&&Zm(s,n,i,r);let o=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?Vm(s,n,i,r):Hm(s)){e.push(c.i,s.i,l.i),Ma(s),s=l.next,o=l.next;continue}if(s=l,s===o){a?a===1?(s=Wm(vs(s),e),va(s,e,t,n,i,r,2)):a===2&&qm(s,e,t,n,i,r):va(vs(s),e,t,n,i,r,1);break}}}function Hm(s){let e=s.prev,t=s,n=s.next;if(Ot(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(i,r,a),u=Math.min(o,c,l),d=Math.max(i,r,a),f=Math.max(o,c,l),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Xr(i,o,r,c,a,l,p.x,p.y)&&Ot(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Vm(s,e,t,n){let i=s.prev,r=s,a=s.next;if(Ot(i,r,a)>=0)return!1;let o=i.x,c=r.x,l=a.x,h=i.y,u=r.y,d=a.y,f=Math.min(o,c,l),p=Math.min(h,u,d),x=Math.max(o,c,l),g=Math.max(h,u,d),m=ch(f,p,e,t,n),b=ch(x,g,e,t,n),y=s.prevZ,_=s.nextZ;for(;y&&y.z>=m&&_&&_.z<=b;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==i&&y!==a&&Xr(o,h,c,u,l,d,y.x,y.y)&&Ot(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==i&&_!==a&&Xr(o,h,c,u,l,d,_.x,_.y)&&Ot(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==i&&y!==a&&Xr(o,h,c,u,l,d,y.x,y.y)&&Ot(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=b;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==i&&_!==a&&Xr(o,h,c,u,l,d,_.x,_.y)&&Ot(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Wm(s,e){let t=s;do{let n=t.prev,i=t.next.next;!pr(n,i)&&Ff(n,t,t.next,i)&&ya(n,i)&&ya(i,n)&&(e.push(n.i,t.i,i.i),Ma(t),Ma(t.next),t=s=i),t=t.next}while(t!==s);return vs(t)}function qm(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&e0(a,o)){let c=Nf(a,o);a=vs(a,a.next),c=vs(c,c.next),va(a,e,t,n,i,r,0),va(c,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Xm(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:s.length,l=Pf(s,o,c,n,!1);l===l.next&&(l.steiner=!0),i.push(Qm(l))}i.sort(jm);for(let r=0;r<i.length;r++)t=Km(i[r],t);return t}function jm(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Km(s,e){let t=Jm(s,e);if(!t)return e;let n=Nf(t,s);return vs(n,n.next),vs(t,t.next)}function Jm(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(pr(s,t))return t;do{if(pr(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Df(i<l?n:r,i,c,l,i<l?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);ya(t,s)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Ym(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Ym(s,e){return Ot(s.prev,s,e.prev)<0&&Ot(e.next,s,s.next)<0}function Zm(s,e,t,n){let i=s;do i.z===0&&(i.z=ch(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,$m(i)}function $m(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function ch(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Qm(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Df(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function Xr(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&Df(s,e,t,n,i,r,a,o)}function e0(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!t0(s,e)&&(ya(s,e)&&ya(e,s)&&n0(s,e)&&(Ot(s.prev,s,e.prev)||Ot(s,e.prev,e))||pr(s,e)&&Ot(s.prev,s,s.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function pr(s,e){return s.x===e.x&&s.y===e.y}function Ff(s,e,t,n){let i=Po(Ot(s,e,t)),r=Po(Ot(s,e,n)),a=Po(Ot(t,n,s)),o=Po(Ot(t,n,e));return!!(i!==r&&a!==o||i===0&&Lo(s,t,e)||r===0&&Lo(s,n,e)||a===0&&Lo(t,s,n)||o===0&&Lo(t,e,n))}function Lo(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Po(s){return s>0?1:s<0?-1:0}function t0(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Ff(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function ya(s,e){return Ot(s.prev,s,s.next)<0?Ot(s,e,s.next)>=0&&Ot(s,s.prev,e)>=0:Ot(s,e,s.prev)<0||Ot(s,s.next,e)<0}function n0(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Nf(s,e){let t=lh(s.i,s.x,s.y),n=lh(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Od(s,e,t,n){let i=lh(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ma(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function lh(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function i0(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var hh=class{static triangulate(e,t,n=2){return Gm(e,t,n)}},ai=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Bd(e),kd(n,e);let a=e.length;t.forEach(Bd);for(let c=0;c<t.length;c++)i.push(a),a+=t[c].length,kd(n,t[c]);let o=hh.triangulate(n,i);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Bd(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function kd(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var ts=class s extends bt{constructor(e=new zn([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Ye(i,3)),this.setAttribute("uv",new Ye(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:s0,y,_=!1,T,w,v,S;if(m){y=m.getSpacedPoints(h),_=!0,d=!1;let ae=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(h,ae),w=new L,v=new L,S=new L}d||(g=0,f=0,p=0,x=0);let C=o.extractPoints(l),R=C.shape,F=C.holes;if(!ai.isClockWise(R)){R=R.reverse();for(let ae=0,ve=F.length;ae<ve;ae++){let be=F[ae];ai.isClockWise(be)&&(F[ae]=be.reverse())}}function W(ae){let be=10000000000000001e-36,Pe=ae[0];for(let ye=1;ye<=ae.length;ye++){let nt=ye%ae.length,He=ae[nt],O=He.x-Pe.x,ie=He.y-Pe.y,ce=O*O+ie*ie,I=Math.max(Math.abs(He.x),Math.abs(He.y),Math.abs(Pe.x),Math.abs(Pe.y)),Ze=be*I*I;if(ce<=Ze){ae.splice(nt,1),ye--;continue}Pe=He}}W(R),F.forEach(W);let D=F.length,U=R;for(let ae=0;ae<D;ae++){let ve=F[ae];R=R.concat(ve)}function q(ae,ve,be){return ve||Qe("ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(ve,be)}let z=R.length;function te(ae,ve,be){let Pe,ye,nt,He=ae.x-ve.x,O=ae.y-ve.y,ie=be.x-ae.x,ce=be.y-ae.y,I=He*He+O*O,Ze=He*ce-O*ie;if(Math.abs(Ze)>Number.EPSILON){let xe=Math.sqrt(I),Me=Math.sqrt(ie*ie+ce*ce),$=ve.x-O/xe,qe=ve.y+He/xe,Te=be.x-ce/Me,Ie=be.y+ie/Me,E=((Te-$)*ce-(Ie-qe)*ie)/(He*ce-O*ie);Pe=$+He*E-ae.x,ye=qe+O*E-ae.y;let M=Pe*Pe+ye*ye;if(M<=2)return new le(Pe,ye);nt=Math.sqrt(M/2)}else{let xe=!1;He>Number.EPSILON?ie>Number.EPSILON&&(xe=!0):He<-Number.EPSILON?ie<-Number.EPSILON&&(xe=!0):Math.sign(O)===Math.sign(ce)&&(xe=!0),xe?(Pe=-O,ye=He,nt=Math.sqrt(I)):(Pe=He,ye=O,nt=Math.sqrt(I/2))}return new le(Pe/nt,ye/nt)}let H=[];for(let ae=0,ve=U.length,be=ve-1,Pe=ae+1;ae<ve;ae++,be++,Pe++)be===ve&&(be=0),Pe===ve&&(Pe=0),H[ae]=te(U[ae],U[be],U[Pe]);let Z=[],J,we=H.concat();for(let ae=0,ve=D;ae<ve;ae++){let be=F[ae];J=[];for(let Pe=0,ye=be.length,nt=ye-1,He=Pe+1;Pe<ye;Pe++,nt++,He++)nt===ye&&(nt=0),He===ye&&(He=0),J[Pe]=te(be[Pe],be[nt],be[He]);Z.push(J),we=we.concat(J)}let Ne;if(g===0)Ne=ai.triangulateShape(U,F);else{let ae=[],ve=[];for(let be=0;be<g;be++){let Pe=be/g,ye=f*Math.cos(Pe*Math.PI/2),nt=p*Math.sin(Pe*Math.PI/2)+x;for(let He=0,O=U.length;He<O;He++){let ie=q(U[He],H[He],nt);Xe(ie.x,ie.y,-ye),Pe===0&&ae.push(ie)}for(let He=0,O=D;He<O;He++){let ie=F[He];J=Z[He];let ce=[];for(let I=0,Ze=ie.length;I<Ze;I++){let xe=q(ie[I],J[I],nt);Xe(xe.x,xe.y,-ye),Pe===0&&ce.push(xe)}Pe===0&&ve.push(ce)}}Ne=ai.triangulateShape(ae,ve)}let X=Ne.length,ge=p+x;for(let ae=0;ae<z;ae++){let ve=d?q(R[ae],we[ae],ge):R[ae];_?(v.copy(T.normals[0]).multiplyScalar(ve.x),w.copy(T.binormals[0]).multiplyScalar(ve.y),S.copy(y[0]).add(v).add(w),Xe(S.x,S.y,S.z)):Xe(ve.x,ve.y,0)}for(let ae=1;ae<=h;ae++)for(let ve=0;ve<z;ve++){let be=d?q(R[ve],we[ve],ge):R[ve];_?(v.copy(T.normals[ae]).multiplyScalar(be.x),w.copy(T.binormals[ae]).multiplyScalar(be.y),S.copy(y[ae]).add(v).add(w),Xe(S.x,S.y,S.z)):Xe(be.x,be.y,u/h*ae)}for(let ae=g-1;ae>=0;ae--){let ve=ae/g,be=f*Math.cos(ve*Math.PI/2),Pe=p*Math.sin(ve*Math.PI/2)+x;for(let ye=0,nt=U.length;ye<nt;ye++){let He=q(U[ye],H[ye],Pe);Xe(He.x,He.y,u+be)}for(let ye=0,nt=F.length;ye<nt;ye++){let He=F[ye];J=Z[ye];for(let O=0,ie=He.length;O<ie;O++){let ce=q(He[O],J[O],Pe);_?Xe(ce.x,ce.y+y[h-1].y,y[h-1].x+be):Xe(ce.x,ce.y,u+be)}}}Fe(),ke();function Fe(){let ae=i.length/3;if(d){let ve=0,be=z*ve;for(let Pe=0;Pe<X;Pe++){let ye=Ne[Pe];vt(ye[2]+be,ye[1]+be,ye[0]+be)}ve=h+g*2,be=z*ve;for(let Pe=0;Pe<X;Pe++){let ye=Ne[Pe];vt(ye[0]+be,ye[1]+be,ye[2]+be)}}else{for(let ve=0;ve<X;ve++){let be=Ne[ve];vt(be[2],be[1],be[0])}for(let ve=0;ve<X;ve++){let be=Ne[ve];vt(be[0]+z*h,be[1]+z*h,be[2]+z*h)}}n.addGroup(ae,i.length/3-ae,0)}function ke(){let ae=i.length/3,ve=0;Ee(U,ve),ve+=U.length;for(let be=0,Pe=F.length;be<Pe;be++){let ye=F[be];Ee(ye,ve),ve+=ye.length}n.addGroup(ae,i.length/3-ae,1)}function Ee(ae,ve){let be=ae.length;for(;--be>=0;){let Pe=be,ye=be-1;ye<0&&(ye=ae.length-1);for(let nt=0,He=h+g*2;nt<He;nt++){let O=z*nt,ie=z*(nt+1),ce=ve+Pe+O,I=ve+ye+O,Ze=ve+ye+ie,xe=ve+Pe+ie;Je(ce,I,Ze,xe)}}}function Xe(ae,ve,be){c.push(ae),c.push(ve),c.push(be)}function vt(ae,ve,be){ot(ae),ot(ve),ot(be);let Pe=i.length/3,ye=b.generateTopUV(n,i,Pe-3,Pe-2,Pe-1);lt(ye[0]),lt(ye[1]),lt(ye[2])}function Je(ae,ve,be,Pe){ot(ae),ot(ve),ot(Pe),ot(ve),ot(be),ot(Pe);let ye=i.length/3,nt=b.generateSideWallUV(n,i,ye-6,ye-3,ye-2,ye-1);lt(nt[0]),lt(nt[1]),lt(nt[3]),lt(nt[1]),lt(nt[2]),lt(nt[3])}function ot(ae){i.push(c[ae*3+0]),i.push(c[ae*3+1]),i.push(c[ae*3+2])}function lt(ae){r.push(ae.x),r.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return r0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Qo[i.type]().fromJSON(i)),new s(n,e.options)}},s0={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new le(r,a),new le(o,c),new le(l,h)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],p=e[i*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new le(a,1-c),new le(l,1-u),new le(d,1-p),new le(x,1-m)]:[new le(o,1-c),new le(h,1-u),new le(f,1-p),new le(g,1-m)]}};function r0(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var mr=class s extends fa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Sa=class s extends fa{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Fi=class s extends bt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=e/o,d=t/c,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let b=m*d-a;for(let y=0;y<l;y++){let _=y*u-r;p.push(_,-b,0),x.push(0,0,1),g.push(y/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let b=0;b<o;b++){let y=b+l*m,_=b+l*(m+1),T=b+1+l*(m+1),w=b+1+l*m;f.push(y,_,w),f.push(_,T,w)}this.setIndex(f),this.setAttribute("position",new Ye(p,3)),this.setAttribute("normal",new Ye(x,3)),this.setAttribute("uv",new Ye(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ta=class s extends bt{constructor(e=new zn([new le(0,.5),new le(-.5,-.5),new le(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ye(i,3)),this.setAttribute("normal",new Ye(r,3)),this.setAttribute("uv",new Ye(a,2));function l(h){let u=i.length/3,d=h.extractPoints(t),f=d.shape,p=d.holes;ai.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){let b=p[g];ai.isClockWise(b)===!0&&(p[g]=b.reverse())}let x=ai.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){let b=p[g];f=f.concat(b)}for(let g=0,m=f.length;g<m;g++){let b=f[g];i.push(b.x,b.y,0),r.push(0,0,1),a.push(b.x,b.y)}for(let g=0,m=x.length;g<m;g++){let b=x[g],y=b[0]+u,_=b[1]+u,T=b[2]+u;n.push(y,_,T),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return a0(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new s(n,e.curveSegments)}};function a0(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var Ni=class s extends bt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new L,d=new L,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let b=[],y=m/n,_=a+y*o,T=e*Math.cos(_),w=Math.sqrt(e*e-T*T),v=0;m===0&&a===0?v=.5/t:m===n&&c===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){let C=S/t,R=i+C*r;u.x=-w*Math.cos(R),u.y=T,u.z=w*Math.sin(R),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(C+v,1-y),b.push(l++)}h.push(b)}for(let m=0;m<n;m++)for(let b=0;b<t;b++){let y=h[m][b+1],_=h[m][b],T=h[m+1][b],w=h[m+1][b+1];(m!==0||a>0)&&f.push(y,_,w),(m!==n-1||c<Math.PI)&&f.push(_,T,w)}this.setIndex(f),this.setAttribute("position",new Ye(p,3)),this.setAttribute("normal",new Ye(x,3)),this.setAttribute("uv",new Ye(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Aa=class s extends bt{constructor(e=new ba(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,c=new L,l=new le,h=new L,u=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Ye(u,3)),this.setAttribute("normal",new Ye(d,3)),this.setAttribute("uv",new Ye(f,2));function x(){for(let y=0;y<t;y++)g(y);g(r===!1?t:0),b(),m()}function g(y){h=e.getPointAt(y/t,h);let _=a.normals[y],T=a.binormals[y];for(let w=0;w<=i;w++){let v=w/i*Math.PI*2,S=Math.sin(v),C=-Math.cos(v);c.x=C*_.x+S*T.x,c.y=C*_.y+S*T.y,c.z=C*_.z+S*T.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function m(){for(let y=1;y<=t;y++)for(let _=1;_<=i;_++){let T=(i+1)*(y-1)+(_-1),w=(i+1)*y+(_-1),v=(i+1)*y+_,S=(i+1)*(y-1)+_;p.push(T,w,S),p.push(w,v,S)}}function b(){for(let y=0;y<=t;y++)for(let _=0;_<=i;_++)l.x=y/t,l.y=_/i,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Qo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Is(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(zd(i))i.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(zd(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function hn(s){let e={};for(let t=0;t<s.length;t++){let n=Is(s[t]);for(let i in n)e[i]=n[i]}return e}function zd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function o0(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function jh(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var Uf={clone:Is,merge:hn},c0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,l0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends mn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=c0,this.fragmentShader=l0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Is(e.uniforms),this.uniformsGroups=o0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Be().setHex(i.value);break;case"v2":this.uniforms[n].value=new le().fromArray(i.value);break;case"v3":this.uniforms[n].value=new L().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Tt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new it().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ke().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},tc=class extends ln{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},gn=class extends mn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wa,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bn=class extends gn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ft(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return fs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){fs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var wa=class extends mn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wa,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=pc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nc=class extends mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_f,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ic=class extends mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Zi(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function jr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function h0(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Gd(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)i[a++]=s[o+c]}return i}function u0(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var fi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sc=class extends fi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sh,endingEnd:sh}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case rh:r=e,o=2*t-n;break;case ah:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case rh:a=e,c=2*n-t;break;case ah:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,b=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,y=(-1-f)*g+(1.5+f)*x+.5*p,_=f*g-f*x;for(let T=0;T!==o;++T)r[T]=m*a[h+T]+b*a[l+T]+y*a[c+T]+_*a[u+T];return r}},rc=class extends fi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},ac=class extends fi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},oc=class extends fi{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(i-t),x=1-p;for(let g=0;g!==o;++g)r[g]=a[l+g]*x+a[c+g]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let x=a[l+p],g=a[c+p],m=f*d+p*2,b=u[m],y=u[m+1],_=e*d+p*2,T=h[_],w=h[_+1],v=f0(n,t,b,T,i);r[p]=Of(v,x,y,w,g)}return r}};function Of(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function d0(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function f0(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=Of(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let c=d0(r,e,t,n,i);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var yn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zi(t,this.TimeBufferType),this.values=Zi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Zi(e.times,Array),values:Zi(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),jr(e.settings)&&(n.settings={inTangents:Zi(e.settings.inTangents,Array),outTangents:Zi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new oc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ps:t=this.InterpolantFactoryMethodDiscrete;break;case ms:t=this.InterpolantFactoryMethodLinear;break;case No:t=this.InterpolantFactoryMethodSmooth;break;case ih:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return We("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ps;case this.InterpolantFactoryMethodLinear:return ms;case this.InterpolantFactoryMethodSmooth:return No;case this.InterpolantFactoryMethodBezier:return ih}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;jr(this.settings)&&(Hd(this.settings.inTangents,e),Hd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;jr(this.settings)&&(Vd(this.settings.inTangents,e),Vd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Qe("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Qe("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&Zp(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){Qe("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===No,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(i)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[d+p]||x!==t[f+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,jr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Hd(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Vd(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=ms;var Ui=class extends yn{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=ps;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Ea=class extends yn{constructor(e,t,n,i){super(e,t,n,i)}};Ea.prototype.ValueTypeName="color";var Oi=class extends yn{constructor(e,t,n,i){super(e,t,n,i)}};Oi.prototype.ValueTypeName="number";var cc=class extends fi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)Xt.slerpFlat(r,0,a,l-o,a,l,c);return r}},pi=class extends yn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new cc(this.times,this.values,this.getValueSize(),e)}};pi.prototype.ValueTypeName="quaternion";pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends yn{constructor(e,t,n){super(e,t,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=ps;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends yn{constructor(e,t,n,i){super(e,t,n,i)}};ki.prototype.ValueTypeName="vector";var gr=class{constructor(e="",t=-1,n=[],i=xf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ei(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(m0(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(yn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=h0(c);c=Gd(c,1,h),l=Gd(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Oi(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function p0(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Oi;case"vector":case"vector2":case"vector3":case"vector4":return ki;case"color":return Ea;case"quaternion":return pi;case"bool":case"boolean":return Ui;case"string":return Bi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function m0(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=p0(s.type);if(s.times===void 0){let n=[],i=[];u0(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),jr(s.settings)&&(t.settings={inTangents:Zi(s.settings.inTangents,Float32Array),outTangents:Zi(s.settings.outTangents,Float32Array)}),t}var oi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Wd(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Wd(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Wd(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var lc=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bf=new lc,mi=class{constructor(e){this.manager=e!==void 0?e:Bf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};mi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ii={},uh=class extends Error{constructor(e,t){super(e),this.response=t}},br=class extends mi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=oi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ii[e]!==void 0){Ii[e].push({onLoad:t,onProgress:n,onError:i});return}Ii[e]=[],Ii[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&We("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ii[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,g=new ReadableStream({start(m){b();function b(){u.read().then(({done:y,value:_})=>{if(y)m.close();else{x+=_.byteLength;let T=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let w=0,v=h.length;w<v;w++){let S=h[w];S.onProgress&&S.onProgress(T)}m.enqueue(_),b()}},y=>{m.error(y)})}}});return new Response(g)}else throw new uh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(p=>f.decode(p))}}}).then(l=>{oi.add(`file:${e}`,l);let h=Ii[e];delete Ii[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Ii[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ii[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ys=new WeakMap,hc=class extends mi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=oi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Ys.get(a);u===void 0&&(u=[],Ys.set(a,u)),u.push({onLoad:t,onError:i})}return a}let o=ir("img");function c(){h(),t&&t(this);let u=Ys.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Ys.delete(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),oi.remove(`image:${e}`);let d=Ys.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}Ys.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),oi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ra=class extends mi{constructor(e){super(e)}load(e,t,n,i){let r=new Vt,a=new hc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},ys=class extends Nt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ca=class extends ys{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},eh=new Ke,qd=new L,Xd=new L,xr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;qd.setFromMatrixPosition(e.matrixWorld),t.position.copy(qd),Xd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){eh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(eh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,c=i?i.x/r.x:0,l=i?i.y/r.y:0;e.coordinateSystem===nr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(eh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Do=new L,Fo=new Xt,ri=new L,Ia=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Do,Fo,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Do,Fo,ri.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Do,Fo,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Do,Fo,ri.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Yi=new L,jd=new le,Kd=new le,Jt=class extends Ia{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Kr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gs*2*Math.atan(Math.tan(Kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,jd,Kd),t.subVectors(Kd,jd)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Kr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},dh=class extends xr{constructor(){super(new Jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=gs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},La=class extends ys{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new dh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},fh=class extends xr{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0}},Pa=class extends ys{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new fh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ms=class extends Ia{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ph=class extends xr{constructor(){super(new Ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ss=class extends ys{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new ph}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var zi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Da=class extends bt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var th=new WeakMap,Fa=class extends mi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&We("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&We("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=oi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{th.has(a)===!0?(i&&i(th.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return oi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),th.set(c,l),oi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});oi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Zs=-90,$s=1,_r=class extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Jt(Zs,$s,e,t);i.layers=this.layers,this.add(i);let r=new Jt(Zs,$s,e,t);r.layers=this.layers,this.add(r);let a=new Jt(Zs,$s,e,t);a.layers=this.layers,this.add(a);let o=new Jt(Zs,$s,e,t);o.layers=this.layers,this.add(o);let c=new Jt(Zs,$s,e,t);c.layers=this.layers,this.add(c);let l=new Jt(Zs,$s,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===kn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},uc=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Kh="\\[\\]\\.:\\/",g0=new RegExp("["+Kh+"]","g"),Jh="[^"+Kh+"]",b0="[^"+Kh.replace("\\.","")+"]",x0=/((?:WC+[\/:])*)/.source.replace("WC",Jh),_0=/(WCOD+)?/.source.replace("WCOD",b0),v0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jh),y0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jh),M0=new RegExp("^"+x0+_0+v0+y0+"$"),S0=["material","materials","bones","map"],mh=class{constructor(e,t,n){let i=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(g0,"")}static parseTrackName(e){let t=M0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);S0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=mh;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $_=new Float32Array(1);var gh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};function Yh(s,e,t,n){let i=T0(n);switch(t){case Dh:return s*e;case Ar:return s*e/i.components*i.byteLength;case yc:return s*e/i.components*i.byteLength;case ns:return s*e*2/i.components*i.byteLength;case Mc:return s*e*2/i.components*i.byteLength;case Fh:return s*e*3/i.components*i.byteLength;case Hn:return s*e*4/i.components*i.byteLength;case Sc:return s*e*4/i.components*i.byteLength;case Oa:case Ba:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ka:case za:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ac:case Ec:return Math.max(s,16)*Math.max(e,8)/4;case Tc:case wc:return Math.max(s,8)*Math.max(e,8)/2;case Rc:case Cc:case Lc:case Pc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ic:case Ga:case Dc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Nc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case kc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case zc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Gc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Hc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Wc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case qc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Xc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case jc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Kc:case Jc:case Yc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Zc:case $c:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ha:case Qc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function T0(s){switch(s){case Mn:case Ch:return{byteLength:1,components:1};case Tr:case Ih:case Qn:return{byteLength:2,components:1};case _c:case vc:return{byteLength:2,components:4};case $n:case xc:case xn:return{byteLength:4,components:1};case Lh:case Ph:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ap(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function R0(s){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var C0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,I0=`#ifdef USE_ALPHAHASH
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
#endif`,L0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,P0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,D0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,F0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,N0=`#ifdef USE_AOMAP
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
#endif`,U0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O0=`#ifdef USE_BATCHING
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
#endif`,B0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,k0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,z0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,G0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,H0=`#ifdef USE_IRIDESCENCE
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
#endif`,V0=`#ifdef USE_BUMPMAP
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
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,K0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,J0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$0=`#define PI 3.141592653589793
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
} // validated`,Q0=`vec3 transformedNormal = objectNormal;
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
#endif`,eg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ng=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ig=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sg="gl_FragColor = linearToOutputTexel( gl_FragColor );",rg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ag=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cg=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mg=`#ifdef USE_GRADIENTMAP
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
}`,gg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_g=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,vg=`#ifdef USE_ENVMAP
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
#endif`,yg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ag=`PhysicalMaterial material;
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
#endif`,wg=`uniform sampler2D dfgLUT;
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
}`,Eg=`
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
#endif`,Rg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ig=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ng=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ug=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Og=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bg=`#if defined( USE_POINTS_UV )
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
#endif`,kg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wg=`#ifdef USE_MORPHTARGETS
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
#endif`,qg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zg=`#ifdef USE_NORMALMAP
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
#endif`,$g=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,eb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ib=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ab=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ob=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ub=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,db=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fb=`float getShadowMask() {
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
}`,pb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mb=`#ifdef USE_SKINNING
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
#endif`,gb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bb=`#ifdef USE_SKINNING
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
#endif`,xb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_b=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mb=`#ifdef USE_TRANSMISSION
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
#endif`,Sb=`#ifdef USE_TRANSMISSION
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
#endif`,Tb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ab=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cb=`uniform sampler2D t2D;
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
}`,Ib=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lb=`uniform float backgroundBlurriness;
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
}`,Pb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Db=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fb=`#include <common>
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
}`,Nb=`#if DEPTH_PACKING == 3200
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
}`,Ub=`#define DISTANCE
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
}`,Ob=`#define DISTANCE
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
}`,Bb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zb=`uniform float scale;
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
}`,Gb=`uniform vec3 diffuse;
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
}`,Hb=`#include <common>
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
}`,Vb=`uniform vec3 diffuse;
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
}`,Wb=`#define LAMBERT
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
}`,qb=`#define LAMBERT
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
}`,Xb=`#define MATCAP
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
}`,jb=`#define MATCAP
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
}`,Kb=`#define NORMAL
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
}`,Jb=`#define NORMAL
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
}`,Yb=`#define PHONG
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
}`,Zb=`#define PHONG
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
}`,$b=`#define STANDARD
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
}`,Qb=`#define STANDARD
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
}`,e1=`#define TOON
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
}`,t1=`#define TOON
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
}`,n1=`uniform float size;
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
}`,i1=`uniform vec3 diffuse;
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
}`,s1=`#include <common>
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
}`,r1=`uniform vec3 color;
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
}`,a1=`uniform float rotation;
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
}`,o1=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:C0,alphahash_pars_fragment:I0,alphamap_fragment:L0,alphamap_pars_fragment:P0,alphatest_fragment:D0,alphatest_pars_fragment:F0,aomap_fragment:N0,aomap_pars_fragment:U0,batching_pars_vertex:O0,batching_vertex:B0,begin_vertex:k0,beginnormal_vertex:z0,bsdfs:G0,iridescence_fragment:H0,bumpmap_pars_fragment:V0,clipping_planes_fragment:W0,clipping_planes_pars_fragment:q0,clipping_planes_pars_vertex:X0,clipping_planes_vertex:j0,color_fragment:K0,color_pars_fragment:J0,color_pars_vertex:Y0,color_vertex:Z0,common:$0,defaultnormal_vertex:Q0,displacementmap_pars_vertex:eg,displacementmap_vertex:tg,emissivemap_fragment:ng,emissivemap_pars_fragment:ig,colorspace_fragment:sg,colorspace_pars_fragment:rg,envmap_fragment:ag,envmap_common_pars_fragment:og,envmap_pars_fragment:cg,envmap_pars_vertex:lg,envmap_physical_pars_fragment:vg,envmap_vertex:hg,fog_vertex:ug,fog_pars_vertex:dg,fog_fragment:fg,fog_pars_fragment:pg,gradientmap_pars_fragment:mg,lightmap_pars_fragment:gg,lights_lambert_fragment:bg,lights_lambert_pars_fragment:xg,lights_pars_begin:_g,lights_toon_fragment:yg,lights_toon_pars_fragment:Mg,lights_phong_fragment:Sg,lights_phong_pars_fragment:Tg,lights_physical_fragment:Ag,lights_physical_pars_fragment:wg,lights_fragment_begin:Eg,lights_fragment_maps:Rg,lights_fragment_end:Cg,lightprobes_pars_fragment:Ig,logdepthbuf_fragment:Lg,logdepthbuf_pars_fragment:Pg,logdepthbuf_pars_vertex:Dg,logdepthbuf_vertex:Fg,map_fragment:Ng,map_pars_fragment:Ug,map_particle_fragment:Og,map_particle_pars_fragment:Bg,metalnessmap_fragment:kg,metalnessmap_pars_fragment:zg,morphinstance_vertex:Gg,morphcolor_vertex:Hg,morphnormal_vertex:Vg,morphtarget_pars_vertex:Wg,morphtarget_vertex:qg,normal_fragment_begin:Xg,normal_fragment_maps:jg,normal_pars_fragment:Kg,normal_pars_vertex:Jg,normal_vertex:Yg,normalmap_pars_fragment:Zg,clearcoat_normal_fragment_begin:$g,clearcoat_normal_fragment_maps:Qg,clearcoat_pars_fragment:eb,iridescence_pars_fragment:tb,opaque_fragment:nb,packing:ib,premultiplied_alpha_fragment:sb,project_vertex:rb,dithering_fragment:ab,dithering_pars_fragment:ob,roughnessmap_fragment:cb,roughnessmap_pars_fragment:lb,shadowmap_pars_fragment:hb,shadowmap_pars_vertex:ub,shadowmap_vertex:db,shadowmask_pars_fragment:fb,skinbase_vertex:pb,skinning_pars_vertex:mb,skinning_vertex:gb,skinnormal_vertex:bb,specularmap_fragment:xb,specularmap_pars_fragment:_b,tonemapping_fragment:vb,tonemapping_pars_fragment:yb,transmission_fragment:Mb,transmission_pars_fragment:Sb,uv_pars_fragment:Tb,uv_pars_vertex:Ab,uv_vertex:wb,worldpos_vertex:Eb,background_vert:Rb,background_frag:Cb,backgroundCube_vert:Ib,backgroundCube_frag:Lb,cube_vert:Pb,cube_frag:Db,depth_vert:Fb,depth_frag:Nb,distance_vert:Ub,distance_frag:Ob,equirect_vert:Bb,equirect_frag:kb,linedashed_vert:zb,linedashed_frag:Gb,meshbasic_vert:Hb,meshbasic_frag:Vb,meshlambert_vert:Wb,meshlambert_frag:qb,meshmatcap_vert:Xb,meshmatcap_frag:jb,meshnormal_vert:Kb,meshnormal_frag:Jb,meshphong_vert:Yb,meshphong_frag:Zb,meshphysical_vert:$b,meshphysical_frag:Qb,meshtoon_vert:e1,meshtoon_frag:t1,points_vert:n1,points_frag:i1,shadow_vert:s1,shadow_frag:r1,sprite_vert:a1,sprite_frag:o1},Le={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},_i={basic:{uniforms:hn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:hn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:hn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:hn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:hn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Be(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:hn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:hn([Le.points,Le.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:hn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:hn([Le.common,Le.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:hn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:hn([Le.sprite,Le.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:hn([Le.common,Le.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:hn([Le.lights,Le.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};_i.physical={uniforms:hn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var nl={r:0,b:0,g:0},c1=new Ke,op=new it;op.set(-1,0,0,0,1,0,0,0,1);function l1(s,e,t,n,i,r){let a=new Be(0),o=i===!0?0:1,c,l,h=null,u=0,d=null;function f(b){let y=b.isScene===!0?b.background:null;if(y&&y.isTexture){let _=b.backgroundBlurriness>0;y=e.get(y,_)}return y}function p(b){let y=!1,_=f(b);_===null?g(a,o):_&&_.isColor&&(g(_,1),y=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(b,y){let _=f(y);_&&_.isCubeTexture?(l===void 0&&(l=new It(new di(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:Is(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,w,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(c1.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(op),l.material.toneMapped=dt.getTransfer(_.colorSpace)!==St,(h!==_||u!==_.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new It(new Fi(2,2),new ln({name:"BackgroundMaterial",uniforms:Is(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=dt.getTransfer(_.colorSpace)!==St,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function g(b,y){b.getRGB(nl,jh(s)),t.buffers.color.setClear(nl.r,nl.g,nl.b,y,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),o=y,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,g(a,o)},render:p,addToRenderList:x,dispose:m}}function h1(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(F,B,W,D,U){let q=!1,z=u(F,D,W,B);r!==z&&(r=z,l(r.object)),q=f(F,D,W,U),q&&p(F,D,W,U),U!==null&&e.update(U,s.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,_(F,B,W,D),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return s.createVertexArray()}function l(F){return s.bindVertexArray(F)}function h(F){return s.deleteVertexArray(F)}function u(F,B,W,D){let U=D.wireframe===!0,q=n[B.id];q===void 0&&(q={},n[B.id]=q);let z=F.isInstancedMesh===!0?F.id:0,te=q[z];te===void 0&&(te={},q[z]=te);let H=te[W.id];H===void 0&&(H={},te[W.id]=H);let Z=H[U];return Z===void 0&&(Z=d(c()),H[U]=Z),Z}function d(F){let B=[],W=[],D=[];for(let U=0;U<t;U++)B[U]=0,W[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:W,attributeDivisors:D,object:F,attributes:{},index:null}}function f(F,B,W,D){let U=r.attributes,q=B.attributes,z=0,te=W.getAttributes();for(let H in te)if(te[H].location>=0){let J=U[H],we=q[H];if(we===void 0&&(H==="instanceMatrix"&&F.instanceMatrix&&(we=F.instanceMatrix),H==="instanceColor"&&F.instanceColor&&(we=F.instanceColor)),J===void 0||J.attribute!==we||we&&J.data!==we.data)return!0;z++}return r.attributesNum!==z||r.index!==D}function p(F,B,W,D){let U={},q=B.attributes,z=0,te=W.getAttributes();for(let H in te)if(te[H].location>=0){let J=q[H];J===void 0&&(H==="instanceMatrix"&&F.instanceMatrix&&(J=F.instanceMatrix),H==="instanceColor"&&F.instanceColor&&(J=F.instanceColor));let we={};we.attribute=J,J&&J.data&&(we.data=J.data),U[H]=we,z++}r.attributes=U,r.attributesNum=z,r.index=D}function x(){let F=r.newAttributes;for(let B=0,W=F.length;B<W;B++)F[B]=0}function g(F){m(F,0)}function m(F,B){let W=r.newAttributes,D=r.enabledAttributes,U=r.attributeDivisors;W[F]=1,D[F]===0&&(s.enableVertexAttribArray(F),D[F]=1),U[F]!==B&&(s.vertexAttribDivisor(F,B),U[F]=B)}function b(){let F=r.newAttributes,B=r.enabledAttributes;for(let W=0,D=B.length;W<D;W++)B[W]!==F[W]&&(s.disableVertexAttribArray(W),B[W]=0)}function y(F,B,W,D,U,q,z){z===!0?s.vertexAttribIPointer(F,B,W,U,q):s.vertexAttribPointer(F,B,W,D,U,q)}function _(F,B,W,D){x();let U=D.attributes,q=W.getAttributes(),z=B.defaultAttributeValues;for(let te in q){let H=q[te];if(H.location>=0){let Z=U[te];if(Z===void 0&&(te==="instanceMatrix"&&F.instanceMatrix&&(Z=F.instanceMatrix),te==="instanceColor"&&F.instanceColor&&(Z=F.instanceColor)),Z!==void 0){let J=Z.normalized,we=Z.itemSize,Ne=e.get(Z);if(Ne===void 0)continue;let X=Ne.buffer,ge=Ne.type,Fe=Ne.bytesPerElement,ke=ge===s.INT||ge===s.UNSIGNED_INT||Z.gpuType===xc;if(Z.isInterleavedBufferAttribute){let Ee=Z.data,Xe=Ee.isInterleavedBuffer===!0?Ee.stride:Ee.itemSize,vt=Z.offset;if(Ee.isInstancedInterleavedBuffer||Ee.isInstancedBufferAttribute){for(let Je=0;Je<H.locationSize;Je++)m(H.location+Je,Ee.meshPerAttribute);F.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Ee.meshPerAttribute*Ee.count)}else for(let Je=0;Je<H.locationSize;Je++)g(H.location+Je);s.bindBuffer(s.ARRAY_BUFFER,X);for(let Je=0;Je<H.locationSize;Je++)y(H.location+Je,we/H.locationSize,ge,J,Xe*Fe,(vt+we/H.locationSize*Je)*Fe,ke)}else{if(Z.isInstancedBufferAttribute){for(let Ee=0;Ee<H.locationSize;Ee++)m(H.location+Ee,Z.meshPerAttribute);F.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Ee=0;Ee<H.locationSize;Ee++)g(H.location+Ee);s.bindBuffer(s.ARRAY_BUFFER,X);for(let Ee=0;Ee<H.locationSize;Ee++)y(H.location+Ee,we/H.locationSize,ge,J,we*Fe,we/H.locationSize*Ee*Fe,ke)}}else if(z!==void 0){let J=z[te];if(J!==void 0)switch(J.length){case 2:s.vertexAttrib2fv(H.location,J);break;case 3:s.vertexAttrib3fv(H.location,J);break;case 4:s.vertexAttrib4fv(H.location,J);break;default:s.vertexAttrib1fv(H.location,J)}}}}b()}function T(){C();for(let F in n){let B=n[F];for(let W in B){let D=B[W];for(let U in D){let q=D[U];for(let z in q)h(q[z].object),delete q[z];delete D[U]}}delete n[F]}}function w(F){if(n[F.id]===void 0)return;let B=n[F.id];for(let W in B){let D=B[W];for(let U in D){let q=D[U];for(let z in q)h(q[z].object),delete q[z];delete D[U]}}delete n[F.id]}function v(F){for(let B in n){let W=n[B];for(let D in W){let U=W[D];if(U[F.id]===void 0)continue;let q=U[F.id];for(let z in q)h(q[z].object),delete q[z];delete U[F.id]}}}function S(F){for(let B in n){let W=n[B],D=F.isInstancedMesh===!0?F.id:0,U=W[D];if(U!==void 0){for(let q in U){let z=U[q];for(let te in z)h(z[te].object),delete z[te];delete U[q]}delete W[D],Object.keys(W).length===0&&delete n[B]}}}function C(){R(),a=!0,r!==i&&(r=i,l(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function u1(s,e,t){let n;function i(c){n=c}function r(c,l){s.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(s.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];t.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function d1(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(v){return!(v!==Hn&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===Qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Mn&&v!==xn&&!S&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(We("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:_,maxSamples:T,samples:w}}function f1(s){let e=this,t=null,n=0,i=!1,r=!1,a=new Jn,o=new it,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!i||p===null||p.length===0||r&&!g)r?h(null):l();else{let b=r?0:n,y=b*4,_=m.clippingState||null;c.value=_,_=h(p,d,y,f);for(let T=0;T!==y;++T)_[T]=t[T];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=f+x*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,_=f;y!==x;++y,_+=4)a.copy(u[y]).applyMatrix4(b,o),a.normal.toArray(g,_),g[_+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var ja=class extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new la(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new di(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:Is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:As});r.uniforms.tEquirect.value=t;let a=new It(i,r),o=t.minFilter;return t.minFilter===Gn&&(t.minFilter=Ht),new _r(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},kf=256,p1=3,m1=20,cp=256,lp=16,g1=3,b1=new L,x1=new Be,Rr=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new _r(1,10,null),this._boxMesh=new It(new di(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=b1}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(x1));let g=new _r(n,i,h);return g.position.copy(o),g.update(c,e),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(kf,Vh(e))}_fromTexture(e,t){e.mapping===Es||e.mapping===Mr?this._setSize(e.image.length===0?kf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=zf(e,!1,!1),n=Math.log2(e)-p1;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=zf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Es||e.mapping===Mr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=_1(),this._integrationMaterial=v1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/lp);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-g1)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(cp*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=y1());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}};function zf(s,e,t){return new ja(s,{minFilter:Gn,generateMipmaps:e,type:Qn,colorSpace:pn,depthBuffer:t})}function Ka(s,e,t){return new ln({name:s,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:t,side:Yt,blending:As,depthTest:!1,depthWrite:!1})}function _1(){return Ka("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cp}u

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
	`)}function v1(){return Ka("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lp}},`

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
	`)}function y1(){return Ka("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${m1}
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
	`)}function Gf(){return Ka("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hf(){return Ka("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function M1(s){let e=new WeakMap,t=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===mc||f===gc)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new ja(p.height);return x.fromEquirectangularTexture(s,d),e.set(d,x),d.addEventListener("dispose",l),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===mc||f===gc,x=f===Es||f===Mr;if(p||x){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Rr(s)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let b=d.image;return p&&b&&b.height>0||x&&b&&c(b)?(n===null&&(n=new Rr(s)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===mc?d.mapping=Es:f===gc&&(d.mapping=Mr),d}function c(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function l(d){let f=d.target;f.removeEventListener("dispose",l);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function S1(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&fs("WebGLRenderer: "+n+" extension not supported."),i}}}function T1(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)e.update(x[g],s.ARRAY_BUFFER)}function u(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let b=x!==null?x.array.length:g.array.length/3-1,y=g.count>=65535?ia:na,_=new y(Math.ceil(b/3)*6,1),T=_.array;if(x!==null){let v=x.array;m=x.version;for(let S=0,C=0;S<b;S+=3){let R=v[S+0],F=v[S+1],B=v[S+2];T[C++]=R,T[C++]=F,T[C++]=F,T[C++]=B,T[C++]=B,T[C++]=R}}else{m=g.version;for(let v=0,S=0;v<b;v+=3){let C=v+0,R=v+1,F=v+2;T[S++]=C,T[S++]=R,T[S++]=R,T[S++]=F,T[S++]=F,T[S++]=C}}_.version=m;let w=r.get(p);w&&e.remove(w),r.set(p,_)}function d(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in i){let x=i[p].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function A1(s,e,t){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){s.drawElements(n,d,r,u*a),t.update(d,n,1)}function l(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];t.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function w1(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:Qe("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function E1(s,e,t){let n=new WeakMap,i=new Tt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let C=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],y=0;f===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let _=o.attributes.position.count*y,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let w=new Float32Array(_*T*4*u),v=new ea(w,_,T,u);v.type=xn,v.needsUpdate=!0;let S=y*4;for(let R=0;R<u;R++){let F=g[R],B=m[R],W=b[R],D=_*T*4*R;for(let U=0;U<F.count;U++){let q=U*S;f===!0&&(i.fromBufferAttribute(F,U),w[D+q+0]=i.x,w[D+q+1]=i.y,w[D+q+2]=i.z,w[D+q+3]=0),p===!0&&(i.fromBufferAttribute(B,U),w[D+q+4]=i.x,w[D+q+5]=i.y,w[D+q+6]=i.z,w[D+q+7]=0),x===!0&&(i.fromBufferAttribute(W,U),w[D+q+8]=i.x,w[D+q+9]=i.y,w[D+q+10]=i.z,w[D+q+11]=W.itemSize===4?i.w:1)}}d={count:u,texture:v,size:new le(_,T)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let p=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",p),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function R1(s,e,t,n,i){let r=new WeakMap;function a(l){let h=i.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var C1={[Mh]:"LINEAR_TONE_MAPPING",[Sh]:"REINHARD_TONE_MAPPING",[Th]:"CINEON_TONE_MAPPING",[Ah]:"ACES_FILMIC_TONE_MAPPING",[Eh]:"AGX_TONE_MAPPING",[Ua]:"NEUTRAL_TONE_MAPPING",[wh]:"CUSTOM_TONE_MAPPING"};function I1(s,e,t,n,i,r){let a=new Ln(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new bt;h.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ye([0,2,0,0,2,0],2));let u=new tc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new It(h,u),f=new Ms(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,b=null,y=[],_=!1;this.setSize=function(T,w){a.setSize(T,w),o!==null&&o.setSize(T,w),c!==null&&c.setSize(T,w);for(let v=0;v<y.length;v++){let S=y[v];S.setSize&&S.setSize(T,w)}},this.setEffects=function(T){y=T,_=y.length>0&&y[0].isRenderPass===!0;let w=a.width,v=a.height;y.length>0&&o===null&&(o=new Ln(w,v,{type:Qn,depthBuffer:!1,stencilBuffer:!1}),c=new Ln(w,v,{type:Qn,depthBuffer:!1,stencilBuffer:!1}));let S=i===!0&&y.some(C=>C.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&l===null&&(l=new Di(w,v),r===!0&&(l.format=Gi,l.type=Cs)),a.dispose(),a.depthTexture=S?l:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let C=0;C<y.length;C++){let R=y[C];R.setSize&&R.setSize(w,v),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(T,w){if(g||T.toneMapping===bi&&y.length===0)return!1;if(b=w,w!==null){let v=w.width,S=w.height;(a.width!==v||a.height!==S)&&this.setSize(v,S)}return _===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=bi,!0},this.hasRenderPass=function(){return _},this.end=function(T,w){T.toneMapping=m,g=!0;let v=a,S=o;for(let C=0;C<y.length;C++){let R=y[C];R.enabled!==!1&&(R.render(T,S,v,w),R.needsSwap!==!1&&(v=S,S=S===o?c:o))}if(p!==T.outputColorSpace||x!==T.toneMapping){p=T.outputColorSpace,x=T.toneMapping,u.defines={},dt.getTransfer(p)===St&&(u.defines.SRGB_TRANSFER="");let C=C1[x];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(b),T.render(d,f),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var hp=new Vt,up=new Di(1,1),dp=new ha(1),fp=new ea,pp=new Xo,mp=new la,Vf=[],Wf=[],qf=new Float32Array(16),Xf=new Float32Array(9),jf=new Float32Array(4);function Cr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Vf[i];if(r===void 0&&(r=new Float32Array(i),Vf[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Zt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function $t(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function rl(s,e){let t=Wf[e];t===void 0&&(t=new Int32Array(e),Wf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function L1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function P1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;s.uniform2fv(this.addr,e),$t(t,e)}}function D1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;s.uniform3fv(this.addr,e),$t(t,e)}}function F1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;s.uniform4fv(this.addr,e),$t(t,e)}}function N1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Zt(t,n))return;jf.set(n),s.uniformMatrix2fv(this.addr,!1,jf),$t(t,n)}}function U1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Zt(t,n))return;Xf.set(n),s.uniformMatrix3fv(this.addr,!1,Xf),$t(t,n)}}function O1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Zt(t,n))return;qf.set(n),s.uniformMatrix4fv(this.addr,!1,qf),$t(t,n)}}function B1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function k1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;s.uniform2iv(this.addr,e),$t(t,e)}}function z1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;s.uniform3iv(this.addr,e),$t(t,e)}}function G1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;s.uniform4iv(this.addr,e),$t(t,e)}}function H1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function V1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;s.uniform2uiv(this.addr,e),$t(t,e)}}function W1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;s.uniform3uiv(this.addr,e),$t(t,e)}}function q1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;s.uniform4uiv(this.addr,e),$t(t,e)}}function al(s){return s.version===0&&(s.compareFunction=Bh,s.needsUpdate=!0),s}function X1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=al(up):r=hp,t.setTexture2D(e||r,i)}function j1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||pp,i)}function K1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=al(dp):r=mp,t.setTextureCube(e||r,i)}function J1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||fp,i)}function Y1(s){switch(s){case 5126:return L1;case 35664:return P1;case 35665:return D1;case 35666:return F1;case 35674:return N1;case 35675:return U1;case 35676:return O1;case 5124:case 35670:return B1;case 35667:case 35671:return k1;case 35668:case 35672:return z1;case 35669:case 35673:return G1;case 5125:return H1;case 36294:return V1;case 36295:return W1;case 36296:return q1;case 35678:case 36198:case 36298:case 36306:case 35682:return X1;case 35679:case 36299:case 36307:return j1;case 35680:case 36300:case 36308:case 36293:return K1;case 36289:case 36303:case 36311:case 36292:return J1}}function Z1(s,e){s.uniform1fv(this.addr,e)}function $1(s,e){let t=Cr(e,this.size,2);s.uniform2fv(this.addr,t)}function Q1(s,e){let t=Cr(e,this.size,3);s.uniform3fv(this.addr,t)}function ex(s,e){let t=Cr(e,this.size,4);s.uniform4fv(this.addr,t)}function tx(s,e){let t=Cr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function nx(s,e){let t=Cr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function ix(s,e){let t=Cr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function sx(s,e){s.uniform1iv(this.addr,e)}function rx(s,e){s.uniform2iv(this.addr,e)}function ax(s,e){s.uniform3iv(this.addr,e)}function ox(s,e){s.uniform4iv(this.addr,e)}function cx(s,e){s.uniform1uiv(this.addr,e)}function lx(s,e){s.uniform2uiv(this.addr,e)}function hx(s,e){s.uniform3uiv(this.addr,e)}function ux(s,e){s.uniform4uiv(this.addr,e)}function dx(s,e,t){let n=this.cache,i=e.length,r=rl(t,i);Zt(n,r)||(s.uniform1iv(this.addr,r),$t(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=al(up):a=hp;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function fx(s,e,t){let n=this.cache,i=e.length,r=rl(t,i);Zt(n,r)||(s.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||pp,r[a])}function px(s,e,t){let n=this.cache,i=e.length,r=rl(t,i);Zt(n,r)||(s.uniform1iv(this.addr,r),$t(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=al(dp):a=mp;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function mx(s,e,t){let n=this.cache,i=e.length,r=rl(t,i);Zt(n,r)||(s.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||fp,r[a])}function gx(s){switch(s){case 5126:return Z1;case 35664:return $1;case 35665:return Q1;case 35666:return ex;case 35674:return tx;case 35675:return nx;case 35676:return ix;case 5124:case 35670:return sx;case 35667:case 35671:return rx;case 35668:case 35672:return ax;case 35669:case 35673:return ox;case 5125:return cx;case 36294:return lx;case 36295:return hx;case 36296:return ux;case 35678:case 36198:case 36298:case 36306:case 35682:return dx;case 35679:case 36299:case 36307:return fx;case 35680:case 36300:case 36308:case 36293:return px;case 36289:case 36303:case 36311:case 36292:return mx}}var Qh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Y1(t.type)}},eu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gx(t.type)}},tu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Zh=/(\w+)(\])?(\[|\.)?/g;function Kf(s,e){s.seq.push(e),s.map[e.id]=e}function bx(s,e,t){let n=s.name,i=n.length;for(Zh.lastIndex=0;;){let r=Zh.exec(n),a=Zh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){Kf(t,l===void 0?new Qh(o,s,e):new eu(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new tu(o),Kf(t,u)),t=u}}}var Er=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);bx(o,c,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Jf(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var xx=37297,_x=0;function vx(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Yf=new it;function yx(s){dt._getMatrix(Yf,dt.workingColorSpace,s);let e=`mat3( ${Yf.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(s)){case $r:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Zf(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+vx(s.getShaderSource(e),o)}else return r}function Mx(s,e){let t=yx(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Sx={[Mh]:"Linear",[Sh]:"Reinhard",[Th]:"Cineon",[Ah]:"ACESFilmic",[Eh]:"AgX",[Ua]:"Neutral",[wh]:"Custom"};function Tx(s,e){let t=Sx[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var il=new L;function Ax(){dt.getLuminanceCoefficients(il);let s=il.x.toFixed(4),e=il.y.toFixed(4),t=il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xa).join(`
`)}function Ex(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Rx(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Xa(s){return s!==""}function $f(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Qf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Cx=/^[ \t]*#include +<([\w\d./]+)>/gm;function nu(s){return s.replace(Cx,Ix)}function Ix(s,e){let t=ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return nu(t)}var Lx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ep(s){return s.replace(Lx,Px)}function Px(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function tp(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Dx={[Ts]:"SHADOWMAP_TYPE_PCF",[vr]:"SHADOWMAP_TYPE_VSM"};function Fx(s){return Dx[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Nx={[Mr]:"ENVMAP_MODE_REFRACTION"};function Ux(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Nx[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ox={[pc]:"ENVMAP_BLENDING_MULTIPLY",[mf]:"ENVMAP_BLENDING_MIX",[gf]:"ENVMAP_BLENDING_ADD"};function Bx(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Ox[s.combine]||"ENVMAP_BLENDING_NONE"}function kx(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Fx(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ux(t),u=Bx(t),d=wx(t),f=Ex(r),p=i.createProgram(),x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Xa).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Xa).join(`
`),g.length>0&&(g+=`
`)):(x=[tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xa).join(`
`),g=[tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?ut.tonemapping_pars_fragment:"",t.toneMapping!==bi?Tx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,Mx("linearToOutputTexel",t.outputColorSpace),Ax(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xa).join(`
`)),a=nu(a),a=$f(a,t),a=Qf(a,t),o=nu(o),o=$f(o,t),o=Qf(o,t),a=ep(a),o=ep(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=m+x+a,y=m+g+o,_=Jf(i,i.VERTEX_SHADER,b),T=Jf(i,i.FRAGMENT_SHADER,y);i.attachShader(p,_),i.attachShader(p,T),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function w(R){if(s.debug.checkShaderErrors){let F=i.getProgramInfoLog(p)||"",B=i.getShaderInfoLog(_)||"",W=i.getShaderInfoLog(T)||"",D=F.trim(),U=B.trim(),q=W.trim(),z=!0,te=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,_,T);else{let H=Zf(i,_,"vertex"),Z=Zf(i,T,"fragment");Qe("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+H+`
`+Z)}else D!==""?We("WebGLProgram: Program Info Log:",D):(U===""||q==="")&&(te=!1);te&&(R.diagnostics={runnable:z,programLog:D,vertexShader:{log:U,prefix:x},fragmentShader:{log:q,prefix:g}})}i.deleteShader(_),i.deleteShader(T),v=new Er(i,p),S=Rx(i,p)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(p,xx)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_x++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=T,this}var zx=0,iu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new su(e),t.set(e,n)),n}},su=class{constructor(e){this.id=zx++,this.code=e,this.usedTimes=0}};function Gx(s){return s===ns||s===Ga||s===Ha}function Hx(s,e,t,n,i,r){let a=new ta,o=new iu,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return c.add(v),v===0?"uv":`uv${v}`}function p(v,S,C,R,F,B){let W=R.fog,D=F.geometry,U=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,q=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=e.get(v.envMap||U,q),te=d[v.type],H=n.precision;v.precision!==null&&(H=n.getMaxPrecision(v.precision),H!==v.precision&&We("WebGLProgram.getParameters:",v.precision,"not supported, using",H,"instead."));let Z=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,J=Z!==void 0?Z.length:0,we=0;D.morphAttributes.position!==void 0&&(we=1),D.morphAttributes.normal!==void 0&&(we=2),D.morphAttributes.color!==void 0&&(we=3);let Ne,X,ge,Fe;if(te){let Re=_i[te];Ne=Re.vertexShader,X=Re.fragmentShader}else{Ne=v.vertexShader,X=v.fragmentShader;let Re=o.getVertexShaderStage(v),yt=o.getFragmentShaderStage(v);o.update(v,Re,yt),ge=Re.id,Fe=yt.id}let ke=s.getRenderTarget(),Ee=s.state.buffers.depth.getReversed(),Xe=F.isInstancedMesh===!0,vt=F.isBatchedMesh===!0,Je=!!v.map,ot=!!v.matcap,lt=!!z,ae=lt&&z.isPMREMTexture===!0,ve=!!v.aoMap,be=!!v.lightMap,Pe=!!v.bumpMap&&v.wireframe===!1,ye=!!v.normalMap,nt=!!v.displacementMap,He=!!v.emissiveMap,O=!!v.metalnessMap,ie=!!v.roughnessMap,ce=v.anisotropy>0,I=v.clearcoat>0,Ze=v.diffuseRoughness>0,xe=v.dispersion>0,Me=v.retroreflectivity>0,$=v.iridescence>0,qe=v.sheen>0,Te=v.transmission>0,Ie=ce&&!!v.anisotropyMap,E=I&&!!v.clearcoatMap,M=I&&!!v.clearcoatNormalMap,k=I&&!!v.clearcoatRoughnessMap,re=Ze&&!!v.diffuseRoughnessMap,Q=$&&!!v.iridescenceMap,ue=$&&!!v.iridescenceThicknessMap,pe=qe&&!!v.sheenColorMap,ee=qe&&!!v.sheenRoughnessMap,ne=!!v.specularMap,_e=!!v.specularColorMap,P=!!v.specularIntensityMap,se=Te&&!!v.transmissionMap,Y=Te&&!!v.thicknessMap,me=!!v.gradientMap,fe=!!v.alphaMap,he=v.alphaTest>0,Ue=!!v.alphaHash,st=!!v.extensions,de=bi;v.toneMapped&&(ke===null||ke.isXRRenderTarget===!0)&&(de=s.toneMapping);let je=ae?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,rt={shaderID:te,shaderType:v.type,shaderName:v.name,vertexShader:Ne,fragmentShader:X,defines:v.defines,customVertexShaderID:ge,customFragmentShaderID:Fe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:H,batching:vt,batchingColor:vt&&F._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&F.instanceColor!==null,instancingMorph:Xe&&F.morphTexture!==null,outputColorSpace:ke===null?s.outputColorSpace:ke.isXRRenderTarget===!0?ke.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Je,matcap:ot,envMap:lt,envMapMode:lt&&z.mapping,envMapPMREM:ae,envMapMaxLod:ae?je.length-1:null,envMapSize:ae?je[0].width:null,aoMap:ve,lightMap:be,bumpMap:Pe,normalMap:ye,displacementMap:nt,emissiveMap:He,normalMapObjectSpace:ye&&v.normalMapType===vf,normalMapTangentSpace:ye&&v.normalMapType===Wa,packedNormalMap:ye&&v.normalMapType===Wa&&Gx(v.normalMap.format),metalnessMap:O,roughnessMap:ie,anisotropy:ce,anisotropyMap:Ie,clearcoat:I,clearcoatMap:E,clearcoatNormalMap:M,clearcoatRoughnessMap:k,diffuseRoughness:Ze,diffuseRoughnessMap:re,dispersion:xe,retroreflection:Me,iridescence:$,iridescenceMap:Q,iridescenceThicknessMap:ue,sheen:qe,sheenColorMap:pe,sheenRoughnessMap:ee,specularMap:ne,specularColorMap:_e,specularIntensityMap:P,transmission:Te,transmissionMap:se,thicknessMap:Y,gradientMap:me,opaque:v.transparent===!1&&v.blending===yr&&v.alphaToCoverage===!1,alphaMap:fe,alphaTest:he,alphaHash:Ue,combine:v.combine,mapUv:Je&&f(v.map.channel),aoMapUv:ve&&f(v.aoMap.channel),lightMapUv:be&&f(v.lightMap.channel),bumpMapUv:Pe&&f(v.bumpMap.channel),normalMapUv:ye&&f(v.normalMap.channel),displacementMapUv:nt&&f(v.displacementMap.channel),emissiveMapUv:He&&f(v.emissiveMap.channel),metalnessMapUv:O&&f(v.metalnessMap.channel),roughnessMapUv:ie&&f(v.roughnessMap.channel),anisotropyMapUv:Ie&&f(v.anisotropyMap.channel),clearcoatMapUv:E&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:ee&&f(v.sheenRoughnessMap.channel),specularMapUv:ne&&f(v.specularMap.channel),specularColorMapUv:_e&&f(v.specularColorMap.channel),specularIntensityMapUv:P&&f(v.specularIntensityMap.channel),transmissionMapUv:se&&f(v.transmissionMap.channel),thicknessMapUv:Y&&f(v.thicknessMap.channel),alphaMapUv:fe&&f(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ye||ce),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!D.attributes.uv&&(Je||fe),fog:!!W,useFog:v.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&ye===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ee,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:we,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:B.filter(Re=>Re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:de,decodeVideoTexture:Je&&v.map.isVideoTexture===!0&&dt.getTransfer(v.map.colorSpace)===St,decodeVideoTextureEmissive:He&&v.emissiveMap.isVideoTexture===!0&&dt.getTransfer(v.emissiveMap.colorSpace)===St,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===kt,flipSided:v.side===Yt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:st&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&v.extensions.multiDraw===!0||vt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return rt.vertexUv1s=c.has(1),rt.vertexUv2s=c.has(2),rt.vertexUv3s=c.has(3),c.clear(),rt}function x(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)S.push(C),S.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(g(S,v),m(S,v),S.push(s.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function g(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function m(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function b(v){let S=d[v.type],C;if(S){let R=_i[S];C=Uf.clone(R.uniforms)}else C=v.uniforms;return C}function y(v,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new kx(s,S,v,i),l.push(C),h.set(S,C)),C}function _(v){if(--v.usedTimes===0){let S=l.indexOf(v);l[S]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:b,acquireProgram:y,releaseProgram:_,releaseShaderCache:T,programs:l,dispose:w}}function Vx(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Wx(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function np(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function ip(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,g,m){let b=s[e];return b===void 0?(b={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},s[e]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=p,b.materialVariant=a(d),b.groupOrder=x,b.renderOrder=d.renderOrder,b.z=g,b.group=m),e++,b}function c(d,f,p,x,g,m,b){b.reversedDepth===!0&&(g=-g);let y=o(d,f,p,x,g,m);p.transmission>0?n.push(y):p.transparent===!0?i.push(y):t.push(y)}function l(d,f,p,x,g,m){let b=o(d,f,p,x,g,m);p.transmission>0?n.unshift(b):p.transparent===!0?i.unshift(b):t.unshift(b)}function h(d,f){t.length>1&&t.sort(d||Wx),n.length>1&&n.sort(f||np),i.length>1&&i.sort(f||np)}function u(){for(let d=e,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:c,unshift:l,finish:u,sort:h}}function qx(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new ip,s.set(n,[a])):i>=r.length?(a=new ip,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Xx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Be};break;case"SpotLight":t={position:new L,direction:new L,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function jx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Kx=0;function Jx(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Yx(s){let e=new Xx,t=jx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let i=new L,r=new Ke,a=new Ke;function o(l){let h=0,u=0,d=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,b=0,y=0,_=0,T=0,w=0,v=0,S=0,C=0,R=0;l.sort(Jx);for(let B=0,W=l.length;B<W;B++){let D=l[B],U=D.color,q=D.intensity,z=D.distance,te=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ns?te=D.shadow.map.texture:te=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=U.r*q,u+=U.g*q,d+=U.b*q;else if(D.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(D.sh.coefficients[H],q);R++}else if(D.isSunLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Z=D.shadow,J=t.get(D);J.shadowIntensity=Z.intensity,J.shadowBias=Z.bias,J.shadowNormalBias=Z.normalBias,J.shadowRadius=Z.radius,J.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[p]=J,n.sunShadowMap[p]=te;let we=Z.getViewportCount();for(let Ne=0;Ne<we;Ne++)n.sunShadowMatrix[x+Ne]=Z.getMatrix(Ne),n.sunShadowCascade[x+Ne]=Z._cascadeData[Ne];x+=we,p++}n.sun[f]=H,f++}else if(D.isDirectionalLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Z=D.shadow,J=t.get(D);J.shadowIntensity=Z.intensity,J.shadowBias=Z.bias,J.shadowNormalBias=Z.normalBias,J.shadowRadius=Z.radius,J.shadowMapSize=Z.mapSize,n.directionalShadow[g]=J,n.directionalShadowMap[g]=te,n.directionalShadowMatrix[g]=D.shadow.matrix,T++}n.directional[g]=H,g++}else if(D.isSpotLight){let H=e.get(D);H.position.setFromMatrixPosition(D.matrixWorld),H.color.copy(U).multiplyScalar(q),H.distance=z,H.coneCos=Math.cos(D.angle),H.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),H.decay=D.decay,n.spot[b]=H;let Z=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,Z.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[b]=Z.matrix,D.castShadow){let J=t.get(D);J.shadowIntensity=Z.intensity,J.shadowBias=Z.bias,J.shadowNormalBias=Z.normalBias,J.shadowRadius=Z.radius,J.shadowMapSize=Z.mapSize,n.spotShadow[b]=J,n.spotShadowMap[b]=te,v++}b++}else if(D.isRectAreaLight){let H=e.get(D);H.color.copy(U).multiplyScalar(q),H.halfWidth.set(D.width*.5,0,0),H.halfHeight.set(0,D.height*.5,0),n.rectArea[y]=H,y++}else if(D.isPointLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),H.distance=D.distance,H.decay=D.decay,D.castShadow){let Z=D.shadow,J=t.get(D);J.shadowIntensity=Z.intensity,J.shadowBias=Z.bias,J.shadowNormalBias=Z.normalBias,J.shadowRadius=Z.radius,J.shadowMapSize=Z.mapSize,J.shadowCameraNear=Z.camera.near,J.shadowCameraFar=Z.camera.far,n.pointShadow[m]=J,n.pointShadowMap[m]=te,n.pointShadowMatrix[m]=D.shadow.matrix,w++}n.point[m]=H,m++}else if(D.isHemisphereLight){let H=e.get(D);H.skyColor.copy(D.color).multiplyScalar(q),H.groundColor.copy(D.groundColor).multiplyScalar(q),n.hemi[_]=H,_++}}y>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let F=n.hash;(F.sunLength!==f||F.directionalLength!==g||F.pointLength!==m||F.spotLength!==b||F.rectAreaLength!==y||F.hemiLength!==_||F.numSunShadows!==p||F.numDirectionalShadows!==T||F.numPointShadows!==w||F.numSpotShadows!==v||F.numSpotMaps!==S||F.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=g,n.spot.length=b,n.rectArea.length=y,n.point.length=m,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,F.sunLength=f,F.directionalLength=g,F.pointLength=m,F.spotLength=b,F.rectAreaLength=y,F.hemiLength=_,F.numSunShadows=p,F.numDirectionalShadows=T,F.numPointShadows=w,F.numSpotShadows=v,F.numSpotMaps=S,F.numLightProbes=R,n.version=Kx++)}function c(l,h){let u=0,d=0,f=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let b=0,y=l.length;b<y;b++){let _=l[b];if(_.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(m),u++}else if(_.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(m),d++}else if(_.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:n}}function sp(s){let e=new Yx(s),t=[],n=[],i=[];function r(u){h.camera=u,t.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):t.push(u)}function o(u){n.push(u)}function c(){e.setup(t),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Zx(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new sp(s),e.set(i,[o])):r>=a.length?(o=new sp(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var $x=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qx=`uniform sampler2D shadow_pass;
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
}`,e_=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],t_=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],rp=new Ke,qa=new L,$h=new L;function n_(s,e,t){let n=new Qi,i=new le,r=new le,a=new Tt,o=new nc,c=new ic,l={},h=t.maxTextureSize,u={[gi]:Yt,[Yt]:gi,[kt]:kt},d=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:$x,fragmentShader:Qx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new bt;p.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new It(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ts;let m=this.type;this.render=function(w,v,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Zd&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ts);let C=s.getRenderTarget(),R=s.getActiveCubeFace(),F=s.getActiveMipmapLevel(),B=s.state;B.setBlending(As),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let W=m!==this.type;W&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(U=>U.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,U=w.length;D<U;D++){let q=w[D],z=q.shadow;if(z===void 0){We("WebGLShadowMap:",q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let te=z.getFrameExtents();i.multiply(te),r.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/te.x),i.x=r.x*te.x,z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/te.y),i.y=r.y*te.y,z.mapSize.y=r.y));let H=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=H,z.map===null||W===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===vr){if(q.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Ln(i.x,i.y,{format:ns,type:Qn,minFilter:Ht,magFilter:Ht,generateMipmaps:!1}),z.map.texture.name=q.name+".shadowMap",z.map.depthTexture=new Di(i.x,i.y,xn),z.map.depthTexture.name=q.name+".shadowMapDepth",z.map.depthTexture.format=Pi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Bt,z.map.depthTexture.magFilter=Bt}else q.isPointLight?(z.map=new ja(i.x),z.map.depthTexture=new ha(i.x,$n)):(z.map=new Ln(i.x,i.y),z.map.depthTexture=new Di(i.x,i.y,$n)),z.map.depthTexture.name=q.name+".shadowMap",z.map.depthTexture.format=Pi,this.type===Ts?(z.map.depthTexture.compareFunction=H?Oh:Uh,z.map.depthTexture.minFilter=Ht,z.map.depthTexture.magFilter=Ht):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Bt,z.map.depthTexture.magFilter=Bt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==i.x||z.map.height!==i.y)&&z.map.setSize(i.x,i.y);let Z=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();q.isPointLight!==!0&&z.updateMatrices(q,S);let J=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let we=0;we<Z;we++){let Ne=z.getCamera(we);if(q.isPointLight){let X=z.camera,ge=z.matrix,Fe=q.distance||X.far;Fe!==X.far&&(X.far=Fe,X.updateProjectionMatrix()),qa.setFromMatrixPosition(q.matrixWorld),X.position.copy(qa),$h.copy(X.position),$h.add(e_[we]),X.up.copy(t_[we]),X.lookAt($h),X.updateMatrixWorld(),ge.makeTranslation(-qa.x,-qa.y,-qa.z),rp.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),z._frustum.setFromProjectionMatrix(rp,X.coordinateSystem,X.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,we),s.clear();else{we===0&&(s.setRenderTarget(z.map),s.clear());let X=z.getViewport(we);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),B.viewport(a)}n=z.getFrustum(we),_(v,S,Ne,q,J,this.type)}z.isPointLightShadow!==!0&&this.type===vr&&b(z,S),z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(C,R,F)};function b(w,v){let S=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ln(i.x,i.y,{format:ns,type:Qn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(v,null,S,d,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(v,null,S,f,x,null)}function y(w,v,S,C){let R=null,F=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(F!==void 0)R=F;else if(R=S.isPointLight===!0?c:o,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let B=R.uuid,W=v.uuid,D=l[B];D===void 0&&(D={},l[B]=D);let U=D[W];U===void 0&&(U=R.clone(),D[W]=U,v.addEventListener("dispose",T)),R=U}if(R.visible=v.visible,R.wireframe=v.wireframe,C===vr?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:u[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let B=s.properties.get(R);B.light=S}return R}function _(w,v,S,C,R,F){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&F===vr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let D=e.update(w),U=w.material;if(Array.isArray(U)){let q=D.groups;for(let z=0,te=q.length;z<te;z++){let H=q[z],Z=U[H.materialIndex];if(Z&&Z.visible){let J=y(w,Z,C,F);w.onBeforeShadow(s,w,v,S,D,J,H),s.renderBufferDirect(S,null,D,J,w,H),w.onAfterShadow(s,w,v,S,D,J,H)}}}else if(U.visible){let q=y(w,U,C,F);w.onBeforeShadow(s,w,v,S,D,q,null),s.renderBufferDirect(S,null,D,q,w,null),w.onAfterShadow(s,w,v,S,D,q,null)}}let W=w.children;for(let D=0,U=W.length;D<U;D++)_(W[D],v,S,C,R,F)}function T(w){w.target.removeEventListener("dispose",T);for(let S in l){let C=l[S],R=w.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function i_(s,e){function t(){let P=!1,se=new Tt,Y=null,me=new Tt(0,0,0,0);return{setMask:function(fe){Y!==fe&&!P&&(s.colorMask(fe,fe,fe,fe),Y=fe)},setLocked:function(fe){P=fe},setClear:function(fe,he,Ue,st,de){de===!0&&(fe*=st,he*=st,Ue*=st),se.set(fe,he,Ue,st),me.equals(se)===!1&&(s.clearColor(fe,he,Ue,st),me.copy(se))},reset:function(){P=!1,Y=null,me.set(-1,0,0,0)}}}function n(){let P=!1,se=!1,Y=null,me=null,fe=null;return{setReversed:function(he){if(se!==he){let Ue=e.get("EXT_clip_control");he?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),se=he;let st=fe;fe=null,this.setClear(st)}},getReversed:function(){return se},setTest:function(he){he?Ee(s.DEPTH_TEST):Xe(s.DEPTH_TEST)},setMask:function(he){Y!==he&&!P&&(s.depthMask(he),Y=he)},setFunc:function(he){if(se&&(he=If[he]),me!==he){switch(he){case Oo:s.depthFunc(s.NEVER);break;case Bo:s.depthFunc(s.ALWAYS);break;case ko:s.depthFunc(s.LESS);break;case er:s.depthFunc(s.LEQUAL);break;case zo:s.depthFunc(s.EQUAL);break;case Go:s.depthFunc(s.GEQUAL);break;case Ho:s.depthFunc(s.GREATER);break;case Vo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}me=he}},setLocked:function(he){P=he},setClear:function(he){fe!==he&&(fe=he,se&&(he=1-he),s.clearDepth(he))},reset:function(){P=!1,Y=null,me=null,fe=null,se=!1}}}function i(){let P=!1,se=null,Y=null,me=null,fe=null,he=null,Ue=null,st=null,de=null;return{setTest:function(je){P||(je?Ee(s.STENCIL_TEST):Xe(s.STENCIL_TEST))},setMask:function(je){se!==je&&!P&&(s.stencilMask(je),se=je)},setFunc:function(je,rt,Re){(Y!==je||me!==rt||fe!==Re)&&(s.stencilFunc(je,rt,Re),Y=je,me=rt,fe=Re)},setOp:function(je,rt,Re){(he!==je||Ue!==rt||st!==Re)&&(s.stencilOp(je,rt,Re),he=je,Ue=rt,st=Re)},setLocked:function(je){P=je},setClear:function(je){de!==je&&(s.clearStencil(je),de=je)},reset:function(){P=!1,se=null,Y=null,me=null,fe=null,he=null,Ue=null,st=null,de=null}}}let r=new t,a=new n,o=new i,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,g=!1,m=null,b=null,y=null,_=null,T=null,w=null,v=null,S=new Be(0,0,0),C=0,R=!1,F=null,B=null,W=null,D=null,U=null,q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,te=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(H)[1]),z=te>=1):H.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),z=te>=2);let Z=null,J={},we=s.getParameter(s.SCISSOR_BOX),Ne=s.getParameter(s.VIEWPORT),X=new Tt().fromArray(we),ge=new Tt().fromArray(Ne);function Fe(P,se,Y,me){let fe=new Uint8Array(4),he=s.createTexture();s.bindTexture(P,he),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ue=0;Ue<Y;Ue++)P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY?s.texImage3D(se,0,s.RGBA,1,1,me,0,s.RGBA,s.UNSIGNED_BYTE,fe):s.texImage2D(se+Ue,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,fe);return he}let ke={};ke[s.TEXTURE_2D]=Fe(s.TEXTURE_2D,s.TEXTURE_2D,1),ke[s.TEXTURE_CUBE_MAP]=Fe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ke[s.TEXTURE_2D_ARRAY]=Fe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ke[s.TEXTURE_3D]=Fe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ee(s.DEPTH_TEST),a.setFunc(er),Pe(!1),ye(bh),Ee(s.CULL_FACE),ve(As);function Ee(P){h[P]!==!0&&(s.enable(P),h[P]=!0)}function Xe(P){h[P]!==!1&&(s.disable(P),h[P]=!1)}function vt(P,se){return d[P]!==se?(s.bindFramebuffer(P,se),d[P]=se,P===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=se),P===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=se),!0):!1}function Je(P,se){let Y=p,me=!1;if(P){Y=f.get(se),Y===void 0&&(Y=[],f.set(se,Y));let fe=P.textures;if(Y.length!==fe.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let he=0,Ue=fe.length;he<Ue;he++)Y[he]=s.COLOR_ATTACHMENT0+he;Y.length=fe.length,me=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,me=!0);me&&s.drawBuffers(Y)}function ot(P){return x!==P?(s.useProgram(P),x=P,!0):!1}let lt={[ws]:s.FUNC_ADD,[$d]:s.FUNC_SUBTRACT,[Qd]:s.FUNC_REVERSE_SUBTRACT};lt[ef]=s.MIN,lt[tf]=s.MAX;let ae={[nf]:s.ZERO,[fc]:s.ONE,[sf]:s.SRC_COLOR,[yh]:s.SRC_ALPHA,[hf]:s.SRC_ALPHA_SATURATE,[cf]:s.DST_COLOR,[af]:s.DST_ALPHA,[rf]:s.ONE_MINUS_SRC_COLOR,[Na]:s.ONE_MINUS_SRC_ALPHA,[lf]:s.ONE_MINUS_DST_COLOR,[of]:s.ONE_MINUS_DST_ALPHA,[uf]:s.CONSTANT_COLOR,[df]:s.ONE_MINUS_CONSTANT_COLOR,[ff]:s.CONSTANT_ALPHA,[pf]:s.ONE_MINUS_CONSTANT_ALPHA};function ve(P,se,Y,me,fe,he,Ue,st,de,je){if(P===As){g===!0&&(Xe(s.BLEND),g=!1);return}if(g===!1&&(Ee(s.BLEND),g=!0),P!==dc){if(P!==m||je!==R){if((b!==ws||T!==ws)&&(s.blendEquation(s.FUNC_ADD),b=ws,T=ws),je)switch(P){case yr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case xh:s.blendFunc(s.ONE,s.ONE);break;case _h:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case vh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Qe("WebGLState: Invalid blending: ",P);break}else switch(P){case yr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case xh:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case _h:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vh:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",P);break}y=null,_=null,w=null,v=null,S.set(0,0,0),C=0,m=P,R=je}return}fe=fe||se,he=he||Y,Ue=Ue||me,(se!==b||fe!==T)&&(s.blendEquationSeparate(lt[se],lt[fe]),b=se,T=fe),(Y!==y||me!==_||he!==w||Ue!==v)&&(s.blendFuncSeparate(ae[Y],ae[me],ae[he],ae[Ue]),y=Y,_=me,w=he,v=Ue),(st.equals(S)===!1||de!==C)&&(s.blendColor(st.r,st.g,st.b,de),S.copy(st),C=de),m=P,R=!1}function be(P,se){P.side===kt?Xe(s.CULL_FACE):Ee(s.CULL_FACE);let Y=P.side===Yt;se&&(Y=!Y),Pe(Y),P.blending===yr&&P.transparent===!1?ve(As):ve(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let me=P.stencilWrite;o.setTest(me),me&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),He(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Ee(s.SAMPLE_ALPHA_TO_COVERAGE):Xe(s.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(P){F!==P&&(P?s.frontFace(s.CW):s.frontFace(s.CCW),F=P)}function ye(P){P!==Jd?(Ee(s.CULL_FACE),P!==B&&(P===bh?s.cullFace(s.BACK):P===Yd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Xe(s.CULL_FACE),B=P}function nt(P){P!==W&&(z&&s.lineWidth(P),W=P)}function He(P,se,Y){P?(Ee(s.POLYGON_OFFSET_FILL),(D!==se||U!==Y)&&(D=se,U=Y,a.getReversed()&&(se=-se,Y=-Y),s.polygonOffset(se,Y))):Xe(s.POLYGON_OFFSET_FILL)}function O(P){P?Ee(s.SCISSOR_TEST):Xe(s.SCISSOR_TEST)}function ie(P){P===void 0&&(P=s.TEXTURE0+q-1),Z!==P&&(s.activeTexture(P),Z=P)}function ce(P,se,Y){Y===void 0&&(Z===null?Y=s.TEXTURE0+q-1:Y=Z);let me=J[Y];me===void 0&&(me={type:void 0,texture:void 0},J[Y]=me),(me.type!==P||me.texture!==se)&&(Z!==Y&&(s.activeTexture(Y),Z=Y),s.bindTexture(P,se||ke[P]),me.type=P,me.texture=se)}function I(){let P=J[Z];P!==void 0&&P.type!==void 0&&(s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Ze(){try{s.compressedTexImage2D(...arguments)}catch(P){Qe("WebGLState:",P)}}function xe(){try{s.compressedTexImage3D(...arguments)}catch(P){Qe("WebGLState:",P)}}function Me(){try{s.texSubImage2D(...arguments)}catch(P){Qe("WebGLState:",P)}}function $(){try{s.texSubImage3D(...arguments)}catch(P){Qe("WebGLState:",P)}}function qe(){try{s.compressedTexSubImage2D(...arguments)}catch(P){Qe("WebGLState:",P)}}function Te(){try{s.compressedTexSubImage3D(...arguments)}catch(P){Qe("WebGLState:",P)}}function Ie(){try{s.texStorage2D(...arguments)}catch(P){Qe("WebGLState:",P)}}function E(){try{s.texStorage3D(...arguments)}catch(P){Qe("WebGLState:",P)}}function M(){try{s.texImage2D(...arguments)}catch(P){Qe("WebGLState:",P)}}function k(){try{s.texImage3D(...arguments)}catch(P){Qe("WebGLState:",P)}}function re(P){return u[P]!==void 0?u[P]:s.getParameter(P)}function Q(P,se){u[P]!==se&&(s.pixelStorei(P,se),u[P]=se)}function ue(P){X.equals(P)===!1&&(s.scissor(P.x,P.y,P.z,P.w),X.copy(P))}function pe(P){ge.equals(P)===!1&&(s.viewport(P.x,P.y,P.z,P.w),ge.copy(P))}function ee(P,se){let Y=l.get(se);Y===void 0&&(Y=new WeakMap,l.set(se,Y));let me=Y.get(P);me===void 0&&(me=s.getUniformBlockIndex(se,P.name),s.uniformBlockBinding(se,me,me),Y.set(P,me))}function ne(P,se,Y){let fe=l.get(se).get(P);c[fe]!==Y&&(s.bindBufferBase(s.UNIFORM_BUFFER,fe,Y),c[fe]=Y)}function _e(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},Z=null,J={},d={},c={},f=new WeakMap,p=[],x=null,g=!1,m=null,b=null,y=null,_=null,T=null,w=null,v=null,S=new Be(0,0,0),C=0,R=!1,F=null,B=null,W=null,D=null,U=null,X.set(0,0,s.canvas.width,s.canvas.height),ge.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ee,disable:Xe,bindFramebuffer:vt,drawBuffers:Je,useProgram:ot,setBlending:ve,setMaterial:be,setFlipSided:Pe,setCullFace:ye,setLineWidth:nt,setPolygonOffset:He,setScissorTest:O,activeTexture:ie,bindTexture:ce,unbindTexture:I,compressedTexImage2D:Ze,compressedTexImage3D:xe,texImage2D:M,texImage3D:k,pixelStorei:Q,getParameter:re,updateUBOMapping:ee,uniformBlockBinding:ne,texStorage2D:Ie,texStorage3D:E,texSubImage2D:Me,texSubImage3D:$,compressedTexSubImage2D:qe,compressedTexSubImage3D:Te,scissor:ue,viewport:pe,reset:_e}}function s_(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new le,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(E=>p.delete(E)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,M){return g?new OffscreenCanvas(E,M):ir("canvas")}function b(E,M,k){let re=1,Q=Ie(E);if((Q.width>k||Q.height>k)&&(re=k/Math.max(Q.width,Q.height)),re<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ue=Math.floor(re*Q.width),pe=Math.floor(re*Q.height);d===void 0&&(d=m(ue,pe));let ee=M?m(ue,pe):d;return ee.width=ue,ee.height=pe,ee.getContext("2d").drawImage(E,0,0,ue,pe),We("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ue+"x"+pe+")."),ee}else return"data"in E&&We("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),E;return E}function y(E){return E.generateMipmaps}function _(E){s.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(E,M,k,re,Q,ue=!1){if(E!==null){if(s[E]!==void 0)return s[E];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let pe;re&&(pe=e.get("EXT_texture_norm16"),pe||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=M;if(M===s.RED&&(k===s.FLOAT&&(ee=s.R32F),k===s.HALF_FLOAT&&(ee=s.R16F),k===s.UNSIGNED_BYTE&&(ee=s.R8),k===s.UNSIGNED_SHORT&&pe&&(ee=pe.R16_EXT),k===s.SHORT&&pe&&(ee=pe.R16_SNORM_EXT)),M===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(ee=s.R8UI),k===s.UNSIGNED_SHORT&&(ee=s.R16UI),k===s.UNSIGNED_INT&&(ee=s.R32UI),k===s.BYTE&&(ee=s.R8I),k===s.SHORT&&(ee=s.R16I),k===s.INT&&(ee=s.R32I)),M===s.RG&&(k===s.FLOAT&&(ee=s.RG32F),k===s.HALF_FLOAT&&(ee=s.RG16F),k===s.UNSIGNED_BYTE&&(ee=s.RG8),k===s.UNSIGNED_SHORT&&pe&&(ee=pe.RG16_EXT),k===s.SHORT&&pe&&(ee=pe.RG16_SNORM_EXT)),M===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(ee=s.RG8UI),k===s.UNSIGNED_SHORT&&(ee=s.RG16UI),k===s.UNSIGNED_INT&&(ee=s.RG32UI),k===s.BYTE&&(ee=s.RG8I),k===s.SHORT&&(ee=s.RG16I),k===s.INT&&(ee=s.RG32I)),M===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(ee=s.RGB8UI),k===s.UNSIGNED_SHORT&&(ee=s.RGB16UI),k===s.UNSIGNED_INT&&(ee=s.RGB32UI),k===s.BYTE&&(ee=s.RGB8I),k===s.SHORT&&(ee=s.RGB16I),k===s.INT&&(ee=s.RGB32I)),M===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(ee=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(ee=s.RGBA16UI),k===s.UNSIGNED_INT&&(ee=s.RGBA32UI),k===s.BYTE&&(ee=s.RGBA8I),k===s.SHORT&&(ee=s.RGBA16I),k===s.INT&&(ee=s.RGBA32I)),M===s.RGB&&(k===s.UNSIGNED_SHORT&&pe&&(ee=pe.RGB16_EXT),k===s.SHORT&&pe&&(ee=pe.RGB16_SNORM_EXT),k===s.UNSIGNED_INT_5_9_9_9_REV&&(ee=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&(ee=s.R11F_G11F_B10F)),M===s.RGBA){let ne=ue?$r:dt.getTransfer(Q);k===s.FLOAT&&(ee=s.RGBA32F),k===s.HALF_FLOAT&&(ee=s.RGBA16F),k===s.UNSIGNED_BYTE&&(ee=ne===St?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT&&pe&&(ee=pe.RGBA16_EXT),k===s.SHORT&&pe&&(ee=pe.RGBA16_SNORM_EXT),k===s.UNSIGNED_SHORT_4_4_4_4&&(ee=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(ee=s.RGB5_A1)}return(ee===s.R16F||ee===s.R32F||ee===s.RG16F||ee===s.RG32F||ee===s.RGBA16F||ee===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function v(E,M){let k;return E?M===null||M===$n||M===Cs?k=s.DEPTH24_STENCIL8:M===xn?k=s.DEPTH32F_STENCIL8:M===Tr&&(k=s.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===$n||M===Cs?k=s.DEPTH_COMPONENT24:M===xn?k=s.DEPTH_COMPONENT32F:M===Tr&&(k=s.DEPTH_COMPONENT16),k}function S(E,M){return y(E)===!0||E.isFramebufferTexture&&E.minFilter!==Bt&&E.minFilter!==Ht?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function C(E){let M=new WeakRef(E);n.get(E).__ref=M,p.add(M),x.register(E,M,M)}function R(E){let M=n.get(E).__ref;M!==void 0&&(p.delete(M),x.unregister(M))}function F(E){W(E.target)}function B(E){D(E.target)}function W(E){E.removeEventListener("dispose",F),R(E),q(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function D(E){E.removeEventListener("dispose",B),R(E),te(E)}function U(){for(let E of p){let M=E.deref();M!==void 0&&(M.isRenderTarget===!0?D(M):W(M))}p.clear(),u.clear()}function q(E){let M=n.get(E);if(M.__webglInit===void 0)return;let k=E.source,re=f.get(k);if(re){let Q=re[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&z(E),Object.keys(re).length===0&&f.delete(k)}n.remove(E)}function z(E){let M=n.get(E);s.deleteTexture(M.__webglTexture);let k=E.source,re=f.get(k);delete re[M.__cacheKey],a.memory.textures--}function te(E){let M=n.get(E);M.__depthDisposeCallback&&M.__depthDisposeCallback();let k=E.depthTexture;if(k&&k.renderTarget===E&&W(k),E.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let ue=0;ue<M.__webglFramebuffer[Q].length;ue++)s.deleteFramebuffer(M.__webglFramebuffer[Q][ue]);else s.deleteFramebuffer(M.__webglFramebuffer[Q]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)s.deleteFramebuffer(M.__webglFramebuffer[Q]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)M.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let re=E.textures;for(let Q=0,ue=re.length;Q<ue;Q++){let pe=n.get(re[Q]);pe.__webglTexture&&(s.deleteTexture(pe.__webglTexture),a.memory.textures--),n.remove(re[Q])}n.remove(E)}let H=0;function Z(){H=0}function J(){return H}function we(E){H=E}function Ne(){let E=H;return E>=i.maxTextures&&We("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+i.maxTextures),H+=1,E}function X(E){let M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.mipmapsAutoUpdate),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function ge(E,M){let k=n.get(E);if(E.isVideoTexture&&qe(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&k.__version!==E.version){let re=E.image;if(re===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{be(k,E,M);return}}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+M)}function Fe(E,M){let k=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){be(k,E,M);return}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+M)}function ke(E,M){let k=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){be(k,E,M);return}t.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+M)}function Ee(E,M){let k=n.get(E);if(E.version>0&&k.__version!==E.version){Pe(k,E,M);return}t.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+M)}let Xe={[ci]:s.REPEAT,[Bn]:s.CLAMP_TO_EDGE,[tr]:s.MIRRORED_REPEAT},vt={[Bt]:s.NEAREST,[bc]:s.NEAREST_MIPMAP_NEAREST,[Rs]:s.NEAREST_MIPMAP_LINEAR,[Ht]:s.LINEAR,[Sr]:s.LINEAR_MIPMAP_NEAREST,[Gn]:s.LINEAR_MIPMAP_LINEAR},Je={[Mf]:s.NEVER,[Bh]:s.ALWAYS,[Sf]:s.LESS,[Uh]:s.LEQUAL,[Tf]:s.EQUAL,[Oh]:s.GEQUAL,[Af]:s.GREATER,[wf]:s.NOTEQUAL};function ot(E,M){if(M.type===xn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Ht||M.magFilter===Sr||M.magFilter===Rs||M.magFilter===Gn||M.minFilter===Ht||M.minFilter===Sr||M.minFilter===Rs||M.minFilter===Gn)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,Xe[M.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,Xe[M.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,Xe[M.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,vt[M.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,vt[M.minFilter]),M.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,Je[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Bt||M.minFilter!==Rs&&M.minFilter!==Gn||M.type===xn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");s.texParameterf(E,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function lt(E,M){let k=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",F),C(M));let re=M.source,Q=f.get(re);Q===void 0&&(Q={},f.set(re,Q));let ue=X(M);if(ue!==E.__cacheKey){Q[ue]===void 0&&(Q[ue]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Q[ue].usedTimes++;let pe=Q[E.__cacheKey];pe!==void 0&&(Q[E.__cacheKey].usedTimes--,pe.usedTimes===0&&z(M)),E.__cacheKey=ue,E.__webglTexture=Q[ue].texture}return k}function ae(E,M,k){return Math.floor(Math.floor(E/k)/M)}function ve(E,M,k,re){let ue=E.updateRanges;if(ue.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,k,re,M.data);else{ue.sort((P,se)=>P.start-se.start);let pe=0;for(let P=1;P<ue.length;P++){let se=ue[pe],Y=ue[P],me=se.start+se.count,fe=ae(Y.start,M.width,4),he=ae(se.start,M.width,4);Y.start<=me+1&&fe===he&&ae(Y.start+Y.count-1,M.width,4)===fe?se.count=Math.max(se.count,Y.start+Y.count-se.start):(++pe,ue[pe]=Y)}ue.length=pe+1;let ee=t.getParameter(s.UNPACK_ROW_LENGTH),ne=t.getParameter(s.UNPACK_SKIP_PIXELS),_e=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let P=0,se=ue.length;P<se;P++){let Y=ue[P],me=Math.floor(Y.start/4),fe=Math.ceil(Y.count/4),he=me%M.width,Ue=Math.floor(me/M.width),st=fe,de=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,he),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ue),t.texSubImage2D(s.TEXTURE_2D,0,he,Ue,st,de,k,re,M.data)}E.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ee),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(s.UNPACK_SKIP_ROWS,_e)}}function be(E,M,k){let re=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(re=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(re=s.TEXTURE_3D);let Q=lt(E,M),ue=M.source;t.bindTexture(re,E.__webglTexture,s.TEXTURE0+k);let pe=n.get(ue);if(ue.version!==pe.__version||Q===!0){if(t.activeTexture(s.TEXTURE0+k),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let de=dt.getPrimaries(dt.workingColorSpace),je=M.colorSpace===Hi?null:dt.getPrimaries(M.colorSpace),rt=M.colorSpace===Hi||de===je?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt)}t.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment);let ne=b(M.image,!1,i.maxTextureSize);ne=Te(M,ne);let _e=r.convert(M.format,M.colorSpace),P=r.convert(M.type),se=w(M.internalFormat,_e,P,M.normalized,M.colorSpace,M.isVideoTexture);ot(re,M);let Y,me=M.mipmaps,fe=M.isVideoTexture!==!0,he=pe.__version===void 0||Q===!0,Ue=ue.dataReady,st=S(M,ne);if(M.isDepthTexture)se=v(M.format===Gi,M.type),he&&(fe?t.texStorage2D(s.TEXTURE_2D,1,se,ne.width,ne.height):t.texImage2D(s.TEXTURE_2D,0,se,ne.width,ne.height,0,_e,P,null));else if(M.isDataTexture)if(me.length>0){fe&&he&&t.texStorage2D(s.TEXTURE_2D,st,se,me[0].width,me[0].height);for(let de=0,je=me.length;de<je;de++)Y=me[de],fe?Ue&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,Y.width,Y.height,_e,P,Y.data):t.texImage2D(s.TEXTURE_2D,de,se,Y.width,Y.height,0,_e,P,Y.data);M.generateMipmaps=!1}else fe?(he&&t.texStorage2D(s.TEXTURE_2D,st,se,ne.width,ne.height),Ue&&ve(M,ne,_e,P)):t.texImage2D(s.TEXTURE_2D,0,se,ne.width,ne.height,0,_e,P,ne.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){fe&&he&&t.texStorage3D(s.TEXTURE_2D_ARRAY,st,se,me[0].width,me[0].height,ne.depth);for(let de=0,je=me.length;de<je;de++)if(Y=me[de],M.format!==Hn)if(_e!==null)if(fe){if(Ue)if(M.layerUpdates.size>0){let rt=Yh(Y.width,Y.height,M.format,M.type);for(let Re of M.layerUpdates){let yt=Y.data.subarray(Re*rt/Y.data.BYTES_PER_ELEMENT,(Re+1)*rt/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,Re,Y.width,Y.height,1,_e,yt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,0,Y.width,Y.height,ne.depth,_e,Y.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,de,se,Y.width,Y.height,ne.depth,0,Y.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?Ue&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,0,Y.width,Y.height,ne.depth,_e,P,Y.data):t.texImage3D(s.TEXTURE_2D_ARRAY,de,se,Y.width,Y.height,ne.depth,0,_e,P,Y.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{fe&&he&&t.texStorage2D(s.TEXTURE_2D,st,se,me[0].width,me[0].height);for(let de=0,je=me.length;de<je;de++)Y=me[de],M.format!==Hn?_e!==null?fe?Ue&&t.compressedTexSubImage2D(s.TEXTURE_2D,de,0,0,Y.width,Y.height,_e,Y.data):t.compressedTexImage2D(s.TEXTURE_2D,de,se,Y.width,Y.height,0,Y.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Ue&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,Y.width,Y.height,_e,P,Y.data):t.texImage2D(s.TEXTURE_2D,de,se,Y.width,Y.height,0,_e,P,Y.data)}else if(M.isDataArrayTexture)if(fe){if(he&&t.texStorage3D(s.TEXTURE_2D_ARRAY,st,se,ne.width,ne.height,ne.depth),Ue)if(M.layerUpdates.size>0){let de=Yh(ne.width,ne.height,M.format,M.type);for(let je of M.layerUpdates){let rt=ne.data.subarray(je*de/ne.data.BYTES_PER_ELEMENT,(je+1)*de/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,je,ne.width,ne.height,1,_e,P,rt)}M.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,_e,P,ne.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,se,ne.width,ne.height,ne.depth,0,_e,P,ne.data);else if(M.isData3DTexture)fe?(he&&t.texStorage3D(s.TEXTURE_3D,st,se,ne.width,ne.height,ne.depth),Ue&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,_e,P,ne.data)):t.texImage3D(s.TEXTURE_3D,0,se,ne.width,ne.height,ne.depth,0,_e,P,ne.data);else if(M.isFramebufferTexture){if(he)if(fe)t.texStorage2D(s.TEXTURE_2D,st,se,ne.width,ne.height);else{let de=ne.width,je=ne.height;for(let rt=0;rt<st;rt++)t.texImage2D(s.TEXTURE_2D,rt,se,de,je,0,_e,P,null),de>>=1,je>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in s){let de=s.canvas;if(de.hasAttribute("layoutsubtree")||de.setAttribute("layoutsubtree","true"),ne.parentNode!==de){de.appendChild(ne),u.add(M),de.onpaint=je=>{let rt=je.changedElements;for(let Re of u)rt.includes(Re.image)&&(Re.needsUpdate=!0)},de.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,ne);else{let rt=s.RGBA,Re=s.RGBA,yt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,rt,Re,yt,ne)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(me.length>0){if(fe&&he){let de=Ie(me[0]);t.texStorage2D(s.TEXTURE_2D,st,se,de.width,de.height)}for(let de=0,je=me.length;de<je;de++)Y=me[de],fe?Ue&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,_e,P,Y):t.texImage2D(s.TEXTURE_2D,de,se,_e,P,Y);M.generateMipmaps=!1}else if(fe){if(he){let de=Ie(ne);t.texStorage2D(s.TEXTURE_2D,st,se,de.width,de.height)}Ue&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,_e,P,ne)}else t.texImage2D(s.TEXTURE_2D,0,se,_e,P,ne);y(M)&&M.mipmapsAutoUpdate===!0&&_(re),pe.__version=ue.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function Pe(E,M,k){if(M.image.length!==6)return;let re=lt(E,M),Q=M.source;t.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+k);let ue=n.get(Q);if(Q.version!==ue.__version||re===!0){t.activeTexture(s.TEXTURE0+k);let pe=dt.getPrimaries(dt.workingColorSpace),ee=M.colorSpace===Hi?null:dt.getPrimaries(M.colorSpace),ne=M.colorSpace===Hi||pe===ee?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let _e=M.isCompressedTexture||M.image[0].isCompressedTexture,P=M.image[0]&&M.image[0].isDataTexture,se=[];for(let Re=0;Re<6;Re++)!_e&&!P?se[Re]=b(M.image[Re],!0,i.maxCubemapSize):se[Re]=P?M.image[Re].image:M.image[Re],se[Re]=Te(M,se[Re]);let Y=se[0],me=r.convert(M.format,M.colorSpace),fe=r.convert(M.type),he=w(M.internalFormat,me,fe,M.normalized,M.colorSpace),Ue=M.isVideoTexture!==!0,st=ue.__version===void 0||re===!0,de=Q.dataReady,je=S(M,Y);ot(s.TEXTURE_CUBE_MAP,M);let rt;if(M.isDepthTexture){if(he=v(M.format===Gi,M.type),st)if(Ue)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,he,Y.width,Y.height);else for(let Re=0;Re<6;Re++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,he,Y.width,Y.height,0,me,fe,null)}else if(_e){Ue&&st&&t.texStorage2D(s.TEXTURE_CUBE_MAP,je,he,Y.width,Y.height);for(let Re=0;Re<6;Re++){rt=se[Re].mipmaps;for(let yt=0;yt<rt.length;yt++){let Gt=rt[yt];M.format!==Hn?me!==null?Ue?de&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,yt,0,0,Gt.width,Gt.height,me,Gt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,yt,he,Gt.width,Gt.height,0,Gt.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,yt,0,0,Gt.width,Gt.height,me,fe,Gt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,yt,he,Gt.width,Gt.height,0,me,fe,Gt.data)}}}else{if(rt=M.mipmaps,Ue&&st){rt.length>0&&je++;let Re=Ie(se[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,je,he,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(P){Ue?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,se[Re].width,se[Re].height,me,fe,se[Re].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,he,se[Re].width,se[Re].height,0,me,fe,se[Re].data);for(let yt=0;yt<rt.length;yt++){let En=rt[yt].image[Re].image;Ue?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,yt+1,0,0,En.width,En.height,me,fe,En.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,yt+1,he,En.width,En.height,0,me,fe,En.data)}}else{Ue?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,me,fe,se[Re]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,he,me,fe,se[Re]);for(let yt=0;yt<rt.length;yt++){let Gt=rt[yt];Ue?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,yt+1,0,0,me,fe,Gt.image[Re]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,yt+1,he,me,fe,Gt.image[Re])}}}y(M)&&M.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),ue.__version=Q.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function ye(E,M,k,re,Q,ue){let pe=r.convert(k.format,k.colorSpace),ee=r.convert(k.type),ne=w(k.internalFormat,pe,ee,k.normalized,k.colorSpace),_e=n.get(M),P=n.get(k);if(P.__renderTarget=M,!_e.__hasExternalTextures){let se=Math.max(1,M.width>>ue),Y=Math.max(1,M.height>>ue);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?t.texImage3D(Q,ue,ne,se,Y,M.depth,0,pe,ee,null):t.texImage2D(Q,ue,ne,se,Y,0,pe,ee,null)}t.bindFramebuffer(s.FRAMEBUFFER,E),$(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,re,Q,P.__webglTexture,0,Me(M)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,re,Q,P.__webglTexture,ue),t.bindFramebuffer(s.FRAMEBUFFER,null)}function nt(E,M,k){if(s.bindRenderbuffer(s.RENDERBUFFER,E),M.depthBuffer){let re=M.depthTexture,Q=re&&re.isDepthTexture?re.type:null,ue=v(M.stencilBuffer,Q),pe=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;$(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Me(M),ue,M.width,M.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,Me(M),ue,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,ue,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,E)}else{let re=M.textures;for(let Q=0;Q<re.length;Q++){let ue=re[Q],pe=r.convert(ue.format,ue.colorSpace),ee=r.convert(ue.type),ne=w(ue.internalFormat,pe,ee,ue.normalized,ue.colorSpace);$(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Me(M),ne,M.width,M.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,Me(M),ne,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,ne,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function He(E,M,k){let re=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(M.depthTexture);Q.__renderTarget=M;let ue=re?M.depthTexture.image[0]:M.depthTexture.image;(!Q.__webglTexture||ue.width!==M.width||ue.height!==M.height)&&(ue.width=M.width,ue.height=M.height,M.depthTexture.needsUpdate=!0),re?Ee(M.depthTexture,0):ge(M.depthTexture,0);let pe=Q.__webglTexture,ee=Me(M),ne=re?s.TEXTURE_CUBE_MAP_POSITIVE_X+k:s.TEXTURE_2D,_e=M.depthTexture.format===Gi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(M.depthTexture.format===Pi)$(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_e,ne,pe,0,ee):s.framebufferTexture2D(s.FRAMEBUFFER,_e,ne,pe,0);else if(M.depthTexture.format===Gi)$(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_e,ne,pe,0,ee):s.framebufferTexture2D(s.FRAMEBUFFER,_e,ne,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function O(E){let M=n.get(E),k=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){let re=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),re){let Q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,re.removeEventListener("dispose",Q)};re.addEventListener("dispose",Q),M.__depthDisposeCallback=Q}M.__boundDepthTexture=re}if(E.depthTexture&&!M.__autoAllocateDepthBuffer)if(k)for(let re=0;re<6;re++)He(M.__webglFramebuffer[re],E,re);else E.texture.mipmaps.length>0?He(M.__webglFramebuffer[0],E,0):He(M.__webglFramebuffer,E,0);else if(k){M.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[re]),M.__webglDepthbuffer[re]===void 0)M.__webglDepthbuffer[re]=s.createRenderbuffer(),nt(M.__webglDepthbuffer[re],E,!1);else{let Q=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ue=M.__webglDepthbuffer[re];s.bindRenderbuffer(s.RENDERBUFFER,ue),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ue)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),nt(M.__webglDepthbuffer,E,!1);else{let Q=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ue=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ue),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ue)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ie(E,M,k){let re=n.get(E);M!==void 0&&ye(re.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&O(E)}function ce(E){let M=E.texture,k=n.get(E),re=n.get(M);E.addEventListener("dispose",B),C(E);let Q=E.textures,ue=E.isWebGLCubeRenderTarget===!0,pe=Q.length>1;if(pe||(re.__webglTexture===void 0&&(re.__webglTexture=s.createTexture()),re.__version=M.version,a.memory.textures++),ue){k.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(M.mipmaps.length>0){k.__webglFramebuffer[ee]=[];for(let ne=0;ne<M.mipmaps.length;ne++)k.__webglFramebuffer[ee][ne]=s.createFramebuffer()}else k.__webglFramebuffer[ee]=s.createFramebuffer()}else{if(M.mipmaps.length>0){k.__webglFramebuffer=[];for(let ee=0;ee<M.mipmaps.length;ee++)k.__webglFramebuffer[ee]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(pe)for(let ee=0,ne=Q.length;ee<ne;ee++){let _e=n.get(Q[ee]);_e.__webglTexture===void 0&&(_e.__webglTexture=s.createTexture(),a.memory.textures++)}if(E.samples>0&&$(E)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ee=0;ee<Q.length;ee++){let ne=Q[ee];k.__webglColorRenderbuffer[ee]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[ee]);let _e=r.convert(ne.format,ne.colorSpace),P=r.convert(ne.type),se=w(ne.internalFormat,_e,P,ne.normalized,ne.colorSpace,E.isXRRenderTarget===!0),Y=Me(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,se,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ee,s.RENDERBUFFER,k.__webglColorRenderbuffer[ee])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),nt(k.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ue){t.bindTexture(s.TEXTURE_CUBE_MAP,re.__webglTexture),ot(s.TEXTURE_CUBE_MAP,M);for(let ee=0;ee<6;ee++)if(M.mipmaps.length>0)for(let ne=0;ne<M.mipmaps.length;ne++)ye(k.__webglFramebuffer[ee][ne],E,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ne);else ye(k.__webglFramebuffer[ee],E,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);y(M)?_(s.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let ee=0,ne=Q.length;ee<ne;ee++){let _e=Q[ee],P=n.get(_e),se=s.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(se=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(se,P.__webglTexture),ot(se,_e),ye(k.__webglFramebuffer,E,_e,s.COLOR_ATTACHMENT0+ee,se,0),y(_e)&&_(se)}t.unbindTexture()}else{let ee=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ee=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ee,re.__webglTexture),ot(ee,M),M.mipmaps.length>0)for(let ne=0;ne<M.mipmaps.length;ne++)ye(k.__webglFramebuffer[ne],E,M,s.COLOR_ATTACHMENT0,ee,ne);else ye(k.__webglFramebuffer,E,M,s.COLOR_ATTACHMENT0,ee,0);y(M)?_(ee):M.mipmaps.length>0&&s.texParameteri(ee,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&O(E)}function I(E){let M=E.textures;for(let k=0,re=M.length;k<re;k++){let Q=M[k];if(y(Q)&&Q.mipmapsAutoUpdate===!0){let ue=T(E),pe=n.get(Q).__webglTexture;t.bindTexture(ue,pe),_(ue),t.unbindTexture()}}}let Ze=[];function xe(E){if(E.samples>0){if($(E)===!1){let M=E.textures,k=E.width,re=E.height,Q=s.COLOR_BUFFER_BIT,ue=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pe=n.get(E),ee=M.length>1;if(ee)for(let _e=0;_e<M.length;_e++)t.bindFramebuffer(s.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let _e=0;_e<M.length;_e++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),ee){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,pe.__webglColorRenderbuffer[_e]);let P=n.get(M[_e]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,P,0)}s.blitFramebuffer(0,0,k,re,0,0,k,re,Q,s.NEAREST),c===!0&&(Ze.length=0,Ze.push(s.COLOR_ATTACHMENT0+_e),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Ze.push(ue),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ze))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ee)for(let _e=0;_e<M.length;_e++){t.bindFramebuffer(s.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.RENDERBUFFER,pe.__webglColorRenderbuffer[_e]);let P=n.get(M[_e]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.TEXTURE_2D,P,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&c){let M=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function Me(E){return Math.min(i.maxSamples,E.samples)}function $(E){let M=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function qe(E){let M=a.render.frame;h.get(E)!==M&&(h.set(E,M),E.update())}function Te(E,M){let k=E.colorSpace,re=E.format,Q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||k!==pn&&k!==Hi&&(dt.getTransfer(k)===St?(re!==Hn||Q!==Mn)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",k)),M}function Ie(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=Ne,this.resetTextureUnits=Z,this.getTextureUnits=J,this.setTextureUnits=we,this.setTexture2D=ge,this.setTexture2DArray=Fe,this.setTexture3D=ke,this.setTextureCube=Ee,this.rebindTextures=ie,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=O,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=$,this.dispose=U}function r_(s,e){function t(n,i=Hi){let r,a=dt.getTransfer(i);if(n===Mn)return s.UNSIGNED_BYTE;if(n===_c)return s.UNSIGNED_SHORT_4_4_4_4;if(n===vc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Lh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ph)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ch)return s.BYTE;if(n===Ih)return s.SHORT;if(n===Tr)return s.UNSIGNED_SHORT;if(n===xc)return s.INT;if(n===$n)return s.UNSIGNED_INT;if(n===xn)return s.FLOAT;if(n===Qn)return s.HALF_FLOAT;if(n===Dh)return s.ALPHA;if(n===Fh)return s.RGB;if(n===Hn)return s.RGBA;if(n===Pi)return s.DEPTH_COMPONENT;if(n===Gi)return s.DEPTH_STENCIL;if(n===Ar)return s.RED;if(n===yc)return s.RED_INTEGER;if(n===ns)return s.RG;if(n===Mc)return s.RG_INTEGER;if(n===Sc)return s.RGBA_INTEGER;if(n===Oa||n===Ba||n===ka||n===za)if(a===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tc||n===Ac||n===wc||n===Ec)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rc||n===Cc||n===Ic||n===Lc||n===Pc||n===Ga||n===Dc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rc||n===Cc)return a===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ic)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Lc)return r.COMPRESSED_R11_EAC;if(n===Pc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ga)return r.COMPRESSED_RG11_EAC;if(n===Dc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fc||n===Nc||n===Uc||n===Oc||n===Bc||n===kc||n===zc||n===Gc||n===Hc||n===Vc||n===Wc||n===qc||n===Xc||n===jc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Oc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kc||n===Jc||n===Yc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Kc)return a===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zc||n===$c||n===Ha||n===Qc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var a_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o_=`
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

}`,ru=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ua(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ln({vertexShader:a_,fragmentShader:o_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new Fi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},au=class extends li{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new ru,m={},b=t.getContextAttributes(),y=null,_=null,T=[],w=[],v=new le,S=null,C=null,R=new Jt;R.viewport=new Tt;let F=new Jt;F.viewport=new Tt;let B=[R,F],W=new uc,D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ge=T[X];return ge===void 0&&(ge=new ar,T[X]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(X){let ge=T[X];return ge===void 0&&(ge=new ar,T[X]=ge),ge.getGripSpace()},this.getHand=function(X){let ge=T[X];return ge===void 0&&(ge=new ar,T[X]=ge),ge.getHandSpace()};function q(X){let ge=w.indexOf(X.inputSource);if(ge===-1)return;let Fe=T[ge];Fe!==void 0&&(Fe.update(X.inputSource,X.frame,l||a),Fe.dispatchEvent({type:X.type,data:X.inputSource}))}function z(){i.removeEventListener("select",q),i.removeEventListener("selectstart",q),i.removeEventListener("selectend",q),i.removeEventListener("squeeze",q),i.removeEventListener("squeezestart",q),i.removeEventListener("squeezeend",q),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",te);for(let X=0;X<T.length;X++){let ge=w[X];ge!==null&&(w[X]=null,T[X].disconnect(ge))}D=null,U=null,g.reset();for(let X in m)delete m[X];if(e.setRenderTarget(y),f=null,d=null,u=null,i=null,_=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(v.width,v.height,!1),C!==null){let X=C.camera;X.fov=C.fov,X.zoom=C.zoom,X.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",q),i.addEventListener("selectstart",q),i.addEventListener("selectend",q),i.addEventListener("squeeze",q),i.addEventListener("squeezestart",q),i.addEventListener("squeezeend",q),i.addEventListener("end",z),i.addEventListener("inputsourceschange",te),b.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Fe=null,ke=null,Ee=null;b.depth&&(Ee=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Fe=b.stencil?Gi:Pi,ke=b.stencil?Cs:$n);let Xe={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Xe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Ln(d.textureWidth,d.textureHeight,{format:Hn,type:Mn,depthTexture:new Di(d.textureWidth,d.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,Fe),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Fe={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,Fe),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Ln(f.framebufferWidth,f.framebufferHeight,{format:Hn,type:Mn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Ne.setContext(i),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function te(X){for(let ge=0;ge<X.removed.length;ge++){let Fe=X.removed[ge],ke=w.indexOf(Fe);ke>=0&&(w[ke]=null,T[ke].disconnect(Fe))}for(let ge=0;ge<X.added.length;ge++){let Fe=X.added[ge],ke=w.indexOf(Fe);if(ke===-1){for(let Xe=0;Xe<T.length;Xe++)if(Xe>=w.length){w.push(Fe),ke=Xe;break}else if(w[Xe]===null){w[Xe]=Fe,ke=Xe;break}if(ke===-1)break}let Ee=T[ke];Ee&&Ee.connect(Fe)}}function H(X,ge){ge===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ge.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let ge=X.near,Fe=X.far;g.texture!==null&&(g.depthNear>0&&(ge=g.depthNear),g.depthFar>0&&(Fe=g.depthFar)),W.near=F.near=R.near=ge,W.far=F.far=R.far=Fe,(D!==W.near||U!==W.far)&&(i.updateRenderState({depthNear:W.near,depthFar:W.far}),D=W.near,U=W.far),W.layers.mask=X.layers.mask|6,R.layers.mask=W.layers.mask&-5,F.layers.mask=W.layers.mask&-3;let ke=X.parent,Ee=W.cameras;H(W,ke);for(let Xe=0;Xe<Ee.length;Xe++)H(Ee[Xe],ke);W.projectionMatrix.copy(R.projectionMatrix),W.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&X.isPerspectiveCamera&&(C={camera:X,fov:X.fov,zoom:X.zoom}),Z(X,W,ke)};function Z(X,ge,Fe){Fe===null?X.matrix.copy(ge.matrixWorld):(X.matrix.copy(Fe.matrixWorld),X.matrix.invert(),X.matrix.multiply(ge.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ge.projectionMatrix),X.projectionMatrixInverse.copy(ge.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=gs*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(X){c=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(W)},this.getCameraTexture=function(X){return m[X]};let J=null;function we(X,ge){if(h=ge.getViewerPose(l||a),p=ge,h!==null){let Fe=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let ke=!1;Fe.length!==W.cameras.length&&(W.cameras.length=0,ke=!0);for(let Je=0;Je<Fe.length;Je++){let ot=Fe[Je],lt=null;if(f!==null)lt=f.getViewport(ot);else{let ve=u.getViewSubImage(d,ot);lt=ve.viewport,Je===0&&(e.setRenderTargetTextures(_,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(_))}let ae=B[Je];ae===void 0&&(ae=new Jt,ae.layers.enable(Je),ae.viewport=new Tt,B[Je]=ae),ae.matrix.fromArray(ot.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(ot.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(lt.x,lt.y,lt.width,lt.height),Je===0&&(W.matrix.copy(ae.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),ke===!0&&W.cameras.push(ae)}let Ee=i.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Je=u.getDepthInformation(Fe[0]);Je&&Je.isValid&&Je.texture&&g.init(Je,i.renderState)}if(Ee&&Ee.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let Je=0;Je<Fe.length;Je++){let ot=Fe[Je].camera;if(ot){let lt=m[ot];lt||(lt=new ua,m[ot]=lt);let ae=u.getCameraImage(ot);lt.sourceTexture=ae}}}}for(let Fe=0;Fe<T.length;Fe++){let ke=w[Fe],Ee=T[Fe];ke!==null&&Ee!==void 0&&Ee.update(ke,ge,l||a)}J&&J(X,ge),ge.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ge}),p=null}let Ne=new ap;Ne.setAnimationLoop(we),this.setAnimationLoop=function(X){J=X},this.dispose=function(){}}},c_=new Ke,gp=new it;gp.set(-1,0,0,0,1,0,0,0,1);function l_(s,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,jh(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,b,y,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,b,y):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Yt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Yt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=e.get(m),y=b.envMap,_=b.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(c_.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(gp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,b,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=y*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,b){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Yt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let b=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function h_(s,e,t,n){let i={},r={};function a(b,y){let _=y.program;n.uniformBlockBinding(b,_,i[b.id])}function o(b,y){let _=i[b.id];_===void 0&&(p(b),_=c(b),i[b.id]=_,b.addEventListener("dispose",g));let T=y.program;n.updateUBOMapping(b,T);let w=e.render.frame;r[b.id]!==w&&(l(b),r[b.id]=w)}function c(b){let y=s.createBuffer(),_=b.__size,T=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,_,T),s.bindBuffer(s.UNIFORM_BUFFER,null),y}function l(b){let y=i[b.id],_=b.uniforms,T=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let w=0,v=_.length;w<v;w++){let S=_[w];if(Array.isArray(S))for(let C=0,R=S.length;C<R;C++)h(S[C],w,C,T);else h(S,w,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(b,y,_,T){if(d(b,y,_,T)===!0){let w=b.__offset,v=b.value;if(Array.isArray(v)){let S=0;for(let C=0;C<v.length;C++){let R=v[C],F=x(R,!0);u(R,b.__data,S),S+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,b.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,b.__data)}}function u(b,y,_){typeof b=="number"||typeof b=="boolean"?y[_]=b:b.isMatrix3?(y[_]=b.elements[0],y[_+1]=b.elements[1],y[_+2]=b.elements[2],y[_+3]=0,y[_+4]=b.elements[3],y[_+5]=b.elements[4],y[_+6]=b.elements[5],y[_+7]=0,y[_+8]=b.elements[6],y[_+9]=b.elements[7],y[_+10]=b.elements[8],y[_+11]=0):ArrayBuffer.isView(b)?y.set(b.subarray(0,y.length-_),_):b.toArray(y,_)}function d(b,y,_,T){let w=b.value,v=y+"_"+_;if(Array.isArray(w)){T[v]===void 0&&(T[v]=[]);let S=T[v],C=!1;for(let R=0;R<w.length;R++)f(w[R],S,R)===!0&&(C=!0);return C}return f(w,T,v)}function f(b,y,_){if(y[_]===void 0)return typeof b=="number"||typeof b=="boolean"?y[_]=b:ArrayBuffer.isView(b)?y[_]=b.slice():y[_]=b.clone(),!0;{let T=y[_];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return y[_]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(T.equals(b)===!1)return T.copy(b),!0}}return!1}function p(b){let y=b.uniforms,_=0,T=16;for(let v=0,S=y.length;v<S;v++){let C=Array.isArray(y[v])?y[v]:[y[v]];for(let R=0,F=C.length;R<F;R++){let B=C[R],W=Array.isArray(B.value)?B.value:[B.value],D=Array.isArray(y[v])||Array.isArray(B.value),U=_;for(let z=0,te=W.length;z<te;z++){let H=W[z],Z=x(H,D),J=_%T,we=J%Z.boundary,Ne=J+we;_+=we,Ne!==0&&T-Ne<Z.storage&&(_+=T-Ne),z===0&&(U=_),_+=Z.storage}let q=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new q((_-U)/Float32Array.BYTES_PER_ELEMENT),B.__offset=U}}let w=_%T;return w>0&&(_+=T-w),b.__size=_,b.__cache={},this}function x(b,y){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=16,_.storage=48):b.isMatrix4?(_.boundary=16,_.storage=64):b.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(_.boundary=16,_.storage=b.byteLength):We("WebGLRenderer: Unsupported uniform value type.",b),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(b){let y=b.target;y.removeEventListener("dispose",g),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function m(){for(let b in i)s.deleteBuffer(i[b]);i={},r={}}return{bind:a,update:o,dispose:m}}var u_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xi=null;function d_(){return xi===null&&(xi=new hi(u_,16,16,ns,Qn),xi.name="DFG_LUT",xi.minFilter=Ht,xi.magFilter=Ht,xi.wrapS=Bn,xi.wrapT=Bn,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi}var sl=class{constructor(e={}){let{canvas:t=Ef(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Mn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=f,g=new Set([Sc,Mc,yc]),m=new Set([Mn,$n,Tr,Cs,_c,vc]),b=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},T=null,w=null,v=[],S=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,F=!1,B=null,W=null,D=null,U=null;this._outputColorSpace=Ft;let q=0,z=0,te=null,H=-1,Z=null,J=new Tt,we=new Tt,Ne=null,X=new Be(0),ge=0,Fe=t.width,ke=t.height,Ee=1,Xe=null,vt=null,Je=new Tt(0,0,Fe,ke),ot=new Tt(0,0,Fe,ke),lt=!1,ae=new Qi,ve=new jo,be=!1,Pe=!1,ye=new Ke,nt=new L,He=new Tt,O={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function ce(){return te===null?Ee:1}let I=n;function Ze(A,N){return t.getContext(A,N)}let xe,Me,$,qe,Te,Ie,E,M,k,re,Q,ue,pe,ee,ne,_e,P,se,Y,me,fe,he,Ue;try{let A={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",je,!1),t.addEventListener("webglcontextrestored",rt,!1),t.addEventListener("webglcontextcreationerror",Re,!1),I===null){let N="webgl2";if(I=Ze(N,A),I===null)throw Ze(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(A){throw t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),Qe("WebGLRenderer: "+A.message),A}function st(){xe=new S1(I),xe.init(),fe=new r_(I,xe),Me=new d1(I,xe,e,fe),$=new i_(I,xe),Me.reversedDepthBuffer&&d&&$.buffers.depth.setReversed(!0),W=I.createFramebuffer(),D=I.createFramebuffer(),U=I.createFramebuffer(),qe=new w1(I),Te=new Vx,Ie=new s_(I,xe,$,Te,Me,fe,qe),E=new M1(R),M=new R0(I),he=new h1(I,M),k=new T1(I,M,qe,he),re=new R1(I,k,M,he,qe),se=new E1(I,Me,Ie),ne=new f1(Te),Q=new Hx(R,E,xe,Me,he,ne),ue=new l_(R,Te),pe=new qx,ee=new Zx(xe),P=new l1(R,E,$,re,p,c),_e=new n_(R,re,Me),Ue=new h_(I,qe,Me,$),Y=new u1(I,xe,qe),me=new A1(I,xe,qe),qe.programs=Q.programs,R.capabilities=Me,R.extensions=xe,R.properties=Te,R.renderLists=pe,R.shadowMap=_e,R.state=$,R.info=qe}x!==Mn&&(C=new I1(x,t.width,t.height,o,i,r));let de=new au(R,I);this.xr=de,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let A=xe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=xe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Ee},this.setPixelRatio=function(A){A!==void 0&&(Ee=A,this.setSize(Fe,ke,!1))},this.getSize=function(A){return A.set(Fe,ke)},this.setSize=function(A,N,K=!0){if(de.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}Fe=A,ke=N,t.width=Math.floor(A*Ee),t.height=Math.floor(N*Ee),K===!0&&(t.style.width=A+"px",t.style.height=N+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,N)},this.getDrawingBufferSize=function(A){return A.set(Fe*Ee,ke*Ee).floor()},this.setDrawingBufferSize=function(A,N,K){Fe=A,ke=N,Ee=K,t.width=Math.floor(A*K),t.height=Math.floor(N*K),this.setViewport(0,0,A,N)},this.setEffects=function(A){if(x===Mn){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let N=0;N<A.length;N++)if(A[N].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(J)},this.getViewport=function(A){return A.copy(Je)},this.setViewport=function(A,N,K,G){A.isVector4?Je.set(A.x,A.y,A.z,A.w):Je.set(A,N,K,G),$.viewport(J.copy(Je).multiplyScalar(ce()).round())},this.getScissor=function(A){return A.copy(ot)},this.setScissor=function(A,N,K,G){A.isVector4?ot.set(A.x,A.y,A.z,A.w):ot.set(A,N,K,G),$.scissor(we.copy(ot).multiplyScalar(ce()).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(A){$.setScissorTest(lt=A)},this.setOpaqueSort=function(A){Xe=A},this.setTransparentSort=function(A){vt=A},this.getClearColor=function(A){return A.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(A=!0,N=!0,K=!0){let G=0;if(A){let V=!1;if(te!==null){let Ae=te.texture.format;V=g.has(Ae)}if(V){let Ae=te.texture.type,Oe=m.has(Ae),Se=P.getClearColor(),De=P.getClearAlpha(),Ve=Se.r,at=Se.g,mt=Se.b;Oe?(b[0]=Ve,b[1]=at,b[2]=mt,b[3]=De,I.clearBufferuiv(I.COLOR,0,b)):(y[0]=Ve,y[1]=at,y[2]=mt,y[3]=De,I.clearBufferiv(I.COLOR,0,y))}else G|=I.COLOR_BUFFER_BIT}N&&(G|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(G|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&I.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),B=A},this.dispose=function(){t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),P.dispose(),pe.dispose(),ee.dispose(),Ie.dispose(),Te.dispose(),E.dispose(),re.dispose(),k.dispose(),he.dispose(),Ue.dispose(),Q.dispose(),de.dispose(),de.removeEventListener("sessionstart",Kt),de.removeEventListener("sessionend",si),un.stop()};function je(A){A.preventDefault(),Qr("WebGLRenderer: Context Lost."),F=!0}function rt(){Qr("WebGLRenderer: Context Restored."),F=!1;let A=qe.autoReset,N=_e.enabled,K=_e.autoUpdate,G=_e.needsUpdate,V=_e.type;st(),qe.autoReset=A,_e.enabled=N,_e.autoUpdate=K,_e.needsUpdate=G,_e.type=V}function Re(A){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function yt(A){let N=A.target;N.removeEventListener("dispose",yt),Gt(N)}function Gt(A){En(A),Te.remove(A)}function En(A){let N=Te.get(A).programs;N!==void 0&&(N.forEach(function(K){Q.releaseProgram(K)}),A.isShaderMaterial&&Q.releaseShaderCache(A))}this.renderBufferDirect=function(A,N,K,G,V,Ae){N===null&&(N=O);let Oe=V.isMesh&&V.matrixWorld.determinantAffine()<0,Se=jp(A,N,K,G,V);$.setMaterial(G,Oe);let De=K.index,Ve=1;if(G.wireframe===!0){if(De=k.getWireframeAttribute(K),De===void 0)return;Ve=2}let at=K.drawRange,mt=K.attributes.position,ze=at.start*Ve,gt=(at.start+at.count)*Ve;Ae!==null&&(ze=Math.max(ze,Ae.start*Ve),gt=Math.min(gt,(Ae.start+Ae.count)*Ve)),De!==null?(ze=Math.max(ze,0),gt=Math.min(gt,De.count)):mt!=null&&(ze=Math.max(ze,0),gt=Math.min(gt,mt.count));let Wt=gt-ze;if(Wt<0||Wt===1/0)return;he.setup(V,G,Se,K,De);let Ct,wt=Y;if(De!==null&&(Ct=M.get(De),wt=me,wt.setIndex(Ct)),V.isMesh)G.wireframe===!0?($.setLineWidth(G.wireframeLinewidth*ce()),wt.setMode(I.LINES)):wt.setMode(I.TRIANGLES);else if(V.isLine){let sn=G.linewidth;sn===void 0&&(sn=1),$.setLineWidth(sn*ce()),V.isLineSegments?wt.setMode(I.LINES):V.isLineLoop?wt.setMode(I.LINE_LOOP):wt.setMode(I.LINE_STRIP)}else V.isPoints?wt.setMode(I.POINTS):V.isSprite&&wt.setMode(I.TRIANGLES);if(V.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))wt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let sn=V._multiDrawStarts,Ge=V._multiDrawCounts,dn=V._multiDrawCount,Mt=De?M.get(De).bytesPerElement:1,os=Te.get(G).currentProgram.getUniforms();for(let rn=0;rn<dn;rn++)os.setValue(I,"_gl_DrawID",rn),wt.render(sn[rn]/Mt,Ge[rn])}else if(V.isInstancedMesh)wt.renderInstances(ze,Wt,V.count);else if(K.isInstancedBufferGeometry){let sn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ge=Math.min(K.instanceCount,sn);wt.renderInstances(ze,Wt,Ge)}else wt.render(ze,Wt)};function Bs(A,N,K,G){B!==null&&A.isNodeMaterial&&B.setObject(G,A),be===!0&&ne.setState(A,K,!1),A.transparent===!0&&A.side===kt&&A.forceSinglePass===!1?(A.side=Yt,A.needsUpdate=!0,Or(A,N,G),A.side=gi,A.needsUpdate=!0,Or(A,N,G),A.side=kt):Or(A,N,G)}this.compile=function(A,N,K=null){K===null&&(K=A),B!==null&&B.renderStart(A,N,K),w=ee.get(K),w.init(N),S.push(w),K.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),A!==K&&A.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),w.setupLights(),B!==null&&B.updateLights(w.state.lightsArray),Pe=this.localClippingEnabled,be=ne.init(this.clippingPlanes,Pe),be===!0&&ne.setGlobalState(this.clippingPlanes,N),B!==null&&_e.render(w.state.shadowsArray,K,N);let G=new Set;return A.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let Ae=V.material;if(Ae)if(Array.isArray(Ae))for(let Oe=0;Oe<Ae.length;Oe++){let Se=Ae[Oe];Bs(Se,K,N,V),G.add(Se)}else Bs(Ae,K,N,V),G.add(Ae)}),w=S.pop(),B!==null&&B.renderEnd(),G},this.compileAsync=function(A,N,K=null){let G=this.compile(A,N,K);return new Promise(V=>{function Ae(){if(G.forEach(function(Oe){let De=Te.get(Oe).currentProgram;(De===void 0||De.isReady())&&G.delete(Oe)}),G.size===0){V(A);return}setTimeout(Ae,10)}xe.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Nr=null;function et(A){Nr&&Nr(A)}function Kt(){un.stop()}function si(){un.start()}let un=new ap;un.setAnimationLoop(et),typeof self<"u"&&un.setContext(self),this.setAnimationLoop=function(A){Nr=A,de.setAnimationLoop(A),A===null?un.stop():un.start()},de.addEventListener("sessionstart",Kt),de.addEventListener("sessionend",si),this.render=function(A,N){if(N!==void 0&&N.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;B!==null&&B.renderStart(A,N);let K=de.enabled===!0&&de.isPresenting===!0,G=C!==null&&(te===null||K)&&C.begin(R,te);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(N),N=de.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,N,te),w=ee.get(A,S.length),w.init(N),w.state.textureUnits=Ie.getTextureUnits(),S.push(w),ye.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ve.setFromArrayCamera(N):ae.setFromProjectionMatrix(ye,kn,N.reversedDepth),Pe=this.localClippingEnabled,be=ne.init(this.clippingPlanes,Pe),T=pe.get(A,v.length),T.init(),v.push(T),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let Oe=R.xr.getDepthSensingMesh();Oe!==null&&Si(Oe,N,-1/0,R.sortObjects)}Si(A,N,0,R.sortObjects),T.finish(),B!==null&&B.updateLights(w.state.lightsArray),R.sortObjects===!0&&T.sort(Xe,vt),ie=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,ie&&P.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),be===!0&&ne.beginShadows();let V=w.state.shadowsArray;if(_e.render(V,A,N),be===!0&&ne.endShadows(),(G&&C.hasRenderPass())===!1){let Oe=T.opaque,Se=T.transmissive;if(w.setupLights(),N.isArrayCamera){let De=N.cameras;if(Se.length>0)for(let Ve=0,at=De.length;Ve<at;Ve++){let mt=De[Ve];Yu(Oe,Se,A,mt)}ie&&P.render(A);for(let Ve=0,at=De.length;Ve<at;Ve++){let mt=De[Ve];Ur(T,A,mt,mt.viewport)}}else Se.length>0&&Yu(Oe,Se,A,N),ie&&P.render(A),Ur(T,A,N)}te!==null&&z===0&&(Ie.updateMultisampleRenderTarget(te),Ie.updateRenderTargetMipmap(te)),G&&C.end(R),A.isScene===!0&&A.onAfterRender(R,A,N),he.resetDefaultState(),H=-1,Z=null,S.pop(),S.length>0?(w=S[S.length-1],Ie.setTextureUnits(w.state.textureUnits),be===!0&&ne.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,B!==null&&B.renderEnd()};function Si(A,N,K,G){if(A.visible===!1)return;if(A.layers.test(N.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(N);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){let Oe=N.isArrayCamera?ve:ae;if(!A.frustumCulled||A.intersectsFrustum(Oe)){G&&He.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ye);let Se=re.update(A),De=A.material;De.visible&&T.push(A,Se,De,K,He.z,null,N)}}else if(A.isMesh||A.isLine||A.isPoints){let Oe=N.isArrayCamera?ve:ae;if(!A.frustumCulled||A.intersectsFrustum(Oe)){let Se=re.update(A),De=A.material;if(G&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),He.copy(A.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),He.copy(Se.boundingSphere.center)),He.applyMatrix4(A.matrixWorld).applyMatrix4(ye)),Array.isArray(De)){let Ve=Se.groups;for(let at=0,mt=Ve.length;at<mt;at++){let ze=Ve[at],gt=De[ze.materialIndex];gt&&gt.visible&&T.push(A,Se,gt,K,He.z,ze,N)}}else De.visible&&T.push(A,Se,De,K,He.z,null,N)}}}let Ae=A.children;for(let Oe=0,Se=Ae.length;Oe<Se;Oe++)Si(Ae[Oe],N,K,G)}function Ur(A,N,K,G){let{opaque:V,transmissive:Ae,transparent:Oe}=A;w.setupLightsView(K),be===!0&&ne.setGlobalState(R.clippingPlanes,K),G&&$.viewport(J.copy(G)),V.length>0&&ro(V,N,K),Ae.length>0&&ro(Ae,N,K),Oe.length>0&&ro(Oe,N,K),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function Yu(A,N,K,G){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[G.id]===void 0){let ze=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[G.id]=new Ln(1,1,{generateMipmaps:!0,type:ze?Qn:Mn,minFilter:Gn,samples:Math.max(4,Me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let Ae=w.state.transmissionRenderTarget[G.id],Oe=G.viewport||J;Ae.setSize(Oe.z*R.transmissionResolutionScale,Oe.w*R.transmissionResolutionScale);let Se=R.getRenderTarget(),De=R.getActiveCubeFace(),Ve=R.getActiveMipmapLevel();R.setRenderTarget(Ae),R.getClearColor(X),ge=R.getClearAlpha(),ge<1&&R.setClearColor(16777215,.5),R.clear(),ie&&P.render(K);let at=R.toneMapping;R.toneMapping=bi;let mt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),w.setupLightsView(G),be===!0&&ne.setGlobalState(R.clippingPlanes,G),ro(A,K,G),Ie.updateMultisampleRenderTarget(Ae),Ie.updateRenderTargetMipmap(Ae),xe.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let gt=0,Wt=N.length;gt<Wt;gt++){let Ct=N[gt],{object:wt,geometry:sn,material:Ge,group:dn}=Ct;if(Ge.side===kt&&wt.layers.test(G.layers)){let Mt=Ge.side;Ge.side=Yt,Ge.needsUpdate=!0,Zu(wt,K,G,sn,Ge,dn),Ge.side=Mt,Ge.needsUpdate=!0,ze=!0}}ze===!0&&(Ie.updateMultisampleRenderTarget(Ae),Ie.updateRenderTargetMipmap(Ae))}R.setRenderTarget(Se,De,Ve),R.setClearColor(X,ge),mt!==void 0&&(G.viewport=mt),R.toneMapping=at}function ro(A,N,K){let G=N.isScene===!0?N.overrideMaterial:null;for(let V=0,Ae=A.length;V<Ae;V++){let Oe=A[V],{object:Se,geometry:De,group:Ve}=Oe,at=Oe.material;at.allowOverride===!0&&G!==null&&(at=G),Se.layers.test(K.layers)&&Zu(Se,N,K,De,at,Ve)}}function Zu(A,N,K,G,V,Ae){B!==null&&V.isNodeMaterial&&B.setObject(A,V),A.onBeforeRender(R,N,K,G,V,Ae),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),V.onBeforeRender(R,N,K,G,A,Ae),V.transparent===!0&&V.side===kt&&V.forceSinglePass===!1?(V.side=Yt,V.needsUpdate=!0,R.renderBufferDirect(K,N,G,V,A,Ae),V.side=gi,V.needsUpdate=!0,R.renderBufferDirect(K,N,G,V,A,Ae),V.side=kt):R.renderBufferDirect(K,N,G,V,A,Ae),A.onAfterRender(R,N,K,G,V,Ae)}function $u(A){let N=0;for(let K of A)K.texture!==null&&N++;return N}function Or(A,N,K){N.isScene!==!0&&(N=O);let G=Te.get(A),V=w.state.lights,Ae=w.state.shadowsArray,Oe=V.state.version,Se=Q.getParameters(A,V.state,Ae,N,K,w.state.lightProbeGridArray),De=Q.getProgramCacheKey(Se),Ve=G.programs;G.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?N.environment:null,G.fog=N.fog;let at=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;G.envMap=E.get(A.envMap||G.environment,at),G.envMapRotation=G.environment!==null&&A.envMap===null?N.environmentRotation:A.envMapRotation,Ve===void 0&&(A.addEventListener("dispose",yt),Ve=new Map,G.programs=Ve,G.programVariants=new Map);let mt=Ve.get(De);if(mt!==void 0){if(G.currentProgram===mt&&G.lightsStateVersion===Oe)return ed(A,Se),mt}else Se.uniforms=Q.getUniforms(A),B!==null&&A.isNodeMaterial&&B.build(A,K,Se),A.onBeforeCompile(Se,R),mt=Q.acquireProgram(Se,De),Ve.set(De,mt),G.uniforms=Se.uniforms;let ze=G.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ze.clippingPlanes=ne.uniform),ed(A,Se),G.needsLights=Jp(A),G.lightsStateVersion=Oe,G.needsLights&&(ze.ambientLightColor.value=V.state.ambient,ze.lightProbe.value=V.state.probe,ze.sunLights.value=V.state.sun,ze.sunLightShadows.value=V.state.sunShadow,ze.directionalLights.value=V.state.directional,ze.directionalLightShadows.value=V.state.directionalShadow,ze.spotLights.value=V.state.spot,ze.spotLightShadows.value=V.state.spotShadow,ze.rectAreaLights.value=V.state.rectArea,ze.ltc_1.value=V.state.rectAreaLTC1,ze.ltc_2.value=V.state.rectAreaLTC2,ze.pointLights.value=V.state.point,ze.pointLightShadows.value=V.state.pointShadow,ze.hemisphereLights.value=V.state.hemi,ze.sunShadowMatrix.value=V.state.sunShadowMatrix,ze.sunShadowCascade.value=V.state.sunShadowCascade,ze.directionalShadowMatrix.value=V.state.directionalShadowMatrix,ze.spotLightMatrix.value=V.state.spotLightMatrix,ze.spotLightMap.value=V.state.spotLightMap,ze.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=$u(w.state.lightProbeGridArray),G.currentProgram=mt,G.uniformsList=null,mt}function Xp(A,N,K,G,V){let Ae=Te.get(A),Oe=Ae.currentProgram.id+","+G+","+V,Se=Ae.programVariants.get(Oe);return Se===void 0?(Se=Or(A,N,K),Ae.programVariants.set(Oe,Se)):(Ae.currentProgram=Se,Ae.uniformsList=null,Ae.outputColorSpace=G,Ae.toneMapping=V),Se}function Qu(A){if(A.uniformsList===null){let N=A.currentProgram.getUniforms();A.uniformsList=Er.seqWithValue(N.seq,A.uniforms)}return A.uniformsList}function ed(A,N){let K=Te.get(A);K.outputColorSpace=N.outputColorSpace,K.batching=N.batching,K.batchingColor=N.batchingColor,K.instancing=N.instancing,K.instancingColor=N.instancingColor,K.instancingMorph=N.instancingMorph,K.skinning=N.skinning,K.morphTargets=N.morphTargets,K.morphNormals=N.morphNormals,K.morphColors=N.morphColors,K.morphTargetsCount=N.morphTargetsCount,K.numClippingPlanes=N.numClippingPlanes,K.numIntersection=N.numClipIntersection,K.vertexAlphas=N.vertexAlphas,K.vertexTangents=N.vertexTangents,K.toneMapping=N.toneMapping}function jp(A,N,K,G,V){N.isScene!==!0&&(N=O),Ie.resetTextureUnits();let Ae=N.fog,Oe=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?N.environment:null,Se=te===null?R.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:dt.workingColorSpace,De=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ve=E.get(G.envMap||Oe,De),at=G.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,mt=!!K.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),ze=!!K.morphAttributes.position,gt=!!K.morphAttributes.normal,Wt=!!K.morphAttributes.color,Ct=bi;G.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Ct=R.toneMapping);let wt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,sn=wt!==void 0?wt.length:0,Ge=Te.get(G),dn=w.state.lights;if(be===!0&&(Pe===!0||A!==Z)){let Ut=A===Z&&G.id===H;ne.setState(G,A,Ut)}let Mt=!1,os=!1;G.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==dn.state.version||V.isBatchedMesh&&Ge.batching===!1||!V.isBatchedMesh&&Ge.batching===!0||V.isBatchedMesh&&Ge.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ge.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ge.instancing===!1||!V.isInstancedMesh&&Ge.instancing===!0||V.isSkinnedMesh&&Ge.skinning===!1||!V.isSkinnedMesh&&Ge.skinning===!0||V.isInstancedMesh&&Ge.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ge.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ge.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ge.instancingMorph===!1&&V.morphTexture!==null||Ge.envMap!==Ve||G.fog===!0&&Ge.fog!==Ae||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==ne.numPlanes||Ge.numIntersection!==ne.numIntersection)||Ge.vertexAlphas!==at||Ge.vertexTangents!==mt||Ge.morphTargets!==ze||Ge.morphNormals!==gt||Ge.morphColors!==Wt||Ge.morphTargetsCount!==sn||Ge.numLightProbeGrids!==$u(w.state.lightProbeGridArray)?Mt=!0:(Ge.outputColorSpace!==Se||Ge.toneMapping!==Ct)&&(os=!0):(Mt=!0,Ge.__version=G.version);let rn=Ge.currentProgram;(Mt===!0||os===!0)&&(rn=os===!0?Xp(G,N,V,Se,Ct):Or(G,N,V),B&&G.isNodeMaterial&&B.onUpdateProgram(G,rn,Ge));let ao=!1,qi=!1,cs=!1,_t=rn.getUniforms(),nn=Ge.uniforms;if($.useProgram(rn.program)&&(ao=!0,qi=!0,cs=!0),G.id!==H&&(H=G.id,qi=!0),ao||Z!==A){$.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),_t.setValue(I,"projectionMatrix",A.projectionMatrix),_t.setValue(I,"viewMatrix",A.matrixWorldInverse);let en=_t.map.cameraPosition;en!==void 0&&en.setValue(I,nt.setFromMatrixPosition(A.matrixWorld)),Me.logarithmicDepthBuffer&&_t.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&_t.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),Z!==A&&(Z=A,qi=!0,cs=!0)}if(Ge.needsLights&&(dn.state.sunShadowMap.length>0&&_t.setValue(I,"sunShadowMap",dn.state.sunShadowMap,Ie),dn.state.directionalShadowMap.length>0&&_t.setValue(I,"directionalShadowMap",dn.state.directionalShadowMap,Ie),dn.state.spotShadowMap.length>0&&_t.setValue(I,"spotShadowMap",dn.state.spotShadowMap,Ie),dn.state.pointShadowMap.length>0&&_t.setValue(I,"pointShadowMap",dn.state.pointShadowMap,Ie)),V.isSkinnedMesh){_t.setOptional(I,V,"bindMatrix"),_t.setOptional(I,V,"bindMatrixInverse");let Ut=V.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),_t.setValue(I,"boneTexture",Ut.boneTexture,Ie))}V.isBatchedMesh&&(_t.setOptional(I,V,"batchingTexture"),_t.setValue(I,"batchingTexture",V._matricesTexture,Ie),_t.setOptional(I,V,"batchingIdTexture"),_t.setValue(I,"batchingIdTexture",V._indirectTexture,Ie),_t.setOptional(I,V,"batchingColorTexture"),V._colorsTexture!==null&&_t.setValue(I,"batchingColorTexture",V._colorsTexture,Ie));let qn=K.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&se.update(V,K,rn),(qi||Ge.receiveShadow!==V.receiveShadow)&&(Ge.receiveShadow=V.receiveShadow,_t.setValue(I,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&N.environment!==null&&(nn.envMapIntensity.value=N.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=d_()),qi){if(_t.setValue(I,"toneMappingExposure",R.toneMappingExposure),Ge.needsLights&&Kp(nn,cs),Ae&&G.fog===!0&&ue.refreshFogUniforms(nn,Ae),ue.refreshMaterialUniforms(nn,G,Ee,ke,w.state.transmissionRenderTarget[A.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){let Ut=_,en=0;for(let Ti of w.state.lightProbeGridArray)Ti.texture!==null&&(Ut.textures[en]=Ti.texture,Ut.min[en]=Ti.boundingBox.min,Ut.max[en]=Ti.boundingBox.max,Ut.resolution[en]=Ti.resolution,en++);for(let Ti in Ut)Ut[Ti].length=en;nn.probesSH.value=Ut.textures,nn.probesMin.value=Ut.min,nn.probesMax.value=Ut.max,nn.probesResolution.value=Ut.resolution}Er.upload(I,Qu(Ge),nn,Ie)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Er.upload(I,Qu(Ge),nn,Ie),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&_t.setValue(I,"center",V.center),_t.setValue(I,"modelViewMatrix",V.modelViewMatrix),_t.setValue(I,"normalMatrix",V.normalMatrix),_t.setValue(I,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){let Ut=G.uniformsGroups;for(let en=0,Ti=Ut.length;en<Ti;en++){let nd=Ut[en];Ue.update(nd,rn),Ue.bind(nd,rn)}}return rn}function Kp(A,N){A.ambientLightColor.needsUpdate=N,A.lightProbe.needsUpdate=N,A.sunLights.needsUpdate=N,A.sunLightShadows.needsUpdate=N,A.directionalLights.needsUpdate=N,A.directionalLightShadows.needsUpdate=N,A.pointLights.needsUpdate=N,A.pointLightShadows.needsUpdate=N,A.spotLights.needsUpdate=N,A.spotLightShadows.needsUpdate=N,A.rectAreaLights.needsUpdate=N,A.hemisphereLights.needsUpdate=N}function Jp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(A,N,K){let G=Te.get(A);G.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Te.get(A.texture).__webglTexture=N,Te.get(A.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:K,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,N){let K=Te.get(A);K.__webglFramebuffer=N,K.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(A,N=0,K=0){te=A,q=N,z=K;let G=null,V=!1,Ae=!1;if(A){let Se=Te.get(A);if(Se.__useDefaultFramebuffer!==void 0){$.bindFramebuffer(I.FRAMEBUFFER,Se.__webglFramebuffer),J.copy(A.viewport),we.copy(A.scissor),Ne=A.scissorTest,$.viewport(J),$.scissor(we),$.setScissorTest(Ne),H=-1;return}else if(Se.__webglFramebuffer===void 0)Ie.setupRenderTarget(A);else if(Se.__hasExternalTextures)Ie.rebindTextures(A,Te.get(A.texture).__webglTexture,Te.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let at=A.depthTexture;if(Se.__boundDepthTexture!==at){if(at!==null&&Te.has(at)&&(A.width!==at.image.width||A.height!==at.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(A)}}let De=A.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Ae=!0);let Ve=Te.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ve[N])?G=Ve[N][K]:G=Ve[N],V=!0):A.samples>0&&Ie.useMultisampledRTT(A)===!1?G=Te.get(A).__webglMultisampledFramebuffer:Array.isArray(Ve)?G=Ve[K]:G=Ve,J.copy(A.viewport),we.copy(A.scissor),Ne=A.scissorTest}else J.copy(Je).multiplyScalar(Ee).floor(),we.copy(ot).multiplyScalar(Ee).floor(),Ne=lt;if(K!==0&&(G=W),$.bindFramebuffer(I.FRAMEBUFFER,G)&&$.drawBuffers(A,G),$.viewport(J),$.scissor(we),$.setScissorTest(Ne),V){let Se=Te.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+N,Se.__webglTexture,K)}else if(Ae){let Se=N;for(let De=0;De<A.textures.length;De++){let Ve=Te.get(A.textures[De]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+De,Ve.__webglTexture,K,Se)}}else if(A!==null&&K!==0){let Se=Te.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Se.__webglTexture,K)}H=-1};function td(A){let N=Te.get(A);return(N.__readFormat!==A.format||N.__readType!==A.type)&&(N.__readFormat=A.format,N.__readType=A.type,N.__formatReadable=Me.textureFormatReadable(A.format),N.__typeReadable=Me.textureTypeReadable(A.type)),N}this.readRenderTargetPixels=function(A,N,K,G,V,Ae,Oe,Se=0){if(!(A&&A.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Te.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Oe!==void 0&&(De=De[Oe],Array.isArray(De)&&(De=De[0])),De){$.bindFramebuffer(I.FRAMEBUFFER,De);try{let Ve=A.textures[Se],at=Ve.format,mt=Ve.type;A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Se);let ze=td(Ve);if(ze.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ze.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=A.width-G&&K>=0&&K<=A.height-V&&I.readPixels(N,K,G,V,fe.convert(at),fe.convert(mt),Ae)}finally{let Ve=te!==null?Te.get(te).__webglFramebuffer:null;$.bindFramebuffer(I.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(A,N,K,G,V,Ae,Oe,Se=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Te.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Oe!==void 0&&(De=De[Oe],Array.isArray(De)&&(De=De[0])),De)if(N>=0&&N<=A.width-G&&K>=0&&K<=A.height-V){$.bindFramebuffer(I.FRAMEBUFFER,De);let Ve=A.textures[Se],at=Ve.format,mt=Ve.type;A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Se);let ze=td(Ve);if(ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let gt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,gt),I.bufferData(I.PIXEL_PACK_BUFFER,Ae.byteLength,I.STREAM_READ),I.readPixels(N,K,G,V,fe.convert(at),fe.convert(mt),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let Wt=te!==null?Te.get(te).__webglFramebuffer:null;$.bindFramebuffer(I.FRAMEBUFFER,Wt);let Ct=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Cf(I,Ct,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,gt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Ae),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(gt),I.deleteSync(Ct),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,N=null,K=0){let G=Math.pow(2,-K),V=Math.floor(A.image.width*G),Ae=Math.floor(A.image.height*G),Oe=N!==null?N.x:0,Se=N!==null?N.y:0;Ie.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,K,0,0,Oe,Se,V,Ae),$.unbindTexture()},this.copyTextureToTexture=function(A,N,K=null,G=null,V=0,Ae=0){let Oe,Se,De,Ve,at,mt,ze,gt,Wt,Ct=A.isCompressedTexture?A.mipmaps[Ae]:A.image;if(K!==null)Oe=K.max.x-K.min.x,Se=K.max.y-K.min.y,De=K.isBox3?K.max.z-K.min.z:1,Ve=K.min.x,at=K.min.y,mt=K.isBox3?K.min.z:0;else{let _t=Math.pow(2,-V);Oe=Math.floor(Ct.width*_t),Se=Math.floor(Ct.height*_t),A.isDataArrayTexture?De=Ct.depth:A.isData3DTexture?De=Math.floor(Ct.depth*_t):De=1,Ve=0,at=0,mt=0}G!==null?(ze=G.x,gt=G.y,Wt=G.z):(ze=0,gt=0,Wt=0);let wt=fe.convert(N.format),sn=fe.convert(N.type),Ge;N.isData3DTexture?(Ie.setTexture3D(N,0),Ge=I.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ie.setTexture2DArray(N,0),Ge=I.TEXTURE_2D_ARRAY):(Ie.setTexture2D(N,0),Ge=I.TEXTURE_2D),$.activeTexture(I.TEXTURE0),$.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,N.flipY),$.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),$.pixelStorei(I.UNPACK_ALIGNMENT,N.unpackAlignment);let dn=$.getParameter(I.UNPACK_ROW_LENGTH),Mt=$.getParameter(I.UNPACK_IMAGE_HEIGHT),os=$.getParameter(I.UNPACK_SKIP_PIXELS),rn=$.getParameter(I.UNPACK_SKIP_ROWS),ao=$.getParameter(I.UNPACK_SKIP_IMAGES);$.pixelStorei(I.UNPACK_ROW_LENGTH,Ct.width),$.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ct.height),$.pixelStorei(I.UNPACK_SKIP_PIXELS,Ve),$.pixelStorei(I.UNPACK_SKIP_ROWS,at),$.pixelStorei(I.UNPACK_SKIP_IMAGES,mt);let qi=A.isDataArrayTexture||A.isData3DTexture,cs=N.isDataArrayTexture||N.isData3DTexture;if(A.isDepthTexture){let _t=Te.get(A),nn=Te.get(N),qn=Te.get(_t.__renderTarget),Ut=Te.get(nn.__renderTarget);$.bindFramebuffer(I.READ_FRAMEBUFFER,qn.__webglFramebuffer),$.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let en=0;en<De;en++)qi&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Te.get(A).__webglTexture,V,mt+en),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Te.get(N).__webglTexture,Ae,Wt+en)),I.blitFramebuffer(Ve,at,Ve+Oe,at+Se,ze,gt,ze+Oe,gt+Se,I.DEPTH_BUFFER_BIT,I.NEAREST);$.bindFramebuffer(I.READ_FRAMEBUFFER,null),$.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(V!==0||A.isRenderTargetTexture||Te.has(A)){let _t=Te.get(A),nn=Te.get(N);$.bindFramebuffer(I.READ_FRAMEBUFFER,D),$.bindFramebuffer(I.DRAW_FRAMEBUFFER,U);for(let qn=0;qn<De;qn++)qi?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,_t.__webglTexture,V,mt+qn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,_t.__webglTexture,V),cs?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,nn.__webglTexture,Ae,Wt+qn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,nn.__webglTexture,Ae),V!==0?I.blitFramebuffer(Ve,at,Ve+Oe,at+Se,ze,gt,ze+Oe,gt+Se,I.COLOR_BUFFER_BIT,I.NEAREST):cs?I.copyTexSubImage3D(Ge,Ae,ze,gt,Wt+qn,Ve,at,Oe,Se):I.copyTexSubImage2D(Ge,Ae,ze,gt,Ve,at,Oe,Se);$.bindFramebuffer(I.READ_FRAMEBUFFER,null),$.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else cs?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(Ge,Ae,ze,gt,Wt,Oe,Se,De,wt,sn,Ct.data):N.isCompressedArrayTexture?I.compressedTexSubImage3D(Ge,Ae,ze,gt,Wt,Oe,Se,De,wt,Ct.data):I.texSubImage3D(Ge,Ae,ze,gt,Wt,Oe,Se,De,wt,sn,Ct):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Ae,ze,gt,Oe,Se,wt,sn,Ct.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Ae,ze,gt,Ct.width,Ct.height,wt,Ct.data):I.texSubImage2D(I.TEXTURE_2D,Ae,ze,gt,Oe,Se,wt,sn,Ct);$.pixelStorei(I.UNPACK_ROW_LENGTH,dn),$.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Mt),$.pixelStorei(I.UNPACK_SKIP_PIXELS,os),$.pixelStorei(I.UNPACK_SKIP_ROWS,rn),$.pixelStorei(I.UNPACK_SKIP_IMAGES,ao),Ae===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&I.generateMipmap(Ge),$.unbindTexture()},this.initRenderTarget=function(A){Te.get(A).__webglFramebuffer===void 0&&Ie.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ie.setTextureCube(A,0):A.isData3DTexture?Ie.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ie.setTexture2DArray(A,0):Ie.setTexture2D(A,0),$.unbindTexture()},this.resetState=function(){q=0,z=0,te=null,$.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var bp={},f_=s=>bp[s]||(bp[s]=(e=>[e.r,e.g,e.b])(new Be(s))),oe=Math.PI,j=s=>{let e=Math.sin(s*127.1+11.7)*43758.5453;return e-Math.floor(e)},p_=new _n,m_=new Xt,g_=new L,b_=new L(1,1,1),ct=class{constructor(){this.p=[],this.n=[],this.c=[],this.helices=[],this.base=new Ke,this.sym=!1}geo(e,t,n=0,i=0,r=0,a=0,o=0,c=0,l){e.index?e=e.toNonIndexed():e=e.clone(),e.applyMatrix4(new Ke().compose(g_.set(n,i,r),m_.setFromEuler(p_.set(a,o,c)),l?new L(...l):b_)),e.applyMatrix4(this.base);let h=e.attributes.position.array,u=e.attributes.normal.array;for(let d=0;d<h.length;d+=9){let f=(h[d]+h[d+3]+h[d+6])/3,p=(h[d+1]+h[d+4]+h[d+7])/3,x=(h[d+2]+h[d+5]+h[d+8])/3,g=f_(typeof t=="function"?t(f,p,x,(u[d]+u[d+3]+u[d+6])/3,(u[d+1]+u[d+4]+u[d+7])/3,(u[d+2]+u[d+5]+u[d+8])/3):t);for(let m=0;m<9;m++)this.p.push(h[d+m]),this.n.push(u[d+m]);this.c.push(...g,...g,...g)}return this}b(e,t,n,i,r=0,a=0,o=0,c,l,h){return this.geo(new di(t,n,i),e,r,a,o,c,l,h)}b2(e,t,n,i,r,a,o,c=0,l=0,h=0){return this.b(e,t,n,i,r,a,o,c,l,h),this.b(e,t,n,i,-r,a,o,c,-l,-h)}cy(e,t,n,i,r=0,a=0,o=0,c,l,h,u=14){return this.geo(new dr(t,n,i,u),e,r,a,o,c,l,h)}sp(e,t,n,i,r,a=1,o=1,c=1,l=12,h=9,u){return this.geo(new Ni(t,l,h,0,2*oe,0,u?oe/2:oe),e,n,i,r,0,0,0,[a,o,c])}bar(e,t,n,i,r,a=6){let o=new L(...i),c=new L(...r),l=c.clone().sub(o),h=new dr(n,t,l.length(),a);return h.applyQuaternion(new Xt().setFromUnitVectors(new L(0,1,0),l.normalize())),this.geo(h,e,...o.add(c).multiplyScalar(.5).toArray())}peau(e,t,n=!0,i=!1){let r=e[0].length,a=[],o=[],c=e.flat().reduce((u,d)=>u.map((f,p)=>f+d[p]),[0,0,0]).map(u=>u/(r*e.length));e.forEach(u=>u.forEach(d=>a.push(...d)));for(let u=0;u<e.length-1;u++)for(let d=0;d<r-(i?1:0);d++){let f=u*r+d,p=u*r+(d+1)%r,x=f+r,g=p+r;o.push(f,p,g,f,g,x)}let l=0;for(let u=0;u<o.length;u+=3){let d=g=>[0,1,2].map(m=>a[o[u+g]*3+m]-c[m]),[f,p,x]=[d(0),d(1),d(2)];l+=f[0]*(p[1]*x[2]-p[2]*x[1])-f[1]*(p[0]*x[2]-p[2]*x[0])+f[2]*(p[0]*x[1]-p[1]*x[0])}if(l<0)for(let u=0;u<o.length;u+=3)[o[u],o[u+1]]=[o[u+1],o[u]];let h=new bt;if(h.setAttribute("position",new Ye(a,3)),h.setIndex(o),h.computeVertexNormals(),this.geo(h,t),n)for(let u of[e[0],e[e.length-1]])this.poly(u,t);return this}poly(e,t){let n=e.reduce((a,o)=>[a[0]+o[0]/e.length,a[1]+o[1]/e.length,a[2]+o[2]/e.length],[0,0,0]),i=[];e.forEach((a,o)=>i.push(...n,...a,...e[(o+1)%e.length]));let r=new bt;return r.setAttribute("position",new Ye(i,3)),r.computeVertexNormals(),this.geo(r,t)}fus(e,t,n=20,i=0){return this.peau(e.map(([r,a,o,c,l=2])=>Array.from({length:n},(h,u)=>{let d=(u+.5)/n*2*oe,f=Math.cos(d),p=Math.sin(d),x=g=>Math.sign(g)*Math.abs(g)**(2/l);return[i+o*x(f),a+c*x(p),r]})),t)}aile(e,t,n){let i=[[0,0],[.05,.5],[.2,.95],[.4,1],[.7,.55],[1,.04]],r=([o,c,l,h,u],d)=>[...i.map(([f,p])=>[o*d,c+p*u*.62,l-f*h]),...i.slice(1,5).reverse().map(([f,p])=>[o*d,c-p*u*.38,l-f*h])],a=[];for(let o=0;o<e.length-1;o++){let c=Math.max(1,Math.round(Math.abs(e[o+1][0]-e[o][0])/1.1));for(let l=0;l<c;l++)a.push(e[o].map((h,u)=>h+(e[o+1][u]-h)*l/c))}return a.push(e[e.length-1]),this.peau(a.map(o=>r(o,1)),t),n||this.peau(a.map(o=>r(o,-1)),t),this}derive(e,t){let n=[[0,0],[.2,1],[.5,.9],[1,.05]];return this.peau(e.map(([i,r,a,o])=>[...n.map(([c,l])=>[l*o/2,i,r-c*a]),...n.slice(1,3).reverse().map(([c,l])=>[-l*o/2,i,r-c*a])]),t)}plat(e,t,n,i,r,a,o,c){let l=new Ta(new zn(e.map(h=>new le(...h))));return this.geo(l,t,n,i,r,a,o,c)}rond(e,t,n,i,r,a,o,c,l=24){return this.geo(new da(t,l),e,n,i,r,a,o,c)}insigne(e,t,n,i,r,a){let o=a?[0,a*oe/2,0]:[-oe/2,0,0],c=h=>a?[n+a*h,i,r]:[n,i+h,r],l=(h,u)=>[[-u,-h],[u,-h],[u,-u],[h,-u],[h,u],[u,u],[u,h],[-u,h],[-u,u],[-h,u],[-h,-u],[-u,-u]];return e==="de"&&(this.plat(l(t,t*.42),"#ffffff",...c(.02),...o),this.plat(l(t,t*.22),"#0d0f12",...c(.045),...o)),e==="jp"&&(this.rond("#ffffff",t*1.1,...c(.02),...o),this.rond("#d8101f",t,...c(.045),...o)),(e==="gb"||e==="fr")&&(e==="gb"?["#1f3f9a","#ffffff","#c8202c"]:["#c8202c","#ffffff","#2450b8"]).forEach((u,d)=>this.rond(u,t*(1-d*.33),...c(.02+d*.02),...o)),(e==="us"||e==="us41")&&(this.rond("#17336f",t,...c(.02),...o),this.plat(Array.from({length:10},(h,u)=>{let d=u*oe/5+oe/2,f=u%2?t*.39:t*.97;return[Math.cos(d)*f,Math.sin(d)*f]}),"#ffffff",...c(.045),...o),e==="us41"&&this.rond("#cf2030",t*.3,...c(.07),...o)),this}helice(e,t,n,i){return this.helices.push([e,t,n,i]),this}fin(){let e=new bt;return e.setAttribute("position",new Ye(this.p,3)),e.setAttribute("normal",new Ye(this.n,3)),e.setAttribute("color",new Ye(this.c,3)),e.computeBoundingSphere(),e.helices=this.helices,e}};var Ls=(s,e,t=1,n=0)=>(i,r,a)=>Math.sin(i*.9*t+n)+Math.sin(a*.7*t+i*.5*t+1.3)+Math.sin((i-a)*.45*t+2)>.25?s:e,tt={},cu=tt,ti="#a9d3e6",ol="#4a4e52",Qt="#17191b",Ya="#1d1d1c";function ll(s,e,t,n){s.peau(e.map(([i,r,a],o)=>{let c=t*(a<.1?.75:1);return[[c,r,i],[c*.92,r+a*.62,i],[c*.5,r+a,i],[-c*.5,r+a,i],[-c*.92,r+a*.62,i],[-c,r,i]]}),ti),e.slice(1,-1).forEach(([i,r,a])=>{let o=t*1.02;s.bar(n,.035,.035,[o,r,i],[o*.93,r+a*.63,i],4).bar(n,.035,.035,[o*.93,r+a*.63,i],[o*.5,r+a*1.02,i],4).bar(n,.035,.035,[o*.5,r+a*1.02,i],[-o*.5,r+a*1.02,i],4).bar(n,.035,.035,[-o*.5,r+a*1.02,i],[-o*.93,r+a*.63,i],4).bar(n,.035,.035,[-o*.93,r+a*.63,i],[-o,r,i],4)})}var Ps=(s,e)=>(t,n,i,r,a)=>a>-.3?s(t,n,i):e;tt.stuka=()=>{let s=new ct,e=Ls("#4d5f43","#3a4836",1),t=Ps(e,"#8fb4c4");s.fus([[4.35,.05,.3,.3],[4.2,0,.55,.62],[3.4,-.02,.62,.78,2.4],[2,0,.64,.82,2.4],[.6,.05,.62,.8,2.3],[-1.6,.1,.55,.68],[-3.6,.22,.36,.46],[-5.9,.38,.1,.2]],t),s.sp(e(0,0,0),.3,0,.05,4.35,1,1,1.6),s.fus([[4.1,-.62,.3,.16],[3.9,-.72,.42,.34],[3,-.76,.4,.3],[2.2,-.6,.2,.12]],"#8fb4c4",12),s.b(Qt,.6,.42,.05,0,-.74,4.02),s.aile([[.45,-.3,1.75,2.95,.42],[2.1,-.92,1.65,2.75,.4],[6.1,-.02,1.1,1.75,.22],[6.85,.12,.75,1.1,.1]],t),s.b2("#39452f",3.9,.05,.34,4.3,-.55,-1.12,0,0,.22),s.aile([[.1,.42,-4.55,1.3,.13],[2.35,.42,-4.7,.95,.08]],t),s.b2(e(1,1,1),.06,.5,.6,2.36,.42,-5.1),s.bar(ol,.05,.05,[.25,0,-4.8],[1.4,.42,-5],5).bar(ol,.05,.05,[-.25,0,-4.8],[-1.4,.42,-5],5),s.derive([[.3,-4.3,1.6,.2],[1.2,-4.75,1.35,.15],[1.95,-5.15,.85,.08]],t),s.b("#f0c52a",.17,.5,.02,0,1,-6.02),ll(s,[[1.75,.72,.05],[1.05,.74,.78],[.2,.74,.86],[-.7,.72,.84],[-1.6,.68,.7],[-2.3,.62,.05]],.5,"#39452f"),s.bar(Qt,.03,.03,[0,1.25,-1.9],[0,1.45,-3],5);for(let n of[1,-1])s.fus([[2.15,-1.35,.1,.3],[1.9,-1.4,.24,.55],[1.35,-1.4,.27,.62],[.8,-1.35,.18,.42],[.35,-1.2,.05,.16]],"#4a5b45",12,n*2.1),s.cy(Ya,.38,.38,.2,n*2.1,-1.72,1.55,0,0,oe/2);s.cy("#5a5f55",.2,.2,1.5,0,-1.05,.7,oe/2).cy("#5a5f55",.02,.2,.45,0,-1.05,1.65,oe/2),s.b2("#5a5f55",.16,.16,.9,4.2,-.65,.3);for(let n of[1,-1])s.insigne("de",.62,n*5,.06,.3).insigne("de",.48,n*.5,.22,-2.9,n);return s.helice(0,.05,4.55,1.7).fin()};tt.bombardier=()=>{let s=new ct,e=Ls("#56664a","#414e3b",.8),t=Ps(e,"#93b5c2");s.fus([[8.1,.1,.15,.2],[7.7,.1,.6,.62],[6.9,.1,.82,.85],[6,.1,.92,.95]],(n,i,r,a,o)=>Math.abs(r*2.2%1)<.14||Math.abs(n)<.06?"#39452f":ti,20),s.fus([[6,.1,.92,.95],[3,.12,.98,1.02],[0,.15,.95,1],[-4,.3,.65,.75],[-8.2,.55,.14,.25]],t,22),s.aile([[.5,-.35,3.2,4.4,.62],[3.2,-.25,2.9,4,.55],[8,.25,1.8,2.7,.32],[10.6,.52,.7,1.3,.12]],t),s.aile([[.1,.6,-6.2,2,.18],[3.2,.62,-6.6,1.2,.1],[3.9,.62,-7,.6,.06]],t),s.derive([[.7,-5.9,2.4,.25],[2.2,-6.8,1.7,.18],[2.9,-7.5,.8,.08]],t);for(let n of[1,-1])s.fus([[4.9,-.2,.3,.35],[4.6,-.2,.52,.6],[3,-.25,.55,.62],[.5,-.25,.35,.35],[-.8,-.2,.08,.1]],t,14,n*2.75),s.insigne("de",.8,n*7.6,.42,.6).insigne("de",.6,n*.84,.3,-3,n),s.helice(n*2.75,-.2,5.05,1.75);return ll(s,[[-.2,.95,.05],[-.8,1,.5],[-1.7,.98,.5],[-2.3,.92,.05]],.5,"#39452f"),s.fus([[1.8,-.9,.1,.1],[1.2,-1.05,.5,.42],[-1.4,-1.05,.5,.42],[-2.6,-.8,.1,.08]],"#93b5c2",12),s.fin()};var lu=s=>()=>{let e=new ct,t=Ps(s.dessus,s.dessous);e.fus([[2.75,0,.5,.5],[2.6,0,.64,.64],[1.7,0,.68,.68]],s.capot,20),e.fus([[1.7,0,.64,.66],[.5,0,.58,.7],[-1.6,.06,.46,.58],[-4,.2,.22,.32],[-5.5*s.L,.3,.05,.1]],t,20),e.sp(s.cone,.24,0,0,2.85,1,1,1.7),e.cy(Qt,.42,.42,.02,0,0,2.77,oe/2),e.aile([[.35,-.42,1.75,2.5,.34],[3.2,-.15,1.55,2,.26],[5.4*s.E,.1,1.1,1.3,.14],[6*s.E,.16,.6,.6,.06]],t),e.aile([[.1,.3,-3.9,1.2,.12],[2.1,.32,-4.15,.75,.07],[2.45,.32,-4.5,.35,.04]],t),e.derive([[.25,-3.7,1.7,.16],[1.1,-4.3,1.15,.11],[1.6,-4.85,.5,.05]],t),ll(e,s.long?[[1,.6,.05],[.55,.6,.6],[-.4,.62,.68],[-1.5,.6,.62],[-2.4,.56,.5],[-3,.5,.05]]:[[.95,.6,.05],[.5,.6,.66],[-.4,.62,.7],[-1.3,.58,.4],[-1.9,.5,.05]],.42,s.cadre);for(let n of[1,-1])e.insigne("jp",.62,n*4.1,.1,.6).insigne("jp",.46,n*.42,.15,-2.1,n),s.spats&&(e.fus([[1.75,-1.25,.08,.16],[1.45,-1.3,.2,.42],[1,-1.3,.18,.38],[.5,-1.2,.05,.12]],s.dessous,10,n*1.9),e.cy(Ya,.32,.32,.16,n*1.9,-1.55,1.2,0,0,oe/2).bar(s.dessous,.12,.1,[n*1.9,-.3,1.1],[n*1.9,-1.2,1.15]));return s.torpille&&e.cy("#8d9197",.23,.23,4.6,0,-.9,.3,oe/2).sp("#6d2b22",.23,0,-.9,2.6,1,1,1.8).b("#7a5a35",.7,.05,.5,0,-.9,-2.05).b("#7a5a35",.05,.7,.5,0,-.9,-2.05),s.bombe&&e.cy("#474c50",.2,.2,1.3,0,-.75,.4,oe/2).cy("#474c50",.02,.2,.4,0,-.75,1.25,oe/2),e.helice(0,0,2.95,1.5).fin()},xp=()=>"#c3c9bd";tt.zero=lu({dessus:xp,dessous:"#d2d7cc",capot:"#1d2530",cone:"#a9adb0",cadre:"#8f968c",L:.82,E:1});tt.kate=lu({dessus:Ls("#2f5a36","#3b6b3f",.6),dessous:"#c2c8c0",capot:"#1d2530",cone:"#8c2f22",cadre:"#2f5a36",L:.95,E:1.25,long:1,torpille:1});tt.val=lu({dessus:xp,dessous:"#d2d7cc",capot:"#1d2530",cone:"#8c2f22",cadre:"#8f968c",L:.92,E:1.18,long:1,spats:1,bombe:1});tt.p40=()=>{let s=new ct,e=Ps(Ls("#5d6440","#4f5738",.6),"#9aa3a6");s.fus([[4.4,0,.2,.2],[4,-.05,.45,.5],[3,-.15,.52,.72],[1,0,.5,.68],[-1.6,.08,.4,.52],[-4.6,.25,.07,.15]],e),s.b(Qt,.5,.36,.05,0,-.55,3.72),s.aile([[.35,-.4,1.6,2.6,.34],[4.4,.05,1.1,1.7,.2],[5.65,.18,.5,.7,.06]],e),s.aile([[.1,.3,-3.3,1.1,.1],[1.9,.3,-3.6,.6,.06]],e),s.derive([[.25,-3.1,1.5,.15],[1.4,-3.9,.8,.07]],e),ll(s,[[.9,.6,.05],[.4,.62,.55],[-.6,.62,.55],[-1.5,.5,.05]],.4,"#4f5738");for(let t of[1,-1])s.insigne("us41",.62,t*4.1,.14,.1).insigne("us41",.42,t*.4,.12,-2,t),s.bar(ol,.07,.07,[t*1.4,-.5,.9],[t*1.4,-1.35,1]).cy(Ya,.35,.35,.18,t*1.4,-1.35,1,0,0,oe/2);return s.b(ol,.16,3.2,.06,0,0,4.5,0,0,.7),s.fin()};var x_=(s,e)=>(t,n,i,r,a)=>{for(let[o,c]of e)if(Math.abs(t)>o&&Math.abs(t)<c)return Math.floor((Math.abs(t)-o)/(c-o)*5)%2?"#1c1e20":"#f2f2ee";return s(t,n,i,r,a)};tt.c47=()=>{let s=new ct,e=Ps(Ls("#5c6342","#525a3c",.3),"#8c969b"),t=(i,r,a,o,c)=>a<-2.8&&a>-4.8?Math.floor((a+4.8)/.4)%2?"#1c1e20":"#f2f2ee":e(i,r,a,o,c),n=[[9.4,-.1,.2,.25],[9,-.05,.75,.8],[8,.05,1.1,1.2],[6.6,.2,1.22,1.4],[3,.2,1.25,1.45],[0,.2,1.24,1.42]];for(let i=-.4;i>-5;i-=.4)n.push([i,.2+-i*.03,1.22+i*.04,1.4+i*.05]);n.push([-8,.6,.4,.6],[-10,.8,.06,.2]),s.fus(n,t,22),s.aile([[.8,-.7,3.6,4.6,.75],[4.2,-.7,3.5,4.4,.6],...[0,1,2,3,4,5].map(i=>[5.6+i*.46,-.6+i*.05,3.1-i*.18,4-i*.12,.52-i*.02]),[13,.35,.4,1.8,.2],[14.3,.5,-.4,.7,.06]],x_(e,[[5.6,7.901]])),s.aile([[.2,.8,-7,2.4,.2],[3.8,.85,-7.6,1.3,.1]],e),s.derive([[.9,-5.6,3.6,.25],[2,-7.2,2.6,.2],[3.7,-8.4,1.1,.08]],e),s.b(ti,1.75,.5,.7,0,1.12,7.6,-.45);for(let i=0;i<6;i++)s.b2(ti,.06,.32,.42,1.24,.5,5-i*1.15);for(let i of[1,-1])s.fus([[5.4,-.55,.5,.5],[5.2,-.55,.72,.72],[4,-.6,.74,.74],[1.6,-.7,.5,.5],[-.6,-.7,.08,.1]],e,16,i*2.9),s.insigne("us",.95,i*10,.24,.1).insigne("us",.75,i*1.14,.4,-1.7,i),s.helice(i*2.9,-.55,5.6,1.75);return s.fin()};tt.b17=()=>{let s=new ct,e=Ps(Ls("#5a6040","#50573a",.25),"#8b9498");s.fus([[10,.1,.2,.25],[9.6,.1,.7,.75],[8.6,.15,1,1.05]],ti,18),s.fus([[8.6,.15,1,1.05],[5,.3,1.15,1.3],[0,.3,1.15,1.3],[-6,.5,.6,.8],[-11.5,.8,.15,.35]],e,22),s.aile([[.8,-.4,4,5.6,.9],[7,.15,3,4.2,.6],[14,.75,1.4,2.4,.26],[15.8,.9,.4,1,.08]],e),s.aile([[.2,.8,-8,3,.25],[5.6,.85,-9,1.5,.1],[6.5,.85,-9.6,.7,.06]],e),s.derive([[.8,-3.2,7.4,.3],[1.8,-6.2,5,.26],[4.2,-8.6,2.6,.16],[5,-9.5,1.1,.06]],e),s.b(ti,1.3,.6,.9,0,1.55,5.6,-.35).sp("#50573a",.55,0,1.6,4.2,1,.8,1).sp(ti,.6,0,-1.05,-1.5);for(let t of[1,-1]){for(let[n,i,r]of[[3.4,-.15,5.3],[6.9,.15,4.7]])s.fus([[r,i,.5,.5],[r-.25,i,.72,.72],[r-1.5,i,.7,.7],[r-4,i,.35,.35],[r-5,i,.06,.08]],e,14,t*n),s.helice(t*n,i,r+.2,1.75);s.insigne("us",1.05,t*12,.88,.7).insigne("us",.8,t*.93,.5,-3.4,t)}return s.fin()};tt.blenheim=()=>{let s=new ct,e=Ps(Ls("#5b4a33","#3f5236",.8),"#8fa6ae");s.fus([[5.6,.1,.15,.2],[5.2,.1,.55,.6],[4,.1,.68,.8]],ti,16),s.fus([[4,.1,.68,.8],[0,.15,.66,.8],[-3,.3,.42,.5],[-6.8,.5,.07,.14]],e,18),s.aile([[.5,-.1,2.4,3.1,.5],[3,0,2.2,2.9,.42],[7.6,.5,1,1.4,.18],[8.6,.6,.5,.6,.05]],e),s.aile([[.1,.5,-5,1.5,.14],[2.9,.5,-5.4,.8,.07]],e),s.derive([[.5,-4.6,1.9,.18],[2.1,-5.7,.9,.08]],e),s.sp(ti,.5,0,.95,-.6,1,.8,1.2);for(let t of[1,-1])s.fus([[3.9,0,.4,.4],[3.7,0,.62,.62],[2.5,0,.6,.6],[.4,0,.1,.15]],e,14,t*2.2),s.insigne("gb",.85,t*6,.52,.55).insigne("gb",.5,t*.5,.3,-2,t),s.helice(t*2.2,0,4.1,1.6);return s.fin()};function hu(s,e,t,n,i,r,a,o){let c=[[-t/2+.15,.02],[t/2-.45,.02],[t/2-.05,n*.45],[t/2,n*.8],[t/2-.3,n],[-t/2+.25,n],[-t/2,n*.75],[-t/2-.02,n*.4]],l=new zn(c.map(h=>new le(-h[0],h[1])));for(let h of[1,-1]){s.geo(new ts(l,{depth:i,bevelEnabled:!1}),"#2e2b28",h*e-i/2,0,0,0,oe/2);for(let u=0;u<r;u++){let d=-t/2+.55+u*(t-1.15)/(r-1);s.cy(a,o,o,.1,h*(e+i/2+.02),o+.08,d,0,0,oe/2,14).cy(Qt,o*.35,o*.35,.14,h*(e+i/2+.02),o+.08,d,0,0,oe/2,8)}for(let u of[t/2-.38,-t/2+.38])s.cy(a,n*.33,n*.33,.1,h*(e+i/2+.03),n*.64,u,0,0,oe/2,14).cy(Qt,n*.12,n*.12,.14,h*(e+i/2+.03),n*.64,u,0,0,oe/2,8);for(let u=0;u<26;u++){let d=-t/2+.3+u*(t-.65)/25;s.b("#45403a",i+.03,.05,.06,h*e,n+.01,d)}}}tt.panzer=()=>{let s=new ct,e="#6f7b80",t="#59646a",n="#838f94";hu(s,1.18,5.5,.98,.4,8,t,.24),s.b(e,1.9,.75,5.3,0,.75,0).b(e,2.9,.08,5.5,0,1.06,0).b(e,2.55,.48,3.6,0,1.33,-.35).b(n,2.55,.06,3.6,0,1.6,-.35).b(e,1.9,.5,.12,0,1.02,2.62,-.5).b(e,1.9,.1,1.1,0,1.18,2.05,.12).b(t,2.3,.12,1.3,0,1.66,-1.7);for(let i=0;i<6;i++)s.b(Qt,.8,.03,.06,.55,1.73,-1.25-i*.16).b(Qt,.8,.03,.06,-.55,1.73,-1.25-i*.16);s.peau([[1.62],[2.18]].map(([i],r)=>{let a=r?.86:1;return[[.95*a,i,1*a],[1.05*a,i,-.2],[.8*a,i,-1.15*a],[-.8*a,i,-1.15*a],[-1.05*a,i,-.2],[-.95*a,i,1*a]]}),e),s.b(t,1.1,.46,.3,0,1.92,.98).cy(t,.1,.12,.5,0,1.94,1.3,oe/2).cy(Qt,.055,.065,2,0,1.94,2.3,oe/2).cy(Qt,.085,.085,.16,0,1.94,3.3,oe/2).cy(t,.36,.4,.28,0,2.3,-.55).cy(n,.3,.3,.05,0,2.46,-.55).b(t,1.5,.34,.4,0,1.9,-1.32),s.b2(n,.5,.12,.4,1.2,1.17,2.2).b2("#6b5236",.1,.1,1.7,1.33,1.17,.2).cy("#3a3a38",.14,.14,.8,0,1.5,-2.75,0,0,oe/2);for(let i of[1,-1])s.insigne("de",.27,i*1.285,1.34,.5,i);return s.insigne("de",.4,.05,1.65,.95),s.fin()};tt.sherman=()=>{let s=new ct,e="#66703f",t="#525b34",n="#7a8450";hu(s,1.12,5.8,1,.44,6,t,.27);let i=(r,a)=>s.geo(new ts(new zn(r.map(o=>new le(-o[0],o[1]))),{depth:a,bevelEnabled:!1}),(o,c,l,h,u)=>u>.9?n:e,-a/2,0,0,0,oe/2);i([[-2.75,1.1],[-2.6,1.72],[1.25,1.78],[2.55,1.16],[2.55,1.06],[-2.75,1.06]],2.62),i([[-2.7,.45],[2.3,.45],[2.85,.8],[2.8,1.1],[-2.7,1.1]],1.75),s.cy(e,.38,.38,1.75,0,.84,2.62,0,0,oe/2).b(t,.5,.35,.3,.55,1.72,1.45).b(t,.5,.35,.3,-.55,1.72,1.45).cy(Qt,.03,.03,.5,-.6,1.4,2.3,oe/2),s.fus([[1.35,2.05,.5,.25],[1.1,2.08,.82,.4],[.2,2.1,1.02,.46],[-.8,2.1,.95,.44],[-1.5,2.1,.6,.3]],e,18).b(t,.95,.5,.25,0,2.08,1.25).cy(Qt,.06,.075,2.3,0,2.1,2.4,oe/2).cy(t,.32,.32,.14,.35,2.56,-.25).bar(Qt,.035,.03,[.35,2.8,-.5],[.35,2.85,.8],5);for(let r of[1,-1])s.insigne("us",.33,r*1.31,1.45,-.4,r);return s.insigne("us",.5,0,1.79,-1.7),s.fin()};function hl(s,e){for(let[t,n,i,r]of e)for(let a of[1,-1])s.cy(Ya,i,i,r,a*t,i,n,0,0,oe/2,14).cy("#6a6a60",i*.5,i*.5,r+.03,a*t,i,n,0,0,oe/2,10)}var _p=(s,e,t)=>()=>{let n=new ct;if(hl(n,[[.85,2,.45,.24],[.85,-1.5,.45,.4]]),n.b(Qt,.8,.15,5.6,0,.7,0).b(s,1.15,.62,1.3,0,1.12,2.35).b(Qt,.8,.45,.05,0,1.1,3.01).b2(s,.42,.1,1.3,.8,.98,2.05).b(s,1.75,.7,1.2,0,1.15,1.1).b(ti,1.55,.55,1,0,1.75,1.05).b(s,1.72,.08,1.15,0,2.06,1.05).b2(s,.08,.55,.08,.8,1.75,1.6).b(s,2.2,.5,3.4,0,1.2,-1.3).b2("#e9e6d0",.2,.2,.05,.45,1.1,3.05),n.peau([.4,-.7,-1.8,-3].map((i,r)=>{let a=r%2?.97:1;return[[1.1,1.45,i],[1.08*a,2.1,i],[.7*a,2.55*a,i],[-.7*a,2.55*a,i],[-1.08*a,2.1,i],[-1.1,1.45,i]]}),e),t)for(let i of[1,-1])n.insigne(t,.32,i*1.105,1.85,-1.2,i);return n.fin()};tt.camion=_p("#5b6468","#777a66");tt.camionus=_p("#66703f","#8a875f","us");tt.semichenille=()=>{let s=new ct,e="#6f7b80",t="#59646a";hl(s,[[.85,2.1,.46,.24]]),s.base.makeTranslation(0,0,-.95),hu(s,.86,3.6,.78,.3,5,t,.3),s.base.identity(),s.b(e,1.5,.5,5.5,0,.85,0),s.peau([[3,.75,1.2,.5],[2.1,.75,1.5,.72],[1.4,.7,1.7,.95],[-2.7,.7,1.9,.95],[-2.95,.8,1.7,.8]].map(([n,i,r,a])=>[[r*.42,i,n],[r*.58,i+a*.45,n],[r*.46,i+a,n],[-r*.46,i+a,n],[-r*.58,i+a*.45,n],[-r*.42,i,n]]),e),s.b("#2f3436",1.35,.06,3.6,0,1.63,-1).b(e,1.5,.5,.06,0,1.75,1.25,-.35);for(let n of[1,-1]){for(let i=0;i<4;i++)s.sp("#4d5a4e",.15,n*.45,1.86,.2-i*.75,1,.9,1.1,8,6).b("#6d7465",.4,.36,.26,n*.45,1.6,.2-i*.75);s.insigne("de",.27,n*1.06,1.1,-.9,n)}return s.bar(Qt,.035,.025,[0,1.95,1],[0,2,1.9],5).b(e,.6,.4,.04,0,1.95,1.25),s.fin()};tt.jeep=()=>{let s=new ct,e="#66703f";hl(s,[[.62,1.05,.36,.18],[.62,-1.05,.36,.18]]),s.b(e,1.35,.4,3,0,.68,0).b(e,1.1,.2,1.1,0,.93,.95).b(ti,1.2,.45,.04,0,1.2,.35,-.15).b2("#4d5430",.45,.4,.45,.33,1,-.35).cy(Ya,.34,.34,.16,0,.95,-1.6,oe/2),s.insigne("us",.3,0,1.04,.95);for(let t of[.33,-.33])s.sp("#5c6238",.15,t,1.62,-.35).b("#77734f",.4,.5,.26,t,1.3,-.35);return s.fin()};var vp=s=>()=>{let e=new ct;return hl(e,[[.95,0,.6,.16]]),e.b(s,2,.16,.2,0,.62,0).b(s,1.8,1,.06,0,1.15,.45,-.25).b(s,.35,.3,1.8,0,1.05,-.2,-.22).cy(s,.1,.13,2.6,0,1.55,1.7,oe/2-.22).cy(Qt,.11,.11,.12,0,1.83,2.96,oe/2-.22),e.bar(s,.1,.08,[.25,.55,-.3],[.95,.12,-3],6).bar(s,.1,.08,[-.25,.55,-.3],[-.95,.12,-3],6),e.fin()};tt.canon=vp("#5d676b");tt.canonfr=vp("#7b8466");var __={de:{v:"#7b8773",p:"#6c7467",c:"#5d6b62",s:"#3b3a30"},fr:{v:"#a5975f",p:"#968a56",c:"#747d4e",s:"#6d5a35"},us:{v:"#a39c69",p:"#808154",c:"#6b7541",s:"#6d6a41"}};function uu(s,e,t){let n=__[e],i="#d2a07c",r="#2f261d",a=(x,g,m,...b)=>{for(let y=0;y<b.length-1;y++)s.bar(x,g,m,b[y],b[y+1],7)},o={court1:{h:[0,.92,0],c:[0,1.38,.16],j:[[.1,.55,.32],[.1,.1,.12],[-.1,.5,-.1],[-.1,.28,-.5]],b:[[.3,1.15,.02],[.12,1.1,.36],[-.3,1.12,.1],[-.1,1.02,.42]],f:[[.28,.98,-.02],[-.2,1.18,.62]]},court2:{h:[0,.92,0],c:[0,1.38,.16],j:[[.1,.5,-.1],[.1,.28,-.5],[-.1,.55,.32],[-.1,.1,.12]],b:[[.3,1.15,.02],[.12,1.1,.36],[-.3,1.12,.1],[-.1,1.02,.42]],f:[[.28,.98,-.02],[-.2,1.18,.62]]},genou:{h:[0,.52,0],c:[0,.98,.08],j:[[.12,.5,.4],[.12,.06,.38],[-.12,.08,.05],[-.12,.06,-.42]],b:[[.3,.82,.14],[.1,.98,.42],[-.28,.85,.3],[-.02,.98,.68]],f:[[.1,.96,-.05],[.03,1.06,1]]},debout:{h:[0,.92,0],c:[0,1.4,0],j:[[.11,.5,.02],[.12,.08,0],[-.11,.5,.02],[-.12,.08,0]],b:[[.3,1.14,0],[.16,1.1,.3],[-.3,1.14,0],[-.12,1,.28]],f:[[.25,.92,.22],[-.22,1.34,.28]]}}[t];if(t==="couche"){s.bar(n.v,.19,.16,[0,.17,.35],[0,.16,-.25],9),a(n.p,.1,.08,[.1,.12,-.25],[.17,.1,-.7],[.2,.09,-1.1]),a(n.p,.1,.08,[-.1,.12,-.25],[-.2,.1,-.7],[-.26,.09,-1.1]),s.b2(r,.1,.1,.22,.23,.08,-1.18),a(n.v,.065,.05,[.18,.2,.32],[.28,.08,.6],[.08,.2,.8]),a(n.v,.065,.05,[-.18,.2,.32],[-.26,.08,.66],[-.03,.2,.95]),s.sp(i,.115,0,.33,.55),s.sp(n.c,.15,0,.36,.55,1,.95,1.15,12,6,1),s.bar("#4c3823",.03,.02,[.05,.24,.55],[.02,.26,1.45],5).b(n.s,.3,.16,.3,0,.36,.1);return}a(n.p,.105,.085,[.09,o.h[1],o.h[2]],o.j[0]),a(n.p,.085,.065,o.j[0],o.j[1]),a(n.p,.105,.085,[-.09,o.h[1],o.h[2]],o.j[2]),a(n.p,.085,.065,o.j[2],o.j[3]),s.b(r,.11,.1,.26,o.j[1][0],o.j[1][1]-.04,o.j[1][2]+.05).b(r,.11,.1,.26,o.j[3][0],o.j[3][1]-.04,o.j[3][2]+.05);let c=o.h,l=o.c;s.peau([0,.35,.8,1].map((x,g)=>{let m=[.17,.18,.23,.14][g],b=[.12,.12,.14,.09][g],y=c[1]-.06+(l[1]+.06-c[1])*x,_=c[2]+(l[2]-c[2])*x;return Array.from({length:10},(T,w)=>[Math.cos(w*oe/5)*m,y,_+Math.sin(w*oe/5)*b])}),n.v),s.cy("#3a2f22",.185,.185,.06,0,c[1]+.02,c[2]+.01,0,0,0,10),a(n.v,.068,.058,[.22,l[1]-.08,l[2]],o.b[0]),a(n.v,.055,.045,o.b[0],o.b[1]),a(n.v,.068,.058,[-.22,l[1]-.08,l[2]],o.b[2]),a(n.v,.055,.045,o.b[2],o.b[3]),s.sp(i,.05,...o.b[1]).sp(i,.05,...o.b[3]);let h=l[1]+.17,u=l[2]+.05;s.cy(i,.05,.06,.1,0,h-.1,u-.02).sp(i,.115,0,h,u,.9,1.1,1),s.sp(n.c,.15,0,h+.035,u,1,.95,1.12,12,6,1).cy(n.c,.152,e==="de"?.185:.17,e==="de"?.07:.03,0,h+.01,u,0,0,0,12),e==="fr"&&s.b(n.c,.03,.05,.24,0,h+.18,u),s.b(n.s,.32,.38,.15,0,l[1]-.16,l[2]-.19).cy(n.s,.06,.06,.34,0,l[1]+.06,l[2]-.19,0,0,oe/2,8);let[d,f]=o.f,p=d.map((x,g)=>d[g]+(f[g]-d[g])*.55);s.bar("#5b4227",.035,.028,d,p,5).bar("#23231f",.017,.014,p,f,5)}for(let s of["de","fr","us"])for(let e of["court1","court2","genou","debout","couche"])tt[`${s}_${e}`]=()=>{let t=new ct;return uu(t,s,e),t.fin()};var v_=(s,e,t)=>t.forEach(([n,i,r,a=0,o="genou"])=>{s.base.makeRotationY(a).setPosition(n,i,r),uu(s,e,o),s.base.identity()});tt.canot=()=>{let s=new ct,e="#4f5a50",t=[];for(let n=0;n<=28;n++){let i=n/28*2*oe,r=Math.cos(i),a=Math.sin(i),o=u=>Math.sign(u)*Math.abs(u)**.62,c=o(r)*.85,l=o(a)*2.6,h=Math.max(0,Math.abs(a)-.75)*.9;t.push(Array.from({length:9},(u,d)=>{let f=d/9*2*oe;return[c+Math.cos(f)*.26*r,.3+h+Math.sin(f)*.26,l+Math.cos(f)*.26*a]}))}return s.peau(t,e,!1).b("#3c443d",1.5,.06,4.6,0,.15,0),v_(s,"de",[[.45,.12,1.5],[-.45,.12,1.1],[.45,.12,.3],[-.45,.12,-.1],[.45,.12,-.9],[-.45,.12,-1.4]]),s.bar("#8a6a42",.03,.03,[.6,.9,.4],[1.4,-.1,.2],5).bar("#8a6a42",.03,.03,[-.6,.9,0],[-1.4,-.1,-.2],5).bar("#8a6a42",.03,.03,[.6,.9,-.8],[1.4,-.1,-1],5),s.fin()};tt.ponton=()=>{let s=new ct;s.fus([[3.6,.15,.1,.1,3],[3,-.05,.55,.45,4],[-3,-.05,.55,.45,4],[-3.6,.15,.1,.1,3]].map(e=>e),"#59645f",12),s.p.length=s.n.length=s.c.length=0,s.peau([[4.4,.5,.15],[3.8,.95,.7],[-3.8,.95,.7],[-4.4,.5,.15]].map(([e,t,n])=>[[e,.55,t*.8],[e,.55-n,t*.55],[e,.55-n,-t*.55],[e,.55,-t*.8]]),"#5a6661");for(let e=0;e<20;e++)s.b(e%2?"#a88a5c":"#957849",4,.12,.28,0,.78,-2.86+e*.3);return s.b2("#6f5735",.16,.2,6,1.95,.92,0).b2("#54605b",.2,.25,6,1.2,.62,0),s.fin()};tt.bunker=()=>{let s=new ct,e=(t,n,i,r,a)=>a>.5?"#8b9270":j(Math.round(t*2)+Math.round(n*3)*7)>.5?"#a9a696":"#9c998a";s.peau([0,2.6,3.2].map((t,n)=>{let i=[1.06,1,.9][n];return[[5*i,t,3.2*i],[5*i,t,-4*i],[-5*i,t,-4*i],[-5*i,t,3.2*i],[-3.2*i,t,4.6*i],[3.2*i,t,4.6*i]]}),e),s.b("#c0bcaa",10.6,.5,1.4,0,2.95,4).b("#101110",4.4,.75,.3,0,1.75,4.78).b("#8d8a7b",5.2,.22,.7,0,1.25,4.7).b("#8d8a7b",5.2,.22,.7,0,2.3,4.7).cy(Qt,.09,.12,2.6,0,1.75,5.5,oe/2).b2("#8d8a7b",1.4,2.4,1.8,5.4,1.1,2.6);for(let t=0;t<16;t++)s.sp("#6f8248",.8+j(t)*.6,-4.4+j(t+9)*8.8,3.1,-3.4+j(t+20)*5.6,1,.3,1,7,5);return s.fin()};tt.sacs=()=>{let s=new ct;for(let e=0;e<4;e++)for(let t=0;t<9-e;t++){let n=-.9+(t+e*.5)*.225;s.sp(t%2?"#b5a476":"#a3936a",.36,Math.sin(n)*3,.16+e*.26,Math.cos(n)*3-1.8,1.2,.5,.7,7,5)}return s.fin()};tt.herisson=()=>{let s=new ct,e="#6d4a35";for(let t of[[1,1,.2],[-1,1,.5],[.1,1,-1.1]]){let n=Math.hypot(...t),i=t.map(r=>r/n*1.1);s.base.makeTranslation(0,.85,0),s.bar(e,.1,.1,i.map(r=>-r),i,4),s.base.identity()}return s.fin()};tt.pieu=()=>new ct().bar("#6b5136",.17,.14,[0,-.3,-1.6],[0,2.7,1.2],8).bar("#5c452e",.12,.12,[.05,0,1],[0,1.9,.4],7).cy("#3a3f3b",.3,.3,.16,0,2.85,1.3,.7).fin();tt.barbele=()=>{let s=new ct;for(let t=0;t<3;t++)s.bar("#5a4028",.06,.05,[-3+t*3,0,0],[-3+t*3,1.3,0],5);let e=[];for(let t=0;t<=90;t++){let n=t*.7;e.push(new L(-3.4+t/90*6.8,.6+Math.cos(n)*.5,Math.sin(n)*.5))}return s.geo(new Aa(new es(e),180,.025,3),"#6a6f74"),s.fin()};tt.lcvp=()=>{let s=new ct,e="#7f8b91",t="#66727a",n=[[4.6,.55,1.45],[2.5,.1,1.62],[-4.4,0,1.62],[-5.4,.1,1.5]];s.peau(n.map(([r,a,o])=>[[o,1.75,r],[o*.85,a-.35,r],[-o*.85,a-.35,r],[-o,1.75,r]]),(r,a,o,c,l)=>l>.5?"#4b555b":a<.35?"#4a565d":e),s.b2(t,.16,.25,9.6,1.6,1.85,-.3).b(e,2.7,.12,2.6,0,1.55,5.3,-.85).b2(t,.1,.1,2.6,1.2,1.63,5.35,-.85).b(t,3,.1,1.7,0,1.75,-4.4).b(e,.9,.6,.7,.7,2,-3.6);let i=[];for(let r=0;r<9;r++)for(let a of[-.95,0,.95])i.push([a,.75,3-r*.72,0,"debout"]);return i.filter((r,a)=>a%2===0).forEach(r=>{s.base.makeTranslation(r[0],r[1],r[2]),s.b("#8f8a5c",.46,.6,.3,0,.95,0).sp("#5a6236",.16,0,1.42,0,1,.95,1.1,8,5).b("#6d6a41",.36,.42,.2,0,1,-.24),s.base.identity()}),s.b("#ffffff",.02,.7,.5,1.64,1.3,-2.6).b("#ffffff",.02,.7,.5,-1.64,1.3,-2.6),s.fin()};tt.lcvpvide=()=>{let s=new ct,e="#7f8b91",t="#66727a";return s.peau([[4.6,.3,1.45],[2.5,.1,1.62],[-4.4,0,1.62],[-5.4,.1,1.5]].map(([n,i,r])=>[[r,1.75,n],[r*.85,i-.35,n],[r*.8,i+.1,n],[-r*.8,i+.1,n],[-r*.85,i-.35,n],[-r,1.75,n]]),e,!1,!0),s.b("#4b555b",2.7,.1,9.4,0,.25,-.3).b2(t,.16,1.5,9.6,1.55,1.1,-.3).b(e,2.7,.12,2.6,0,.05,5.8,.22).b(t,3,1.4,.2,0,1,-5.2).b(e,.9,1.4,.7,.7,1.4,-3.9),s.fin()};tt.lct=()=>{let s=new ct,e="#8794a0",t="#667584";s.peau([[24,1.8,4],[20,.4,4.8],[-24,0,4.8],[-28,.8,4.2]].map(([n,i,r])=>[[r,3.4,n],[r*.94,i-.6,n],[-r*.94,i-.6,n],[-r,3.4,n]]),(n,i,r,a,o)=>o>.5?"#59646c":e),s.b2(t,.7,1.6,46,4.5,4,0).b(e,8,.3,6,0,4.4,25.4,-.9).b(e,7.5,3.4,8,0,5,-22).b("#a3b0ba",5,2.2,4,0,7.4,-21).bar(t,.15,.1,[0,8,-22],[0,15,-22]).cy(t,.7,.8,3,2.4,7.5,-25);for(let n of[14,5,-4])s.b("#66703f",2.8,1.5,5.8,0,4,n).sp("#66703f",1.1,0,5,n+.2,1,.5,1.1).cy(Qt,.12,.14,3,0,5.1,n+2.4,oe/2);return s.fin()};function ul(s,e,t,n,i={}){let a=[],o=[],c=i.proue||2.2,l=i.poupe||.5;for(let d=0;d<=30;d++){let f=d/30,p=e/2-f*e,x=Math.min(1,f*c)**.62,g=Math.min(1,(1-f)/.3*(1-l)+l),m=Math.max(.03,Math.sin(x*oe/2))*g*t/2,b=m*(.55+.45*Math.min(1,f*3.2)),y=n*(1+(i.tonture||.28)*Math.max(0,1-f*2.6)**2+.05*Math.max(0,f-.7)),_=p+(f<.02?n*.35:0);a.push([[m,y,_],[(m+b)/2,y*.45,p],[b,0,p-(f<.1?n*.12:0)],[b*.8,-2,p],[-b*.8,-2,p],[-b,0,p-(f<.1?n*.12:0)],[-(m+b)/2,y*.45,p],[-m,y,_]]),o.push([m*.97,y-.25,_])}s.peau(a,(d,f,p)=>f<-.1?i.bas||"#6b2a22":i.coque||"#5f6c78",!1,!0),s.poly(a[30],i.coque||"#5f6c78");let h=[];for(let d=0;d<30;d++){let[f,p,x]=o[d],[g,m,b]=o[d+1];h.push(f,p,x,-g,m,b,-f,p,x,f,p,x,g,m,b,-g,m,b)}let u=new bt;u.setAttribute("position",new Ye(h,3)),u.computeVertexNormals();for(let d=1;d<u.attributes.normal.array.length;d+=3)u.attributes.normal.array[d]=Math.abs(u.attributes.normal.array[d]);return s.geo(u,i.pont||"#b08d5e"),d=>{let f=Math.max(0,Math.min(30,Math.round((e/2-d)/e*30)));return o[f][1]}}function cl(s,e,t,n,i,r,a,o,c,l=0){s.base.makeRotationY(c).setPosition(t,n,i),l&&s.cy(e,r*.85,r*.85,l+1,0,-l/2-.3,0,0,0,0,20),s.peau([0,.55,1].map((h,u)=>{let d=[1,1,.88][u],f=h*r*.62;return[[r*.72*d,f,r*.95*d],[r*d,f,0],[r*.75*d,f,-r*1.05*d],[-r*.75*d,f,-r*1.05*d],[-r*d,f,0],[-r*.72*d,f,r*.95*d]]}),e);for(let h=0;h<a;h++){let u=(h-(a-1)/2)*r*.5;s.cy("#4a545d",r*.055,r*.085,o,u,r*.36,r*.8+o/2,oe/2-.05,0,0,8)}s.base.identity()}var ou=(s,e,t,n,i,r=3.2)=>{s.bar(e,.7,.45,[0,t,n+1],[0,t+i,n],7).bar(e,.5,.35,[r,t,n-3.5],[.6,t+i,n],6).bar(e,.5,.35,[-r,t,n-3.5],[-.6,t+i,n],6),s.b(e,6,2.6,5,0,t+i+1,n).b("#2c3338",6.1,.8,5.1,0,t+i+1.3,n).b(e,5,1.6,4,0,t+i+3.2,n).b(e,6.6,.3,5.6,0,t+i-.4,n)},yp=(s={})=>()=>{let e=new ct,t=s.c||"#6b7a88",n=s.cl||"#8b9aa7",i=ul(e,186,32,7.5,{coque:t,proue:2.6,poupe:.35,pont:"#a48e6e"});for(let[r,a,o]of[[58,0,0],[45,4,0],[-42,4,oe],[-56,0,oe]])cl(e,t,0,i(r)+a,r,6.2,3,13,o,a);e.b(t,20,4.2,58,0,i(0)+2,1).b(n,14,3.4,40,0,i(0)+5.6,4).b("#a98a60",13.6,.15,39,0,i(0)+7.35,4),e.b(n,11,3.4,8,0,i(0)+9,22).b(n,9,2.8,6,0,i(0)+12,22).b("#2c3338",9.1,.9,6.1,0,i(0)+12.3,22).b(n,13,.4,5,0,i(0)+10.8,23),ou(e,n,i(0)+6,17,21,4),ou(e,n,i(0)+6,-15,20,4),e.cy(t,3,3.4,13,0,i(0)+13,2,0,0,0,18).cy("#1c2023",3.1,3.1,1.6,0,i(0)+19.2,2,0,0,0,18).cy("#0a0b0c",2.6,2.6,.1,0,i(0)+20.05,2);for(let r=0;r<6;r++)for(let a of[1,-1])e.cy("#4a545d",.2,.28,6,a*12.2,i(0)+2.2,24-r*9,0,0,a*oe/2-a*.08,8).b(t,2.5,2.4,3.4,a*10.2,i(0)+2,24-r*9);for(let r=0;r<4;r++)for(let a of[1,-1])e.fus([[3.2,i(0)+5.4,.1,.4],[1.6,i(0)+5.1,1,.8],[-2.4,i(0)+5.1,1,.8],[-3.2,i(0)+5.3,.5,.5]].map(([o,...c])=>[o+13-r*8,...c]),"#d9dcd8",8,a*8.6);return e.bar("#57636d",.35,.25,[0,i(-85),-84],[0,i(-85)+9,-91],6).b("#57636d",1.2,.5,16,6,i(-76)+2,-76).b("#57636d",1.2,.5,16,-6,i(-76)+2,-76),e.bar("#7a8791",.12,.1,[0,i(88),90],[0,i(88)+7,90],5),e.fin()};tt.cuirasse=yp();tt.croiseur=yp({c:"#7d8c99",cl:"#a0adb7"});tt.epave=()=>{let s=new ct;return ou(s,"#4b4d4e",1,17,17,4),s.b("#4a4540",14,5,30,0,0,12,.05,0,.12),cl(s,"#54585a",0,1.5,-42,6.2,3,13,oe,3),cl(s,"#54585a",0,0,-56,6.2,3,13,oe+.1),s.b("#3f3b38",24,1.6,60,0,-.6,-45,.02).b("#3a3532",10,6,10,2,0,34,.3,.4,.2).cy("#3c3f41",3,3.3,9,1,4,0,.15,0,.1),s.fin()};tt.porteavions=()=>{let s=new ct,e="#6c7276",t=258;ul(s,250,27,13,{coque:e,pont:"#5b6064",proue:3.2,poupe:.4}),s.b(e,25,7,190,0,14.5,-8);for(let i=0;i<16;i++)s.b2("#474c50",.3,3,7,12.6,14.5,80-i*11.4);let n=new zn([[-13,-t/2+6],[-11,-t/2],[11,-t/2],[13,-t/2+6],[15,-60],[15,70],[11,t/2-14],[9,t/2-6],[-9,t/2-6],[-11,t/2-14],[-15,70],[-15,-60]].map(i=>new le(...i)));s.geo(new ts(n,{depth:1,bevelEnabled:!1,curveSegments:2}),(i,r,a,o,c)=>Math.abs(c)>.5?"#c4a77c":"#5b6064",0,20,0,oe/2);for(let i=-110;i<116;i+=9)s.b("#a9845a",28,.06,.35,0,20.02,i);s.b("#f4f1e6",.7,.1,200,0,20.06,2).b2("#f4f1e6",.5,.1,170,9,20.06,-10);for(let i=0;i<7;i++)s.b(i%2?"#f4f1e6":"#d3202c",3.4,.1,9,-12+i*4,20.07,-118);s.rond("#f4f1e6",11.5,0,20.12,96,-oe/2,0,0,40).rond("#d8101f",10.5,0,20.16,96,-oe/2,0,0,40);for(let i of[62,0,-66])s.b("#a3835a",13,.08,13,0,20.08,i).b("#7d6242",12,.1,12,0,20.09,i);s.b("#7c8387",4.5,9,14,15.5,24,42).b("#969da1",5.5,2.6,9,15.5,29.5,42).b("#23282b",5.6,1,9.1,15.5,29.9,42).bar("#5b6064",.5,.25,[15.5,30,38],[15.5,44,37],6).b("#5b6064",6,.3,.5,15.5,39,37);for(let i of[20,10])s.cy("#474c50",2.1,2.1,10,17.5,15.5,i,0,0,1.15).cy("#111",1.8,1.8,.2,22.1,13.5,i,0,0,1.15);for(let[i,r]of[[14.5,88],[-14.5,88],[14.5,-70],[-14.5,-70],[-14.5,20]])s.cy("#5b6064",2.6,2.6,1.5,i,17.5,r).bar("#33383b",.16,.12,[i,18.5,r],[i+Math.sign(i)*4,21,r],5);return s.fin()};var Mp=(s,e)=>()=>{let t=new ct,n=ul(t,114,12,5,{coque:s,pont:"#6f7a80",proue:1.9,poupe:.55,tonture:.5});for(let[i,r,a]of[[38,0,0],[30,2.4,0],[-28,2.4,oe],[-40,0,oe]])r&&t.b(e,6,r,7,0,n(i)+r/2,i),cl(t,s,0,n(i)+r,i,2.3,1,5.5,a);t.b(e,8,3,12,0,n(18)+1.5,18).b(e,6,2.6,7,0,n(18)+4.3,19).b("#23282b",6.1,.8,7.1,0,n(18)+4.7,19).bar(e,.4,.2,[0,n(18)+5,15],[0,n(18)+19,13],6).b(e,5,.25,.3,0,n(18)+14,13.5);for(let i of[6,-8])t.cy(s,1.7,2,8,0,n(0)+5,i,-.1,0,0,14).cy("#15181a",1.75,1.75,1.1,0,n(0)+8.6,i-.4,-.1,0,0,14);t.b(e,6,2.2,20,0,n(0)+1,-1).b(e,5,2.4,7,0,n(-20)+1.2,-20).cy("#4a545d",1.1,1.1,6,0,n(0)+3.2,-1,oe/2);for(let i of[1,-1])t.fus([[2.8,n(0)+2.8,.1,.3],[1.2,n(0)+2.6,.8,.6],[-2.6,n(0)+2.6,.7,.5]].map(([r,...a])=>[r+4,...a]),"#d9dcd8",8,i*4.6);return t.fin()};tt.destroyer=Mp("#7e8e9c","#a2b0bb");tt.destroyerj=Mp("#62696e","#7e868b");tt.transport=()=>{let s=new ct,e="#76848f",t="#a9b5bd",n=ul(s,134,18,8.5,{coque:e,pont:"#8c8064",proue:3,poupe:.5});s.b(t,15,5,20,0,n(0)+2.5,0).b(t,13,3,13,0,n(0)+6.5,2).b("#23282b",13.1,.9,13.1,0,n(0)+6.9,2).b(t,11,2.4,7,0,n(0)+9.2,4).cy(e,2.4,2.6,9,0,n(0)+11,-3,0,0,0,16).cy("#15181a",2.45,2.45,1.4,0,n(0)+15.4,-3,0,0,0,16);for(let i of[46,26,-24,-44]){s.b("#6f6a55",9,1,11,0,n(i)+.6,i+(i>0?-7:7)).bar("#8c98a1",.5,.35,[0,n(i),i],[0,n(i)+17,i],7).b("#8c98a1",7,.4,.5,0,n(i)+11,i);for(let r of[1,-1])s.bar("#8c98a1",.22,.18,[r*2.5,n(i)+2,i],[r*3.4,n(i)+13,i-8],5)}for(let i=0;i<5;i++)for(let r of[1,-1])s.fus([[4,n(0)+5,.5,.5],[3,n(0)+5,1.2,.8],[-4,n(0)+5,1.2,.8]].map(([a,...o])=>[a+22-i*11,...o]),"#7f8b91",8,r*9.4);return s.fin()};tt.ballon=()=>{let s=new ct;return s.fus([[9,0,.3,.3],[7,0,2.4,2.4],[3,0,3.4,3.4],[-2,0,3,3],[-7,0,1.2,1.3],[-9,0,.2,.2]],"#c5ccd0",18),s.aile([[1,0,-4.5,4.5,1],[5,.3,-6,3,.5]],"#b4bcc1").derive([[-.5,-4.5,4.5,1],[-4.8,-6,3,.5]],"#b4bcc1"),s.bar("#8c9499",.06,.06,[0,-3,0],[0,-60,0],4),s.fin()};tt.para=()=>{let s=new ct,e=16,t=[];for(let n=0;n<=6;n++){let i=n/6*oe*.48;t.push(Array.from({length:e},(r,a)=>{let o=a/e*2*oe,c=4.2*Math.sin(i+.02)*(1+(n===6?.05*Math.cos(o*8):0));return[Math.cos(o)*c,6+3.4*Math.cos(i),Math.sin(o)*c]}))}s.peau(t,(n,i,r)=>Math.floor((Math.atan2(r,n)+oe)/(oe/8)+.5)%2?"#8a9558":"#a3ab6e",!1);for(let n=0;n<8;n++){let i=n/8*2*oe;s.bar("#e8e6d8",.02,.02,[Math.cos(i)*4.15,6.2,Math.sin(i)*4.15],[0,1.6,0],3)}return uu(s,"us","debout"),s.fin()};tt.caisson=()=>{let s=new ct;s.b("#a5a69c",17,14,60,0,3,0).b("#8a8b82",13,.4,55,0,10.1,0);for(let e=0;e<6;e++)s.b("#a5a69c",16,.8,.8,0,10.2,-25+e*10);return s.cy("#5a625c",2.4,2.4,1.6,0,11,22).bar("#33383b",.2,.16,[0,12,22],[0,14.5,27],5),s.fin()};tt.mur=()=>{let s=new ct;s.b("#ffffff",1,1,1,0,.5,0);let e=new zn([[-.5,0],[.5,0],[0,.5]].map(t=>new le(...t)));s.geo(new ts(e,{depth:1,bevelEnabled:!1}),"#ffffff",-.5,1,0,0,oe/2);for(let t of[.51,-.51])for(let n of[-.32,0,.32])s.plat([[-.06,-.16],[.06,-.16],[.06,.16],[-.06,.16]],"#3d4a55",n,.5,t,0,t<0?oe:0,0);return s.fin()};tt.toit=()=>{let s=new ct;for(let e of[1,-1])s.poly([[-.54,1.56,0],[.54,1.56,0],[.54,.95,e*.6],[-.54,.95,e*.6]],"#ffffff");return s.b("#c9b8a6",.07,.4,.09,.28,1.55,.08),s.fin()};tt.arbre=()=>{let s=new ct;s.cy("#5f4a33",.3,.45,3,0,1.5,0,0,0,0,6);let e=["#4f7f36","#5f933f","#41702f","#6da048"];for(let t=0;t<7;t++){let n=t*2.4,i=new mr(1.7+j(t)*.8,t<4?1:0),r=i.attributes.position;for(let a=0;a<r.count;a++){let o=1+(j(Math.round(r.getX(a)*31)+Math.round(r.getY(a)*57)+Math.round(r.getZ(a)*91))-.5)*.35;r.setXYZ(a,r.getX(a)*o,r.getY(a)*o,r.getZ(a)*o)}i.setAttribute("normal",new At(Float32Array.from(r.array,(a,o)=>a/2.1),3)),s.geo(i,(a,o)=>e[Math.floor(j(Math.round(a*5+o*9)+t)*4)],t?Math.cos(n)*1.7:0,4+(t?j(t+5)*2.6:3.2),t?Math.sin(n)*1.7:0)}return s.fin()};tt.bosquet=()=>{let s=new ct,e=["#4b7a34","#5a8c3c","#3f6c2f","#699c45"];for(let t=0;t<5;t++){let n=t*2.4,i=new mr(2+j(t)*.8,t?0:1),r=i.attributes.position;i.setAttribute("normal",new At(Float32Array.from(r.array,a=>a/2.4),3)),s.geo(i,(a,o)=>e[Math.floor(j(Math.round(a*5+o*9)+t)*4)],t?Math.cos(n)*1.9:0,t?2.2+j(t+5)*1.6:4.4,t?Math.sin(n)*1.9:0)}return s.fin()};tt.palmier=()=>{let s=new ct;s.bar("#8a7150",.3,.2,[0,0,0],[.6,5,.2],6).bar("#8a7150",.2,.16,[.6,5,.2],[1.5,9,.5],6);for(let e=0;e<9;e++){let t=e*oe*2/9,n=Math.cos(t),i=Math.sin(t),r=a=>[1.5+n*a,9+.8*Math.sin(a*1.1)-a*a*.1,.5+i*a];for(let a=0;a<4;a++){let o=r(a),c=r(a+1),l=.5-a*.1;s.poly([[o[0]-i*l,o[1],o[2]+n*l],[o[0]+i*l,o[1],o[2]-n*l],[c[0]+i*l*.7,c[1],c[2]-n*l*.7],[c[0]-i*l*.7,c[1],c[2]+n*l*.7]],e%2?"#5d9440":"#4a7f36")}}return s.fin()};tt.hangar=()=>{let s=new ct,e=[];for(let t of[-18,18])e.push(Array.from({length:12},(n,i)=>{let r=i/11*oe;return[Math.cos(r)*16,4+Math.sin(r)*8,t]}).concat([[-16,0,t],[16,0,t]]));s.peau(e,(t,n,i,r,a,o)=>Math.abs(o)>.5?"#d8d2bd":a>.1?Math.floor((i+18)/3)%2?"#7d9a8e":"#8ba79b":"#cfc8b1"),s.b("#454d50",22,7,.3,0,3.5,18.1);for(let t=0;t<6;t++)s.b("#5f696c",.3,7,.4,-10+t*4,3.5,18.15);return s.fin()};tt.cuve=()=>new ct().cy("#ecebe2",12,12,10,0,5,0,0,0,0,28).cy("#c9cbc5",.5,12.2,1.6,0,10.8,0,0,0,0,28).bar("#9da19b",.3,.3,[12.3,0,0],[12.3,10,0],5).fin();tt.phare=()=>new ct().cy("#f0eee6",2.5,3.4,26,0,13,0).fin();function du(s,e){if(e===Nh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===wr||e===Va){let t=s.getIndex();if(t===null){let r=[],a=s.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===wr)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function Sp(s){let e=new Map,t=new Map,n=s.clone();return Tp(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Tp(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Tp(s.children[n],e.children[n],t)}var dl=class extends mi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new _u(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new Su(t)}),this.register(function(t){return new Tu(t)}),this.register(function(t){return new Au(t)}),this.register(function(t){return new wu(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new Mu(t)}),this.register(function(t){return new Cu(t)}),this.register(function(t){return new Ru(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new fl(t,pt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new fl(t,pt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Du(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=zi.extractUrlBase(e);a=zi.resolveURL(l,this.path)}else a=zi.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new br(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Cp){try{a[pt.KHR_BINARY_GLTF]=new Fu(e)}catch(u){i&&i(u);return}r=JSON.parse(a[pt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Gu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case pt.KHR_MATERIALS_UNLIT:a[u]=new bu;break;case pt.KHR_DRACO_MESH_COMPRESSION:a[u]=new Nu(r,this.dracoLoader);break;case pt.KHR_TEXTURE_TRANSFORM:a[u]=new Uu;break;case pt.KHR_MESH_QUANTIZATION:a[u]=new Ou;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function y_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function zt(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var pt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},gu=class{constructor(e){this.parser=e,this.name=pt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Be(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],pn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ss(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Pa(h),l.distance=u;break;case"spot":l=new La(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),vi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},bu=class{constructor(){this.name=pt.KHR_MATERIALS_UNLIT}getMaterialType(){return cn}extendParams(e,t,n){let i=[];e.color=new Be(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],pn),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Ft))}return Promise.all(i)}},xu=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},_u=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return zt(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new le(r,r)}return Promise.all(i)}},vu=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return zt(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},yu=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return zt(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Mu=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return zt(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},Su=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SHEEN}getMaterialType(e){return zt(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Be(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],pn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ft)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},Tu=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return zt(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},Au=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_VOLUME}getMaterialType(e){return zt(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Be().setRGB(r[0],r[1],r[2],pn),Promise.all(i)}},wu=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IOR}getMaterialType(e){return zt(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Eu=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return zt(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Be().setRGB(r[0],r[1],r[2],pn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ft)),Promise.all(i)}},Ru=class{constructor(e){this.parser=e,this.name=pt.EXT_MATERIALS_BUMP}getMaterialType(e){return zt(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},Cu=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return zt(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Iu=class{constructor(e){this.parser=e,this.name=pt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Lu=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Pu=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},fl=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},Du=class{constructor(e){this.name=pt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Vn.TRIANGLES&&l.mode!==Vn.TRIANGLE_STRIP&&l.mode!==Vn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let p of u){let x=new Ke,g=new L,m=new Xt,b=new L(1,1,1),y=new Zn(p.geometry,p.material,d);for(let T=0;T<d;T++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,T),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,T),c.SCALE&&b.fromBufferAttribute(c.SCALE,T),y.setMatrixAt(T,x.compose(g,m,b));let _=null;for(let T in c)if(T==="_COLOR_0"){let w=c[T];y.instanceColor=new Yn(w.array,w.itemSize,w.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(_===null){let v=y.geometry;_=new bt,_.name=v.name;for(let S in v.attributes)_.setAttribute(S,v.attributes[S]);for(let S in v.morphAttributes)_.morphAttributes[S]=v.morphAttributes[S];v.index!==null&&_.setIndex(v.index),_.morphTargetsRelative=v.morphTargetsRelative;for(let S of v.groups)_.addGroup(S.start,S.count,S.materialIndex);v.boundingBox!==null&&(_.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(_.boundingSphere=v.boundingSphere.clone()),_.drawRange.start=v.drawRange.start,_.drawRange.count=v.drawRange.count,_.userData=Object.assign({},v.userData),y.geometry=_}let w=c[T];_.setAttribute(T,new Yn(w.array,w.itemSize,w.normalized))}Nt.prototype.copy.call(y,p),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Cp="glTF",Za=12,Ap={JSON:1313821514,BIN:5130562},Fu=class{constructor(e){this.name=pt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Za),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Cp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Za,r=new DataView(e,Za),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Ap.JSON){let l=new Uint8Array(e,Za+a,o);this.content=n.decode(l)}else if(c===Ap.BIN){let l=Za+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Nu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=pt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=ku[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=ku[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Ir[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let p in f.attributes){let x=f.attributes[p],g=c[p];g!==void 0&&(x.normalized=g)}u(f)},o,l,pn,d)})})}},Uu=class{constructor(){this.name=pt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Ou=class{constructor(){this.name=pt.KHR_MESH_QUANTIZATION}},pl=class extends fi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,p=e*l,x=p-l,g=-2*f+3*d,m=f-d,b=1-g,y=m-d+u;for(let _=0;_!==o;_++){let T=a[x+_+o],w=a[x+_+c]*h,v=a[p+_+o],S=a[p+_]*h;r[_]=b*T+y*w+g*v+m*S}return r}},M_=new Xt,Bu=class extends pl{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return M_.fromArray(r).normalize().toArray(r),r}},Vn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ir={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},wp={9728:Bt,9729:Ht,9984:bc,9985:Sr,9986:Rs,9987:Gn},Ep={33071:Bn,33648:tr,10497:ci},fu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ku={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},is={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},S_={CUBICSPLINE:void 0,LINEAR:ms,STEP:ps},pu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function T_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new gn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:gi})),s.DefaultMaterial}function Ds(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function vi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function A_(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function w_(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function E_(s){let e,t=s.extensions&&s.extensions[pt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+mu(t.attributes):e=s.indices+":"+mu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+mu(s.targets[n]);return e}function mu(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function zu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function R_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var C_=new Ke,Gu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new y_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?(this.textureLoader=new Ra(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Fa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new br(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Ds(r,o,i),vi(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[pt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(zi.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=fu[i.type],o=Ir[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new At(l,a,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=fu[i.type],l=Ir[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,x,g;if(f&&f!==u){let m=Math.floor(d/f),b="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,y=t.cache.get(b);y||(x=new l(o,m*f,i.count*f/h),y=new or(x,f/h),t.cache.add(b,y)),g=new cr(y,c,d%f/h,p)}else o===null?x=new l(i.count*c):x=new l(o,d,i.count*c),g=new At(x,c,p);if(i.sparse!==void 0){let m=fu.SCALAR,b=Ir[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,T=new b(a[1],y,i.sparse.count*m),w=new l(a[2],_,i.sparse.count*c);o!==null&&(g=new At(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let v=0,S=T.length;v<S;v++){let C=T[v];if(g.setX(C,w[v*c]),c>=2&&g.setY(C,w[v*c+1]),c>=3&&g.setZ(C,w[v*c+2]),c>=4&&g.setW(C,w[v*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=wp[d.magFilter]||Ht,h.minFilter=wp[d.minFilter]||Gn,h.wrapS=Ep[d.wrapS]||ci,h.wrapT=Ep[d.wrapT]||ci,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Bt&&h.minFilter!==Ht,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=i.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(d){l=!0;let f=new Blob([d],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(d){return new Promise(function(f,p){let x=f;t.isImageBitmapLoader===!0&&(x=function(g){let m=new Vt(g);m.needsUpdate=!0,f(m)}),t.load(zi.resolveURL(d,r.path),x,void 0,p)})})}let u=h.then(function(d){return l===!0&&o.revokeObjectURL(c),vi(d,a),d.userData.mimeType=a.mimeType||R_(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[pt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[pt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[pt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new ur,mn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new hr,mn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return gn}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[pt.KHR_MATERIALS_UNLIT]){let u=i[pt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Be(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],pn),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,Ft)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=kt);let h=r.alphaMode||pu.OPAQUE;if(h===pu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===pu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==cn&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new le(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==cn&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==cn){let u=r.emissiveFactor;o.emissive=new Be().setRGB(u[0],u[1],u[2],pn)}return r.emissiveTexture!==void 0&&a!==cn&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ft)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),vi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ds(i,u,r),u})}createUniqueName(e){let t=Et.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[pt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Rp(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=E_(l),u=i[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[pt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Rp(new bt,l,t),l.mode===Vn.TRIANGLE_STRIP?d=d.then(f=>du(f,Va)):l.mode===Vn.TRIANGLE_FAN&&(d=d.then(f=>du(f,wr))),i[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?T_(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let x=h[f],g=a[f],m,b=l[f];if(g.mode===Vn.TRIANGLES||g.mode===Vn.TRIANGLE_STRIP||g.mode===Vn.TRIANGLE_FAN||g.mode===void 0){let y=r.isSkinnedMesh===!0,_=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");y&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=y&&_?new sa(x,b):new It(x,b),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===Vn.LINES)m=new aa(x,b);else if(g.mode===Vn.LINE_STRIP)m=new _s(x,b);else if(g.mode===Vn.LINE_LOOP)m=new oa(x,b);else if(g.mode===Vn.POINTS)m=new ca(x,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&w_(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),vi(m,r),g.extensions&&Ds(i,m,g),t.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Ds(i,u[0],r),u[0];let d=new In;r.extensions&&Ds(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Jt(tl.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ms(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),vi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let d=new Ke;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ra(o,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],p=i.samplers[f.sampler],x=f.target,g=x.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,b=i.parameters!==void 0?i.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",b)),l.push(p),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],x=u[3],g=u[4],m=[];for(let y=0,_=d.length;y<_;y++){let T=d[y],w=f[y],v=p[y],S=x[y],C=g[y];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let R=n._createAnimationTracks(T,w,v,S,C);if(R)for(let F=0;F<R.length;F++)m.push(R[F])}let b=new gr(r,void 0,m);return vi(b,i),b})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,C_)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,p=u[0];h.pivot=new L().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new lr:l.length>1?h=new In:l.length===1?h=l[0]:h=new Nt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),vi(h,r),r.extensions&&Ds(n,h,r),r.matrix!==void 0){let u=new Ke;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new In;n.name&&(r.name=i.createUniqueName(n.name)),vi(r,n),n.extensions&&Ds(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++){let d=c[h];d.parent!==null?r.add(Sp(d)):r.add(d)}let l=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof mn||d instanceof Vt)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}is[r.path]===is.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(is[r.path]){case is.weights:h=Oi;break;case is.rotation:h=pi;break;case is.translation:case is.scale:h=ki;break;default:n.itemSize===1?h=Oi:h=ki;break}let u=i.interpolation!==void 0?S_[i.interpolation]:ms,d=this._getArrayFromAccessor(n);for(let f=0,p=c.length;f<p;f++){let x=new h(c[f]+"."+is[r.path],t.array,d,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=zu(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof pi?Bu:pl;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function I_(s,e,t){let n=e.attributes,i=new Pn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new L(c[0],c[1],c[2]),new L(l[0],l[1],l[2])),o.normalized){let h=zu(Ir[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new L,c=new L;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let x=zu(Ir[d.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new vn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function Rp(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(let a in n){let o=ku[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return dt.workingColorSpace!==pn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),vi(s,e),I_(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?A_(s,e.targets,t):s})}var Ip=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(s),r,a=WebAssembly.instantiate(i,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var b=new Uint8Array(m.length),y=0;y<m.length;++y){var _=m.charCodeAt(y);b[y]=_>96?_-97:_>64?_-39:_+4}for(var T=0,y=0;y<m.length;++y)b[T++]=b[y]<60?n[b[y]]:(b[y]-60)*64+b[++y];return b.buffer.slice(0,T)}function c(m,b,y,_,T,w,v){var S=m.exports.sbrk,C=_+3&-4,R=S(C*T),F=S(w.length),B=new Uint8Array(m.exports.memory.buffer);B.set(w,F);var W=b(R,_,T,F,w.length);if(W==0&&v&&v(R,C,T),y.set(B.subarray(R,R+_*T)),S(R-S(0)),W!=0)throw new Error("Malformed buffer data: "+W)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(m){var b={object:new Worker(m),pending:0,requests:{}};return b.object.onmessage=function(y){var _=y.data;b.pending-=_.count,b.requests[_.id][_.action](_.value),delete b.requests[_.id]},b}function p(m){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),y=new Blob([b],{type:"text/javascript"}),_=URL.createObjectURL(y),T=u.length;T<m;++T)u[T]=f(_);for(var T=m;T<u.length;++T)u[T].object.postMessage({});u.length=m,URL.revokeObjectURL(_)}function x(m,b,y,_,T){for(var w=u[0],v=1;v<u.length;++v)u[v].pending<w.pending&&(w=u[v]);return new Promise(function(S,C){var R=new Uint8Array(y),F=++d;w.pending+=m,w.requests[F]={resolve:S,reject:C},w.object.postMessage({id:F,count:m,size:b,source:R,mode:_,filter:T},[R.buffer])})}function g(m){var b=m.data;self.ready.then(function(y){if(!b.id)return self.close();try{var _=new Uint8Array(b.count*b.size);c(y,y.exports[b.mode],_,b.count,b.size,b.source,y.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:_},[_.buffer])}catch(T){self.postMessage({id:b.id,count:b.count,action:"reject",value:T})}})}return{ready:a,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,b,y,_,T){c(r,r.exports.meshopt_decodeVertexBuffer,m,b,y,_,r.exports[l[T]])},decodeIndexBuffer:function(m,b,y,_){c(r,r.exports.meshopt_decodeIndexBuffer,m,b,y,_)},decodeIndexSequence:function(m,b,y,_){c(r,r.exports.meshopt_decodeIndexSequence,m,b,y,_)},decodeGltfBuffer:function(m,b,y,_,T,w){c(r,r.exports[h[T]],m,b,y,_,r.exports[l[w]])},decodeGltfBufferAsync:function(m,b,y,_,T){return u.length>0?x(m,b,y,h[_],l[T]):a.then(function(){var w=new Uint8Array(m*b);return c(r,r.exports[h[_]],w,m,b,y,r.exports[l[T]]),w})}}})();var _l=s=>window.T3D_FICHIERS?.[s]||(document.querySelector('script[src*="tactique3d"]')?.src||"").replace(/tactique3d.*$/,"3d/")+s,L_="stuka bombardier zero kate val b17 blenheim planeur c47 p40 panzer sherman semichenille camion camionus jeep canon canonfr canot ponton lcvp lcvpvide lct bunker para croiseur cuirasse epave destroyer destroyerj porteavions de_debout de_court1 de_court2 de_genou de_couche us_debout us_court1 us_court2 us_genou us_couche fr_genou fr_debout".split(" "),Dp=new Map,ml=new Map,Lp=null,$a=null,Fp=s=>Dp.get(s),P_=s=>{if($a)return $a;let e=new bs,t=new ln({side:Yt,vertexShader:"varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 v;void main(){float y=normalize(v).y;vec3 c=mix(vec3(.95,.97,1.),vec3(.34,.55,.9),smoothstep(0.,.8,y));c=mix(c,vec3(.33,.31,.24),smoothstep(.02,-.12,y));c+=vec3(9.,8.,6.4)*pow(max(0.,dot(normalize(v),normalize(vec3(-.55,.62,.4)))),90.);gl_FragColor=vec4(c,1.);}"});e.add(new It(new Ni(5,48,32),t));let n=new Rr(s);return $a=n.fromScene(e,.02).texture,n.dispose(),$a},D_=s=>{let e=new gn({map:s,vertexColors:!0,roughness:.62,metalness:.08,side:kt,envMap:$a,envMapIntensity:.75});return e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*.16;")},e},Np=(s,e)=>(P_(s),Lp||=new dl().setMeshoptDecoder(Ip),Promise.all(e.filter(t=>L_.includes(t)).map(t=>(ml.has(t)||ml.set(t,Lp.loadAsync(_l("m/"+t+".glb")).then(n=>{let i=n.scene.getObjectByName("a"),r=n.scene.getObjectByName("b"),a=i.material.map;a.anisotropy=4,i.geometry.computeBoundingSphere(),Dp.set(t,{a:i.geometry,b:r?.geometry,mat:D_(a),helices:n.scene.userData.helices||[],r:i.geometry.boundingSphere.radius})}).catch(()=>{ml.delete(t)})),ml.get(t))))),xl=(s,e)=>{let t=document.createElement("canvas");return t.width=s,t.height=e,[t,t.getContext("2d")]},Vu=(s,e)=>{let t=new ui(s);return t.colorSpace=Ft,t.anisotropy=8,e&&(t.wrapS=t.wrapT=ci),t},Wu=s=>{let e;return()=>e||=s()},gl=Wu(()=>{let[s,e]=xl(1024,512),[t,n]=xl(1024,512),i=["#33491f","#3e5a26","#4b6b2e","#5a7d38","#6b8f45","#809f55"];e.fillStyle="#43602a",e.fillRect(0,0,1024,512),n.fillStyle="#000",n.fillRect(0,0,1024,512),n.fillStyle=n.strokeStyle="#fff";let r=(o,c,l,h)=>{for(let u of[e,n])u.save(),u.translate(o,c),u.rotate(l),u.beginPath(),u.ellipse(0,0,h,h*.48,0,0,7),u.fill(),u.restore()};for(let o=0;o<2600;o++){let c=j(o)*2*oe,l=Math.sqrt(j(o+3e3))*238*(.74+.16*Math.sin(c*5+1)+.1*Math.sin(c*11)),h=256+Math.cos(c)*l,u=256+Math.sin(c)*l,d=o/2600*2.6+(1-(u+h*.4)/700)*2+j(o+40)*1.4-.3;e.fillStyle=i[Math.max(0,Math.min(5,Math.floor(d)))],r(h,u,j(o+9e3)*7,8+j(o+6e3)*9)}for(let o=0;o<150;o++){let c=o/150,l=506-c*500,h=120*Math.sin(Math.min(1,c*3+.15)*oe/2)*(1-c*c*.75);for(let u of[1,-1])for(let d of[e,n])d===e&&(e.strokeStyle=["#4a6f30","#5d8a3c","#3d5f2a","#739c4b"][(o+(u>0?1:0))%4]),d.lineWidth=d===e?8:5.5,d.beginPath(),d.moveTo(640,l),d.quadraticCurveTo(640+u*h*.5,l-22,640+u*h,l+18),d.stroke()}e.strokeStyle="#a8a158";for(let o of[e,n])o.lineWidth=8,o.beginPath(),o.moveTo(640,512),o.lineTo(640,8),o.stroke();n.fillRect(800,0,224,512),e.fillStyle="#75624a",e.fillRect(800,0,224,512);for(let o=0;o<500;o++)e.fillStyle=j(o)>.5?"rgba(40,30,20,.35)":"rgba(190,170,140,.25)",e.fillRect(800+j(o+50)*224,j(o+700)*512,3+j(o)*5,14+j(o+9)*40);let a=Vu(s);return a.alpha=new ui(t),a}),F_=[0,0,.5,1],Pp=[.5,0,.75,1],N_=[.82,.05,.98,.95],ss=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[]}q(e,[t,n,i,r],a=1,o,c=a){let l=e.map(d=>new L(...d)),h=o||l[1].clone().sub(l[0]).cross(l[3].clone().sub(l[0])).normalize(),u=[[t,n],[i,n],[i,r],[t,r]];for(let d of[0,1,2,0,2,3]){this.p.push(...e[d]);let f=Array.isArray(h)?h[d]:h;this.n.push(f.x,f.y,f.z),this.u.push(...u[d]);let p=d<2?a:c,x=Array.isArray(p)?p:[p,p,p];this.c.push(...x)}return this}tronc(e,t,n,i,r=6){for(let a=0;a<r;a++){let o=d=>{let f=d/r*2*oe;return[Math.cos(f),Math.sin(f)]},[c,l]=o(a),[h,u]=o(a+1);this.q([[e[0]+c*n,e[1],e[2]+l*n],[e[0]+h*n,e[1],e[2]+u*n],[t[0]+h*i,t[1],t[2]+u*i],[t[0]+c*i,t[1],t[2]+l*i]],N_,.8,[new L(c,0,l),new L(h,0,u),new L(h,0,u),new L(c,0,l)])}return this}touffe(e,t,n,i,r,a,o){let c=new L(e-r[0],(t-r[1])*1.1+.25,n-r[2]).normalize(),l=new L(Math.cos(o),.25*Math.sin(o*3),Math.sin(o)),h=l.clone().sub(c.clone().multiplyScalar(l.dot(c)*.72)).normalize(),u=c.clone().cross(h).normalize(),d=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([p,x])=>[e+(h.x*p+u.x*x)*i,t+(h.y*p+u.y*x)*i,n+(h.z*p+u.z*x)*i]),f=d.map(p=>new L(p[0]-r[0],p[1]-r[1]+.8,p[2]-r[2]).normalize());return this.q(d,F_,a,f)}fin(e,t={}){let n=new bt;return n.setAttribute("position",new Ye(this.p,3)),n.setAttribute("normal",new Ye(this.n,3)),n.setAttribute("uv",new Ye(this.u,2)),n.setAttribute("color",new Ye(this.c,3)),n.mat=()=>t.alphaTest?new wa({map:e(),alphaMap:e().alpha,vertexColors:!0,side:kt,...t}):new gn({map:e(),vertexColors:!0,roughness:.9,side:kt,...t}),n}},bl={alphaTest:.42},Hu=(s,e,t,n,i,r,a=1)=>{for(let o=0;o<i;o++){let c=o*2.399,l=1-(o+.5)/i*1.55,h=Math.sqrt(Math.max(.05,1-l*l)),u=.72+j(o+r)*.3;s.touffe(e[0]+Math.cos(c)*h*t*u,e[1]+l*n*u,e[2]+Math.sin(c)*h*t*u,t*a*(.5+j(o*3+r)*.18),e,.62+.42*(l*.5+.5)+(j(o+r*7)-.5)*.16,o*1.7+r)}},Up={arbre:()=>{let s=new ss;return s.tronc([0,0,0],[0,4,0],.42,.26),Hu(s,[0,6,0],3.1,3.3,34,1),s.fin(gl,bl)},bosquet:()=>{let s=new ss;for(let[e,t,n,i,r]of[[0,0,2.5,4.2,1],[2.1,1.1,1.9,3.1,5],[-1.7,1.7,2,3.4,9],[-.6,-2.2,1.9,3,13]])s.tronc([e,0,t],[e,i-1,t],.22,.14,4),Hu(s,[e,i,t],n,n*.95,n>2.2?15:10,r);return s.fin(gl,bl)},foret:()=>{let s=new ss;for(let[t,n,i,r,a]of[[0,0,2.5,4.2,1],[2.1,1.1,1.9,3.1,5],[-1.7,1.7,2,3.4,9],[-.6,-2.2,1.9,3,13]])Hu(s,[t,r,n],i,i*.95,i>2.2?6:4,a,1.45);let e=s.fin(gl,bl);return e.ombre=()=>{let t=[];for(let[i,r,a,o]of[[0,0,3,4.2],[2.1,1.1,2.3,3.1],[-1.7,1.7,2.4,3.4],[-.6,-2.2,2.3,3]])t.push(...new Sa(a,0).translate(i,o,r).attributes.position.array);let n=new bt;return n.setAttribute("position",new Ye(t,3)),n},e},palmier:()=>{let s=new ss;s.tronc([0,0,0],[.6,5,.2],.3,.2).tronc([.6,5,.2],[1.5,9,.5],.2,.15);for(let e=0;e<13;e++){let t=e*2.399,n=Math.cos(t),i=Math.sin(t),r=.35+j(e)*.5,a=o=>[1.5+n*o*1.05,9+o*r-o*o*.17,.5+i*o*1.05];for(let o=0;o<4;o++){let c=a(o),l=a(o+1),h=.85;s.q([[c[0]-i*h,c[1]-.15,c[2]+n*h],[c[0]+i*h,c[1]-.15,c[2]-n*h],[l[0]+i*h,l[1]-.15,l[2]-n*h],[l[0]-i*h,l[1]-.15,l[2]+n*h]],[Pp[0],o/4,Pp[2],(o+1)/4],1.05)}}return s.fin(gl,bl)},mur:()=>{let s=new ss,e=[0,0,.625,1],t=[.625,0,1,1],n=[.66,.72,.98,.98];for(let i of[1,-1])s.q([[-.5*i,0,.5*i],[.5*i,0,.5*i],[.5*i,1,.5*i],[-.5*i,1,.5*i]],e).q([[.5*i,0,.5*i],[.5*i,0,-.5*i],[.5*i,1,-.5*i],[.5*i,1,.5*i]],t),s.q([[.5*i,1,.5],[.5*i,1,-.5],[.5*i,1.5,0],[.5*i,1.5,0]],n);return s.fin(U_)},toit:()=>{let s=new ss,e=[.02,.02,.1,.1];for(let c of[1,-1])s.q([[-.55,.93,c*.61],[.55,.93,c*.61],[.55,1.56,0],[-.55,1.56,0]].map(l=>c>0?l:[-l[0],l[1],l[2]]),[0,0,1,1]),s.q([[-.55,.88,c*.6],[.55,.88,c*.6],[.55,.94,c*.615],[-.55,.94,c*.615]],[0,.02,1,.06],.55);let t=.045,n=.085,i=1.25,r=1.82,a=.3,o=.06;for(let[c,l,h,u]of[[-t,n,t,n],[t,n,t,-n],[t,-n,-t,-n],[-t,-n,-t,n]])s.q([[a+c,i,o+l],[a+h,i,o+u],[a+h,r,o+u],[a+c,r,o+l]],e,[1.1,.8,.7]);return s.q([[a-t,r,o+n],[a+t,r,o+n],[a+t,r,o-n],[a-t,r,o-n]],e,.3),s.fin(O_)}},U_=Wu(()=>{let[s,e]=xl(1024,512);e.fillStyle="#f4f0e6",e.fillRect(0,0,1024,512);for(let i=0;i<2600;i++){e.fillStyle=j(i)>.5?"rgba(120,100,70,.05)":"rgba(255,255,255,.09)";let r=6+j(i+9)*34;e.beginPath(),e.ellipse(j(i+100)*1024,j(i+5e3)*512,r,r*.6,0,0,7),e.fill()}let t=e.createLinearGradient(0,512,0,380);t.addColorStop(0,"rgba(70,60,48,.6)"),t.addColorStop(1,"rgba(70,60,48,0)"),e.fillStyle=t,e.fillRect(0,380,1024,132),e.fillStyle="#b8ab93",e.fillRect(0,486,1024,26);for(let i of[0,624,640,1008])for(let r=0;r<512;r+=32)e.fillStyle=r%64?"#d2c5ac":"#c4b69c",e.fillRect(i,r,r%64?16:24,30);let n=(i,r,a,o,c)=>{e.fillStyle="#cdbfa5",e.fillRect(i-8,r-10,a+16,o+22),e.fillStyle="#26323b",e.fillRect(i,r,a,o),e.fillStyle="rgba(150,190,215,.5)",e.beginPath(),e.moveTo(i,r),e.lineTo(i+a,r),e.lineTo(i,r+o*.7),e.fill(),e.strokeStyle="#efe9da",e.lineWidth=5,e.strokeRect(i,r,a,o),e.beginPath(),e.moveTo(i+a/2,r),e.lineTo(i+a/2,r+o),e.moveTo(i,r+o*.5),e.lineTo(i+a,r+o*.5),e.stroke();for(let l of[i-a*.5-9,i+a+9]){e.fillStyle=c,e.fillRect(l,r-4,a*.5,o+8),e.fillStyle="rgba(0,0,0,.22)";for(let h=0;h<o;h+=9)e.fillRect(l+3,r+h,a*.5-6,3)}};for(let i of[80,290,500])n(i,70,54,100,"#5f7a6c");for(let i of[80,500])n(i,296,54,110,"#5f7a6c");return e.fillStyle="#cdbfa5",e.fillRect(274,280,86,210),e.fillStyle="#5b4030",e.fillRect(284,290,66,200),e.fillStyle="#26323b",e.fillRect(292,300,50,44),n(790,90,50,90,"#5f7a6c"),n(790,300,50,96,"#5f7a6c"),Vu(s)}),O_=Wu(()=>{let[s,e]=xl(1024,512);e.fillStyle="#8c8c8c",e.fillRect(0,0,1024,512);for(let t=0;t<22;t++)for(let n=-1;n<46;n++){let i=176+j(n*7+t*131)*74,r=n*23+t%2*11.5,a=t*24;e.fillStyle=`rgb(${i},${i-j(n+t*9)*10},${i-j(n+t*5)*16})`,e.beginPath(),e.moveTo(r,a),e.lineTo(r+22,a),e.lineTo(r+22,a+18),e.quadraticCurveTo(r+11,a+30,r,a+18),e.fill(),e.fillStyle="rgba(0,0,0,.28)",e.fillRect(r,a,23,5),e.fillRect(r+21,a,2,20)}for(let t=0;t<90;t++)e.fillStyle=j(t)>.6?"rgba(80,100,50,.16)":"rgba(30,25,20,.13)",e.beginPath(),e.ellipse(j(t+20)*1024,j(t+90)*512,20+j(t)*50,10+j(t+5)*26,0,0,7),e.fill();return Vu(s)}),vl=()=>{let e=new Uint8Array(589824),t=(r,a)=>{let o=Math.sin(r*127.1+a*311.7)*43758.5453;return o-Math.floor(o)},n=(r,a)=>{let o=Math.floor(r),c=Math.floor(a),l=r-o,h=a-c;return l=l*l*(3-2*l),h=h*h*(3-2*h),(t(o,c)*(1-l)+t(o+1,c)*l)*(1-h)+(t(o,c+1)*(1-l)+t(o+1,c+1)*l)*h};for(let r=0;r<4;r++){let a=new Float32Array(36864);for(let o=0;o<192;o++)for(let c=0;c<192;c++){let l=c/192*2-1,h=o/192*2-1,u=r*37.3,d=0,f=.5,p=2.3;for(let g=0;g<5;g++){let m=Math.abs(n(l*p+u,h*p+u*.7+g*9)*2-1);d+=f*(1-m),f*=.52,p*=2.05}let x=Math.hypot(l,h)+(n(l*2.1+u+50,h*2.1)-.5)*.5;a[o*192+c]=Math.max(0,Math.min(1,(1-x)*1.55*(.35+d*.95)))}for(let o=0;o<192;o++)for(let c=0;c<192;c++){let l=a[o*192+c],h=(f,p)=>a[Math.max(0,Math.min(191,o+p))*192+Math.max(0,Math.min(191,c+f))],u=0;for(let f of[3,7,14])u+=l-h(-f,f);let d=((o+(r>>1)*192)*192*2+c+r%2*192)*4;e[d]=l*255,e[d+1]=Math.max(0,Math.min(255,128+u*150)),e[d+3]=255}}let i=new hi(e,384,384);return i.minFilter=i.magFilter=Ht,i.needsUpdate=!0,i};var ht=(s,e=0,t=1)=>Math.max(e,Math.min(t,s)),Lt=s=>(s=ht(s))*s*(3-2*s),xt=(s,e,t)=>s+(e-s)*t,Wn=100;var Xu={axe:"#17b07f",all:"#2f74f0",fr:"#2f74f0",urss:"#e0473c",neutre:"#ffffff",mer:"#bfe6ff"},yi=L,qu=s=>new Promise((e,t)=>{let n=new Image;n.onload=()=>e(n),n.onerror=()=>t(new Error(s)),n.src=_l(s)}),B_=async s=>{let e=_l(s);return typeof e=="object"?e:(await fetch(e)).json()},Op="float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float bru(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}",yl=class{constructor(e,t){Object.assign(this,{nom:e,o:t,pret:null,scene:new bs})}charge(e){return this.pret||=this._charge(e).catch(t=>{throw this.pret=null,t})}async _charge(e){let t=this.o,[n,i,r]=await Promise.all([qu(this.nom+".webp"),qu(this.nom+"_h.png"),t.objets?B_(this.nom+"_o.json"):null,...(t.plages||[]).map(async U=>(this.plages||={})[U]=await qu(U+".webp"))]),a=i.width,o=i.height,c=document.createElement("canvas");c.width=a,c.height=o;let l=c.getContext("2d",{willReadFrequently:!0});l.drawImage(i,0,0);let h=l.getImageData(0,0,a,o).data;this.u=Wn/(t.l*1e3),this.D=Wn*t.h/t.l;let u=this.u*t.ex,d=this.H=new Float32Array(a*o),f=this.eau=new Float32Array(a*o),p=t.zero??0;for(let U=0;U<a*o;U++)d[U]=(t.min+(h[U*4]*256+h[U*4+1])/65535*(t.max-t.min)-p)*u,f[U]=h[U*4+2]/255;this.w=a,this.h=o;let x=this.tx=new Vt(n);x.colorSpace=Ft,x.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),x.needsUpdate=!0;let g=this.calque=document.createElement("canvas");g.width=1500,g.height=Math.round(1500*t.h/t.l),this.pinceau=g.getContext("2d"),this.ct=new ui(g),this.ct.colorSpace=Ft,this.ct.anisotropy=4;let m=Math.max(1,a/(t.maille||420)),b=Math.floor(a/m),y=Math.floor(o/m),_=new Float32Array((b+1)*(y+1)*3),T=new Float32Array((b+1)*(y+1)*2),w=new Float32Array((b+1)*(y+1)),v=new Float32Array(_.length),S=new Uint32Array(b*y*6),C=Wn/a*1.2,R=0;for(let U=0;U<=y;U++)for(let q=0;q<=b;q++){let z=U*(b+1)+q,te=(q/b-.5)*Wn,H=(U/y-.5)*this.D;_.set([te,this.alt(te,H),H],z*3),T.set([q/b,1-U/y],z*2),w[z]=this.lire(f,te,H);let Z=this.alt(te-C,H)-this.alt(te+C,H),J=this.alt(te,H-C)-this.alt(te,H+C),we=Math.hypot(Z,J,2*C);if(v.set([Z/we,2*C/we,J/we],z*3),q<b&&U<y){let Ne=z+b+1;S.set([z,Ne,z+1,z+1,Ne,Ne+1],R),R+=6}}let F=new bt;F.setAttribute("position",new At(_,3)),F.setAttribute("normal",new At(v,3)),F.setAttribute("uv",new At(T,2)),F.setAttribute("aEau",new At(w,1)),F.setIndex(new At(S,1));let B=this.unif={uT:{value:0},uC:{value:this.ct},uF:{value:new Be(t.fond)},uB:{value:new L(Wn/2,this.D/2,t.fondu||0)},uN:{value:new le(t.grain||0,t.grainF||8)},uV:{value:t.vagues??1},uE:{value:0}},W=new gn({map:x,roughness:.93});W.onBeforeCompile=U=>{Object.assign(U.uniforms,B),U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
attribute float aEau;varying float vE;varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vE=aEau;vP=position;`),U.fragmentShader=U.fragmentShader.replace("#include <common>",`#include <common>
uniform float uT,uV,uE;uniform sampler2D uC;uniform vec3 uF,uB;uniform vec2 uN;varying float vE;varying vec3 vP;${Op}`).replace("#include <map_fragment>",`#include <map_fragment>
float eau=smoothstep(.35,.75,vE);{float n=bru(vP.xz*uN.y)*.5+bru(vP.xz*uN.y*2.7)*.3+bru(vP.xz*uN.y*7.1)*.2;diffuseColor.rgb*=1.+(n-.5)*uN.x*(1.-eau);vec4 k=texture2D(uC,vMapUv);k.a*=max(1.-eau,uE);diffuseColor.rgb=mix(diffuseColor.rgb,k.a>.001?k.rgb:vec3(0.),k.a);}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.32,eau);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{vec2 q=vP.xz*uV;float a=bru(q*2.2+uT*.35)-bru(q*2.2+vec2(.35,0.)+uT*.35),b=bru(q*2.4-uT*.3)-bru(q*2.4+vec2(0.,.35)-uT*.3);normal=normalize(normal+(viewMatrix*vec4(a,0.,b,0.)).xyz*.55*eau);}`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
if(uB.z>0.){float f=min(uB.x-abs(vP.x),uB.y-abs(vP.z))/uB.z;gl_FragColor.rgb=mix(sRGBTransferOETF(vec4(uF,1.)).rgb,gl_FragColor.rgb,smoothstep(0.,1.,f));}`)};let D=new It(F,W);return D.receiveShadow=!0,this.scene.add(D),this.libere=[F,W,x,this.ct],t.fondu||this.socle(),this.ciel(),t.mer!==void 0&&this.ocean(),t.decor&&t.decor(this,r),t.lignes&&this.frontieres(t.lignes),this}lire(e,t,n){let{w:i,h:r}=this,a=ht((t/Wn+.5)*i-.5,0,i-1.001),o=ht((n/this.D+.5)*r-.5,0,r-1.001),c=a|0,l=o|0,h=a-c,u=o-l,d=l*i+c;return(e[d]*(1-h)+e[d+1]*h)*(1-u)+(e[d+i]*(1-h)+e[d+i+1]*h)*u}alt(e,t){return this.lire(this.H,e,t)}ll(e,t){let n=this.o.b;return[((e-n[0])/(n[2]-n[0])-.5)*Wn,((n[3]-t)/(n[3]-n[1])-.5)*this.D]}f(e,t){return[(e-.5)*Wn,(t-.5)*Wn*this.o.h/this.o.l]}socle(){let n=[],i=[],r=new Be,a=(u,d,f,p)=>{for(let x=0;x<160;x++){let g=[x/160,(x+1)/160].map(y=>{let _=xt(u,f,y),T=xt(d,p,y);return[_,this.alt(_,T),T,this.lire(this.eau,_,T)]}),[m,b]=g;for(let[y,_]of[[m,m[1]],[m,-2.6],[b,b[1]],[b,b[1]],[m,-2.6],[b,-2.6]])n.push(y[0],_,y[2]),r.set(y[3]>.5?_===-2.6?"#062a4a":"#0f5b86":_===-2.6?"#3b2c22":"#8a6a4a"),i.push(r.r,r.g,r.b)}},o=Wn/2,c=this.D/2;a(-o,c,o,c),a(o,c,o,-c),a(o,-c,-o,-c),a(-o,-c,-o,c);let l=new bt;l.setAttribute("position",new Ye(n,3)),l.setAttribute("color",new Ye(i,3));let h=new cn({vertexColors:!0,side:kt});this.scene.add(new It(l,h)),this.libere.push(l,h)}ciel(){let e=this.o,t=new ln({side:Yt,depthWrite:!1,toneMapped:!1,uniforms:{a:{value:new Be(e.fond)},b:{value:new Be(e.zenith||e.fond)}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}",fragmentShader:`varying vec3 v;uniform vec3 a,b;void main(){float y=normalize(v).y;gl_FragColor=vec4(mix(a,b,smoothstep(0.,.55,y)),1.);
#include <colorspace_fragment>
}`}),n=new Ni(10,24,16);this.dome=new It(n,t),this.dome.renderOrder=-10,this.dome.frustumCulled=!1,this.scene.add(this.dome),this.libere.push(n,t)}ocean(){let e=this.o,t=new hi(Float32Array.from(this.H),this.w,this.h,Ar,xn);t.flipY=!1,t.minFilter=t.magFilter=Bt,t.needsUpdate=!0;let n=new Fi(Wn,this.D,1,1);n.rotateX(-oe/2);let i=new gn({transparent:!0,roughness:.3,color:"#ffffff"});i.onBeforeCompile=a=>{Object.assign(a.uniforms,this.unif,{uH:{value:t},uS:{value:new le(this.w,this.h)},uK:{value:1/(this.u*e.ex)},uM:{value:this.u}}),this.merU=a.uniforms,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=(modelMatrix*vec4(position,1.)).xyz;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform float uT,uK,uM;uniform sampler2D uH;uniform vec2 uS;uniform vec3 uF,uB;varying vec3 vP;${Op}float hh(vec2 p){vec2 q=clamp((p/vec2(uB.x*2.,uB.y*2.)+.5)*uS-.5,vec2(0.),uS-1.001),i=floor(q),f=q-i;ivec2 n=ivec2(i);return mix(mix(texelFetch(uH,n,0).r,texelFetch(uH,n+ivec2(1,0),0).r,f.x),mix(texelFetch(uH,n+ivec2(0,1),0).r,texelFetch(uH,n+ivec2(1,1),0).r,f.x),f.y);}`).replace("#include <map_fragment>","vec2 pm=vP.xz/uM;float pr=(vP.y-hh(vP.xz))*uK;float n1=bru(pm*.05+uT*.12),n2=bru(pm*.35-uT*.3),n3=bru(pm*1.3+uT*.5);pr+=sin(uT*.9+n1*5.)*.18;if(pr<0.)discard;vec3 cm=mix(vec3(.12,.47,.48),vec3(.012,.19,.31),smoothstep(0.,5.5,pr));cm*=.82+.36*n1;float ph=pr*3.2+uT*1.1+n1*3.5;float cr=pow(.5+.5*sin(ph),14.)*smoothstep(2.2,.3,pr)*smoothstep(.3,.95,n2*.7+n3*.3);float bord=smoothstep(.42,.03,pr)*(.55+.45*n3);float mou=smoothstep(.78,.95,n2*.6+n3*.4)*.3;float ec=clamp(cr*1.1+bord+mou,0.,1.);diffuseColor.rgb=mix(cm,vec3(.93,.96,.95),ec);diffuseColor.a=clamp(.55+pr*.35+ec,0.,.97);").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{float a=bru(pm*.12+uT*.25)-bru(pm*.12+vec2(.3,0.)+uT*.25)+.5*(bru(pm*.7+uT*.6)-bru(pm*.7+vec2(.3,0.)+uT*.6)),b=bru(pm*.13-uT*.2)-bru(pm*.13+vec2(0.,.3)-uT*.2);normal=normalize(normal+(viewMatrix*vec4(a,0.,b,0.)).xyz*.8);}`).replace("#include <dithering_fragment>","float f=min(uB.x-abs(vP.x),uB.y-abs(vP.z))/uB.z;gl_FragColor.rgb=mix(sRGBTransferOETF(vec4(uF,1.)).rgb,gl_FragColor.rgb,smoothstep(0.,1.,f));gl_FragColor.a=mix(1.,gl_FragColor.a,smoothstep(0.,1.,f));")},this.niveau=e.mer*this.u*e.ex;let r=this.mer=new It(n,i);r.position.y=this.niveau,r.receiveShadow=!0,r.renderOrder=1,this.scene.add(r),this.libere.push(n,i,t)}semis(e,t,n=!0){if(!t.length)return;let i=(Up[e]||cu[e])(),r=i.mat?i.mat():new gn({vertexColors:!0,roughness:.85,side:kt}),a=new Zn(i,r,t.length),o=new Ke,c=new Xt,l=new yi(0,1,0),h=new Be;if(t.forEach(([u,d,f,p,x,g,m],b)=>{o.compose(new yi(u,this.alt(u,d),d),c.setFromAxisAngle(l,f),new yi(p,x,g)),a.setMatrixAt(b,o),m&&a.setColorAt(b,h.set(m))}),a.castShadow=n&&!i.ombre,a.receiveShadow=!0,a.frustumCulled=!1,this.scene.add(a),this.libere.push(i,r,a),n&&i.ombre){let u=i.ombre(),d=new cn({colorWrite:!1,depthWrite:!1}),f=new Zn(u,d,t.length);f.instanceMatrix=a.instanceMatrix,f.castShadow=!0,f.frustumCulled=!1,this.scene.add(f),this.libere.push(u,d,f)}}frontieres(e){let t=[];for(let r of e){let a=r.map(o=>this.ll(...o));for(let o=0;o<a.length-1;o++){let[c,l]=[a[o],a[o+1]];if([c,l].some(x=>Math.abs(x[0])>Wn/2||Math.abs(x[1])>this.D/2))continue;let h=l[0]-c[0],u=l[1]-c[1],d=Math.hypot(h,u)||1,f=[-u/d*.09,h/d*.09],p=x=>this.alt(...x)+.06;t.push(c[0]+f[0],p(c),c[1]+f[1],c[0]-f[0],p(c),c[1]-f[1],l[0]+f[0],p(l),l[1]+f[1],l[0]+f[0],p(l),l[1]+f[1],c[0]-f[0],p(c),c[1]-f[1],l[0]-f[0],p(l),l[1]-f[1])}}let n=new bt;n.setAttribute("position",new Ye(t,3));let i=new cn({color:"#ffffff",transparent:!0,opacity:.72,side:kt,depthWrite:!1});this.scene.add(new It(n,i)),this.libere.push(n,i)}jette(){this.libere?.forEach(e=>e.dispose()),this.scene.clear(),this.pret=null,this.H=this.eau=null,this.libere=null}},k_=()=>{let s=document.createElement("canvas");s.width=128,s.height=512;let e=s.getContext("2d");for(let t=0;t<900;t++){let n=j(t),i=10+n*46,r=j(t+1e3)<.5?-1:1,a=j(t+2e3)<.62,o=64+(a?r*i*(.85+j(t+3e3)*.2):(j(t+3e3)-.5)*24),c=n*505,l=2+j(t+4e3)*6,h=(1-n)*(a?.34:.42),u=e.createRadialGradient(o,c,0,o,c,l);u.addColorStop(0,`rgba(255,255,255,${h})`),u.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=u,e.fillRect(o-l,c-l,2*l,2*l)}return new ui(s)},z_=()=>{let s=document.createElement("canvas");s.width=s.height=128;let e=s.getContext("2d");e.translate(64,64);for(let t=0;t<60;t++)for(let n=0;n<3;n++)e.fillStyle=`rgba(20,22,24,${.05*(1-t/60)})`,e.beginPath(),e.moveTo(0,0),e.arc(0,0,62,n*2.0944,n*2.0944+.12+t*.012),e.fill();return e.fillStyle="rgba(30,32,35,.13)",e.beginPath(),e.arc(0,0,62,0,7),e.fill(),e.strokeStyle="rgba(240,200,60,.5)",e.lineWidth=3,e.beginPath(),e.arc(0,0,60,0,7),e.stroke(),new ui(s)},Ml=class{constructor(){this.g=new In,this.pools={},this.mat=new gn({vertexColors:!0,roughness:.68,metalness:.06,side:kt}),this.mat.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <emissivemap_fragment>","diffuseColor.rgb*=1.18;totalEmissiveRadiance+=diffuseColor.rgb*.2;")},this.mm=new Ke,this.q=new Xt,this.eu=new _n(0,0,0,"YXZ"),this.v=new yi,this.s=new yi,this.routes=new Map,this.rubans=new Map,this.etq=[];let e=this.nB=2600,t=new Fi(1,1),n=this.bg=new Da;n.index=t.index,n.setAttribute("position",t.attributes.position),n.setAttribute("uv",t.attributes.uv);let i=(a,o)=>{let c=new Yn(new Float32Array(e*o),o);return c.setUsage(zh),n.setAttribute(a,c),c};this.aP=i("iP",4),this.aC=i("iC",4),this.aX=i("iX",3),this.bouf=new It(n,new ln({transparent:!0,depthWrite:!1,blending:dc,blendSrc:fc,blendDst:Na,uniforms:{m:{value:vl()},uJ:{value:1}},vertexShader:"attribute vec4 iP,iC;attribute vec3 iX;varying vec2 u,p;varying vec4 c;varying float l;void main(){c=iC;l=iX.y;float t=floor(iX.z+.5);float a=iX.x,co=cos(a),si=sin(a);p=position.xy*2.;u=(uv+vec2(mod(t,2.),floor(t/2.)))*.5;vec4 q=modelViewMatrix*vec4(iP.xyz,1.);q.xy+=mat2(co,si,-si,co)*position.xy*iP.w;gl_Position=projectionMatrix*q;vec4 k=q;k.z=min(k.z+iP.w*1.15,-.05);k=projectionMatrix*k;gl_Position.z=k.z/k.w*gl_Position.w;}",fragmentShader:`uniform sampler2D m;uniform float uJ;varying vec2 u,p;varying vec4 c;varying float l;void main(){vec2 t=texture2D(m,u).rg;float d=t.r,a=mix(smoothstep(.04,.62,d),min(1.,d*d*1.9),l)*c.a;float o=mix(.42,1.5,t.g)*(.86+.22*p.y);vec3 f=mix(c.rgb*(.75+d),vec3(1.,.8,.42),smoothstep(.55,1.05,d+l*.12)*.8)*1.5;gl_FragColor=vec4(mix(c.rgb*o*uJ,f,l),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor=vec4(gl_FragColor.rgb*a,a*(1.-l*.35));}`})),this.bouf.frustumCulled=!1,this.bouf.renderOrder=6,this.g.add(this.bouf),this.B=[];let r=(a,o,c)=>{let l=new Fi(1,1),h=new cn({map:a,transparent:!0,depthWrite:!1,side:kt,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),u=new Zn(l,h,o);return u.frustumCulled=!1,u.renderOrder=c,u.count=0,this.g.add(u),u};this.sil=r(k_(),500,2),this.hel=r(z_(),400,5),this.tr=new Zn(new di(1,1,1),new cn({color:"#ffffff",toneMapped:!1}),900),this.tr.frustumCulled=!1,this.tr.setColorAt(0,new Be("#fff")),this.g.add(this.tr)}debut(e,t,n){this.M=e,this.legende=null,this.oeil=n?.position,this.s_=t;for(let i in this.pools)this.pools[i].count=0;this.B.length=0,this.sil.count=this.hel.count=this.tr.count=0,this.etq=[],this.rubans.forEach(i=>i.vu=!1),this.peint=null}fin(e){for(let r in this.pools){let a=this.pools[r];a.visible=a.count>0,a.instanceMatrix.needsUpdate=!0}for(let r of[this.sil,this.hel,this.tr])r.visible=r.count>0,r.instanceMatrix.needsUpdate=!0;this.tr.instanceColor&&(this.tr.instanceColor.needsUpdate=!0);let t=e.position,n=this.B;for(let r of n)r.d=(r.x-t.x)**2+(r.y-t.y)**2+(r.z-t.z)**2;n.sort((r,a)=>a.d-r.d);let i=Math.min(n.length,this.nB);for(let r=0;r<i;r++){let a=n[r];this.aP.setXYZW(r,a.x,a.y,a.z,a.t),this.aC.setXYZW(r,a.c[0],a.c[1],a.c[2],a.a),this.aX.setXYZ(r,a.r,a.l,a.k)}this.bg.instanceCount=i,this.aP.needsUpdate=this.aC.needsUpdate=this.aX.needsUpdate=!0,this.bouf.visible=i>0,this.rubans.forEach(r=>r.m.visible=r.vu)}pool(e,t){let n=t?e:e.replace(/~$/,""),i=this.pools[n];if(!i||i.count>=i.instanceMatrix.count){let r=i?i.count*2:48,a=new Zn(i?i.geometry:t?e.endsWith("~")?t.b:t.a:cu[n](),t?t.mat:this.mat,r);if(a.count=0,a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,a.detail=!!t,i){for(let o=0;o<i.count;o++)i.getMatrixAt(o,this.mm),a.setMatrixAt(o,this.mm);a.count=i.count,this.g.remove(i),i.dispose()}this.g.add(a),i=this.pools[n]=a}return i}pose(e,t,n,i,r=0,a=1,o=0,c=0){let l=this.M.o.ob*a,h=Fp(e),u=h?.b&&this.oeil&&h.r*l/Math.hypot(t-this.oeil.x,n-this.oeil.y,i-this.oeil.z)<.02;h&&this.pools[e]&&!this.pools[e].detail&&(this.g.remove(this.pools[e]),this.pools[e].dispose(),delete this.pools[e]);let d=this.pool(u?e+"~":e,h),f=new Ke().compose(this.v.set(t,n,i),this.q.setFromEuler(this.eu.set(-o,r,c)),this.s.set(l,l,l));d.setMatrixAt(d.count++,f);for(let[p,x,g,m]of(h?h.helices:d.geometry.helices)||[])this.hel.count<400&&(this.mm.makeRotationZ(this.s_*23+p).scale(this.s.set(m*2,m*2,1)).setPosition(p,x,g),this.hel.setMatrixAt(this.hel.count++,this.mm.premultiply(f)));return{x:t,y:n,z:i,cap:r,k:l}}sol(e,t,n,i=0,r=1,a=0){let o=this.M.o.ob*r*2.2,c=Math.sin(i)*o,l=Math.cos(i)*o,h=(u,d)=>this.M.alt(u,d);return this.pose(e,t,h(t,n)+a,n,i,r,Math.atan2(h(t+c,n+l)-h(t-c,n-l),2*o),-Math.atan2(h(t+l,n-c)-h(t-l,n+c),2*o))}nav(e,t,n,i=0,r=1,a=100,o=1,c=0){let l=this.s_,h=this.M.niveau||0;return o&&this.sillage(t,n,i,a*this.M.o.ob*r,o),this.pose(e,t,h,n,i,r,Math.sin(l*.9+c)*.012,Math.sin(l*.7+c*2)*.02)}sillage(e,t,n,i,r=1){if(this.sil.count>=500)return;let a=i*2.6*r,o=i*.62;this.mm.makeRotationX(-oe/2);let c=new Ke().makeRotationY(n).multiply(this.mm).multiply(new Ke().makeScale(o,-a,1));c.setPosition(e+Math.sin(n)*(i*.5-a/2),(this.M.niveau||0)+.02,t+Math.cos(n)*(i*.5-a/2)),this.sil.setMatrixAt(this.sil.count++,c)}route(e){let t=JSON.stringify(e),n=this.routes.get(t);if(!n){let i=new es(e.map(r=>new yi(r[0],r[2]||0,r[1])),!1,"centripetal");i.arcLengthDivisions=60,n=r=>{r=ht(r);let a=i.getPointAt(r),o=i.getPointAt(Math.max(0,r-.01)),c=i.getPointAt(Math.min(1,r+.01));return{x:a.x,z:a.z,y:a.y,cap:Math.atan2(c.x-o.x,c.z-o.z),pente:Math.atan2(c.y-o.y,Math.hypot(c.x-o.x,c.z-o.z))}},this.routes.set(t,n)}return n}bouffee(e,t,n,i,r,a,o=0,c=0,l=0){a>.004&&this.B.length<this.nB&&this.B.push({x:e,y:t,z:n,t:i,c:r,a,l:o,r:c,k:l&3,d:0})}explosion(e,t,n,i,r=1,a="terre",o=0){let c=this.s_-i;if(c<0||c>7)return;let l=j(i*13+e+n)*100,h=a==="eau",u=(f,p)=>j(l+f*3.7+p*17);if(c<.16&&!h&&this.bouffee(e,t+r*.5,n,r*3.4,[1,.86,.5],1-c/.16,1,l,1),!h)for(let f=0;f<7;f++){let p=c*2.4,x=1-Math.exp(-p),g=u(f,1)*2*oe,m=ht(1-c/.8);this.bouffee(e+Math.cos(g)*r*.6*x,t+r*(.4+u(f,2)*1.2)*x,n+Math.sin(g)*r*.6*x,r*(.7+x*.9),[1,.12+.4*m*m,.01+.14*m*m],m**1.4*.85,.85,u(f,3)*6+c,f)}let d=h?12:11;for(let f=0;f<d;f++){let p=1-Math.exp(-c*(h?2.2:1.1)),x=u(f,4)*2*oe,g=r*(h?.45:.9)*u(f,5),m=h?r*3.4*u(f,6)*Math.max(0,c*1.9-c*c*.62):r*(.4+2.6*u(f,6))*p,b=h?ht(1-c/2.8):ht(1-c/(3.5+3*u(f,7)))*ht(c*6),y=h?[.8,.88,.93]:a==="noir"?[.07,.065,.06]:[.2+.1*u(f,8),.165+.08*u(f,8),.125+.05*u(f,8)];this.bouffee(e+Math.cos(x)*g*(1+p)+c*r*.12,t+Math.max(.05*r,m),n+Math.sin(x)*g*(1+p),r*(.8+1.9*p*(h?.7:1)),y,b*(h?.6:.78),0,u(f,9)*6+c*.15,f)}if(!h&&c<1.6)for(let f=0;f<9;f++){let p=f/9*2*oe,x=1-Math.exp(-c*3);this.bouffee(e+Math.cos(p)*r*2.4*x,t+r*.2,n+Math.sin(p)*r*2.4*x,r*.9,[.5,.44,.35],.3*(1-c/1.6),0,p,f)}}fumee(e,t,n,i=1,{s0:r=0,c:a=[.09,.085,.08],h:o=9,n:c=16,v:l=.16,vent:h=[.5,-.15],feu:u=1,a:d=.7,g:f=0}={}){let p=this.s_-r;if(p<0)return;let x=ht(p/2.5);for(let g=0;g<c;g++){let m=(p*l+g/c)%1;if(p*l<m-.001&&r>0)continue;let b=j(g*7+e*3),y=m**.85;this.bouffee(e+(h[0]*m*m*o*.55+(b-.5)*.7*(1+m*2))*i,t+(.3+y*o)*i,n+(h[1]*m*m*o*.55+(j(g*3+n)-.5)*.7*(1+m*2))*i,i*(1.1+m*4.6),[a[0]+m*.13,a[1]+m*.13,a[2]+m*.135],d*x*Math.sin(Math.min(1,m*5)*oe/2)*(1-m)**.8,0,b*6+p*.12,g)}if(u)for(let g=0;g<6;g++){let m=(p*1.5+g/6)%1;this.bouffee(e+(j(g+e)-.5)*i*1.1,t+(.25+m*1.7)*i,n+(j(g*5+n)-.5)*i*1.1,i*(1.35-m*.8)*u,[1,.1+.3*(1-m),.015],(1-m)*.85*x,.85,g+p*2,g)}}eclair(e,t,n,i,r,a=.13){let o=this.s_-r;o<0||o>1.2||(o<a&&this.bouffee(e,t,n,i*1.6,[1,.82,.45],1,1,r*9,2),this.bouffee(e+o*i*.4,t+o*i*.3,n,i*(.7+o*1.6),[.62,.6,.56],.45*(1-o/1.2),0,r,1))}tir(e,t,n,i=.5,r=.12,a=.05,o="#ffd27a"){let c=(this.s_-n)/i;if(c<0||c>1||this.tr.count>=900)return;let l=this.v.set(...e),h=new yi(...t),u=h.sub(l),d=u.length(),f=new Ke().compose(new yi(...e).addScaledVector(u,ht(c)),this.q.setFromUnitVectors(new yi(0,0,1),u.clone().normalize()),new yi(a,a,r*d));this.tr.setMatrixAt(this.tr.count,f),this.tr.setColorAt(this.tr.count++,new Be(o))}rafales(e,t,n,i,r=7,a={}){let o=Math.floor((this.s_-n)*r);for(let c=Math.max(0,o-5);c<=o;c++){let l=n+c/r;if(l>i||l<n)continue;let h=a.ecart??1;this.tir(e,[t[0]+(j(c+e[0])-.5)*h,t[1],t[2]+(j(c*3+e[2])-.5)*h],l,a.d||.45,a.L||.16,a.e||.05,a.c),this.s_-l<.08&&this.bouffee(...e,a.f||.5,[1,.8,.4],1,1,c,2)}}flak(e,t,n,i,r,a,o,c=.5){for(let l=0;l<r;l++){let h=a+(o-a)*j(l*3+r),u=this.s_-h;if(u<0||u>2.6)continue;let d=e+(j(l)-.5)*i*2,f=t+(j(l+50)-.5)*i*.6,p=n+(j(l+90)-.5)*i*2;u<.1&&this.bouffee(d,f,p,c*1.5,[1,.7,.3],1,1,l,1);for(let x=0;x<3;x++)this.bouffee(d+(j(x+l)-.5)*c,f+(j(x*3+l)-.5)*c,p,c*(.9+u*.5),[.1,.1,.11],.75*(1-u/2.6),0,x+l,x)}}ruban(e,t,{c:n=Xu.axe,l:i=1,p:r=1,de:a=0,tete:o=1,haut:c=.25,arc:l=0,a:h=.95,file:u=1,bord:d="#ffffff"}={}){let f=this.rubans.get(e),p=72;if(!f){let te=new bt,H=(p+1)*2+9,Z=[],J=(p+1)*2;Z.push(J,J+1,J+2,J,J+2,J+3,J,J+3,J+4,J,J+4,J+5,J,J+5,J+1);for(let Ne=0;Ne<p;Ne++){let X=Ne*2;Z.push(X,X+1,X+2,X+1,X+3,X+2)}te.setAttribute("position",new At(new Float32Array(H*3),3)),te.setAttribute("uv",new At(new Float32Array(H*2),2)),te.setIndex(Z);let we=new ln({transparent:!0,side:kt,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,toneMapped:!1,uniforms:{c:{value:new Be},b:{value:new Be},a:{value:1},s:{value:0},f:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 u;uniform vec3 c,b;uniform float a,s,f;void main(){float d=abs(u.y);float w=fwidth(d);float e=smoothstep(.76-w,.76+w,d);float h=smoothstep(.42,.5,abs(fract(u.x*.42-s*.6+d*.42)-.5)*2.)*f;vec3 k=mix(c,c*1.35+.1,1.-h);k=mix(k*(.93+.14*(1.-d)),b,e);gl_FragColor=vec4(k,a);
#include <colorspace_fragment>
}`});f={m:new It(te,we),g:te},f.m.frustumCulled=!1,f.m.renderOrder=4,this.g.add(f.m),this.rubans.set(e,f)}if(f.vu=r>a+.005&&h>0,!f.vu)return;let x=this.route(t),g=this.M,m=f.m.material.uniforms,b=f.g.attributes.position,y=f.g.attributes.uv;m.c.value.set(n),m.b.value.set(d),m.a.value=h,m.s.value=this.s_,m.f.value=u,(!f.L||f.P!==t)&&(f.P=t,f.L=t.slice(1).reduce((te,H,Z)=>te+Math.hypot(H[0]-t[Z][0],H[1]-t[Z][1]),0));let _=f.L,T=o?Math.min(i*2.1,_*.4)/_:0,w=Math.max(a+.002,r-T),v=(te,H,Z)=>Math.max(g.niveau||0,g.alt(te,H))+c+l*Math.sin(Z*oe);for(let te=0;te<=p;te++){let H=o&&te===p,Z=H?xt(w,r,.42):xt(a,w,Math.min(1,te/(p-1))),J=x(Z),we=Math.cos(J.cap),Ne=-Math.sin(J.cap),X=i/2*(o?.72+.28*Z:1)*(H?.6:1),ge=Math.max(v(J.x+we*X,J.z+Ne*X,Z),v(J.x-we*X,J.z-Ne*X,Z),v(J.x,J.z,Z));b.setXYZ(te*2,J.x+we*X,ge,J.z+Ne*X),b.setXYZ(te*2+1,J.x-we*X,ge,J.z-Ne*X);let Fe=H?.1:1;y.setXY(te*2,Z*_/i,Fe),y.setXY(te*2+1,Z*_/i,-Fe)}let S=(p+1)*2,C=x(w),R=x(Math.min(1,r)),F=Math.cos(C.cap),B=-Math.sin(C.cap),W=b.getY(S-3),D=Math.sin(C.cap),U=Math.cos(C.cap),q=o?i*1.15:0,z=Math.max(W,v(R.x,R.z,r));[[C.x+D*i*.75,W,C.z+U*i*.75,0],[C.x-F*q-D*i*.15,W,C.z-B*q-U*i*.15,1],[R.x,z,R.z,1],[R.x,z,R.z,1],[C.x+F*q-D*i*.15,W,C.z+B*q-U*i*.15,1],[C.x+D*i*.02,W,C.z+U*i*.02,1]].forEach((te,H)=>{b.setXYZ(S+H,te[0],te[1],te[2]),y.setXY(S+H,0,te[3])}),b.needsUpdate=y.needsUpdate=!0}dit(e,t,n,i,r="",{y:a,h:o=1.4,gros:c=0}={}){this.etq.push({id:e,x:t,z:n,y:(a??Math.max(this.M.alt(t,n),this.M.niveau||0))+o,txt:i,camp:r,gros:c})}peindre(e,t,n=0){this.peint=[e,t,n]}};var Bp={europe:{b:[-12,33.5,47,62],l:4416.02,h:3159.22,min:0,max:4177},monde:{b:[85,-16,242,56],l:16423.23,h:7981.2,min:0,max:6268},nord:{b:[.6,49,7,51.6],l:455.09,h:288.21,min:0,max:689},manche:{b:[-3.4,48.6,1.9,51.1],l:380.42,h:277.12,min:0,max:383},calvados:{b:[-1.95,48.95,.35,49.85],l:166.62,h:99.76,min:0,max:355},pacifique:{b:[118,2,216,62],l:9251.66,h:6651,min:0,max:3177},oahu:{b:[-158.36,21.18,-157.58,22.2],l:80.6,h:113,min:0,max:1214.62},rade:{b:[-157.992,21.334,-157.914,21.388],l:8.08,h:5.99,min:0,max:158.25},sedan:{l:9,h:6.2,min:143.77,max:337.36},meuse:{l:3.2,h:2.24,min:145.29,max:237.34},omaha:{l:2,h:1.5,min:-9,max:52.47}};var Qa={axe:"23,176,127",all:"47,116,240",vise:"255,170,0",urss:"224,71,60"},Sl=(s,e,t)=>[(e/100+.5)*s.calque.width,(t/s.D+.5)*s.calque.height],ju=(s,e,t)=>{e.beginPath(),t.forEach((n,i)=>e[i?"lineTo":"moveTo"](...Sl(s,...n))),e.closePath()},eo=(s,e,t,n=t,i=0,r=40)=>Array.from({length:r},(a,o)=>{let c=o/r*2*Math.PI,l=Math.cos(c)*t,h=Math.sin(c)*n;return[s+l*Math.cos(i)-h*Math.sin(i),e+l*Math.sin(i)+h*Math.cos(i)]}),rs=(s,e,t,n,i=.45)=>{ju(s,e,t),e.globalCompositeOperation="destination-out",e.fillStyle="#000",e.fill(),e.globalCompositeOperation="source-over",e.fillStyle=`rgba(${Qa[n]},${i})`,e.fill(),e.lineJoin="round",e.lineWidth=5,e.strokeStyle="rgba(255,255,255,.95)",e.stroke()},Sn=(s,e,t,n=s.o.fondu?.55:.85)=>{if(n<=.01)return;e.save(),e.globalAlpha=n,ju(s,e,t),e.save(),e.clip(),e.fillStyle=`rgba(${Qa.vise},.24)`,e.fillRect(0,0,s.calque.width,s.calque.height);let i=t.map(u=>Sl(s,...u)),r=Math.min(...i.map(u=>u[0])),a=Math.max(...i.map(u=>u[0])),o=Math.min(...i.map(u=>u[1])),c=Math.max(...i.map(u=>u[1])),l=c-o,h=Math.max(9,Math.min(s.o.fondu?15:22,l/7));e.strokeStyle=`rgba(${Qa.vise},.8)`,e.lineWidth=h*.24,e.beginPath();for(let u=r-l;u<a;u+=h)e.moveTo(u,c),e.lineTo(u+l,o);e.stroke(),e.restore(),ju(s,e,t),e.lineWidth=s.o.fondu?4:7,e.strokeStyle="rgba(60,30,0,.75)",e.stroke(),e.lineWidth=s.o.fondu?2.4:4,e.setLineDash([16,9]),e.strokeStyle="#ffc233",e.stroke(),e.restore()},Fs=(s,e,t,n=.34)=>{e.fillStyle=`rgba(${Qa[t]},${n})`,e.fillRect(0,0,s.calque.width,s.calque.height)},Fn=(s,e,t,n=1,i)=>{if(e.save(),e.globalAlpha=n,i){let[r,a]=Sl(s,i[0],i[1]);e.beginPath(),e.arc(r,a,Math.max(.1,i[2]/100*s.calque.width),0,7),e.clip(),e.clearRect(0,0,s.calque.width,s.calque.height)}e.drawImage(s.plages[t],0,0,s.calque.width,s.calque.height),e.restore()},as=(s,e,t,n,i,r=.36,a)=>{let o=[t.toFixed(1),n.toFixed(1),i,r].join(),c=s.rives||={},l=c[o];if(!l){let{w:h,h:u,eau:d}=s,f=new Uint8Array(h*u),p=document.createElement("canvas");p.width=h,p.height=u;let x=p.getContext("2d"),g=x.createImageData(h,u),m=[Math.round((n/s.D+.5)*u)*h+Math.round((t/100+.5)*h)],[b,y,_]=Qa[i].split(",");for(f[m[0]]=1;m.length;){let T=m.pop(),w=T%h;g.data.set([b,y,_,r*255],T*4);for(let v of[w?T-1:-1,w<h-1?T+1:-1,T-h,T+h])v>=0&&v<h*u&&!f[v]&&d[v]<.15&&(f[v]=1,m.push(v))}x.putImageData(g,0,0),l=c[o]=p,l.part=f.reduce((T,w)=>T+w,0)/f.length}if(e.save(),a){let[h,u]=Sl(s,a[0],a[1]);e.beginPath(),e.ellipse(h,u,a[2]/100*s.calque.width,a[2]*.8/100*s.calque.width,0,0,7),e.clip(),e.clearRect(0,0,s.calque.width,s.calque.height)}return e.imageSmoothingEnabled=!0,e.drawImage(l,0,0,s.calque.width,s.calque.height),e.restore(),l.part},Mi=(s,e=24)=>Math.round(ht(s)*e)/e;var Pt=Xu;var Ku={fond:"#cfe5f5",zenith:"#4f9ce0"},Ns={fond:"#123b66",zenith:"#0c2749"},G_=["#a8604a","#9c5744","#87604f","#6e7683","#616b78","#b27257"],H_=["#f3e6cb","#eadabb","#f7efdd","#e2cfae","#dcc7a5"],kp=(s,e,t,n=!0,i="bosquet")=>(r,a)=>{let o=100/r.o.l,c=r.u*s;t&&(a.maisons=a.maisons.filter(h=>!t(h[0]/r.o.l+.5,h[1]/r.o.h+.5)));let l=a.maisons.map((h,u)=>[h[0]*o,h[1]*o,h[4],h[2]*c,h[5]*.62*c*1.25,h[3]*c,u]);r.semis("mur",l.map(h=>[...h.slice(0,6),H_[h[6]%5]]),n),r.semis("toit",l.map(h=>[...h.slice(0,6),G_[Math.floor(j(h[6])*6)]]),n),r.semis(i,a.arbres.map((h,u)=>{let d=e*(.75+j(u)*.6);return[h[0]*o,h[1]*o,j(u+5)*6,d,d*(.9+j(u+9)*.4),d]}))},ni=(s,e)=>new yl(s,{...Bp[s],...e}),Vp={europe:()=>ni("europe",{...Ns,ex:42,ob:.03,vagues:.7,plages:["z_europe_a","z_europe_b","z_europe_c","z_europe_d"]}),monde:()=>ni("monde",{...Ns,ex:80,ob:.03,vagues:.7,plages:["z_monde_a","z_monde_b"]}),nord:()=>ni("nord",{...Ns,ex:13,ob:.27,vagues:.8,plages:["z_nord"]}),manche:()=>ni("manche",{...Ns,ex:14,ob:.017,vagues:.8,plages:["z_manche"]}),calvados:()=>ni("calvados",{...Ns,ex:9,ob:.085,vagues:.8}),pacifique:()=>ni("pacifique",{...Ns,ex:45,ob:.03,vagues:.7,plages:["z_pacifique"]}),oahu:()=>ni("oahu",{...Ns,ex:2,ob:.1,maille:380,vagues:.8}),sedan:()=>ni("sedan",{...Ku,ex:2,ob:.13,zero:144,fondu:9,grain:.3,grainF:14,objets:1,decor:kp(1.35,.16,null,!1,"foret")}),meuse:()=>ni("meuse",{...Ku,ex:1.5,ob:.125,zero:144,fondu:9,grain:.5,grainF:16,objets:1,decor:kp(1.1,.075,(s,e)=>s>.53&&s<.72&&e>.36&&e<.62&&e>.3+(s-.53)*.75),vagues:2}),rade:()=>ni("rade",{...Ku,ex:1.6,ob:.0145,fondu:8,grain:.28,grainF:12,vagues:1.6,decor:s=>{let e=[],t=[],n=[],i=(a,o)=>[[0,0],[.5,0],[-.5,0],[0,.5],[0,-.5]].every(([c,l])=>s.lire(s.eau,a+c,o+l)<.05);for(let a=0;a<900;a++){let o=(j(a)-.5)*92,c=(j(a+2e3)-.5)*68;i(o,c)&&n.push([o,c,j(a+7)*6,.035,.035*(.8+j(a+3)*.5),.035])}let r=(a,o,c,l,h,u,d,f,p)=>{let[x,g]=s.f(a/848,o/630);for(let m=0;m<u;m++)for(let b=0;b<l;b++){let y=(m-(u-1)/2)*c,_=(b-(l-1)/2)*c*.62,T=x+y*Math.cos(h)-_*Math.sin(h),w=g+y*Math.sin(h)+_*Math.cos(h);i(T,w)&&j(T*9+w)<.86&&t.push([T,w,-h,d*(.7+j(T)*.6),p*(.7+j(w)*.7),f,"#efe9da"])}};r(425,442,1.15,5,.5,8,.82,.34,.2),r(545,405,1.05,4,.6,5,.7,.32,.18),r(330,330,.8,2,-.62,7,.5,.22,.12),r(560,520,.9,4,.15,9,.5,.2,.11),r(140,300,.9,3,.5,5,.42,.2,.11),r(640,350,1,4,1,6,.45,.2,.11),s.semis("mur",t),s.semis("toit",t.map((a,o)=>[...a.slice(0,6),["#a77b6c","#8fa9a0","#b8aa8c","#8797a4"][o%4]])),s.semis("palmier",n),s.semis("cuve",[[560,435],[580,435],[600,435],[560,455],[580,455],[600,455],[620,445],[640,410],[640,432]].map(([a,o])=>{let[c,l]=s.f(a/848,o/630);return[c,l,0,.024,.024,.024]})),s.semis("hangar",[[276,322,.95],[292,312,.95],[268,300,2.5],[470,580,.1],[500,583,.1],[530,586,.1]].map(([a,o,c])=>{let[l,h]=s.f(a/848,o/630);return[l,h,c,.026,.026,.026]}))}}),omaha:()=>ni("omaha",{fond:"#c3d6e2",zenith:"#6f9fc6",ex:1.35,ob:.085,mer:-1.3,fondu:7,grain:.55,grainF:9,maille:520,decor:s=>{let{P:e,cap:t}=Dr(s),n=[],i=[],r=[],a=[],o=c=>j(c*1.7);for(let c=0;c<46;c++)n.push([...e(-430+c*20+o(c)*8,108+o(c+90)*9),o(c)*6,.12,.12,.12]),n.push([...e(-425+c*20+o(c+9)*8,138+o(c+40)*9),o(c+3)*6,.12,.12,.12]);for(let c=0;c<34;c++)i.push([...e(-430+c*27+o(c)*9,178+o(c+7)*10),t+oe+(o(c)-.5)*.3,.13,.13,.13]);for(let c=0;c<74;c++)r.push([...e(-470+c*13,-13+(o(c)-.5)*3),-(t-oe)+(o(c)-.5)*.1,.1,.1,.1]);for(let c=0;c<74;c++)r.push([...e(-470+c*13,-27+(o(c+5)-.5)*3),-(t-oe),.1,.1,.1]);for(let c=0;c<620;c++){let l=-640+o(c)*1280,h=-50-o(c+700)*420,[u,d]=e(l,h);Math.abs(u)<47&&Math.abs(d)<s.D/2-3&&a.push([u,d,o(c)*6,.045+o(c+50)*.05,.03+o(c+80)*.04,.045+o(c+50)*.05])}s.semis("herisson",n),s.semis("pieu",i),s.semis("barbele",r),s.semis("bosquet",a)}})},Dr=s=>{let[e,t]=s.f(.44047619047619047,.7285714285714285),n=.435,i=Math.cos(n),r=Math.sin(n),a=s.u;return{P:(o,c)=>[e+(o*i+c*r)*a,t+(o*r-c*i)*a],cap:Math.atan2(r,-i),vers:Math.atan2(-r,i),le:Math.atan2(i,r)}},$e=(s,e,t)=>ht((s-e)/t),Ce=(s,e)=>{for(let t=0;t<s;t++)e(t)},Wi=(s,e)=>Math.floor(s*4.4+e*.37)%2?"court1":"court2",Nn=(s,e,t,n,i,r,a=1,o={})=>{let c=s.route(t);r.forEach(([l,h],u)=>{let d=c(n);if(n<=0||n>=1)return;let f=Math.cos(d.cap),p=Math.sin(d.cap);s.pose(e,d.x+l*f+h*p,i+(o.dy||0)*u+Math.sin(s.s_*1.3+u*2)*.06*a,d.z-l*p+h*f,d.cap,a,o.tang||0,(o.roul||0)+Math.sin(s.s_+u)*.04)})},Vi=(s,e=s)=>[[0,0],[s,-e],[-s,-e],[2*s,-2*e],[-2*s,-2*e]],no=(s,e=s)=>Vi(s,e).slice(0,3);function Fr(s,e,t,n,i,r,a,o=9,c=1,l=1.1,h=4.2,u){let d=(s.s_-a)/h,f=e.alt(n,i),p=Math.sin(r),x=Math.cos(r),g=o*.75;if(d>0&&d<1){let m,b,y;if(d<.35)m=-g*(1.15-d/.35*.75)-g*.35,b=o,y=0;else if(d<.62){let _=Lt((d-.35)/.27);m=-g*.75+_*g*.62,b=xt(o,o*.3,_),y=-1*Math.sin(ht((d-.33)/.1)*oe/2)}else{let _=(d-.62)/.38;m=-g*.13+_*g*2.6,b=xt(o*.3,o*1.05,Lt(_)),y=xt(-1,.5,ht(_*4))*(1-_*.7)}if(s.pose(t,n+p*m,f+b,i+x*m,r,c,y,d<.35?Math.sin(ht((d-.2)/.15)*oe)*1.1:0),d>.58&&d<.72){let _=(d-.58)/.14;s.bouffee(n+p*g*.1*(_-1),f+o*.32*(1-_),i+x*g*.1*(_-1),.16*c,[.05,.05,.05],1,0,0,0)}}s.explosion(n,f,i,a+h*.72,l,u)}var Tl={axe:["axe","Tenu par l\u2019Axe"],all:["all","D\xE9fendu par les Alli\xE9s"],vise:["vise","Zone attaqu\xE9e"]},Rt={b0(s,e,t){let n=Mi((t-.25)/.2,8),i=[[6.2,50.3],[5.7,50.42],[5,50.12],[4.5,49.92],[4.6,49.56],[5.15,49.52],[5.7,49.7],[6.15,49.95]].map(r=>e.ll(...r));s.peindre("b0"+n,r=>{Fn(e,r,"z_nord",.78),Sn(e,r,i,n*.85)}),s.legende=[["axe","Allemagne"],["all","France et Royaume-Uni"],["clair","Pays neutres attaqu\xE9s"],...n>.3?[["vise","Attaque principale"]]:[]]},b1(s,e){let t=(n,i)=>Pr(e,n,i);s.peindre("b1",n=>{for(let i of[[651,207],[180,167],[639,248]])as(e,n,...t(...i),"axe");for(let i of[[287,449],[429,86]])as(e,n,...t(...i),"all");Sn(e,n,[[268,392],[345,362],[450,372],[560,352],[600,400],[585,462],[500,505],[390,500],[300,465]].map(i=>t(...i)))}),s.legende=[Tl.axe,["all","D\xE9fendu par les Fran\xE7ais"],["vise","Zone bombard\xE9e"]]},b2(s,e){let t=(n,i)=>Dt(e,n,i);s.peindre("b2",n=>{as(e,n,...t(525,141),"axe");for(let i of[[455,447],[112,154],[806,542]])as(e,n,...t(...i),"all");Sn(e,n,[[345,205],[405,215],[470,243],[540,262],[620,290],[640,335],[560,352],[440,325],[345,290]].map(i=>t(...i)))}),s.legende=[Tl.axe,["all","D\xE9fendu par les Fran\xE7ais"],["vise","Rive \xE0 conqu\xE9rir"]]},tete(s,e,t,n){let i=(a,o)=>Dt(e,a,o),r=Mi(n,16);s.peindre(t+r,a=>{as(e,a,...i(525,141),"axe");for(let o of[[455,447],[112,154],[806,542]])as(e,a,...i(...o),"all");as(e,a,...i(480,340),"axe",.4,[...i(478,255),7+r*17])}),s.legende=[Tl.axe,["all","D\xE9fendu par les Fran\xE7ais"]]},b4(s,e,t,n,i){let r=Mi((t-.6)/.12,6),a=[[1.8,50.95],[1.62,50.5],[4.05,50.36],[3.64,50.68],[3.84,51.2],[3.3,51.42],[2.5,51.15]].map(o=>e.ll(...o));s.peindre("b4"+n+r,o=>{Fn(e,o,"z_nord",.78);for(let c of i)rs(e,o,c.map(l=>e.ll(...l)),"axe",.46);Sn(e,o,a,r)}),s.legende=[["axe","Conquis par l\u2019Allemagne"],Tl.all,...r>.3?[["vise","Alli\xE9s encercl\xE9s"]]:[]]},p0(s,e,t){let n=Mi((t-.5)/.2,6);s.peindre("p0"+n,i=>{Fn(e,i,"z_pacifique"),Sn(e,i,eo(...e.ll(202.3,20.8),6,4),n)},1),s.legende=[["axe","Empire du Japon"],["all","Possessions am\xE9ricaines et britanniques"],["chine","Chine libre"],...n?[["vise","Cible de l\u2019attaque"]]:[]]},oahu(s,e,t){s.peindre("oa"+t.length,n=>{Fs(e,n,"all",.23);for(let[i,r,a]of t)Sn(e,n,eo(...e.ll(i,r),a))}),s.legende=[["all","\xCEle d\xE9fendue par les Am\xE9ricains"],["vise",t.length>1?"A\xE9rodromes vis\xE9s":"Cible : la base navale"]]},rade(s,e,t,n=[]){let i=(r,a)=>Tn(e,r,a);s.peindre("ra"+t,r=>{Fs(e,r,"all",0),r.save(),r.restore();for(let a of[[[362,330],[372,352],[420,330],[486,262],[478,240],[452,240]],...n])Sn(e,r,a.map(o=>i(...o)))},1),s.legende=[["vise","Cibles des Japonais"]]},n0(s,e,t){let n=Mi((t-.4)/.2,6);s.peindre("n0"+n,i=>{Fn(e,i,"z_manche"),Sn(e,i,[[-1.42,49.52],[-1.22,49.5],[-1.1,49.42],[-.6,49.38],[-.18,49.33],[-.12,49.18],[-.6,49.18],[-1.2,49.22],[-1.42,49.32]].map(r=>e.ll(...r)),n)}),s.legende=[["axe","France occup\xE9e"],["all","Royaume-Uni"],...n?[["vise","Zone du d\xE9barquement"]]:[]]},n1(s,e){s.peindre("n1",t=>{Fs(e,t,"axe"),Sn(e,t,eo(...e.ll(-1.29,49.4),5.2,4)),Sn(e,t,eo(...e.ll(-.19,49.215),4.2,3.2))}),s.legende=[["axe","Occup\xE9 par l\u2019Allemagne"],["vise","Zones de parachutage"]]},bande(s,[,e,t,n],i=.4,r=3.2,a=4.2){let[o,c]=s.ll(e,t),l=Math.sin(n),h=Math.cos(n);return[[-a,-i],[a,-i],[a,r],[-a,r]].map(([u,d])=>[o+h*u+l*d,c-l*u+h*d])},n2(s,e){s.peindre("n2",t=>{Fs(e,t,"axe"),ii.forEach(n=>Sn(e,t,Rt.bande(e,n,1.5,2.6)))}),s.legende=[["axe","Occup\xE9 par l\u2019Allemagne"],["vise","Plages bombard\xE9es"]]},n3(s,e,t){let n=Mi((t-5.5)/7,10);s.peindre("n3"+n,i=>{Fs(e,i,"axe"),ii.forEach((r,a)=>{Sn(e,i,Rt.bande(e,r,1.5,2.6));let o=n*1.3-(a>1?.3:0);o>.05&&rs(e,i,Rt.bande(e,r,1.5,o*(a===1?1.2:2.6)),"all",.6)})}),s.legende=[["axe","Occup\xE9 par l\u2019Allemagne"],["vise","Plages attaqu\xE9es"],...n>.2?[["all","Pris par les Alli\xE9s"]]:[]]},n4(s,e){let t=Dr(e),n=(i,r)=>t.P(i,r);s.peindre("n4",i=>{rs(e,i,[n(-900,-22),n(-300,-22),n(0,-24),n(300,-22),n(900,-22),n(900,-900),n(-900,-900)],"axe",.3),Sn(e,i,[n(-420,4),n(420,4),n(420,215),n(-420,215)],.42)}),s.legende=[["axe","Hauteurs tenues par les Allemands"],["vise","Plage sous le feu"]]},tetes(s,e,t,n){s.peindre(t,i=>{Fs(e,i,"axe"),n(i)}),s.legende=[["axe","Tenu par l\u2019Allemagne"],["all","Lib\xE9r\xE9 par les Alli\xE9s"]]}},Pr=(s,e,t)=>s.f(e/895,t/616.6),Dt=(s,e,t)=>s.f(e/895,t/626.5),V_=s=>{let e=Dt(s,505,199),t=Dt(s,492,236);return{a:e,b:t,cap:Math.atan2(t[0]-e[0],t[1]-e[1])}};function zp(s,e,t,n=1){[[430,292,.3],[560,318,.1],[345,262,.5]].forEach(([i,r,a],o)=>{let[c,l]=Dt(e,i,r);s.sol("bunker",c,l,oe+a,.62);let[h,u]=Dt(e,i+28,r+4);s.sol("canonfr",h,u,oe+a,.95),Ce(3,d=>s.sol("fr_genou",h+.22*(d-1),u+.16,oe+a,1.15)),s.sol("sacs",h,u-.22,oe+a,.85),n&&s.rafales([c,e.alt(c,l)+.17,l-.45],[...(d=>[d[0],e.alt(...d)+.06,d[1]])(Dt(e,i+40+o*12,200+o*8))],.3+o*.5,9.5-o,6,{ecart:1.6,e:.022,f:.22})})}function Ju(s,e,t,n=0){let{a:i,b:r,cap:a}=V_(e),o=Math.hypot(r[0]-i[0],r[1]-i[1]),c=e.o.ob*1.15,l=Math.ceil(o/(6*c));Ce(l,f=>{let p=(f+.5)/l;s.pose("ponton",xt(i[0],r[0],p),e.alt(xt(i[0],r[0],p),xt(i[1],r[1],p))+.03,xt(i[1],r[1],p),a,1.15)});let h=[Dt(e,700,96),Dt(e,610,130),Dt(e,540,158),Dt(e,511,184),i,r,Dt(e,484,268),Dt(e,462,320),Dt(e,420,372),Dt(e,380,430)],u=s.route(h);["panzer","panzer","panzer","semichenille","panzer","camion","panzer","panzer","semichenille","panzer","panzer","camion","panzer","semichenille","panzer","camion","panzer","camion"].forEach((f,p)=>{let x=u(ht(.08+n+t*.03-p*.033+.42)),g=.08+n+t*.03-p*.033+.42;if(g<=.005||g>=.995)return;let m=Math.abs((x.x-(i[0]+r[0])/2)*Math.cos(a)-(x.z-(i[1]+r[1])/2)*Math.sin(a))<.5&&x.z>i[1]-.1&&x.z<r[1]+.1;m?s.pose(f,x.x,e.alt(x.x,x.z)+.1,x.z,x.cap,1):s.sol(f,x.x,x.z,x.cap,1),t>.1&&s.bouffee(x.x-Math.sin(x.cap)*.35,e.alt(x.x,x.z)+.12,x.z-Math.cos(x.cap)*.35,.5,[.72,.64,.5],m?0:.3,0,p+t,p)})}var W_={id:"blitz",objets:"stuka bombardier blenheim panzer semichenille camion camionus canon canonfr canot ponton bunker destroyer de_debout de_court1 de_court2 de_genou de_couche fr_genou fr_debout",nom:"La Blitzkrieg : la perc\xE9e de Sedan",alt:"Carte en relief anim\xE9e. De mai 1940 : les Allemands traversent les Ardennes, franchissent la Meuse \xE0 Sedan, puis atteignent la Manche.",pas:[{m:"nord",d:12,t:["10-12 mai 1940","L'attaque surprise","Les Alli\xE9s avancent en Belgique. Les chars allemands passent plus au sud, par les Ardennes.","L'\xE9tat-major fran\xE7ais juge ces for\xEAts difficiles \xE0 traverser pour des chars. Le secteur de Sedan est peu d\xE9fendu.","Par o\xF9 passent les chars allemands ?"],cam:s=>{let[e,t]=s.ll(4.3,50.25),[n,i]=s.ll(5.2,50);return[[0,e-8,t,92,0,1.42],[.35,e,t,80,0,1.2],[1,n,i,52,.35,.72]]},n(s,e,t,n){Rt.b0(t,n,s);let i=(...f)=>n.ll(...f),r=[i(6.95,50.35),i(6.2,50.15),i(5.6,49.95),i(5.02,49.75)],a=[i(6.95,51.35),i(6.1,51.2),i(5.35,50.95)],o=[i(3.35,50.25),i(3.9,50.55),i(4.45,50.72)],c=[i(2.6,50.72),i(3.4,51),i(4.25,51.12)],l=Lt($e(e,.6,4.5)),h=Lt($e(e,3.2,6));t.ruban("a1",o,{c:Pt.all,l:2.1,p:l,arc:1}),t.ruban("a2",c,{c:Pt.all,l:1.7,p:l,arc:1}),t.ruban("n",a,{c:Pt.axe,l:2,p:l,arc:1}),t.ruban("p",r,{c:Pt.axe,l:3,p:h,arc:.8,haut:.5});let u=t.route(r);Ce(6,f=>{let p=u(ht(h*.98-f*.13));h-f*.13>.02&&t.sol("panzer",p.x+(f%2?1:-1)*1.15,p.z,p.cap,.9,.3)}),Nn(t,"stuka",r,ht(h*1.05-.02),6,no(2.4,2),.5);let d=t.route(o);Ce(3,f=>{let p=d(ht(l*.8-f*.2));l*.8-f*.2>.02&&t.sol("camionus",p.x,p.z+1.6,p.cap,.8,.2)}),t.dit("be",...i(4.45,50.98),"Belgique"),t.dit("fr",...i(3,49.55),"France"),t.dit("ard",...i(5.75,50.3),"Ardennes","",{h:2.4}),t.dit("de",...i(6.75,50.75),"Allemagne"),t.dit("se",...i(4.94,49.7),"Sedan","axe",{h:1,gros:1}),s>.12&&t.dit("al",...i(3.6,50.3),"Arm\xE9es alli\xE9es","all",{h:2.6}),s>.38&&t.dit("ch",...i(6.2,50.02),"Chars allemands","axe",{h:3.4,gros:1})}},{m:"sedan",d:14,t:["13 mai, 8 h \xE0 16 h","L'aviation frappe","Pendant huit heures, les avions bombardent les positions fran\xE7aises.","Le Stuka attaque en piqu\xE9. Les d\xE9fenseurs restent \xE0 l\u2019abri et ne peuvent plus tirer.","Que visent les avions ? Pourquoi ?"],cam:s=>{let[e,t]=Pr(s,430,420),[n,i]=Pr(s,440,440);return[[0,e,t,74,0,1.4],[.3,e,t,56,-.15,1.02],[1,n,i,24,-.75,.46]]},n(s,e,t,n){Rt.b1(t,n);let i=(o,c)=>Pr(n,o,c),r=[[370,395],[440,420],[515,395],[400,470],[560,430],[330,440],[480,480],[300,400]];[[385,405,.1],[470,410,-.1],[545,400,.2]].forEach(([o,c,l])=>{let h=i(o,c);t.sol("bunker",...h,oe+l,.55),t.sol("canonfr",h[0]+1.2,h[1]+.3,oe+l,.9)}),Ce(11,o=>{let[c,l]=r[o%8],h=i(c+(j(o)-.5)*24,l+(j(o+4)-.5)*24);Fr(t,n,"stuka",h[0],h[1],oe+.35+(j(o)-.5)*.5,-.6+o*1.12,9,1.15,1.25,4.4,o%3?"terre":"noir")}),[[385,408],[545,405],[450,440]].forEach(([o,c],l)=>t.fumee(...(h=>[h[0],n.alt(...h),h[1]])(i(o,c)),1,{s0:3+l*1.5,h:7,n:14})),Nn(t,"bombardier",[i(560,-60),i(470,200),i(420,420),i(340,760)],$e(e,1,12),13.5,Vi(3.2,2.4),.95);let a=t.route([i(560,-60),i(470,200),i(420,420),i(340,760)]);Ce(16,o=>{let c=5.6+o*.22,l=a(ht((c-2.1)/12));t.explosion(l.x+(j(o)-.5)*6,n.alt(l.x,l.z),l.z+2,c+.9,.95)}),Ce(9,o=>{let c=i(478+o%3*17,62+Math.floor(o/3)*14);t.sol("panzer",...c,.4,.8)}),t.dit("sd",...i(660,235),"Sedan","",{h:1.6}),t.dit("me",...i(695,430),"La Meuse","eau",{h:.4}),t.dit("ma",...i(476,519),"Hauteurs de la Marf\xE9e","",{h:1.2}),t.dit("fr",...i(560,395),"Positions fran\xE7aises","all",{h:1.8,gros:1}),t.dit("pz",...i(500,70),"Chars allemands","axe",{h:1.4}),s>.08&&t.dit("st",...i(330,330),"Stukas en piqu\xE9","axe",{y:8,h:0,gros:1})}},{m:"meuse",d:14,t:["13 mai, 16 h","L'infanterie traverse","Fantassins et sapeurs franchissent la Meuse en canots, sous la protection des avions et des canons.","Une fois sur l\u2019autre rive, ils prennent les fortins un par un.","Quelles armes agissent en m\xEAme temps ?"],cam:s=>{let[e,t]=Dt(s,500,225),[n,i]=Dt(s,495,232);return[[0,e,t,46,0,1.4],[.28,e,t,22,.1,.95],[.7,n,i,7.5,.8,.42],[1,n,i,6.2,.95,.4]]},n(s,e,t,n){Rt.b2(t,n);let i=(a,o)=>Dt(n,a,o);zp(t,n,e),Ce(9,a=>{let o=440+a*15,c=i(o+8,162+a*5.5+(a>4?3:0)),l=i(o-6,222+a*5),h=.4+j(a)*2.2,u=$e(e,h,6.5),d=xt(c[0],l[0],u),f=xt(c[1],l[1],u),p=Math.atan2(l[0]-c[0],l[1]-c[1]);u<1&&(t.pose("canot",d,n.alt(d,f)+.02+Math.sin(e*3+a)*.006,f,p,1),t.sillage(d,f,p,.4,.8)),u>=1&&(t.pose("canot",l[0],n.alt(...l)+.02,l[1],p,1),Ce(5,x=>{let g=$e(e,h+6.5+x*.15,6),m=l[0]+(x-2)*.17-g*.5,b=l[1]+.15+g*(1.4+j(a*5+x)*.8);t.sol(g>.85?"de_genou":"de_"+Wi(e,a+x),m,b,.1-g*.2,1.15)}))}),Ce(26,a=>{let o=425+a%13*15+j(a)*8,c=122+a%13*5.6+Math.floor(a/13)*14,l=Lt($e(e,j(a)*2,5)),h=i(o,c+l*24);t.sol(l<1?"de_"+Wi(e,a):"de_couche",...h,.1,1.15)}),[[405,142],[595,214],[655,252]].forEach(([a,o],c)=>{let l=i(a,o);t.sol("panzer",...l,.1-c*.25,1),Ce(5,h=>{let u=.8+c*.6+h*2.5,d=i([430,560,560][c]+(j(h)-.5)*20,[290,316,318][c]),f=n.alt(...l)+.18;t.eclair(l[0]+.05,f,l[1]+.36,.5,u),t.tir([l[0],f,l[1]],[d[0],n.alt(...d)+.1,d[1]],u,.3,.1,.035,"#fff0b0"),t.explosion(d[0]+(j(h+c)-.5),n.alt(...d),d[1]-.3,u+.3,.42)})}),[[700,215],[720,224],[685,206]].forEach(([a,o],c)=>{let l=i(a,o);t.sol("canon",...l,-.5,1),Ce(5,h=>t.eclair(l[0]-.12,n.alt(...l)+.2,l[1]+.3,.55,.5+c*.7+h*2.6)),Ce(2,h=>t.sol("de_genou",l[0]+.2*(h?1:-1),l[1]-.1,-.5,1.1))}),Ce(6,a=>{let o=i(455+a*24,205+a*9);t.explosion(o[0],n.alt(...o),o[1],1.5+a*1.6,.45,"eau")}),Ce(5,a=>Fr(t,n,"stuka",...i(420+j(a)*170,315+j(a+3)*40),.15,-1+a*2.8,6,1.1,.8,4)),[[400,300],[590,340]].forEach(([a,o],c)=>t.fumee(...(l=>[l[0],n.alt(...l),l[1]])(i(a,o)),.5,{h:8,n:14})),t.dit("me",...i(760,330),"La Meuse","eau",{h:.2}),t.dit("de",...i(470,110),"Allemands","axe",{h:.8}),t.dit("ca",...i(520,208),"Canots pneumatiques","axe",{h:.75,gros:1}),t.dit("fr",...i(430,300),"Fortins fran\xE7ais","all",{h:.7,gros:1}),t.dit("ch",...i(660,250),"Chars et canons","axe",{h:.8}),s>.1&&t.dit("st",...i(560,330),"Stukas","axe",{y:5.4,h:0})}},{m:"meuse",d:14,t:["14 mai","Les chars traversent","Les sapeurs ont b\xE2ti un pont pendant la nuit. Les chars passent, suivis par l\u2019infanterie motoris\xE9e.","Les avions alli\xE9s attaquent le pont, sans pouvoir arr\xEAter le passage. Leurs pertes sont lourdes.","\xC0 quoi servent les camions ?"],cam:s=>{let[e,t]=Dt(s,498,232);return[[0,e,t,44,0,1.4],[.28,e,t,20,-.3,.85],[.65,e,t+.2,8.5,-.8,.42],[1,e-.2,t+.4,6.4,-1,.38]]},n(s,e,t,n){Rt.tete(t,n,"b3",e/14*.7);let i=(l,h)=>Dt(n,l,h);Ju(t,n,e),Ce(16,l=>{let h=i(470+l%4*9,185+Math.floor(l/4)*6);t.sol("de_debout",h[0]+(l%2?.4:-.5),h[1],j(l)*6,1.1)}),Ce(30,l=>{let h=(j(l)+e*.02)%1,u=i(420+l*7,250+l*2.4),d=h*5;t.sol("de_"+Wi(e,l),u[0]-d*.35,u[1]+d,-.1,1.1)}),[[545,205],[455,250],[585,255],[420,190]].forEach(([l,h],u)=>{let d=i(l,h);t.sol("canon",...d,2.4+u,.95),Ce(2,f=>t.sol("de_genou",d[0]+.2*(f?1:-1),d[1]+.1,2.4+u,1.1)),e>2.6&&e<11&&t.rafales([d[0],n.alt(...d)+.2,d[1]],[Dt(n,500,300)[0]+Math.sin(e)*2,5.2,Dt(n,500,300)[1]],2.8+u*.3,10.6,5,{ecart:4,d:.4,e:.025,f:.25,L:.1})});let r=[i(180,720),i(400,380),i(500,215),i(640,-60)];Nn(t,"blenheim",r,$e(e,2,8.5),5.2,no(1.7,1.5),1.05);let[a,o]=i(490,255);t.flak(a,5.4,o,5,26,3,9.5,.5),Ce(5,l=>{let h=i(520+l*9-l%2*60,216+l*4);t.explosion(h[0],n.alt(...h),h[1],6.2+l*.28,.6,"eau")});let c=$e(e,7,6);if(c>0&&c<1){let l=i(640,240),h=5*(1-c*c);t.pose("blenheim",l[0]+c*9,n.alt(l[0],l[1])+h,l[1]-c*6,2.15,1.05,-.5,c*1.6),Ce(12,u=>{let d=c-u*.025;d>0&&t.bouffee(l[0]+d*9,n.alt(l[0],l[1])+5*(1-d*d),l[1]-d*6,.4+u*.09,[.1,.1,.1],.7*(1-u/12),0,u,u)}),t.bouffee(l[0]+c*9,n.alt(l[0],l[1])+h,l[1]-c*6,.7,[1,.5,.1],.9,1,e,1)}[[430,292],[560,318]].forEach(([l,h],u)=>{let d=i(l,h);t.sol("bunker",...d,oe,.62),t.fumee(d[0],n.alt(...d),d[1],.45,{h:8,n:12,feu:.6})}),t.dit("po",...i(500,214),"Pont de bateaux","axe",{h:.8,gros:1}),t.dit("ch",...i(450,335),"Chars","axe",{h:.7,gros:1}),t.dit("in",...i(570,148),"Infanterie motoris\xE9e","axe",{h:.8,gros:1}),s>.2&&s<.72&&t.dit("av",...i(470,300),"Bombardiers alli\xE9s","all",{y:5.4,h:1}),t.dit("me",...i(690,300),"La Meuse","eau",{h:.2})}},{m:"nord",d:14,t:["15 au 20 mai","La course \xE0 la mer","Les chars foncent jusqu\u2019\xE0 la Manche, atteinte le 20 mai. Les Alli\xE9s du nord sont encercl\xE9s.","Ils se replient vers Dunkerque, o\xF9 une partie est \xE9vacu\xE9e par la mer.","Que deviennent les troupes du nord ?"],cam:s=>{let[e,t]=s.ll(3.5,50.2),[n,i]=s.ll(3,50.4);return[[0,e,t,86,0,1.4],[.4,e,t,74,-.1,1],[1,n,i,60,-.35,.74]]},n(s,e,t,n){let i=(...u)=>n.ll(...u),r=[i(4.94,49.7),i(4.2,49.75),i(3.3,49.85),i(2.5,49.98),i(1.62,50.18)],a=Lt($e(e,.8,8)),o=[i(6.2,51.1),i(5,50.95),i(4.2,50.8)],c=Math.round(a*24)/24,l=4.94-3.3*c;Rt.b4(t,n,s,c,[[[7,51.6],[4.6,51.6],[4.35-c*.5,51.2],[4.3-c*.7,50.7],[4.4-c*.3,50.3],...c>.1?[[l,50.28+c*.12],[l-.02,49.95-c*-.05]]:[],[4.9,49.6],[5.3,49.45],[7,49.3]]]),t.ruban("mer",r,{c:Pt.axe,l:3.2,p:a,arc:.6,haut:.6}),t.ruban("nB",o,{c:Pt.axe,l:2,p:a,arc:.8});let h=t.route(r);if(Ce(8,u=>{let d=a-u*.105;if(d>.02){let f=h(d);t.sol(u<5?"panzer":u%2?"camion":"semichenille",f.x,f.z+(u%2?1:-1)*1.2,f.cap,.85,.4)}}),Nn(t,"stuka",r,ht(a*1.02),6.5,no(2.6,2),.5),Ce(9,u=>{let[d,f]=i(2.5+u%3*.5-a*.1,50.55+Math.floor(u/3)*.17),p=u%2;t.sol(p?"fr_debout":"camionus",d,f,-1.2,p?3.2:.75)}),s>.62){let u=$e(e,8.8,3);t.ruban("rep",[i(3.2,50.72),i(2.8,50.88),i(2.42,51)],{c:Pt.all,l:1.9,p:u,arc:.8}),Ce(3,d=>{let[f,p]=i(2.25-d*.16,51.14+d*.06);t.nav("destroyer",f,p,-.9,.1,114,.6,d)})}t.dit("se",...i(4.94,49.7),"Sedan","axe",{h:1.2}),t.dit("ma",...i(1,50.45),"Manche","eau",{h:.3}),t.dit("du",...i(2.37,51.03),"Dunkerque","all",{h:1.4,gros:s>.6}),s>.3&&t.dit("en",...i(3.05,50.62),s>.6?"Alli\xE9s encercl\xE9s":"Arm\xE9es alli\xE9es","all",{h:2.2,gros:1}),s>.15&&t.dit("ch",...i(3.6,49.8),"Chars allemands","axe",{h:3}),s>.6&&t.dit("ab",...i(1.72,50.15),"20 mai","axe",{h:2,gros:1}),t.dit("pa",...i(2.6,49.35),"Vers Paris","",{h:.6})}},{m:"meuse",d:14,t:["Ensemble","La guerre \xE9clair","Avions, chars, artillerie et infanterie motoris\xE9e agissent ensemble, vite et sur un seul point.","La France signe un armistice le 22 juin 1940, six semaines apr\xE8s le d\xE9but de l\u2019attaque.","Nommer les armes, puis expliquer leur r\xF4le."],cam:s=>{let[e,t]=Dt(s,505,235);return[[0,e,t,42,.5,1.3],[.45,e,t,13,-.1,.7],[1,e,t+.3,8.2,-.8,.46]]},n(s,e,t,n){Rt.tete(t,n,"b5",.75+e/60);let i=(r,a)=>Dt(n,r,a);Ju(t,n,e,.04),zp(t,n,e,0),Ce(7,r=>Fr(t,n,"stuka",...i(400+j(r)*190,320+j(r+3)*60),.15,-1.5+r*2,6.4,1.15,.85,4.2)),[[640,172],[662,181],[684,190],[706,199]].forEach(([r,a],o)=>{let c=i(r,a);t.sol("canon",...c,-.35,1.05),Ce(2,l=>t.sol("de_genou",c[0]+.2*(l?1:-1),c[1]-.1,-.4,1.1)),Ce(6,l=>{t.eclair(c[0]-.1,n.alt(...c)+.22,c[1]+.32,.6,.5+o*.45+l*2.3);let h=i(390+j(o+l*4)*170,300+j(o*3+l)*60);t.explosion(h[0],n.alt(...h),h[1],1.6+o*.45+l*2.3,.6)})}),Ce(26,r=>{let a=$e(e,j(r)*3,12),o=i(425+r%13*12,248+r%13*3);t.sol("de_"+Wi(e,r),o[0]-a,o[1]+a*2.2+(r>12?.5:0),-.2,1.15)}),[[400,300],[575,330]].forEach(([r,a],o)=>t.fumee(...(c=>[c[0],n.alt(...c),c[1]])(i(r,a)),.5,{h:8,n:14})),Nn(t,"bombardier",[i(760,-80),i(560,200),i(330,640)],$e(e,2,11),8.5,no(2.4,2),1),t.dit("av",...i(470,330),"L'aviation","axe",{y:5.6,h:0,gros:1}),t.dit("ch",...i(478,290),"Les chars","axe",{h:.7,gros:1}),t.dit("ar",...i(675,185),"L'artillerie","axe",{h:.9,gros:1}),t.dit("im",...i(590,140),"L'infanterie motoris\xE9e","axe",{h:.9,gros:1}),t.dit("fr",...i(350,268),"D\xE9fense fran\xE7aise","all",{h:.8})}},{m:"europe",d:22,arrive:.42,km:.5,i0:.5,t:["Juin 1940","La port\xE9e strat\xE9gique","La perc\xE9e de Sedan fait tomber la France en six semaines. L\u2019Allemagne domine l\u2019Europe de l\u2019Ouest.","La France est coup\xE9e en deux. Le Royaume-Uni et son Empire restent seuls. En juin 1941, Hitler attaque l\u2019URSS.","Que change la d\xE9faite fran\xE7aise en Europe ?"],ech:[["meuse",s=>Dt(s,498,232),"Le pont sur la Meuse",(s,e,t)=>{Ju(e,t,s,.04),Rt.tete(e,t,"b7",.9)}],["sedan",s=>Pr(s,455,330),"Sedan",(s,e,t)=>{Rt.b1(e,t),e.legende=null,e.dit("sd",...Pr(t,660,235),"Sedan","axe",{h:1.4,gros:1})}],["nord",s=>s.ll(4.94,49.7),"Du Rhin \xE0 la Manche",(s,e,t)=>{e.peindre("n7",n=>Fn(t,n,"z_nord",.78)),e.oeil.y>22&&e.ruban("m7",[[4.94,49.7],[4.2,49.75],[3.3,49.85],[2.5,49.98],[1.62,50.18]].map(n=>t.ll(...n)),{c:Pt.axe,l:3,p:1,arc:.6,haut:.6}),e.dit("se",...t.ll(4.94,49.7),"Sedan","axe",{h:1.4,gros:1})}],["europe",s=>s.ll(4.94,49.7),"L\u2019Europe"]],fin:s=>[...s.ll(10,49),88,0,1.12],n(s,e,t,n,i){let r=(...l)=>n.ll(...l),a=Mi(i/.45,26),o=r(4.94,49.7);t.peindre("e"+a,l=>{Fn(n,l,"z_europe_a"),a>0&&Fn(n,l,"z_europe_b",1,[...o,a*62])}),t.legende=[["axe","Axe et pays occup\xE9s"],["all","Alli\xE9s"],["urss","URSS"],...a>.3?[["vichy","R\xE9gime de Vichy"]]:[]];let c=$e(i,.02,.25);t.ruban("e1",[r(6.6,50.2),r(4.94,49.7),r(3.2,49.9),r(1.7,50.15)],{c:Pt.axe,l:1.5,p:c,arc:.8}),t.ruban("e2",[r(4.7,49.5),r(3.4,48.9),r(.8,47.4),r(-.4,45.2)],{c:Pt.axe,l:1.5,p:$e(i,.14,.26),arc:.8}),i>.66&&t.ruban("e3",[r(20.5,52.2),r(26,53.4),r(31,54.6),r(36,55.6)],{c:Pt.axe,l:2.2,p:$e(i,.66,.22),arc:1.4}),t.dit("se",...o,"Sedan, 13 mai","axe",{h:1,gros:i<.3}),i>.22&&t.dit("fr",...r(2.4,47.6),"France vaincue : armistice le 22 juin","axe",{h:1.6,gros:1}),i>.4&&(t.dit("uk",...r(-1.6,53),"Royaume-Uni : seul en guerre","all",{h:1.4,gros:1}),t.dit("vi",...r(2.9,44.6),"Vichy","",{h:.8})),t.dit("al",...r(11.5,51.4),"Allemagne","axe",{h:1.2}),t.dit("it",...r(12.8,42.6),"Italie","axe",{h:.8}),i>.7?t.dit("ur",...r(33,53),"Juin 1941 : attaque de l\u2019URSS","urss",{h:2,gros:1}):t.dit("ur",...r(36,53),"URSS","urss",{h:1.2})}}]},Tn=(s,e,t)=>s.f(e/848,t/630),Us=[[388,325,"California"],[415,304,""],[429,293,"Oklahoma"],[441,283,""],[455,270,"Arizona"],[468,257,"Nevada"]],Lr=Math.atan2(80,-68),q_=s=>s<0?s+360:s;function Al(s,e,t,n={}){let i=(a,o)=>Tn(e,a,o);Us.forEach(([a,o,c],l)=>{let h=i(a,o);if(!(c==="Nevada"&&n.nevada)&&(c==="Arizona"&&n.arizona!==void 0&&t>n.arizona?s.pose("epave",h[0],.02,h[1],Lr,1.1):c==="Oklahoma"&&n.oklahoma!==void 0&&t>n.oklahoma?s.pose("cuirasse",h[0],xt(.02,-.13,$e(t,n.oklahoma,3)),h[1],Lr,1.1,0,-Lt($e(t,n.oklahoma,3))*2.4):s.nav("cuirasse",...h,Lr,1.1,186,0,l),l===1||l===2||l===3)){let u=i(a-8,o-9);c!=="Oklahoma"&&s.nav("cuirasse",u[0],u[1],Lr,1.08,186,0,l+9)}});let r=i(418,420);s.nav("cuirasse",...r,Lr+.1,1,186,0,20),[[500,150],[515,162],[530,174],[340,60],[352,72],[120,160],[132,172],[560,190]].forEach(([a,o],c)=>s.nav("destroyer",...i(a,o),2.2+c*.1,1.1,114,0,c)),[[300,172],[318,160],[290,186]].forEach(([a,o],c)=>s.nav("croiseur",...i(a-30,o+14),Lr,.8,186,0,c+30))}var Gp=(s,e,t,n,i,r,a,o,c)=>{Ce(n*i,l=>{let h=l%n,u=Math.floor(l/n),d=t[0]+(h-(n-1)/2)*12.5*e.o.ob*a*1.05,f=t[1]+(u-(i-1)/2)*13*e.o.ob*a;s.sol("p40",d,f,r,a,.02),o&&c>o+j(l)*5&&s.fumee(d,e.alt(d,f),f,o.e||e.o.ob*a*5.5,{s0:o+j(l)*5,h:9,n:8})})},X_={id:"pearl",objets:"zero kate val p40 porteavions destroyer destroyerj cuirasse croiseur epave lcvpvide",nom:"L'attaque de Pearl Harbor",alt:"Carte en relief anim\xE9e de l'attaque japonaise du 7 d\xE9cembre 1941 : travers\xE9e du Pacifique, \xEEle d'Oahu, puis rade de Pearl Harbor.",pas:[{m:"pacifique",d:12,t:["26 nov. 1941","Une flotte en secret","Six porte-avions japonais traversent le Pacifique sans \xEAtre rep\xE9r\xE9s.","La flotte passe par le nord, loin des routes maritimes.","D'o\xF9 vient la flotte ? O\xF9 va-t-elle ?"],cam:s=>{let[e,t]=s.ll(174,34),[n,i]=s.ll(182,32);return[[0,e,t,96,0,1.42],[.45,e,t,84,.1,1.05],[1,n,i,62,.45,.66]]},n(s,e,t,n){Rt.p0(t,n,s);let i=(c,l)=>n.ll(q_(c),l),r=[i(147.8,44.6),i(160,43),i(175,42.2),i(-170,40.5),i(-161,35.5),i(-158,27.5)],a=Lt($e(e,.7,10)),o=t.route(r);if(t.ruban("f",r,{c:Pt.axe,l:1.2,p:a*.985,haut:.08,a:.9}),Ce(6,c=>{let l=a-.02-Math.floor(c/2)*.085;if(l<.01)return;let h=o(l),u=c%2?1:-1;t.nav("porteavions",h.x+Math.cos(h.cap)*u*2,h.z-Math.sin(h.cap)*u*2,h.cap,.72,258,.8,c)}),Ce(6,c=>{let l=a+.015-c*.055;if(l<.01)return;let h=o(ht(l)),u=c%2?1:-1;t.nav("destroyerj",h.x+Math.cos(h.cap)*u*4.6,h.z-Math.sin(h.cap)*u*4.6,h.cap,.7,114,.8,c+8)}),t.dit("jp",...i(138.2,36.6),"Japon","axe",{h:2.4,gros:1}),t.dit("ku",...i(149,46.2),"D\xE9part : \xEEles Kouriles","axe",{h:1.4}),t.dit("ha",...i(-157.9,21),"Pearl Harbor","all",{h:1.2,gros:1}),t.dit("oc",...i(168,24),"Oc\xE9an Pacifique","eau",{h:.2}),a>.15){let c=o(a*.9);t.dit("fl",c.x,c.z,"Six porte-avions","axe",{h:3,gros:1})}t.dit("ch",...i(121.5,45),"Chine","",{h:1.5})}},{m:"oahu",d:13,t:["7 d\xE9c., \xE0 l\u2019aube","Les avions d\xE9collent","La premi\xE8re vague part vers Oahu.","Un radar am\xE9ricain la d\xE9tecte, mais l'alerte n'est pas donn\xE9e.","Quelle arme permet d'attaquer de si loin ?"],cam:s=>{let[e,t]=s.ll(-157.98,21.72),[n,i]=s.ll(-157.98,22),[r,a]=s.ll(-157.98,21.62);return[[0,e,t,150,0,1.42],[.3,n,i+4,46,-.5,.66],[1,r,a-6,52,-.3,.5]]},n(s,e,t,n){Rt.oahu(t,n,[[-157.953,21.355,3.4]]);let i=(o,c)=>n.ll(o,c),r=$e(e,0,13);[[-158.18,22.12],[-157.97,22.13],[-157.76,22.12]].forEach(([o,c],l)=>{let[h,u]=i(o,c-r*.025);t.nav("porteavions",h,u,0,.42,258,.8,l),Ce(5,d=>t.pose(d%2?"kate":"zero",h+(d%2?.28:-.28),20.4*n.o.ob*.42+.06,u-3.8+d*1.1,0,.75)),Ce(7,d=>{let f=$e(e,.4+l*.3+d*1.05,9.5);if(f<=0||f>=1)return;let p=t.route([[h,u+2],[h*.9,u+16],[h*.55+2,u+52],i(-157.98+(l-1)*.05,21.42)])(f),x=.95+Math.min(1,f*3.4)*11.5;t.pose(["zero","kate","val"][d%3],p.x,x,p.z,p.cap,1.7,f<.28?.35:0)})}),Ce(4,o=>{let[c,l]=i(-158.28+o*.2,22.03);t.nav("destroyerj",c,l+r*2.5,0,.4,114,.7,o)});let a=i(-157.985,21.7);t.sol("phare",...a,0,.35),Ce(3,o=>{let c=(e*.5+o/3)%1,l=26;Ce(l,h=>{let u=h/l*oe+oe;t.bouffee(a[0]+Math.cos(u)*c*11,.8+c*3,a[1]+Math.sin(u)*c*11,1.1,[.75,.92,1],.5*(1-c),.8,h,1)})}),t.dit("pa",...i(-157.97,22.14),"Porte-avions japonais (distance r\xE9duite)","axe",{h:3}),t.dit("ra",...a,"Radar am\xE9ricain","all",{h:1.6}),t.dit("oa",...i(-158.12,21.56),"\xCEle d'Oahu","",{h:2}),t.dit("ph",...i(-157.96,21.35),"Pearl Harbor","all",{h:2,gros:1}),s>.35&&t.dit("va",...i(-157.9,21.85),"Premi\xE8re vague","axe",{y:13,h:1,gros:1})}},{m:"oahu",d:13,t:["7 h 48","Les a\xE9rodromes","Les Japonais d\xE9truisent les avions am\xE9ricains au sol.","Ils prennent ainsi la ma\xEEtrise du ciel.","Pourquoi viser d\u2019abord les a\xE9rodromes ?"],cam:s=>{let[e,t]=s.ll(-157.95,21.45),[n,i]=s.ll(-158.035,21.485);return[[0,e,t,92,0,1.4],[.35,e,t-1,62,.2,.95],[1,n,i,22,.8,.46]]},n(s,e,t,n){let i=(a,o)=>n.ll(a,o),r=[[-158.04,21.483,"Wheeler",6,4],[-157.768,21.447,"Kaneohe",4,2],[-157.948,21.332,"Hickam",5,2],[-158.05,21.32,"Ewa",4,2],[-157.962,21.363,"\xCEle Ford",3,1]];Rt.oahu(t,n,r.map(a=>[a[0],a[1],2.7])),r.forEach(([a,o,c,l,h],u)=>{let d=i(a,o);Gp(t,n,d,l,h,.8,.42,2+u*.7,e),Ce(u?3:8,f=>Fr(t,n,f%3===2?"zero":"val",d[0]+(j(u*7+f)-.5)*4,d[1]+(j(u+f*5)-.5)*2.6,[.1,1.9,-.4,-1,.3][u]+(j(f)-.5)*.7,-.8+u*.5+f*(u?3.6:1.45),8,1.7,1,4,"noir")),t.dit("a"+u,...d,c,"all",{h:2.2,gros:!u})}),Ce(5,a=>{let o=i(-158.04,21.483),c=$e(e,3+a*1.7,2.6);if(c>0&&c<1){let l=o[0]-9+c*18,h=o[1]+(j(a)-.5)*3;t.pose("zero",l,n.alt(l,h)+1.6,h,oe/2,1.7),Ce(5,u=>t.tir([l,n.alt(l,h)+1.5,h],[l+4.5,n.alt(l+4.5,h),h],3+a*1.7+c*2.6-u*.06,.3,.2,.05))}}),t.dit("mo",...i(-157.9,21.55),"\xCEle d'Oahu","",{h:2})}},{m:"rade",d:15,t:["Vers 8 h","Les cuirass\xE9s","Torpilles et bombes frappent les cuirass\xE9s \xE0 quai. L\u2019Arizona explose.","Pr\xE8s de la moiti\xE9 des morts sont \xE0 bord de l'Arizona.","Quelles armes frappent les navires ?"],cam:s=>{let[e,t]=Tn(s,420,320),[n,i]=Tn(s,440,292);return[[0,e,t,78,0,1.4],[.25,e,t,40,.35,.95],[.5,n,i,12.5,.85,.42],[1,n,i,12.5,1.35,.36]]},n(s,e,t,n){Rt.rade(t,n,3);let i=(h,u)=>Tn(n,h,u),r=9;Al(t,n,e,{arizona:r+.25,oklahoma:7}),Ce(8,h=>{let[u,d]=i(...Us[[2,0,3,2,5,1,2,4][h]].slice(0,2)),f=-.5+h*1.05,p=.74,x=.67,g=(t.s_-f)/4.2,m=17;if(g>0&&g<1){let y=m*(1-g*1.75),_=g<.5?xt(2.6,.55,Lt(g*2.2)):.55+(g-.5)**2*18;t.pose("kate",u+p*y,_,d+x*y,Math.atan2(-p,-x),6,g>.55?.3:0,g>.6?(g-.6)*1.6:0)}let b=(t.s_-f-1.35)/2.1;b>0&&b<1&&Ce(16,y=>{let _=b-y*.02;if(_>0){let T=8.2*(1-_)+.35;t.bouffee(u+p*T,.05,d+x*T,.22+y*.012,[.95,.98,1],.8*(1-y/16),.1,y,y)}}),t.explosion(u+p*.3,.05,d+x*.3,f+3.45,.85,"eau")});let[a,o]=i(455,270);if(Nn(t,"kate",[i(330,700),i(420,420),i(470,230),i(540,-40)],$e(e,4.5,9),7,Vi(1.4,1.1),5.5),e>r-.9&&e<r){let h=(e-r+.9)/.9;t.bouffee(a,6.8*(1-h*h),o,.14,[.05,.05,.05],1)}t.explosion(a,.1,o,r,2.6,"noir"),t.explosion(a+.4,.4,o-.3,r+.25,2,"noir"),t.fumee(a,.15,o,1.15,{s0:r+.4,h:9,n:26,feu:1.3,a:.85}),Ce(5,h=>{let[u,d]=i(...Us[h].slice(0,2));h!==4&&t.fumee(u,.25,d,.5,{s0:3.6+h*.9,h:9,n:12})});let[c,l]=i(440,300);t.flak(c,4.2,l,6,34,3,14.5,.42),[0,3,5].forEach(h=>{let[u,d]=i(...Us[h].slice(0,2));t.rafales([u,.35,d],[u+7,4.5,d+5],2.5+h*.3,14,5,{ecart:5,d:.5,e:.022,f:.22,L:.1})}),Us.forEach(([h,u,d],f)=>{d&&t.dit(d,...i(h,u),d,"all",{h:.85,gros:d==="Arizona"})}),t.dit("fo",...i(345,270),"\xCEle Ford","",{h:.7}),t.dit("ch",...i(425,445),"Chantier naval","",{h:.8}),s<.62&&t.dit("to",...i(535,345),"Avions torpilleurs","axe",{y:2.4,h:.6,gros:1}),s>.34&&s<.66&&t.dit("bo",...i(455,300),"Bombardiers","axe",{y:7.2,h:.5})}},{m:"rade",d:15,t:["Vers 9 h","La seconde vague","171 avions attaquent \xE0 leur tour. Le Nevada tente de sortir, puis s\u2019\xE9choue.","La base a\xE9rienne d\u2019Hickam est aussi touch\xE9e.","Que tente de faire le Nevada ?"],cam:s=>{let[e,t]=Tn(s,370,370),[n,i]=Tn(s,345,400),[r,a]=Tn(s,275,440);return[[0,e,t,74,0,1.4],[.3,n,i,36,.5,.85],[1,r,a,15,1.15,.42]]},n(s,e,t,n){Rt.rade(t,n,4,[[[425,535],[585,535],[585,590],[425,590]]]);let i=(f,p)=>Tn(n,f,p);Al(t,n,e,{arizona:-1,oklahoma:-5,nevada:1});let r=[i(470,258),i(452,292),i(425,322),i(392,350),i(350,385),i(300,400),i(258,408),i(243,440),i(250,474)],a=Lt($e(e,.3,11)),o=t.route(r)(a);t.nav("cuirasse",o.x,o.z,o.cap,1.1,186,a<1?.5:0,5),t.ruban("nv",r,{c:Pt.all,l:.42,p:.985,haut:.05,a:.7}),Ce(3,f=>t.fumee(o.x+Math.sin(o.cap)*(.5-f*.5),.3,o.z+Math.cos(o.cap)*(.5-f*.5),.4+f*.07,{s0:2+f*2,h:7,n:10})),Ce(10,f=>{let p=.4+f*1.15,x=t.route(r)(Lt($e(p+3,.3,11)));Fr(t,n,"val",x.x+(j(f)-.5)*1.1,x.z+(j(f+5)-.5)*1.1,2.6+j(f)*1.4,p,5.6,5.8,.62,4.2,f%3?"eau":"noir")});let[c,l]=i(455,270);t.fumee(c,.15,l,1.25,{h:9,n:26,feu:1.2,a:.85}),[0,1,3].forEach(f=>t.fumee(...(p=>[p[0],.25,p[1]])(i(...Us[f].slice(0,2))),.5,{h:9,n:11}));let h=i(505,560);Gp(t,n,h,8,2,.3,3.4,0,e),Ce(5,f=>Fr(t,n,"val",h[0]+(j(f)-.5)*4,h[1]+(j(f+3)-.5)*1.6,3.4,f*2.4,5.6,5.8,.6,4,"noir")),[0,5,11].forEach(f=>t.fumee(h[0]+(j(f)-.5)*4,.05,h[1]+(j(f+1)-.5),.4,{s0:2+f*.4,h:9,n:10}));let[u,d]=i(330,400);t.flak(u,4,d,7,34,.5,14,.4),Nn(t,"zero",[i(700,100),i(480,300),i(300,460),i(60,560)],$e(e,1,9),5.4,no(1.2,1),5.6),t.dit("nv",o.x,o.z,a<.98?"Le Nevada tente de sortir":"Le Nevada \xE9chou\xE9","all",{h:1.1,gros:1}),t.dit("ar",c,l,"Arizona","all",{h:1}),t.dit("hi",...h,"Base d\u2019Hickam","all",{h:.8}),t.dit("so",...i(238,560),"Vers la mer","eau",{h:.3}),s>.1&&t.dit("sv",...i(420,380),"Seconde vague","axe",{y:5.6,h:.6,gros:1})}},{m:"rade",d:13,t:["Le bilan","Un choc, pas une victoire d\xE9cisive","2 403 Am\xE9ricains sont tu\xE9s, 4 cuirass\xE9s coul\xE9s. Le 8 d\xE9cembre, les \xC9tats-Unis entrent en guerre.","Les 8 cuirass\xE9s sont touch\xE9s, mais les porte-avions am\xE9ricains, absents, sont intacts.","Quelles sont les cons\xE9quences de l'attaque ?"],cam:s=>{let[e,t]=Tn(s,440,290),[n,i]=Tn(s,420,320);return[[0,e,t,20,1.1,.4],[.5,n,i,40,.6,.8],[1,n,i,58,.1,1.15]]},n(s,e,t,n){Rt.rade(t,n,5,[[[425,535],[585,535],[585,590],[425,590]]]);let i=(o,c)=>Tn(n,o,c);Al(t,n,e,{arizona:-1,oklahoma:-5,nevada:1}),t.nav("cuirasse",...i(250,474),.25,1.1,186,0);let[r,a]=i(455,270);t.fumee(r,.15,a,1.35,{h:10,n:28,feu:1.1,a:.85}),[0,1,3].forEach(o=>t.fumee(...(c=>[c[0],.25,c[1]])(i(...Us[o].slice(0,2))),.55,{h:9,n:12})),Ce(12,o=>{let c=i(505+(j(o)-.5)*110,560+(j(o+1)-.5)*26);o<5&&t.fumee(c[0],.05,c[1],.38,{h:9,n:8})}),Ce(6,o=>{let c=t.route([i(430+o*8,400),i(450,330),i(462-o*4,285)])((e*.05+o/6)%1);t.nav("lcvpvide",c.x,c.z,c.cap,2.6,11,.8,o)}),t.dit("ar",r,a,"Arizona : coul\xE9","all",{h:1.2,gros:1}),t.dit("ok",...i(429,293),"Oklahoma : chavir\xE9","all",{h:.8}),t.dit("nv",...i(250,474),"Nevada : \xE9chou\xE9","all",{h:.9}),t.dit("hi",...i(505,560),"Avions d\xE9truits au sol","all",{h:.9}),t.dit("fo",...i(345,270),"\xCEle Ford","",{h:.6})}},{m:"monde",lgd:1,d:22,arrive:.42,km:1.1,i0:.5,t:["1941-1942","La port\xE9e strat\xE9gique","La flotte am\xE9ricaine est affaiblie. En six mois, le Japon conquiert l\u2019Asie du Sud-Est.","Mais les \xC9tats-Unis entrent en guerre : elle devient mondiale. En juin 1942, la bataille de Midway arr\xEAte le Japon.","Que permet l\u2019attaque de Pearl Harbor au Japon ?"],ech:[["rade",s=>Tn(s,440,292),"La rade de Pearl Harbor",(s,e,t)=>{let n=(i,r)=>Tn(t,i,r);Al(e,t,s,{arizona:-1,oklahoma:-5,nevada:1}),e.fumee(n(455,270)[0],.15,n(455,270)[1],1.3,{h:10,n:26,a:.85})}],["oahu",s=>s.ll(-157.953,21.363),"L\u2019\xEEle d\u2019Oahu",(s,e,t)=>{Rt.oahu(e,t,[[-157.953,21.355,3.4]]),e.legende=null,e.dit("ph",...t.ll(-157.953,21.363),"Pearl Harbor","all",{h:2,gros:1})}],["monde",s=>s.ll(202.05,21.36),"Asie et Pacifique"]],fin:s=>[...s.ll(163,16.5),90,0,1.18],n(s,e,t,n,i){let r=(...c)=>n.ll(...c),a=Mi((i-.08)/.5,26);t.peindre("g"+a,c=>{Fn(n,c,"z_monde_a"),a>0&&Fn(n,c,"z_monde_b",1,[...r(136,35),a*46])}),t.legende=[["axe","Japon, alli\xE9s et conqu\xEAtes"],["all","Alli\xE9s occidentaux"],["chine","Chine libre"],["vichy","Indochine (Vichy)"],["urss","URSS"]],[[[139,34],[131,27],[124,21],[121.5,16]],[[111,19],[108,12],[104.5,7],[103,3.2]],[[122,11],[119.5,5],[115.5,-1],[110,-6]],[[101,14.5],[98.8,16.5],[96.5,19.5]],[[142,32],[150,26],[165,20.5]],[[151,7],[151.5,0],[152,-4]]].forEach((c,l)=>t.ruban("j"+l,c.map(h=>r(...h)),{c:Pt.axe,l:1.15,p:$e(i,.06+l*.075,.2),arc:1,haut:.4})),t.dit("ph",...r(202.05,21.4),"Pearl Harbor, 7 d\xE9c. 1941","all",{h:.8,gros:i<.35}),t.dit("jp",...r(138.5,37),"Japon","axe",{h:1.4,gros:1}),i>.24&&t.dit("pl",...r(122,13),"Philippines","axe",{h:.8}),i>.3&&t.dit("si",...r(103.8,1.4),"Singapour","axe",{h:.8}),i>.38&&t.dit("in",...r(113,-5),"Indes n\xE9erlandaises : p\xE9trole","axe",{h:.7,gros:1}),i>.44&&t.dit("bi",...r(96,21),"Birmanie","axe",{h:.8}),t.dit("ch",...r(107,30),"Chine","chine",{h:1.2}),t.dit("au",...r(134,-13.5),"Australie","all",{h:.6}),i>.6&&(t.ruban("us",[r(236,36),r(220,33),r(203,25),r(185,27.6)],{c:Pt.all,l:1.8,p:$e(i,.6,.25),arc:1.4}),t.dit("us",...r(236,42),"Les \xC9tats-Unis entrent en guerre","all",{h:1.4,gros:1})),i>.82&&t.dit("mi",...r(182.6,28.2),"Midway, juin 1942 : le Japon est arr\xEAt\xE9","all",{h:1.6,gros:1})}}]},ii=[["Utah",-1.165,49.418,-1.25,"Am\xE9ricains"],["Omaha",-.872,49.375,-.25,"Am\xE9ricains"],["Gold",-.6,49.345,0,"Britanniques"],["Juno",-.435,49.338,0,"Canadiens"],["Sword",-.3,49.305,-.3,"Britanniques"]],wl=[[[-1.27,49.45],[-1.36,49.42],[-1.34,49.36],[-1.24,49.35],[-1.16,49.4],[-1.19,49.44]],[[-.95,49.39],[-.93,49.365],[-.84,49.34],[-.77,49.345],[-.78,49.362]],[[-.68,49.35],[-.71,49.3],[-.62,49.265],[-.5,49.27],[-.45,49.25],[-.38,49.26],[-.385,49.325],[-.5,49.345]],[[-.34,49.315],[-.35,49.255],[-.27,49.21],[-.19,49.215],[-.2,49.285],[-.25,49.295]]];function to(s,e,t,n={}){let i=(...a)=>e.ll(...a),r=n.av??1;ii.forEach(([a,o,c,l],h)=>{let[u,d]=i(o,c),f=Math.sin(l-oe),p=Math.cos(l-oe);Ce(3,x=>{let g=9+x*3.2,m=(x-1)*2.7;s.nav(x===1?"croiseur":"destroyer",u+f*g+p*m,d+p*g-f*m,l-oe/2,x===1?.24:.3,114,.15,h*3+x),n.feu&&Ce(5,b=>{let y=.3+j(h*5+x)*1.6+b*2.4,_=u+f*g+p*m,T=d+p*g-f*m,w=u-f*(1.2+j(b+h)*2)+p*(j(b*3+x)-.5)*6,v=d-p*(1.2+j(b+h)*2)-f*(j(b*3+x)-.5)*6;s.eclair(_-f*.5,.7,T-p*.5,1.3,y),s.tir([_,.8,T],[w,e.alt(w,v)+.2,v],y+.05,.7,.05,.09,"#fff2c0"),s.explosion(w,e.alt(w,v),v,y+.75,.8)})}),n.trans&&Ce(5,x=>s.nav("transport",u+f*(17+x%2*3)+p*(x-2)*2.7,d+p*(17+x%2*3)-f*(x-2)*2.7,l,.26,134,.3,h*5+x))})}var Hp=(s,e,t,n,i,r,a,o)=>Ce(r,c=>{let l=$e(t,o+j(c)*6,5.5),[h,u]=e.ll(n,i),d=h+(j(c+20)-.5)*a*2,f=u+(j(c+60)-.5)*a;l<=0||(l<1?s.pose("para",d+(1-l)*1.5,e.alt(d,f)+(1-l)*6.5,f,c,.95,Math.sin(t*1.6+c)*.12,Math.cos(t*1.3+c)*.12):s.sol("us_genou",d,f,c,3.4))}),j_={id:"normandie",objets:"c47 b17 panzer sherman camionus canon bunker para lcvp lcvpvide lct croiseur destroyer ponton de_genou us_debout us_court1 us_court2 us_genou us_couche",nom:"Le d\xE9barquement de Normandie",alt:"Carte en relief anim\xE9e du d\xE9barquement alli\xE9 du 6 juin 1944 en Normandie : travers\xE9e de la Manche, parachutages, bombardement, plages, Omaha, bilan.",pas:[{m:"manche",d:12,t:["5 juin 1944","La flotte traverse","Pr\xE8s de 7 000 navires quittent l'Angleterre pour la Normandie.","Les Allemands attendent plut\xF4t une attaque dans le Pas-de-Calais.","D'o\xF9 part la flotte ? O\xF9 va-t-elle ?"],cam:s=>{let[e,t]=s.ll(-.75,49.95),[n,i]=s.ll(-.75,49.9);return[[0,e,t,94,0,1.42],[.4,e,t,78,.1,1.05],[1,n,i,50,.4,.6]]},n(s,e,t,n){Rt.n0(t,n,s);let i=(...o)=>n.ll(...o),r=Lt($e(e,.5,10.5));[[-2.45,50.52,-1.12,49.5],[-1.75,50.55,-.92,49.46],[-1.12,50.62,-.66,49.43],[-.6,50.68,-.46,49.42],[.05,50.66,-.32,49.4]].forEach(([o,c,l,h],u)=>{let d=[i(o,c),i(xt(o,-.85,.72),50.25),i(xt(l,-.8,.3),49.9),i(l,h)],f=t.route(d);t.ruban("r"+u,d,{c:Pt.all,l:.95,p:ht(r*1.05),haut:.06,a:.75}),Ce(9,p=>{let x=r*1.02-p*.085;if(x<.01)return;let g=f(ht(x)),m=((p*7+u)%3-1)*1.7;t.nav(p===0?"destroyer":p%4===2?"croiseur":p%3?"transport":"lct",g.x+Math.cos(g.cap)*m,g.z-Math.sin(g.cap)*m,g.cap,p%4===2?.85:p%3||p===0?1.15:2.6,p%3||p===0?125:52,.7,u*9+p),p%3===1&&t.pose("ballon",g.x+.3,2.1,g.z,g.cap,2.4)})}),Nn(t,"c47",[i(-1.6,51.1),i(-1.1,50.3),i(-.75,49.3)],$e(e,4,9),8,Vi(3.4,2.6),9),t.dit("an",...i(-1.3,50.95),"Angleterre","all",{h:2,gros:1}),t.dit("no",...i(-.45,49.12),"Normandie","axe",{h:1.6,gros:1}),t.dit("ma",...i(-2.3,50.05),"Manche","eau",{h:.2}),t.dit("pc",...i(1.72,50.65),"Pas-de-Calais","axe",{h:1.6}),t.dit("po",...i(-1.09,50.8),"Portsmouth","",{h:.8}),r>.25&&t.dit("fl",...i(-.9,50.1),"Flotte alli\xE9e","all",{h:3,gros:1}),Ce(6,o=>t.sol("panzer",i(1.8+o%3*.1,50.72-Math.floor(o/3)*.1)[0],i(0,50.72-Math.floor(o/3)*.1)[1],-.8,14,.05))}},{m:"calvados",d:13,nuit:1,t:["La nuit","Les parachutistes","Ils sautent derri\xE8re les plages, aux deux extr\xE9mit\xE9s.","Environ 24 000 hommes arrivent par les airs. Ils prennent des ponts et des routes.","Pourquoi sauter derri\xE8re les plages ?"],cam:s=>{let[e,t]=s.ll(-.75,49.38),[n,i]=s.ll(-1.24,49.41);return[[0,e,t,74,0,1.4],[.35,e,t,62,.1,1],[1,n,i,26,.5,.48]]},n(s,e,t,n){Rt.n1(t,n);let i=(...r)=>n.ll(...r);Nn(t,"c47",[i(-1.92,49.42),i(-1.5,49.43),i(-1.2,49.41),i(-.8,49.6)],$e(e,0,10),8,Vi(2.6,1.9),1),Nn(t,"c47",[i(-1.95,49.36),i(-1.5,49.38),i(-1.2,49.36),i(-.8,49.55)],$e(e,2.4,10),9,Vi(2.6,1.9),1),Nn(t,"c47",[i(-.35,49.8),i(-.25,49.45),i(-.2,49.2),i(.2,49.1)],$e(e,.4,10),8,Vi(2.6,1.9),1),Hp(t,n,e,-1.29,49.41,26,3.6,2.2),Hp(t,n,e,-.19,49.215,18,2.4,2.6),t.ruban("w",[i(-1.94,49.4),i(-1.6,49.42),i(-1.36,49.41)],{c:Pt.all,l:1.5,p:$e(e,.3,3),arc:1}),t.ruban("e",[i(-.34,49.75),i(-.26,49.45),i(-.2,49.27)],{c:Pt.all,l:1.5,p:$e(e,.3,3),arc:1}),Ce(8,r=>{let[a,o]=i(-1.45+j(r)*.35,49.3+j(r+4)*.2);t.rafales([a,n.alt(a,o)+.2,o],[a+1.5,8,o-1],j(r)*3,12,3,{ecart:4,d:.9,e:.06,f:.5,L:.08})}),t.flak(...(r=>[r[0],8.5,r[1]])(i(-1.35,49.41)),7,22,1,12,.6),ii.forEach(([r,a,o])=>t.dit(r,...i(a,o),r,"",{h:.5})),t.dit("us",...i(-1.33,49.4),"Parachutistes am\xE9ricains","all",{h:4.2,gros:1}),t.dit("gb",...i(-.17,49.2),"Parachutistes britanniques","all",{h:4.2,gros:1}),t.dit("ca",...i(-.37,49.18),"Caen","axe",{h:1})}},{m:"calvados",d:13,aube:1,t:["\xC0 l'aube","Le bombardement","Navires et avions frappent le mur de l'Atlantique.","\xC0 Omaha, les nuages g\xEAnent les avions : les d\xE9fenses restent presque intactes.","Que veulent d\xE9truire les Alli\xE9s ?"],cam:s=>{let[e,t]=s.ll(-.75,49.4),[n,i]=s.ll(-.62,49.4);return[[0,e,t,70,0,1.4],[.35,e,t,54,-.2,.92],[1,n,i,30,-.7,.44]]},n(s,e,t,n){Rt.n2(t,n);let i=(...r)=>n.ll(...r);to(t,n,e,{feu:1,trans:1}),ii.forEach(([r,a,o,c],l)=>{let[h,u]=i(a,o);Ce(3,d=>t.sol("bunker",h+(d-1)*2.4,u+.9,c+oe,.62)),t.fumee(h+1,n.alt(h,u),u+1.2,.75,{s0:2+l*.5,h:8,n:12})}),[[-1.15,0],[-.6,1.5],[-.35,3]].forEach(([r,a],o)=>{let c=[i(r+.1,49.95),i(r+.02,49.5),i(r,49.3),i(r-.1,48.9)];Nn(t,"b17",c,$e(e,a,10.5),11,Vi(3.2,2.6),.78),Ce(14,l=>{let h=i(r+(j(l+o)-.5)*.1,49.335-j(l*3)*.045);t.explosion(h[0],n.alt(...h),h[1],a+5.6+l*.22,1)})}),ii.forEach(([r,a,o])=>t.dit(r,...i(a,o),r,"",{h:1})),t.dit("fl",...i(-.72,49.53),"Flotte alli\xE9e","all",{h:2,gros:1}),t.dit("bo",...i(-.55,49.42),"Bombardiers","all",{y:11,h:1}),t.dit("mu",...i(-.5,49.3),"Mur de l'Atlantique","axe",{h:2.2,gros:1})}},{m:"calvados",d:13,t:["6 h 30","Cinq plages","Les troupes d\xE9barquent \xE0 Utah et Omaha, puis \xE0 Gold, Juno et Sword.","Am\xE9ricains \xE0 l\u2019ouest, Britanniques et Canadiens \xE0 l\u2019est.","Quels pays d\xE9barquent ? Sur quelles plages ?"],cam:s=>{let[e,t]=s.ll(-.72,49.42),[n,i]=s.ll(-.7,49.4);return[[0,e,t,66,0,1.42],[.4,e,t,58,0,1.1],[1,n,i,44,.18,.62]]},n(s,e,t,n){Rt.n3(t,n,e);let i=(...r)=>n.ll(...r);to(t,n,e,{trans:1}),ii.forEach(([r,a,o,c,l],h)=>{let[u,d]=i(a,o),f=Math.sin(c-oe),p=Math.cos(c-oe),x=h<2?0:2.4,g=Lt($e(e,.5+x,5.5));t.ruban("b"+h,[[u+f*13,d+p*13],[u+f*6,d+p*6],[u-f*1.4,d-p*1.4]],{c:Pt.all,l:2,p:g,haut:.15,arc:.5,a:.85}),Ce(9,m=>{let b=$e(e,.3+x+m%3*1.5,6),y=(m%3-1)*1.9+(j(m)-.5),_=xt(8+Math.floor(m/3)*1.8,.5+Math.floor(m/3)*.4,Lt(b));t.nav("lcvp",u+f*_+p*y,d+p*_-f*y,c,.92,11,b<1&&b>0?.9:0,h*9+m)}),Ce(12,m=>{let b=$e(e,5.5+x+j(m)*2,6);if(b<=0)return;let y=(j(m+h)-.5)*6,_=-b*(1.2+j(m*3)*1.6);t.sol(m%5===0?"sherman":"us_"+Wi(e,m),u+f*_+p*y,d+p*_-f*y,c,m%5===0?1.4:3)}),Ce(5,m=>{let b=(j(m*5+h)-.5)*7;t.explosion(u-f*(1+j(m))+p*b,n.alt(u,d),d-p*(1+j(m))-f*b,2+x+m*2,.8)}),t.dit(r,u,d,r+" : "+l,"all",{h:2.2+h%2*1.9,gros:1})}),Nn(t,"b17",[i(-.3,49.9),i(-.6,49.4),i(-1,48.95)],$e(e,5,9),11,Vi(3,2.4),.72),t.dit("no",...i(-.75,49.12),"Normandie","axe",{h:1.4})}},{m:"omaha",d:16,t:["Omaha","Sur la plage","Les soldats avancent \xE0 d\xE9couvert, sous le feu des blockhaus.","C'est la plage o\xF9 les pertes sont les plus lourdes.","Quels obstacles les soldats rencontrent-ils ?"],cam:s=>{let{P:e,cap:t}=Dr(s),n=e(0,130),i=e(0,205),r=e(10,120),a=t;return[[0,n[0],n[1],50,a,1.4],[.22,n[0],n[1],32,a+.15,.85],[.55,i[0],i[1],8.5,a+.42,.38],[1,r[0],r[1],7.6,a+.7,.3]]},n(s,e,t,n){Rt.n4(t,n);let{P:i,cap:r,vers:a}=Dr(n),o=(h,u)=>{let[d,f]=i(h,u);return[d,n.alt(d,f),f]},c=[[-150,-62],[40,-66],[215,-62]];c.forEach(([h,u],d)=>{let[f,p,x]=o(h,u);t.sol("bunker",f,x,r,1.05,.02),t.sol("sacs",...(g=>[g[0],g[1]])(i(h+24,u+6)),r,1.2),Ce(3,g=>t.sol("de_genou",...i(h+21+g*3,u+3),r,1.35)),Ce(3,g=>{let[m,b]=i(h+(g-1)*9,u+9);t.rafales([m,n.alt(m,b)+.22,b],(y=>[y[0],Math.max(n.alt(...y),n.niveau)+.1,y[1]])(i(h*.5+(g-1)*70+Math.sin(e*.6+d+g)*45,95+45*Math.sin(e*.4+g*2))),.2+g*.9,15.5,7,{ecart:1.8,d:.34,e:.022,L:.13,f:.38})})}),Ce(13,h=>{let u=-330+h*55+(j(h)-.5)*22,d=-4.5+j(h+3)*6.5,f=$e(e,d,7),p=xt(470,262+j(h+8)*12,1-(1-f)**1.5),[x,g]=i(u,p),m=Math.max(n.niveau,n.alt(x,g)+.04)+Math.sin(e*1.7+h*2)*.025*(1-f*.6);t.pose(f<1?"lcvp":"lcvpvide",x,m,g,a,1.05,Math.sin(e*1.5+h)*.05*(1-f*.7),Math.sin(e*1.1+h)*.05),f<1&&t.sillage(x,g,a,1,.9),f>=1&&Ce(11,b=>{let y=d+7+b*.32,_=11+j(h*7+b)*7,T=[14,16,105,12,60,15,135,13,90,14,17][b]+j(h+b*3)*8,w=Math.max(T,p-14-Math.max(0,e-y)*_),v=u+(b%3-1)*5+(j(b+h*3)-.5)*26*ht((p-w)/90);if(e<y)return;let[S,C]=i(v,w),R=n.alt(S,C),F=w<=T+.01;R<n.niveau-.02?(t.pose("us_"+Wi(e,b+h),S,R,C,a,1.35),t.bouffee(S,n.niveau+.03,C,.22,[1,1,1],.5,0,e+b,1)):t.sol(F?T>50||b%2?"us_couche":"us_genou":"us_"+Wi(e,b+h),S,C,a+(j(b)-.5)*.3,1.35)})}),Ce(34,h=>{let[u,d]=i(-230+j(h)*500,h%3?11+j(h+9)*6:70+j(h+4)*100);t.sol(h%3?h%2?"us_couche":"us_genou":"us_couche",u,d,a+(j(h)-.5)*.7,1.35)}),Ce(7,h=>{let u=$e(e,6+h*.3,9),[d,f]=i(85+h*5-u*14,8-u*58);t.sol("us_"+Wi(e,h),d,f,a,1.35)}),[[-75,88],[130,74],[-210,60]].forEach(([h,u],d)=>{let[f,p]=i(h,u-(d<2?$e(e,0,16)*22:0));t.sol("sherman",f,p,a+.1,1.1),d===2?t.fumee(f,n.alt(f,p)+.1,p,.5,{h:9,n:16}):Ce(5,x=>{let g=o(c[d][0],c[d][1]+10);t.eclair(f+Math.sin(a)*.42,n.alt(f,p)+.24,p+Math.cos(a)*.42,.55,1+d+x*3),t.explosion(g[0],g[1],g[2],1.35+d+x*3,.5)})}),Ce(17,h=>{let u=-290+j(h*3)*580,d=30+j(h*7)*260,[f,p]=i(u,d),x=n.alt(f,p)>n.niveau;t.explosion(f,Math.max(n.alt(f,p),n.niveau),p,.3+h*.92,x?.62:.75,x?"terre":"eau")}),[[-260,-40],[150,-80]].forEach(([h,u],d)=>t.fumee(...o(h,u),.8,{h:9,n:18,feu:.8,c:[.22,.21,.2],a:.5})),[[-330,560,1.9],[-80,610,1.75],[190,580,1.7],[420,520,1.8]].forEach(([h,u],d)=>{let[f,p]=i(h,u);Math.abs(f)<46&&Math.abs(p)<n.D/2-4&&(t.nav(d%2?"lct":"destroyer",f,p,a+(d%2?0:oe/2),d%2?.75:.55,d%2?52:114,.3,d),d%2||Ce(5,x=>t.eclair(f+Math.sin(a)*.5,.75,p+Math.cos(a)*.5,1,1+d+x*2.9)))});let l=(h,u,d,f,p,x)=>t.dit(h,...i(u,d),f,p,x);l("pe",-30,268,"P\xE9niches de d\xE9barquement","all",{h:.75,gros:1}),l("ob",130,142,"Obstacles et mines","",{h:.7}),s>.2&&l("ga",-120,12,"Galets","",{h:.55}),s>.2&&l("ba",150,-14,"Barbel\xE9s","",{h:.6}),l("bl",40,-66,"Blockhaus allemand","axe",{h:1,gros:1}),s>.3&&l("so",-60,92,"Soldats am\xE9ricains","all",{h:.55})}},{m:"calvados",d:13,t:["Le soir","Un succ\xE8s fragile","Pr\xE8s de 160 000 hommes ont travers\xE9. Plus de 4 400 Alli\xE9s sont morts.","Vers 16 h, des chars allemands contre-attaquent entre Juno et Sword, sans succ\xE8s.","Les plages sont-elles toutes reli\xE9es ?"],cam:s=>{let[e,t]=s.ll(-.72,49.38),[n,i]=s.ll(-.42,49.27);return[[0,e,t,66,0,1.42],[.4,e,t,54,0,1.1],[1,n,i,27,-.35,.6]]},n(s,e,t,n){let i=(...c)=>n.ll(...c);Rt.tetes(t,n,"t",c=>wl.forEach(l=>rs(n,c,l.map(h=>n.ll(...h)),"all",.45))),to(t,n,e,{trans:1});let r=[i(-.33,49.12),i(-.375,49.19),i(-.363,49.25),i(-.355,49.29)],a=Lt($e(e,3,6));t.ruban("cp",r,{c:Pt.axe,l:1.5,p:a,arc:.5});let o=t.route(r);Ce(6,c=>{let l=a*.97-c*.15;if(l>0){let h=o(l);t.sol("panzer",h.x+(c%2?.75:-.75),h.z,h.cap,1.3,.25)}}),Ce(6,c=>{let l=i(-.36+(j(c)-.5)*.06,49.27+(j(c+2)-.5)*.04);t.explosion(l[0],n.alt(...l),l[1],6+c*1.1,.85)}),wl.forEach((c,l)=>Ce(6,h=>{let u=c.reduce((f,p)=>[f[0]+p[0]/c.length,f[1]+p[1]/c.length],[0,0]),d=i(u[0]+(j(h+l*6)-.5)*.09,u[1]+(j(h*3+l)-.5)*.035);t.sol(h%3?"us_debout":"sherman",...d,3+j(h),h%3?3:1.15,.05)})),ii.forEach(([c,l,h],u)=>t.dit(c,...i(l,h),c,"all",{h:1.6,gros:1})),s>.3&&t.dit("cp",...i(-.35,49.17),"Chars allemands","axe",{h:2.2,gros:1}),t.dit("ca",...i(-.37,49.18),"Caen","axe",{h:.9}),t.dit("ba",...i(-.7,49.275),"Bayeux","",{h:.9})}},{m:"calvados",d:13,t:["12 juin","Un second front","Les cinq plages sont reli\xE9es. Hommes et chars arrivent en masse.","Un port artificiel est construit \xE0 Arromanches. L'Allemagne se bat d\xE9sormais \xE0 l'ouest et \xE0 l'est.","Qu'est-ce que cela change pour l'Allemagne ?"],cam:s=>{let[e,t]=s.ll(-.72,49.36),[n,i]=s.ll(-.62,49.33);return[[0,n,i,22,.5,.5],[.45,n,i,34,.2,.8],[1,e,t,60,0,1.12]]},n(s,e,t,n){let i=(...h)=>n.ll(...h),r=Lt($e(e,1,6)),a=Math.round(r*16)/16,o=[[-1.27,49.47],[-1.4,49.43],[-1.42,49.34],[-1.25,49.28],[-1.05,49.24],[-.9,49.14],[-.72,49.16],[-.58,49.2],[-.4,49.215],[-.22,49.18],[-.17,49.27],[-.28,49.31],[-.5,49.352],[-.7,49.362],[-.95,49.402],[-1.1,49.37],[-1.15,49.43]];Rt.tetes(t,n,"u"+a,h=>{if(wl.forEach(u=>rs(n,h,u.map(d=>n.ll(...d)),"all",.45)),a>.05){let u=n.ll(-.75,49.36);rs(n,h,o.map(d=>{let[f,p]=n.ll(...d),x=.55+.45*a;return[u[0]+(f-u[0])*x,u[1]+(p-u[1])*x]}),"all",.42)}});let[c,l]=i(-.62,49.35);Ce(11,h=>{let u=oe*(1+h/10);t.pose("caisson",c+Math.cos(u)*3.6,.02,l-.4+Math.sin(u)*2.5,-u,.125)}),Ce(3,h=>{Ce(9,d=>t.pose("ponton",c+(h-1)*1.3,.1,l-1.9+d*.23,0,.42)),t.nav("transport",c+(h-1)*1.5,l-2.3-h*.1,1.2,.085,134,0,h);let u=(e*.09+h/3)%1;t.pose(h%2?"camionus":"sherman",c+(h-1)*1.3,.17,l-1.7+u*2,0,.75)}),to(t,n,e,{trans:1}),ii.forEach(([h,u,d,f],p)=>{let[x,g]=i(u,d),m=Math.sin(f-oe),b=Math.cos(f-oe);Ce(4,y=>{let _=(e*.06+y/4+p*.1)%1,T=xt(8,.6,_);t.nav("lct",x+m*T+b*(y-1.5)*1.5,g+b*T-m*(y-1.5)*1.5,f,.28,52,.8,p*4+y)})}),[[-1.2,49.36,-1.36,49.3],[-.86,49.33,-.9,49.17],[-.55,49.3,-.6,49.18]].forEach(([h,u,d,f],p)=>{let x=[i(h,u),i((h+d)/2+.02,(u+f)/2),i(d,f)];t.ruban("i"+p,x,{c:Pt.all,l:1.7,p:r,arc:.6}),Ce(4,g=>{let m=r*.9-g*.2;if(m>0){let b=t.route(x)(m);t.sol(g%2?"camionus":"sherman",b.x+1.1,b.z,b.cap,1.25,.1)}})}),Ce(9,h=>{let[u,d]=i(-1.2+h*.12,49.13-h%2*.03);t.sol(h%3?"panzer":"canon",u,d,oe,1.1)}),ii.forEach(([h,u,d],f)=>t.dit(h,...i(u,d),h,"all",{h:1.4})),t.dit("mu",c,l-2,"Port artificiel d'Arromanches","all",{h:1.2,gros:1}),r>.5&&t.dit("te",...i(-.9,49.27),"Zone tenue par les Alli\xE9s","all",{h:2.2,gros:1}),t.dit("al",...i(-.7,49.09),"Forces allemandes","axe",{h:1.6})}},{m:"europe",d:22,arrive:.42,km:.45,i0:.5,t:["1944-1945","La port\xE9e strat\xE9gique","Un front s\u2019ouvre \xE0 l\u2019ouest. L\u2019Allemagne est attaqu\xE9e de trois c\xF4t\xE9s : \xE0 l\u2019ouest, au sud et \xE0 l\u2019est.","Paris est lib\xE9r\xE9e le 25 ao\xFBt 1944. L\u2019Allemagne capitule le 8 mai 1945.","De combien de c\xF4t\xE9s l\u2019Allemagne est-elle attaqu\xE9e ?"],ech:[["omaha",s=>Dr(s).P(10,110),"La plage d\u2019Omaha",(s,e,t)=>{let{P:n,vers:i}=Dr(t);Rt.n4(e,t),e.legende=null,Ce(9,r=>{let[a,o]=n(-260+r*64,235+j(r)*20);e.pose("lcvpvide",a,t.niveau+.02,o,i,1.05)}),Ce(60,r=>{let[a,o]=n(-260+j(r)*540,20+j(r+80)*190);e.sol(r%9?"us_"+Wi(s,r):"sherman",a,o,i,r%9?1.35:1.1)})}],["calvados",s=>s.ll(-.872,49.372),"Les cinq plages",(s,e,t)=>{Rt.tetes(e,t,"t7",n=>wl.forEach(i=>rs(t,n,i.map(r=>t.ll(...r)),"all",.45))),e.legende=null,to(e,t,s,{trans:1}),ii.forEach(([n,i,r])=>e.dit(n,...t.ll(i,r),n,"all",{h:1.4}))}],["manche",s=>s.ll(-.872,49.372),"La Normandie et la Manche",(s,e,t)=>{e.peindre("m7",n=>Fn(t,n,"z_manche")),e.dit("no",...t.ll(-.8,49.3),"Normandie","all",{h:1,gros:1})}],["europe",s=>s.ll(-.872,49.372),"L\u2019Europe"]],fin:s=>[...s.ll(11.2,48.6),88,0,1.12],n(s,e,t,n,i){let r=(...o)=>n.ll(...o),a=Mi((i-.5)/.4,20);t.peindre("h"+a,o=>{Fn(n,o,"z_europe_c",1-a),a>0&&Fn(n,o,"z_europe_d",a)}),t.legende=[["axe","Tenu par l\u2019Axe"],["all","Alli\xE9s, pays lib\xE9r\xE9s"],["urss","URSS"]],t.ruban("o1",[r(-1,50.6),r(-.7,49.3),r(2.3,48.85),r(6.2,50.3),r(10.5,51.6)],{c:Pt.all,l:2,p:$e(i,.04,.5),arc:1.2}),t.ruban("o2",[r(14.5,40.4),r(12.6,42.2),r(11.4,44.2),r(11.2,46.2)],{c:Pt.all,l:1.7,p:$e(i,.16,.4),arc:1}),t.ruban("o4",[r(6.4,42.2),r(5.6,44),r(5,46.4),r(6.9,48.2)],{c:Pt.all,l:1.4,p:$e(i,.3,.3),arc:1}),[[[31,54.6],[26.6,53.6],[21.4,52.4],[14,52.5]],[[29,48],[25,46],[20.5,47.2],[16.8,48.2]]].forEach((o,c)=>t.ruban("o3"+c,o.map(l=>r(...l)),{c:Pt.urss,l:2,p:$e(i,.2+c*.1,.5),arc:1.2})),t.dit("no",...r(-.8,49.3),"6 juin 1944 : front de l\u2019Ouest","all",{h:1.4,gros:1}),i>.16&&t.dit("ro",...r(12.5,41.9),"Rome, 4 juin 1944","all",{h:.8}),i>.22&&t.dit("es",...r(29,54.2),"Front de l\u2019Est, 22 juin 1944","urss",{h:1.6,gros:1}),i>.3&&t.dit("pa",...r(2.35,48.85),"Paris, 25 ao\xFBt 1944","all",{h:.8}),t.dit("de",...r(10.5,50.6),"Allemagne","axe",{h:1.1}),i>.82&&t.dit("be",...r(13.4,52.5),"Capitulation, 8 mai 1945","",{h:2.6,gros:1})}}]},Wp={blitz:W_,pearl:X_,normandie:j_};var qp=matchMedia("(prefers-reduced-motion:reduce)").matches,wn=null,jt,An,Un,so,Os=null,El=null,io={},cS=34*oe/180;function K_(){if(wn)return!0;try{let s=document.createElement("canvas"),e=s.getContext("webgl2",{antialias:!0,powerPreference:"high-performance",alpha:!1,failIfMajorPerformanceCaveat:!1});if(!e)return!1;let t=e.getExtension("WEBGL_debug_renderer_info");if(!/[?&]3d/.test(location.search)&&!window.T3D_FICHIERS&&t&&/swiftshader|llvmpipe|basic render|softpipe/i.test(e.getParameter(t.UNMASKED_RENDERER_WEBGL)))return!1;wn=new sl({canvas:s,context:e,antialias:!0})}catch{return!1}return wn.shadowMap.enabled=!0,wn.shadowMap.type=Ts,wn.toneMapping=Ua,jt=new Ml,An=new Jt(34,1,.1,900),Un=new Ss("#fff2dc",3.1),Un.castShadow=!0,Un.shadow.radius=3,Un.shadow.mapSize.set(2048,2048),so=new Ca("#dcebff","#97886a",1.75),jt.g.add(Un,Un.target,so),!0}var Rl=s=>io[s]||=Vp[s](),J_={jour:["#fff2dc",3.1,"#dcebff","#97886a",1.75,1],aube:["#ffd2a0",2.7,"#cfdcf5","#8d8272",1.55,1],nuit:["#b4ccff",1.6,"#8ea6de","#525c7c",1.35,.5]},Y_=s=>{let e=new Set(s.pas.flatMap(t=>[t.m,...(t.ech||[]).map(n=>n[0])]));for(let t in io)!e.has(t)&&io[t].H&&(io[t].scene.remove(jt.g),io[t].jette())};function Z_(){return location.protocol==="file:"&&!window.T3D_FICHIERS||!K_()?!1:(document.querySelectorAll("[data-tac]").forEach(s=>{let e=Wp[s.dataset.tac],t=e.pas.length,n=0,i=0,r=!1,a=!1,o=!1,c=0,l=0,h=null,u=null,d=!1,f=1,p=[],x=0,g=!1,m=new Map,b={x:0,z:0,d:60,a:0,i:1};s.className="film tac tac3",s.setAttribute("role","group"),s.setAttribute("aria-label",e.nom),s.innerHTML=`<div class="scene"><div class="ecran" tabindex="0" role="application" aria-label="${e.alt} Fl\xE8ches du clavier pour tourner, plus et moins pour approcher."><canvas></canvas><div class="etqs"></div><div class="leg3" hidden></div><div class="ech3" hidden><b></b><i></i><span></span></div><p class="charge" role="status">Chargement de la carte en relief\u2026</p><div class="vues" role="group" aria-label="Point de vue"><button data-v="ciel">Vue du ciel</button><button data-v="oblique">Vue oblique</button><button data-v="sol">Au ras du sol</button></div><div class="zooms"><button data-z="+" aria-label="Approcher">+</button><button data-z="-" aria-label="\xC9loigner">\u2212</button></div><button class="recentre" hidden>Recentrer</button><span class="aide">Glisser pour tourner la carte</span></div><div class="cote"><span class="film-t">${e.nom}</span><div class="texte" aria-live="polite"></div></div></div><div class="regie"><button class="lire" aria-label="Lire l'animation"><i></i></button><div class="etapes">${e.pas.map(O=>`<button><i></i><span>${O.t[0]}</span></button>`).join("")}</div><button class="outil revoir">Revoir l'\xE9tape</button></div>`;let y=O=>s.querySelector(O),_=y(".ecran"),T=y("canvas"),w=T.getContext("2d"),v=y(".etqs"),S=[...s.querySelectorAll(".etapes button")],C=new Map,R=()=>{if(e.pas[n].ech){let[xe,Me,$,qe,Te]=e.pas[n].fin(h);return{x:xe,z:Me,d:$,a:qe,i:Te}}let O=e.pas[n].cam(h),ie=0;for(;ie<O.length-2&&i>O[ie+1][0];)ie++;let ce=O[ie],I=O[ie+1],Ze=Lt((i-ce[0])/(I[0]-ce[0]));return{x:xt(ce[1],I[1],Ze),z:xt(ce[2],I[2],Ze),d:xt(ce[3],I[3],Ze),a:xt(ce[4],I[4],Ze),i:xt(ce[5],I[5],Ze)}},F=()=>{let O=h.D/2-2;b.x=ht(b.x,-48,48),b.z=ht(b.z,-O,O),b.d=ht(b.d,h.o.fondu?5:12,h.o.b&&h.D>80?190:120),b.i=ht(b.i,.1,1.5)},B=()=>{u=null;let O=e.pas[n];O.ech&&!d&&(i=Math.max(i,O.arrive+.3),Object.assign(b,R())),d||(d=!0,y(".recentre").hidden=!1),y(".aide").hidden=!0},W=(O,ie=900)=>{if(qp)return Object.assign(b,O),U();u={o:{...b},b:O,t:performance.now(),dur:ie},vt()},D=(O,ie)=>{let ce=jt.etq,I=[],Ze=new L,xe=new Set;ce.sort((Me,$)=>$.gros-Me.gros);for(let Me of[y(".vues"),y(".zooms"),y(".recentre"),y(".aide"),y(".leg3"),y(".ech3")])if(Me&&Me.offsetWidth){let $=Me.classList.contains("zooms")?O-14-Me.offsetWidth/2:Me.offsetLeft+Me.offsetWidth/2,qe=Me.classList.contains("zooms")?ie/2+Me.offsetHeight/2:Me.offsetTop+Me.offsetHeight;I.push([$,qe+10,Me.offsetWidth/2,Me.offsetHeight+12])}for(let Me of ce){let $=C.get(Me.id);$||($=document.createElement("span"),v.append($),C.set(Me.id,$),$.tx=""),$.tx!==Me.txt+Me.camp+Me.gros&&($.textContent=Me.txt,$.className="etq "+Me.camp+(Me.gros?" gd":""),$.tx=Me.txt+Me.camp+Me.gros,$.l=$.offsetWidth,$.h=$.offsetHeight),xe.add(Me.id),Ze.set(Me.x,Me.y,Me.z).project(An);let qe=(Ze.x+1)*O/2,Te=(1-Ze.y)*ie/2,Ie=($.l||($.l=$.offsetWidth))/2+5,E=($.h||($.h=$.offsetHeight))+14,M=Ze.z<1&&Ze.z>-1&&qe>-Ie*.5&&qe<O+Ie*.5&&Te>0&&Te<ie+10;qe=ht(qe,Ie,O-Ie),Te-E<4&&(Te=E+4);let k=(re,Q)=>I.some(ue=>Math.abs(ue[0]-re)<ue[2]+Ie&&Q-E<ue[1]&&Q>ue[1]-ue[3]);if(M&&k(qe,Te)){M=!1;for(let[re,Q]of[[0,-E],[0,E],[-Ie,0],[Ie,0],[0,-2*E],[0,2*E],[-Ie,-E],[-1.6*Ie,0]])if(Te+Q-E>4&&Te+Q<ie-8&&qe+re-Ie>=0&&qe+re+Ie<=O&&!k(qe+re,Te+Q)){qe+=re,Te+=Q,M=!0;break}}$.style.visibility=M?"visible":"hidden",M&&(I.push([qe,Te,Ie,E]),$.style.transform=`translate(-50%,-100%) translate(${qe.toFixed(1)}px,${(Te-9).toFixed(1)}px)`)}C.forEach((Me,$)=>{xe.has($)||(Me.style.visibility="hidden")})};function U(){let O=_.clientWidth,ie=_.clientHeight,ce=e.pas[n];if(!O||!ie||!h?.H)return;let I=Math.min(devicePixelRatio||1,2)*(r||u||m.size?f:1),Ze=Math.round(O*I),xe=Math.round(ie*I);(T.width!==Ze||T.height!==xe)&&(T.width=Ze,T.height=xe);let Me=wn.getSize(new le);(Me.x!==Ze||Me.y!==xe)&&wn.setSize(Ze,xe,!1);let $=i*ce.d,qe=O/ie,Te=qe<1.35?1.35/qe:1;if(y(".ech3").hidden=!ce.ech||d,s.classList.toggle("monte",!!ce.ech&&!d),s.classList.toggle("lgd",!!ce.lgd),ce.ech&&!d)z(ce,$,qe,Te);else{if(!d&&!u&&Object.assign(b,R()),u){let k=Lt((performance.now()-u.t)/u.dur);for(let re in u.b)b[re]=xt(u.o[re],u.b[re],k);k>=1&&(u=null)}F(),q(h,b,b.d*Te,qe,$,ce,()=>ce.n(i,$,jt,h,ht((i-(ce.arrive||0))/(1-(ce.arrive||0))))),w.globalAlpha=1,w.drawImage(wn.domElement,0,0)}let Ie=jt.legende,E=y(".leg3"),M=Ie?Ie.map(k=>k[0]+k[1]).join():"";E.cl!==M&&(E.cl=M,E.hidden=!Ie,E.innerHTML=Ie?Ie.map(([k,re])=>`<span><i class="${k}"></i>${re}</span>`).join(""):""),D(O,ie),S[n].firstChild.style.setProperty("--p",i),s.dataset.t=(n+i).toFixed(2)}function q(O,ie,ce,I,Ze,xe,Me){let $=J_[xe.nuit?"nuit":xe.aube?"aube":"jour"];Un.color.set($[0]),Un.intensity=$[1],so.color.set($[2]),so.groundColor.set($[3]),so.intensity=$[4],jt.bouf.material.uniforms.uJ.value=$[5];let qe=Math.max(O.alt(ie.x,ie.z),O.niveau||0),Te=ie.x+Math.sin(ie.a)*Math.cos(ie.i)*ce,Ie=ie.z+Math.cos(ie.a)*Math.cos(ie.i)*ce;An.aspect=I,An.near=ce*.03,An.far=ce*5+160,An.position.set(Te,Math.max(qe+Math.sin(ie.i)*ce,Math.max(O.alt(Te,Ie),O.niveau||0)+.35),Ie),An.lookAt(ie.x,qe+ce*.012,ie.z),An.updateProjectionMatrix(),An.updateMatrixWorld(),O.dome.position.copy(An.position),jt.g.parent!==O.scene&&O.scene.add(jt.g),jt.debut(O,Ze,An),Me(),O.unif.uT.value=Ze+n*20;let E=jt.peint?.[0]||"";if(O.unif.uE.value=jt.peint?.[2]||0,O.cle!==E){O.cle=E;let ee=O.pinceau;ee.clearRect(0,0,O.calque.width,O.calque.height),E&&jt.peint[1](ee),O.ct.needsUpdate=!0}let M=Math.min(62,ce*(.62+.5*(1-Math.sin(ie.i)))),k=Un.shadow,re=M*2/2048*8,Q=Math.round(ie.x/re)*re,ue=Math.round(ie.z/re)*re;Un.target.position.set(Q,qe,ue),Un.position.set(Q-M*1.1,qe+M*(xe.aube?.75:1.5),ue+M*.75);let pe=k.camera;pe.left=pe.bottom=-M,pe.right=pe.top=M,pe.near=.1,pe.far=M*5,pe.updateProjectionMatrix(),k.normalBias=M/2048*2.2,k.bias=-4e-4,jt.fin(An),wn.render(O.scene,An)}function z(O,ie,ce,I){let xe=O.ech.map(([et,Kt,si,un])=>({M:Rl(et),c:Kt,nom:si,n:un})),Me=xe.length-1,$=xe[Me],[qe,Te,Ie,E,M]=O.fin($.M),k=.6115*Ie*$.M.o.l/100,re=ht((i-O.arrive)/(1-O.arrive)),Q=ht(i/O.arrive),ue=et=>.6115*et.M.o.l/100/I,pe=et=>Math.min(100/(.6115*ce),et.M.D/.6115)*(et.M.o.fondu?.72:.92),ee=et=>{for(let Kt=1;Kt<=Me;Kt++)if(xe[Kt].M.o.l/xe[Kt-1].M.o.l>8&&et>Math.log(pe(xe[Kt-1])*.8*ue(xe[Kt-1]))&&et<Math.log(5*ue(xe[Kt])))return .28;return 1},ne=Math.log(O.km),_e=Math.log(k),P=200,se=0;for(let et=0;et<P;et++)se+=ee(xt(ne,_e,(et+.5)/P));let Y=(Q*Q*(3-2*Q)*.5+Q*.5)*se,me=0;for(;me<P;){let et=ee(xt(ne,_e,(me+.5)/P));if(Y<et){me+=Y/et;break}Y-=et,me++}let fe=Math.exp(xt(ne,_e,ht(me/P))),he=0,Ue=0,st=et=>fe/.6115*100/et.M.o.l*I,de=et=>{let Kt=st(et),[si,un]=et.c(et.M),Si={x:si,z:un,a:0,i:xt(O.i0,1.52,Lt(Q/.22))};if(et===$){let Ur=ht(Kt/(Ie*I));Si.x=xt(si,qe,Ur),Si.z=xt(un,Te,Ur),Si.i=xt(1.52,M,Lt(re/.6)),Si.a=E*Lt(re/.6)}return[Si,Kt]};for(;he<Me;he++){let et=xe[he],Kt=Math.min(100/(.6115*ce),et.M.D/.6115)*(et.M.o.fondu?.72:.92);if(Ue=Lt((st(et)/Kt-.6)/.4),Ue<1)break;Ue=0}let je=(et,Kt)=>{let[si,un]=de(et);q(et.M,si,un,ce,ie,O,()=>et===$?O.n(i,ie,jt,et.M,re):et.n?.(ie,jt,et.M)),w.globalAlpha=Kt,w.drawImage(wn.domElement,0,0),w.globalAlpha=1,et===$&&Object.assign(b,si,{d:un/I})};if(je(xe[he],1),Ue>0){let et=[jt.etq,jt.legende,An.position.clone()];je(xe[he+1],Ue),Ue<.5&&te(xe[he],et)}let rt=Ue>.5?he+1:he,Re=et=>et>0&&xe[et].M.o.l/xe[et-1].M.o.l>8,yt=et=>Re(et)?ht(1.2-st(xe[et])/(5*I)):0,Gt=Math.max(Ue*(1-Ue)*4*(he<Me&&Re(he+1)?1:.3),yt(rt));Gt>.02&&Z(Math.min(.92,Gt*1.1),ht((Math.log(st(xe[rt]))+1)/3.2));let En=H(fe),Bs=y(".ech3"),Nr=_.clientHeight/(fe*I)*En;Bs.children[0].textContent=xe[Ue>.5?he+1:he].nom,Bs.children[1].style.width=Nr.toFixed(0)+"px",Bs.children[2].textContent=En<1?En*1e3+" m":En.toLocaleString("fr-FR")+" km"}let te=(O,[ie,ce])=>{jt.etq=ie,jt.legende=ce},H=O=>{let ie=O*.24,ce=10**Math.floor(Math.log10(ie));return(ie/ce>=5?5:ie/ce>=2?2:1)*ce},Z=(O,ie)=>{let ce=T.width,I=T.height;if(!El){let xe=vl().image,Me=document.createElement("canvas");Me.width=Me.height=xe.width;let $=Me.getContext("2d"),qe=$.createImageData(xe.width,xe.width);for(let Te=0;Te<xe.data.length;Te+=4){let Ie=150+xe.data[Te+1]/255*105;qe.data.set([Ie,Ie,Math.min(255,Ie+6),Math.min(255,xe.data[Te]*1.25)],Te)}$.putImageData(qe,0,0),El=Me}let Ze=El.width/2;for(let xe=0;xe<26;xe++){let Me=xe*2.399,$=Math.sqrt(xe/26)*.72*(1.25-ie*.3),qe=ce*(.8-ie*.3)*(.8+xe%4*.15);w.globalAlpha=Math.min(1,O*1.1),w.drawImage(El,xe%2*Ze,(xe>>1)%2*Ze,Ze,Ze,ce/2+Math.cos(Me)*$*ce*.75-qe/2,I/2+Math.sin(Me)*$*I-qe/2,qe,qe)}w.globalAlpha=1},J=O=>we&&[e.pas[O].m,...(e.pas[O].ech||[]).map(ie=>ie[0])].every(ie=>Rl(ie).H),we=!1,Ne=async O=>{let ie=[...new Set([e.pas[O].m,...(e.pas[O].ech||[]).map(ce=>ce[0])])].map(Rl);await Promise.all([Np(wn,e.objets.split(" ")).then(()=>{we=!0}),...ie.map(ce=>ce.H?0:ce.charge(wn))])},X=async()=>{let O=++x,ie=Rl(e.pas[n].m);if(!J(n)){s.classList.add("attend");try{await Ne(n)}catch{return y(".charge").textContent="La carte n'a pas pu \xEAtre charg\xE9e. V\xE9rifier la connexion, puis recliquer sur l'\xE9tape.",!1}if(O!==x)return!1}return s.classList.remove("attend"),h=ie,U(),!0},ge=()=>{let O=e.pas[n].t;y(".texte").innerHTML=`<p class="date">${O[0]}</p>`+(o?`<p class="gros">${O[1]}</p><p>${O[2]} <span class="plus">${O[3]}</span></p>`:`<p class="demande">${O[4]}</p><button class="rvoir">Voir la r\xE9ponse</button>`);let ie=y(".rvoir");ie&&(ie.onclick=()=>{o=!0,ge();let ce=y(".texte");ce.tabIndex=-1,ce.focus({preventScroll:!0})}),S.forEach((ce,I)=>{ce.className=I<n?"vu":I===n?"ici":"",ce.setAttribute("aria-current",I===n?"step":"false"),ce.setAttribute("aria-label",e.pas[I].t[0])})},Fe=()=>{s.classList.toggle("joue",r),y(".lire").setAttribute("aria-label",r?"Mettre en pause l'animation":"Lire l'animation")},ke=()=>{let O=r;r=!1,Fe(),O&&f<1&&!l&&vt()},Ee=O=>{l=0;let ie=Math.max(0,O-c);if(c=O,r){if(i+=Math.min(250,ie)/(e.pas[n].d*1e3),i>=1)if(i=1,!a||n===t-1)ke();else return U(),ae();ie<2e3&&p.push(ie),p.length>14&&([...p].sort((I,Ze)=>I-Ze)[7]>42&&(f>.75?f-=.2:Un.castShadow?Un.castShadow=!1:f>.5&&(f-=.1)),p=[])}U(),(r||u)&&(Xe=1,vt(),Xe=0)},Xe=0,vt=()=>{l||(Xe||(c=performance.now()),l=requestAnimationFrame(Ee))},Je=()=>{Os&&Os!==ke&&Os(),Os=ke,Y_(e)},ot=async()=>{if(Je(),r=!0,Fe(),!await X()){s.classList.contains("attend")&&ke();return}r&&vt(),n+1<t&&Ne(n+1).catch(()=>{})},lt=O=>{let ie=e.pas[n].m;n=O,i=0,(e.pas[O].m!==ie||!d)&&ve(!1),ge()},ae=()=>{lt(n+1),ot()};function ve(O=!0){if(d=!1,y(".recentre").hidden=!0,O&&h?.H){let ie=R();ie.a=b.a+Math.atan2(Math.sin(ie.a-b.a),Math.cos(ie.a-b.a)),W(ie)}else u=null}let be=O=>{ke(),o=!1,a=!1,d=!1,lt(O),qp?(i=.8,Je(),X()):ot()};S.forEach((O,ie)=>O.onclick=()=>be(ie)),y(".revoir").onclick=()=>{let O=o;be(n),o=O,ge()},y(".lire").onclick=()=>{if(r)return ke();a=!0,o=!0,i>=1?lt(n===t-1?0:n+1):ge(),ot()};let Pe=null,ye=O=>{h?.H&&(B(),O(),F(),r||vt())},nt=(O,ie)=>{let ce=b.d*.61/_.clientHeight;b.x-=(Math.cos(b.a)*O+Math.sin(b.a)*ie)*ce,b.z-=(-Math.sin(b.a)*O+Math.cos(b.a)*ie)*ce};_.addEventListener("pointerdown",O=>{if(!O.target.closest("button")){if(!h?.H)return X();m.set(O.pointerId,[O.clientX,O.clientY]),O.pointerType!=="touch"&&_.setPointerCapture(O.pointerId),Pe=null}}),_.addEventListener("contextmenu",O=>O.preventDefault()),_.addEventListener("pointermove",O=>{let ie=m.get(O.pointerId);if(!ie)return;let ce=O.clientX-ie[0],I=O.clientY-ie[1];!ce&&!I||(m.set(O.pointerId,[O.clientX,O.clientY]),ye(()=>{if(m.size===2){let[Ze,xe]=[...m.values()],Me=Math.hypot(Ze[0]-xe[0],Ze[1]-xe[1]);Pe&&(b.d*=Pe/Me),Pe=Me,nt(ce/2,I/2)}else O.buttons===2||O.shiftKey?nt(ce,I):(b.a-=ce*.005,b.i+=I*.004)}))});for(let O of["pointerup","pointercancel"])_.addEventListener(O,ie=>{m.delete(ie.pointerId),Pe=null,f<1&&vt()});_.addEventListener("wheel",O=>{(document.fullscreenElement===s||_.contains(document.activeElement)||document.activeElement===_)&&(O.preventDefault(),ye(()=>b.d*=Math.exp(Math.sign(O.deltaY)*Math.min(120,Math.abs(O.deltaY))*.0013)))},{passive:!1}),_.addEventListener("keydown",O=>{if(O.target!==_)return;let ie={ArrowLeft:()=>b.a-=.15,ArrowRight:()=>b.a+=.15,ArrowUp:()=>b.i+=.1,ArrowDown:()=>b.i-=.1,"+":()=>b.d*=.82,"=":()=>b.d*=.82,"-":()=>b.d*=1.22}[O.key];ie&&(O.preventDefault(),O.stopPropagation(),ye(ie))}),s.querySelectorAll("[data-z]").forEach(O=>O.onclick=()=>{if(!h?.H)return;B();let ie=b.d*(O.dataset.z==="+"?.72:1.38);W({d:ht(ie,h.o.fondu?5:12,190)},350)}),s.querySelectorAll("[data-v]").forEach(O=>O.onclick=()=>{if(!h?.H)return;B();let ie=O.dataset.v,ce=h.o.fondu?[46,26,12]:[h.D>80?150:84,56,24];W(ie==="ciel"?{a:Math.round(b.a/(2*oe))*2*oe,i:1.5,d:ce[0]}:ie==="oblique"?{i:.72,d:ce[1]}:e.pas[n].ech?{i:.5,d:48}:{i:.2,d:ce[2]})}),y(".recentre").onclick=()=>{ve(),y(".vues button").focus({preventScroll:!0})},new IntersectionObserver(O=>{g=O[0].isIntersecting,g||ke()}).observe(s);let He=new IntersectionObserver(O=>{O[0].isIntersecting&&(He.disconnect(),!(x||r)&&(i=.62,X()))},{rootMargin:"500px"});He.observe(s),new ResizeObserver(()=>{if(C.forEach(O=>O.l=O.h=0),h?.H&&!l){if(Os&&Os!==ke&&!g)return;U()}}).observe(_),document.fonts?.ready.then(()=>{C.forEach(O=>O.l=O.h=0),h?.H&&!l&&U()}),s.film3={va:(O,ie,ce)=>(ke(),d=!1,n=O,i=ie,o=!!ce,ge(),X()),vue:O=>{d=!0,Object.assign(b,O),U()},E:b,info:()=>({...wn.info.render,qual:f})},ge(),Fe()}),wn.domElement.addEventListener("webglcontextlost",s=>{s.preventDefault(),Os?.(),document.querySelectorAll(".tac3").forEach(e=>{e.classList.add("attend"),e.querySelector(".charge").textContent="La carte 3D s\u2019est arr\xEAt\xE9e. Recharger la page."})}),!0)}window.TAC3D=Z_();})();
