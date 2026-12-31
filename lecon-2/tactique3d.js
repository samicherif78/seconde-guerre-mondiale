(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var tf=0,wu=1,nf=2;var Ts=1,sf=2,Sr=3,gi=0,Kt=1,At=2,As=0,Mr=1,Eu=2,Ru=3,Cu=4,gc=5;var ws=100,rf=101,af=102,of=103,cf=104,lf=200,bc=201,uf=202,hf=203,Iu=204,Fa=205,df=206,ff=207,pf=208,mf=209,gf=210,bf=211,xf=212,_f=213,vf=214,Ho=0,Vo=1,Wo=2,tr=3,qo=4,Xo=5,jo=6,Ko=7,xc=0,yf=1,Sf=2,bi=0,Pu=1,Lu=2,Du=3,Fu=4,Nu=5,Uu=6,Na=7,hu="attached",Mf="detached",Ou=300,Es=301,Tr=302,_c=303,vc=304,ci=1e3,Nn=1001,nr=1002,Nt=1003,yc=1004;var Rs=1005;var kt=1006,Ar=1007;var zn=1008;var Tn=1009,Bu=1010,ku=1011,wr=1012,Sc=1013,Qn=1014,xn=1015,ei=1016,Mc=1017,Tc=1018,Cs=1020,zu=35902,Gu=35899,Hu=1021,Vu=1022,Gn=1023,Li=1026,ki=1027,Er=1028,Ac=1029,ns=1030,wc=1031;var Ec=1033,Ua=33776,Oa=33777,Ba=33778,ka=33779,Rc=35840,Cc=35841,Ic=35842,Pc=35843,Lc=36196,Dc=37492,Fc=37496,Nc=37488,Uc=37489,za=37490,Oc=37491,Bc=37808,kc=37809,zc=37810,Gc=37811,Hc=37812,Vc=37813,Wc=37814,qc=37815,Xc=37816,jc=37817,Kc=37818,Jc=37819,Yc=37820,Zc=37821,$c=36492,Qc=36494,el=36495,tl=36283,nl=36284,Ga=36285,il=36286;var ds=2300,fs=2301,zo=2302,du=2303,fu=2400,pu=2401,mu=2402,Tf=2500;var Wu=0,Ha=1,Rr=2,Af=3200;var Va=0,wf=1,zi="",Pt="srgb",mn="srgb-linear",Qr="linear",Mt="srgb";var Go=7680;var Ef=519,Rf=512,Cf=513,If=514,qu=515,Pf=516,Lf=517,Xu=518,ju=519,Ku=35044,Cr=35048;var Ju="300 es",Un=2e3,ir=2001;function _m(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function vm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Df(){let i=sr("canvas");return i.style.display="block",i}var ld={},rr=null;function ea(...i){let e="THREE."+i.shift();rr?rr("log",e,...i):console.log(e,...i)}function Ff(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function We(...i){i=Ff(i);let e="THREE."+i.shift();if(rr)rr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Je(...i){i=Ff(i);let e="THREE."+i.shift();if(rr)rr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function hs(...i){let e=i.join(" ");e in ld||(ld[e]=!0,We(...i))}function Nf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Uf={[Ho]:Ho,[Wo]:jo,[qo]:qo,[tr]:Xo,[Vo]:Vo,[jo]:Wo,[Ko]:Ko,[Xo]:tr},li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ud=1234567,Jr=Math.PI/180,ps=180/Math.PI;function ti(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function Yu(i,e){return(i%e+e)%e}function ym(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Sm(i,e,t){return i!==e?(t-i)/(e-i):0}function Yr(i,e,t){return(1-t)*i+t*e}function Mm(i,e,t,n){return Yr(i,e,1-Math.exp(-t*n))}function Tm(i,e=1){return e-Math.abs(Yu(i,e*2)-e)}function Am(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function wm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Em(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Rm(i,e){return i+Math.random()*(e-i)}function Cm(i){return i*(.5-Math.random())}function Im(i){i!==void 0&&(ud=i);let e=ud+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Pm(i){return i*Jr}function Lm(i){return i*ps}function Dm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Fm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Zu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Nm(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*u,c*h,c*d,o*l);break;case"YZY":i.set(c*d,o*u,c*h,o*l);break;case"ZXZ":i.set(c*h,c*d,o*u,o*l);break;case"XZX":i.set(o*u,c*m,c*f,o*l);break;case"YXY":i.set(c*f,o*u,c*m,o*l);break;case"ZYZ":i.set(c*m,c*f,o*u,o*l);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function sl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $u(i,e){if(e.constructor===Float32Array)return i;let t=sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Qu(i,e){if(e.constructor===Float32Array)return i;let t=sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var rl={DEG2RAD:Jr,RAD2DEG:ps,generateUUID:ti,clamp:ut,euclideanModulo:Yu,mapLinear:ym,inverseLerp:Sm,lerp:Yr,damp:Mm,pingpong:Tm,smoothstep:Am,smootherstep:wm,randInt:Em,randFloat:Rm,randFloatSpread:Cm,seededRandom:Im,degToRad:Pm,radToDeg:Lm,isPowerOfTwo:Dm,ceilPowerOfTwo:Fm,floorPowerOfTwo:Zu,setQuaternionFromProperEuler:Nm,normalize:Qu,denormalize:$u},ce=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],b=r[a+3];if(h!==b||c!==d||l!==f||u!==m){let g=c*d+l*f+u*m+h*b;g<0&&(d=-d,f=-f,m=-m,b=-b,g=-g);let p=1-o;if(g<.9995){let _=Math.acos(g),y=Math.sin(_);p=Math.sin(p*_)/y,o=Math.sin(o*_)/y,c=c*p+d*o,l=l*p+f*o,u=u*p+m*o,h=h*p+b*o}else{c=c*p+d*o,l=l*p+f*o,u=u*p+m*o,h=h*p+b*o;let _=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=_,l*=_,u*=_,h*=_}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+u*h+c*f-l*d,e[t+1]=c*m+u*d+l*h-o*f,e[t+2]=l*m+u*f+o*d-c*h,e[t+3]=u*m-o*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),h=o(r/2),d=c(n/2),f=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=d*u*h+l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h+d*f*m;break;case"YZX":this._x=d*u*h+l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h-d*f*m;break;case"XZY":this._x=d*u*h-l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h+d*f*m;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Bl.copy(this).projectOnVector(e),this.sub(Bl)}reflect(e){return this.sub(Bl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bl=new L,hd=new Xt,tt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],m=n[8],b=s[0],g=s[3],p=s[6],_=s[1],y=s[4],v=s[7],T=s[2],A=s[5],x=s[8];return r[0]=a*b+o*_+c*T,r[3]=a*g+o*y+c*A,r[6]=a*p+o*v+c*x,r[1]=l*b+u*_+h*T,r[4]=l*g+u*y+h*A,r[7]=l*p+u*v+h*x,r[2]=d*b+f*_+m*T,r[5]=d*g+f*y+m*A,r[8]=d*p+f*v+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,d=o*c-u*r,f=l*r-a*c,m=t*h+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/m;return e[0]=h*b,e[1]=(s*l-u*n)*b,e[2]=(o*n-s*a)*b,e[3]=d*b,e[4]=(u*t-s*c)*b,e[5]=(s*r-o*t)*b,e[6]=f*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return hs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kl.makeScale(e,t)),this}rotate(e){return hs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kl.makeRotation(-e)),this}translate(e,t){return hs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},kl=new tt,dd=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fd=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Um(){let i={enabled:!0,workingColorSpace:mn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Mt&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Mt&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?Qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[mn]:{primaries:e,whitePoint:n,transfer:Qr,toXYZ:dd,fromXYZ:fd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:dd,fromXYZ:fd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}}),i}var lt=Um();function Pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zs,Jo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{zs===void 0&&(zs=sr("canvas")),zs.width=e.width,zs.height=e.height;let s=zs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=zs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Pi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Pi(t[n]/255)*255):t[n]=Pi(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Om=0,ar=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=ti(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(zl(s[a].image)):r.push(zl(s[a]))}else r=zl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function zl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}var Bm=0,Gl=new L,zt=class i extends li{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Nn,s=Nn,r=kt,a=zn,o=Gn,c=Tn,l=i.DEFAULT_ANISOTROPY,u=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=ti(),this.name="",this.source=new ar(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gl).x}get height(){return this.source.getSize(Gl).y}get depth(){return this.source.getSize(Gl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ou)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ci:e.x=e.x-Math.floor(e.x);break;case Nn:e.x=e.x<0?0:1;break;case nr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ci:e.y=e.y-Math.floor(e.y);break;case Nn:e.y=e.y<0?0:1;break;case nr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=Ou;zt.DEFAULT_ANISOTROPY=1;var St=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],m=c[9],b=c[2],g=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-b)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+b)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,v=(f+1)/2,T=(p+1)/2,A=(u+d)/4,x=(h+b)/4,M=(m+g)/4;return y>v&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=A/n,r=x/n):v>T?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=A/s,r=M/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=M/r),this.set(n,s,r,t),this}let _=Math.sqrt((g-m)*(g-m)+(h-b)*(h-b)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(h-b)/_,this.z=(d-u)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yo=class extends li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new zt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ar(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends Yo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ta=class extends zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zo=class extends zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Xe=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,u,h,d,f,m,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,h,d,f,m,b,g)}set(e,t,n,s,r,a,o,c,l,u,h,d,f,m,b,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=m,p[11]=b,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Gs.setFromMatrixColumn(e,0).length(),r=1/Gs.setFromMatrixColumn(e,1).length(),a=1/Gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,f=a*h,m=o*u,b=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+m*l,t[5]=d-b*l,t[9]=-o*c,t[2]=b-d*l,t[6]=m+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,m=l*u,b=l*h;t[0]=d+b*o,t[4]=m*o-f,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-m,t[6]=b+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,m=l*u,b=l*h;t[0]=d-b*o,t[4]=-a*h,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*u,t[9]=b-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*u,f=a*h,m=o*u,b=o*h;t[0]=c*u,t[4]=m*l-f,t[8]=d*l+b,t[1]=c*h,t[5]=b*l+d,t[9]=f*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,m=o*c,b=o*l;t[0]=c*u,t[4]=b-d*h,t[8]=m*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*h+m,t[10]=d-b*h}else if(e.order==="XZY"){let d=a*c,f=a*l,m=o*c,b=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+b,t[5]=a*u,t[9]=f*h-m,t[2]=m*h-f,t[6]=o*u,t[10]=b*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(km,e,zm)}lookAt(e,t,n){let s=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Xi.crossVectors(n,wn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Xi.crossVectors(n,wn)),Xi.normalize(),fo.crossVectors(wn,Xi),s[0]=Xi.x,s[4]=fo.x,s[8]=wn.x,s[1]=Xi.y,s[5]=fo.y,s[9]=wn.y,s[2]=Xi.z,s[6]=fo.z,s[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],m=n[2],b=n[6],g=n[10],p=n[14],_=n[3],y=n[7],v=n[11],T=n[15],A=s[0],x=s[4],M=s[8],I=s[12],C=s[1],D=s[5],O=s[9],q=s[13],F=s[2],B=s[6],k=s[10],G=s[14],$=s[3],H=s[7],Y=s[11],X=s[15];return r[0]=a*A+o*C+c*F+l*$,r[4]=a*x+o*D+c*B+l*H,r[8]=a*M+o*O+c*k+l*Y,r[12]=a*I+o*q+c*G+l*X,r[1]=u*A+h*C+d*F+f*$,r[5]=u*x+h*D+d*B+f*H,r[9]=u*M+h*O+d*k+f*Y,r[13]=u*I+h*q+d*G+f*X,r[2]=m*A+b*C+g*F+p*$,r[6]=m*x+b*D+g*B+p*H,r[10]=m*M+b*O+g*k+p*Y,r[14]=m*I+b*q+g*G+p*X,r[3]=_*A+y*C+v*F+T*$,r[7]=_*x+y*D+v*B+T*H,r[11]=_*M+y*O+v*k+T*Y,r[15]=_*I+y*q+v*G+T*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],m=e[3],b=e[7],g=e[11],p=e[15],_=c*f-l*d,y=o*f-l*h,v=o*d-c*h,T=a*f-l*u,A=a*d-c*u,x=a*h-o*u;return t*(b*_-g*y+p*v)-n*(m*_-g*T+p*A)+s*(m*y-b*T+p*x)-r*(m*v-b*A+g*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],m=e[12],b=e[13],g=e[14],p=e[15],_=t*o-n*a,y=t*c-s*a,v=t*l-r*a,T=n*c-s*o,A=n*l-r*o,x=s*l-r*c,M=u*b-h*m,I=u*g-d*m,C=u*p-f*m,D=h*g-d*b,O=h*p-f*b,q=d*p-f*g,F=_*q-y*O+v*D+T*C-A*I+x*M;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/F;return e[0]=(o*q-c*O+l*D)*B,e[1]=(s*O-n*q-r*D)*B,e[2]=(b*x-g*A+p*T)*B,e[3]=(d*A-h*x-f*T)*B,e[4]=(c*C-a*q-l*I)*B,e[5]=(t*q-s*C+r*I)*B,e[6]=(g*v-m*x-p*y)*B,e[7]=(u*x-d*v+f*y)*B,e[8]=(a*O-o*C+l*M)*B,e[9]=(n*C-t*O-r*M)*B,e[10]=(m*A-b*v+p*_)*B,e[11]=(h*v-u*A-f*_)*B,e[12]=(o*I-a*D-c*M)*B,e[13]=(t*D-n*I+s*M)*B,e[14]=(b*y-m*T-g*_)*B,e[15]=(u*T-h*y+d*_)*B,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,d=r*l,f=r*u,m=r*h,b=a*u,g=a*h,p=o*h,_=c*l,y=c*u,v=c*h,T=n.x,A=n.y,x=n.z;return s[0]=(1-(b+p))*T,s[1]=(f+v)*T,s[2]=(m-y)*T,s[3]=0,s[4]=(f-v)*A,s[5]=(1-(d+p))*A,s[6]=(g+_)*A,s[7]=0,s[8]=(m+y)*x,s[9]=(g-_)*x,s[10]=(1-(d+b))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Gs.set(s[0],s[1],s[2]).length(),o=Gs.set(s[4],s[5],s[6]).length(),c=Gs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),jn.copy(this);let l=1/a,u=1/o,h=1/c;return jn.elements[0]*=l,jn.elements[1]*=l,jn.elements[2]*=l,jn.elements[4]*=u,jn.elements[5]*=u,jn.elements[6]*=u,jn.elements[8]*=h,jn.elements[9]*=h,jn.elements[10]*=h,t.setFromRotationMatrix(jn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Un,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,b;if(c)m=r/(a-r),b=a*r/(a-r);else if(o===Un)m=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===ir)m=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Un,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,b;if(c)m=1/(a-r),b=a/(a-r);else if(o===Un)m=-2/(a-r),b=-(a+r)/(a-r);else if(o===ir)m=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Gs=new L,jn=new Xe,km=new L(0,0,0),zm=new L(1,1,1),Xi=new L,fo=new L,wn=new L,pd=new Xe,md=new Xt,Sn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return md.setFromEuler(this),this.setFromQuaternion(md,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var na=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gm=0,gd=new L,Hs=new Xt,Ai=new Xe,po=new L,kr=new L,Hm=new L,Vm=new Xt,bd=new L(1,0,0),xd=new L(0,1,0),_d=new L(0,0,1),vd={type:"added"},Wm={type:"removed"},Vs={type:"childadded",child:null},Hl={type:"childremoved",child:null},Lt=class i extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new Sn,n=new Xt,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new tt}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.premultiply(Hs),this}rotateX(e){return this.rotateOnAxis(bd,e)}rotateY(e){return this.rotateOnAxis(xd,e)}rotateZ(e){return this.rotateOnAxis(_d,e)}translateOnAxis(e,t){return gd.copy(e).applyQuaternion(this.quaternion),this.position.add(gd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bd,e)}translateY(e){return this.translateOnAxis(xd,e)}translateZ(e){return this.translateOnAxis(_d,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?po.copy(e):po.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(kr,po,this.up):Ai.lookAt(po,kr,this.up),this.quaternion.setFromRotationMatrix(Ai),s&&(Ai.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(Ai),this.quaternion.premultiply(Hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vd),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wm),Hl.child=e,this.dispatchEvent(Hl),Hl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vd),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,e,Hm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,Vm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Lt.DEFAULT_UP=new L(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},qm={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,n),p=this._getHandJoint(l,b);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qm)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Rn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},mo={h:0,s:0,l:0};function Vl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var De=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=lt.workingColorSpace){if(e=Yu(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Vl(a,r,e+1/3),this.g=Vl(a,r,e),this.b=Vl(a,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=Pt){function n(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){let n=Of[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}copyLinearToSRGB(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return lt.workingToColorSpace(cn.copy(this),e),Math.round(ut(cn.r*255,0,255))*65536+Math.round(ut(cn.g*255,0,255))*256+Math.round(ut(cn.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(cn.copy(this),t);let n=cn.r,s=cn.g,r=cn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=Pt){lt.workingToColorSpace(cn.copy(this),e);let t=cn.r,n=cn.g,s=cn.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ji),this.setHSL(ji.h+e,ji.s+t,ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ji),e.getHSL(mo);let n=Yr(ji.h,mo.h,t),s=Yr(ji.s,mo.s,t),r=Yr(ji.l,mo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new De;De.NAMES=Of;var ms=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Kn=new L,wi=new L,Wl=new L,Ei=new L,Ws=new L,qs=new L,yd=new L,ql=new L,Xl=new L,jl=new L,Kl=new St,Jl=new St,Yl=new St,$i=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Kn.subVectors(e,t),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Kn.subVectors(s,t),wi.subVectors(n,t),Wl.subVectors(e,t);let a=Kn.dot(Kn),o=Kn.dot(wi),c=Kn.dot(Wl),l=wi.dot(wi),u=wi.dot(Wl),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(l*c-o*u)*d,m=(a*u-o*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ei.x),c.addScaledVector(a,Ei.y),c.addScaledVector(o,Ei.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Kl.setScalar(0),Jl.setScalar(0),Yl.setScalar(0),Kl.fromBufferAttribute(e,t),Jl.fromBufferAttribute(e,n),Yl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Kl,r.x),a.addScaledVector(Jl,r.y),a.addScaledVector(Yl,r.z),a}static isFrontFacing(e,t,n,s){return Kn.subVectors(n,t),wi.subVectors(e,t),Kn.cross(wi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Kn.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ws.subVectors(s,n),qs.subVectors(r,n),ql.subVectors(e,n);let c=Ws.dot(ql),l=qs.dot(ql);if(c<=0&&l<=0)return t.copy(n);Xl.subVectors(e,s);let u=Ws.dot(Xl),h=qs.dot(Xl);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(n).addScaledVector(Ws,a);jl.subVectors(e,r);let f=Ws.dot(jl),m=qs.dot(jl);if(m>=0&&f<=m)return t.copy(r);let b=f*l-c*m;if(b<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(qs,o);let g=u*m-f*h;if(g<=0&&h-u>=0&&f-m>=0)return yd.subVectors(r,s),o=(h-u)/(h-u+(f-m)),t.copy(s).addScaledVector(yd,o);let p=1/(g+b+d);return a=b*p,o=d*p,t.copy(n).addScaledVector(Ws,a).addScaledVector(qs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},In=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Jn):Jn.fromBufferAttribute(r,a),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),go.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),go.copy(n.boundingBox)),go.applyMatrix4(e.matrixWorld),this.union(go)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zr),bo.subVectors(this.max,zr),Xs.subVectors(e.a,zr),js.subVectors(e.b,zr),Ks.subVectors(e.c,zr),Ki.subVectors(js,Xs),Ji.subVectors(Ks,js),os.subVectors(Xs,Ks);let t=[0,-Ki.z,Ki.y,0,-Ji.z,Ji.y,0,-os.z,os.y,Ki.z,0,-Ki.x,Ji.z,0,-Ji.x,os.z,0,-os.x,-Ki.y,Ki.x,0,-Ji.y,Ji.x,0,-os.y,os.x,0];return!Zl(t,Xs,js,Ks,bo)||(t=[1,0,0,0,1,0,0,0,1],!Zl(t,Xs,js,Ks,bo))?!1:(xo.crossVectors(Ki,Ji),t=[xo.x,xo.y,xo.z],Zl(t,Xs,js,Ks,bo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ri=[new L,new L,new L,new L,new L,new L,new L,new L],Jn=new L,go=new In,Xs=new L,js=new L,Ks=new L,Ki=new L,Ji=new L,os=new L,zr=new L,bo=new L,xo=new L,cs=new L;function Zl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){cs.fromArray(i,r);let o=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),c=e.dot(cs),l=t.dot(cs),u=n.dot(cs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var qt=new L,_o=new ce,Xm=0,bt=class extends li{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ku,this.updateRanges=[],this.gpuType=xn,this.version=0,this._normalizationScale=e!==void 0?sl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_o.fromBufferAttribute(this,t),_o.applyMatrix3(e),this.setXY(t,_o.x,_o.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$u(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qu(e,this.array)}};var ia=class extends bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var sa=class extends bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ke=class extends bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},jm=new In,Gr=new L,$l=new L,ln=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):jm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gr.subVectors(e,this.center);let t=Gr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Gr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($l.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gr.copy(e.center).add($l)),this.expandByPoint(Gr.copy(e.center).sub($l))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Km=0,Fn=new Xe,Ql=new Lt,Js=new L,En=new In,Hr=new In,en=new L,ht=class i extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_m(e)?sa:ia)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,n){return Fn.makeTranslation(e,t,n),this.applyMatrix4(Fn),this}scale(e,t,n){return Fn.makeScale(e,t,n),this.applyMatrix4(Fn),this}lookAt(e){return Ql.lookAt(e),Ql.updateMatrix(),this.applyMatrix4(Ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Hr.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(En.min,Hr.min),En.expandByPoint(en),en.addVectors(En.max,Hr.max),En.expandByPoint(en)):(En.expandByPoint(Hr.min),En.expandByPoint(Hr.max))}En.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)en.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(en));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)en.fromBufferAttribute(o,l),c&&(Js.fromBufferAttribute(e,l),en.add(Js)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new bt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new L,c[I]=new L;let u=new L,h=new L,d=new L,f=new ce,m=new ce,b=new ce,g=new L,p=new L;function _(I,C,D){l[I]=l[C]=l[D]=1,u.fromBufferAttribute(n,I),h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,D),f.fromBufferAttribute(r,I),m.fromBufferAttribute(r,C),b.fromBufferAttribute(r,D),h.sub(u),d.sub(u),m.sub(f),b.sub(f);let O=1/(m.x*b.y-b.x*m.y);isFinite(O)&&(g.copy(h).multiplyScalar(b.y).addScaledVector(d,-m.y).multiplyScalar(O),p.copy(d).multiplyScalar(m.x).addScaledVector(h,-b.x).multiplyScalar(O),o[I].add(g),o[C].add(g),o[D].add(g),c[I].add(p),c[C].add(p),c[D].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let I=0,C=y.length;I<C;++I){let D=y[I],O=D.start,q=D.count;for(let F=O,B=O+q;F<B;F+=3)_(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let v=new L,T=new L,A=new L,x=new L;function M(I){A.fromBufferAttribute(s,I),x.copy(A);let C=o[I];v.copy(C),v.sub(A.multiplyScalar(A.dot(C))).normalize(),T.crossVectors(x,C);let O=T.dot(c[I])<0?-1:1;a.setXYZW(I,v.x,v.y,v.z,O)}for(let I=0,C=n.count;I<C;++I)l[I]&&M(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,a=new L,o=new L,c=new L,l=new L,u=new L,h=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),b=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,g),o.add(u),c.add(u),l.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u),f=0,m=0;for(let b=0,g=c.length;b<g;b++){o.isInterleavedBufferAttribute?f=c[b]*o.data.stride+o.offset:f=c[b]*u;for(let p=0;p<u;p++)d[m++]=l[f++]}return new bt(d,u,h)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},cr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ku,this.updateRanges=[],this.version=0,this.uuid=ti()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Sd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Sd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Sd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ti()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var pn=new L,lr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?sl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ea("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ea("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$u(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qu(e,this.data.array)}},eu=new L,Jm=new L,Ym=new tt,Yn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=eu.subVectors(n,t).cross(Jm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(eu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ym.getNormalMatrix(e),s=this.coplanarPoint(eu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Zm=0,gn=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=ti(),this.name="",this.type="Material",this.blending=Mr,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Iu,this.blendDst=Fa,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ef,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Go,this.stencilZFail=Go,this.stencilZPass=Go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new De().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Yn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ci=new L,tu=new L,vo=new L,yo=new L,gs=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){tu.copy(e).add(t).multiplyScalar(.5),vo.copy(t).sub(e).normalize(),yo.copy(this.origin).sub(tu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(vo),o=yo.dot(this.direction),c=-yo.dot(vo),l=yo.lengthSq(),u=Math.abs(1-a*a),h,d,f,m;if(u>0)if(h=a*c-o,d=a*o-c,m=r*u,h>=0)if(d>=-m)if(d<=m){let b=1/u;h*=b,d*=b,f=h*(h+a*d+2*o)+d*(a*h+d+2*c)+l}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d<=-m?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=m?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(tu).addScaledVector(vo,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ci.subVectors(e.center,this.origin);let n=Ci.dot(this.direction),s=Ci.dot(Ci)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,m=t.x-a.x,b=t.y-a.y,g=t.z-a.z,p=n.x-a.x,_=n.y-a.y,y=n.z-a.z,v=Math.abs(c),T=Math.abs(l),A=Math.abs(u),x,M,I,C,D,O,q,F,B,k,G,$;if(v>=T&&v>=A?(I=c,O=h,B=m,$=p,c>=0?(x=l,M=u,C=d,D=f,q=b,F=g,k=_,G=y):(x=u,M=l,C=f,D=d,q=g,F=b,k=y,G=_)):T>=A?(I=l,O=d,B=b,$=_,l>=0?(x=u,M=c,C=f,D=h,q=g,F=m,k=y,G=p):(x=c,M=u,C=h,D=f,q=m,F=g,k=p,G=y)):(I=u,O=f,B=g,$=y,u>=0?(x=c,M=l,C=h,D=d,q=m,F=b,k=p,G=_):(x=l,M=c,C=d,D=h,q=b,F=m,k=_,G=p)),I===0)return null;let H=x/I,Y=M/I,X=1/I,Se=C-H*O,ge=D-Y*O,z=q-H*B,me=F-Y*B,we=k-H*$,Fe=G-Y*$,_e=we*me-Fe*z,He=Se*Fe-ge*we,rt=z*ge-me*Se;if(s){if(_e<0||He<0||rt<0)return null}else if((_e<0||He<0||rt<0)&&(_e>0||He>0||rt>0))return null;let qe=_e+He+rt;if(qe===0)return null;let Ye=X*(_e*O+He*B+rt*$);return(qe>0?Ye<0:Ye>0)?null:this.at(Ye/qe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},un=class extends gn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Md=new Xe,ls=new gs,So=new ln,Td=new L,Mo=new L,To=new L,Ao=new L,nu=new L,wo=new L,Ad=new L,Eo=new L,Tt=class extends Lt{constructor(e=new ht,t=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){wo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],h=r[c];u!==0&&(nu.fromBufferAttribute(h,e),a?wo.addScaledVector(nu,u):wo.addScaledVector(nu.sub(t),u))}t.add(wo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(r),ls.copy(e.ray).recast(e.near),!(So.containsPoint(ls.origin)===!1&&(ls.intersectSphere(So,Td)===null||ls.origin.distanceToSquared(Td)>(e.far-e.near)**2))&&(Md.copy(r).invert(),ls.copy(e.ray).applyMatrix4(Md),!(n.boundingBox!==null&&ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ls)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,b=d.length;m<b;m++){let g=d[m],p=a[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,T=y;v<T;v+=3){let A=o.getX(v),x=o.getX(v+1),M=o.getX(v+2);s=Ro(this,p,e,n,l,u,h,A,x,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let g=m,p=b;g<p;g+=3){let _=o.getX(g),y=o.getX(g+1),v=o.getX(g+2);s=Ro(this,a,e,n,l,u,h,_,y,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,b=d.length;m<b;m++){let g=d[m],p=a[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,T=y;v<T;v+=3){let A=v,x=v+1,M=v+2;s=Ro(this,p,e,n,l,u,h,A,x,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),b=Math.min(c.count,f.start+f.count);for(let g=m,p=b;g<p;g+=3){let _=g,y=g+1,v=g+2;s=Ro(this,a,e,n,l,u,h,_,y,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function $m(i,e,t,n,s,r,a,o){let c;if(e.side===Kt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===gi,o),c===null)return null;Eo.copy(o),Eo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Eo);return l<t.near||l>t.far?null:{distance:l,point:Eo.clone(),object:i}}function Ro(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Mo),i.getVertexPosition(c,To),i.getVertexPosition(l,Ao);let u=$m(i,e,t,n,Mo,To,Ao,Ad);if(u){let h=new L;$i.getBarycoord(Ad,Mo,To,Ao,h),s&&(u.uv=$i.getInterpolatedAttribute(s,o,c,l,h,new ce)),r&&(u.uv1=$i.getInterpolatedAttribute(r,o,c,l,h,new ce)),a&&(u.normal=$i.getInterpolatedAttribute(a,o,c,l,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new L,materialIndex:0};$i.getNormal(Mo,To,Ao,d.normal),u.face=d,u.barycoord=h}return u}var Vr=new St,wd=new St,Ed=new St,Qm=new St,Rd=new Xe,Co=new L,iu=new ln,Cd=new Xe,su=new gs,ra=class extends Tt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=hu,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new In),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Co),this.boundingBox.expandByPoint(Co)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ln),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Co),this.boundingSphere.expandByPoint(Co)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),iu.copy(this.boundingSphere),iu.applyMatrix4(s),e.ray.intersectsSphere(iu)!==!1&&(Cd.copy(s).invert(),su.copy(e.ray).applyMatrix4(Cd),!(this.boundingBox!==null&&su.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,su)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new St,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===hu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Mf?this.bindMatrixInverse.copy(this.bindMatrix).invert():We("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;wd.fromBufferAttribute(s.attributes.skinIndex,e),Ed.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Vr.copy(t),t.set(0,0,0,0)):(Vr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Vr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Ed.getComponent(r);if(a!==0){let o=wd.getComponent(r);Rd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Qm.copy(Vr).applyMatrix4(Rd),a)}}return t.isVector4&&(t.w=Vr.w),t.applyMatrix4(this.bindMatrixInverse)}},ur=class extends Lt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ui=class extends zt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Nt,u=Nt,h,d){super(null,a,o,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Id=new Xe,eg=new Xe,aa=class i{constructor(e=[],t=[]){this.uuid=ti(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){We("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:eg;Id.multiplyMatrices(o,t[r]),Id.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ui(t,e,e,Gn,xn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(We("Skeleton: No bone found with UUID:",r),a=new ur),this.bones.push(a),this.boneInverses.push(new Xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Pn=class extends bt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ys=new Xe,Pd=new Xe,Io=[],Ld=new In,tg=new Xe,Wr=new Tt,qr=new ln,Zn=class extends Tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,tg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new In),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ys),Ld.copy(e.boundingBox).applyMatrix4(Ys),this.boundingBox.union(Ld)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ln),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ys),qr.copy(e.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union(qr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Wr.geometry=this.geometry,Wr.material=this.material,Wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qr.copy(this.boundingSphere),qr.applyMatrix4(n),e.ray.intersectsSphere(qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ys),Pd.multiplyMatrices(n,Ys),Wr.matrixWorld=Pd,Wr.raycast(e,Io);for(let a=0,o=Io.length;a<o;a++){let c=Io[a];c.instanceId=r,c.object=this,t.push(c)}Io.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Pn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ui(new Float32Array(s*this.count),s,this.count,Er,xn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},us=new ln,ng=new ce(.5,.5),Po=new L,Qi=class{constructor(e=new Yn,t=new Yn,n=new Yn,s=new Yn,r=new Yn,a=new Yn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Un,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],m=r[8],b=r[9],g=r[10],p=r[11],_=r[12],y=r[13],v=r[14],T=r[15];if(s[0].setComponents(l-a,f-u,p-m,T-_).normalize(),s[1].setComponents(l+a,f+u,p+m,T+_).normalize(),s[2].setComponents(l+o,f+h,p+b,T+y).normalize(),s[3].setComponents(l-o,f-h,p-b,T-y).normalize(),n)s[4].setComponents(c,d,g,v).normalize(),s[5].setComponents(l-c,f-d,p-g,T-v).normalize();else if(s[4].setComponents(l-c,f-d,p-g,T-v).normalize(),t===Un)s[5].setComponents(l+c,f+d,p+g,T+v).normalize();else if(t===ir)s[5].setComponents(c,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(e){us.center.set(0,0,0);let t=ng.distanceTo(e.center);return us.radius=.7071067811865476+t,us.applyMatrix4(e.matrixWorld),this.intersectsSphere(us)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Po.x=s.normal.x>0?e.max.x:e.min.x,Po.y=s.normal.y>0?e.max.y:e.min.y,Po.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Po)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Dd=new Xe,$o=class i{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Dd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qi),n[s].setFromProjectionMatrix(Dd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Qi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var hr=class extends gn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Qo=new L,ec=new L,Fd=new Xe,Xr=new gs,Lo=new ln,ru=new L,Nd=new L,bs=class extends Lt{constructor(e=new ht,t=new hr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Qo.fromBufferAttribute(t,s-1),ec.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Qo.distanceTo(ec);e.setAttribute("lineDistance",new Ke(n,1))}else We("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(s),Lo.radius+=r,e.ray.intersectsSphere(Lo)===!1)return;Fd.copy(s).invert(),Xr.copy(e.ray).applyMatrix4(Fd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let b=f,g=m-1;b<g;b+=l){let p=u.getX(b),_=u.getX(b+1),y=Do(this,e,Xr,c,p,_,b);y&&t.push(y)}if(this.isLineLoop){let b=u.getX(m-1),g=u.getX(f),p=Do(this,e,Xr,c,b,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let b=f,g=m-1;b<g;b+=l){let p=Do(this,e,Xr,c,b,b+1,b);p&&t.push(p)}if(this.isLineLoop){let b=Do(this,e,Xr,c,m-1,f,m-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Do(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Qo.fromBufferAttribute(o,s),ec.fromBufferAttribute(o,r),t.distanceSqToSegment(Qo,ec,ru,Nd)>n)return;ru.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ru);if(!(l<e.near||l>e.far))return{distance:l,point:Nd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Ud=new L,Od=new L,oa=class extends bs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ud.fromBufferAttribute(t,s),Od.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ud.distanceTo(Od);e.setAttribute("lineDistance",new Ke(n,1))}else We("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ca=class extends bs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},dr=class extends gn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Bd=new Xe,gu=new gs,Fo=new ln,No=new L,xs=class extends Lt{constructor(e=new ht,t=new dr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(s),Fo.radius+=r,e.ray.intersectsSphere(Fo)===!1)return;Bd.copy(s).invert(),gu.copy(e.ray).applyMatrix4(Bd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=d,b=f;m<b;m++){let g=l.getX(m);No.fromBufferAttribute(h,g),kd(No,g,c,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let m=d,b=f;m<b;m++)No.fromBufferAttribute(h,m),kd(No,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function kd(i,e,t,n,s,r,a){let o=gu.distanceSqToPoint(i);if(o<t){let c=new L;gu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var la=class extends zt{constructor(e=[],t=Es,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hi=class extends zt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Di=class extends zt{constructor(e,t,n=Qn,s,r,a,o=Nt,c=Nt,l,u=Li,h=1){if(u!==Li&&u!==ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ar(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ua=class extends Di{constructor(e,t=Qn,n=Es,s,r,a=Nt,o=Nt,c,l=Li){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ha=class extends zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},di=class i extends ht{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(h,2));function m(b,g,p,_,y,v,T,A,x,M,I){let C=v/x,D=T/M,O=v/2,q=T/2,F=A/2,B=x+1,k=M+1,G=0,$=0,H=new L;for(let Y=0;Y<k;Y++){let X=Y*D-q;for(let Se=0;Se<B;Se++){let ge=Se*C-O;H[b]=ge*_,H[g]=X*y,H[p]=F,l.push(H.x,H.y,H.z),H[b]=0,H[g]=0,H[p]=A>0?1:-1,u.push(H.x,H.y,H.z),h.push(Se/x),h.push(1-Y/M),G+=1}}for(let Y=0;Y<M;Y++)for(let X=0;X<x;X++){let Se=d+X+B*Y,ge=d+X+B*(Y+1),z=d+(X+1)+B*(Y+1),me=d+(X+1)+B*Y;c.push(Se,ge,me),c.push(ge,z,me),$+=6}o.addGroup(f,$,I),f+=$,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var da=class i extends ht{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new L,u=new ce;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(o,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},fr=class i extends ht{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],m=0,b=[],g=n/2,p=0;_(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Ke(h,3)),this.setAttribute("normal",new Ke(d,3)),this.setAttribute("uv",new Ke(f,2));function _(){let v=new L,T=new L,A=0,x=(t-e)/n;for(let M=0;M<=r;M++){let I=[],C=M/r,D=C*(t-e)+e;for(let O=0;O<=s;O++){let q=O/s,F=q*c+o,B=Math.sin(F),k=Math.cos(F);T.x=D*B,T.y=-C*n+g,T.z=D*k,h.push(T.x,T.y,T.z),v.set(B,x,k).normalize(),d.push(v.x,v.y,v.z),f.push(q,1-C),I.push(m++)}b.push(I)}for(let M=0;M<s;M++)for(let I=0;I<r;I++){let C=b[I][M],D=b[I+1][M],O=b[I+1][M+1],q=b[I][M+1];(e>0||I!==0)&&(u.push(C,D,q),A+=3),(t>0||I!==r-1)&&(u.push(D,O,q),A+=3)}l.addGroup(p,A,0),p+=A}function y(v){let T=m,A=new ce,x=new L,M=0,I=v===!0?e:t,C=v===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,g*C,0),d.push(0,C,0),f.push(.5,.5),m++;let D=m;for(let O=0;O<=s;O++){let F=O/s*c+o,B=Math.cos(F),k=Math.sin(F);x.x=I*k,x.y=g*C,x.z=I*B,h.push(x.x,x.y,x.z),d.push(0,C,0),A.x=B*.5+.5,A.y=k*.5*C+.5,f.push(A.x,A.y),m++}for(let O=0;O<s;O++){let q=T+O,F=D+O;v===!0?u.push(F,F+1,q):u.push(F+1,F,q),M+=3}l.addGroup(p,M,v===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var fa=class i extends ht{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),u(),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(r.slice(),3)),this.setAttribute("uv",new Ke(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let y=new L,v=new L,T=new L;for(let A=0;A<t.length;A+=3)f(t[A+0],y),f(t[A+1],v),f(t[A+2],T),c(y,v,T,_)}function c(_,y,v,T){let A=T+1,x=[];for(let M=0;M<=A;M++){x[M]=[];let I=_.clone().lerp(v,M/A),C=y.clone().lerp(v,M/A),D=A-M;for(let O=0;O<=D;O++)O===0&&M===A?x[M][O]=I:x[M][O]=I.clone().lerp(C,O/D)}for(let M=0;M<A;M++)for(let I=0;I<2*(A-M)-1;I++){let C=Math.floor(I/2);I%2===0?(d(x[M][C+1]),d(x[M+1][C]),d(x[M][C])):(d(x[M][C+1]),d(x[M+1][C+1]),d(x[M+1][C]))}}function l(_){let y=new L;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(_),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function u(){let _=new L;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let v=g(_)/2/Math.PI+.5,T=p(_)/Math.PI+.5;a.push(v,1-T)}m(),h()}function h(){for(let _=0;_<a.length;_+=6){let y=a[_+0],v=a[_+2],T=a[_+4],A=Math.max(y,v,T),x=Math.min(y,v,T);A>.9&&x<.1&&(y<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),T<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,y){let v=_*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function m(){let _=new L,y=new L,v=new L,T=new L,A=new ce,x=new ce,M=new ce;for(let I=0,C=0;I<r.length;I+=9,C+=6){_.set(r[I+0],r[I+1],r[I+2]),y.set(r[I+3],r[I+4],r[I+5]),v.set(r[I+6],r[I+7],r[I+8]),A.set(a[C+0],a[C+1]),x.set(a[C+2],a[C+3]),M.set(a[C+4],a[C+5]),T.copy(_).add(y).add(v).divideScalar(3);let D=g(T);b(A,C+0,_,D),b(x,C+2,y,D),b(M,C+4,v,D)}}function b(_,y,v,T){T<0&&_.x===1&&(a[y]=_.x-1),v.x===0&&v.z===0&&(a[y]=T/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(a-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new ce:new L);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],a=[],o=new L,c=new Xe;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new L)}r[0]=new L,a[0]=new L;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ut(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ut(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},pr=class extends Ln{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ce){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},tc=class extends pr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function eh(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,h){let d=(a-r)/l-(o-r)/(l+u)+(o-a)/u,f=(o-a)/u-(c-a)/(u+h)+(c-o)/h;d*=u,f*=u,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var zd=new L,Gd=new L,au=new eh,ou=new eh,cu=new eh,es=class extends Ln{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(Gd.subVectors(s[0],s[1]).add(s[0]),l=Gd);let h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(zd.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=zd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),f),b=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);b<1e-4&&(b=1),m<1e-4&&(m=b),g<1e-4&&(g=b),au.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,m,b,g),ou.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,m,b,g),cu.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,m,b,g)}else this.curveType==="catmullrom"&&(au.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),ou.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),cu.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(au.calc(c),ou.calc(c),cu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Hd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function ig(i,e){let t=1-i;return t*t*e}function sg(i,e){return 2*(1-i)*i*e}function rg(i,e){return i*i*e}function Zr(i,e,t,n){return ig(i,e)+sg(i,t)+rg(i,n)}function ag(i,e){let t=1-i;return t*t*t*e}function og(i,e){let t=1-i;return 3*t*t*i*e}function cg(i,e){return 3*(1-i)*i*i*e}function lg(i,e){return i*i*i*e}function $r(i,e,t,n,s){return ag(i,e)+og(i,t)+cg(i,n)+lg(i,s)}var pa=class extends Ln{constructor(e=new ce,t=new ce,n=new ce,s=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set($r(e,s.x,r.x,a.x,o.x),$r(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nc=class extends Ln{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set($r(e,s.x,r.x,a.x,o.x),$r(e,s.y,r.y,a.y,o.y),$r(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ma=class extends Ln{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ic=class extends Ln{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ga=class extends Ln{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Zr(e,s.x,r.x,a.x),Zr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ba=class extends Ln{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Zr(e,s.x,r.x,a.x),Zr(e,s.y,r.y,a.y),Zr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends Ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(Hd(o,c.x,l.x,u.x,h.x),Hd(o,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ce().fromArray(s))}return this}},sc=Object.freeze({__proto__:null,ArcCurve:tc,CatmullRomCurve3:es,CubicBezierCurve:pa,CubicBezierCurve3:nc,EllipseCurve:pr,LineCurve:ma,LineCurve3:ic,QuadraticBezierCurve:ga,QuadraticBezierCurve3:ba,SplineCurve:xa}),rc=class extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new sc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},_a=class extends rc{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ma(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ga(this.currentPoint.clone(),new ce(e,t),new ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new pa(this.currentPoint.clone(),new ce(e,t),new ce(n,s),new ce(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new xa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new pr(e,t,n,s,r,a,o,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Bn=class extends _a{constructor(e){super(e),this.uuid=ti(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new _a().fromJSON(s))}return this}};function ug(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Bf(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=mg(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let u=o,h=c;for(let d=t;d<s;d+=t){let f=i[d],m=i[d+1];f<o&&(o=f),m<c&&(c=m),f>u&&(u=f),m>h&&(h=m)}l=Math.max(u-o,h-c),l=l!==0?32767/l:0}return va(r,a,t,o,c,l,0),a}function Bf(i,e,t,n,s){let r;if(s===wg(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Vd(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Vd(a/n|0,i[a],i[a+1],r);return r&&mr(r,r.next)&&(Sa(r),r=r.next),r}function _s(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(mr(t,t.next)||Ft(t.prev,t,t.next)===0)){if(Sa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function va(i,e,t,n,s,r,a){if(!i)return;!a&&r&&vg(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?dg(i,n,s,r):hg(i)){e.push(c.i,i.i,l.i),Sa(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=fg(_s(i),e),va(i,e,t,n,s,r,2)):a===2&&pg(i,e,t,n,s,r):va(_s(i),e,t,n,s,r,1);break}}}function hg(i){let e=i.prev,t=i,n=i.next;if(Ft(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,u=Math.min(s,r,a),h=Math.min(o,c,l),d=Math.max(s,r,a),f=Math.max(o,c,l),m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=d&&m.y>=h&&m.y<=f&&jr(s,o,r,c,a,l,m.x,m.y)&&Ft(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function dg(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Ft(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,u=s.y,h=r.y,d=a.y,f=Math.min(o,c,l),m=Math.min(u,h,d),b=Math.max(o,c,l),g=Math.max(u,h,d),p=bu(f,m,e,t,n),_=bu(b,g,e,t,n),y=i.prevZ,v=i.nextZ;for(;y&&y.z>=p&&v&&v.z<=_;){if(y.x>=f&&y.x<=b&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&jr(o,u,c,h,l,d,y.x,y.y)&&Ft(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=f&&v.x<=b&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&jr(o,u,c,h,l,d,v.x,v.y)&&Ft(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=b&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&jr(o,u,c,h,l,d,y.x,y.y)&&Ft(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=f&&v.x<=b&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&jr(o,u,c,h,l,d,v.x,v.y)&&Ft(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function fg(i,e){let t=i;do{let n=t.prev,s=t.next.next;!mr(n,s)&&zf(n,t,t.next,s)&&ya(n,s)&&ya(s,n)&&(e.push(n.i,t.i,s.i),Sa(t),Sa(t.next),t=i=s),t=t.next}while(t!==i);return _s(t)}function pg(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Mg(a,o)){let c=Gf(a,o);a=_s(a,a.next),c=_s(c,c.next),va(a,e,t,n,s,r,0),va(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function mg(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=Bf(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Sg(l))}s.sort(gg);for(let r=0;r<s.length;r++)t=bg(s[r],t);return t}function gg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function bg(i,e){let t=xg(i,e);if(!t)return e;let n=Gf(t,i);return _s(n,n.next),_s(t,t.next)}function xg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(mr(i,t))return t;do{if(mr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&kf(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);ya(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&_g(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function _g(i,e){return Ft(i.prev,i,e.prev)<0&&Ft(e.next,i,i.next)<0}function vg(i,e,t,n){let s=i;do s.z===0&&(s.z=bu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,yg(s)}function yg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function bu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Sg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function kf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function jr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&kf(i,e,t,n,s,r,a,o)}function Mg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Tg(i,e)&&(ya(i,e)&&ya(e,i)&&Ag(i,e)&&(Ft(i.prev,i,e.prev)||Ft(i,e.prev,e))||mr(i,e)&&Ft(i.prev,i,i.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function mr(i,e){return i.x===e.x&&i.y===e.y}function zf(i,e,t,n){let s=Oo(Ft(i,e,t)),r=Oo(Ft(i,e,n)),a=Oo(Ft(t,n,i)),o=Oo(Ft(t,n,e));return!!(s!==r&&a!==o||s===0&&Uo(i,t,e)||r===0&&Uo(i,n,e)||a===0&&Uo(t,i,n)||o===0&&Uo(t,e,n))}function Uo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Oo(i){return i>0?1:i<0?-1:0}function Tg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&zf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ya(i,e){return Ft(i.prev,i,i.next)<0?Ft(i,e,i.next)>=0&&Ft(i,i.prev,e)>=0:Ft(i,e,i.prev)<0||Ft(i,i.next,e)<0}function Ag(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Gf(i,e){let t=xu(i.i,i.x,i.y),n=xu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Vd(i,e,t,n){let s=xu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Sa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wg(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var _u=class{static triangulate(e,t,n=2){return ug(e,t,n)}},On=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Wd(e),qd(n,e);let a=e.length;t.forEach(Wd);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,qd(n,t[c]);let o=_u.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Wd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function qd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ts=class i extends ht{constructor(e=new Bn([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Ke(s,3)),this.setAttribute("uv",new Ke(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Eg,y,v=!1,T,A,x,M;if(p){y=p.getSpacedPoints(u),v=!0,d=!1;let te=p.isCatmullRomCurve3?p.closed:!1;T=p.computeFrenetFrames(u,te),A=new L,x=new L,M=new L}d||(g=0,f=0,m=0,b=0);let I=o.extractPoints(l),C=I.shape,D=I.holes;if(!On.isClockWise(C)){C=C.reverse();for(let te=0,ue=D.length;te<ue;te++){let be=D[te];On.isClockWise(be)&&(D[te]=be.reverse())}}function q(te){let be=10000000000000001e-36,Pe=te[0];for(let Me=1;Me<=te.length;Me++){let Qe=Me%te.length,Oe=te[Qe],at=Oe.x-Pe.x,ct=Oe.y-Pe.y,gt=at*at+ct*ct,E=Math.max(Math.abs(Oe.x),Math.abs(Oe.y),Math.abs(Pe.x),Math.abs(Pe.y)),ne=be*E*E;if(gt<=ne){te.splice(Qe,1),Me--;continue}Pe=Oe}}q(C),D.forEach(q);let F=D.length,B=C;for(let te=0;te<F;te++){let ue=D[te];C=C.concat(ue)}function k(te,ue,be){return ue||Je("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(ue,be)}let G=C.length;function $(te,ue,be){let Pe,Me,Qe,Oe=te.x-ue.x,at=te.y-ue.y,ct=be.x-te.x,gt=be.y-te.y,E=Oe*Oe+at*at,ne=Oe*gt-at*ct;if(Math.abs(ne)>Number.EPSILON){let se=Math.sqrt(E),Ne=Math.sqrt(ct*ct+gt*gt),re=ue.x-at/se,Ie=ue.y+Oe/se,ae=be.x-gt/Ne,he=be.y+ct/Ne,R=((ae-re)*gt-(he-Ie)*ct)/(Oe*gt-at*ct);Pe=re+Oe*R-te.x,Me=Ie+at*R-te.y;let S=Pe*Pe+Me*Me;if(S<=2)return new ce(Pe,Me);Qe=Math.sqrt(S/2)}else{let se=!1;Oe>Number.EPSILON?ct>Number.EPSILON&&(se=!0):Oe<-Number.EPSILON?ct<-Number.EPSILON&&(se=!0):Math.sign(at)===Math.sign(gt)&&(se=!0),se?(Pe=-at,Me=Oe,Qe=Math.sqrt(E)):(Pe=Oe,Me=at,Qe=Math.sqrt(E/2))}return new ce(Pe/Qe,Me/Qe)}let H=[];for(let te=0,ue=B.length,be=ue-1,Pe=te+1;te<ue;te++,be++,Pe++)be===ue&&(be=0),Pe===ue&&(Pe=0),H[te]=$(B[te],B[be],B[Pe]);let Y=[],X,Se=H.concat();for(let te=0,ue=F;te<ue;te++){let be=D[te];X=[];for(let Pe=0,Me=be.length,Qe=Me-1,Oe=Pe+1;Pe<Me;Pe++,Qe++,Oe++)Qe===Me&&(Qe=0),Oe===Me&&(Oe=0),X[Pe]=$(be[Pe],be[Qe],be[Oe]);Y.push(X),Se=Se.concat(X)}let ge;if(g===0)ge=On.triangulateShape(B,D);else{let te=[],ue=[];for(let be=0;be<g;be++){let Pe=be/g,Me=f*Math.cos(Pe*Math.PI/2),Qe=m*Math.sin(Pe*Math.PI/2)+b;for(let Oe=0,at=B.length;Oe<at;Oe++){let ct=k(B[Oe],H[Oe],Qe);He(ct.x,ct.y,-Me),Pe===0&&te.push(ct)}for(let Oe=0,at=F;Oe<at;Oe++){let ct=D[Oe];X=Y[Oe];let gt=[];for(let E=0,ne=ct.length;E<ne;E++){let se=k(ct[E],X[E],Qe);He(se.x,se.y,-Me),Pe===0&&gt.push(se)}Pe===0&&ue.push(gt)}}ge=On.triangulateShape(te,ue)}let z=ge.length,me=m+b;for(let te=0;te<G;te++){let ue=d?k(C[te],Se[te],me):C[te];v?(x.copy(T.normals[0]).multiplyScalar(ue.x),A.copy(T.binormals[0]).multiplyScalar(ue.y),M.copy(y[0]).add(x).add(A),He(M.x,M.y,M.z)):He(ue.x,ue.y,0)}for(let te=1;te<=u;te++)for(let ue=0;ue<G;ue++){let be=d?k(C[ue],Se[ue],me):C[ue];v?(x.copy(T.normals[te]).multiplyScalar(be.x),A.copy(T.binormals[te]).multiplyScalar(be.y),M.copy(y[te]).add(x).add(A),He(M.x,M.y,M.z)):He(be.x,be.y,h/u*te)}for(let te=g-1;te>=0;te--){let ue=te/g,be=f*Math.cos(ue*Math.PI/2),Pe=m*Math.sin(ue*Math.PI/2)+b;for(let Me=0,Qe=B.length;Me<Qe;Me++){let Oe=k(B[Me],H[Me],Pe);He(Oe.x,Oe.y,h+be)}for(let Me=0,Qe=D.length;Me<Qe;Me++){let Oe=D[Me];X=Y[Me];for(let at=0,ct=Oe.length;at<ct;at++){let gt=k(Oe[at],X[at],Pe);v?He(gt.x,gt.y+y[u-1].y,y[u-1].x+be):He(gt.x,gt.y,h+be)}}}we(),Fe();function we(){let te=s.length/3;if(d){let ue=0,be=G*ue;for(let Pe=0;Pe<z;Pe++){let Me=ge[Pe];rt(Me[2]+be,Me[1]+be,Me[0]+be)}ue=u+g*2,be=G*ue;for(let Pe=0;Pe<z;Pe++){let Me=ge[Pe];rt(Me[0]+be,Me[1]+be,Me[2]+be)}}else{for(let ue=0;ue<z;ue++){let be=ge[ue];rt(be[2],be[1],be[0])}for(let ue=0;ue<z;ue++){let be=ge[ue];rt(be[0]+G*u,be[1]+G*u,be[2]+G*u)}}n.addGroup(te,s.length/3-te,0)}function Fe(){let te=s.length/3,ue=0;_e(B,ue),ue+=B.length;for(let be=0,Pe=D.length;be<Pe;be++){let Me=D[be];_e(Me,ue),ue+=Me.length}n.addGroup(te,s.length/3-te,1)}function _e(te,ue){let be=te.length;for(;--be>=0;){let Pe=be,Me=be-1;Me<0&&(Me=te.length-1);for(let Qe=0,Oe=u+g*2;Qe<Oe;Qe++){let at=G*Qe,ct=G*(Qe+1),gt=ue+Pe+at,E=ue+Me+at,ne=ue+Me+ct,se=ue+Pe+ct;qe(gt,E,ne,se)}}}function He(te,ue,be){c.push(te),c.push(ue),c.push(be)}function rt(te,ue,be){Ye(te),Ye(ue),Ye(be);let Pe=s.length/3,Me=_.generateTopUV(n,s,Pe-3,Pe-2,Pe-1);Ze(Me[0]),Ze(Me[1]),Ze(Me[2])}function qe(te,ue,be,Pe){Ye(te),Ye(ue),Ye(Pe),Ye(ue),Ye(be),Ye(Pe);let Me=s.length/3,Qe=_.generateSideWallUV(n,s,Me-6,Me-3,Me-2,Me-1);Ze(Qe[0]),Ze(Qe[1]),Ze(Qe[3]),Ze(Qe[1]),Ze(Qe[2]),Ze(Qe[3])}function Ye(te){s.push(c[te*3+0]),s.push(c[te*3+1]),s.push(c[te*3+2])}function Ze(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Rg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new sc[s.type]().fromJSON(s)),new i(n,e.options)}},Eg={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new ce(r,a),new ce(o,c),new ce(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],b=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new ce(a,1-c),new ce(l,1-h),new ce(d,1-m),new ce(b,1-p)]:[new ce(o,1-c),new ce(u,1-h),new ce(f,1-m),new ce(g,1-p)]}};function Rg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var gr=class i extends fa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ma=class i extends fa{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},kn=class i extends ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,h=e/o,d=t/c,f=[],m=[],b=[],g=[];for(let p=0;p<u;p++){let _=p*d-a;for(let y=0;y<l;y++){let v=y*h-r;m.push(v,-_,0),b.push(0,0,1),g.push(y/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<o;_++){let y=_+l*p,v=_+l*(p+1),T=_+1+l*(p+1),A=_+1+l*p;f.push(y,v,A),f.push(v,T,A)}this.setIndex(f),this.setAttribute("position",new Ke(m,3)),this.setAttribute("normal",new Ke(b,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ta=class i extends ht{constructor(e=new Bn([new ce(0,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(o,c,u),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ke(s,3)),this.setAttribute("normal",new Ke(r,3)),this.setAttribute("uv",new Ke(a,2));function l(u){let h=s.length/3,d=u.extractPoints(t),f=d.shape,m=d.holes;On.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){let _=m[g];On.isClockWise(_)===!0&&(m[g]=_.reverse())}let b=On.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){let _=m[g];f=f.concat(_)}for(let g=0,p=f.length;g<p;g++){let _=f[g];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let g=0,p=b.length;g<p;g++){let _=b[g],y=_[0]+h,v=_[1]+h,T=_[2]+h;n.push(y,v,T),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Cg(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function Cg(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var $n=class i extends ht{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new L,d=new L,f=[],m=[],b=[],g=[];for(let p=0;p<=n;p++){let _=[],y=p/n,v=a+y*o,T=e*Math.cos(v),A=Math.sqrt(e*e-T*T),x=0;p===0&&a===0?x=.5/t:p===n&&c===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let I=M/t,C=s+I*r;h.x=-A*Math.cos(C),h.y=T,h.z=A*Math.sin(C),m.push(h.x,h.y,h.z),d.copy(h).normalize(),b.push(d.x,d.y,d.z),g.push(I+x,1-y),_.push(l++)}u.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let y=u[p][_+1],v=u[p][_],T=u[p+1][_],A=u[p+1][_+1];(p!==0||a>0)&&f.push(y,v,A),(p!==n-1||c<Math.PI)&&f.push(v,T,A)}this.setIndex(f),this.setAttribute("position",new Ke(m,3)),this.setAttribute("normal",new Ke(b,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Aa=class i extends ht{constructor(e=new ba(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,c=new L,l=new ce,u=new L,h=[],d=[],f=[],m=[];b(),this.setIndex(m),this.setAttribute("position",new Ke(h,3)),this.setAttribute("normal",new Ke(d,3)),this.setAttribute("uv",new Ke(f,2));function b(){for(let y=0;y<t;y++)g(y);g(r===!1?t:0),_(),p()}function g(y){u=e.getPointAt(y/t,u);let v=a.normals[y],T=a.binormals[y];for(let A=0;A<=s;A++){let x=A/s*Math.PI*2,M=Math.sin(x),I=-Math.cos(x);c.x=I*v.x+M*T.x,c.y=I*v.y+M*T.y,c.z=I*v.z+M*T.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=u.x+n*c.x,o.y=u.y+n*c.y,o.z=u.z+n*c.z,h.push(o.x,o.y,o.z)}}function p(){for(let y=1;y<=t;y++)for(let v=1;v<=s;v++){let T=(s+1)*(y-1)+(v-1),A=(s+1)*y+(v-1),x=(s+1)*y+v,M=(s+1)*(y-1)+v;m.push(T,A,M),m.push(A,x,M)}}function _(){for(let y=0;y<=t;y++)for(let v=0;v<=s;v++)l.x=y/t,l.y=v/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new sc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Is(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Xd(s))s.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Xd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function hn(i){let e={};for(let t=0;t<i.length;t++){let n=Is(i[t]);for(let s in n)e[s]=n[s]}return e}function Xd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ig(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function th(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var Hf={clone:Is,merge:hn},Pg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gt=class extends gn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pg,this.fragmentShader=Lg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Is(e.uniforms),this.uniformsGroups=Ig(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new De().setHex(s.value);break;case"v2":this.uniforms[n].value=new ce().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new St().fromArray(s.value);break;case"m3":this.uniforms[n].value=new tt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Xe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ac=class extends Gt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},sn=class extends gn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Va,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bn=class extends sn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return hs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){hs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var wa=class extends gn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Va,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=xc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},br=class extends gn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},oc=class extends gn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Zi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Kr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Dg(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function jd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function Fg(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var fi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},cc=class extends fi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fu,endingEnd:fu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case pu:r=e,o=2*t-n;break;case mu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case pu:a=e,c=2*n-t;break;case mu:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),b=m*m,g=b*m,p=-d*g+2*d*b-d*m,_=(1+d)*g+(-1.5-2*d)*b+(-.5+d)*m+1,y=(-1-f)*g+(1.5+f)*b+.5*m,v=f*g-f*b;for(let T=0;T!==o;++T)r[T]=p*a[u+T]+_*a[l+T]+y*a[c+T]+v*a[h+T];return r}},lc=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[l+d]*h+a[c+d]*u;return r}},uc=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},hc=class extends fi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(n-t)/(s-t),b=1-m;for(let g=0;g!==o;++g)r[g]=a[l+g]*b+a[c+g]*m;return r}let d=o*2,f=e-1;for(let m=0;m!==o;++m){let b=a[l+m],g=a[c+m],p=f*d+m*2,_=h[p],y=h[p+1],v=e*d+m*2,T=u[v],A=u[v+1],x=Ug(n,t,_,T,s);r[m]=Vf(x,b,y,A,g)}return r}};function Vf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Ng(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Ug(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Vf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Ng(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Mn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zi(t,this.TimeBufferType),this.values=Zi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Zi(e.times,Array),values:Zi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Kr(e.settings)&&(n.settings={inTangents:Zi(e.settings.inTangents,Array),outTangents:Zi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new hc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ds:t=this.InterpolantFactoryMethodDiscrete;break;case fs:t=this.InterpolantFactoryMethodLinear;break;case zo:t=this.InterpolantFactoryMethodSmooth;break;case du:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return We("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ds;case this.InterpolantFactoryMethodLinear:return fs;case this.InterpolantFactoryMethodSmooth:return zo;case this.InterpolantFactoryMethodBezier:return du}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Kr(this.settings)&&(Kd(this.settings.inTangents,e),Kd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Kr(this.settings)&&(Jd(this.settings.inTangents,e),Jd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Je("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Je("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&vm(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Je("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===zo,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let h=o*n,d=h-n,f=h+n;for(let m=0;m!==n;++m){let b=t[h+m];if(b!==t[d+m]||b!==t[f+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Kr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Kd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Jd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=fs;var Fi=class extends Mn{constructor(e,t,n){super(e,t,n)}};Fi.prototype.ValueTypeName="bool";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=ds;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ea=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};Ea.prototype.ValueTypeName="color";var Ni=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};Ni.prototype.ValueTypeName="number";var dc=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)Xt.slerpFlat(r,0,a,l-o,a,l,c);return r}},pi=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new dc(this.times,this.values,this.getValueSize(),e)}};pi.prototype.ValueTypeName="quaternion";pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends Mn{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=ds;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};Oi.prototype.ValueTypeName="vector";var xr=class{constructor(e="",t=-1,n=[],s=Tf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ti(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Bg(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Mn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let u=Dg(c);c=jd(c,1,u),l=jd(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Ni(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Og(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ni;case"vector":case"vector2":case"vector3":case"vector4":return Oi;case"color":return Ea;case"quaternion":return pi;case"bool":case"boolean":return Fi;case"string":return Ui}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Bg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Og(i.type);if(i.times===void 0){let n=[],s=[];Fg(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Kr(i.settings)&&(t.settings={inTangents:Zi(i.settings.inTangents,Float32Array),outTangents:Zi(i.settings.outTangents,Float32Array)}),t}var oi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Yd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Yd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Yd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var fc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],m=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Wf=new fc,mi=class{constructor(e){this.manager=e!==void 0?e:Wf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};mi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ii={},vu=class extends Error{constructor(e,t){super(e),this.response=t}},_r=class extends mi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=oi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ii[e]!==void 0){Ii[e].push({onLoad:t,onProgress:n,onError:s});return}Ii[e]=[],Ii[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&We("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Ii[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,b=0,g=new ReadableStream({start(p){_();function _(){h.read().then(({done:y,value:v})=>{if(y)p.close();else{b+=v.byteLength;let T=new ProgressEvent("progress",{lengthComputable:m,loaded:b,total:f});for(let A=0,x=u.length;A<x;A++){let M=u[A];M.onProgress&&M.onProgress(T)}p.enqueue(v),_()}},y=>{p.error(y)})}}});return new Response(g)}else throw new vu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{oi.add(`file:${e}`,l);let u=Ii[e];delete Ii[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=Ii[e];if(u===void 0)throw this.manager.itemError(e),l;delete Ii[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Zs=new WeakMap,pc=class extends mi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=oi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Zs.get(a);h===void 0&&(h=[],Zs.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=sr("img");function c(){u(),t&&t(this);let h=Zs.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Zs.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),oi.remove(`image:${e}`);let d=Zs.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(h)}Zs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),oi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ra=class extends mi{constructor(e){super(e)}load(e,t,n,s){let r=new zt,a=new pc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},vs=class extends Lt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ca=class extends vs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},lu=new Xe,Zd=new L,$d=new L,vr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Zd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zd),$d.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($d),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){lu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(lu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===ir||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(lu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Bo=new L,ko=new Xt,ai=new L,Ia=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Bo,ko,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bo,ko,ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Bo,ko,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bo,ko,ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Yi=new L,Qd=new ce,ef=new ce,jt=class extends Ia{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ps*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Jr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ps*2*Math.atan(Math.tan(Jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,Qd,ef),t.subVectors(ef,Qd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Jr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yu=class extends vr{constructor(){super(new jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ps*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Pa=class extends vs{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new yu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Su=class extends vr{constructor(){super(new jt(90,1,.5,500)),this.isPointLightShadow=!0}},La=class extends vs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Su}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ys=class extends Ia{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Mu=class extends vr{constructor(){super(new ys(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ss=class extends vs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new Mu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Bi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ms=class extends ht{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var uu=new WeakMap,Da=class extends mi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&We("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&We("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=oi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{uu.has(a)===!0?(s&&s(uu.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return oi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),uu.set(c,l),oi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});oi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var $s=-90,Qs=1,yr=class extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new jt($s,Qs,e,t);s.layers=this.layers,this.add(s);let r=new jt($s,Qs,e,t);r.layers=this.layers,this.add(r);let a=new jt($s,Qs,e,t);a.layers=this.layers,this.add(a);let o=new jt($s,Qs,e,t);o.layers=this.layers,this.add(o);let c=new jt($s,Qs,e,t);c.layers=this.layers,this.add(c);let l=new jt($s,Qs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},mc=class extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var nh="\\[\\]\\.:\\/",kg=new RegExp("["+nh+"]","g"),ih="[^"+nh+"]",zg="[^"+nh.replace("\\.","")+"]",Gg=/((?:WC+[\/:])*)/.source.replace("WC",ih),Hg=/(WCOD+)?/.source.replace("WCOD",zg),Vg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ih),Wg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ih),qg=new RegExp("^"+Gg+Hg+Vg+Wg+"$"),Xg=["material","materials","bones","map"],Tu=class{constructor(e,t,n){let s=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(kg,"")}static parseTrackName(e){let t=qg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Xg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=Tu;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fv=new Float32Array(1);var Au=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function sh(i,e,t,n){let s=jg(n);switch(t){case Hu:return i*e;case Er:return i*e/s.components*s.byteLength;case Ac:return i*e/s.components*s.byteLength;case ns:return i*e*2/s.components*s.byteLength;case wc:return i*e*2/s.components*s.byteLength;case Vu:return i*e*3/s.components*s.byteLength;case Gn:return i*e*4/s.components*s.byteLength;case Ec:return i*e*4/s.components*s.byteLength;case Ua:case Oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ba:case ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cc:case Pc:return Math.max(i,16)*Math.max(e,8)/4;case Rc:case Ic:return Math.max(i,8)*Math.max(e,8)/2;case Lc:case Dc:case Nc:case Uc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fc:case za:case Oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case zc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case qc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case jc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Kc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Yc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Zc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case $c:case Qc:case el:return Math.ceil(i/4)*Math.ceil(e/4)*16;case tl:case nl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ga:case il:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function jg(i){switch(i){case Tn:case Bu:return{byteLength:1,components:1};case wr:case ku:case ei:return{byteLength:2,components:1};case Mc:case Tc:return{byteLength:2,components:4};case Qn:case Sc:case xn:return{byteLength:4,components:1};case zu:case Gu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function dp(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Zg(i){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){let m=h[d],b=h[f];b.start<=m.start+m.count+1?m.count=Math.max(m.count,b.start+b.count-m.start):(++d,h[d]=b)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){let b=h[f];i.bufferSubData(l,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var $g=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qg=`#ifdef USE_ALPHAHASH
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
#endif`,e0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,t0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,i0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,s0=`#ifdef USE_AOMAP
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
#endif`,r0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,a0=`#ifdef USE_BATCHING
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
#endif`,o0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,c0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,l0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,u0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,h0=`#ifdef USE_IRIDESCENCE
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
#endif`,d0=`#ifdef USE_BUMPMAP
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
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,b0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,x0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,v0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,y0=`#define PI 3.141592653589793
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
} // validated`,S0=`vec3 transformedNormal = objectNormal;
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
#endif`,M0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,T0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,A0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,w0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,E0="gl_FragColor = linearToOutputTexel( gl_FragColor );",R0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,C0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,P0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,D0=`#ifdef USE_ENVMAP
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
#endif`,F0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,N0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,U0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,O0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,B0=`#ifdef USE_GRADIENTMAP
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
}`,k0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,G0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,H0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,V0=`#ifdef USE_ENVMAP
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
#endif`,W0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,X0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,K0=`PhysicalMaterial material;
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
#endif`,J0=`uniform sampler2D dfgLUT;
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
}`,Y0=`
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
#endif`,Z0=`#if defined( RE_IndirectDiffuse )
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
#endif`,$0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Q0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,e1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,t1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,s1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,o1=`#if defined( USE_POINTS_UV )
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
#endif`,c1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,l1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,u1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,h1=`#if defined( USE_MORPHCOLORS )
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
#endif`,d1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f1=`#ifdef USE_MORPHTARGETS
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
#endif`,p1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,g1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,b1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,v1=`#ifdef USE_NORMALMAP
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
#endif`,y1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,S1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,T1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,A1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,w1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,E1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,C1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,I1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,P1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,L1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,D1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,U1=`float getShadowMask() {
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
}`,O1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B1=`#ifdef USE_SKINNING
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
#endif`,k1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z1=`#ifdef USE_SKINNING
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
#endif`,G1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,W1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,q1=`#ifdef USE_TRANSMISSION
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
#endif`,X1=`#ifdef USE_TRANSMISSION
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
#endif`,j1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Z1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$1=`uniform sampler2D t2D;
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
}`,Q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eb=`uniform float backgroundBlurriness;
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
}`,tb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ib=`#include <common>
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
}`,sb=`#if DEPTH_PACKING == 3200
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
}`,rb=`#define DISTANCE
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
}`,ab=`#define DISTANCE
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
}`,ob=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lb=`uniform float scale;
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
}`,ub=`uniform vec3 diffuse;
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
}`,hb=`#include <common>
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
}`,db=`uniform vec3 diffuse;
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
}`,fb=`#define LAMBERT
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
}`,pb=`#define LAMBERT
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
}`,mb=`#define MATCAP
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
}`,gb=`#define MATCAP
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
}`,bb=`#define NORMAL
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
}`,xb=`#define NORMAL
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
}`,_b=`#define PHONG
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
}`,vb=`#define PHONG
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
}`,yb=`#define STANDARD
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
}`,Sb=`#define STANDARD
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
}`,Mb=`#define TOON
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
}`,Tb=`#define TOON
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
}`,Ab=`uniform float size;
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
}`,wb=`uniform vec3 diffuse;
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
}`,Eb=`#include <common>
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
}`,Rb=`uniform vec3 color;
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
}`,Cb=`uniform float rotation;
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
}`,Ib=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:$g,alphahash_pars_fragment:Qg,alphamap_fragment:e0,alphamap_pars_fragment:t0,alphatest_fragment:n0,alphatest_pars_fragment:i0,aomap_fragment:s0,aomap_pars_fragment:r0,batching_pars_vertex:a0,batching_vertex:o0,begin_vertex:c0,beginnormal_vertex:l0,bsdfs:u0,iridescence_fragment:h0,bumpmap_pars_fragment:d0,clipping_planes_fragment:f0,clipping_planes_pars_fragment:p0,clipping_planes_pars_vertex:m0,clipping_planes_vertex:g0,color_fragment:b0,color_pars_fragment:x0,color_pars_vertex:_0,color_vertex:v0,common:y0,defaultnormal_vertex:S0,displacementmap_pars_vertex:M0,displacementmap_vertex:T0,emissivemap_fragment:A0,emissivemap_pars_fragment:w0,colorspace_fragment:E0,colorspace_pars_fragment:R0,envmap_fragment:C0,envmap_common_pars_fragment:I0,envmap_pars_fragment:P0,envmap_pars_vertex:L0,envmap_physical_pars_fragment:V0,envmap_vertex:D0,fog_vertex:F0,fog_pars_vertex:N0,fog_fragment:U0,fog_pars_fragment:O0,gradientmap_pars_fragment:B0,lightmap_pars_fragment:k0,lights_lambert_fragment:z0,lights_lambert_pars_fragment:G0,lights_pars_begin:H0,lights_toon_fragment:W0,lights_toon_pars_fragment:q0,lights_phong_fragment:X0,lights_phong_pars_fragment:j0,lights_physical_fragment:K0,lights_physical_pars_fragment:J0,lights_fragment_begin:Y0,lights_fragment_maps:Z0,lights_fragment_end:$0,lightprobes_pars_fragment:Q0,logdepthbuf_fragment:e1,logdepthbuf_pars_fragment:t1,logdepthbuf_pars_vertex:n1,logdepthbuf_vertex:i1,map_fragment:s1,map_pars_fragment:r1,map_particle_fragment:a1,map_particle_pars_fragment:o1,metalnessmap_fragment:c1,metalnessmap_pars_fragment:l1,morphinstance_vertex:u1,morphcolor_vertex:h1,morphnormal_vertex:d1,morphtarget_pars_vertex:f1,morphtarget_vertex:p1,normal_fragment_begin:m1,normal_fragment_maps:g1,normal_pars_fragment:b1,normal_pars_vertex:x1,normal_vertex:_1,normalmap_pars_fragment:v1,clearcoat_normal_fragment_begin:y1,clearcoat_normal_fragment_maps:S1,clearcoat_pars_fragment:M1,iridescence_pars_fragment:T1,opaque_fragment:A1,packing:w1,premultiplied_alpha_fragment:E1,project_vertex:R1,dithering_fragment:C1,dithering_pars_fragment:I1,roughnessmap_fragment:P1,roughnessmap_pars_fragment:L1,shadowmap_pars_fragment:D1,shadowmap_pars_vertex:F1,shadowmap_vertex:N1,shadowmask_pars_fragment:U1,skinbase_vertex:O1,skinning_pars_vertex:B1,skinning_vertex:k1,skinnormal_vertex:z1,specularmap_fragment:G1,specularmap_pars_fragment:H1,tonemapping_fragment:V1,tonemapping_pars_fragment:W1,transmission_fragment:q1,transmission_pars_fragment:X1,uv_pars_fragment:j1,uv_pars_vertex:K1,uv_vertex:J1,worldpos_vertex:Y1,background_vert:Z1,background_frag:$1,backgroundCube_vert:Q1,backgroundCube_frag:eb,cube_vert:tb,cube_frag:nb,depth_vert:ib,depth_frag:sb,distance_vert:rb,distance_frag:ab,equirect_vert:ob,equirect_frag:cb,linedashed_vert:lb,linedashed_frag:ub,meshbasic_vert:hb,meshbasic_frag:db,meshlambert_vert:fb,meshlambert_frag:pb,meshmatcap_vert:mb,meshmatcap_frag:gb,meshnormal_vert:bb,meshnormal_frag:xb,meshphong_vert:_b,meshphong_frag:vb,meshphysical_vert:yb,meshphysical_frag:Sb,meshtoon_vert:Mb,meshtoon_frag:Tb,points_vert:Ab,points_frag:wb,shadow_vert:Eb,shadow_frag:Rb,sprite_vert:Cb,sprite_frag:Ib},Re={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},_i={basic:{uniforms:hn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:hn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new De(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:hn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:hn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:hn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new De(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:hn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:hn([Re.points,Re.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:hn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:hn([Re.common,Re.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:hn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:hn([Re.sprite,Re.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:hn([Re.common,Re.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:hn([Re.lights,Re.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};_i.physical={uniforms:hn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var al={r:0,b:0,g:0},Pb=new Xe,fp=new tt;fp.set(-1,0,0,0,1,0,0,0,1);function Lb(i,e,t,n,s,r){let a=new De(0),o=s===!0?0:1,c,l,u=null,h=0,d=null;function f(_){let y=_.isScene===!0?_.background:null;if(y&&y.isTexture){let v=_.backgroundBlurriness>0;y=e.get(y,v)}return y}function m(_){let y=!1,v=f(_);v===null?g(a,o):v&&v.isColor&&(g(v,1),y=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(_,y){let v=f(y);v&&v.isCubeTexture?(l===void 0&&(l=new Tt(new di(1,1,1),new Gt({name:"BackgroundCubeMaterial",uniforms:Is(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,A,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Pb.makeRotationFromEuler(y.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(fp),l.material.toneMapped=lt.getTransfer(v.colorSpace)!==Mt,(u!==v||h!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,h=v.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Tt(new kn(2,2),new Gt({name:"BackgroundMaterial",uniforms:Is(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=lt.getTransfer(v.colorSpace)!==Mt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function g(_,y){_.getRGB(al,th(i)),t.buffers.color.setClear(al.r,al.g,al.b,y,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),o=y,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,g(a,o)},render:m,addToRenderList:b,dispose:p}}function Db(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(D,O,q,F,B){let k=!1,G=h(D,F,q,O);r!==G&&(r=G,l(r.object)),k=f(D,F,q,B),k&&m(D,F,q,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,v(D,O,q,F),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return i.createVertexArray()}function l(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function h(D,O,q,F){let B=F.wireframe===!0,k=n[O.id];k===void 0&&(k={},n[O.id]=k);let G=D.isInstancedMesh===!0?D.id:0,$=k[G];$===void 0&&($={},k[G]=$);let H=$[q.id];H===void 0&&(H={},$[q.id]=H);let Y=H[B];return Y===void 0&&(Y=d(c()),H[B]=Y),Y}function d(D){let O=[],q=[],F=[];for(let B=0;B<t;B++)O[B]=0,q[B]=0,F[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:q,attributeDivisors:F,object:D,attributes:{},index:null}}function f(D,O,q,F){let B=r.attributes,k=O.attributes,G=0,$=q.getAttributes();for(let H in $)if($[H].location>=0){let X=B[H],Se=k[H];if(Se===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&(Se=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&(Se=D.instanceColor)),X===void 0||X.attribute!==Se||Se&&X.data!==Se.data)return!0;G++}return r.attributesNum!==G||r.index!==F}function m(D,O,q,F){let B={},k=O.attributes,G=0,$=q.getAttributes();for(let H in $)if($[H].location>=0){let X=k[H];X===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&(X=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&(X=D.instanceColor));let Se={};Se.attribute=X,X&&X.data&&(Se.data=X.data),B[H]=Se,G++}r.attributes=B,r.attributesNum=G,r.index=F}function b(){let D=r.newAttributes;for(let O=0,q=D.length;O<q;O++)D[O]=0}function g(D){p(D,0)}function p(D,O){let q=r.newAttributes,F=r.enabledAttributes,B=r.attributeDivisors;q[D]=1,F[D]===0&&(i.enableVertexAttribArray(D),F[D]=1),B[D]!==O&&(i.vertexAttribDivisor(D,O),B[D]=O)}function _(){let D=r.newAttributes,O=r.enabledAttributes;for(let q=0,F=O.length;q<F;q++)O[q]!==D[q]&&(i.disableVertexAttribArray(q),O[q]=0)}function y(D,O,q,F,B,k,G){G===!0?i.vertexAttribIPointer(D,O,q,B,k):i.vertexAttribPointer(D,O,q,F,B,k)}function v(D,O,q,F){b();let B=F.attributes,k=q.getAttributes(),G=O.defaultAttributeValues;for(let $ in k){let H=k[$];if(H.location>=0){let Y=B[$];if(Y===void 0&&($==="instanceMatrix"&&D.instanceMatrix&&(Y=D.instanceMatrix),$==="instanceColor"&&D.instanceColor&&(Y=D.instanceColor)),Y!==void 0){let X=Y.normalized,Se=Y.itemSize,ge=e.get(Y);if(ge===void 0)continue;let z=ge.buffer,me=ge.type,we=ge.bytesPerElement,Fe=me===i.INT||me===i.UNSIGNED_INT||Y.gpuType===Sc;if(Y.isInterleavedBufferAttribute){let _e=Y.data,He=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,rt=Y.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let qe=0;qe<H.locationSize;qe++)p(H.location+qe,_e.meshPerAttribute);D.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let qe=0;qe<H.locationSize;qe++)g(H.location+qe);i.bindBuffer(i.ARRAY_BUFFER,z);for(let qe=0;qe<H.locationSize;qe++)y(H.location+qe,Se/H.locationSize,me,X,He*we,(rt+Se/H.locationSize*qe)*we,Fe)}else{if(Y.isInstancedBufferAttribute){for(let _e=0;_e<H.locationSize;_e++)p(H.location+_e,Y.meshPerAttribute);D.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let _e=0;_e<H.locationSize;_e++)g(H.location+_e);i.bindBuffer(i.ARRAY_BUFFER,z);for(let _e=0;_e<H.locationSize;_e++)y(H.location+_e,Se/H.locationSize,me,X,Se*we,Se/H.locationSize*_e*we,Fe)}}else if(G!==void 0){let X=G[$];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(H.location,X);break;case 3:i.vertexAttrib3fv(H.location,X);break;case 4:i.vertexAttrib4fv(H.location,X);break;default:i.vertexAttrib1fv(H.location,X)}}}}_()}function T(){I();for(let D in n){let O=n[D];for(let q in O){let F=O[q];for(let B in F){let k=F[B];for(let G in k)u(k[G].object),delete k[G];delete F[B]}}delete n[D]}}function A(D){if(n[D.id]===void 0)return;let O=n[D.id];for(let q in O){let F=O[q];for(let B in F){let k=F[B];for(let G in k)u(k[G].object),delete k[G];delete F[B]}}delete n[D.id]}function x(D){for(let O in n){let q=n[O];for(let F in q){let B=q[F];if(B[D.id]===void 0)continue;let k=B[D.id];for(let G in k)u(k[G].object),delete k[G];delete B[D.id]}}}function M(D){for(let O in n){let q=n[O],F=D.isInstancedMesh===!0?D.id:0,B=q[F];if(B!==void 0){for(let k in B){let G=B[k];for(let $ in G)u(G[$].object),delete G[$];delete B[k]}delete q[F],Object.keys(q).length===0&&delete n[O]}}}function I(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:b,enableAttribute:g,disableUnusedAttributes:_}}function Fb(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let d=0;for(let f=0;f<u;f++)d+=l[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Nb(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Gn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Tn&&x!==xn&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(We("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:b,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,maxSamples:T,samples:A}}function Ub(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Yn,o=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let m=h.clippingPlanes,b=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):l();else{let _=r?0:n,y=_*4,v=p.clippingState||null;c.value=v,v=u(m,d,y,f);for(let T=0;T!==y;++T)v[T]=t[T];p.clippingState=v,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,m){let b=h!==null?h.length:0,g=null;if(b!==0){if(g=c.value,m!==!0||g===null){let p=f+b*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,v=f;y!==b;++y,v+=4)a.copy(h[y]).applyMatrix4(_,o),a.normal.toArray(g,v),g[v+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}var Xa=class extends Cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new la(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new di(5,5,5),r=new Gt({name:"CubemapFromEquirect",uniforms:Is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:As});r.uniforms.tEquirect.value=t;let a=new Tt(s,r),o=t.minFilter;return t.minFilter===zn&&(t.minFilter=kt),new yr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},qf=256,Ob=3,Bb=20,pp=256,mp=16,kb=3,zb=new L,Gb=new De,Pr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new yr(1,10,null),this._boxMesh=new Tt(new di(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=zb}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,b=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,b===null&&(e.background=c.getClearColor(Gb));let g=new yr(n,s,u);return g.position.copy(o),g.update(c,e),c.autoClear=h,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=m,e.background=b,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(qf,Zu(e))}_fromTexture(e,t){e.mapping===Es||e.mapping===Tr?this._setSize(e.image.length===0?qf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Xf(e,!1,!1),n=Math.log2(e)-Ob;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Es||e.mapping===Tr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=jf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Hb(),this._integrationMaterial=Vb());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/mp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-kb)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(pp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Wb());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Xf(i,e,t){return new Xa(i,{minFilter:zn,generateMipmaps:e,type:ei,colorSpace:mn,depthBuffer:t})}function ja(i,e,t){return new Gt({name:i,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:Kt,blending:As,depthTest:!1,depthWrite:!1})}function Hb(){return ja("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pp}u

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
	`)}function Vb(){return ja("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mp}},`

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
	`)}function Wb(){return ja("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Bb}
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
	`)}function jf(){return ja("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Kf(){return ja("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function qb(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===_c||f===vc)if(e.has(d)){let m=e.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let b=new Xa(m.height);return b.fromEquirectangularTexture(i,d),e.set(d,b),d.addEventListener("dispose",l),o(b.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===_c||f===vc,b=f===Es||f===Tr;if(m||b){let g=t.get(d),p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Pr(i)),g=m?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let _=d.image;return m&&_&&_.height>0||b&&_&&c(_)?(n===null&&(n=new Pr(i)),g=m?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function o(d,f){return f===_c?d.mapping=Es:f===vc&&(d.mapping=Tr),d}function c(d){let f=0,m=6;for(let b=0;b<m;b++)d[b]!==void 0&&f++;return f===m}function l(d){let f=d.target;f.removeEventListener("dispose",l);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Xb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&hs("WebGLRenderer: "+n+" extension not supported."),s}}}function jb(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let b=r.get(m);b&&(e.remove(b),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function u(m){let b=m.attributes;for(let g in b)e.update(b[g],i.ARRAY_BUFFER)}function h(m){let b=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let _=b!==null?b.array.length:g.array.length/3-1,y=g.count>=65535?sa:ia,v=new y(Math.ceil(_/3)*6,1),T=v.array;if(b!==null){let x=b.array;p=b.version;for(let M=0,I=0;M<_;M+=3){let C=x[M+0],D=x[M+1],O=x[M+2];T[I++]=C,T[I++]=D,T[I++]=D,T[I++]=O,T[I++]=O,T[I++]=C}}else{p=g.version;for(let x=0,M=0;x<_;x+=3){let I=x+0,C=x+1,D=x+2;T[M++]=I,T[M++]=C,T[M++]=C,T[M++]=D,T[M++]=D,T[M++]=I}}v.version=p;let A=r.get(m);A&&e.remove(A),r.set(m,v)}function d(m){let b=r.get(m);if(b){let g=m.index;g!==null&&b.version<g.version&&h(m)}else h(m);return r.get(m)}function f(){for(let m in s){let b=s[m].deref();b!==void 0&&c(b)}}return{get:l,update:u,getWireframeAttribute:d,dispose:f}}function Kb(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,d){i.drawElements(n,d,r,h*a),t.update(d,n,1)}function l(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*a,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let b=0;for(let g=0;g<f;g++)b+=d[g];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Jb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Yb(i,e,t){let n=new WeakMap,s=new St;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let I=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;f===!0&&(y=1),m===!0&&(y=2),b===!0&&(y=3);let v=o.attributes.position.count*y,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let A=new Float32Array(v*T*4*h),x=new ta(A,v,T,h);x.type=xn,x.needsUpdate=!0;let M=y*4;for(let C=0;C<h;C++){let D=g[C],O=p[C],q=_[C],F=v*T*4*C;for(let B=0;B<D.count;B++){let k=B*M;f===!0&&(s.fromBufferAttribute(D,B),A[F+k+0]=s.x,A[F+k+1]=s.y,A[F+k+2]=s.z,A[F+k+3]=0),m===!0&&(s.fromBufferAttribute(O,B),A[F+k+4]=s.x,A[F+k+5]=s.y,A[F+k+6]=s.z,A[F+k+7]=0),b===!0&&(s.fromBufferAttribute(q,B),A[F+k+8]=s.x,A[F+k+9]=s.y,A[F+k+10]=s.z,A[F+k+11]=q.itemSize===4?s.w:1)}}d={count:h,texture:x,size:new ce(v,T)},n.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<l.length;b++)f+=l[b];let m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Zb(i,e,t,n,s){let r=new WeakMap;function a(l){let u=s.render.frame,h=l.geometry,d=e.get(l,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var $b={[Pu]:"LINEAR_TONE_MAPPING",[Lu]:"REINHARD_TONE_MAPPING",[Du]:"CINEON_TONE_MAPPING",[Fu]:"ACES_FILMIC_TONE_MAPPING",[Uu]:"AGX_TONE_MAPPING",[Na]:"NEUTRAL_TONE_MAPPING",[Nu]:"CUSTOM_TONE_MAPPING"};function Qb(i,e,t,n,s,r){let a=new Cn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new ht;u.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ke([0,2,0,0,2,0],2));let h=new ac({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Tt(u,h),f=new ys(-1,1,1,-1,0,1),m=null,b=null,g=!1,p,_=null,y=[],v=!1;this.setSize=function(T,A){a.setSize(T,A),o!==null&&o.setSize(T,A),c!==null&&c.setSize(T,A);for(let x=0;x<y.length;x++){let M=y[x];M.setSize&&M.setSize(T,A)}},this.setEffects=function(T){y=T,v=y.length>0&&y[0].isRenderPass===!0;let A=a.width,x=a.height;y.length>0&&o===null&&(o=new Cn(A,x,{type:ei,depthBuffer:!1,stencilBuffer:!1}),c=new Cn(A,x,{type:ei,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&y.some(I=>I.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&l===null&&(l=new Di(A,x),r===!0&&(l.format=ki,l.type=Cs)),a.dispose(),a.depthTexture=M?l:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let I=0;I<y.length;I++){let C=y[I];C.setSize&&C.setSize(A,x),M&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(T,A){if(g||T.toneMapping===bi&&y.length===0)return!1;if(_=A,A!==null){let x=A.width,M=A.height;(a.width!==x||a.height!==M)&&this.setSize(x,M)}return v===!1&&T.setRenderTarget(a),p=T.toneMapping,T.toneMapping=bi,!0},this.hasRenderPass=function(){return v},this.end=function(T,A){T.toneMapping=p,g=!0;let x=a,M=o;for(let I=0;I<y.length;I++){let C=y[I];C.enabled!==!1&&(C.render(T,M,x,A),C.needsSwap!==!1&&(x=M,M=M===o?c:o))}if(m!==T.outputColorSpace||b!==T.toneMapping){m=T.outputColorSpace,b=T.toneMapping,h.defines={},lt.getTransfer(m)===Mt&&(h.defines.SRGB_TRANSFER="");let I=$b[b];I&&(h.defines[I]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(_),T.render(d,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var gp=new zt,bp=new Di(1,1),xp=new ua(1),_p=new ta,vp=new Zo,yp=new la,Jf=[],Yf=[],Zf=new Float32Array(16),$f=new Float32Array(9),Qf=new Float32Array(4);function Lr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Jf[s];if(r===void 0&&(r=new Float32Array(s),Jf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ll(i,e){let t=Yf[e];t===void 0&&(t=new Int32Array(e),Yf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ex(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2fv(this.addr,e),Yt(t,e)}}function nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;i.uniform3fv(this.addr,e),Yt(t,e)}}function ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4fv(this.addr,e),Yt(t,e)}}function sx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(Jt(t,n))return;Qf.set(n),i.uniformMatrix2fv(this.addr,!1,Qf),Yt(t,n)}}function rx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(Jt(t,n))return;$f.set(n),i.uniformMatrix3fv(this.addr,!1,$f),Yt(t,n)}}function ax(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(Jt(t,n))return;Zf.set(n),i.uniformMatrix4fv(this.addr,!1,Zf),Yt(t,n)}}function ox(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2iv(this.addr,e),Yt(t,e)}}function lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3iv(this.addr,e),Yt(t,e)}}function ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4iv(this.addr,e),Yt(t,e)}}function hx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2uiv(this.addr,e),Yt(t,e)}}function fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3uiv(this.addr,e),Yt(t,e)}}function px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4uiv(this.addr,e),Yt(t,e)}}function ul(i){return i.version===0&&(i.compareFunction=ju,i.needsUpdate=!0),i}function mx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ul(bp):r=gp,t.setTexture2D(e||r,s)}function gx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||vp,s)}function bx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ul(xp):r=yp,t.setTextureCube(e||r,s)}function xx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||_p,s)}function _x(i){switch(i){case 5126:return ex;case 35664:return tx;case 35665:return nx;case 35666:return ix;case 35674:return sx;case 35675:return rx;case 35676:return ax;case 5124:case 35670:return ox;case 35667:case 35671:return cx;case 35668:case 35672:return lx;case 35669:case 35673:return ux;case 5125:return hx;case 36294:return dx;case 36295:return fx;case 36296:return px;case 35678:case 36198:case 36298:case 36306:case 35682:return mx;case 35679:case 36299:case 36307:return gx;case 35680:case 36300:case 36308:case 36293:return bx;case 36289:case 36303:case 36311:case 36292:return xx}}function vx(i,e){i.uniform1fv(this.addr,e)}function yx(i,e){let t=Lr(e,this.size,2);i.uniform2fv(this.addr,t)}function Sx(i,e){let t=Lr(e,this.size,3);i.uniform3fv(this.addr,t)}function Mx(i,e){let t=Lr(e,this.size,4);i.uniform4fv(this.addr,t)}function Tx(i,e){let t=Lr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ax(i,e){let t=Lr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function wx(i,e){let t=Lr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ex(i,e){i.uniform1iv(this.addr,e)}function Rx(i,e){i.uniform2iv(this.addr,e)}function Cx(i,e){i.uniform3iv(this.addr,e)}function Ix(i,e){i.uniform4iv(this.addr,e)}function Px(i,e){i.uniform1uiv(this.addr,e)}function Lx(i,e){i.uniform2uiv(this.addr,e)}function Dx(i,e){i.uniform3uiv(this.addr,e)}function Fx(i,e){i.uniform4uiv(this.addr,e)}function Nx(i,e,t){let n=this.cache,s=e.length,r=ll(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ul(bp):a=gp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Ux(i,e,t){let n=this.cache,s=e.length,r=ll(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||vp,r[a])}function Ox(i,e,t){let n=this.cache,s=e.length,r=ll(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ul(xp):a=yp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Bx(i,e,t){let n=this.cache,s=e.length,r=ll(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||_p,r[a])}function kx(i){switch(i){case 5126:return vx;case 35664:return yx;case 35665:return Sx;case 35666:return Mx;case 35674:return Tx;case 35675:return Ax;case 35676:return wx;case 5124:case 35670:return Ex;case 35667:case 35671:return Rx;case 35668:case 35672:return Cx;case 35669:case 35673:return Ix;case 5125:return Px;case 36294:return Lx;case 36295:return Dx;case 36296:return Fx;case 35678:case 36198:case 36298:case 36306:case 35682:return Nx;case 35679:case 36299:case 36307:return Ux;case 35680:case 36300:case 36308:case 36293:return Ox;case 36289:case 36303:case 36311:case 36292:return Bx}}var oh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=_x(t.type)}},ch=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=kx(t.type)}},lh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},rh=/(\w+)(\])?(\[|\.)?/g;function ep(i,e){i.seq.push(e),i.map[e.id]=e}function zx(i,e,t){let n=i.name,s=n.length;for(rh.lastIndex=0;;){let r=rh.exec(n),a=rh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){ep(t,l===void 0?new oh(o,i,e):new ch(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new lh(o),ep(t,h)),t=h}}}var Ir=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);zx(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function tp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Gx=37297,Hx=0;function Vx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var np=new tt;function Wx(i){lt._getMatrix(np,lt.workingColorSpace,i);let e=`mat3( ${np.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case Qr:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ip(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Vx(i.getShaderSource(e),o)}else return r}function qx(i,e){let t=Wx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Xx={[Pu]:"Linear",[Lu]:"Reinhard",[Du]:"Cineon",[Fu]:"ACESFilmic",[Uu]:"AgX",[Na]:"Neutral",[Nu]:"Custom"};function jx(i,e){let t=Xx[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ol=new L;function Kx(){lt.getLuminanceCoefficients(ol);let i=ol.x.toFixed(4),e=ol.y.toFixed(4),t=ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qa).join(`
`)}function Yx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Zx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function qa(i){return i!==""}function sp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function rp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var $x=/^[ \t]*#include +<([\w\d./]+)>/gm;function uh(i){return i.replace($x,Qx)}function Qx(i,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return uh(t)}var e_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ap(i){return i.replace(e_,t_)}function t_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function op(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var n_={[Ts]:"SHADOWMAP_TYPE_PCF",[Sr]:"SHADOWMAP_TYPE_VSM"};function i_(i){return n_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var s_={[Tr]:"ENVMAP_MODE_REFRACTION"};function r_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":s_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var a_={[xc]:"ENVMAP_BLENDING_MULTIPLY",[yf]:"ENVMAP_BLENDING_MIX",[Sf]:"ENVMAP_BLENDING_ADD"};function o_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":a_[i.combine]||"ENVMAP_BLENDING_NONE"}function c_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=i_(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=r_(t),h=o_(t),d=Jx(t),f=Yx(r),m=s.createProgram(),b,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(qa).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(qa).join(`
`),g.length>0&&(g+=`
`)):(b=[op(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qa).join(`
`),g=[op(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?ot.tonemapping_pars_fragment:"",t.toneMapping!==bi?jx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,qx("linearToOutputTexel",t.outputColorSpace),Kx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qa).join(`
`)),a=uh(a),a=sp(a,t),a=rp(a,t),o=uh(o),o=sp(o,t),o=rp(o,t),a=ap(a),o=ap(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",t.glslVersion===Ju?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ju?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=p+b+a,y=p+g+o,v=tp(s,s.VERTEX_SHADER,_),T=tp(s,s.FRAGMENT_SHADER,y);s.attachShader(m,v),s.attachShader(m,T),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function A(C){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(m)||"",O=s.getShaderInfoLog(v)||"",q=s.getShaderInfoLog(T)||"",F=D.trim(),B=O.trim(),k=q.trim(),G=!0,$=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,v,T);else{let H=ip(s,v,"vertex"),Y=ip(s,T,"fragment");Je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+F+`
`+H+`
`+Y)}else F!==""?We("WebGLProgram: Program Info Log:",F):(B===""||k==="")&&($=!1);$&&(C.diagnostics={runnable:G,programLog:F,vertexShader:{log:B,prefix:b},fragmentShader:{log:k,prefix:g}})}s.deleteShader(v),s.deleteShader(T),x=new Ir(s,m),M=Zx(s,m)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,Gx)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Hx++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=T,this}var l_=0,hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new dh(e),t.set(e,n)),n}},dh=class{constructor(e){this.id=l_++,this.code=e,this.usedTimes=0}};function u_(i){return i===ns||i===za||i===Ga}function h_(i,e,t,n,s,r){let a=new na,o=new hh,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,M,I,C,D,O){let q=C.fog,F=D.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=e.get(x.envMap||B,k),$=d[x.type],H=n.precision;x.precision!==null&&(H=n.getMaxPrecision(x.precision),H!==x.precision&&We("WebGLProgram.getParameters:",x.precision,"not supported, using",H,"instead."));let Y=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,X=Y!==void 0?Y.length:0,Se=0;F.morphAttributes.position!==void 0&&(Se=1),F.morphAttributes.normal!==void 0&&(Se=2),F.morphAttributes.color!==void 0&&(Se=3);let ge,z,me,we;if($){let Ee=_i[$];ge=Ee.vertexShader,z=Ee.fragmentShader}else{ge=x.vertexShader,z=x.fragmentShader;let Ee=o.getVertexShaderStage(x),vt=o.getFragmentShaderStage(x);o.update(x,Ee,vt),me=Ee.id,we=vt.id}let Fe=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),He=D.isInstancedMesh===!0,rt=D.isBatchedMesh===!0,qe=!!x.map,Ye=!!x.matcap,Ze=!!G,te=Ze&&G.isPMREMTexture===!0,ue=!!x.aoMap,be=!!x.lightMap,Pe=!!x.bumpMap&&x.wireframe===!1,Me=!!x.normalMap,Qe=!!x.displacementMap,Oe=!!x.emissiveMap,at=!!x.metalnessMap,ct=!!x.roughnessMap,gt=x.anisotropy>0,E=x.clearcoat>0,ne=x.diffuseRoughness>0,se=x.dispersion>0,Ne=x.retroreflectivity>0,re=x.iridescence>0,Ie=x.sheen>0,ae=x.transmission>0,he=gt&&!!x.anisotropyMap,R=E&&!!x.clearcoatMap,S=E&&!!x.clearcoatNormalMap,U=E&&!!x.clearcoatRoughnessMap,ie=ne&&!!x.diffuseRoughnessMap,Q=re&&!!x.iridescenceMap,fe=re&&!!x.iridescenceThicknessMap,le=Ie&&!!x.sheenColorMap,K=Ie&&!!x.sheenRoughnessMap,Z=!!x.specularMap,pe=!!x.specularColorMap,P=!!x.specularIntensityMap,ee=ae&&!!x.transmissionMap,j=ae&&!!x.thicknessMap,de=!!x.gradientMap,xe=!!x.alphaMap,ve=x.alphaTest>0,ke=!!x.alphaHash,nt=!!x.extensions,oe=bi;x.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(oe=i.toneMapping);let Ue=te?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,et={shaderID:$,shaderType:x.type,shaderName:x.name,vertexShader:ge,fragmentShader:z,defines:x.defines,customVertexShaderID:me,customFragmentShaderID:we,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:H,batching:rt,batchingColor:rt&&D._colorsTexture!==null,instancing:He,instancingColor:He&&D.instanceColor!==null,instancingMorph:He&&D.morphTexture!==null,outputColorSpace:Fe===null?i.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:qe,matcap:Ye,envMap:Ze,envMapMode:Ze&&G.mapping,envMapPMREM:te,envMapMaxLod:te?Ue.length-1:null,envMapSize:te?Ue[0].width:null,aoMap:ue,lightMap:be,bumpMap:Pe,normalMap:Me,displacementMap:Qe,emissiveMap:Oe,normalMapObjectSpace:Me&&x.normalMapType===wf,normalMapTangentSpace:Me&&x.normalMapType===Va,packedNormalMap:Me&&x.normalMapType===Va&&u_(x.normalMap.format),metalnessMap:at,roughnessMap:ct,anisotropy:gt,anisotropyMap:he,clearcoat:E,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:U,diffuseRoughness:ne,diffuseRoughnessMap:ie,dispersion:se,retroreflection:Ne,iridescence:re,iridescenceMap:Q,iridescenceThicknessMap:fe,sheen:Ie,sheenColorMap:le,sheenRoughnessMap:K,specularMap:Z,specularColorMap:pe,specularIntensityMap:P,transmission:ae,transmissionMap:ee,thicknessMap:j,gradientMap:de,opaque:x.transparent===!1&&x.blending===Mr&&x.alphaToCoverage===!1,alphaMap:xe,alphaTest:ve,alphaHash:ke,combine:x.combine,mapUv:qe&&f(x.map.channel),aoMapUv:ue&&f(x.aoMap.channel),lightMapUv:be&&f(x.lightMap.channel),bumpMapUv:Pe&&f(x.bumpMap.channel),normalMapUv:Me&&f(x.normalMap.channel),displacementMapUv:Qe&&f(x.displacementMap.channel),emissiveMapUv:Oe&&f(x.emissiveMap.channel),metalnessMapUv:at&&f(x.metalnessMap.channel),roughnessMapUv:ct&&f(x.roughnessMap.channel),anisotropyMapUv:he&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:le&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(x.sheenRoughnessMap.channel),specularMapUv:Z&&f(x.specularMap.channel),specularColorMapUv:pe&&f(x.specularColorMap.channel),specularIntensityMapUv:P&&f(x.specularIntensityMap.channel),transmissionMapUv:ee&&f(x.transmissionMap.channel),thicknessMapUv:j&&f(x.thicknessMap.channel),alphaMapUv:xe&&f(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Me||gt),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!F.attributes.uv&&(qe||xe),fog:!!q,useFog:x.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&Me===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:_e,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:Se,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:O.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:qe&&x.map.isVideoTexture===!0&&lt.getTransfer(x.map.colorSpace)===Mt,decodeVideoTextureEmissive:Oe&&x.emissiveMap.isVideoTexture===!0&&lt.getTransfer(x.emissiveMap.colorSpace)===Mt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===At,flipSided:x.side===Kt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:nt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&x.extensions.multiDraw===!0||rt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return et.vertexUv1s=c.has(1),et.vertexUv2s=c.has(2),et.vertexUv3s=c.has(3),c.clear(),et}function b(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)M.push(I),M.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(g(M,x),p(M,x),M.push(i.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function g(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function p(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let M=d[x.type],I;if(M){let C=_i[M];I=Hf.clone(C.uniforms)}else I=x.uniforms;return I}function y(x,M){let I=u.get(M);return I!==void 0?++I.usedTimes:(I=new c_(i,M,x,s),l.push(I),u.set(M,I)),I}function v(x){if(--x.usedTimes===0){let M=l.indexOf(x);l[M]=l[l.length-1],l.pop(),u.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function A(){o.dispose()}return{getParameters:m,getProgramCacheKey:b,getUniforms:_,acquireProgram:y,releaseProgram:v,releaseShaderCache:T,programs:l,dispose:A}}function d_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function f_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function cp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function lp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,b,g,p){let _=i[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:b,renderOrder:d.renderOrder,z:g,group:p},i[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=m,_.materialVariant=a(d),_.groupOrder=b,_.renderOrder=d.renderOrder,_.z=g,_.group=p),e++,_}function c(d,f,m,b,g,p,_){_.reversedDepth===!0&&(g=-g);let y=o(d,f,m,b,g,p);m.transmission>0?n.push(y):m.transparent===!0?s.push(y):t.push(y)}function l(d,f,m,b,g,p){let _=o(d,f,m,b,g,p);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):t.unshift(_)}function u(d,f){t.length>1&&t.sort(d||f_),n.length>1&&n.sort(f||cp),s.length>1&&s.sort(f||cp)}function h(){for(let d=e,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function p_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new lp,i.set(n,[a])):s>=r.length?(a=new lp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function m_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new De};break;case"SpotLight":t={position:new L,direction:new L,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function g_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var b_=0;function x_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function __(i){let e=new m_,t=g_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let s=new L,r=new Xe,a=new Xe;function o(l){let u=0,h=0,d=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let f=0,m=0,b=0,g=0,p=0,_=0,y=0,v=0,T=0,A=0,x=0,M=0,I=0,C=0;l.sort(x_);for(let O=0,q=l.length;O<q;O++){let F=l[O],B=F.color,k=F.intensity,G=F.distance,$=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===ns?$=F.shadow.map.texture:$=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)u+=B.r*k,h+=B.g*k,d+=B.b*k;else if(F.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(F.sh.coefficients[H],k);C++}else if(F.isSunLight){let H=e.get(F);if(H.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let Y=F.shadow,X=t.get(F);X.shadowIntensity=Y.intensity,X.shadowBias=Y.bias,X.shadowNormalBias=Y.normalBias,X.shadowRadius=Y.radius,X.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[m]=X,n.sunShadowMap[m]=$;let Se=Y.getViewportCount();for(let ge=0;ge<Se;ge++)n.sunShadowMatrix[b+ge]=Y.getMatrix(ge),n.sunShadowCascade[b+ge]=Y._cascadeData[ge];b+=Se,m++}n.sun[f]=H,f++}else if(F.isDirectionalLight){let H=e.get(F);if(H.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let Y=F.shadow,X=t.get(F);X.shadowIntensity=Y.intensity,X.shadowBias=Y.bias,X.shadowNormalBias=Y.normalBias,X.shadowRadius=Y.radius,X.shadowMapSize=Y.mapSize,n.directionalShadow[g]=X,n.directionalShadowMap[g]=$,n.directionalShadowMatrix[g]=F.shadow.matrix,T++}n.directional[g]=H,g++}else if(F.isSpotLight){let H=e.get(F);H.position.setFromMatrixPosition(F.matrixWorld),H.color.copy(B).multiplyScalar(k),H.distance=G,H.coneCos=Math.cos(F.angle),H.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),H.decay=F.decay,n.spot[_]=H;let Y=F.shadow;if(F.map&&(n.spotLightMap[M]=F.map,M++,Y.updateMatrices(F),F.castShadow&&I++),n.spotLightMatrix[_]=Y.matrix,F.castShadow){let X=t.get(F);X.shadowIntensity=Y.intensity,X.shadowBias=Y.bias,X.shadowNormalBias=Y.normalBias,X.shadowRadius=Y.radius,X.shadowMapSize=Y.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=$,x++}_++}else if(F.isRectAreaLight){let H=e.get(F);H.color.copy(B).multiplyScalar(k),H.halfWidth.set(F.width*.5,0,0),H.halfHeight.set(0,F.height*.5,0),n.rectArea[y]=H,y++}else if(F.isPointLight){let H=e.get(F);if(H.color.copy(F.color).multiplyScalar(F.intensity),H.distance=F.distance,H.decay=F.decay,F.castShadow){let Y=F.shadow,X=t.get(F);X.shadowIntensity=Y.intensity,X.shadowBias=Y.bias,X.shadowNormalBias=Y.normalBias,X.shadowRadius=Y.radius,X.shadowMapSize=Y.mapSize,X.shadowCameraNear=Y.camera.near,X.shadowCameraFar=Y.camera.far,n.pointShadow[p]=X,n.pointShadowMap[p]=$,n.pointShadowMatrix[p]=F.shadow.matrix,A++}n.point[p]=H,p++}else if(F.isHemisphereLight){let H=e.get(F);H.skyColor.copy(F.color).multiplyScalar(k),H.groundColor.copy(F.groundColor).multiplyScalar(k),n.hemi[v]=H,v++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let D=n.hash;(D.sunLength!==f||D.directionalLength!==g||D.pointLength!==p||D.spotLength!==_||D.rectAreaLength!==y||D.hemiLength!==v||D.numSunShadows!==m||D.numDirectionalShadows!==T||D.numPointShadows!==A||D.numSpotShadows!==x||D.numSpotMaps!==M||D.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=g,n.spot.length=_,n.rectArea.length=y,n.point.length=p,n.hemi.length=v,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-I,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=C,D.sunLength=f,D.directionalLength=g,D.pointLength=p,D.spotLength=_,D.rectAreaLength=y,D.hemiLength=v,D.numSunShadows=m,D.numDirectionalShadows=T,D.numPointShadows=A,D.numSpotShadows=x,D.numSpotMaps=M,D.numLightProbes=C,n.version=b_++)}function c(l,u){let h=0,d=0,f=0,m=0,b=0,g=0,p=u.matrixWorldInverse;for(let _=0,y=l.length;_<y;_++){let v=l[_];if(v.isSunLight){let T=n.sun[h];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(p),h++}else if(v.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),d++}else if(v.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),m++}else if(v.isRectAreaLight){let T=n.rectArea[b];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),b++}else if(v.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(p),g++}}}return{setup:o,setupView:c,state:n}}function up(i){let e=new __(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function c(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function v_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new up(i),e.set(s,[o])):r>=a.length?(o=new up(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var y_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S_=`uniform sampler2D shadow_pass;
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
}`,M_=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],T_=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],hp=new Xe,Wa=new L,ah=new L;function A_(i,e,t){let n=new Qi,s=new ce,r=new ce,a=new St,o=new br,c=new oc,l={},u=t.maxTextureSize,h={[gi]:Kt,[Kt]:gi,[At]:At},d=new Gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:y_,fragmentShader:S_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new ht;m.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Tt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ts;let p=this.type;this.render=function(A,x,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===sf&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ts);let I=i.getRenderTarget(),C=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),O=i.state;O.setBlending(As),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let q=p!==this.type;q&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(B=>B.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,B=A.length;F<B;F++){let k=A[F],G=k.shadow;if(G===void 0){We("WebGLShadowMap:",k,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let $=G.getFrameExtents();s.multiply($),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/$.x),s.x=r.x*$.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/$.y),s.y=r.y*$.y,G.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=H,G.map===null||q===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Sr){if(k.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Cn(s.x,s.y,{format:ns,type:ei,minFilter:kt,magFilter:kt,generateMipmaps:!1}),G.map.texture.name=k.name+".shadowMap",G.map.depthTexture=new Di(s.x,s.y,xn),G.map.depthTexture.name=k.name+".shadowMapDepth",G.map.depthTexture.format=Li,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Nt,G.map.depthTexture.magFilter=Nt}else k.isPointLight?(G.map=new Xa(s.x),G.map.depthTexture=new ua(s.x,Qn)):(G.map=new Cn(s.x,s.y),G.map.depthTexture=new Di(s.x,s.y,Qn)),G.map.depthTexture.name=k.name+".shadowMap",G.map.depthTexture.format=Li,this.type===Ts?(G.map.depthTexture.compareFunction=H?Xu:qu,G.map.depthTexture.minFilter=kt,G.map.depthTexture.magFilter=kt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Nt,G.map.depthTexture.magFilter=Nt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let Y=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();k.isPointLight!==!0&&G.updateMatrices(k,M);let X=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:M.layers;for(let Se=0;Se<Y;Se++){let ge=G.getCamera(Se);if(k.isPointLight){let z=G.camera,me=G.matrix,we=k.distance||z.far;we!==z.far&&(z.far=we,z.updateProjectionMatrix()),Wa.setFromMatrixPosition(k.matrixWorld),z.position.copy(Wa),ah.copy(z.position),ah.add(M_[Se]),z.up.copy(T_[Se]),z.lookAt(ah),z.updateMatrixWorld(),me.makeTranslation(-Wa.x,-Wa.y,-Wa.z),hp.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),G._frustum.setFromProjectionMatrix(hp,z.coordinateSystem,z.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,Se),i.clear();else{Se===0&&(i.setRenderTarget(G.map),i.clear());let z=G.getViewport(Se);a.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),O.viewport(a)}n=G.getFrustum(Se),v(x,M,ge,k,X,this.type)}G.isPointLightShadow!==!0&&this.type===Sr&&_(G,M),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(I,C,D)};function _(A,x){let M=e.update(b);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new Cn(s.x,s.y,{format:ns,type:ei}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(x,null,M,d,b,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(x,null,M,f,b,null)}function y(A,x,M,I){let C=null,D=M.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)C=D;else if(C=M.isPointLight===!0?c:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=C.uuid,q=x.uuid,F=l[O];F===void 0&&(F={},l[O]=F);let B=F[q];B===void 0&&(B=C.clone(),F[q]=B,x.addEventListener("dispose",T)),C=B}if(C.visible=x.visible,C.wireframe=x.wireframe,I===Sr?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:h[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let O=i.properties.get(C);O.light=M}return C}function v(A,x,M,I,C,D){if(A.visible===!1)return;if(A.layers.test(C)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&D===Sr)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,A.matrixWorld);let F=e.update(A),B=A.material;if(Array.isArray(B)){let k=F.groups;for(let G=0,$=k.length;G<$;G++){let H=k[G],Y=B[H.materialIndex];if(Y&&Y.visible){let X=y(A,Y,I,D);A.onBeforeShadow(i,A,x,M,F,X,H),i.renderBufferDirect(M,null,F,X,A,H),A.onAfterShadow(i,A,x,M,F,X,H)}}}else if(B.visible){let k=y(A,B,I,D);A.onBeforeShadow(i,A,x,M,F,k,null),i.renderBufferDirect(M,null,F,k,A,null),A.onAfterShadow(i,A,x,M,F,k,null)}}let q=A.children;for(let F=0,B=q.length;F<B;F++)v(q[F],x,M,I,C,D)}function T(A){A.target.removeEventListener("dispose",T);for(let M in l){let I=l[M],C=A.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function w_(i,e){function t(){let P=!1,ee=new St,j=null,de=new St(0,0,0,0);return{setMask:function(xe){j!==xe&&!P&&(i.colorMask(xe,xe,xe,xe),j=xe)},setLocked:function(xe){P=xe},setClear:function(xe,ve,ke,nt,oe){oe===!0&&(xe*=nt,ve*=nt,ke*=nt),ee.set(xe,ve,ke,nt),de.equals(ee)===!1&&(i.clearColor(xe,ve,ke,nt),de.copy(ee))},reset:function(){P=!1,j=null,de.set(-1,0,0,0)}}}function n(){let P=!1,ee=!1,j=null,de=null,xe=null;return{setReversed:function(ve){if(ee!==ve){let ke=e.get("EXT_clip_control");ve?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),ee=ve;let nt=xe;xe=null,this.setClear(nt)}},getReversed:function(){return ee},setTest:function(ve){ve?_e(i.DEPTH_TEST):He(i.DEPTH_TEST)},setMask:function(ve){j!==ve&&!P&&(i.depthMask(ve),j=ve)},setFunc:function(ve){if(ee&&(ve=Uf[ve]),de!==ve){switch(ve){case Ho:i.depthFunc(i.NEVER);break;case Vo:i.depthFunc(i.ALWAYS);break;case Wo:i.depthFunc(i.LESS);break;case tr:i.depthFunc(i.LEQUAL);break;case qo:i.depthFunc(i.EQUAL);break;case Xo:i.depthFunc(i.GEQUAL);break;case jo:i.depthFunc(i.GREATER);break;case Ko:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=ve}},setLocked:function(ve){P=ve},setClear:function(ve){xe!==ve&&(xe=ve,ee&&(ve=1-ve),i.clearDepth(ve))},reset:function(){P=!1,j=null,de=null,xe=null,ee=!1}}}function s(){let P=!1,ee=null,j=null,de=null,xe=null,ve=null,ke=null,nt=null,oe=null;return{setTest:function(Ue){P||(Ue?_e(i.STENCIL_TEST):He(i.STENCIL_TEST))},setMask:function(Ue){ee!==Ue&&!P&&(i.stencilMask(Ue),ee=Ue)},setFunc:function(Ue,et,Ee){(j!==Ue||de!==et||xe!==Ee)&&(i.stencilFunc(Ue,et,Ee),j=Ue,de=et,xe=Ee)},setOp:function(Ue,et,Ee){(ve!==Ue||ke!==et||nt!==Ee)&&(i.stencilOp(Ue,et,Ee),ve=Ue,ke=et,nt=Ee)},setLocked:function(Ue){P=Ue},setClear:function(Ue){oe!==Ue&&(i.clearStencil(Ue),oe=Ue)},reset:function(){P=!1,ee=null,j=null,de=null,xe=null,ve=null,ke=null,nt=null,oe=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,u={},h={},d={},f=new WeakMap,m=[],b=null,g=!1,p=null,_=null,y=null,v=null,T=null,A=null,x=null,M=new De(0,0,0),I=0,C=!1,D=null,O=null,q=null,F=null,B=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,$=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=$>=1):H.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=$>=2);let Y=null,X={},Se=i.getParameter(i.SCISSOR_BOX),ge=i.getParameter(i.VIEWPORT),z=new St().fromArray(Se),me=new St().fromArray(ge);function we(P,ee,j,de){let xe=new Uint8Array(4),ve=i.createTexture();i.bindTexture(P,ve),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<j;ke++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(ee+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return ve}let Fe={};Fe[i.TEXTURE_2D]=we(i.TEXTURE_2D,i.TEXTURE_2D,1),Fe[i.TEXTURE_CUBE_MAP]=we(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[i.TEXTURE_2D_ARRAY]=we(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Fe[i.TEXTURE_3D]=we(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(i.DEPTH_TEST),a.setFunc(tr),Pe(!1),Me(wu),_e(i.CULL_FACE),ue(As);function _e(P){u[P]!==!0&&(i.enable(P),u[P]=!0)}function He(P){u[P]!==!1&&(i.disable(P),u[P]=!1)}function rt(P,ee){return d[P]!==ee?(i.bindFramebuffer(P,ee),d[P]=ee,P===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ee),P===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ee),!0):!1}function qe(P,ee){let j=m,de=!1;if(P){j=f.get(ee),j===void 0&&(j=[],f.set(ee,j));let xe=P.textures;if(j.length!==xe.length||j[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,ke=xe.length;ve<ke;ve++)j[ve]=i.COLOR_ATTACHMENT0+ve;j.length=xe.length,de=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,de=!0);de&&i.drawBuffers(j)}function Ye(P){return b!==P?(i.useProgram(P),b=P,!0):!1}let Ze={[ws]:i.FUNC_ADD,[rf]:i.FUNC_SUBTRACT,[af]:i.FUNC_REVERSE_SUBTRACT};Ze[of]=i.MIN,Ze[cf]=i.MAX;let te={[lf]:i.ZERO,[bc]:i.ONE,[uf]:i.SRC_COLOR,[Iu]:i.SRC_ALPHA,[gf]:i.SRC_ALPHA_SATURATE,[pf]:i.DST_COLOR,[df]:i.DST_ALPHA,[hf]:i.ONE_MINUS_SRC_COLOR,[Fa]:i.ONE_MINUS_SRC_ALPHA,[mf]:i.ONE_MINUS_DST_COLOR,[ff]:i.ONE_MINUS_DST_ALPHA,[bf]:i.CONSTANT_COLOR,[xf]:i.ONE_MINUS_CONSTANT_COLOR,[_f]:i.CONSTANT_ALPHA,[vf]:i.ONE_MINUS_CONSTANT_ALPHA};function ue(P,ee,j,de,xe,ve,ke,nt,oe,Ue){if(P===As){g===!0&&(He(i.BLEND),g=!1);return}if(g===!1&&(_e(i.BLEND),g=!0),P!==gc){if(P!==p||Ue!==C){if((_!==ws||T!==ws)&&(i.blendEquation(i.FUNC_ADD),_=ws,T=ws),Ue)switch(P){case Mr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Eu:i.blendFunc(i.ONE,i.ONE);break;case Ru:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Je("WebGLState: Invalid blending: ",P);break}else switch(P){case Mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Eu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ru:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cu:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",P);break}y=null,v=null,A=null,x=null,M.set(0,0,0),I=0,p=P,C=Ue}return}xe=xe||ee,ve=ve||j,ke=ke||de,(ee!==_||xe!==T)&&(i.blendEquationSeparate(Ze[ee],Ze[xe]),_=ee,T=xe),(j!==y||de!==v||ve!==A||ke!==x)&&(i.blendFuncSeparate(te[j],te[de],te[ve],te[ke]),y=j,v=de,A=ve,x=ke),(nt.equals(M)===!1||oe!==I)&&(i.blendColor(nt.r,nt.g,nt.b,oe),M.copy(nt),I=oe),p=P,C=!1}function be(P,ee){P.side===At?He(i.CULL_FACE):_e(i.CULL_FACE);let j=P.side===Kt;ee&&(j=!j),Pe(j),P.blending===Mr&&P.transparent===!1?ue(As):ue(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let de=P.stencilWrite;o.setTest(de),de&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Oe(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?_e(i.SAMPLE_ALPHA_TO_COVERAGE):He(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(P){D!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),D=P)}function Me(P){P!==tf?(_e(i.CULL_FACE),P!==O&&(P===wu?i.cullFace(i.BACK):P===nf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):He(i.CULL_FACE),O=P}function Qe(P){P!==q&&(G&&i.lineWidth(P),q=P)}function Oe(P,ee,j){P?(_e(i.POLYGON_OFFSET_FILL),(F!==ee||B!==j)&&(F=ee,B=j,a.getReversed()&&(ee=-ee,j=-j),i.polygonOffset(ee,j))):He(i.POLYGON_OFFSET_FILL)}function at(P){P?_e(i.SCISSOR_TEST):He(i.SCISSOR_TEST)}function ct(P){P===void 0&&(P=i.TEXTURE0+k-1),Y!==P&&(i.activeTexture(P),Y=P)}function gt(P,ee,j){j===void 0&&(Y===null?j=i.TEXTURE0+k-1:j=Y);let de=X[j];de===void 0&&(de={type:void 0,texture:void 0},X[j]=de),(de.type!==P||de.texture!==ee)&&(Y!==j&&(i.activeTexture(j),Y=j),i.bindTexture(P,ee||Fe[P]),de.type=P,de.texture=ee)}function E(){let P=X[Y];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function ne(){try{i.compressedTexImage2D(...arguments)}catch(P){Je("WebGLState:",P)}}function se(){try{i.compressedTexImage3D(...arguments)}catch(P){Je("WebGLState:",P)}}function Ne(){try{i.texSubImage2D(...arguments)}catch(P){Je("WebGLState:",P)}}function re(){try{i.texSubImage3D(...arguments)}catch(P){Je("WebGLState:",P)}}function Ie(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Je("WebGLState:",P)}}function ae(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Je("WebGLState:",P)}}function he(){try{i.texStorage2D(...arguments)}catch(P){Je("WebGLState:",P)}}function R(){try{i.texStorage3D(...arguments)}catch(P){Je("WebGLState:",P)}}function S(){try{i.texImage2D(...arguments)}catch(P){Je("WebGLState:",P)}}function U(){try{i.texImage3D(...arguments)}catch(P){Je("WebGLState:",P)}}function ie(P){return h[P]!==void 0?h[P]:i.getParameter(P)}function Q(P,ee){h[P]!==ee&&(i.pixelStorei(P,ee),h[P]=ee)}function fe(P){z.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),z.copy(P))}function le(P){me.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),me.copy(P))}function K(P,ee){let j=l.get(ee);j===void 0&&(j=new WeakMap,l.set(ee,j));let de=j.get(P);de===void 0&&(de=i.getUniformBlockIndex(ee,P.name),i.uniformBlockBinding(ee,de,de),j.set(P,de))}function Z(P,ee,j){let xe=l.get(ee).get(P);c[xe]!==j&&(i.bindBufferBase(i.UNIFORM_BUFFER,xe,j),c[xe]=j)}function pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},Y=null,X={},d={},c={},f=new WeakMap,m=[],b=null,g=!1,p=null,_=null,y=null,v=null,T=null,A=null,x=null,M=new De(0,0,0),I=0,C=!1,D=null,O=null,q=null,F=null,B=null,z.set(0,0,i.canvas.width,i.canvas.height),me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_e,disable:He,bindFramebuffer:rt,drawBuffers:qe,useProgram:Ye,setBlending:ue,setMaterial:be,setFlipSided:Pe,setCullFace:Me,setLineWidth:Qe,setPolygonOffset:Oe,setScissorTest:at,activeTexture:ct,bindTexture:gt,unbindTexture:E,compressedTexImage2D:ne,compressedTexImage3D:se,texImage2D:S,texImage3D:U,pixelStorei:Q,getParameter:ie,updateUBOMapping:K,uniformBlockBinding:Z,texStorage2D:he,texStorage3D:R,texSubImage2D:Ne,texSubImage3D:re,compressedTexSubImage2D:Ie,compressedTexSubImage3D:ae,scissor:fe,viewport:le,reset:pe}}function E_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ce,u=new WeakMap,h=new Set,d,f=new WeakMap,m=new Set,b=new FinalizationRegistry(R=>m.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,S){return g?new OffscreenCanvas(R,S):sr("canvas")}function _(R,S,U){let ie=1,Q=he(R);if((Q.width>U||Q.height>U)&&(ie=U/Math.max(Q.width,Q.height)),ie<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let fe=Math.floor(ie*Q.width),le=Math.floor(ie*Q.height);d===void 0&&(d=p(fe,le));let K=S?p(fe,le):d;return K.width=fe,K.height=le,K.getContext("2d").drawImage(R,0,0,fe,le),We("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+fe+"x"+le+")."),K}else return"data"in R&&We("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function y(R){return R.generateMipmaps}function v(R){i.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(R,S,U,ie,Q,fe=!1){if(R!==null){if(i[R]!==void 0)return i[R];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let le;ie&&(le=e.get("EXT_texture_norm16"),le||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=S;if(S===i.RED&&(U===i.FLOAT&&(K=i.R32F),U===i.HALF_FLOAT&&(K=i.R16F),U===i.UNSIGNED_BYTE&&(K=i.R8),U===i.UNSIGNED_SHORT&&le&&(K=le.R16_EXT),U===i.SHORT&&le&&(K=le.R16_SNORM_EXT)),S===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(K=i.R8UI),U===i.UNSIGNED_SHORT&&(K=i.R16UI),U===i.UNSIGNED_INT&&(K=i.R32UI),U===i.BYTE&&(K=i.R8I),U===i.SHORT&&(K=i.R16I),U===i.INT&&(K=i.R32I)),S===i.RG&&(U===i.FLOAT&&(K=i.RG32F),U===i.HALF_FLOAT&&(K=i.RG16F),U===i.UNSIGNED_BYTE&&(K=i.RG8),U===i.UNSIGNED_SHORT&&le&&(K=le.RG16_EXT),U===i.SHORT&&le&&(K=le.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(K=i.RG8UI),U===i.UNSIGNED_SHORT&&(K=i.RG16UI),U===i.UNSIGNED_INT&&(K=i.RG32UI),U===i.BYTE&&(K=i.RG8I),U===i.SHORT&&(K=i.RG16I),U===i.INT&&(K=i.RG32I)),S===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(K=i.RGB8UI),U===i.UNSIGNED_SHORT&&(K=i.RGB16UI),U===i.UNSIGNED_INT&&(K=i.RGB32UI),U===i.BYTE&&(K=i.RGB8I),U===i.SHORT&&(K=i.RGB16I),U===i.INT&&(K=i.RGB32I)),S===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),U===i.UNSIGNED_INT&&(K=i.RGBA32UI),U===i.BYTE&&(K=i.RGBA8I),U===i.SHORT&&(K=i.RGBA16I),U===i.INT&&(K=i.RGBA32I)),S===i.RGB&&(U===i.UNSIGNED_SHORT&&le&&(K=le.RGB16_EXT),U===i.SHORT&&le&&(K=le.RGB16_SNORM_EXT),U===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),S===i.RGBA){let Z=fe?Qr:lt.getTransfer(Q);U===i.FLOAT&&(K=i.RGBA32F),U===i.HALF_FLOAT&&(K=i.RGBA16F),U===i.UNSIGNED_BYTE&&(K=Z===Mt?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT&&le&&(K=le.RGBA16_EXT),U===i.SHORT&&le&&(K=le.RGBA16_SNORM_EXT),U===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function x(R,S){let U;return R?S===null||S===Qn||S===Cs?U=i.DEPTH24_STENCIL8:S===xn?U=i.DEPTH32F_STENCIL8:S===wr&&(U=i.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Qn||S===Cs?U=i.DEPTH_COMPONENT24:S===xn?U=i.DEPTH_COMPONENT32F:S===wr&&(U=i.DEPTH_COMPONENT16),U}function M(R,S){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==Nt&&R.minFilter!==kt?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function I(R){let S=new WeakRef(R);n.get(R).__ref=S,m.add(S),b.register(R,S,S)}function C(R){let S=n.get(R).__ref;S!==void 0&&(m.delete(S),b.unregister(S))}function D(R){q(R.target)}function O(R){F(R.target)}function q(R){R.removeEventListener("dispose",D),C(R),k(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&h.delete(R)}function F(R){R.removeEventListener("dispose",O),C(R),$(R)}function B(){for(let R of m){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?F(S):q(S))}m.clear(),h.clear()}function k(R){let S=n.get(R);if(S.__webglInit===void 0)return;let U=R.source,ie=f.get(U);if(ie){let Q=ie[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&G(R),Object.keys(ie).length===0&&f.delete(U)}n.remove(R)}function G(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let U=R.source,ie=f.get(U);delete ie[S.__cacheKey],a.memory.textures--}function $(R){let S=n.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let U=R.depthTexture;if(U&&U.renderTarget===R&&q(U),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let fe=0;fe<S.__webglFramebuffer[Q].length;fe++)i.deleteFramebuffer(S.__webglFramebuffer[Q][fe]);else i.deleteFramebuffer(S.__webglFramebuffer[Q]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)i.deleteFramebuffer(S.__webglFramebuffer[Q]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)S.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Q]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ie=R.textures;for(let Q=0,fe=ie.length;Q<fe;Q++){let le=n.get(ie[Q]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),a.memory.textures--),n.remove(ie[Q])}n.remove(R)}let H=0;function Y(){H=0}function X(){return H}function Se(R){H=R}function ge(){let R=H;return R>=s.maxTextures&&We("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,R}function z(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function me(R,S){let U=n.get(R);if(R.isVideoTexture&&Ie(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&U.__version!==R.version){let ie=R.image;if(ie===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{be(U,R,S);return}}else R.isExternalTexture&&(U.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+S)}function we(R,S){let U=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&U.__version!==R.version){be(U,R,S);return}else R.isExternalTexture&&(U.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+S)}function Fe(R,S){let U=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&U.__version!==R.version){be(U,R,S);return}t.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+S)}function _e(R,S){let U=n.get(R);if(R.version>0&&U.__version!==R.version){Pe(U,R,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+S)}let He={[ci]:i.REPEAT,[Nn]:i.CLAMP_TO_EDGE,[nr]:i.MIRRORED_REPEAT},rt={[Nt]:i.NEAREST,[yc]:i.NEAREST_MIPMAP_NEAREST,[Rs]:i.NEAREST_MIPMAP_LINEAR,[kt]:i.LINEAR,[Ar]:i.LINEAR_MIPMAP_NEAREST,[zn]:i.LINEAR_MIPMAP_LINEAR},qe={[Rf]:i.NEVER,[ju]:i.ALWAYS,[Cf]:i.LESS,[qu]:i.LEQUAL,[If]:i.EQUAL,[Xu]:i.GEQUAL,[Pf]:i.GREATER,[Lf]:i.NOTEQUAL};function Ye(R,S){if(S.type===xn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===kt||S.magFilter===Ar||S.magFilter===Rs||S.magFilter===zn||S.minFilter===kt||S.minFilter===Ar||S.minFilter===Rs||S.minFilter===zn)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,He[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,He[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,He[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,rt[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,rt[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,qe[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Nt||S.minFilter!==Rs&&S.minFilter!==zn||S.type===xn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let U=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ze(R,S){let U=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",D),I(S));let ie=S.source,Q=f.get(ie);Q===void 0&&(Q={},f.set(ie,Q));let fe=z(S);if(fe!==R.__cacheKey){Q[fe]===void 0&&(Q[fe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,U=!0),Q[fe].usedTimes++;let le=Q[R.__cacheKey];le!==void 0&&(Q[R.__cacheKey].usedTimes--,le.usedTimes===0&&G(S)),R.__cacheKey=fe,R.__webglTexture=Q[fe].texture}return U}function te(R,S,U){return Math.floor(Math.floor(R/U)/S)}function ue(R,S,U,ie){let fe=R.updateRanges;if(fe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,U,ie,S.data);else{fe.sort((P,ee)=>P.start-ee.start);let le=0;for(let P=1;P<fe.length;P++){let ee=fe[le],j=fe[P],de=ee.start+ee.count,xe=te(j.start,S.width,4),ve=te(ee.start,S.width,4);j.start<=de+1&&xe===ve&&te(j.start+j.count-1,S.width,4)===xe?ee.count=Math.max(ee.count,j.start+j.count-ee.start):(++le,fe[le]=j)}fe.length=le+1;let K=t.getParameter(i.UNPACK_ROW_LENGTH),Z=t.getParameter(i.UNPACK_SKIP_PIXELS),pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let P=0,ee=fe.length;P<ee;P++){let j=fe[P],de=Math.floor(j.start/4),xe=Math.ceil(j.count/4),ve=de%S.width,ke=Math.floor(de/S.width),nt=xe,oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(i.UNPACK_SKIP_ROWS,ke),t.texSubImage2D(i.TEXTURE_2D,0,ve,ke,nt,oe,U,ie,S.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(i.UNPACK_SKIP_ROWS,pe)}}function be(R,S,U){let ie=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ie=i.TEXTURE_3D);let Q=Ze(R,S),fe=S.source;t.bindTexture(ie,R.__webglTexture,i.TEXTURE0+U);let le=n.get(fe);if(fe.version!==le.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+U),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let oe=lt.getPrimaries(lt.workingColorSpace),Ue=S.colorSpace===zi?null:lt.getPrimaries(S.colorSpace),et=S.colorSpace===zi||oe===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let Z=_(S.image,!1,s.maxTextureSize);Z=ae(S,Z);let pe=r.convert(S.format,S.colorSpace),P=r.convert(S.type),ee=A(S.internalFormat,pe,P,S.normalized,S.colorSpace,S.isVideoTexture);Ye(ie,S);let j,de=S.mipmaps,xe=S.isVideoTexture!==!0,ve=le.__version===void 0||Q===!0,ke=fe.dataReady,nt=M(S,Z);if(S.isDepthTexture)ee=x(S.format===ki,S.type),ve&&(xe?t.texStorage2D(i.TEXTURE_2D,1,ee,Z.width,Z.height):t.texImage2D(i.TEXTURE_2D,0,ee,Z.width,Z.height,0,pe,P,null));else if(S.isDataTexture)if(de.length>0){xe&&ve&&t.texStorage2D(i.TEXTURE_2D,nt,ee,de[0].width,de[0].height);for(let oe=0,Ue=de.length;oe<Ue;oe++)j=de[oe],xe?ke&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,j.width,j.height,pe,P,j.data):t.texImage2D(i.TEXTURE_2D,oe,ee,j.width,j.height,0,pe,P,j.data);S.generateMipmaps=!1}else xe?(ve&&t.texStorage2D(i.TEXTURE_2D,nt,ee,Z.width,Z.height),ke&&ue(S,Z,pe,P)):t.texImage2D(i.TEXTURE_2D,0,ee,Z.width,Z.height,0,pe,P,Z.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){xe&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,ee,de[0].width,de[0].height,Z.depth);for(let oe=0,Ue=de.length;oe<Ue;oe++)if(j=de[oe],S.format!==Gn)if(pe!==null)if(xe){if(ke)if(S.layerUpdates.size>0){let et=sh(j.width,j.height,S.format,S.type);for(let Ee of S.layerUpdates){let vt=j.data.subarray(Ee*et/j.data.BYTES_PER_ELEMENT,(Ee+1)*et/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,Ee,j.width,j.height,1,pe,vt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,j.width,j.height,Z.depth,pe,j.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,ee,j.width,j.height,Z.depth,0,j.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?ke&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,j.width,j.height,Z.depth,pe,P,j.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,ee,j.width,j.height,Z.depth,0,pe,P,j.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{xe&&ve&&t.texStorage2D(i.TEXTURE_2D,nt,ee,de[0].width,de[0].height);for(let oe=0,Ue=de.length;oe<Ue;oe++)j=de[oe],S.format!==Gn?pe!==null?xe?ke&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,j.width,j.height,pe,j.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,ee,j.width,j.height,0,j.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?ke&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,j.width,j.height,pe,P,j.data):t.texImage2D(i.TEXTURE_2D,oe,ee,j.width,j.height,0,pe,P,j.data)}else if(S.isDataArrayTexture)if(xe){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,ee,Z.width,Z.height,Z.depth),ke)if(S.layerUpdates.size>0){let oe=sh(Z.width,Z.height,S.format,S.type);for(let Ue of S.layerUpdates){let et=Z.data.subarray(Ue*oe/Z.data.BYTES_PER_ELEMENT,(Ue+1)*oe/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ue,Z.width,Z.height,1,pe,P,et)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,pe,P,Z.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ee,Z.width,Z.height,Z.depth,0,pe,P,Z.data);else if(S.isData3DTexture)xe?(ve&&t.texStorage3D(i.TEXTURE_3D,nt,ee,Z.width,Z.height,Z.depth),ke&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,pe,P,Z.data)):t.texImage3D(i.TEXTURE_3D,0,ee,Z.width,Z.height,Z.depth,0,pe,P,Z.data);else if(S.isFramebufferTexture){if(ve)if(xe)t.texStorage2D(i.TEXTURE_2D,nt,ee,Z.width,Z.height);else{let oe=Z.width,Ue=Z.height;for(let et=0;et<nt;et++)t.texImage2D(i.TEXTURE_2D,et,ee,oe,Ue,0,pe,P,null),oe>>=1,Ue>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let oe=i.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),Z.parentNode!==oe){oe.appendChild(Z),h.add(S),oe.onpaint=Ue=>{let et=Ue.changedElements;for(let Ee of h)et.includes(Ee.image)&&(Ee.needsUpdate=!0)},oe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Z);else{let et=i.RGBA,Ee=i.RGBA,vt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,et,Ee,vt,Z)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(de.length>0){if(xe&&ve){let oe=he(de[0]);t.texStorage2D(i.TEXTURE_2D,nt,ee,oe.width,oe.height)}for(let oe=0,Ue=de.length;oe<Ue;oe++)j=de[oe],xe?ke&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,pe,P,j):t.texImage2D(i.TEXTURE_2D,oe,ee,pe,P,j);S.generateMipmaps=!1}else if(xe){if(ve){let oe=he(Z);t.texStorage2D(i.TEXTURE_2D,nt,ee,oe.width,oe.height)}ke&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,P,Z)}else t.texImage2D(i.TEXTURE_2D,0,ee,pe,P,Z);y(S)&&S.mipmapsAutoUpdate===!0&&v(ie),le.__version=fe.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Pe(R,S,U){if(S.image.length!==6)return;let ie=Ze(R,S),Q=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+U);let fe=n.get(Q);if(Q.version!==fe.__version||ie===!0){t.activeTexture(i.TEXTURE0+U);let le=lt.getPrimaries(lt.workingColorSpace),K=S.colorSpace===zi?null:lt.getPrimaries(S.colorSpace),Z=S.colorSpace===zi||le===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let pe=S.isCompressedTexture||S.image[0].isCompressedTexture,P=S.image[0]&&S.image[0].isDataTexture,ee=[];for(let Ee=0;Ee<6;Ee++)!pe&&!P?ee[Ee]=_(S.image[Ee],!0,s.maxCubemapSize):ee[Ee]=P?S.image[Ee].image:S.image[Ee],ee[Ee]=ae(S,ee[Ee]);let j=ee[0],de=r.convert(S.format,S.colorSpace),xe=r.convert(S.type),ve=A(S.internalFormat,de,xe,S.normalized,S.colorSpace),ke=S.isVideoTexture!==!0,nt=fe.__version===void 0||ie===!0,oe=Q.dataReady,Ue=M(S,j);Ye(i.TEXTURE_CUBE_MAP,S);let et;if(S.isDepthTexture){if(ve=x(S.format===ki,S.type),nt)if(ke)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ve,j.width,j.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ve,j.width,j.height,0,de,xe,null)}else if(pe){ke&&nt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,ve,j.width,j.height);for(let Ee=0;Ee<6;Ee++){et=ee[Ee].mipmaps;for(let vt=0;vt<et.length;vt++){let Bt=et[vt];S.format!==Gn?de!==null?ke?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,vt,0,0,Bt.width,Bt.height,de,Bt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,vt,ve,Bt.width,Bt.height,0,Bt.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,vt,0,0,Bt.width,Bt.height,de,xe,Bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,vt,ve,Bt.width,Bt.height,0,de,xe,Bt.data)}}}else{if(et=S.mipmaps,ke&&nt){et.length>0&&Ue++;let Ee=he(ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,ve,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(P){ke?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ee[Ee].width,ee[Ee].height,de,xe,ee[Ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ve,ee[Ee].width,ee[Ee].height,0,de,xe,ee[Ee].data);for(let vt=0;vt<et.length;vt++){let qn=et[vt].image[Ee].image;ke?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,vt+1,0,0,qn.width,qn.height,de,xe,qn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,vt+1,ve,qn.width,qn.height,0,de,xe,qn.data)}}else{ke?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,de,xe,ee[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ve,de,xe,ee[Ee]);for(let vt=0;vt<et.length;vt++){let Bt=et[vt];ke?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,vt+1,0,0,de,xe,Bt.image[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,vt+1,ve,de,xe,Bt.image[Ee])}}}y(S)&&S.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),fe.__version=Q.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Me(R,S,U,ie,Q,fe){let le=r.convert(U.format,U.colorSpace),K=r.convert(U.type),Z=A(U.internalFormat,le,K,U.normalized,U.colorSpace),pe=n.get(S),P=n.get(U);if(P.__renderTarget=S,!pe.__hasExternalTextures){let ee=Math.max(1,S.width>>fe),j=Math.max(1,S.height>>fe);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,fe,Z,ee,j,S.depth,0,le,K,null):t.texImage2D(Q,fe,Z,ee,j,0,le,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),re(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,Q,P.__webglTexture,0,Ne(S)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,Q,P.__webglTexture,fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(R,S,U){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let ie=S.depthTexture,Q=ie&&ie.isDepthTexture?ie.type:null,fe=x(S.stencilBuffer,Q),le=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;re(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne(S),fe,S.width,S.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne(S),fe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,fe,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,R)}else{let ie=S.textures;for(let Q=0;Q<ie.length;Q++){let fe=ie[Q],le=r.convert(fe.format,fe.colorSpace),K=r.convert(fe.type),Z=A(fe.internalFormat,le,K,fe.normalized,fe.colorSpace);re(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne(S),Z,S.width,S.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne(S),Z,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Z,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Oe(R,S,U){let ie=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(S.depthTexture);Q.__renderTarget=S;let fe=ie?S.depthTexture.image[0]:S.depthTexture.image;(!Q.__webglTexture||fe.width!==S.width||fe.height!==S.height)&&(fe.width=S.width,fe.height=S.height,S.depthTexture.needsUpdate=!0),ie?_e(S.depthTexture,0):me(S.depthTexture,0);let le=Q.__webglTexture,K=Ne(S),Z=ie?i.TEXTURE_CUBE_MAP_POSITIVE_X+U:i.TEXTURE_2D,pe=S.depthTexture.format===ki?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Li)re(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,Z,le,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,pe,Z,le,0);else if(S.depthTexture.format===ki)re(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,Z,le,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,pe,Z,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function at(R){let S=n.get(R),U=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let ie=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ie){let Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ie.removeEventListener("dispose",Q)};ie.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=ie}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(U)for(let ie=0;ie<6;ie++)Oe(S.__webglFramebuffer[ie],R,ie);else R.texture.mipmaps.length>0?Oe(S.__webglFramebuffer[0],R,0):Oe(S.__webglFramebuffer,R,0);else if(U){S.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ie]),S.__webglDepthbuffer[ie]===void 0)S.__webglDepthbuffer[ie]=i.createRenderbuffer(),Qe(S.__webglDepthbuffer[ie],R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=S.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,fe)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Qe(S.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,fe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(R,S,U){let ie=n.get(R);S!==void 0&&Me(ie.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&at(R)}function gt(R){let S=R.texture,U=n.get(R),ie=n.get(S);R.addEventListener("dispose",O),I(R);let Q=R.textures,fe=R.isWebGLCubeRenderTarget===!0,le=Q.length>1;if(le||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=S.version,a.memory.textures++),fe){U.__webglFramebuffer=[];for(let K=0;K<6;K++)if(S.mipmaps.length>0){U.__webglFramebuffer[K]=[];for(let Z=0;Z<S.mipmaps.length;Z++)U.__webglFramebuffer[K][Z]=i.createFramebuffer()}else U.__webglFramebuffer[K]=i.createFramebuffer()}else{if(S.mipmaps.length>0){U.__webglFramebuffer=[];for(let K=0;K<S.mipmaps.length;K++)U.__webglFramebuffer[K]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(le)for(let K=0,Z=Q.length;K<Z;K++){let pe=n.get(Q[K]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&re(R)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let K=0;K<Q.length;K++){let Z=Q[K];U.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[K]);let pe=r.convert(Z.format,Z.colorSpace),P=r.convert(Z.type),ee=A(Z.internalFormat,pe,P,Z.normalized,Z.colorSpace,R.isXRRenderTarget===!0),j=Ne(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,ee,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,U.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),Qe(U.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(fe){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,S);for(let K=0;K<6;K++)if(S.mipmaps.length>0)for(let Z=0;Z<S.mipmaps.length;Z++)Me(U.__webglFramebuffer[K][Z],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Z);else Me(U.__webglFramebuffer[K],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);y(S)?v(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(le){for(let K=0,Z=Q.length;K<Z;K++){let pe=Q[K],P=n.get(pe),ee=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ee=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,P.__webglTexture),Ye(ee,pe),Me(U.__webglFramebuffer,R,pe,i.COLOR_ATTACHMENT0+K,ee,0),y(pe)&&v(ee)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(K=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,ie.__webglTexture),Ye(K,S),S.mipmaps.length>0)for(let Z=0;Z<S.mipmaps.length;Z++)Me(U.__webglFramebuffer[Z],R,S,i.COLOR_ATTACHMENT0,K,Z);else Me(U.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,K,0);y(S)?v(K):S.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&at(R)}function E(R){let S=R.textures;for(let U=0,ie=S.length;U<ie;U++){let Q=S[U];if(y(Q)&&Q.mipmapsAutoUpdate===!0){let fe=T(R),le=n.get(Q).__webglTexture;t.bindTexture(fe,le),v(fe),t.unbindTexture()}}}let ne=[];function se(R){if(R.samples>0){if(re(R)===!1){let S=R.textures,U=R.width,ie=R.height,Q=i.COLOR_BUFFER_BIT,fe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=n.get(R),K=S.length>1;if(K)for(let pe=0;pe<S.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let pe=0;pe<S.length;pe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,le.__webglColorRenderbuffer[pe]);let P=n.get(S[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,U,ie,0,0,U,ie,Q,i.NEAREST),c===!0&&(ne.length=0,ne.push(i.COLOR_ATTACHMENT0+pe),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&ne.push(fe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let pe=0;pe<S.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,le.__webglColorRenderbuffer[pe]);let P=n.get(S[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,P,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ne(R){return Math.min(s.maxSamples,R.samples)}function re(R){let S=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ie(R){let S=a.render.frame;u.get(R)!==S&&(u.set(R,S),R.update())}function ae(R,S){let U=R.colorSpace,ie=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||U!==mn&&U!==zi&&(lt.getTransfer(U)===Mt?(ie!==Gn||Q!==Tn)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",U)),S}function he(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=ge,this.resetTextureUnits=Y,this.getTextureUnits=X,this.setTextureUnits=Se,this.setTexture2D=me,this.setTexture2DArray=we,this.setTexture3D=Fe,this.setTextureCube=_e,this.rebindTextures=ct,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=E,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=re,this.dispose=B}function R_(i,e){function t(n,s=zi){let r,a=lt.getTransfer(s);if(n===Tn)return i.UNSIGNED_BYTE;if(n===Mc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Tc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bu)return i.BYTE;if(n===ku)return i.SHORT;if(n===wr)return i.UNSIGNED_SHORT;if(n===Sc)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===xn)return i.FLOAT;if(n===ei)return i.HALF_FLOAT;if(n===Hu)return i.ALPHA;if(n===Vu)return i.RGB;if(n===Gn)return i.RGBA;if(n===Li)return i.DEPTH_COMPONENT;if(n===ki)return i.DEPTH_STENCIL;if(n===Er)return i.RED;if(n===Ac)return i.RED_INTEGER;if(n===ns)return i.RG;if(n===wc)return i.RG_INTEGER;if(n===Ec)return i.RGBA_INTEGER;if(n===Ua||n===Oa||n===Ba||n===ka)if(a===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rc||n===Cc||n===Ic||n===Pc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lc||n===Dc||n===Fc||n===Nc||n===Uc||n===za||n===Oc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Lc||n===Dc)return a===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Nc)return r.COMPRESSED_R11_EAC;if(n===Uc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===za)return r.COMPRESSED_RG11_EAC;if(n===Oc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Bc||n===kc||n===zc||n===Gc||n===Hc||n===Vc||n===Wc||n===qc||n===Xc||n===jc||n===Kc||n===Jc||n===Yc||n===Zc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Bc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Kc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$c||n===Qc||n===el)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===$c)return a===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===el)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tl||n===nl||n===Ga||n===il)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===tl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ga)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var C_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,I_=`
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

}`,fh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ha(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Gt({vertexShader:C_,fragmentShader:I_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ph=class extends li{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,m=null,b=typeof XRWebGLBinding<"u",g=new fh,p={},_=t.getContextAttributes(),y=null,v=null,T=[],A=[],x=new ce,M=null,I=null,C=new jt;C.viewport=new St;let D=new jt;D.viewport=new St;let O=[C,D],q=new mc,F=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let me=T[z];return me===void 0&&(me=new or,T[z]=me),me.getTargetRaySpace()},this.getControllerGrip=function(z){let me=T[z];return me===void 0&&(me=new or,T[z]=me),me.getGripSpace()},this.getHand=function(z){let me=T[z];return me===void 0&&(me=new or,T[z]=me),me.getHandSpace()};function k(z){let me=A.indexOf(z.inputSource);if(me===-1)return;let we=T[me];we!==void 0&&(we.update(z.inputSource,z.frame,l||a),we.dispatchEvent({type:z.type,data:z.inputSource}))}function G(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",$);for(let z=0;z<T.length;z++){let me=A[z];me!==null&&(A[z]=null,T[z].disconnect(me))}F=null,B=null,g.reset();for(let z in p)delete p[z];if(e.setRenderTarget(y),f=null,d=null,h=null,s=null,v=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),I!==null){let z=I.camera;z.fov=I.fov,z.zoom=I.zoom,z.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&b&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",G),s.addEventListener("inputsourceschange",$),_.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Fe=null,_e=null;_.depth&&(_e=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=_.stencil?ki:Li,Fe=_.stencil?Cs:Qn);let He={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(He),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Cn(d.textureWidth,d.textureHeight,{format:Gn,type:Tn,depthTexture:new Di(d.textureWidth,d.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let we={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Cn(f.framebufferWidth,f.framebufferHeight,{format:Gn,type:Tn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ge.setContext(s),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(z){for(let me=0;me<z.removed.length;me++){let we=z.removed[me],Fe=A.indexOf(we);Fe>=0&&(A[Fe]=null,T[Fe].disconnect(we))}for(let me=0;me<z.added.length;me++){let we=z.added[me],Fe=A.indexOf(we);if(Fe===-1){for(let He=0;He<T.length;He++)if(He>=A.length){A.push(we),Fe=He;break}else if(A[He]===null){A[He]=we,Fe=He;break}if(Fe===-1)break}let _e=T[Fe];_e&&_e.connect(we)}}function H(z,me){me===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(me.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let me=z.near,we=z.far;g.texture!==null&&(g.depthNear>0&&(me=g.depthNear),g.depthFar>0&&(we=g.depthFar)),q.near=D.near=C.near=me,q.far=D.far=C.far=we,(F!==q.near||B!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),F=q.near,B=q.far),q.layers.mask=z.layers.mask|6,C.layers.mask=q.layers.mask&-5,D.layers.mask=q.layers.mask&-3;let Fe=z.parent,_e=q.cameras;H(q,Fe);for(let He=0;He<_e.length;He++)H(_e[He],Fe);q.projectionMatrix.copy(C.projectionMatrix),q.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&z.isPerspectiveCamera&&(I={camera:z,fov:z.fov,zoom:z.zoom}),Y(z,q,Fe)};function Y(z,me,we){we===null?z.matrix.copy(me.matrixWorld):(z.matrix.copy(we.matrixWorld),z.matrix.invert(),z.matrix.multiply(me.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(me.projectionMatrix),z.projectionMatrixInverse.copy(me.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=ps*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(z){c=z,d!==null&&(d.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(q)},this.getCameraTexture=function(z){return p[z]};let X=null;function Se(z,me){if(u=me.getViewerPose(l||a),m=me,u!==null){let we=u.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let Fe=!1;we.length!==q.cameras.length&&(q.cameras.length=0,Fe=!0);for(let qe=0;qe<we.length;qe++){let Ye=we[qe],Ze=null;if(f!==null)Ze=f.getViewport(Ye);else{let ue=h.getViewSubImage(d,Ye);Ze=ue.viewport,qe===0&&(e.setRenderTargetTextures(v,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(v))}let te=O[qe];te===void 0&&(te=new jt,te.layers.enable(qe),te.viewport=new St,O[qe]=te),te.matrix.fromArray(Ye.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(Ye.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),qe===0&&(q.matrix.copy(te.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),Fe===!0&&q.cameras.push(te)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){h=n.getBinding();let qe=h.getDepthInformation(we[0]);qe&&qe.isValid&&qe.texture&&g.init(qe,s.renderState)}if(_e&&_e.includes("camera-access")&&b){e.state.unbindTexture(),h=n.getBinding();for(let qe=0;qe<we.length;qe++){let Ye=we[qe].camera;if(Ye){let Ze=p[Ye];Ze||(Ze=new ha,p[Ye]=Ze);let te=h.getCameraImage(Ye);Ze.sourceTexture=te}}}}for(let we=0;we<T.length;we++){let Fe=A[we],_e=T[we];Fe!==null&&_e!==void 0&&_e.update(Fe,me,l||a)}X&&X(z,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),m=null}let ge=new dp;ge.setAnimationLoop(Se),this.setAnimationLoop=function(z){X=z},this.dispose=function(){}}},P_=new Xe,Sp=new tt;Sp.set(-1,0,0,0,1,0,0,0,1);function L_(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,th(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,y,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),b(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,_,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Kt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Kt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=e.get(p),y=_.envMap,v=_.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(P_.makeRotationFromEuler(v)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Sp),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,_,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,_){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Kt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function b(g,p){let _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function D_(i,e,t,n){let s={},r={};function a(_,y){let v=y.program;n.uniformBlockBinding(_,v,s[_.id])}function o(_,y){let v=s[_.id];v===void 0&&(m(_),v=c(_),s[_.id]=v,_.addEventListener("dispose",g));let T=y.program;n.updateUBOMapping(_,T);let A=e.render.frame;r[_.id]!==A&&(l(_),r[_.id]=A)}function c(_){let y=i.createBuffer(),v=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,v,T),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function l(_){let y=s[_.id],v=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let A=0,x=v.length;A<x;A++){let M=v[A];if(Array.isArray(M))for(let I=0,C=M.length;I<C;I++)u(M[I],A,I,T);else u(M,A,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,y,v,T){if(d(_,y,v,T)===!0){let A=_.__offset,x=_.value;if(Array.isArray(x)){let M=0;for(let I=0;I<x.length;I++){let C=x[I],D=b(C,!0);h(C,_.__data,M),M+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,_.__data)}}function h(_,y,v){typeof _=="number"||typeof _=="boolean"?y[v]=_:_.isMatrix3?(y[v]=_.elements[0],y[v+1]=_.elements[1],y[v+2]=_.elements[2],y[v+3]=0,y[v+4]=_.elements[3],y[v+5]=_.elements[4],y[v+6]=_.elements[5],y[v+7]=0,y[v+8]=_.elements[6],y[v+9]=_.elements[7],y[v+10]=_.elements[8],y[v+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-v),v):_.toArray(y,v)}function d(_,y,v,T){let A=_.value,x=y+"_"+v;if(Array.isArray(A)){T[x]===void 0&&(T[x]=[]);let M=T[x],I=!1;for(let C=0;C<A.length;C++)f(A[C],M,C)===!0&&(I=!0);return I}return f(A,T,x)}function f(_,y,v){if(y[v]===void 0)return typeof _=="number"||typeof _=="boolean"?y[v]=_:ArrayBuffer.isView(_)?y[v]=_.slice():y[v]=_.clone(),!0;{let T=y[v];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return y[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function m(_){let y=_.uniforms,v=0,T=16;for(let x=0,M=y.length;x<M;x++){let I=Array.isArray(y[x])?y[x]:[y[x]];for(let C=0,D=I.length;C<D;C++){let O=I[C],q=Array.isArray(O.value)?O.value:[O.value],F=Array.isArray(y[x])||Array.isArray(O.value),B=v;for(let G=0,$=q.length;G<$;G++){let H=q[G],Y=b(H,F),X=v%T,Se=X%Y.boundary,ge=X+Se;v+=Se,ge!==0&&T-ge<Y.storage&&(v+=T-ge),G===0&&(B=v),v+=Y.storage}let k=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new k((v-B)/Float32Array.BYTES_PER_ELEMENT),O.__offset=B}}let A=v%T;return A>0&&(v+=T-A),_.__size=v,_.__cache={},this}function b(_,y){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):We("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(_){let y=_.target;y.removeEventListener("dispose",g),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:p}}var F_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xi=null;function N_(){return xi===null&&(xi=new ui(F_,16,16,ns,ei),xi.name="DFG_LUT",xi.minFilter=kt,xi.magFilter=kt,xi.wrapS=Nn,xi.wrapT=Nn,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi}var cl=class{constructor(e={}){let{canvas:t=Df(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Tn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let b=f,g=new Set([Ec,wc,Ac]),p=new Set([Tn,Qn,wr,Cs,Mc,Tc]),_=new Uint32Array(4),y=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},T=null,A=null,x=[],M=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,O=null,q=null,F=null,B=null;this._outputColorSpace=Pt;let k=0,G=0,$=null,H=-1,Y=null,X=new St,Se=new St,ge=null,z=new De(0),me=0,we=t.width,Fe=t.height,_e=1,He=null,rt=null,qe=new St(0,0,we,Fe),Ye=new St(0,0,we,Fe),Ze=!1,te=new Qi,ue=new $o,be=!1,Pe=!1,Me=new Xe,Qe=new L,Oe=new St,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function gt(){return $===null?_e:1}let E=n;function ne(w,N){return t.getContext(w,N)}let se,Ne,re,Ie,ae,he,R,S,U,ie,Q,fe,le,K,Z,pe,P,ee,j,de,xe,ve,ke;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",et,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),E===null){let N="webgl2";if(E=ne(N,w),E===null)throw ne(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(w){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),Je("WebGLRenderer: "+w.message),w}function nt(){se=new Xb(E),se.init(),xe=new R_(E,se),Ne=new Nb(E,se,e,xe),re=new w_(E,se),Ne.reversedDepthBuffer&&d&&re.buffers.depth.setReversed(!0),q=E.createFramebuffer(),F=E.createFramebuffer(),B=E.createFramebuffer(),Ie=new Jb(E),ae=new d_,he=new E_(E,se,re,ae,Ne,xe,Ie),R=new qb(C),S=new Zg(E),ve=new Db(E,S),U=new jb(E,S,Ie,ve),ie=new Zb(E,U,S,ve,Ie),ee=new Yb(E,Ne,he),Z=new Ub(ae),Q=new h_(C,R,se,Ne,ve,Z),fe=new L_(C,ae),le=new p_,K=new v_(se),P=new Lb(C,R,re,ie,m,c),pe=new A_(C,ie,Ne),ke=new D_(E,Ie,Ne,re),j=new Fb(E,se,Ie),de=new Kb(E,se,Ie),Ie.programs=Q.programs,C.capabilities=Ne,C.extensions=se,C.properties=ae,C.renderLists=le,C.shadowMap=pe,C.state=re,C.info=Ie}b!==Tn&&(I=new Qb(b,t.width,t.height,o,s,r));let oe=new ph(C,E);this.xr=oe,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let w=se.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=se.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(w){w!==void 0&&(_e=w,this.setSize(we,Fe,!1))},this.getSize=function(w){return w.set(we,Fe)},this.setSize=function(w,N,J=!0){if(oe.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}we=w,Fe=N,t.width=Math.floor(w*_e),t.height=Math.floor(N*_e),J===!0&&(t.style.width=w+"px",t.style.height=N+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(we*_e,Fe*_e).floor()},this.setDrawingBufferSize=function(w,N,J){we=w,Fe=N,_e=J,t.width=Math.floor(w*J),t.height=Math.floor(N*J),this.setViewport(0,0,w,N)},this.setEffects=function(w){if(b===Tn){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let N=0;N<w.length;N++)if(w[N].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(X)},this.getViewport=function(w){return w.copy(qe)},this.setViewport=function(w,N,J,V){w.isVector4?qe.set(w.x,w.y,w.z,w.w):qe.set(w,N,J,V),re.viewport(X.copy(qe).multiplyScalar(gt()).round())},this.getScissor=function(w){return w.copy(Ye)},this.setScissor=function(w,N,J,V){w.isVector4?Ye.set(w.x,w.y,w.z,w.w):Ye.set(w,N,J,V),re.scissor(Se.copy(Ye).multiplyScalar(gt()).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(w){re.setScissorTest(Ze=w)},this.setOpaqueSort=function(w){He=w},this.setTransparentSort=function(w){rt=w},this.getClearColor=function(w){return w.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,J=!0){let V=0;if(w){let W=!1;if($!==null){let Ae=$.texture.format;W=g.has(Ae)}if(W){let Ae=$.texture.type,Be=p.has(Ae),Te=P.getClearColor(),Ce=P.getClearAlpha(),Ve=Te.r,it=Te.g,pt=Te.b;Be?(_[0]=Ve,_[1]=it,_[2]=pt,_[3]=Ce,E.clearBufferuiv(E.COLOR,0,_)):(y[0]=Ve,y[1]=it,y[2]=pt,y[3]=Ce,E.clearBufferiv(E.COLOR,0,y))}else V|=E.COLOR_BUFFER_BIT}N&&(V|=E.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(V|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&E.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),O=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),P.dispose(),le.dispose(),K.dispose(),he.dispose(),ae.dispose(),R.dispose(),ie.dispose(),U.dispose(),ve.dispose(),ke.dispose(),Q.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",ks),oe.removeEventListener("sessionend",uo),je.stop()};function Ue(w){w.preventDefault(),ea("WebGLRenderer: Context Lost."),D=!0}function et(){ea("WebGLRenderer: Context Restored."),D=!1;let w=Ie.autoReset,N=pe.enabled,J=pe.autoUpdate,V=pe.needsUpdate,W=pe.type;nt(),Ie.autoReset=w,pe.enabled=N,pe.autoUpdate=J,pe.needsUpdate=V,pe.type=W}function Ee(w){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function vt(w){let N=w.target;N.removeEventListener("dispose",vt),Bt(N)}function Bt(w){qn(w),ae.remove(w)}function qn(w){let N=ae.get(w).programs;N!==void 0&&(N.forEach(function(J){Q.releaseProgram(J)}),w.isShaderMaterial&&Q.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,J,V,W,Ae){N===null&&(N=at);let Be=W.isMesh&&W.matrixWorld.determinantAffine()<0,Te=gm(w,N,J,V,W);re.setMaterial(V,Be);let Ce=J.index,Ve=1;if(V.wireframe===!0){if(Ce=U.getWireframeAttribute(J),Ce===void 0)return;Ve=2}let it=J.drawRange,pt=J.attributes.position,ze=it.start*Ve,mt=(it.start+it.count)*Ve;Ae!==null&&(ze=Math.max(ze,Ae.start*Ve),mt=Math.min(mt,(Ae.start+Ae.count)*Ve)),Ce!==null?(ze=Math.max(ze,0),mt=Math.min(mt,Ce.count)):pt!=null&&(ze=Math.max(ze,0),mt=Math.min(mt,pt.count));let Wt=mt-ze;if(Wt<0||Wt===1/0)return;ve.setup(W,V,Te,J,Ce);let Rt,wt=j;if(Ce!==null&&(Rt=S.get(Ce),wt=de,wt.setIndex(Rt)),W.isMesh)V.wireframe===!0?(re.setLineWidth(V.wireframeLinewidth*gt()),wt.setMode(E.LINES)):wt.setMode(E.TRIANGLES);else if(W.isLine){let rn=V.linewidth;rn===void 0&&(rn=1),re.setLineWidth(rn*gt()),W.isLineSegments?wt.setMode(E.LINES):W.isLineLoop?wt.setMode(E.LINE_LOOP):wt.setMode(E.LINE_STRIP)}else W.isPoints?wt.setMode(E.POINTS):W.isSprite&&wt.setMode(E.TRIANGLES);if(W.isBatchedMesh)if(se.get("WEBGL_multi_draw"))wt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let rn=W._multiDrawStarts,Ge=W._multiDrawCounts,fn=W._multiDrawCount,yt=Ce?S.get(Ce).bytesPerElement:1,rs=ae.get(V).currentProgram.getUniforms();for(let an=0;an<fn;an++)rs.setValue(E,"_gl_DrawID",an),wt.render(rn[an]/yt,Ge[an])}else if(W.isInstancedMesh)wt.renderInstances(ze,Wt,W.count);else if(J.isInstancedBufferGeometry){let rn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ge=Math.min(J.instanceCount,rn);wt.renderInstances(ze,Wt,Ge)}else wt.render(ze,Wt)};function lo(w,N,J,V){O!==null&&w.isNodeMaterial&&O.setObject(V,w),be===!0&&Z.setState(w,J,!1),w.transparent===!0&&w.side===At&&w.forceSinglePass===!1?(w.side=Kt,w.needsUpdate=!0,Br(w,N,V),w.side=gi,w.needsUpdate=!0,Br(w,N,V),w.side=At):Br(w,N,V)}this.compile=function(w,N,J=null){J===null&&(J=w),O!==null&&O.renderStart(w,N,J),A=K.get(J),A.init(N),M.push(A),J.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(A.pushLight(W),W.castShadow&&A.pushShadow(W))}),w!==J&&w.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(A.pushLight(W),W.castShadow&&A.pushShadow(W))}),A.setupLights(),O!==null&&O.updateLights(A.state.lightsArray),Pe=this.localClippingEnabled,be=Z.init(this.clippingPlanes,Pe),be===!0&&Z.setGlobalState(this.clippingPlanes,N),O!==null&&pe.render(A.state.shadowsArray,J,N);let V=new Set;return w.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Ae=W.material;if(Ae)if(Array.isArray(Ae))for(let Be=0;Be<Ae.length;Be++){let Te=Ae[Be];lo(Te,J,N,W),V.add(Te)}else lo(Ae,J,N,W),V.add(Ae)}),A=M.pop(),O!==null&&O.renderEnd(),V},this.compileAsync=function(w,N,J=null){let V=this.compile(w,N,J);return new Promise(W=>{function Ae(){if(V.forEach(function(Be){let Ce=ae.get(Be).currentProgram;(Ce===void 0||Ce.isReady())&&V.delete(Be)}),V.size===0){W(w);return}setTimeout(Ae,10)}se.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Os=null;function Bs(w){Os&&Os(w)}function ks(){je.stop()}function uo(){je.start()}let je=new dp;je.setAnimationLoop(Bs),typeof self<"u"&&je.setContext(self),this.setAnimationLoop=function(w){Os=w,oe.setAnimationLoop(w),w===null?je.stop():je.start()},oe.addEventListener("sessionstart",ks),oe.addEventListener("sessionend",uo),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(w,N);let J=oe.enabled===!0&&oe.isPresenting===!0,V=I!==null&&($===null||J)&&I.begin(C,$);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(N),N=oe.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,N,$),A=K.get(w,M.length),A.init(N),A.state.textureUnits=he.getTextureUnits(),M.push(A),Me.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ue.setFromArrayCamera(N):te.setFromProjectionMatrix(Me,Un,N.reversedDepth),Pe=this.localClippingEnabled,be=Z.init(this.clippingPlanes,Pe),T=le.get(w,x.length),T.init(),x.push(T),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Be=C.xr.getDepthSensingMesh();Be!==null&&Vt(Be,N,-1/0,C.sortObjects)}Vt(w,N,0,C.sortObjects),T.finish(),O!==null&&O.updateLights(A.state.lightsArray),C.sortObjects===!0&&T.sort(He,rt),ct=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,ct&&P.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),be===!0&&Z.beginShadows();let W=A.state.shadowsArray;if(pe.render(W,w,N),be===!0&&Z.endShadows(),(V&&I.hasRenderPass())===!1){let Be=T.opaque,Te=T.transmissive;if(A.setupLights(),N.isArrayCamera){let Ce=N.cameras;if(Te.length>0)for(let Ve=0,it=Ce.length;Ve<it;Ve++){let pt=Ce[Ve];si(Be,Te,w,pt)}ct&&P.render(w);for(let Ve=0,it=Ce.length;Ve<it;Ve++){let pt=Ce[Ve];ii(T,w,pt,pt.viewport)}}else Te.length>0&&si(Be,Te,w,N),ct&&P.render(w),ii(T,w,N)}$!==null&&G===0&&(he.updateMultisampleRenderTarget($),he.updateRenderTargetMipmap($)),V&&I.end(C),w.isScene===!0&&w.onAfterRender(C,w,N),ve.resetDefaultState(),H=-1,Y=null,M.pop(),M.length>0?(A=M[M.length-1],he.setTextureUnits(A.state.textureUnits),be===!0&&Z.setGlobalState(C.clippingPlanes,A.state.camera)):A=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,O!==null&&O.renderEnd()};function Vt(w,N,J,V){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)A.pushLight(w),w.castShadow&&A.pushShadow(w);else if(w.isSprite){let Be=N.isArrayCamera?ue:te;if(!w.frustumCulled||w.intersectsFrustum(Be)){V&&Oe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Me);let Te=ie.update(w),Ce=w.material;Ce.visible&&T.push(w,Te,Ce,J,Oe.z,null,N)}}else if(w.isMesh||w.isLine||w.isPoints){let Be=N.isArrayCamera?ue:te;if(!w.frustumCulled||w.intersectsFrustum(Be)){let Te=ie.update(w),Ce=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Oe.copy(w.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Oe.copy(Te.boundingSphere.center)),Oe.applyMatrix4(w.matrixWorld).applyMatrix4(Me)),Array.isArray(Ce)){let Ve=Te.groups;for(let it=0,pt=Ve.length;it<pt;it++){let ze=Ve[it],mt=Ce[ze.materialIndex];mt&&mt.visible&&T.push(w,Te,mt,J,Oe.z,ze,N)}}else Ce.visible&&T.push(w,Te,Ce,J,Oe.z,null,N)}}}let Ae=w.children;for(let Be=0,Te=Ae.length;Be<Te;Be++)Vt(Ae[Be],N,J,V)}function ii(w,N,J,V){let{opaque:W,transmissive:Ae,transparent:Be}=w;A.setupLightsView(J),be===!0&&Z.setGlobalState(C.clippingPlanes,J),V&&re.viewport(X.copy(V)),W.length>0&&ri(W,N,J),Ae.length>0&&ri(Ae,N,J),Be.length>0&&ri(Be,N,J),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function si(w,N,J,V){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[V.id]===void 0){let ze=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[V.id]=new Cn(1,1,{generateMipmaps:!0,type:ze?ei:Tn,minFilter:zn,samples:Math.max(4,Ne.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}let Ae=A.state.transmissionRenderTarget[V.id],Be=V.viewport||X;Ae.setSize(Be.z*C.transmissionResolutionScale,Be.w*C.transmissionResolutionScale);let Te=C.getRenderTarget(),Ce=C.getActiveCubeFace(),Ve=C.getActiveMipmapLevel();C.setRenderTarget(Ae),C.getClearColor(z),me=C.getClearAlpha(),me<1&&C.setClearColor(16777215,.5),C.clear(),ct&&P.render(J);let it=C.toneMapping;C.toneMapping=bi;let pt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),A.setupLightsView(V),be===!0&&Z.setGlobalState(C.clippingPlanes,V),ri(w,J,V),he.updateMultisampleRenderTarget(Ae),he.updateRenderTargetMipmap(Ae),se.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let mt=0,Wt=N.length;mt<Wt;mt++){let Rt=N[mt],{object:wt,geometry:rn,material:Ge,group:fn}=Rt;if(Ge.side===At&&wt.layers.test(V.layers)){let yt=Ge.side;Ge.side=Kt,Ge.needsUpdate=!0,Or(wt,J,V,rn,Ge,fn),Ge.side=yt,Ge.needsUpdate=!0,ze=!0}}ze===!0&&(he.updateMultisampleRenderTarget(Ae),he.updateRenderTargetMipmap(Ae))}C.setRenderTarget(Te,Ce,Ve),C.setClearColor(z,me),pt!==void 0&&(V.viewport=pt),C.toneMapping=it}function ri(w,N,J){let V=N.isScene===!0?N.overrideMaterial:null;for(let W=0,Ae=w.length;W<Ae;W++){let Be=w[W],{object:Te,geometry:Ce,group:Ve}=Be,it=Be.material;it.allowOverride===!0&&V!==null&&(it=V),Te.layers.test(J.layers)&&Or(Te,N,J,Ce,it,Ve)}}function Or(w,N,J,V,W,Ae){O!==null&&W.isNodeMaterial&&O.setObject(w,W),w.onBeforeRender(C,N,J,V,W,Ae),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),W.onBeforeRender(C,N,J,V,w,Ae),W.transparent===!0&&W.side===At&&W.forceSinglePass===!1?(W.side=Kt,W.needsUpdate=!0,C.renderBufferDirect(J,N,V,W,w,Ae),W.side=gi,W.needsUpdate=!0,C.renderBufferDirect(J,N,V,W,w,Ae),W.side=At):C.renderBufferDirect(J,N,V,W,w,Ae),w.onAfterRender(C,N,J,V,W,Ae)}function sd(w){let N=0;for(let J of w)J.texture!==null&&N++;return N}function Br(w,N,J){N.isScene!==!0&&(N=at);let V=ae.get(w),W=A.state.lights,Ae=A.state.shadowsArray,Be=W.state.version,Te=Q.getParameters(w,W.state,Ae,N,J,A.state.lightProbeGridArray),Ce=Q.getProgramCacheKey(Te),Ve=V.programs;V.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?N.environment:null,V.fog=N.fog;let it=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;V.envMap=R.get(w.envMap||V.environment,it),V.envMapRotation=V.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Ve===void 0&&(w.addEventListener("dispose",vt),Ve=new Map,V.programs=Ve,V.programVariants=new Map);let pt=Ve.get(Ce);if(pt!==void 0){if(V.currentProgram===pt&&V.lightsStateVersion===Be)return ad(w,Te),pt}else Te.uniforms=Q.getUniforms(w),O!==null&&w.isNodeMaterial&&O.build(w,J,Te),w.onBeforeCompile(Te,C),pt=Q.acquireProgram(Te,Ce),Ve.set(Ce,pt),V.uniforms=Te.uniforms;let ze=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ze.clippingPlanes=Z.uniform),ad(w,Te),V.needsLights=xm(w),V.lightsStateVersion=Be,V.needsLights&&(ze.ambientLightColor.value=W.state.ambient,ze.lightProbe.value=W.state.probe,ze.sunLights.value=W.state.sun,ze.sunLightShadows.value=W.state.sunShadow,ze.directionalLights.value=W.state.directional,ze.directionalLightShadows.value=W.state.directionalShadow,ze.spotLights.value=W.state.spot,ze.spotLightShadows.value=W.state.spotShadow,ze.rectAreaLights.value=W.state.rectArea,ze.ltc_1.value=W.state.rectAreaLTC1,ze.ltc_2.value=W.state.rectAreaLTC2,ze.pointLights.value=W.state.point,ze.pointLightShadows.value=W.state.pointShadow,ze.hemisphereLights.value=W.state.hemi,ze.sunShadowMatrix.value=W.state.sunShadowMatrix,ze.sunShadowCascade.value=W.state.sunShadowCascade,ze.directionalShadowMatrix.value=W.state.directionalShadowMatrix,ze.spotLightMatrix.value=W.state.spotLightMatrix,ze.spotLightMap.value=W.state.spotLightMap,ze.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=sd(A.state.lightProbeGridArray),V.currentProgram=pt,V.uniformsList=null,pt}function mm(w,N,J,V,W){let Ae=ae.get(w),Be=Ae.currentProgram.id+","+V+","+W,Te=Ae.programVariants.get(Be);return Te===void 0?(Te=Br(w,N,J),Ae.programVariants.set(Be,Te)):(Ae.currentProgram=Te,Ae.uniformsList=null,Ae.outputColorSpace=V,Ae.toneMapping=W),Te}function rd(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=Ir.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function ad(w,N){let J=ae.get(w);J.outputColorSpace=N.outputColorSpace,J.batching=N.batching,J.batchingColor=N.batchingColor,J.instancing=N.instancing,J.instancingColor=N.instancingColor,J.instancingMorph=N.instancingMorph,J.skinning=N.skinning,J.morphTargets=N.morphTargets,J.morphNormals=N.morphNormals,J.morphColors=N.morphColors,J.morphTargetsCount=N.morphTargetsCount,J.numClippingPlanes=N.numClippingPlanes,J.numIntersection=N.numClipIntersection,J.vertexAlphas=N.vertexAlphas,J.vertexTangents=N.vertexTangents,J.toneMapping=N.toneMapping}function gm(w,N,J,V,W){N.isScene!==!0&&(N=at),he.resetTextureUnits();let Ae=N.fog,Be=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?N.environment:null,Te=$===null?C.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:lt.workingColorSpace,Ce=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ve=R.get(V.envMap||Be,Ce),it=V.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pt=!!J.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),ze=!!J.morphAttributes.position,mt=!!J.morphAttributes.normal,Wt=!!J.morphAttributes.color,Rt=bi;V.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Rt=C.toneMapping);let wt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,rn=wt!==void 0?wt.length:0,Ge=ae.get(V),fn=A.state.lights;if(be===!0&&(Pe===!0||w!==Y)){let Dt=w===Y&&V.id===H;Z.setState(V,w,Dt)}let yt=!1,rs=!1;V.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==fn.state.version||W.isBatchedMesh&&Ge.batching===!1||!W.isBatchedMesh&&Ge.batching===!0||W.isBatchedMesh&&Ge.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ge.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ge.instancing===!1||!W.isInstancedMesh&&Ge.instancing===!0||W.isSkinnedMesh&&Ge.skinning===!1||!W.isSkinnedMesh&&Ge.skinning===!0||W.isInstancedMesh&&Ge.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ge.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ge.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ge.instancingMorph===!1&&W.morphTexture!==null||Ge.envMap!==Ve||V.fog===!0&&Ge.fog!==Ae||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==Z.numPlanes||Ge.numIntersection!==Z.numIntersection)||Ge.vertexAlphas!==it||Ge.vertexTangents!==pt||Ge.morphTargets!==ze||Ge.morphNormals!==mt||Ge.morphColors!==Wt||Ge.morphTargetsCount!==rn||Ge.numLightProbeGrids!==sd(A.state.lightProbeGridArray)?yt=!0:(Ge.outputColorSpace!==Te||Ge.toneMapping!==Rt)&&(rs=!0):(yt=!0,Ge.__version=V.version);let an=Ge.currentProgram;(yt===!0||rs===!0)&&(an=rs===!0?mm(V,N,W,Te,Rt):Br(V,N,W),O&&V.isNodeMaterial&&O.onUpdateProgram(V,an,Ge));let ho=!1,qi=!1,as=!1,_t=an.getUniforms(),nn=Ge.uniforms;if(re.useProgram(an.program)&&(ho=!0,qi=!0,as=!0),V.id!==H&&(H=V.id,qi=!0),ho||Y!==w){re.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),_t.setValue(E,"projectionMatrix",w.projectionMatrix),_t.setValue(E,"viewMatrix",w.matrixWorldInverse);let Qt=_t.map.cameraPosition;Qt!==void 0&&Qt.setValue(E,Qe.setFromMatrixPosition(w.matrixWorld)),Ne.logarithmicDepthBuffer&&_t.setValue(E,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&_t.setValue(E,"isOrthographic",w.isOrthographicCamera===!0),Y!==w&&(Y=w,qi=!0,as=!0)}if(Ge.needsLights&&(fn.state.sunShadowMap.length>0&&_t.setValue(E,"sunShadowMap",fn.state.sunShadowMap,he),fn.state.directionalShadowMap.length>0&&_t.setValue(E,"directionalShadowMap",fn.state.directionalShadowMap,he),fn.state.spotShadowMap.length>0&&_t.setValue(E,"spotShadowMap",fn.state.spotShadowMap,he),fn.state.pointShadowMap.length>0&&_t.setValue(E,"pointShadowMap",fn.state.pointShadowMap,he)),W.isSkinnedMesh){_t.setOptional(E,W,"bindMatrix"),_t.setOptional(E,W,"bindMatrixInverse");let Dt=W.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),_t.setValue(E,"boneTexture",Dt.boneTexture,he))}W.isBatchedMesh&&(_t.setOptional(E,W,"batchingTexture"),_t.setValue(E,"batchingTexture",W._matricesTexture,he),_t.setOptional(E,W,"batchingIdTexture"),_t.setValue(E,"batchingIdTexture",W._indirectTexture,he),_t.setOptional(E,W,"batchingColorTexture"),W._colorsTexture!==null&&_t.setValue(E,"batchingColorTexture",W._colorsTexture,he));let Xn=J.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&ee.update(W,J,an),(qi||Ge.receiveShadow!==W.receiveShadow)&&(Ge.receiveShadow=W.receiveShadow,_t.setValue(E,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&N.environment!==null&&(nn.envMapIntensity.value=N.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=N_()),qi){if(_t.setValue(E,"toneMappingExposure",C.toneMappingExposure),Ge.needsLights&&bm(nn,as),Ae&&V.fog===!0&&fe.refreshFogUniforms(nn,Ae),fe.refreshMaterialUniforms(nn,V,_e,Fe,A.state.transmissionRenderTarget[w.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){let Dt=v,Qt=0;for(let Ti of A.state.lightProbeGridArray)Ti.texture!==null&&(Dt.textures[Qt]=Ti.texture,Dt.min[Qt]=Ti.boundingBox.min,Dt.max[Qt]=Ti.boundingBox.max,Dt.resolution[Qt]=Ti.resolution,Qt++);for(let Ti in Dt)Dt[Ti].length=Qt;nn.probesSH.value=Dt.textures,nn.probesMin.value=Dt.min,nn.probesMax.value=Dt.max,nn.probesResolution.value=Dt.resolution}Ir.upload(E,rd(Ge),nn,he)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ir.upload(E,rd(Ge),nn,he),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&_t.setValue(E,"center",W.center),_t.setValue(E,"modelViewMatrix",W.modelViewMatrix),_t.setValue(E,"normalMatrix",W.normalMatrix),_t.setValue(E,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let Dt=V.uniformsGroups;for(let Qt=0,Ti=Dt.length;Qt<Ti;Qt++){let cd=Dt[Qt];ke.update(cd,an),ke.bind(cd,an)}}return an}function bm(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.sunLights.needsUpdate=N,w.sunLightShadows.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function xm(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(w,N,J){let V=ae.get(w);V.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),ae.get(w.texture).__webglTexture=N,ae.get(w.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:J,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){let J=ae.get(w);J.__webglFramebuffer=N,J.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,J=0){$=w,k=N,G=J;let V=null,W=!1,Ae=!1;if(w){let Te=ae.get(w);if(Te.__useDefaultFramebuffer!==void 0){re.bindFramebuffer(E.FRAMEBUFFER,Te.__webglFramebuffer),X.copy(w.viewport),Se.copy(w.scissor),ge=w.scissorTest,re.viewport(X),re.scissor(Se),re.setScissorTest(ge),H=-1;return}else if(Te.__webglFramebuffer===void 0)he.setupRenderTarget(w);else if(Te.__hasExternalTextures)he.rebindTextures(w,ae.get(w.texture).__webglTexture,ae.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let it=w.depthTexture;if(Te.__boundDepthTexture!==it){if(it!==null&&ae.has(it)&&(w.width!==it.image.width||w.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(w)}}let Ce=w.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Ae=!0);let Ve=ae.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ve[N])?V=Ve[N][J]:V=Ve[N],W=!0):w.samples>0&&he.useMultisampledRTT(w)===!1?V=ae.get(w).__webglMultisampledFramebuffer:Array.isArray(Ve)?V=Ve[J]:V=Ve,X.copy(w.viewport),Se.copy(w.scissor),ge=w.scissorTest}else X.copy(qe).multiplyScalar(_e).floor(),Se.copy(Ye).multiplyScalar(_e).floor(),ge=Ze;if(J!==0&&(V=q),re.bindFramebuffer(E.FRAMEBUFFER,V)&&re.drawBuffers(w,V),re.viewport(X),re.scissor(Se),re.setScissorTest(ge),W){let Te=ae.get(w.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+N,Te.__webglTexture,J)}else if(Ae){let Te=N;for(let Ce=0;Ce<w.textures.length;Ce++){let Ve=ae.get(w.textures[Ce]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+Ce,Ve.__webglTexture,J,Te)}}else if(w!==null&&J!==0){let Te=ae.get(w.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Te.__webglTexture,J)}H=-1};function od(w){let N=ae.get(w);return(N.__readFormat!==w.format||N.__readType!==w.type)&&(N.__readFormat=w.format,N.__readType=w.type,N.__formatReadable=Ne.textureFormatReadable(w.format),N.__typeReadable=Ne.textureTypeReadable(w.type)),N}this.readRenderTargetPixels=function(w,N,J,V,W,Ae,Be,Te=0){if(!(w&&w.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=ae.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Be!==void 0&&(Ce=Ce[Be],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){re.bindFramebuffer(E.FRAMEBUFFER,Ce);try{let Ve=w.textures[Te],it=Ve.format,pt=Ve.type;w.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Te);let ze=od(Ve);if(ze.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ze.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-V&&J>=0&&J<=w.height-W&&E.readPixels(N,J,V,W,xe.convert(it),xe.convert(pt),Ae)}finally{let Ve=$!==null?ae.get($).__webglFramebuffer:null;re.bindFramebuffer(E.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(w,N,J,V,W,Ae,Be,Te=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=ae.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Be!==void 0&&(Ce=Ce[Be],Array.isArray(Ce)&&(Ce=Ce[0])),Ce)if(N>=0&&N<=w.width-V&&J>=0&&J<=w.height-W){re.bindFramebuffer(E.FRAMEBUFFER,Ce);let Ve=w.textures[Te],it=Ve.format,pt=Ve.type;w.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Te);let ze=od(Ve);if(ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mt=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,mt),E.bufferData(E.PIXEL_PACK_BUFFER,Ae.byteLength,E.STREAM_READ),E.readPixels(N,J,V,W,xe.convert(it),xe.convert(pt),0),E.bindBuffer(E.PIXEL_PACK_BUFFER,null);let Wt=$!==null?ae.get($).__webglFramebuffer:null;re.bindFramebuffer(E.FRAMEBUFFER,Wt);let Rt=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await Nf(E,Rt,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,mt),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,Ae),E.bindBuffer(E.PIXEL_PACK_BUFFER,null),E.deleteBuffer(mt),E.deleteSync(Rt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,J=0){let V=Math.pow(2,-J),W=Math.floor(w.image.width*V),Ae=Math.floor(w.image.height*V),Be=N!==null?N.x:0,Te=N!==null?N.y:0;he.setTexture2D(w,0),E.copyTexSubImage2D(E.TEXTURE_2D,J,0,0,Be,Te,W,Ae),re.unbindTexture()},this.copyTextureToTexture=function(w,N,J=null,V=null,W=0,Ae=0){let Be,Te,Ce,Ve,it,pt,ze,mt,Wt,Rt=w.isCompressedTexture?w.mipmaps[Ae]:w.image;if(J!==null)Be=J.max.x-J.min.x,Te=J.max.y-J.min.y,Ce=J.isBox3?J.max.z-J.min.z:1,Ve=J.min.x,it=J.min.y,pt=J.isBox3?J.min.z:0;else{let _t=Math.pow(2,-W);Be=Math.floor(Rt.width*_t),Te=Math.floor(Rt.height*_t),w.isDataArrayTexture?Ce=Rt.depth:w.isData3DTexture?Ce=Math.floor(Rt.depth*_t):Ce=1,Ve=0,it=0,pt=0}V!==null?(ze=V.x,mt=V.y,Wt=V.z):(ze=0,mt=0,Wt=0);let wt=xe.convert(N.format),rn=xe.convert(N.type),Ge;N.isData3DTexture?(he.setTexture3D(N,0),Ge=E.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(he.setTexture2DArray(N,0),Ge=E.TEXTURE_2D_ARRAY):(he.setTexture2D(N,0),Ge=E.TEXTURE_2D),re.activeTexture(E.TEXTURE0),re.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,N.flipY),re.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),re.pixelStorei(E.UNPACK_ALIGNMENT,N.unpackAlignment);let fn=re.getParameter(E.UNPACK_ROW_LENGTH),yt=re.getParameter(E.UNPACK_IMAGE_HEIGHT),rs=re.getParameter(E.UNPACK_SKIP_PIXELS),an=re.getParameter(E.UNPACK_SKIP_ROWS),ho=re.getParameter(E.UNPACK_SKIP_IMAGES);re.pixelStorei(E.UNPACK_ROW_LENGTH,Rt.width),re.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Rt.height),re.pixelStorei(E.UNPACK_SKIP_PIXELS,Ve),re.pixelStorei(E.UNPACK_SKIP_ROWS,it),re.pixelStorei(E.UNPACK_SKIP_IMAGES,pt);let qi=w.isDataArrayTexture||w.isData3DTexture,as=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){let _t=ae.get(w),nn=ae.get(N),Xn=ae.get(_t.__renderTarget),Dt=ae.get(nn.__renderTarget);re.bindFramebuffer(E.READ_FRAMEBUFFER,Xn.__webglFramebuffer),re.bindFramebuffer(E.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Qt=0;Qt<Ce;Qt++)qi&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,ae.get(w).__webglTexture,W,pt+Qt),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,ae.get(N).__webglTexture,Ae,Wt+Qt)),E.blitFramebuffer(Ve,it,Ve+Be,it+Te,ze,mt,ze+Be,mt+Te,E.DEPTH_BUFFER_BIT,E.NEAREST);re.bindFramebuffer(E.READ_FRAMEBUFFER,null),re.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(W!==0||w.isRenderTargetTexture||ae.has(w)){let _t=ae.get(w),nn=ae.get(N);re.bindFramebuffer(E.READ_FRAMEBUFFER,F),re.bindFramebuffer(E.DRAW_FRAMEBUFFER,B);for(let Xn=0;Xn<Ce;Xn++)qi?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,_t.__webglTexture,W,pt+Xn):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,_t.__webglTexture,W),as?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,nn.__webglTexture,Ae,Wt+Xn):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,nn.__webglTexture,Ae),W!==0?E.blitFramebuffer(Ve,it,Ve+Be,it+Te,ze,mt,ze+Be,mt+Te,E.COLOR_BUFFER_BIT,E.NEAREST):as?E.copyTexSubImage3D(Ge,Ae,ze,mt,Wt+Xn,Ve,it,Be,Te):E.copyTexSubImage2D(Ge,Ae,ze,mt,Ve,it,Be,Te);re.bindFramebuffer(E.READ_FRAMEBUFFER,null),re.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else as?w.isDataTexture||w.isData3DTexture?E.texSubImage3D(Ge,Ae,ze,mt,Wt,Be,Te,Ce,wt,rn,Rt.data):N.isCompressedArrayTexture?E.compressedTexSubImage3D(Ge,Ae,ze,mt,Wt,Be,Te,Ce,wt,Rt.data):E.texSubImage3D(Ge,Ae,ze,mt,Wt,Be,Te,Ce,wt,rn,Rt):w.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,Ae,ze,mt,Be,Te,wt,rn,Rt.data):w.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,Ae,ze,mt,Rt.width,Rt.height,wt,Rt.data):E.texSubImage2D(E.TEXTURE_2D,Ae,ze,mt,Be,Te,wt,rn,Rt);re.pixelStorei(E.UNPACK_ROW_LENGTH,fn),re.pixelStorei(E.UNPACK_IMAGE_HEIGHT,yt),re.pixelStorei(E.UNPACK_SKIP_PIXELS,rs),re.pixelStorei(E.UNPACK_SKIP_ROWS,an),re.pixelStorei(E.UNPACK_SKIP_IMAGES,ho),Ae===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&E.generateMipmap(Ge),re.unbindTexture()},this.initRenderTarget=function(w){ae.get(w).__webglFramebuffer===void 0&&he.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?he.setTextureCube(w,0):w.isData3DTexture?he.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?he.setTexture2DArray(w,0):he.setTexture2D(w,0),re.unbindTexture()},this.resetState=function(){k=0,G=0,$=null,re.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var Mp={},U_=i=>Mp[i]||(Mp[i]=(e=>[e.r,e.g,e.b])(new De(i))),ye=Math.PI,Le=i=>{let e=Math.sin(i*127.1+11.7)*43758.5453;return e-Math.floor(e)},O_=new Sn,B_=new Xt,k_=new L,z_=new L(1,1,1),st=class{constructor(){this.p=[],this.n=[],this.c=[],this.helices=[],this.base=new Xe,this.sym=!1}geo(e,t,n=0,s=0,r=0,a=0,o=0,c=0,l){e.index?e=e.toNonIndexed():e=e.clone(),e.applyMatrix4(new Xe().compose(k_.set(n,s,r),B_.setFromEuler(O_.set(a,o,c)),l?new L(...l):z_)),e.applyMatrix4(this.base);let u=e.attributes.position.array,h=e.attributes.normal.array;for(let d=0;d<u.length;d+=9){let f=(u[d]+u[d+3]+u[d+6])/3,m=(u[d+1]+u[d+4]+u[d+7])/3,b=(u[d+2]+u[d+5]+u[d+8])/3,g=U_(typeof t=="function"?t(f,m,b,(h[d]+h[d+3]+h[d+6])/3,(h[d+1]+h[d+4]+h[d+7])/3,(h[d+2]+h[d+5]+h[d+8])/3):t);for(let p=0;p<9;p++)this.p.push(u[d+p]),this.n.push(h[d+p]);this.c.push(...g,...g,...g)}return this}b(e,t,n,s,r=0,a=0,o=0,c,l,u){return this.geo(new di(t,n,s),e,r,a,o,c,l,u)}b2(e,t,n,s,r,a,o,c=0,l=0,u=0){return this.b(e,t,n,s,r,a,o,c,l,u),this.b(e,t,n,s,-r,a,o,c,-l,-u)}cy(e,t,n,s,r=0,a=0,o=0,c,l,u,h=14){return this.geo(new fr(t,n,s,h),e,r,a,o,c,l,u)}sp(e,t,n,s,r,a=1,o=1,c=1,l=12,u=9,h){return this.geo(new $n(t,l,u,0,2*ye,0,h?ye/2:ye),e,n,s,r,0,0,0,[a,o,c])}bar(e,t,n,s,r,a=6){let o=new L(...s),c=new L(...r),l=c.clone().sub(o),u=new fr(n,t,l.length(),a);return u.applyQuaternion(new Xt().setFromUnitVectors(new L(0,1,0),l.normalize())),this.geo(u,e,...o.add(c).multiplyScalar(.5).toArray())}peau(e,t,n=!0,s=!1){let r=e[0].length,a=[],o=[],c=e.flat().reduce((h,d)=>h.map((f,m)=>f+d[m]),[0,0,0]).map(h=>h/(r*e.length));e.forEach(h=>h.forEach(d=>a.push(...d)));for(let h=0;h<e.length-1;h++)for(let d=0;d<r-(s?1:0);d++){let f=h*r+d,m=h*r+(d+1)%r,b=f+r,g=m+r;o.push(f,m,g,f,g,b)}let l=0;for(let h=0;h<o.length;h+=3){let d=g=>[0,1,2].map(p=>a[o[h+g]*3+p]-c[p]),[f,m,b]=[d(0),d(1),d(2)];l+=f[0]*(m[1]*b[2]-m[2]*b[1])-f[1]*(m[0]*b[2]-m[2]*b[0])+f[2]*(m[0]*b[1]-m[1]*b[0])}if(l<0)for(let h=0;h<o.length;h+=3)[o[h],o[h+1]]=[o[h+1],o[h]];let u=new ht;if(u.setAttribute("position",new Ke(a,3)),u.setIndex(o),u.computeVertexNormals(),this.geo(u,t),n)for(let h of[e[0],e[e.length-1]])this.poly(h,t);return this}poly(e,t){let n=e.reduce((a,o)=>[a[0]+o[0]/e.length,a[1]+o[1]/e.length,a[2]+o[2]/e.length],[0,0,0]),s=[];e.forEach((a,o)=>s.push(...n,...a,...e[(o+1)%e.length]));let r=new ht;return r.setAttribute("position",new Ke(s,3)),r.computeVertexNormals(),this.geo(r,t)}fus(e,t,n=20,s=0){return this.peau(e.map(([r,a,o,c,l=2])=>Array.from({length:n},(u,h)=>{let d=(h+.5)/n*2*ye,f=Math.cos(d),m=Math.sin(d),b=g=>Math.sign(g)*Math.abs(g)**(2/l);return[s+o*b(f),a+c*b(m),r]})),t)}aile(e,t,n){let s=[[0,0],[.05,.5],[.2,.95],[.4,1],[.7,.55],[1,.04]],r=([o,c,l,u,h],d)=>[...s.map(([f,m])=>[o*d,c+m*h*.62,l-f*u]),...s.slice(1,5).reverse().map(([f,m])=>[o*d,c-m*h*.38,l-f*u])],a=[];for(let o=0;o<e.length-1;o++){let c=Math.max(1,Math.round(Math.abs(e[o+1][0]-e[o][0])/1.1));for(let l=0;l<c;l++)a.push(e[o].map((u,h)=>u+(e[o+1][h]-u)*l/c))}return a.push(e[e.length-1]),this.peau(a.map(o=>r(o,1)),t),n||this.peau(a.map(o=>r(o,-1)),t),this}derive(e,t){let n=[[0,0],[.2,1],[.5,.9],[1,.05]];return this.peau(e.map(([s,r,a,o])=>[...n.map(([c,l])=>[l*o/2,s,r-c*a]),...n.slice(1,3).reverse().map(([c,l])=>[-l*o/2,s,r-c*a])]),t)}plat(e,t,n,s,r,a,o,c){let l=new Ta(new Bn(e.map(u=>new ce(...u))));return this.geo(l,t,n,s,r,a,o,c)}rond(e,t,n,s,r,a,o,c,l=24){return this.geo(new da(t,l),e,n,s,r,a,o,c)}insigne(e,t,n,s,r,a){let o=a?[0,a*ye/2,0]:[-ye/2,0,0],c=u=>a?[n+a*u,s,r]:[n,s+u,r],l=(u,h)=>[[-h,-u],[h,-u],[h,-h],[u,-h],[u,h],[h,h],[h,u],[-h,u],[-h,h],[-u,h],[-u,-h],[-h,-h]];return e==="de"&&(this.plat(l(t,t*.42),"#ffffff",...c(.02),...o),this.plat(l(t,t*.22),"#0d0f12",...c(.045),...o)),e==="jp"&&(this.rond("#ffffff",t*1.1,...c(.02),...o),this.rond("#d8101f",t,...c(.045),...o)),(e==="gb"||e==="fr")&&(e==="gb"?["#1f3f9a","#ffffff","#c8202c"]:["#c8202c","#ffffff","#2450b8"]).forEach((h,d)=>this.rond(h,t*(1-d*.33),...c(.02+d*.02),...o)),(e==="us"||e==="us41")&&(this.rond("#17336f",t,...c(.02),...o),this.plat(Array.from({length:10},(u,h)=>{let d=h*ye/5+ye/2,f=h%2?t*.39:t*.97;return[Math.cos(d)*f,Math.sin(d)*f]}),"#ffffff",...c(.045),...o),e==="us41"&&this.rond("#cf2030",t*.3,...c(.07),...o)),this}helice(e,t,n,s){return this.helices.push([e,t,n,s]),this}fin(){let e=new ht;return e.setAttribute("position",new Ke(this.p,3)),e.setAttribute("normal",new Ke(this.n,3)),e.setAttribute("color",new Ke(this.c,3)),e.computeBoundingSphere(),e.helices=this.helices,e}};var Ps=(i,e,t=1,n=0)=>(s,r,a)=>Math.sin(s*.9*t+n)+Math.sin(a*.7*t+s*.5*t+1.3)+Math.sin((s-a)*.45*t+2)>.25?i:e,$e={},gh=$e,ni="#a9d3e6",hl="#4a4e52",Zt="#17191b",Ka="#1d1d1c";function fl(i,e,t,n){i.peau(e.map(([s,r,a],o)=>{let c=t*(a<.1?.75:1);return[[c,r,s],[c*.92,r+a*.62,s],[c*.5,r+a,s],[-c*.5,r+a,s],[-c*.92,r+a*.62,s],[-c,r,s]]}),ni),e.slice(1,-1).forEach(([s,r,a])=>{let o=t*1.02;i.bar(n,.035,.035,[o,r,s],[o*.93,r+a*.63,s],4).bar(n,.035,.035,[o*.93,r+a*.63,s],[o*.5,r+a*1.02,s],4).bar(n,.035,.035,[o*.5,r+a*1.02,s],[-o*.5,r+a*1.02,s],4).bar(n,.035,.035,[-o*.5,r+a*1.02,s],[-o*.93,r+a*.63,s],4).bar(n,.035,.035,[-o*.93,r+a*.63,s],[-o,r,s],4)})}var Ls=(i,e)=>(t,n,s,r,a)=>a>-.3?i(t,n,s):e;$e.stuka=()=>{let i=new st,e=Ps("#4d5f43","#3a4836",1),t=Ls(e,"#8fb4c4");i.fus([[4.35,.05,.3,.3],[4.2,0,.55,.62],[3.4,-.02,.62,.78,2.4],[2,0,.64,.82,2.4],[.6,.05,.62,.8,2.3],[-1.6,.1,.55,.68],[-3.6,.22,.36,.46],[-5.9,.38,.1,.2]],t),i.sp(e(0,0,0),.3,0,.05,4.35,1,1,1.6),i.fus([[4.1,-.62,.3,.16],[3.9,-.72,.42,.34],[3,-.76,.4,.3],[2.2,-.6,.2,.12]],"#8fb4c4",12),i.b(Zt,.6,.42,.05,0,-.74,4.02),i.aile([[.45,-.3,1.75,2.95,.42],[2.1,-.92,1.65,2.75,.4],[6.1,-.02,1.1,1.75,.22],[6.85,.12,.75,1.1,.1]],t),i.b2("#39452f",3.9,.05,.34,4.3,-.55,-1.12,0,0,.22),i.aile([[.1,.42,-4.55,1.3,.13],[2.35,.42,-4.7,.95,.08]],t),i.b2(e(1,1,1),.06,.5,.6,2.36,.42,-5.1),i.bar(hl,.05,.05,[.25,0,-4.8],[1.4,.42,-5],5).bar(hl,.05,.05,[-.25,0,-4.8],[-1.4,.42,-5],5),i.derive([[.3,-4.3,1.6,.2],[1.2,-4.75,1.35,.15],[1.95,-5.15,.85,.08]],t),i.b("#f0c52a",.17,.5,.02,0,1,-6.02),fl(i,[[1.75,.72,.05],[1.05,.74,.78],[.2,.74,.86],[-.7,.72,.84],[-1.6,.68,.7],[-2.3,.62,.05]],.5,"#39452f"),i.bar(Zt,.03,.03,[0,1.25,-1.9],[0,1.45,-3],5);for(let n of[1,-1])i.fus([[2.15,-1.35,.1,.3],[1.9,-1.4,.24,.55],[1.35,-1.4,.27,.62],[.8,-1.35,.18,.42],[.35,-1.2,.05,.16]],"#4a5b45",12,n*2.1),i.cy(Ka,.38,.38,.2,n*2.1,-1.72,1.55,0,0,ye/2);i.cy("#5a5f55",.2,.2,1.5,0,-1.05,.7,ye/2).cy("#5a5f55",.02,.2,.45,0,-1.05,1.65,ye/2),i.b2("#5a5f55",.16,.16,.9,4.2,-.65,.3);for(let n of[1,-1])i.insigne("de",.62,n*5,.06,.3).insigne("de",.48,n*.5,.22,-2.9,n);return i.helice(0,.05,4.55,1.7).fin()};$e.bombardier=()=>{let i=new st,e=Ps("#56664a","#414e3b",.8),t=Ls(e,"#93b5c2");i.fus([[8.1,.1,.15,.2],[7.7,.1,.6,.62],[6.9,.1,.82,.85],[6,.1,.92,.95]],(n,s,r,a,o)=>Math.abs(r*2.2%1)<.14||Math.abs(n)<.06?"#39452f":ni,20),i.fus([[6,.1,.92,.95],[3,.12,.98,1.02],[0,.15,.95,1],[-4,.3,.65,.75],[-8.2,.55,.14,.25]],t,22),i.aile([[.5,-.35,3.2,4.4,.62],[3.2,-.25,2.9,4,.55],[8,.25,1.8,2.7,.32],[10.6,.52,.7,1.3,.12]],t),i.aile([[.1,.6,-6.2,2,.18],[3.2,.62,-6.6,1.2,.1],[3.9,.62,-7,.6,.06]],t),i.derive([[.7,-5.9,2.4,.25],[2.2,-6.8,1.7,.18],[2.9,-7.5,.8,.08]],t);for(let n of[1,-1])i.fus([[4.9,-.2,.3,.35],[4.6,-.2,.52,.6],[3,-.25,.55,.62],[.5,-.25,.35,.35],[-.8,-.2,.08,.1]],t,14,n*2.75),i.insigne("de",.8,n*7.6,.42,.6).insigne("de",.6,n*.84,.3,-3,n),i.helice(n*2.75,-.2,5.05,1.75);return fl(i,[[-.2,.95,.05],[-.8,1,.5],[-1.7,.98,.5],[-2.3,.92,.05]],.5,"#39452f"),i.fus([[1.8,-.9,.1,.1],[1.2,-1.05,.5,.42],[-1.4,-1.05,.5,.42],[-2.6,-.8,.1,.08]],"#93b5c2",12),i.fin()};var bh=i=>()=>{let e=new st,t=Ls(i.dessus,i.dessous);e.fus([[2.75,0,.5,.5],[2.6,0,.64,.64],[1.7,0,.68,.68]],i.capot,20),e.fus([[1.7,0,.64,.66],[.5,0,.58,.7],[-1.6,.06,.46,.58],[-4,.2,.22,.32],[-5.5*i.L,.3,.05,.1]],t,20),e.sp(i.cone,.24,0,0,2.85,1,1,1.7),e.cy(Zt,.42,.42,.02,0,0,2.77,ye/2),e.aile([[.35,-.42,1.75,2.5,.34],[3.2,-.15,1.55,2,.26],[5.4*i.E,.1,1.1,1.3,.14],[6*i.E,.16,.6,.6,.06]],t),e.aile([[.1,.3,-3.9,1.2,.12],[2.1,.32,-4.15,.75,.07],[2.45,.32,-4.5,.35,.04]],t),e.derive([[.25,-3.7,1.7,.16],[1.1,-4.3,1.15,.11],[1.6,-4.85,.5,.05]],t),fl(e,i.long?[[1,.6,.05],[.55,.6,.6],[-.4,.62,.68],[-1.5,.6,.62],[-2.4,.56,.5],[-3,.5,.05]]:[[.95,.6,.05],[.5,.6,.66],[-.4,.62,.7],[-1.3,.58,.4],[-1.9,.5,.05]],.42,i.cadre);for(let n of[1,-1])e.insigne("jp",.62,n*4.1,.1,.6).insigne("jp",.46,n*.42,.15,-2.1,n),i.spats&&(e.fus([[1.75,-1.25,.08,.16],[1.45,-1.3,.2,.42],[1,-1.3,.18,.38],[.5,-1.2,.05,.12]],i.dessous,10,n*1.9),e.cy(Ka,.32,.32,.16,n*1.9,-1.55,1.2,0,0,ye/2).bar(i.dessous,.12,.1,[n*1.9,-.3,1.1],[n*1.9,-1.2,1.15]));return i.torpille&&e.cy("#8d9197",.23,.23,4.6,0,-.9,.3,ye/2).sp("#6d2b22",.23,0,-.9,2.6,1,1,1.8).b("#7a5a35",.7,.05,.5,0,-.9,-2.05).b("#7a5a35",.05,.7,.5,0,-.9,-2.05),i.bombe&&e.cy("#474c50",.2,.2,1.3,0,-.75,.4,ye/2).cy("#474c50",.02,.2,.4,0,-.75,1.25,ye/2),e.helice(0,0,2.95,1.5).fin()},Tp=()=>"#c3c9bd";$e.zero=bh({dessus:Tp,dessous:"#d2d7cc",capot:"#1d2530",cone:"#a9adb0",cadre:"#8f968c",L:.82,E:1});$e.kate=bh({dessus:Ps("#2f5a36","#3b6b3f",.6),dessous:"#c2c8c0",capot:"#1d2530",cone:"#8c2f22",cadre:"#2f5a36",L:.95,E:1.25,long:1,torpille:1});$e.val=bh({dessus:Tp,dessous:"#d2d7cc",capot:"#1d2530",cone:"#8c2f22",cadre:"#8f968c",L:.92,E:1.18,long:1,spats:1,bombe:1});$e.p40=()=>{let i=new st,e=Ls(Ps("#5d6440","#4f5738",.6),"#9aa3a6");i.fus([[4.4,0,.2,.2],[4,-.05,.45,.5],[3,-.15,.52,.72],[1,0,.5,.68],[-1.6,.08,.4,.52],[-4.6,.25,.07,.15]],e),i.b(Zt,.5,.36,.05,0,-.55,3.72),i.aile([[.35,-.4,1.6,2.6,.34],[4.4,.05,1.1,1.7,.2],[5.65,.18,.5,.7,.06]],e),i.aile([[.1,.3,-3.3,1.1,.1],[1.9,.3,-3.6,.6,.06]],e),i.derive([[.25,-3.1,1.5,.15],[1.4,-3.9,.8,.07]],e),fl(i,[[.9,.6,.05],[.4,.62,.55],[-.6,.62,.55],[-1.5,.5,.05]],.4,"#4f5738");for(let t of[1,-1])i.insigne("us41",.62,t*4.1,.14,.1).insigne("us41",.42,t*.4,.12,-2,t),i.bar(hl,.07,.07,[t*1.4,-.5,.9],[t*1.4,-1.35,1]).cy(Ka,.35,.35,.18,t*1.4,-1.35,1,0,0,ye/2);return i.b(hl,.16,3.2,.06,0,0,4.5,0,0,.7),i.fin()};var G_=(i,e)=>(t,n,s,r,a)=>{for(let[o,c]of e)if(Math.abs(t)>o&&Math.abs(t)<c)return Math.floor((Math.abs(t)-o)/(c-o)*5)%2?"#1c1e20":"#f2f2ee";return i(t,n,s,r,a)};$e.c47=()=>{let i=new st,e=Ls(Ps("#5c6342","#525a3c",.3),"#8c969b"),t=(s,r,a,o,c)=>a<-2.8&&a>-4.8?Math.floor((a+4.8)/.4)%2?"#1c1e20":"#f2f2ee":e(s,r,a,o,c),n=[[9.4,-.1,.2,.25],[9,-.05,.75,.8],[8,.05,1.1,1.2],[6.6,.2,1.22,1.4],[3,.2,1.25,1.45],[0,.2,1.24,1.42]];for(let s=-.4;s>-5;s-=.4)n.push([s,.2+-s*.03,1.22+s*.04,1.4+s*.05]);n.push([-8,.6,.4,.6],[-10,.8,.06,.2]),i.fus(n,t,22),i.aile([[.8,-.7,3.6,4.6,.75],[4.2,-.7,3.5,4.4,.6],...[0,1,2,3,4,5].map(s=>[5.6+s*.46,-.6+s*.05,3.1-s*.18,4-s*.12,.52-s*.02]),[13,.35,.4,1.8,.2],[14.3,.5,-.4,.7,.06]],G_(e,[[5.6,7.901]])),i.aile([[.2,.8,-7,2.4,.2],[3.8,.85,-7.6,1.3,.1]],e),i.derive([[.9,-5.6,3.6,.25],[2,-7.2,2.6,.2],[3.7,-8.4,1.1,.08]],e),i.b(ni,1.75,.5,.7,0,1.12,7.6,-.45);for(let s=0;s<6;s++)i.b2(ni,.06,.32,.42,1.24,.5,5-s*1.15);for(let s of[1,-1])i.fus([[5.4,-.55,.5,.5],[5.2,-.55,.72,.72],[4,-.6,.74,.74],[1.6,-.7,.5,.5],[-.6,-.7,.08,.1]],e,16,s*2.9),i.insigne("us",.95,s*10,.24,.1).insigne("us",.75,s*1.14,.4,-1.7,s),i.helice(s*2.9,-.55,5.6,1.75);return i.fin()};$e.b17=()=>{let i=new st,e=Ls(Ps("#5a6040","#50573a",.25),"#8b9498");i.fus([[10,.1,.2,.25],[9.6,.1,.7,.75],[8.6,.15,1,1.05]],ni,18),i.fus([[8.6,.15,1,1.05],[5,.3,1.15,1.3],[0,.3,1.15,1.3],[-6,.5,.6,.8],[-11.5,.8,.15,.35]],e,22),i.aile([[.8,-.4,4,5.6,.9],[7,.15,3,4.2,.6],[14,.75,1.4,2.4,.26],[15.8,.9,.4,1,.08]],e),i.aile([[.2,.8,-8,3,.25],[5.6,.85,-9,1.5,.1],[6.5,.85,-9.6,.7,.06]],e),i.derive([[.8,-3.2,7.4,.3],[1.8,-6.2,5,.26],[4.2,-8.6,2.6,.16],[5,-9.5,1.1,.06]],e),i.b(ni,1.3,.6,.9,0,1.55,5.6,-.35).sp("#50573a",.55,0,1.6,4.2,1,.8,1).sp(ni,.6,0,-1.05,-1.5);for(let t of[1,-1]){for(let[n,s,r]of[[3.4,-.15,5.3],[6.9,.15,4.7]])i.fus([[r,s,.5,.5],[r-.25,s,.72,.72],[r-1.5,s,.7,.7],[r-4,s,.35,.35],[r-5,s,.06,.08]],e,14,t*n),i.helice(t*n,s,r+.2,1.75);i.insigne("us",1.05,t*12,.88,.7).insigne("us",.8,t*.93,.5,-3.4,t)}return i.fin()};$e.blenheim=()=>{let i=new st,e=Ls(Ps("#5b4a33","#3f5236",.8),"#8fa6ae");i.fus([[5.6,.1,.15,.2],[5.2,.1,.55,.6],[4,.1,.68,.8]],ni,16),i.fus([[4,.1,.68,.8],[0,.15,.66,.8],[-3,.3,.42,.5],[-6.8,.5,.07,.14]],e,18),i.aile([[.5,-.1,2.4,3.1,.5],[3,0,2.2,2.9,.42],[7.6,.5,1,1.4,.18],[8.6,.6,.5,.6,.05]],e),i.aile([[.1,.5,-5,1.5,.14],[2.9,.5,-5.4,.8,.07]],e),i.derive([[.5,-4.6,1.9,.18],[2.1,-5.7,.9,.08]],e),i.sp(ni,.5,0,.95,-.6,1,.8,1.2);for(let t of[1,-1])i.fus([[3.9,0,.4,.4],[3.7,0,.62,.62],[2.5,0,.6,.6],[.4,0,.1,.15]],e,14,t*2.2),i.insigne("gb",.85,t*6,.52,.55).insigne("gb",.5,t*.5,.3,-2,t),i.helice(t*2.2,0,4.1,1.6);return i.fin()};function xh(i,e,t,n,s,r,a,o){let c=[[-t/2+.15,.02],[t/2-.45,.02],[t/2-.05,n*.45],[t/2,n*.8],[t/2-.3,n],[-t/2+.25,n],[-t/2,n*.75],[-t/2-.02,n*.4]],l=new Bn(c.map(u=>new ce(-u[0],u[1])));for(let u of[1,-1]){i.geo(new ts(l,{depth:s,bevelEnabled:!1}),"#2e2b28",u*e-s/2,0,0,0,ye/2);for(let h=0;h<r;h++){let d=-t/2+.55+h*(t-1.15)/(r-1);i.cy(a,o,o,.1,u*(e+s/2+.02),o+.08,d,0,0,ye/2,14).cy(Zt,o*.35,o*.35,.14,u*(e+s/2+.02),o+.08,d,0,0,ye/2,8)}for(let h of[t/2-.38,-t/2+.38])i.cy(a,n*.33,n*.33,.1,u*(e+s/2+.03),n*.64,h,0,0,ye/2,14).cy(Zt,n*.12,n*.12,.14,u*(e+s/2+.03),n*.64,h,0,0,ye/2,8);for(let h=0;h<26;h++){let d=-t/2+.3+h*(t-.65)/25;i.b("#45403a",s+.03,.05,.06,u*e,n+.01,d)}}}$e.panzer=()=>{let i=new st,e="#6f7b80",t="#59646a",n="#838f94";xh(i,1.18,5.5,.98,.4,8,t,.24),i.b(e,1.9,.75,5.3,0,.75,0).b(e,2.9,.08,5.5,0,1.06,0).b(e,2.55,.48,3.6,0,1.33,-.35).b(n,2.55,.06,3.6,0,1.6,-.35).b(e,1.9,.5,.12,0,1.02,2.62,-.5).b(e,1.9,.1,1.1,0,1.18,2.05,.12).b(t,2.3,.12,1.3,0,1.66,-1.7);for(let s=0;s<6;s++)i.b(Zt,.8,.03,.06,.55,1.73,-1.25-s*.16).b(Zt,.8,.03,.06,-.55,1.73,-1.25-s*.16);i.peau([[1.62],[2.18]].map(([s],r)=>{let a=r?.86:1;return[[.95*a,s,1*a],[1.05*a,s,-.2],[.8*a,s,-1.15*a],[-.8*a,s,-1.15*a],[-1.05*a,s,-.2],[-.95*a,s,1*a]]}),e),i.b(t,1.1,.46,.3,0,1.92,.98).cy(t,.1,.12,.5,0,1.94,1.3,ye/2).cy(Zt,.055,.065,2,0,1.94,2.3,ye/2).cy(Zt,.085,.085,.16,0,1.94,3.3,ye/2).cy(t,.36,.4,.28,0,2.3,-.55).cy(n,.3,.3,.05,0,2.46,-.55).b(t,1.5,.34,.4,0,1.9,-1.32),i.b2(n,.5,.12,.4,1.2,1.17,2.2).b2("#6b5236",.1,.1,1.7,1.33,1.17,.2).cy("#3a3a38",.14,.14,.8,0,1.5,-2.75,0,0,ye/2);for(let s of[1,-1])i.insigne("de",.27,s*1.285,1.34,.5,s);return i.insigne("de",.4,.05,1.65,.95),i.fin()};$e.sherman=()=>{let i=new st,e="#66703f",t="#525b34",n="#7a8450";xh(i,1.12,5.8,1,.44,6,t,.27);let s=(r,a)=>i.geo(new ts(new Bn(r.map(o=>new ce(-o[0],o[1]))),{depth:a,bevelEnabled:!1}),(o,c,l,u,h)=>h>.9?n:e,-a/2,0,0,0,ye/2);s([[-2.75,1.1],[-2.6,1.72],[1.25,1.78],[2.55,1.16],[2.55,1.06],[-2.75,1.06]],2.62),s([[-2.7,.45],[2.3,.45],[2.85,.8],[2.8,1.1],[-2.7,1.1]],1.75),i.cy(e,.38,.38,1.75,0,.84,2.62,0,0,ye/2).b(t,.5,.35,.3,.55,1.72,1.45).b(t,.5,.35,.3,-.55,1.72,1.45).cy(Zt,.03,.03,.5,-.6,1.4,2.3,ye/2),i.fus([[1.35,2.05,.5,.25],[1.1,2.08,.82,.4],[.2,2.1,1.02,.46],[-.8,2.1,.95,.44],[-1.5,2.1,.6,.3]],e,18).b(t,.95,.5,.25,0,2.08,1.25).cy(Zt,.06,.075,2.3,0,2.1,2.4,ye/2).cy(t,.32,.32,.14,.35,2.56,-.25).bar(Zt,.035,.03,[.35,2.8,-.5],[.35,2.85,.8],5);for(let r of[1,-1])i.insigne("us",.33,r*1.31,1.45,-.4,r);return i.insigne("us",.5,0,1.79,-1.7),i.fin()};function pl(i,e){for(let[t,n,s,r]of e)for(let a of[1,-1])i.cy(Ka,s,s,r,a*t,s,n,0,0,ye/2,14).cy("#6a6a60",s*.5,s*.5,r+.03,a*t,s,n,0,0,ye/2,10)}var Ap=(i,e,t)=>()=>{let n=new st;if(pl(n,[[.85,2,.45,.24],[.85,-1.5,.45,.4]]),n.b(Zt,.8,.15,5.6,0,.7,0).b(i,1.15,.62,1.3,0,1.12,2.35).b(Zt,.8,.45,.05,0,1.1,3.01).b2(i,.42,.1,1.3,.8,.98,2.05).b(i,1.75,.7,1.2,0,1.15,1.1).b(ni,1.55,.55,1,0,1.75,1.05).b(i,1.72,.08,1.15,0,2.06,1.05).b2(i,.08,.55,.08,.8,1.75,1.6).b(i,2.2,.5,3.4,0,1.2,-1.3).b2("#e9e6d0",.2,.2,.05,.45,1.1,3.05),n.peau([.4,-.7,-1.8,-3].map((s,r)=>{let a=r%2?.97:1;return[[1.1,1.45,s],[1.08*a,2.1,s],[.7*a,2.55*a,s],[-.7*a,2.55*a,s],[-1.08*a,2.1,s],[-1.1,1.45,s]]}),e),t)for(let s of[1,-1])n.insigne(t,.32,s*1.105,1.85,-1.2,s);return n.fin()};$e.camion=Ap("#5b6468","#777a66");$e.camionus=Ap("#66703f","#8a875f","us");$e.semichenille=()=>{let i=new st,e="#6f7b80",t="#59646a";pl(i,[[.85,2.1,.46,.24]]),i.base.makeTranslation(0,0,-.95),xh(i,.86,3.6,.78,.3,5,t,.3),i.base.identity(),i.b(e,1.5,.5,5.5,0,.85,0),i.peau([[3,.75,1.2,.5],[2.1,.75,1.5,.72],[1.4,.7,1.7,.95],[-2.7,.7,1.9,.95],[-2.95,.8,1.7,.8]].map(([n,s,r,a])=>[[r*.42,s,n],[r*.58,s+a*.45,n],[r*.46,s+a,n],[-r*.46,s+a,n],[-r*.58,s+a*.45,n],[-r*.42,s,n]]),e),i.b("#2f3436",1.35,.06,3.6,0,1.63,-1).b(e,1.5,.5,.06,0,1.75,1.25,-.35);for(let n of[1,-1]){for(let s=0;s<4;s++)i.sp("#4d5a4e",.15,n*.45,1.86,.2-s*.75,1,.9,1.1,8,6).b("#6d7465",.4,.36,.26,n*.45,1.6,.2-s*.75);i.insigne("de",.27,n*1.06,1.1,-.9,n)}return i.bar(Zt,.035,.025,[0,1.95,1],[0,2,1.9],5).b(e,.6,.4,.04,0,1.95,1.25),i.fin()};$e.jeep=()=>{let i=new st,e="#66703f";pl(i,[[.62,1.05,.36,.18],[.62,-1.05,.36,.18]]),i.b(e,1.35,.4,3,0,.68,0).b(e,1.1,.2,1.1,0,.93,.95).b(ni,1.2,.45,.04,0,1.2,.35,-.15).b2("#4d5430",.45,.4,.45,.33,1,-.35).cy(Ka,.34,.34,.16,0,.95,-1.6,ye/2),i.insigne("us",.3,0,1.04,.95);for(let t of[.33,-.33])i.sp("#5c6238",.15,t,1.62,-.35).b("#77734f",.4,.5,.26,t,1.3,-.35);return i.fin()};var wp=i=>()=>{let e=new st;return pl(e,[[.95,0,.6,.16]]),e.b(i,2,.16,.2,0,.62,0).b(i,1.8,1,.06,0,1.15,.45,-.25).b(i,.35,.3,1.8,0,1.05,-.2,-.22).cy(i,.1,.13,2.6,0,1.55,1.7,ye/2-.22).cy(Zt,.11,.11,.12,0,1.83,2.96,ye/2-.22),e.bar(i,.1,.08,[.25,.55,-.3],[.95,.12,-3],6).bar(i,.1,.08,[-.25,.55,-.3],[-.95,.12,-3],6),e.fin()};$e.canon=wp("#5d676b");$e.canonfr=wp("#7b8466");var H_={de:{v:"#7b8773",p:"#6c7467",c:"#5d6b62",s:"#3b3a30"},fr:{v:"#a5975f",p:"#968a56",c:"#747d4e",s:"#6d5a35"},us:{v:"#a39c69",p:"#808154",c:"#6b7541",s:"#6d6a41"}};function _h(i,e,t){let n=H_[e],s="#d2a07c",r="#2f261d",a=(b,g,p,..._)=>{for(let y=0;y<_.length-1;y++)i.bar(b,g,p,_[y],_[y+1],7)},o={court1:{h:[0,.92,0],c:[0,1.38,.16],j:[[.1,.55,.32],[.1,.1,.12],[-.1,.5,-.1],[-.1,.28,-.5]],b:[[.3,1.15,.02],[.12,1.1,.36],[-.3,1.12,.1],[-.1,1.02,.42]],f:[[.28,.98,-.02],[-.2,1.18,.62]]},court2:{h:[0,.92,0],c:[0,1.38,.16],j:[[.1,.5,-.1],[.1,.28,-.5],[-.1,.55,.32],[-.1,.1,.12]],b:[[.3,1.15,.02],[.12,1.1,.36],[-.3,1.12,.1],[-.1,1.02,.42]],f:[[.28,.98,-.02],[-.2,1.18,.62]]},genou:{h:[0,.52,0],c:[0,.98,.08],j:[[.12,.5,.4],[.12,.06,.38],[-.12,.08,.05],[-.12,.06,-.42]],b:[[.3,.82,.14],[.1,.98,.42],[-.28,.85,.3],[-.02,.98,.68]],f:[[.1,.96,-.05],[.03,1.06,1]]},debout:{h:[0,.92,0],c:[0,1.4,0],j:[[.11,.5,.02],[.12,.08,0],[-.11,.5,.02],[-.12,.08,0]],b:[[.3,1.14,0],[.16,1.1,.3],[-.3,1.14,0],[-.12,1,.28]],f:[[.25,.92,.22],[-.22,1.34,.28]]}}[t];if(t==="couche"){i.bar(n.v,.19,.16,[0,.17,.35],[0,.16,-.25],9),a(n.p,.1,.08,[.1,.12,-.25],[.17,.1,-.7],[.2,.09,-1.1]),a(n.p,.1,.08,[-.1,.12,-.25],[-.2,.1,-.7],[-.26,.09,-1.1]),i.b2(r,.1,.1,.22,.23,.08,-1.18),a(n.v,.065,.05,[.18,.2,.32],[.28,.08,.6],[.08,.2,.8]),a(n.v,.065,.05,[-.18,.2,.32],[-.26,.08,.66],[-.03,.2,.95]),i.sp(s,.115,0,.33,.55),i.sp(n.c,.15,0,.36,.55,1,.95,1.15,12,6,1),i.bar("#4c3823",.03,.02,[.05,.24,.55],[.02,.26,1.45],5).b(n.s,.3,.16,.3,0,.36,.1);return}a(n.p,.105,.085,[.09,o.h[1],o.h[2]],o.j[0]),a(n.p,.085,.065,o.j[0],o.j[1]),a(n.p,.105,.085,[-.09,o.h[1],o.h[2]],o.j[2]),a(n.p,.085,.065,o.j[2],o.j[3]),i.b(r,.11,.1,.26,o.j[1][0],o.j[1][1]-.04,o.j[1][2]+.05).b(r,.11,.1,.26,o.j[3][0],o.j[3][1]-.04,o.j[3][2]+.05);let c=o.h,l=o.c;i.peau([0,.35,.8,1].map((b,g)=>{let p=[.17,.18,.23,.14][g],_=[.12,.12,.14,.09][g],y=c[1]-.06+(l[1]+.06-c[1])*b,v=c[2]+(l[2]-c[2])*b;return Array.from({length:10},(T,A)=>[Math.cos(A*ye/5)*p,y,v+Math.sin(A*ye/5)*_])}),n.v),i.cy("#3a2f22",.185,.185,.06,0,c[1]+.02,c[2]+.01,0,0,0,10),a(n.v,.068,.058,[.22,l[1]-.08,l[2]],o.b[0]),a(n.v,.055,.045,o.b[0],o.b[1]),a(n.v,.068,.058,[-.22,l[1]-.08,l[2]],o.b[2]),a(n.v,.055,.045,o.b[2],o.b[3]),i.sp(s,.05,...o.b[1]).sp(s,.05,...o.b[3]);let u=l[1]+.17,h=l[2]+.05;i.cy(s,.05,.06,.1,0,u-.1,h-.02).sp(s,.115,0,u,h,.9,1.1,1),i.sp(n.c,.15,0,u+.035,h,1,.95,1.12,12,6,1).cy(n.c,.152,e==="de"?.185:.17,e==="de"?.07:.03,0,u+.01,h,0,0,0,12),e==="fr"&&i.b(n.c,.03,.05,.24,0,u+.18,h),i.b(n.s,.32,.38,.15,0,l[1]-.16,l[2]-.19).cy(n.s,.06,.06,.34,0,l[1]+.06,l[2]-.19,0,0,ye/2,8);let[d,f]=o.f,m=d.map((b,g)=>d[g]+(f[g]-d[g])*.55);i.bar("#5b4227",.035,.028,d,m,5).bar("#23231f",.017,.014,m,f,5)}for(let i of["de","fr","us"])for(let e of["court1","court2","genou","debout","couche"])$e[`${i}_${e}`]=()=>{let t=new st;return _h(t,i,e),t.fin()};var V_=(i,e,t)=>t.forEach(([n,s,r,a=0,o="genou"])=>{i.base.makeRotationY(a).setPosition(n,s,r),_h(i,e,o),i.base.identity()});$e.canot=()=>{let i=new st,e="#4f5a50",t=[];for(let n=0;n<=28;n++){let s=n/28*2*ye,r=Math.cos(s),a=Math.sin(s),o=h=>Math.sign(h)*Math.abs(h)**.62,c=o(r)*.85,l=o(a)*2.6,u=Math.max(0,Math.abs(a)-.75)*.9;t.push(Array.from({length:9},(h,d)=>{let f=d/9*2*ye;return[c+Math.cos(f)*.26*r,.3+u+Math.sin(f)*.26,l+Math.cos(f)*.26*a]}))}return i.peau(t,e,!1).b("#3c443d",1.5,.06,4.6,0,.15,0),V_(i,"de",[[.45,.12,1.5],[-.45,.12,1.1],[.45,.12,.3],[-.45,.12,-.1],[.45,.12,-.9],[-.45,.12,-1.4]]),i.bar("#8a6a42",.03,.03,[.6,.9,.4],[1.4,-.1,.2],5).bar("#8a6a42",.03,.03,[-.6,.9,0],[-1.4,-.1,-.2],5).bar("#8a6a42",.03,.03,[.6,.9,-.8],[1.4,-.1,-1],5),i.fin()};$e.ponton=()=>{let i=new st;i.fus([[3.6,.15,.1,.1,3],[3,-.05,.55,.45,4],[-3,-.05,.55,.45,4],[-3.6,.15,.1,.1,3]].map(e=>e),"#59645f",12),i.p.length=i.n.length=i.c.length=0,i.peau([[4.4,.5,.15],[3.8,.95,.7],[-3.8,.95,.7],[-4.4,.5,.15]].map(([e,t,n])=>[[e,.55,t*.8],[e,.55-n,t*.55],[e,.55-n,-t*.55],[e,.55,-t*.8]]),"#5a6661");for(let e=0;e<20;e++)i.b(e%2?"#a88a5c":"#957849",4,.12,.28,0,.78,-2.86+e*.3);return i.b2("#6f5735",.16,.2,6,1.95,.92,0).b2("#54605b",.2,.25,6,1.2,.62,0),i.fin()};$e.bunker=()=>{let i=new st,e=(t,n,s,r,a)=>a>.5?"#8b9270":Le(Math.round(t*2)+Math.round(n*3)*7)>.5?"#a9a696":"#9c998a";i.peau([0,2.6,3.2].map((t,n)=>{let s=[1.06,1,.9][n];return[[5*s,t,3.2*s],[5*s,t,-4*s],[-5*s,t,-4*s],[-5*s,t,3.2*s],[-3.2*s,t,4.6*s],[3.2*s,t,4.6*s]]}),e),i.b("#c0bcaa",10.6,.5,1.4,0,2.95,4).b("#101110",4.4,.75,.3,0,1.75,4.78).b("#8d8a7b",5.2,.22,.7,0,1.25,4.7).b("#8d8a7b",5.2,.22,.7,0,2.3,4.7).cy(Zt,.09,.12,2.6,0,1.75,5.5,ye/2).b2("#8d8a7b",1.4,2.4,1.8,5.4,1.1,2.6);for(let t=0;t<16;t++)i.sp("#6f8248",.8+Le(t)*.6,-4.4+Le(t+9)*8.8,3.1,-3.4+Le(t+20)*5.6,1,.3,1,7,5);return i.fin()};$e.sacs=()=>{let i=new st;for(let e=0;e<4;e++)for(let t=0;t<9-e;t++){let n=-.9+(t+e*.5)*.225;i.sp(t%2?"#b5a476":"#a3936a",.36,Math.sin(n)*3,.16+e*.26,Math.cos(n)*3-1.8,1.2,.5,.7,7,5)}return i.fin()};$e.herisson=()=>{let i=new st,e="#6d4a35";for(let t of[[1,1,.2],[-1,1,.5],[.1,1,-1.1]]){let n=Math.hypot(...t),s=t.map(r=>r/n*1.1);i.base.makeTranslation(0,.85,0),i.bar(e,.1,.1,s.map(r=>-r),s,4),i.base.identity()}return i.fin()};$e.pieu=()=>new st().bar("#6b5136",.17,.14,[0,-.3,-1.6],[0,2.7,1.2],8).bar("#5c452e",.12,.12,[.05,0,1],[0,1.9,.4],7).cy("#3a3f3b",.3,.3,.16,0,2.85,1.3,.7).fin();$e.barbele=()=>{let i=new st;for(let t=0;t<3;t++)i.bar("#5a4028",.06,.05,[-3+t*3,0,0],[-3+t*3,1.3,0],5);let e=[];for(let t=0;t<=90;t++){let n=t*.7;e.push(new L(-3.4+t/90*6.8,.6+Math.cos(n)*.5,Math.sin(n)*.5))}return i.geo(new Aa(new es(e),180,.025,3),"#6a6f74"),i.fin()};$e.lcvp=()=>{let i=new st,e="#7f8b91",t="#66727a",n=[[4.6,.55,1.45],[2.5,.1,1.62],[-4.4,0,1.62],[-5.4,.1,1.5]];i.peau(n.map(([r,a,o])=>[[o,1.75,r],[o*.85,a-.35,r],[-o*.85,a-.35,r],[-o,1.75,r]]),(r,a,o,c,l)=>l>.5?"#4b555b":a<.35?"#4a565d":e),i.b2(t,.16,.25,9.6,1.6,1.85,-.3).b(e,2.7,.12,2.6,0,1.55,5.3,-.85).b2(t,.1,.1,2.6,1.2,1.63,5.35,-.85).b(t,3,.1,1.7,0,1.75,-4.4).b(e,.9,.6,.7,.7,2,-3.6);let s=[];for(let r=0;r<9;r++)for(let a of[-.95,0,.95])s.push([a,.75,3-r*.72,0,"debout"]);return s.filter((r,a)=>a%2===0).forEach(r=>{i.base.makeTranslation(r[0],r[1],r[2]),i.b("#8f8a5c",.46,.6,.3,0,.95,0).sp("#5a6236",.16,0,1.42,0,1,.95,1.1,8,5).b("#6d6a41",.36,.42,.2,0,1,-.24),i.base.identity()}),i.b("#ffffff",.02,.7,.5,1.64,1.3,-2.6).b("#ffffff",.02,.7,.5,-1.64,1.3,-2.6),i.fin()};$e.lcvpvide=()=>{let i=new st,e="#7f8b91",t="#66727a";return i.peau([[4.6,.3,1.45],[2.5,.1,1.62],[-4.4,0,1.62],[-5.4,.1,1.5]].map(([n,s,r])=>[[r,1.75,n],[r*.85,s-.35,n],[r*.8,s+.1,n],[-r*.8,s+.1,n],[-r*.85,s-.35,n],[-r,1.75,n]]),e,!1,!0),i.b("#4b555b",2.7,.1,9.4,0,.25,-.3).b2(t,.16,1.5,9.6,1.55,1.1,-.3).b(e,2.7,.12,2.6,0,.05,5.8,.22).b(t,3,1.4,.2,0,1,-5.2).b(e,.9,1.4,.7,.7,1.4,-3.9),i.fin()};$e.lct=()=>{let i=new st,e="#8794a0",t="#667584";i.peau([[24,1.8,4],[20,.4,4.8],[-24,0,4.8],[-28,.8,4.2]].map(([n,s,r])=>[[r,3.4,n],[r*.94,s-.6,n],[-r*.94,s-.6,n],[-r,3.4,n]]),(n,s,r,a,o)=>o>.5?"#59646c":e),i.b2(t,.7,1.6,46,4.5,4,0).b(e,8,.3,6,0,4.4,25.4,-.9).b(e,7.5,3.4,8,0,5,-22).b("#a3b0ba",5,2.2,4,0,7.4,-21).bar(t,.15,.1,[0,8,-22],[0,15,-22]).cy(t,.7,.8,3,2.4,7.5,-25);for(let n of[14,5,-4])i.b("#66703f",2.8,1.5,5.8,0,4,n).sp("#66703f",1.1,0,5,n+.2,1,.5,1.1).cy(Zt,.12,.14,3,0,5.1,n+2.4,ye/2);return i.fin()};function ml(i,e,t,n,s={}){let a=[],o=[],c=s.proue||2.2,l=s.poupe||.5;for(let d=0;d<=30;d++){let f=d/30,m=e/2-f*e,b=Math.min(1,f*c)**.62,g=Math.min(1,(1-f)/.3*(1-l)+l),p=Math.max(.03,Math.sin(b*ye/2))*g*t/2,_=p*(.55+.45*Math.min(1,f*3.2)),y=n*(1+(s.tonture||.28)*Math.max(0,1-f*2.6)**2+.05*Math.max(0,f-.7)),v=m+(f<.02?n*.35:0);a.push([[p,y,v],[(p+_)/2,y*.45,m],[_,0,m-(f<.1?n*.12:0)],[_*.8,-2,m],[-_*.8,-2,m],[-_,0,m-(f<.1?n*.12:0)],[-(p+_)/2,y*.45,m],[-p,y,v]]),o.push([p*.97,y-.25,v])}i.peau(a,(d,f,m)=>f<-.1?s.bas||"#6b2a22":s.coque||"#5f6c78",!1,!0),i.poly(a[30],s.coque||"#5f6c78");let u=[];for(let d=0;d<30;d++){let[f,m,b]=o[d],[g,p,_]=o[d+1];u.push(f,m,b,-g,p,_,-f,m,b,f,m,b,g,p,_,-g,p,_)}let h=new ht;h.setAttribute("position",new Ke(u,3)),h.computeVertexNormals();for(let d=1;d<h.attributes.normal.array.length;d+=3)h.attributes.normal.array[d]=Math.abs(h.attributes.normal.array[d]);return i.geo(h,s.pont||"#b08d5e"),d=>{let f=Math.max(0,Math.min(30,Math.round((e/2-d)/e*30)));return o[f][1]}}function dl(i,e,t,n,s,r,a,o,c,l=0){i.base.makeRotationY(c).setPosition(t,n,s),l&&i.cy(e,r*.85,r*.85,l+1,0,-l/2-.3,0,0,0,0,20),i.peau([0,.55,1].map((u,h)=>{let d=[1,1,.88][h],f=u*r*.62;return[[r*.72*d,f,r*.95*d],[r*d,f,0],[r*.75*d,f,-r*1.05*d],[-r*.75*d,f,-r*1.05*d],[-r*d,f,0],[-r*.72*d,f,r*.95*d]]}),e);for(let u=0;u<a;u++){let h=(u-(a-1)/2)*r*.5;i.cy("#4a545d",r*.055,r*.085,o,h,r*.36,r*.8+o/2,ye/2-.05,0,0,8)}i.base.identity()}var mh=(i,e,t,n,s,r=3.2)=>{i.bar(e,.7,.45,[0,t,n+1],[0,t+s,n],7).bar(e,.5,.35,[r,t,n-3.5],[.6,t+s,n],6).bar(e,.5,.35,[-r,t,n-3.5],[-.6,t+s,n],6),i.b(e,6,2.6,5,0,t+s+1,n).b("#2c3338",6.1,.8,5.1,0,t+s+1.3,n).b(e,5,1.6,4,0,t+s+3.2,n).b(e,6.6,.3,5.6,0,t+s-.4,n)},Ep=(i={})=>()=>{let e=new st,t=i.c||"#6b7a88",n=i.cl||"#8b9aa7",s=ml(e,186,32,7.5,{coque:t,proue:2.6,poupe:.35,pont:"#a48e6e"});for(let[r,a,o]of[[58,0,0],[45,4,0],[-42,4,ye],[-56,0,ye]])dl(e,t,0,s(r)+a,r,6.2,3,13,o,a);e.b(t,20,4.2,58,0,s(0)+2,1).b(n,14,3.4,40,0,s(0)+5.6,4).b("#a98a60",13.6,.15,39,0,s(0)+7.35,4),e.b(n,11,3.4,8,0,s(0)+9,22).b(n,9,2.8,6,0,s(0)+12,22).b("#2c3338",9.1,.9,6.1,0,s(0)+12.3,22).b(n,13,.4,5,0,s(0)+10.8,23),mh(e,n,s(0)+6,17,21,4),mh(e,n,s(0)+6,-15,20,4),e.cy(t,3,3.4,13,0,s(0)+13,2,0,0,0,18).cy("#1c2023",3.1,3.1,1.6,0,s(0)+19.2,2,0,0,0,18).cy("#0a0b0c",2.6,2.6,.1,0,s(0)+20.05,2);for(let r=0;r<6;r++)for(let a of[1,-1])e.cy("#4a545d",.2,.28,6,a*12.2,s(0)+2.2,24-r*9,0,0,a*ye/2-a*.08,8).b(t,2.5,2.4,3.4,a*10.2,s(0)+2,24-r*9);for(let r=0;r<4;r++)for(let a of[1,-1])e.fus([[3.2,s(0)+5.4,.1,.4],[1.6,s(0)+5.1,1,.8],[-2.4,s(0)+5.1,1,.8],[-3.2,s(0)+5.3,.5,.5]].map(([o,...c])=>[o+13-r*8,...c]),"#d9dcd8",8,a*8.6);return e.bar("#57636d",.35,.25,[0,s(-85),-84],[0,s(-85)+9,-91],6).b("#57636d",1.2,.5,16,6,s(-76)+2,-76).b("#57636d",1.2,.5,16,-6,s(-76)+2,-76),e.bar("#7a8791",.12,.1,[0,s(88),90],[0,s(88)+7,90],5),e.fin()};$e.cuirasse=Ep();$e.croiseur=Ep({c:"#7d8c99",cl:"#a0adb7"});$e.epave=()=>{let i=new st;return mh(i,"#4b4d4e",1,17,17,4),i.b("#4a4540",14,5,30,0,0,12,.05,0,.12),dl(i,"#54585a",0,1.5,-42,6.2,3,13,ye,3),dl(i,"#54585a",0,0,-56,6.2,3,13,ye+.1),i.b("#3f3b38",24,1.6,60,0,-.6,-45,.02).b("#3a3532",10,6,10,2,0,34,.3,.4,.2).cy("#3c3f41",3,3.3,9,1,4,0,.15,0,.1),i.fin()};$e.porteavions=()=>{let i=new st,e="#6c7276",t=258;ml(i,250,27,13,{coque:e,pont:"#5b6064",proue:3.2,poupe:.4}),i.b(e,25,7,190,0,14.5,-8);for(let s=0;s<16;s++)i.b2("#474c50",.3,3,7,12.6,14.5,80-s*11.4);let n=new Bn([[-13,-t/2+6],[-11,-t/2],[11,-t/2],[13,-t/2+6],[15,-60],[15,70],[11,t/2-14],[9,t/2-6],[-9,t/2-6],[-11,t/2-14],[-15,70],[-15,-60]].map(s=>new ce(...s)));i.geo(new ts(n,{depth:1,bevelEnabled:!1,curveSegments:2}),(s,r,a,o,c)=>Math.abs(c)>.5?"#c4a77c":"#5b6064",0,20,0,ye/2);for(let s=-110;s<116;s+=9)i.b("#a9845a",28,.06,.35,0,20.02,s);i.b("#f4f1e6",.7,.1,200,0,20.06,2).b2("#f4f1e6",.5,.1,170,9,20.06,-10);for(let s=0;s<7;s++)i.b(s%2?"#f4f1e6":"#d3202c",3.4,.1,9,-12+s*4,20.07,-118);i.rond("#f4f1e6",11.5,0,20.12,96,-ye/2,0,0,40).rond("#d8101f",10.5,0,20.16,96,-ye/2,0,0,40);for(let s of[62,0,-66])i.b("#a3835a",13,.08,13,0,20.08,s).b("#7d6242",12,.1,12,0,20.09,s);i.b("#7c8387",4.5,9,14,15.5,24,42).b("#969da1",5.5,2.6,9,15.5,29.5,42).b("#23282b",5.6,1,9.1,15.5,29.9,42).bar("#5b6064",.5,.25,[15.5,30,38],[15.5,44,37],6).b("#5b6064",6,.3,.5,15.5,39,37);for(let s of[20,10])i.cy("#474c50",2.1,2.1,10,17.5,15.5,s,0,0,1.15).cy("#111",1.8,1.8,.2,22.1,13.5,s,0,0,1.15);for(let[s,r]of[[14.5,88],[-14.5,88],[14.5,-70],[-14.5,-70],[-14.5,20]])i.cy("#5b6064",2.6,2.6,1.5,s,17.5,r).bar("#33383b",.16,.12,[s,18.5,r],[s+Math.sign(s)*4,21,r],5);return i.fin()};var Rp=(i,e)=>()=>{let t=new st,n=ml(t,114,12,5,{coque:i,pont:"#6f7a80",proue:1.9,poupe:.55,tonture:.5});for(let[s,r,a]of[[38,0,0],[30,2.4,0],[-28,2.4,ye],[-40,0,ye]])r&&t.b(e,6,r,7,0,n(s)+r/2,s),dl(t,i,0,n(s)+r,s,2.3,1,5.5,a);t.b(e,8,3,12,0,n(18)+1.5,18).b(e,6,2.6,7,0,n(18)+4.3,19).b("#23282b",6.1,.8,7.1,0,n(18)+4.7,19).bar(e,.4,.2,[0,n(18)+5,15],[0,n(18)+19,13],6).b(e,5,.25,.3,0,n(18)+14,13.5);for(let s of[6,-8])t.cy(i,1.7,2,8,0,n(0)+5,s,-.1,0,0,14).cy("#15181a",1.75,1.75,1.1,0,n(0)+8.6,s-.4,-.1,0,0,14);t.b(e,6,2.2,20,0,n(0)+1,-1).b(e,5,2.4,7,0,n(-20)+1.2,-20).cy("#4a545d",1.1,1.1,6,0,n(0)+3.2,-1,ye/2);for(let s of[1,-1])t.fus([[2.8,n(0)+2.8,.1,.3],[1.2,n(0)+2.6,.8,.6],[-2.6,n(0)+2.6,.7,.5]].map(([r,...a])=>[r+4,...a]),"#d9dcd8",8,s*4.6);return t.fin()};$e.destroyer=Rp("#7e8e9c","#a2b0bb");$e.destroyerj=Rp("#62696e","#7e868b");$e.transport=()=>{let i=new st,e="#76848f",t="#a9b5bd",n=ml(i,134,18,8.5,{coque:e,pont:"#8c8064",proue:3,poupe:.5});i.b(t,15,5,20,0,n(0)+2.5,0).b(t,13,3,13,0,n(0)+6.5,2).b("#23282b",13.1,.9,13.1,0,n(0)+6.9,2).b(t,11,2.4,7,0,n(0)+9.2,4).cy(e,2.4,2.6,9,0,n(0)+11,-3,0,0,0,16).cy("#15181a",2.45,2.45,1.4,0,n(0)+15.4,-3,0,0,0,16);for(let s of[46,26,-24,-44]){i.b("#6f6a55",9,1,11,0,n(s)+.6,s+(s>0?-7:7)).bar("#8c98a1",.5,.35,[0,n(s),s],[0,n(s)+17,s],7).b("#8c98a1",7,.4,.5,0,n(s)+11,s);for(let r of[1,-1])i.bar("#8c98a1",.22,.18,[r*2.5,n(s)+2,s],[r*3.4,n(s)+13,s-8],5)}for(let s=0;s<5;s++)for(let r of[1,-1])i.fus([[4,n(0)+5,.5,.5],[3,n(0)+5,1.2,.8],[-4,n(0)+5,1.2,.8]].map(([a,...o])=>[a+22-s*11,...o]),"#7f8b91",8,r*9.4);return i.fin()};$e.ballon=()=>{let i=new st;return i.fus([[9,0,.3,.3],[7,0,2.4,2.4],[3,0,3.4,3.4],[-2,0,3,3],[-7,0,1.2,1.3],[-9,0,.2,.2]],"#c5ccd0",18),i.aile([[1,0,-4.5,4.5,1],[5,.3,-6,3,.5]],"#b4bcc1").derive([[-.5,-4.5,4.5,1],[-4.8,-6,3,.5]],"#b4bcc1"),i.bar("#8c9499",.06,.06,[0,-3,0],[0,-60,0],4),i.fin()};$e.para=()=>{let i=new st,e=16,t=[];for(let n=0;n<=6;n++){let s=n/6*ye*.48;t.push(Array.from({length:e},(r,a)=>{let o=a/e*2*ye,c=4.2*Math.sin(s+.02)*(1+(n===6?.05*Math.cos(o*8):0));return[Math.cos(o)*c,6+3.4*Math.cos(s),Math.sin(o)*c]}))}i.peau(t,(n,s,r)=>Math.floor((Math.atan2(r,n)+ye)/(ye/8)+.5)%2?"#8a9558":"#a3ab6e",!1);for(let n=0;n<8;n++){let s=n/8*2*ye;i.bar("#e8e6d8",.02,.02,[Math.cos(s)*4.15,6.2,Math.sin(s)*4.15],[0,1.6,0],3)}return _h(i,"us","debout"),i.fin()};$e.caisson=()=>{let i=new st;i.b("#a5a69c",17,14,60,0,3,0).b("#8a8b82",13,.4,55,0,10.1,0);for(let e=0;e<6;e++)i.b("#a5a69c",16,.8,.8,0,10.2,-25+e*10);return i.cy("#5a625c",2.4,2.4,1.6,0,11,22).bar("#33383b",.2,.16,[0,12,22],[0,14.5,27],5),i.fin()};$e.mur=()=>{let i=new st;i.b("#ffffff",1,1,1,0,.5,0);let e=new Bn([[-.5,0],[.5,0],[0,.5]].map(t=>new ce(...t)));i.geo(new ts(e,{depth:1,bevelEnabled:!1}),"#ffffff",-.5,1,0,0,ye/2);for(let t of[.51,-.51])for(let n of[-.32,0,.32])i.plat([[-.06,-.16],[.06,-.16],[.06,.16],[-.06,.16]],"#3d4a55",n,.5,t,0,t<0?ye:0,0);return i.fin()};$e.toit=()=>{let i=new st;for(let e of[1,-1])i.poly([[-.54,1.56,0],[.54,1.56,0],[.54,.95,e*.6],[-.54,.95,e*.6]],"#ffffff");return i.b("#c9b8a6",.07,.4,.09,.28,1.55,.08),i.fin()};$e.arbre=()=>{let i=new st;i.cy("#5f4a33",.3,.45,3,0,1.5,0,0,0,0,6);let e=["#4f7f36","#5f933f","#41702f","#6da048"];for(let t=0;t<7;t++){let n=t*2.4,s=new gr(1.7+Le(t)*.8,t<4?1:0),r=s.attributes.position;for(let a=0;a<r.count;a++){let o=1+(Le(Math.round(r.getX(a)*31)+Math.round(r.getY(a)*57)+Math.round(r.getZ(a)*91))-.5)*.35;r.setXYZ(a,r.getX(a)*o,r.getY(a)*o,r.getZ(a)*o)}s.setAttribute("normal",new bt(Float32Array.from(r.array,(a,o)=>a/2.1),3)),i.geo(s,(a,o)=>e[Math.floor(Le(Math.round(a*5+o*9)+t)*4)],t?Math.cos(n)*1.7:0,4+(t?Le(t+5)*2.6:3.2),t?Math.sin(n)*1.7:0)}return i.fin()};$e.bosquet=()=>{let i=new st,e=["#4b7a34","#5a8c3c","#3f6c2f","#699c45"];for(let t=0;t<5;t++){let n=t*2.4,s=new gr(2+Le(t)*.8,t?0:1),r=s.attributes.position;s.setAttribute("normal",new bt(Float32Array.from(r.array,a=>a/2.4),3)),i.geo(s,(a,o)=>e[Math.floor(Le(Math.round(a*5+o*9)+t)*4)],t?Math.cos(n)*1.9:0,t?2.2+Le(t+5)*1.6:4.4,t?Math.sin(n)*1.9:0)}return i.fin()};$e.palmier=()=>{let i=new st;i.bar("#8a7150",.3,.2,[0,0,0],[.6,5,.2],6).bar("#8a7150",.2,.16,[.6,5,.2],[1.5,9,.5],6);for(let e=0;e<9;e++){let t=e*ye*2/9,n=Math.cos(t),s=Math.sin(t),r=a=>[1.5+n*a,9+.8*Math.sin(a*1.1)-a*a*.1,.5+s*a];for(let a=0;a<4;a++){let o=r(a),c=r(a+1),l=.5-a*.1;i.poly([[o[0]-s*l,o[1],o[2]+n*l],[o[0]+s*l,o[1],o[2]-n*l],[c[0]+s*l*.7,c[1],c[2]-n*l*.7],[c[0]-s*l*.7,c[1],c[2]+n*l*.7]],e%2?"#5d9440":"#4a7f36")}}return i.fin()};$e.hangar=()=>{let i=new st,e=[];for(let t of[-18,18])e.push(Array.from({length:12},(n,s)=>{let r=s/11*ye;return[Math.cos(r)*16,4+Math.sin(r)*8,t]}).concat([[-16,0,t],[16,0,t]]));i.peau(e,(t,n,s,r,a,o)=>Math.abs(o)>.5?"#d8d2bd":a>.1?Math.floor((s+18)/3)%2?"#7d9a8e":"#8ba79b":"#cfc8b1"),i.b("#454d50",22,7,.3,0,3.5,18.1);for(let t=0;t<6;t++)i.b("#5f696c",.3,7,.4,-10+t*4,3.5,18.15);return i.fin()};$e.cuve=()=>new st().cy("#ecebe2",12,12,10,0,5,0,0,0,0,28).cy("#c9cbc5",.5,12.2,1.6,0,10.8,0,0,0,0,28).bar("#9da19b",.3,.3,[12.3,0,0],[12.3,10,0],5).fin();$e.phare=()=>new st().cy("#f0eee6",2.5,3.4,26,0,13,0).fin();function vh(i,e){if(e===Wu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Rr||e===Ha){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Rr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Cp(i){let e=new Map,t=new Map,n=i.clone();return Ip(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Ip(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Ip(i.children[n],e.children[n],t)}var gl=class extends mi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Eh(t)}),this.register(function(t){return new Rh(t)}),this.register(function(t){return new Ch(t)}),this.register(function(t){return new Bh(t)}),this.register(function(t){return new kh(t)}),this.register(function(t){return new zh(t)}),this.register(function(t){return new Ph(t)}),this.register(function(t){return new Lh(t)}),this.register(function(t){return new Dh(t)}),this.register(function(t){return new Fh(t)}),this.register(function(t){return new wh(t)}),this.register(function(t){return new Nh(t)}),this.register(function(t){return new Ih(t)}),this.register(function(t){return new Oh(t)}),this.register(function(t){return new Uh(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new bl(t,dt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new bl(t,dt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Gh(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Bi.extractUrlBase(e);a=Bi.resolveURL(l,this.path)}else a=Bi.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new _r(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Np){try{a[dt.KHR_BINARY_GLTF]=new Hh(e)}catch(h){s&&s(h);return}r=JSON.parse(a[dt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Jh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case dt.KHR_MATERIALS_UNLIT:a[h]=new Ah;break;case dt.KHR_DRACO_MESH_COMPRESSION:a[h]=new Vh(r,this.dracoLoader);break;case dt.KHR_TEXTURE_TRANSFORM:a[h]=new Wh;break;case dt.KHR_MESH_QUANTIZATION:a[h]=new qh;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function W_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Ut(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var dt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Th=class{constructor(e){this.parser=e,this.name=dt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new De(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],mn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ss(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new La(u),l.distance=h;break;case"spot":l=new Pa(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),vi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Ah=class{constructor(){this.name=dt.KHR_MATERIALS_UNLIT}getMaterialType(){return un}extendParams(e,t,n){let s=[];e.color=new De(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],mn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Pt))}return Promise.all(s)}},wh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Eh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ce(r,r)}return Promise.all(s)}},Rh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Ch=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Ih=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Ph=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new De(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],mn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Pt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Lh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Dh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new De().setRGB(r[0],r[1],r[2],mn),Promise.all(s)}},Fh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IOR}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Nh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new De().setRGB(r[0],r[1],r[2],mn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Pt)),Promise.all(s)}},Uh=class{constructor(e){this.parser=e,this.name=dt.EXT_MATERIALS_BUMP}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Oh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Bh=class{constructor(e){this.parser=e,this.name=dt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},kh=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},zh=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},bl=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},Gh=class{constructor(e){this.name=dt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Hn.TRIANGLES&&l.mode!==Hn.TRIANGLE_STRIP&&l.mode!==Hn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(let m of h){let b=new Xe,g=new L,p=new Xt,_=new L(1,1,1),y=new Zn(m.geometry,m.material,d);for(let T=0;T<d;T++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,T),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,T),c.SCALE&&_.fromBufferAttribute(c.SCALE,T),y.setMatrixAt(T,b.compose(g,p,_));let v=null;for(let T in c)if(T==="_COLOR_0"){let A=c[T];y.instanceColor=new Pn(A.array,A.itemSize,A.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(v===null){let x=y.geometry;v=new ht,v.name=x.name;for(let M in x.attributes)v.setAttribute(M,x.attributes[M]);for(let M in x.morphAttributes)v.morphAttributes[M]=x.morphAttributes[M];x.index!==null&&v.setIndex(x.index),v.morphTargetsRelative=x.morphTargetsRelative;for(let M of x.groups)v.addGroup(M.start,M.count,M.materialIndex);x.boundingBox!==null&&(v.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(v.boundingSphere=x.boundingSphere.clone()),v.drawRange.start=x.drawRange.start,v.drawRange.count=x.drawRange.count,v.userData=Object.assign({},x.userData),y.geometry=v}let A=c[T];v.setAttribute(T,new Pn(A.array,A.itemSize,A.normalized))}Lt.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),f.push(y)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Np="glTF",Ja=12,Pp={JSON:1313821514,BIN:5130562},Hh=class{constructor(e){this.name=dt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ja),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Np)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ja,r=new DataView(e,Ja),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Pp.JSON){let l=new Uint8Array(e,Ja+a,o);this.content=n.decode(l)}else if(c===Pp.BIN){let l=Ja+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Vh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=dt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let h=jh[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=jh[u]||u.toLowerCase();if(a[u]!==void 0){let d=n.accessors[e.attributes[u]],f=Fr[d.componentType];l[h]=f.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let m in f.attributes){let b=f.attributes[m],g=c[m];g!==void 0&&(b.normalized=g)}h(f)},o,l,mn,d)})})}},Wh=class{constructor(){this.name=dt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},qh=class{constructor(){this.name=dt.KHR_MESH_QUANTIZATION}},xl=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,m=e*l,b=m-l,g=-2*f+3*d,p=f-d,_=1-g,y=p-d+h;for(let v=0;v!==o;v++){let T=a[b+v+o],A=a[b+v+c]*u,x=a[m+v+o],M=a[m+v]*u;r[v]=_*T+y*A+g*x+p*M}return r}},q_=new Xt,Xh=class extends xl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return q_.fromArray(r).normalize().toArray(r),r}},Hn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Fr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Lp={9728:Nt,9729:kt,9984:yc,9985:Ar,9986:Rs,9987:zn},Dp={33071:Nn,33648:nr,10497:ci},yh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},jh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},is={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},X_={CUBICSPLINE:void 0,LINEAR:fs,STEP:ds},Sh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function j_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new sn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:gi})),i.DefaultMaterial}function Ds(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function vi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function K_(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],d=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function J_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Y_(i){let e,t=i.extensions&&i.extensions[dt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Mh(t.attributes):e=i.indices+":"+Mh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Mh(i.targets[n]);return e}function Mh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Kh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Z_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var $_=new Xe,Jh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new W_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Ra(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Da(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new _r(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Ds(r,o,s),vi(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())r(u,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[dt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Bi.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=yh[s.type],o=Fr[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new bt(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=yh[s.type],l=Fr[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,b,g;if(f&&f!==h){let p=Math.floor(d/f),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,y=t.cache.get(_);y||(b=new l(o,p*f,s.count*f/u),y=new cr(b,f/u),t.cache.add(_,y)),g=new lr(y,c,d%f/u,m)}else o===null?b=new l(s.count*c):b=new l(o,d,s.count*c),g=new bt(b,c,m);if(s.sparse!==void 0){let p=yh.SCALAR,_=Fr[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,T=new _(a[1],y,s.sparse.count*p),A=new l(a[2],v,s.sparse.count*c);o!==null&&(g=new bt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let x=0,M=T.length;x<M;x++){let I=T[x];if(g.setX(I,A[x*c]),c>=2&&g.setY(I,A[x*c+1]),c>=3&&g.setZ(I,A[x*c+2]),c>=4&&g.setW(I,A[x*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return u.magFilter=Lp[d.magFilter]||kt,u.minFilter=Lp[d.minFilter]||zn,u.wrapS=Dp[d.wrapS]||ci,u.wrapT=Dp[d.wrapT]||ci,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Nt&&u.minFilter!==kt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,m){t.parse(d,f,m)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(d){l=!0;let f=new Blob([d],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(d){return new Promise(function(f,m){let b=f;t.isImageBitmapLoader===!0&&(b=function(g){let p=new zt(g);p.needsUpdate=!0,f(p)}),t.load(Bi.resolveURL(d,r.path),b,void 0,m)})})}let h=u.then(function(d){return l===!0&&o.revokeObjectURL(c),vi(d,a),d.userData.mimeType=a.mimeType||Z_(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[dt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[dt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[dt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new dr,gn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new hr,gn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return sn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[dt.KHR_MATERIALS_UNLIT]){let h=s[dt.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new De(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],mn),o.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,Pt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=At);let u=r.alphaMode||Sh.OPAQUE;if(u===Sh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Sh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==un&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ce(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==un&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==un){let h=r.emissiveFactor;o.emissive=new De().setRGB(h[0],h[1],h[2],mn)}return r.emissiveTexture!==void 0&&a!==un&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Pt)),Promise.all(l).then(function(){let h=new a(o);return r.name&&(h.name=r.name),vi(h,r),t.associations.set(h,{materials:e}),r.extensions&&Ds(s,h,r),h})}createUniqueName(e){let t=Et.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[dt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Fp(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=Y_(l),h=s[u];if(h)a.push(h.promise);else{let d;l.extensions&&l.extensions[dt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Fp(new ht,l,t),l.mode===Hn.TRIANGLE_STRIP?d=d.then(f=>vh(f,Ha)):l.mode===Hn.TRIANGLE_FAN&&(d=d.then(f=>vh(f,Rr))),s[u]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?j_(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let f=0,m=u.length;f<m;f++){let b=u[f],g=a[f],p,_=l[f];if(g.mode===Hn.TRIANGLES||g.mode===Hn.TRIANGLE_STRIP||g.mode===Hn.TRIANGLE_FAN||g.mode===void 0){let y=r.isSkinnedMesh===!0,v=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");y&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=y&&v?new ra(b,_):new Tt(b,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(g.mode===Hn.LINES)p=new oa(b,_);else if(g.mode===Hn.LINE_STRIP)p=new bs(b,_);else if(g.mode===Hn.LINE_LOOP)p=new ca(b,_);else if(g.mode===Hn.POINTS)p=new xs(b,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&J_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),vi(p,r),g.extensions&&Ds(s,p,g),t.assignFinalMaterial(p),h.push(p)}for(let f=0,m=h.length;f<m;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Ds(s,h[0],r),h[0];let d=new Rn;r.extensions&&Ds(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=h.length;f<m;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new jt(rl.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ys(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),vi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let h=a[l];if(h){o.push(h);let d=new Xe;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new aa(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],m=s.samplers[f.sampler],b=f.target,g=b.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,_=s.parameters!==void 0?s.parameters[m.output]:m.output;b.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",_)),l.push(m),u.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],m=h[2],b=h[3],g=h[4],p=[];for(let y=0,v=d.length;y<v;y++){let T=d[y],A=f[y],x=m[y],M=b[y],I=g[y];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let C=n._createAnimationTracks(T,A,x,M,I);if(C)for(let D=0;D<C.length;D++)p.push(C[D])}let _=new xr(r,void 0,p);return vi(_,s),_})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,$_)});for(let f=0,m=h.length;f<m;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,m=h[0];u.pivot=new L().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new ur:l.length>1?u=new Rn:l.length===1?u=l[0]:u=new Lt,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=a),vi(u,r),r.extensions&&Ds(n,u,r),r.matrix!==void 0){let h=new Xe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Rn;n.name&&(r.name=s.createUniqueName(n.name)),vi(r,n),n.extensions&&Ds(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,h=c.length;u<h;u++){let d=c[u];d.parent!==null?r.add(Cp(d)):r.add(d)}let l=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof gn||d instanceof zt)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}is[r.path]===is.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let u;switch(is[r.path]){case is.weights:u=Ni;break;case is.rotation:u=pi;break;case is.translation:case is.scale:u=Oi;break;default:n.itemSize===1?u=Ni:u=Oi;break}let h=s.interpolation!==void 0?X_[s.interpolation]:fs,d=this._getArrayFromAccessor(n);for(let f=0,m=c.length;f<m;f++){let b=new u(c[f]+"."+is[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Kh(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof pi?Xh:xl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Q_(i,e,t){let n=e.attributes,s=new In;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new L(c[0],c[1],c[2]),new L(l[0],l[1],l[2])),o.normalized){let u=Kh(Fr[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new L,c=new L;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let b=Kh(Fr[d.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new ln;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Fp(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=jh[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return lt.workingColorSpace!==mn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${lt.workingColorSpace}" not supported.`),vi(i,e),Q_(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?K_(i,e.targets,t):i})}var Up=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var _=new Uint8Array(p.length),y=0;y<p.length;++y){var v=p.charCodeAt(y);_[y]=v>96?v-97:v>64?v-39:v+4}for(var T=0,y=0;y<p.length;++y)_[T++]=_[y]<60?n[_[y]]:(_[y]-60)*64+_[++y];return _.buffer.slice(0,T)}function c(p,_,y,v,T,A,x){var M=p.exports.sbrk,I=v+3&-4,C=M(I*T),D=M(A.length),O=new Uint8Array(p.exports.memory.buffer);O.set(A,D);var q=_(C,v,T,D,A.length);if(q==0&&x&&x(C,I,T),y.set(O.subarray(C,C+v*T)),M(C-M(0)),q!=0)throw new Error("Malformed buffer data: "+q)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],d=0;function f(p){var _={object:new Worker(p),pending:0,requests:{}};return _.object.onmessage=function(y){var v=y.data;_.pending-=v.count,_.requests[v.id][v.action](v.value),delete _.requests[v.id]},_}function m(p){for(var _="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),y=new Blob([_],{type:"text/javascript"}),v=URL.createObjectURL(y),T=h.length;T<p;++T)h[T]=f(v);for(var T=p;T<h.length;++T)h[T].object.postMessage({});h.length=p,URL.revokeObjectURL(v)}function b(p,_,y,v,T){for(var A=h[0],x=1;x<h.length;++x)h[x].pending<A.pending&&(A=h[x]);return new Promise(function(M,I){var C=new Uint8Array(y),D=++d;A.pending+=p,A.requests[D]={resolve:M,reject:I},A.object.postMessage({id:D,count:p,size:_,source:C,mode:v,filter:T},[C.buffer])})}function g(p){var _=p.data;self.ready.then(function(y){if(!_.id)return self.close();try{var v=new Uint8Array(_.count*_.size);c(y,y.exports[_.mode],v,_.count,_.size,_.source,y.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:v},[v.buffer])}catch(T){self.postMessage({id:_.id,count:_.count,action:"reject",value:T})}})}return{ready:a,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,_,y,v,T){c(r,r.exports.meshopt_decodeVertexBuffer,p,_,y,v,r.exports[l[T]])},decodeIndexBuffer:function(p,_,y,v){c(r,r.exports.meshopt_decodeIndexBuffer,p,_,y,v)},decodeIndexSequence:function(p,_,y,v){c(r,r.exports.meshopt_decodeIndexSequence,p,_,y,v)},decodeGltfBuffer:function(p,_,y,v,T,A){c(r,r.exports[u[T]],p,_,y,v,r.exports[l[A]])},decodeGltfBufferAsync:function(p,_,y,v,T){return h.length>0?b(p,_,y,u[v],l[T]):a.then(function(){var A=new Uint8Array(p*_);return c(r,r.exports[u[v]],A,p,_,y,r.exports[l[T]]),A})}}})();var Za=i=>window.T3D_FICHIERS?.[i]||(document.querySelector('script[src*="tactique3d"]')?.src||"").replace(/tactique3d.*$/,"3d/")+i,ev="stuka bombardier zero kate val b17 blenheim planeur c47 p40 panzer sherman semichenille camion camionus jeep canon canonfr canot ponton lcvp lcvpvide lct bunker para croiseur cuirasse epave destroyer destroyerj porteavions de_debout de_court1 de_court2 de_genou de_couche us_debout us_court1 us_court2 us_genou us_couche fr_genou fr_debout".split(" "),kp=new Map,_l=new Map,Op=null,Ya=null,zp=i=>kp.get(i),tv=i=>{if(Ya)return Ya;let e=new ms,t=new Gt({side:Kt,vertexShader:"varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 v;void main(){float y=normalize(v).y;vec3 c=mix(vec3(.95,.97,1.),vec3(.34,.55,.9),smoothstep(0.,.8,y));c=mix(c,vec3(.33,.31,.24),smoothstep(.02,-.12,y));c+=vec3(9.,8.,6.4)*pow(max(0.,dot(normalize(v),normalize(vec3(-.55,.62,.4)))),90.);gl_FragColor=vec4(c,1.);}"});e.add(new Tt(new $n(5,48,32),t));let n=new Pr(i);return Ya=n.fromScene(e,.02).texture,n.dispose(),Ya},nv=i=>{let e=new sn({map:i,vertexColors:!0,roughness:.62,metalness:.08,side:At,envMap:Ya,envMapIntensity:.75});return e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*.16;")},e},Gp=(i,e)=>(tv(i),Op||=new gl().setMeshoptDecoder(Up),Promise.all(e.filter(t=>ev.includes(t)).map(t=>(_l.has(t)||_l.set(t,Op.loadAsync(Za("m/"+t+".glb")).then(n=>{let s=n.scene.getObjectByName("a"),r=n.scene.getObjectByName("b"),a=s.material.map;a.anisotropy=4,s.geometry.computeBoundingSphere(),kp.set(t,{a:s.geometry,b:r?.geometry,mat:nv(a),helices:n.scene.userData.helices||[],r:s.geometry.boundingSphere.radius})}).catch(()=>{_l.delete(t)})),_l.get(t))))),Sl=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]},Zh=(i,e)=>{let t=new hi(i);return t.colorSpace=Pt,t.anisotropy=8,e&&(t.wrapS=t.wrapT=ci),t},$h=i=>{let e;return()=>e||=i()},vl=$h(()=>{let[i,e]=Sl(1024,512),[t,n]=Sl(1024,512),s=["#33491f","#3e5a26","#4b6b2e","#5a7d38","#6b8f45","#809f55"];e.fillStyle="#43602a",e.fillRect(0,0,1024,512),n.fillStyle="#000",n.fillRect(0,0,1024,512),n.fillStyle=n.strokeStyle="#fff";let r=(o,c,l,u)=>{for(let h of[e,n])h.save(),h.translate(o,c),h.rotate(l),h.beginPath(),h.ellipse(0,0,u,u*.48,0,0,7),h.fill(),h.restore()};for(let o=0;o<2600;o++){let c=Le(o)*2*ye,l=Math.sqrt(Le(o+3e3))*238*(.74+.16*Math.sin(c*5+1)+.1*Math.sin(c*11)),u=256+Math.cos(c)*l,h=256+Math.sin(c)*l,d=o/2600*2.6+(1-(h+u*.4)/700)*2+Le(o+40)*1.4-.3;e.fillStyle=s[Math.max(0,Math.min(5,Math.floor(d)))],r(u,h,Le(o+9e3)*7,8+Le(o+6e3)*9)}for(let o=0;o<150;o++){let c=o/150,l=506-c*500,u=120*Math.sin(Math.min(1,c*3+.15)*ye/2)*(1-c*c*.75);for(let h of[1,-1])for(let d of[e,n])d===e&&(e.strokeStyle=["#4a6f30","#5d8a3c","#3d5f2a","#739c4b"][(o+(h>0?1:0))%4]),d.lineWidth=d===e?8:5.5,d.beginPath(),d.moveTo(640,l),d.quadraticCurveTo(640+h*u*.5,l-22,640+h*u,l+18),d.stroke()}e.strokeStyle="#a8a158";for(let o of[e,n])o.lineWidth=8,o.beginPath(),o.moveTo(640,512),o.lineTo(640,8),o.stroke();n.fillRect(800,0,224,512),e.fillStyle="#75624a",e.fillRect(800,0,224,512);for(let o=0;o<500;o++)e.fillStyle=Le(o)>.5?"rgba(40,30,20,.35)":"rgba(190,170,140,.25)",e.fillRect(800+Le(o+50)*224,Le(o+700)*512,3+Le(o)*5,14+Le(o+9)*40);let a=Zh(i);return a.alpha=new hi(t),a}),iv=[0,0,.5,1],Bp=[.5,0,.75,1],sv=[.82,.05,.98,.95],ss=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[]}q(e,[t,n,s,r],a=1,o,c=a){let l=e.map(d=>new L(...d)),u=o||l[1].clone().sub(l[0]).cross(l[3].clone().sub(l[0])).normalize(),h=[[t,n],[s,n],[s,r],[t,r]];for(let d of[0,1,2,0,2,3]){this.p.push(...e[d]);let f=Array.isArray(u)?u[d]:u;this.n.push(f.x,f.y,f.z),this.u.push(...h[d]);let m=d<2?a:c,b=Array.isArray(m)?m:[m,m,m];this.c.push(...b)}return this}tronc(e,t,n,s,r=6){for(let a=0;a<r;a++){let o=d=>{let f=d/r*2*ye;return[Math.cos(f),Math.sin(f)]},[c,l]=o(a),[u,h]=o(a+1);this.q([[e[0]+c*n,e[1],e[2]+l*n],[e[0]+u*n,e[1],e[2]+h*n],[t[0]+u*s,t[1],t[2]+h*s],[t[0]+c*s,t[1],t[2]+l*s]],sv,.8,[new L(c,0,l),new L(u,0,h),new L(u,0,h),new L(c,0,l)])}return this}touffe(e,t,n,s,r,a,o){let c=new L(e-r[0],(t-r[1])*1.1+.25,n-r[2]).normalize(),l=new L(Math.cos(o),.25*Math.sin(o*3),Math.sin(o)),u=l.clone().sub(c.clone().multiplyScalar(l.dot(c)*.72)).normalize(),h=c.clone().cross(u).normalize(),d=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([m,b])=>[e+(u.x*m+h.x*b)*s,t+(u.y*m+h.y*b)*s,n+(u.z*m+h.z*b)*s]),f=d.map(m=>new L(m[0]-r[0],m[1]-r[1]+.8,m[2]-r[2]).normalize());return this.q(d,iv,a,f)}fin(e,t={}){let n=new ht;return n.setAttribute("position",new Ke(this.p,3)),n.setAttribute("normal",new Ke(this.n,3)),n.setAttribute("uv",new Ke(this.u,2)),n.setAttribute("color",new Ke(this.c,3)),n.mat=()=>t.alphaTest?new wa({map:e(),alphaMap:e().alpha,vertexColors:!0,side:At,...t}):new sn({map:e(),vertexColors:!0,roughness:.9,side:At,...t}),n}},yl={alphaTest:.42},Yh=(i,e,t,n,s,r,a=1)=>{for(let o=0;o<s;o++){let c=o*2.399,l=1-(o+.5)/s*1.55,u=Math.sqrt(Math.max(.05,1-l*l)),h=.72+Le(o+r)*.3;i.touffe(e[0]+Math.cos(c)*u*t*h,e[1]+l*n*h,e[2]+Math.sin(c)*u*t*h,t*a*(.5+Le(o*3+r)*.18),e,.62+.42*(l*.5+.5)+(Le(o+r*7)-.5)*.16,o*1.7+r)}},Hp={arbre:()=>{let i=new ss;return i.tronc([0,0,0],[0,4,0],.42,.26),Yh(i,[0,6,0],3.1,3.3,34,1),i.fin(vl,yl)},bosquet:()=>{let i=new ss;for(let[e,t,n,s,r]of[[0,0,2.5,4.2,1],[2.1,1.1,1.9,3.1,5],[-1.7,1.7,2,3.4,9],[-.6,-2.2,1.9,3,13]])i.tronc([e,0,t],[e,s-1,t],.22,.14,4),Yh(i,[e,s,t],n,n*.95,n>2.2?15:10,r);return i.fin(vl,yl)},foret:()=>{let i=new ss;for(let[t,n,s,r,a]of[[0,0,2.5,4.2,1],[2.1,1.1,1.9,3.1,5],[-1.7,1.7,2,3.4,9],[-.6,-2.2,1.9,3,13]])Yh(i,[t,r,n],s,s*.95,s>2.2?6:4,a,1.45);let e=i.fin(vl,yl);return e.ombre=()=>{let t=[];for(let[s,r,a,o]of[[0,0,3,4.2],[2.1,1.1,2.3,3.1],[-1.7,1.7,2.4,3.4],[-.6,-2.2,2.3,3]])t.push(...new Ma(a,0).translate(s,o,r).attributes.position.array);let n=new ht;return n.setAttribute("position",new Ke(t,3)),n},e},palmier:()=>{let i=new ss;i.tronc([0,0,0],[.6,5,.2],.3,.2).tronc([.6,5,.2],[1.5,9,.5],.2,.15);for(let e=0;e<13;e++){let t=e*2.399,n=Math.cos(t),s=Math.sin(t),r=.35+Le(e)*.5,a=o=>[1.5+n*o*1.05,9+o*r-o*o*.17,.5+s*o*1.05];for(let o=0;o<4;o++){let c=a(o),l=a(o+1),u=.85;i.q([[c[0]-s*u,c[1]-.15,c[2]+n*u],[c[0]+s*u,c[1]-.15,c[2]-n*u],[l[0]+s*u,l[1]-.15,l[2]-n*u],[l[0]-s*u,l[1]-.15,l[2]+n*u]],[Bp[0],o/4,Bp[2],(o+1)/4],1.05)}}return i.fin(vl,yl)},mur:()=>{let i=new ss,e=[0,0,.625,1],t=[.625,0,1,1],n=[.66,.72,.98,.98];for(let s of[1,-1])i.q([[-.5*s,0,.5*s],[.5*s,0,.5*s],[.5*s,1,.5*s],[-.5*s,1,.5*s]],e).q([[.5*s,0,.5*s],[.5*s,0,-.5*s],[.5*s,1,-.5*s],[.5*s,1,.5*s]],t),i.q([[.5*s,1,.5],[.5*s,1,-.5],[.5*s,1.5,0],[.5*s,1.5,0]],n);return i.fin(rv)},toit:()=>{let i=new ss,e=[.02,.02,.1,.1];for(let c of[1,-1])i.q([[-.55,.93,c*.61],[.55,.93,c*.61],[.55,1.56,0],[-.55,1.56,0]].map(l=>c>0?l:[-l[0],l[1],l[2]]),[0,0,1,1]),i.q([[-.55,.88,c*.6],[.55,.88,c*.6],[.55,.94,c*.615],[-.55,.94,c*.615]],[0,.02,1,.06],.55);let t=.045,n=.085,s=1.25,r=1.82,a=.3,o=.06;for(let[c,l,u,h]of[[-t,n,t,n],[t,n,t,-n],[t,-n,-t,-n],[-t,-n,-t,n]])i.q([[a+c,s,o+l],[a+u,s,o+h],[a+u,r,o+h],[a+c,r,o+l]],e,[1.1,.8,.7]);return i.q([[a-t,r,o+n],[a+t,r,o+n],[a+t,r,o-n],[a-t,r,o-n]],e,.3),i.fin(av)}},rv=$h(()=>{let[i,e]=Sl(1024,512);e.fillStyle="#f4f0e6",e.fillRect(0,0,1024,512);for(let s=0;s<2600;s++){e.fillStyle=Le(s)>.5?"rgba(120,100,70,.05)":"rgba(255,255,255,.09)";let r=6+Le(s+9)*34;e.beginPath(),e.ellipse(Le(s+100)*1024,Le(s+5e3)*512,r,r*.6,0,0,7),e.fill()}let t=e.createLinearGradient(0,512,0,380);t.addColorStop(0,"rgba(70,60,48,.6)"),t.addColorStop(1,"rgba(70,60,48,0)"),e.fillStyle=t,e.fillRect(0,380,1024,132),e.fillStyle="#b8ab93",e.fillRect(0,486,1024,26);for(let s of[0,624,640,1008])for(let r=0;r<512;r+=32)e.fillStyle=r%64?"#d2c5ac":"#c4b69c",e.fillRect(s,r,r%64?16:24,30);let n=(s,r,a,o,c)=>{e.fillStyle="#cdbfa5",e.fillRect(s-8,r-10,a+16,o+22),e.fillStyle="#26323b",e.fillRect(s,r,a,o),e.fillStyle="rgba(150,190,215,.5)",e.beginPath(),e.moveTo(s,r),e.lineTo(s+a,r),e.lineTo(s,r+o*.7),e.fill(),e.strokeStyle="#efe9da",e.lineWidth=5,e.strokeRect(s,r,a,o),e.beginPath(),e.moveTo(s+a/2,r),e.lineTo(s+a/2,r+o),e.moveTo(s,r+o*.5),e.lineTo(s+a,r+o*.5),e.stroke();for(let l of[s-a*.5-9,s+a+9]){e.fillStyle=c,e.fillRect(l,r-4,a*.5,o+8),e.fillStyle="rgba(0,0,0,.22)";for(let u=0;u<o;u+=9)e.fillRect(l+3,r+u,a*.5-6,3)}};for(let s of[80,290,500])n(s,70,54,100,"#5f7a6c");for(let s of[80,500])n(s,296,54,110,"#5f7a6c");return e.fillStyle="#cdbfa5",e.fillRect(274,280,86,210),e.fillStyle="#5b4030",e.fillRect(284,290,66,200),e.fillStyle="#26323b",e.fillRect(292,300,50,44),n(790,90,50,90,"#5f7a6c"),n(790,300,50,96,"#5f7a6c"),Zh(i)}),av=$h(()=>{let[i,e]=Sl(1024,512);e.fillStyle="#8c8c8c",e.fillRect(0,0,1024,512);for(let t=0;t<22;t++)for(let n=-1;n<46;n++){let s=176+Le(n*7+t*131)*74,r=n*23+t%2*11.5,a=t*24;e.fillStyle=`rgb(${s},${s-Le(n+t*9)*10},${s-Le(n+t*5)*16})`,e.beginPath(),e.moveTo(r,a),e.lineTo(r+22,a),e.lineTo(r+22,a+18),e.quadraticCurveTo(r+11,a+30,r,a+18),e.fill(),e.fillStyle="rgba(0,0,0,.28)",e.fillRect(r,a,23,5),e.fillRect(r+21,a,2,20)}for(let t=0;t<90;t++)e.fillStyle=Le(t)>.6?"rgba(80,100,50,.16)":"rgba(30,25,20,.13)",e.beginPath(),e.ellipse(Le(t+20)*1024,Le(t+90)*512,20+Le(t)*50,10+Le(t+5)*26,0,0,7),e.fill();return Zh(i)}),Ml=()=>{let e=new Uint8Array(589824),t=(r,a)=>{let o=Math.sin(r*127.1+a*311.7)*43758.5453;return o-Math.floor(o)},n=(r,a)=>{let o=Math.floor(r),c=Math.floor(a),l=r-o,u=a-c;return l=l*l*(3-2*l),u=u*u*(3-2*u),(t(o,c)*(1-l)+t(o+1,c)*l)*(1-u)+(t(o,c+1)*(1-l)+t(o+1,c+1)*l)*u};for(let r=0;r<4;r++){let a=new Float32Array(36864);for(let o=0;o<192;o++)for(let c=0;c<192;c++){let l=c/192*2-1,u=o/192*2-1,h=r*37.3,d=0,f=.5,m=2.3;for(let g=0;g<5;g++){let p=Math.abs(n(l*m+h,u*m+h*.7+g*9)*2-1);d+=f*(1-p),f*=.52,m*=2.05}let b=Math.hypot(l,u)+(n(l*2.1+h+50,u*2.1)-.5)*.5;a[o*192+c]=Math.max(0,Math.min(1,(1-b)*1.55*(.35+d*.95)))}for(let o=0;o<192;o++)for(let c=0;c<192;c++){let l=a[o*192+c],u=(f,m)=>a[Math.max(0,Math.min(191,o+m))*192+Math.max(0,Math.min(191,c+f))],h=0;for(let f of[3,7,14])h+=l-u(-f,f);let d=((o+(r>>1)*192)*192*2+c+r%2*192)*4;e[d]=l*255,e[d+1]=Math.max(0,Math.min(255,128+h*150)),e[d+3]=255}}let s=new ui(e,384,384);return s.minFilter=s.magFilter=kt,s.needsUpdate=!0,s};var ov=100;async function Vp(i,e,t=1.5){let n=await(await fetch(e)).arrayBuffer(),s=new DataView(n),r=s.getUint32(0,!0),a=4,o=0,c=0,l=[];for(let M=0;M<r;M++){let I=s.getUint8(a),C=[I,s.getUint8(a+1)/4,s.getUint8(a+2),s.getUint8(a+3),s.getUint8(a+4),a+5];a+=5+I*4;let D=I===4&&C[4]===0;C.push(D),o+=I*3+(D?2:0),c+=I*6+(D?18:(I-2)*3),l.push(C)}let u=new Float32Array(o*3),h=new Float32Array(o*4),d=new Float32Array(o*2),f=new Uint32Array(c),m=0,b=0,g=i.u*t;for(let M=0;M<r;M++){let[I,C,D,O,q,F,B]=l[M],k=[],G=1e9;for(let ge=0;ge<I;ge++){let z=(s.getUint16(F+ge*4,!0)/65535-.5)*ov,me=(s.getUint16(F+ge*4+2,!0)/65535-.5)*i.D;k.push([z,me]),G=Math.min(G,i.alt(z,me))}let $=M*.61803%1,H=C*g,Y=(ge,z,me,we,Fe)=>(u.set([ge,z,me],m*3),h.set([G-.02,H,D===255?99:D/30,O===255?99:O/30],m*4),d.set([q*4+Fe,$],m*2),m++),X=m;for(let[ge,z]of k)Y(ge,0,z,0,0);for(let[ge,z]of k)Y(ge,1,z,1,1);for(let[ge,z]of k)Y(ge,1,z,1,2);for(let ge=0;ge<I;ge++){let z=(ge+1)%I;f.set([X+ge,X+I+ge,X+z,X+z,X+I+ge,X+I+z],b),b+=6}let Se=X+2*I;if(B){let ge=Math.hypot(k[1][0]-k[0][0],k[1][1]-k[0][1]),z=Math.hypot(k[2][0]-k[1][0],k[2][1]-k[1][1]),me=ge>=z?0:1,we=1+4.2/C,Fe=(ue,be)=>[(k[ue][0]+k[be][0])/2,(k[ue][1]+k[be][1])/2],_e=[0,1,2,3].map(ue=>(ue+me)%4),He=Y(...(ue=>[ue[0],we,ue[1]])(Fe(_e[3],_e[0])),1,2),rt=Y(...(ue=>[ue[0],we,ue[1]])(Fe(_e[1],_e[2])),1,2),[qe,Ye,Ze,te]=_e.map(ue=>Se+ue);f.set([qe,He,Ye,Ye,He,rt,Ze,rt,te,te,rt,He,te,He,qe,Ye,rt,Ze],b),b+=18}else{let ge=On.triangulateShape(k.map(z=>new ce(z[0],z[1])),[]);for(let[z,me,we]of ge)f.set([Se+z,Se+we,Se+me],b),b+=3}}let p=new ht;p.setAttribute("position",new bt(u,3)),p.setAttribute("aB",new bt(h,4)),p.setAttribute("aS",new bt(d,2)),p.setIndex(new bt(f.subarray(0,b),1)),p.boundingSphere=new ln(new L,90);let _=i.villeU={vRQ:{value:0},vVQ:{value:-999},vOQ:{value:0},vTyQ:{value:0},vCQ:{value:new St},vEQ:{value:i.o.effondre?1:0}},y="attribute vec4 aB;attribute vec2 aS;uniform float vRQ,vVQ,vOQ,vTyQ,vEQ;uniform vec4 vCQ;varying vec3 vCo;float hz(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}",v=`vec3 transformed=position;{float R=position.x<vVQ?vOQ:vRQ;float a=smoothstep(aB.z,aB.z+.05,R);if(vCQ.w>.5&&aB.z<90.)a=smoothstep(0.,1.3,vCQ.z-distance(position.xz,vCQ.xy));float b=smoothstep(aB.w,aB.w+.10,R);float ro=mod(aS.x,4.),ty=floor(aS.x/4.+.01);float r=hz(floor(position*vec3(97.,1.,97.)));float h=aB.y*position.y*mix(mix(1.,.5,a*vEQ*step(aB.w,90.)),ro>1.5?.20:.24+.5*r*r,b);transformed.y=aB.x+h+(ro>1.5?.03*b:0.);
    vec3 mur=ty<.5?vec3(.90,.83,.70):ty<2.5?vec3(.50,.62,.72):vec3(.38,.47,.27);vec3 toit=ty<.5?vec3(.83,.66,.53):ty<2.5?vec3(.40,.53,.64):vec3(.29,.38,.20);vec3 c=ro>1.5?toit:mur;c*=.9+.2*aS.y;
    vec3 ca=ro>1.5?vec3(.93,.52,.08):vec3(.84,.50,.15);if(vEQ>.5&&aB.w<90.)ca=ro>1.5?vec3(.30,.13,.52):vec3(.24,.11,.42);c=mix(c,ca*(.92+.16*aS.y),a);c=mix(c,ro>1.5?vec3(.075,.045,.04):vec3(.16,.10,.09)*(.8+.5*aS.y),b);vCo=c;}`,T=new sn({roughness:.9,flatShading:!0,side:At});T.onBeforeCompile=M=>{Object.assign(M.uniforms,_,i.unif),M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
`+y+"varying vec3 vQ;").replace("#include <begin_vertex>",v+"vQ=transformed;"),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vCo,vQ;uniform vec3 uF,uB;`).replace("#include <map_fragment>","diffuseColor.rgb*=vCo;").replace("#include <dithering_fragment>","float fo=min(uB.x-abs(vQ.x),uB.y-abs(vQ.z))/uB.z;gl_FragColor.rgb=mix(sRGBTransferOETF(vec4(uF,1.)).rgb,gl_FragColor.rgb,smoothstep(0.,1.,fo));")};let A=new br({side:At});A.onBeforeCompile=M=>{Object.assign(M.uniforms,_),M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
`+y).replace("#include <begin_vertex>",v)};let x=new Tt(p,T);x.customDepthMaterial=A,x.castShadow=x.receiveShadow=!0,x.frustumCulled=!1,i.scene.add(x),i.libere.push(p,T,A)}var Tl=class{constructor(e,t=1200){this.n=t;let n=this.g=new ht,s=(r,a)=>{let o=new bt(new Float32Array(t*a),a);return o.setUsage(Cr),n.setAttribute(r,o),o};this.p=s("position",3),this.d=s("dir",3),this.c=s("col",4),this.m=new Gt({transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,uniforms:{t:{value:9},asp:{value:1.5}},vertexShader:"attribute vec3 dir;attribute vec4 col;varying vec4 c;varying vec2 s;uniform float t,asp;void main(){c=col;vec4 a=projectionMatrix*modelViewMatrix*vec4(position,1.),b=projectionMatrix*modelViewMatrix*vec4(position+dir*.2,1.);vec2 v=(b.xy/b.w-a.xy/a.w)*vec2(asp,1.);float l=length(v);s=l>1e-6?vec2(v.x,-v.y)/l:vec2(0.);gl_Position=a;gl_PointSize=t*4.4;}",fragmentShader:`varying vec4 c;varying vec2 s;void main(){vec2 p=(gl_PointCoord-.5)*4.4;float us=c.w,l=-dot(p,s),e=abs(p.x*s.y-p.y*s.x);float d=mix(length(p)*2.,(abs(l)*.8+e)*1.55,us),w=fwidth(d);vec3 bord=mix(vec3(1.),vec3(.004,.02,.08),us);float tete=1.-smoothstep(1.-w,1.,d);float q=clamp(l/2.1,0.,1.),tr=(1.-smoothstep(.12,.24,e/(1.-q*.75+.01)))*step(.05,l)*(1.-q)*.8*step(.5,length(s));vec3 k=mix(c.rgb,bord,smoothstep(.62-w,.62+w,d));vec3 kt=mix(mix(c.rgb,vec3(1.),.25),c.rgb,us);float al=max(tete,tr);if(al<.02)discard;gl_FragColor=vec4(mix(kt,k,tete),al);
#include <colorspace_fragment>
}`}),this.o=new xs(n,this.m),this.o.frustumCulled=!1,this.o.renderOrder=9,e.add(this.o),this.k=0,this._=new De}vide(){this.k=0}met(e,t,n,s,r=0,a=0,o=0,c=0){if(this.k>=this.n)return;let l=Math.hypot(a,o,c)||1;this._.set(s),this.p.setXYZ(this.k,e,t,n),this.d.setXYZ(this.k,a/l,o/l,c/l),this.c.setXYZW(this.k,this._.r,this._.g,this._.b,r),this.k++}fin(e,t){this.o.visible=this.k>0,this.g.setDrawRange(0,this.k);for(let n of[this.p,this.d,this.c])n.needsUpdate=!0;this.m.uniforms.t.value=e,this.m.uniforms.asp.value=t||1.5}},Al=class{constructor(e){let t={transparent:!0,depthWrite:!1,toneMapped:!1,side:At};this.s=new Tt(new $n(1,96,64),new Gt({...t,uniforms:{a:{value:1}},vertexShader:"varying vec3 n,v;varying float y;void main(){vec4 q=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*position);v=normalize(-q.xyz);y=(modelMatrix*vec4(position,1.)).y;gl_Position=projectionMatrix*q;}",fragmentShader:`uniform float a;varying vec3 n,v;varying float y;void main(){if(y<0.)discard;float f=pow(1.-abs(dot(normalize(n),normalize(v))),3.);gl_FragColor=vec4(.80,.012,.02,(.07+.55*f)*a);
#include <colorspace_fragment>
}`})),this.f=new Tt(new kn(2,2).rotateX(-Math.PI/2),new Gt({...t,depthTest:!1,uniforms:{r:{value:1},l:{value:4},e:{value:.4}},vertexShader:"varying vec2 p;uniform float r;void main(){p=position.xz*r*1.05;gl_Position=projectionMatrix*modelViewMatrix*vec4(p.x,0.,p.y,1.);}",fragmentShader:`uniform float r,l,e;varying vec2 p;void main(){float d=length(p),w=fwidth(d),q=r-d;if(q<-w)discard;float t=smoothstep(l,0.,q),b=1.-smoothstep(e,e+w,q);gl_FragColor=vec4(mix(vec3(.80,.012,.02),mix(vec3(.80,.012,.02),vec3(1.),smoothstep(e*.72,e*.72+w,q)),b),max(t*t*.62,b)*smoothstep(-w,0.,q));if(gl_FragColor.a<.01)discard;
#include <colorspace_fragment>
}`})),this.s.renderOrder=7,this.f.renderOrder=4;for(let n of[this.s,this.f])n.frustumCulled=!1,n.visible=!1,e.add(n)}vide(){this.s.visible=this.f.visible=!1}met(e,t,n,s,r,a,o=1){if(r>0&&(this.s.visible=o>.01,this.s.position.set(e,t+s,n),this.s.scale.setScalar(r),this.s.material.uniforms.a.value=o),a>0){this.f.visible=!0,this.f.position.set(e,t+.2,n);let c=this.f.material.uniforms;c.r.value=a,c.l.value=Math.min(9,a),c.e.value=.75}}},wl=class{constructor(e,t=160){this.n=t;let n=new kn(2,2).rotateX(-Math.PI/2),s=this.g=new Ms;s.index=n.index,s.setAttribute("position",n.attributes.position);let r=(a,o)=>{let c=new Pn(new Float32Array(t*o),o);return c.setUsage(Cr),s.setAttribute(a,c),c};this.a=r("iP",4),this.r=r("iR",4),this.c=r("iC",3),this.d=r("iD",3),this.m=new Gt({transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,side:At,vertexShader:"attribute vec4 iP,iR;attribute vec3 iC,iD;varying vec2 p;varying vec4 r;varying vec3 c,d;void main(){p=position.xz*iP.w;r=iR;c=iC;d=iD;gl_Position=projectionMatrix*modelViewMatrix*vec4(iP.xyz+vec3(p.x,0.,p.y),1.);}",fragmentShader:`varying vec2 p;varying vec4 r;varying vec3 c,d;void main(){float l=length(p),w=fwidth(l),g=step(p.x,0.),R=mix(r.y,r.x,g);if(R<=0.)discard;float a=1.-smoothstep(R-w,R+w,l);float b=max(w*1.6,.045);vec3 k=mix(d,c,g);if(g<.5&&r.z>.5&&r.z<1.5){float s=abs(fract((p.x+p.y)*1.15)-.5)*2.;k=mix(k,vec3(1.),smoothstep(.62,.72,s)*.55);}float e=smoothstep(R-b-w,R-b,l);if(r.x>0.&&r.y>0.&&r.z<1.5)e=max(e,1.-smoothstep(w*.7,w*1.6,abs(p.x)));gl_FragColor=vec4(mix(k,vec3(1.),e),a*mix(r.w,1.,e));if(gl_FragColor.a<.01)discard;
#include <colorspace_fragment>
}`}),this.o=new Tt(s,this.m),this.o.frustumCulled=!1,this.o.renderOrder=3,e.add(this.o),this.k=0,this._=new De}vide(){this.k=0}met(e,t,n,s,r,a,o,c={}){if(this.k>=this.n||s<=0&&r<=0)return;let l=this.k++;this.a.setXYZW(l,e,t,n,Math.max(s,r)*1.08),this.r.setXYZW(l,s,r,c.raye?1:o?0:2,c.a??.85),this._.set(a),this.c.setXYZ(l,this._.r,this._.g,this._.b),this._.set(o||a),this.d.setXYZ(l,this._.r,this._.g,this._.b)}fin(){this.g.instanceCount=this.k,this.o.visible=this.k>0;for(let e of[this.a,this.r,this.c,this.d])e.needsUpdate=!0}};var ft=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),_n=i=>(i=ft(i))*i*(3-2*i),xt=(i,e,t)=>i+(e-i)*t,Vn=100;var cv={axe:"#17b07f",all:"#2f74f0",fr:"#2f74f0",urss:"#e0473c",neutre:"#ffffff",mer:"#bfe6ff"},yi=L,Qh=i=>new Promise((e,t)=>{let n=new Image;n.onload=()=>e(n),n.onerror=()=>t(new Error(i)),n.src=Za(i)}),lv=async i=>{let e=Za(i);return typeof e=="object"?e:(await fetch(e)).json()},Wp="float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float bru(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}",El=class{constructor(e,t){Object.assign(this,{nom:e,o:t,pret:null,scene:new ms})}charge(e){return this.pret||=this._charge(e).catch(t=>{throw this.pret=null,t})}async _charge(e){let t=this.o,[n,s,r]=await Promise.all([Qh(this.nom+".webp"),Qh(this.nom+"_h.png"),t.objets?lv(this.nom+"_o.json"):null,...(t.plages||[]).map(async B=>(this.plages||={})[B]=await Qh(B+".webp"))]),a=s.width,o=s.height,c=document.createElement("canvas");c.width=a,c.height=o;let l=c.getContext("2d",{willReadFrequently:!0});l.drawImage(s,0,0);let u=l.getImageData(0,0,a,o).data;this.u=Vn/(t.l*1e3),this.D=Vn*t.h/t.l;let h=this.u*t.ex,d=this.H=new Float32Array(a*o),f=this.eau=new Float32Array(a*o),m=t.zero??0;for(let B=0;B<a*o;B++)d[B]=(t.min+(u[B*4]*256+u[B*4+1])/65535*(t.max-t.min)-m)*h,f[B]=u[B*4+2]/255;this.w=a,this.h=o;let b=this.tx=new zt(n);b.colorSpace=Pt,b.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),b.needsUpdate=!0;let g=this.calque=document.createElement("canvas");g.width=1500,g.height=Math.round(1500*t.h/t.l),this.pinceau=g.getContext("2d"),this.ct=new hi(g),this.ct.colorSpace=Pt,this.ct.anisotropy=4;let p=Math.max(1,a/(t.maille||420)),_=Math.floor(a/p),y=Math.floor(o/p),v=new Float32Array((_+1)*(y+1)*3),T=new Float32Array((_+1)*(y+1)*2),A=new Float32Array((_+1)*(y+1)),x=new Float32Array(v.length),M=new Uint32Array(_*y*6),I=Vn/a*1.2,C=0;for(let B=0;B<=y;B++)for(let k=0;k<=_;k++){let G=B*(_+1)+k,$=(k/_-.5)*Vn,H=(B/y-.5)*this.D;v.set([$,this.alt($,H),H],G*3),T.set([k/_,1-B/y],G*2),A[G]=this.lire(f,$,H);let Y=this.alt($-I,H)-this.alt($+I,H),X=this.alt($,H-I)-this.alt($,H+I),Se=Math.hypot(Y,X,2*I);if(x.set([Y/Se,2*I/Se,X/Se],G*3),k<_&&B<y){let ge=G+_+1;M.set([G,ge,G+1,G+1,ge,ge+1],C),C+=6}}let D=new ht;D.setAttribute("position",new bt(v,3)),D.setAttribute("normal",new bt(x,3)),D.setAttribute("uv",new bt(T,2)),D.setAttribute("aEau",new bt(A,1)),D.setIndex(new bt(M,1));let O=this.unif={uT:{value:0},uC:{value:this.ct},uF:{value:new De(t.fond)},uB:{value:new L(Vn/2,this.D/2,t.fondu||0)},uN:{value:new ce(t.grain||0,t.grainF||8)},uV:{value:t.vagues??1},uE:{value:0}},q=new sn({map:b,roughness:.93});q.onBeforeCompile=B=>{Object.assign(B.uniforms,O),B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
attribute float aEau;varying float vE;varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vE=aEau;vP=position;`),B.fragmentShader=B.fragmentShader.replace("#include <common>",`#include <common>
uniform float uT,uV,uE;uniform sampler2D uC;uniform vec3 uF,uB;uniform vec2 uN;varying float vE;varying vec3 vP;${Wp}`).replace("#include <map_fragment>",`#include <map_fragment>
float eau=smoothstep(.35,.75,vE);{float n=bru(vP.xz*uN.y)*.5+bru(vP.xz*uN.y*2.7)*.3+bru(vP.xz*uN.y*7.1)*.2;diffuseColor.rgb*=1.+(n-.5)*uN.x*(1.-eau);vec4 k=texture2D(uC,vMapUv);k.a*=max(1.-eau,uE);diffuseColor.rgb=mix(diffuseColor.rgb,k.a>.001?k.rgb:vec3(0.),k.a);}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.32,eau);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{vec2 q=vP.xz*uV;float a=bru(q*2.2+uT*.35)-bru(q*2.2+vec2(.35,0.)+uT*.35),b=bru(q*2.4-uT*.3)-bru(q*2.4+vec2(0.,.35)-uT*.3);normal=normalize(normal+(viewMatrix*vec4(a,0.,b,0.)).xyz*.55*eau);}`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
if(uB.z>0.){float f=min(uB.x-abs(vP.x),uB.y-abs(vP.z))/uB.z;gl_FragColor.rgb=mix(sRGBTransferOETF(vec4(uF,1.)).rgb,gl_FragColor.rgb,smoothstep(0.,1.,f));}`)};let F=new Tt(D,q);return F.receiveShadow=!0,this.scene.add(F),this.libere=[D,q,b,this.ct],t.fondu||this.socle(),this.ciel(),t.mer!==void 0&&this.ocean(),t.decor&&t.decor(this,r),t.ville&&await Vp(this,Za(t.ville),t.villeEx),t.lignes&&this.frontieres(t.lignes),this.fait=!0,this}lire(e,t,n){let{w:s,h:r}=this,a=ft((t/Vn+.5)*s-.5,0,s-1.001),o=ft((n/this.D+.5)*r-.5,0,r-1.001),c=a|0,l=o|0,u=a-c,h=o-l,d=l*s+c;return(e[d]*(1-u)+e[d+1]*u)*(1-h)+(e[d+s]*(1-u)+e[d+s+1]*u)*h}alt(e,t){return this.lire(this.H,e,t)}ll(e,t){let n=this.o.b;return[((e-n[0])/(n[2]-n[0])-.5)*Vn,((n[3]-t)/(n[3]-n[1])-.5)*this.D]}f(e,t){return[(e-.5)*Vn,(t-.5)*Vn*this.o.h/this.o.l]}socle(){let n=[],s=[],r=new De,a=(h,d,f,m)=>{for(let b=0;b<160;b++){let g=[b/160,(b+1)/160].map(y=>{let v=xt(h,f,y),T=xt(d,m,y);return[v,this.alt(v,T),T,this.lire(this.eau,v,T)]}),[p,_]=g;for(let[y,v]of[[p,p[1]],[p,-2.6],[_,_[1]],[_,_[1]],[p,-2.6],[_,-2.6]])n.push(y[0],v,y[2]),r.set(y[3]>.5?v===-2.6?"#062a4a":"#0f5b86":v===-2.6?"#3b2c22":"#8a6a4a"),s.push(r.r,r.g,r.b)}},o=Vn/2,c=this.D/2;a(-o,c,o,c),a(o,c,o,-c),a(o,-c,-o,-c),a(-o,-c,-o,c);let l=new ht;l.setAttribute("position",new Ke(n,3)),l.setAttribute("color",new Ke(s,3));let u=new un({vertexColors:!0,side:At});this.scene.add(new Tt(l,u)),this.libere.push(l,u)}ciel(){let e=this.o,t=new Gt({side:Kt,depthWrite:!1,toneMapped:!1,uniforms:{a:{value:new De(e.fond)},b:{value:new De(e.zenith||e.fond)}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}",fragmentShader:`varying vec3 v;uniform vec3 a,b;void main(){float y=normalize(v).y;gl_FragColor=vec4(mix(a,b,smoothstep(0.,.55,y)),1.);
#include <colorspace_fragment>
}`}),n=new $n(10,24,16);this.dome=new Tt(n,t),this.dome.renderOrder=-10,this.dome.frustumCulled=!1,this.scene.add(this.dome),this.libere.push(n,t)}ocean(){let e=this.o,t=new ui(Float32Array.from(this.H),this.w,this.h,Er,xn);t.flipY=!1,t.minFilter=t.magFilter=Nt,t.needsUpdate=!0;let n=new kn(Vn,this.D,1,1);n.rotateX(-ye/2);let s=new sn({transparent:!0,roughness:.3,color:"#ffffff"});s.onBeforeCompile=a=>{Object.assign(a.uniforms,this.unif,{uH:{value:t},uS:{value:new ce(this.w,this.h)},uK:{value:1/(this.u*e.ex)},uM:{value:this.u}}),this.merU=a.uniforms,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=(modelMatrix*vec4(position,1.)).xyz;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform float uT,uK,uM;uniform sampler2D uH;uniform vec2 uS;uniform vec3 uF,uB;varying vec3 vP;${Wp}float hh(vec2 p){vec2 q=clamp((p/vec2(uB.x*2.,uB.y*2.)+.5)*uS-.5,vec2(0.),uS-1.001),i=floor(q),f=q-i;ivec2 n=ivec2(i);return mix(mix(texelFetch(uH,n,0).r,texelFetch(uH,n+ivec2(1,0),0).r,f.x),mix(texelFetch(uH,n+ivec2(0,1),0).r,texelFetch(uH,n+ivec2(1,1),0).r,f.x),f.y);}`).replace("#include <map_fragment>","vec2 pm=vP.xz/uM;float pr=(vP.y-hh(vP.xz))*uK;float n1=bru(pm*.05+uT*.12),n2=bru(pm*.35-uT*.3),n3=bru(pm*1.3+uT*.5);pr+=sin(uT*.9+n1*5.)*.18;if(pr<0.)discard;vec3 cm=mix(vec3(.12,.47,.48),vec3(.012,.19,.31),smoothstep(0.,5.5,pr));cm*=.82+.36*n1;float ph=pr*3.2+uT*1.1+n1*3.5;float cr=pow(.5+.5*sin(ph),14.)*smoothstep(2.2,.3,pr)*smoothstep(.3,.95,n2*.7+n3*.3);float bord=smoothstep(.42,.03,pr)*(.55+.45*n3);float mou=smoothstep(.78,.95,n2*.6+n3*.4)*.3;float ec=clamp(cr*1.1+bord+mou,0.,1.);diffuseColor.rgb=mix(cm,vec3(.93,.96,.95),ec);diffuseColor.a=clamp(.55+pr*.35+ec,0.,.97);").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{float a=bru(pm*.12+uT*.25)-bru(pm*.12+vec2(.3,0.)+uT*.25)+.5*(bru(pm*.7+uT*.6)-bru(pm*.7+vec2(.3,0.)+uT*.6)),b=bru(pm*.13-uT*.2)-bru(pm*.13+vec2(0.,.3)-uT*.2);normal=normalize(normal+(viewMatrix*vec4(a,0.,b,0.)).xyz*.8);}`).replace("#include <dithering_fragment>","float f=min(uB.x-abs(vP.x),uB.y-abs(vP.z))/uB.z;gl_FragColor.rgb=mix(sRGBTransferOETF(vec4(uF,1.)).rgb,gl_FragColor.rgb,smoothstep(0.,1.,f));gl_FragColor.a=mix(1.,gl_FragColor.a,smoothstep(0.,1.,f));")},this.niveau=e.mer*this.u*e.ex;let r=this.mer=new Tt(n,s);r.position.y=this.niveau,r.receiveShadow=!0,r.renderOrder=1,this.scene.add(r),this.libere.push(n,s,t)}semis(e,t,n=!0){if(!t.length)return;let s=(Hp[e]||gh[e])(),r=s.mat?s.mat():new sn({vertexColors:!0,roughness:.85,side:At}),a=new Zn(s,r,t.length),o=new Xe,c=new Xt,l=new yi(0,1,0),u=new De;if(t.forEach(([h,d,f,m,b,g,p],_)=>{o.compose(new yi(h,this.alt(h,d),d),c.setFromAxisAngle(l,f),new yi(m,b,g)),a.setMatrixAt(_,o),p&&a.setColorAt(_,u.set(p))}),a.castShadow=n&&!s.ombre,a.receiveShadow=!0,a.frustumCulled=!1,this.scene.add(a),this.libere.push(s,r,a),n&&s.ombre){let h=s.ombre(),d=new un({colorWrite:!1,depthWrite:!1}),f=new Zn(h,d,t.length);f.instanceMatrix=a.instanceMatrix,f.castShadow=!0,f.frustumCulled=!1,this.scene.add(f),this.libere.push(h,d,f)}}frontieres(e){let t=[];for(let r of e){let a=r.map(o=>this.ll(...o));for(let o=0;o<a.length-1;o++){let[c,l]=[a[o],a[o+1]];if([c,l].some(b=>Math.abs(b[0])>Vn/2||Math.abs(b[1])>this.D/2))continue;let u=l[0]-c[0],h=l[1]-c[1],d=Math.hypot(u,h)||1,f=[-h/d*.09,u/d*.09],m=b=>this.alt(...b)+.06;t.push(c[0]+f[0],m(c),c[1]+f[1],c[0]-f[0],m(c),c[1]-f[1],l[0]+f[0],m(l),l[1]+f[1],l[0]+f[0],m(l),l[1]+f[1],c[0]-f[0],m(c),c[1]-f[1],l[0]-f[0],m(l),l[1]-f[1])}}let n=new ht;n.setAttribute("position",new Ke(t,3));let s=new un({color:"#ffffff",transparent:!0,opacity:.72,side:At,depthWrite:!1});this.scene.add(new Tt(n,s)),this.libere.push(n,s)}jette(){this.libere?.forEach(e=>e.dispose()),this.scene.clear(),this.pret=null,this.fait=!1,this.H=this.eau=null,this.libere=null}},uv=()=>{let i=document.createElement("canvas");i.width=128,i.height=512;let e=i.getContext("2d");for(let t=0;t<900;t++){let n=Le(t),s=10+n*46,r=Le(t+1e3)<.5?-1:1,a=Le(t+2e3)<.62,o=64+(a?r*s*(.85+Le(t+3e3)*.2):(Le(t+3e3)-.5)*24),c=n*505,l=2+Le(t+4e3)*6,u=(1-n)*(a?.34:.42),h=e.createRadialGradient(o,c,0,o,c,l);h.addColorStop(0,`rgba(255,255,255,${u})`),h.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=h,e.fillRect(o-l,c-l,2*l,2*l)}return new hi(i)},hv=()=>{let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d");e.translate(64,64);for(let t=0;t<60;t++)for(let n=0;n<3;n++)e.fillStyle=`rgba(20,22,24,${.05*(1-t/60)})`,e.beginPath(),e.moveTo(0,0),e.arc(0,0,62,n*2.0944,n*2.0944+.12+t*.012),e.fill();return e.fillStyle="rgba(30,32,35,.13)",e.beginPath(),e.arc(0,0,62,0,7),e.fill(),e.strokeStyle="rgba(240,200,60,.5)",e.lineWidth=3,e.beginPath(),e.arc(0,0,60,0,7),e.stroke(),new hi(i)},Rl=class{constructor(){this.g=new Rn,this.pools={},this.mat=new sn({vertexColors:!0,roughness:.68,metalness:.06,side:At}),this.mat.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <emissivemap_fragment>","diffuseColor.rgb*=1.18;totalEmissiveRadiance+=diffuseColor.rgb*.2;")},this.mm=new Xe,this.q=new Xt,this.eu=new Sn(0,0,0,"YXZ"),this.v=new yi,this.s=new yi,this.routes=new Map,this.rubans=new Map,this.etq=[];let e=this.nB=2600,t=new kn(1,1),n=this.bg=new Ms;n.index=t.index,n.setAttribute("position",t.attributes.position),n.setAttribute("uv",t.attributes.uv);let s=(a,o)=>{let c=new Pn(new Float32Array(e*o),o);return c.setUsage(Cr),n.setAttribute(a,c),c};this.aP=s("iP",4),this.aC=s("iC",4),this.aX=s("iX",3),this.bouf=new Tt(n,new Gt({transparent:!0,depthWrite:!1,blending:gc,blendSrc:bc,blendDst:Fa,uniforms:{m:{value:Ml()},uJ:{value:1}},vertexShader:"attribute vec4 iP,iC;attribute vec3 iX;varying vec2 u,p;varying vec4 c;varying float l;void main(){c=iC;l=iX.y;float t=floor(iX.z+.5);float a=iX.x,co=cos(a),si=sin(a);p=position.xy*2.;u=(uv+vec2(mod(t,2.),floor(t/2.)))*.5;vec4 q=modelViewMatrix*vec4(iP.xyz,1.);q.xy+=mat2(co,si,-si,co)*position.xy*iP.w;gl_Position=projectionMatrix*q;vec4 k=q;k.z=min(k.z+iP.w*1.15,-.05);k=projectionMatrix*k;gl_Position.z=k.z/k.w*gl_Position.w;}",fragmentShader:`uniform sampler2D m;uniform float uJ;varying vec2 u,p;varying vec4 c;varying float l;void main(){vec2 t=texture2D(m,u).rg;float d=t.r,a=mix(smoothstep(.04,.62,d),min(1.,d*d*1.9),l)*c.a;float o=mix(.42,1.5,t.g)*(.86+.22*p.y);vec3 f=mix(c.rgb*(.75+d),vec3(1.,.8,.42),smoothstep(.55,1.05,d+l*.12)*.8)*1.5;gl_FragColor=vec4(mix(c.rgb*o*uJ,f,l),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor=vec4(gl_FragColor.rgb*a,a*(1.-l*.35));}`})),this.bouf.frustumCulled=!1,this.bouf.renderOrder=6,this.g.add(this.bouf),this.B=[];let r=(a,o,c)=>{let l=new kn(1,1),u=new un({map:a,transparent:!0,depthWrite:!1,side:At,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),h=new Zn(l,u,o);return h.frustumCulled=!1,h.renderOrder=c,h.count=0,this.g.add(h),h};this.sil=r(uv(),500,2),this.hel=r(hv(),400,5),this.tr=new Zn(new di(1,1,1),new un({color:"#ffffff",toneMapped:!1}),900),this.tr.frustumCulled=!1,this.tr.setColorAt(0,new De("#fff")),this.g.add(this.tr),this.nuee=new Tl(this.g),this.disques=new wl(this.g),this.onde=new Al(this.g)}debut(e,t,n){this.M=e,this.legende=null,this.hud=null,this.bas=null,this.coupe=null,this.nuee.vide(),this.disques.vide(),this.onde.vide(),e.villeU&&(e.villeU.vCQ.value.w=0,e.villeU.vVQ.value=-999,e.villeU.vOQ.value=0),this.oeil=n?.position,this.s_=t;for(let s in this.pools)this.pools[s].count=0;this.B.length=0,this.sil.count=this.hel.count=this.tr.count=0,this.etq=[],this.rubans.forEach(s=>s.vu=!1),this.peint=null}fin(e){for(let r in this.pools){let a=this.pools[r];a.visible=a.count>0,a.instanceMatrix.needsUpdate=!0}for(let r of[this.sil,this.hel,this.tr])r.visible=r.count>0,r.instanceMatrix.needsUpdate=!0;this.tr.instanceColor&&(this.tr.instanceColor.needsUpdate=!0);let t=e.position,n=this.B;for(let r of n)r.d=(r.x-t.x)**2+(r.y-t.y)**2+(r.z-t.z)**2;n.sort((r,a)=>a.d-r.d);let s=Math.min(n.length,this.nB);for(let r=0;r<s;r++){let a=n[r];this.aP.setXYZW(r,a.x,a.y,a.z,a.t),this.aC.setXYZW(r,a.c[0],a.c[1],a.c[2],a.a),this.aX.setXYZ(r,a.r,a.l,a.k)}this.bg.instanceCount=s,this.aP.needsUpdate=this.aC.needsUpdate=this.aX.needsUpdate=!0,this.bouf.visible=s>0,this.rubans.forEach(r=>r.m.visible=r.vu),this.nuee.fin((this.ptt||11)*(this.ppx||1),this.asp),this.disques.fin()}pool(e,t){let n=t?e:e.replace(/~$/,""),s=this.pools[n];if(!s||s.count>=s.instanceMatrix.count){let r=s?s.count*2:48,a=new Zn(s?s.geometry:t?e.endsWith("~")?t.b:t.a:gh[n](),t?t.mat:this.mat,r);if(a.count=0,a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,a.detail=!!t,s){for(let o=0;o<s.count;o++)s.getMatrixAt(o,this.mm),a.setMatrixAt(o,this.mm);a.count=s.count,this.g.remove(s),s.dispose()}this.g.add(a),s=this.pools[n]=a}return s}pose(e,t,n,s,r=0,a=1,o=0,c=0){let l=this.M.o.ob*a,u=zp(e),h=u?.b&&this.oeil&&u.r*l/Math.hypot(t-this.oeil.x,n-this.oeil.y,s-this.oeil.z)<.02;u&&this.pools[e]&&!this.pools[e].detail&&(this.g.remove(this.pools[e]),this.pools[e].dispose(),delete this.pools[e]);let d=this.pool(h?e+"~":e,u),f=new Xe().compose(this.v.set(t,n,s),this.q.setFromEuler(this.eu.set(-o,r,c)),this.s.set(l,l,l));d.setMatrixAt(d.count++,f);for(let[m,b,g,p]of(u?u.helices:d.geometry.helices)||[])this.hel.count<400&&(this.mm.makeRotationZ(this.s_*23+m).scale(this.s.set(p*2,p*2,1)).setPosition(m,b,g),this.hel.setMatrixAt(this.hel.count++,this.mm.premultiply(f)));return{x:t,y:n,z:s,cap:r,k:l}}sol(e,t,n,s=0,r=1,a=0){let o=this.M.o.ob*r*2.2,c=Math.sin(s)*o,l=Math.cos(s)*o,u=(h,d)=>this.M.alt(h,d);return this.pose(e,t,u(t,n)+a,n,s,r,Math.atan2(u(t+c,n+l)-u(t-c,n-l),2*o),-Math.atan2(u(t+l,n-c)-u(t-l,n+c),2*o))}nav(e,t,n,s=0,r=1,a=100,o=1,c=0){let l=this.s_,u=this.M.niveau||0;return o&&this.sillage(t,n,s,a*this.M.o.ob*r,o),this.pose(e,t,u,n,s,r,Math.sin(l*.9+c)*.012,Math.sin(l*.7+c*2)*.02)}sillage(e,t,n,s,r=1){if(this.sil.count>=500)return;let a=s*2.6*r,o=s*.62;this.mm.makeRotationX(-ye/2);let c=new Xe().makeRotationY(n).multiply(this.mm).multiply(new Xe().makeScale(o,-a,1));c.setPosition(e+Math.sin(n)*(s*.5-a/2),(this.M.niveau||0)+.02,t+Math.cos(n)*(s*.5-a/2)),this.sil.setMatrixAt(this.sil.count++,c)}route(e){let t=JSON.stringify(e),n=this.routes.get(t);if(!n){let s=new es(e.map(r=>new yi(r[0],r[2]||0,r[1])),!1,"centripetal");s.arcLengthDivisions=60,n=r=>{r=ft(r);let a=s.getPointAt(r),o=s.getPointAt(Math.max(0,r-.01)),c=s.getPointAt(Math.min(1,r+.01));return{x:a.x,z:a.z,y:a.y,cap:Math.atan2(c.x-o.x,c.z-o.z),pente:Math.atan2(c.y-o.y,Math.hypot(c.x-o.x,c.z-o.z))}},this.routes.set(t,n)}return n}bouffee(e,t,n,s,r,a,o=0,c=0,l=0){a>.004&&this.B.length<this.nB&&this.B.push({x:e,y:t,z:n,t:s,c:r,a,l:o,r:c,k:l&3,d:0})}explosion(e,t,n,s,r=1,a="terre",o=0){let c=this.s_-s;if(c<0||c>7)return;let l=Le(s*13+e+n)*100,u=a==="eau",h=(f,m)=>Le(l+f*3.7+m*17);if(c<.16&&!u&&this.bouffee(e,t+r*.5,n,r*3.4,[1,.86,.5],1-c/.16,1,l,1),!u)for(let f=0;f<7;f++){let m=c*2.4,b=1-Math.exp(-m),g=h(f,1)*2*ye,p=ft(1-c/.8);this.bouffee(e+Math.cos(g)*r*.6*b,t+r*(.4+h(f,2)*1.2)*b,n+Math.sin(g)*r*.6*b,r*(.7+b*.9),[1,.12+.4*p*p,.01+.14*p*p],p**1.4*.85,.85,h(f,3)*6+c,f)}let d=u?12:11;for(let f=0;f<d;f++){let m=1-Math.exp(-c*(u?2.2:1.1)),b=h(f,4)*2*ye,g=r*(u?.45:.9)*h(f,5),p=u?r*3.4*h(f,6)*Math.max(0,c*1.9-c*c*.62):r*(.4+2.6*h(f,6))*m,_=u?ft(1-c/2.8):ft(1-c/(3.5+3*h(f,7)))*ft(c*6),y=u?[.8,.88,.93]:a==="noir"?[.07,.065,.06]:[.2+.1*h(f,8),.165+.08*h(f,8),.125+.05*h(f,8)];this.bouffee(e+Math.cos(b)*g*(1+m)+c*r*.12,t+Math.max(.05*r,p),n+Math.sin(b)*g*(1+m),r*(.8+1.9*m*(u?.7:1)),y,_*(u?.6:.78),0,h(f,9)*6+c*.15,f)}if(!u&&c<1.6)for(let f=0;f<9;f++){let m=f/9*2*ye,b=1-Math.exp(-c*3);this.bouffee(e+Math.cos(m)*r*2.4*b,t+r*.2,n+Math.sin(m)*r*2.4*b,r*.9,[.5,.44,.35],.3*(1-c/1.6),0,m,f)}}fumee(e,t,n,s=1,{s0:r=0,c:a=[.09,.085,.08],h:o=9,n:c=16,v:l=.16,vent:u=[.5,-.15],feu:h=1,a:d=.7,g:f=0}={}){let m=this.s_-r;if(m<0)return;let b=ft(m/2.5);for(let g=0;g<c;g++){let p=(m*l+g/c)%1;if(m*l<p-.001&&r>0)continue;let _=Le(g*7+e*3),y=p**.85;this.bouffee(e+(u[0]*p*p*o*.55+(_-.5)*.7*(1+p*2))*s,t+(.3+y*o)*s,n+(u[1]*p*p*o*.55+(Le(g*3+n)-.5)*.7*(1+p*2))*s,s*(1.1+p*4.6),[a[0]+p*.13,a[1]+p*.13,a[2]+p*.135],d*b*Math.sin(Math.min(1,p*5)*ye/2)*(1-p)**.8,0,_*6+m*.12,g)}if(h)for(let g=0;g<6;g++){let p=(m*1.5+g/6)%1;this.bouffee(e+(Le(g+e)-.5)*s*1.1,t+(.25+p*1.7)*s,n+(Le(g*5+n)-.5)*s*1.1,s*(1.35-p*.8)*h,[1,.1+.3*(1-p),.015],(1-p)*.85*b,.85,g+m*2,g)}}eclair(e,t,n,s,r,a=.13){let o=this.s_-r;o<0||o>1.2||(o<a&&this.bouffee(e,t,n,s*1.6,[1,.82,.45],1,1,r*9,2),this.bouffee(e+o*s*.4,t+o*s*.3,n,s*(.7+o*1.6),[.62,.6,.56],.45*(1-o/1.2),0,r,1))}tir(e,t,n,s=.5,r=.12,a=.05,o="#ffd27a"){let c=(this.s_-n)/s;if(c<0||c>1||this.tr.count>=900)return;let l=this.v.set(...e),u=new yi(...t),h=u.sub(l),d=h.length(),f=new Xe().compose(new yi(...e).addScaledVector(h,ft(c)),this.q.setFromUnitVectors(new yi(0,0,1),h.clone().normalize()),new yi(a,a,r*d));this.tr.setMatrixAt(this.tr.count,f),this.tr.setColorAt(this.tr.count++,new De(o))}rafales(e,t,n,s,r=7,a={}){let o=Math.floor((this.s_-n)*r);for(let c=Math.max(0,o-5);c<=o;c++){let l=n+c/r;if(l>s||l<n)continue;let u=a.ecart??1;this.tir(e,[t[0]+(Le(c+e[0])-.5)*u,t[1],t[2]+(Le(c*3+e[2])-.5)*u],l,a.d||.45,a.L||.16,a.e||.05,a.c),this.s_-l<.08&&this.bouffee(...e,a.f||.5,[1,.8,.4],1,1,c,2)}}flak(e,t,n,s,r,a,o,c=.5){for(let l=0;l<r;l++){let u=a+(o-a)*Le(l*3+r),h=this.s_-u;if(h<0||h>2.6)continue;let d=e+(Le(l)-.5)*s*2,f=t+(Le(l+50)-.5)*s*.6,m=n+(Le(l+90)-.5)*s*2;h<.1&&this.bouffee(d,f,m,c*1.5,[1,.7,.3],1,1,l,1);for(let b=0;b<3;b++)this.bouffee(d+(Le(b+l)-.5)*c,f+(Le(b*3+l)-.5)*c,m,c*(.9+h*.5),[.1,.1,.11],.75*(1-h/2.6),0,b+l,b)}}ruban(e,t,{c:n=cv.axe,l:s=1,p:r=1,de:a=0,tete:o=1,haut:c=.25,arc:l=0,a:u=.95,file:h=1,bord:d="#ffffff"}={}){let f=this.rubans.get(e),m=72;if(!f){let $=new ht,H=(m+1)*2+9,Y=[],X=(m+1)*2;Y.push(X,X+1,X+2,X,X+2,X+3,X,X+3,X+4,X,X+4,X+5,X,X+5,X+1);for(let ge=0;ge<m;ge++){let z=ge*2;Y.push(z,z+1,z+2,z+1,z+3,z+2)}$.setAttribute("position",new bt(new Float32Array(H*3),3)),$.setAttribute("uv",new bt(new Float32Array(H*2),2)),$.setIndex(Y);let Se=new Gt({transparent:!0,side:At,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,toneMapped:!1,uniforms:{c:{value:new De},b:{value:new De},a:{value:1},s:{value:0},f:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 u;uniform vec3 c,b;uniform float a,s,f;void main(){float d=abs(u.y);float w=fwidth(d);float e=smoothstep(.76-w,.76+w,d);float h=smoothstep(.42,.5,abs(fract(u.x*.42-s*.6+d*.42)-.5)*2.)*f;vec3 k=mix(c,c*1.35+.1,1.-h);k=mix(k*(.93+.14*(1.-d)),b,e);gl_FragColor=vec4(k,a);
#include <colorspace_fragment>
}`});f={m:new Tt($,Se),g:$},f.m.frustumCulled=!1,f.m.renderOrder=4,this.g.add(f.m),this.rubans.set(e,f)}if(f.vu=r>a+.005&&u>0,!f.vu)return;let b=this.route(t),g=this.M,p=f.m.material.uniforms,_=f.g.attributes.position,y=f.g.attributes.uv;p.c.value.set(n),p.b.value.set(d),p.a.value=u,p.s.value=this.s_,p.f.value=h,(!f.L||f.P!==t)&&(f.P=t,f.L=t.slice(1).reduce(($,H,Y)=>$+Math.hypot(H[0]-t[Y][0],H[1]-t[Y][1]),0));let v=f.L,T=o?Math.min(s*2.1,v*.4)/v:0,A=Math.max(a+.002,r-T),x=($,H,Y)=>Math.max(g.niveau||0,g.alt($,H))+c+l*Math.sin(Y*ye);for(let $=0;$<=m;$++){let H=o&&$===m,Y=H?xt(A,r,.42):xt(a,A,Math.min(1,$/(m-1))),X=b(Y),Se=Math.cos(X.cap),ge=-Math.sin(X.cap),z=s/2*(o?.72+.28*Y:1)*(H?.6:1),me=Math.max(x(X.x+Se*z,X.z+ge*z,Y),x(X.x-Se*z,X.z-ge*z,Y),x(X.x,X.z,Y));_.setXYZ($*2,X.x+Se*z,me,X.z+ge*z),_.setXYZ($*2+1,X.x-Se*z,me,X.z-ge*z);let we=H?.1:1;y.setXY($*2,Y*v/s,we),y.setXY($*2+1,Y*v/s,-we)}let M=(m+1)*2,I=b(A),C=b(Math.min(1,r)),D=Math.cos(I.cap),O=-Math.sin(I.cap),q=_.getY(M-3),F=Math.sin(I.cap),B=Math.cos(I.cap),k=o?s*1.15:0,G=Math.max(q,x(C.x,C.z,r));[[I.x+F*s*.75,q,I.z+B*s*.75,0],[I.x-D*k-F*s*.15,q,I.z-O*k-B*s*.15,1],[C.x,G,C.z,1],[C.x,G,C.z,1],[I.x+D*k-F*s*.15,q,I.z+O*k-B*s*.15,1],[I.x+F*s*.02,q,I.z+B*s*.02,1]].forEach(($,H)=>{_.setXYZ(M+H,$[0],$[1],$[2]),y.setXY(M+H,0,$[3])}),_.needsUpdate=y.needsUpdate=!0}dit(e,t,n,s,r="",{y:a,h:o=1.4,gros:c=0}={}){this.etq.push({id:e,x:t,z:n,y:(a??Math.max(this.M.alt(t,n),this.M.niveau||0))+o,txt:s,camp:r,gros:c})}peindre(e,t,n=0){this.peint=[e,t,n]}};var qp=[{n:"Cologne",p:[6.95,50.93],uk:[10,2,11,6,12,4,13,15,14,8,15,7,16,1,17,4,18,4,19,6,20,7,21,17,22,12,23,10,24,3,25,3,26,5,27,3,28,1,29,3,30,2,31,7,32,2,33,6,34,4,35,2,36,3,37,1,40,2,41,5,42,6,43,1,44,1,45,9,46,9,47,8,48,7,49,6,50,6,51,9,52,6,53,4,54,7,55,5,56,7,57,3,58,3,59,6,61,11,62,3,63,6,64,5,65,4,66,1],us:[51,1,52,1,53,1,54,2,56,1,59,1,60,1,61,8,62,1,63,2,64,6,66,2],t:[38181,14421],r:[288,27]},{n:"Berlin",p:[13.42,52.53],uk:[10,2,11,5,12,11,13,10,14,10,15,2,16,3,17,1,18,2,19,3,20,5,21,1,22,1,23,2,24,5,26,1,36,1,40,3,42,3,43,1,44,6,45,6,46,1,47,9,48,6,49,6,50,9,51,5,52,10,53,5,54,7,55,3,56,5,57,7,58,9,59,9,60,6,61,7,62,5,63,1,64,8,65,14,66,29,67,16],us:[42,1,51,1,54,6,55,1,56,5,57,1,58,1,59,2,60,2,61,1,63,1,65,2,66,4],t:[50085,21150],r:[261,28]},{n:"Duisbourg",p:[6.75,51.43],uk:[10,3,11,7,12,2,13,14,14,12,15,4,16,4,17,3,18,2,19,1,20,1,21,8,22,6,23,8,25,2,26,2,27,1,30,5,31,2,33,2,34,6,35,2,36,3,38,1,39,3,40,3,41,4,42,3,43,3,44,1,45,7,46,8,47,9,48,5,49,2,50,7,51,8,52,7,53,7,54,11,55,6,56,1,57,2,58,9,59,3,60,3,61,4,62,8,63,9,64,3,65,4],us:[62,2,64,2,65,2],t:[47925,678],r:[241,6]},{n:"Hambourg",p:[10,53.55],uk:[10,7,11,5,12,10,13,19,14,10,15,1,16,2,17,1,18,5,19,6,20,7,21,3,22,2,23,3,24,7,25,3,26,3,27,1,28,2,31,2,32,1,33,2,34,2,35,1,36,1,38,1,40,2,41,1,42,2,43,1,45,2,46,8,47,2,50,1,52,2,54,1,55,3,56,1,57,1,58,3,59,5,60,4,61,7,62,1,63,2,64,2,65,1,66,8,67,6],us:[45,1,46,3,51,1,55,1,57,2,58,2,59,4,61,3,62,4,63,1,64,1,65,1,66,4,67,1],t:[25303,16188],r:[173,29]},{n:"Br\xEAme",p:[8.72,53.08],uk:[10,5,11,5,12,8,13,11,14,5,15,5,16,7,17,4,18,5,19,3,20,7,21,8,22,8,23,5,24,3,25,4,26,1,27,1,28,4,29,2,31,2,33,6,34,6,35,3,36,3,37,1,38,1,39,1,40,1,41,2,43,1,46,1,47,2,49,2,50,1,52,1,53,1,56,1,57,1,58,2,59,1,65,8,66,15,67,2],us:[41,1,43,1,45,4,49,1,50,4,51,6,55,1,57,2,58,1,59,2,60,2,61,2,63,2,65,1,66,3],t:[11580,13620],r:[166,33]},{n:"Essen",p:[7,51.43],uk:[10,4,11,9,12,3,13,10,14,7,15,3,16,2,17,4,18,1,20,1,21,8,22,4,23,8,24,2,25,2,26,4,27,1,28,2,29,2,30,5,31,4,32,1,33,5,34,6,35,3,36,4,37,3,39,3,40,12,41,6,42,9,43,2,44,1,45,2,46,1,50,6,51,1,52,3,53,4,54,3,55,5,59,1,60,3,61,5,62,2,63,2,64,1,65,3,66,3],us:[57,1,66,2],t:[40886,726],r:[186,3]},{n:"Mannheim",p:[8.47,49.48],uk:[10,1,11,11,12,14,13,6,14,5,15,10,16,2,17,2,19,2,20,4,22,3,23,7,24,2,25,4,26,2,29,3,32,1,33,1,34,1,35,1,39,1,41,1,43,3,47,4,48,2,49,1,50,2,51,1,53,2,54,1,55,4,56,9,57,2,58,1,59,3,60,3,61,5,62,2,63,4,64,7,65,4,66,5],us:[45,1,48,1,51,2,52,1,53,1,54,2,55,1,56,1,58,2,59,3,60,8,61,1,62,1,63,2,64,5,65,3,66,1],t:[23995,16946],r:[149,36]},{n:"D\xFCsseldorf",p:[6.78,51.22],uk:[10,2,11,1,12,1,13,5,14,7,15,5,16,2,17,5,18,6,19,2,20,3,21,13,22,7,23,6,24,1,25,4,26,2,27,1,30,1,31,2,33,2,34,2,35,2,36,1,39,3,40,3,41,4,42,2,44,3,45,5,46,4,47,4,48,5,49,4,50,8,51,5,52,5,53,2,54,6,55,2,56,4,57,1,58,1,59,2,60,1,61,11,62,2,63,2,64,2,65,2],us:[51,1,54,1,60,1,64,3,65,1],t:[21040,844],r:[176,7]},{n:"Emden",p:[7.22,53.38],uk:[10,1,11,2,12,5,13,7,14,4,15,2,16,5,17,4,18,5,19,9,20,8,21,9,22,8,23,4,24,3,25,8,26,5,27,2,28,8,29,2,30,3,31,2,33,6,34,7,35,3,36,3,37,2,38,2,39,1,40,1,41,1,42,1,48,3,49,6,50,2,52,2,53,1,59,1,60,4,61,2,64,3,65,2,66,1],us:[41,1,44,4,45,1,48,1,49,2,51,1,53,1,59,1,66,1],t:[3745,3427],r:[160,13]},{n:"Hanovre",p:[9.73,52.38],uk:[10,2,11,8,12,9,13,8,14,3,15,2,16,1,17,2,18,2,19,1,20,1,21,3,22,3,23,5,25,1,26,1,27,2,28,1,35,1,37,1,42,1,48,2,49,3,50,4,51,1,52,2,53,2,54,4,55,5,56,2,58,1,59,2,60,2,61,3,62,12,63,5,64,7,65,8,66,9],us:[46,2,48,2,52,1,53,1,54,1,55,1,56,1,57,1,59,2,60,2,61,2,62,2,63,2,66,4],t:[16323,6725],r:[132,24]},{n:"Kiel",p:[10.15,54.33],uk:[10,1,11,6,12,4,13,9,14,5,15,2,16,1,18,3,19,6,20,6,21,9,22,3,23,6,24,6,25,3,26,6,28,3,29,3,30,2,31,2,34,1,36,2,37,1,40,1,42,1,43,1,44,1,46,2,52,2,53,2,54,3,55,1,57,3,58,1,59,5,60,1,62,1,66,3,67,8,68,1],us:[44,2,45,2,46,2,50,1,51,2,52,2,56,3,58,2,59,5,60,1,66,1,67,2],t:[18819,10631],r:[127,25]},{n:"Osnabr\xFCck",p:[8.05,52.28],uk:[10,2,11,9,12,8,13,11,14,5,15,1,17,1,20,1,21,3,22,6,23,3,24,1,26,2,28,2,33,1,34,1,35,2,36,1,37,1,38,1,40,1,42,2,47,1,51,2,54,2,55,7,56,1,57,1,60,3,61,3,62,5,63,6,64,4,65,11,66,11],us:[41,1,51,1,52,1,54,2,56,3,59,1,60,2,61,3,62,3,64,2,65,5,66,4],t:[4872,6048],r:[122,28]},{n:"Dortmund",p:[7.45,51.52],uk:[10,4,11,9,12,6,13,7,14,4,15,1,19,1,21,7,22,3,23,3,25,1,26,1,27,1,29,1,30,1,31,3,34,1,35,1,41,2,42,3,44,3,45,1,48,1,49,4,50,3,52,2,53,1,54,6,55,1,56,2,59,5,60,5,61,4,62,7,63,2,64,5,65,7,66,6],us:[61,1,65,2,66,4],t:[29624,2803],r:[125,7]},{n:"Wilhelmshaven",p:[8.13,53.53],uk:[10,4,11,4,12,6,13,10,14,6,15,1,16,6,17,4,18,2,19,5,20,1,21,7,22,6,23,4,24,3,25,4,26,3,27,4,28,1,29,4,30,1,31,1,33,1,34,4,35,1,36,4,38,1,41,4,43,2,47,1,52,1,55,1,58,1,61,3,66,2],us:[40,1,41,1,42,2,44,2,45,2,46,1,50,1,53,1,54,1,56,1,59,1,65,1,66,1],t:[8297,4784],r:[113,16]},{n:"Gelsenkirchen",p:[7.08,51.5],uk:[10,4,11,8,12,1,13,10,14,11,15,4,16,1,17,1,18,1,21,2,23,1,30,2,33,2,45,1,46,3,48,2,49,1,50,1,57,6,58,10,60,3,61,1,62,4,63,2,64,1,65,6,66,5],us:[47,1,50,3,52,1,59,1,61,1,62,5,65,2,66,1],t:[26157,4081],r:[94,15]},{n:"Coblence",p:[7.6,50.35],uk:[11,3,12,3,13,5,14,1,15,2,20,1,22,3,23,5,24,1,27,1,29,1,31,3,33,1,34,1,35,1,37,1,43,1,50,1,52,3,60,1,61,2,62,2,63,5,64,5,65,2,66,2],us:[53,1,55,2,58,2,60,5,61,3,62,5,63,10,64,9,65,1,66,1],t:[3055,8122],r:[57,39]},{n:"Aix-la-Chapelle",p:[6.08,50.78],uk:[15,4,17,1,18,1,19,3,20,4,21,4,22,8,23,7,24,3,25,3,26,1,27,1,28,1,29,2,30,1,31,3,33,2,35,1,36,1,37,1,40,2,41,2,46,3,53,4,54,15,55,4,56,3,57,1,58,5],us:[52,1,54,1,58,1,59,1],t:[7458,96],r:[91,4]},{n:"Francfort",p:[8.67,50.1],uk:[10,1,11,6,12,2,15,3,20,2,22,4,23,6,24,5,25,3,29,1,31,1,35,1,36,1,39,1,43,1,49,2,50,3,51,2,52,1,53,2,54,3,58,3,59,3,60,3,61,2,63,2,64,1,65,3,66,2],us:[49,1,52,1,53,4,54,3,56,1,59,1,60,1,62,1,63,3,64,2,65,1,66,5],t:[17412,11966],r:[70,24]},{n:"Hamm",p:[7.8,51.67],uk:[10,4,11,17,12,18,13,11,14,3,15,2,21,1,22,1,23,1,24,1,42,1,54,1,63,1,66,2],us:[41,1,42,1,54,1,55,1,56,1,60,3,61,5,62,5,64,2,65,2,66,2],t:[1809,10885],r:[64,24]},{n:"Magdebourg",p:[11.63,52.13],uk:[11,5,12,6,13,9,14,2,15,2,19,1,21,2,23,3,24,1,49,1,51,1,52,2,53,1,54,1,60,1,64,2,65,6,66,5,67,3],us:[53,1,55,1,56,1,57,2,59,2,60,3,61,1,64,3,65,5,66,2,67,1],t:[4569,9185],r:[54,22]},{n:"Oberhausen",p:[6.82,51.52],uk:[10,1,11,2,12,1,13,5,14,2,16,1,17,2,21,2,23,1,30,4,33,4,34,1,36,1,42,1,45,2,46,1,49,1,52,1,54,5,55,1,56,1,57,1,59,6,60,2,61,3,62,2,63,2,64,1,65,2,66,2],us:[57,1,61,1,62,2,63,1,64,2],t:[8679,1274],r:[61,7]},{n:"Munich",p:[11.58,48.13],uk:[12,1,14,1,16,1,23,2,30,1,35,1,36,1,39,1,42,1,43,2,46,2,48,1,49,2,53,1,54,3,55,1,62,1,63,1,64,1,66,1,67,6],us:[34,1,41,1,49,1,53,1,54,1,57,2,58,7,60,1,61,3,62,6,63,1,65,2,66,1,67,3],t:[8753,17150],r:[32,31]},{n:"Brunswick",p:[10.5,52.25],uk:[11,4,17,1,19,2,22,1,23,2,24,1,28,1,48,1,50,1,52,3,53,2,55,1,56,1,59,1,60,3,61,3,62,2,65,1,66,3],us:[52,2,53,4,54,4,55,4,56,2,57,1,59,2,61,1,62,1,66,3],t:[6835,10064],r:[34,24]},{n:"Stuttgart",p:[9.18,48.78],uk:[11,2,12,3,13,1,14,1,25,2,32,3,38,1,39,1,42,1,43,1,44,1,49,1,50,1,53,3,54,2,55,1,58,4,60,1,61,2,62,3,63,2,64,3,65,2,66,2],us:[48,1,53,1,58,3,59,1,60,2,63,2,64,1,66,1],t:[23520,3354],r:[44,12]},{n:"Cassel",p:[9.47,51.32],uk:[10,2,11,1,12,1,13,2,17,1,23,1,24,1,35,1,38,1,49,2,50,1,54,2,60,1,61,2,62,1,63,1,64,3,65,2,66,5],us:[46,3,55,1,59,1,60,3,61,3,63,4,64,3,65,2,66,1],t:[6271,12780],r:[31,21]},{n:"Sarrebruck",p:[6.98,49.23],uk:[14,1,15,1,23,3,24,2,25,2,29,1,31,1,32,3,34,1,35,1,36,3,37,1,42,1,43,1,53,1,55,1,57,1,58,1,59,1,61,6,64,2],us:[53,1,56,3,57,1,58,4,59,3,61,1,62,2],t:[5235,6586],r:[35,15]},{n:"Karlsruhe",p:[8.38,49.02],uk:[15,1,23,5,24,2,25,2,29,1,32,3,36,2,39,1,41,1,43,1,47,1,52,1,55,1,58,2,60,6,61,2,62,3,63,2,65,1],us:[56,1,59,1,60,3,61,1,62,1,64,1,65,1],t:[10015,2896],r:[38,9]},{n:"Krefeld",p:[6.37,51.33],uk:[10,1,11,6,12,8,13,7,14,1,16,1,17,2,22,1,23,1,50,2,52,3,53,4,54,4,64,2],us:[63,1,65,1],t:[1574,298],r:[43,2]},{n:"Bochum",p:[7.2,51.52],uk:[12,1,14,1,15,1,22,1,30,1,35,1,40,1,41,3,42,5,44,1,45,1,48,1,50,7,51,3,54,1,58,1,60,2,61,1,62,3,63,2,64,2,66,2],us:[47,1,65,1],t:[11625,332],r:[42,2]},{n:"Mayence",p:[8.28,50],uk:[14,2,15,1,20,1,23,4,24,1,25,1,26,1,31,1,32,1,35,2,36,1,39,2,54,2,59,1,60,1,64,2,65,5],us:[60,4,61,2,63,4,64,1],t:[3668,3212],r:[29,11]},{n:"Nuremberg",p:[11.08,49.45],uk:[14,1,15,1,25,2,35,1,41,1,42,2,43,1,47,2,54,1,60,1,61,1,62,3,63,2,64,2,65,6,66,3,67,1],us:[60,1,61,1,65,3,67,1],t:[14849,6152],r:[31,6]},{n:"Leuna-Merseburg",p:[12,51.35],uk:[11,3,12,1,13,4,14,4,22,1,63,1,64,1,67,1],us:[56,2,58,5,59,1,60,3,61,1,62,5,63,2],t:[5523,12069],r:[16,19]},{n:"L\xFCbeck",p:[10.69,53.87],uk:[10,1,12,1,13,2,14,2,18,2,19,2,20,2,23,1,24,2,26,2,30,1,34,1,36,2,37,1,40,1,43,1,46,1,60,2,66,3,67,3],us:[59,1,62,1],t:[923,203],r:[33,2]},{n:"Bielefeld",p:[8.53,52.03],uk:[10,2,11,1,15,1,22,3,36,1,52,1,62,1,63,1,65,1,66,2],us:[52,1,56,1,60,1,61,3,62,3,63,1,64,4,65,3,66,3],t:[277,5817],r:[14,20]},{n:"Leipzig",p:[12.38,51.33],uk:[11,2,12,1,13,3,14,2,24,2,49,1,51,3,52,1,53,1,54,1,60,1,66,1,67,1],us:[53,1,56,2,57,1,58,3,60,1,62,2,65,1,66,1,67,1],t:[6852,5029],r:[20,13]},{n:"Leverkusen",p:[7,51.02],uk:[11,2,21,1,26,1,34,1,47,1,50,3,51,4,56,7,57,1,59,3,61,3],us:[51,1,61,1],t:[5780,239],r:[27,2]},{n:"Bottrop",p:[6.98,51.53],uk:[10,2,11,3,12,2,13,2,16,1,17,1,21,1,33,1,58,1,60,3,61,2,62,1,65,1,66,2],us:[61,1,62,3,66,2],t:[4299,1173],r:[23,6]},{n:"Darmstadt",p:[8.65,49.87],uk:[11,1,12,1,20,1,22,1,25,1,29,1,31,1,35,2,36,1,48,1,49,1,54,1,55,1,59,1,60,1,65,1,66,1],us:[58,2,60,3,61,1,63,2],t:[1747,1822],r:[18,8]},{n:"Pforzheim",p:[8.7,48.9],uk:[32,1,54,1,55,1,61,7,62,1,64,1,65,1,66,1],us:[61,1,63,1,64,3,65,3,66,1],t:[1816,642],r:[14,9]},{n:"Ratisbonne",p:[12.12,49.02],uk:[12,1,16,1,25,1,67,1],us:[47,1,53,2,58,1,61,2,62,2,63,3,64,1,65,3,66,1,67,2],t:[394,7736],r:[4,18]},{n:"Rostock",p:[12.13,54.09],uk:[24,5,26,1,31,4,32,1,37,1,40,1,43,1,51,1,52,1],us:[53,2,55,2,59,2],t:[1075,1781],r:[16,6]},{n:"Augsbourg",p:[10.88,48.37],uk:[11,2,31,1,35,1,53,1,67,1],us:[51,1,53,1,54,1,55,2,57,1,58,4,61,1,62,1,64,1,65,2,66,1],t:[2760,4650],r:[6,16]},{n:"Heilbronn",p:[9.22,49.14],uk:[15,1,23,1,25,1,47,1,51,1,60,3,61,4,63,1],us:[58,1,60,1,63,1,64,3,65,1,66,1],t:[1487,1251],r:[13,8]},{n:"Wanne-Eickel",p:[7.17,51.52],uk:[10,1,11,2,14,3,16,1,58,1,59,2,60,2,61,1,62,3,64,1,65,3,66,1],us:[],t:[8147,0],r:[21,0]},{n:"Stettin",p:[14.57,53.42],uk:[12,2,13,3,14,1,23,1,24,5,43,1,52,1,59,2,60,1],us:[53,1,55,1,56,1,61,1],t:[5359,701],r:[17,4]},{n:"M\xFClheim",p:[6.88,51.43],uk:[10,1,11,2,13,2,14,1,15,1,21,1,23,1,30,1,32,1,33,1,42,2,45,1,61,1,62,1],us:[65,1,66,1],t:[1879,186],r:[17,2]},{n:"Schweinfurt",p:[10.25,50.05],uk:[53,2,54,1,55,1,61,2,62,1],us:[47,1,49,1,53,1,54,2,55,1,58,2,61,1,65,2],t:[3241,3422],r:[7,11]},{n:"Blechhammer",p:[18.3,50.33],uk:[],us:[58,1,59,3,60,1,61,3,62,4,63,6],t:[0,6784],r:[0,18]},{n:"Hagen",p:[7.47,51.37],uk:[18,1,22,2,31,1,42,1,49,1,55,1,62,3,63,2,66,2],us:[65,1,66,1],t:[4504,514],r:[14,2]},{n:"Wurtzbourg",p:[9.93,49.8],uk:[12,1,23,1,43,1,65,4,66,2],us:[58,1,65,1,66,4],t:[591,1132],r:[9,6]},{n:"Ulm",p:[10,48.4],uk:[58,1,63,1],us:[58,2,59,1,60,2,61,1,65,2,66,2,67,2],t:[1434,4158],r:[2,12]},{n:"Chemnitz",p:[12.95,50.87],uk:[13,1,14,1,65,2,66,1,67,1],us:[56,1,60,1,65,2,66,3],t:[4297,3419],r:[6,7]},{n:"Friedrichshafen",p:[9.5,47.65],uk:[45,1,49,1,55,1],us:[54,2,55,1,58,2,59,1,64,1,65,1],t:[1473,3322],r:[3,8]},{n:"Fribourg",p:[9.29,53.83],uk:[11,1,12,1,49,2,55,1,62,1,66,1],us:[63,1,64,1,65,1],t:[1915,302],r:[7,3]},{n:"Dresde",p:[13.75,51.05],uk:[12,1,14,1,65,1],us:[61,1,64,1,65,2,66,1,67,1],t:[2966,4180],r:[3,6]},{n:"Wuppertal",p:[7.1,51.25],uk:[31,2,44,2,45,2,48,1,62,1],us:[],t:[4007,0],r:[8,0]},{n:"Peenem\xFCnde",p:[13.77,54.15],uk:[47,1],us:[58,1,59,2],t:[2162,1673],r:[1,3]}],ed=[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[16,0],[20,0],[445,0],[1351,0],[1004,0],[1619,0],[1180,0],[726,0],[1293,0],[1282,0],[1316,0],[1688,0],[2920,0],[4097,0],[3522,0],[4491,0],[2588,0],[2575,0],[1489,0],[905,0],[1102,0],[685,0],[3340,0],[3549,0],[3053,0],[8712,0],[6032,35],[5287,0],[6312,0],[3742,0],[918,0],[2062,28],[3743,169],[6758,256],[9495,479],[10757,189],[13378,1121],[15764,1528],[16067,2132],[18435,1369],[13495,1267],[16779,3818],[13778,4979],[13871,8543],[17719,7964],[13731,12424],[22041,13040],[15544,13787],[9623,18730],[5565,14833],[15998,31800],[16252,26538],[22134,38270],[55799,48920],[59270,38977],[55167,48478],[37511,40345],[51926,62008],[81145,95365],[34332,49261],[259,0]],td=[[[59782,0,0],[6174,0,0],[75,0,0]],[[58934,555,293],[6145,16,13],[70,5,0]],[[51327,2855,5600],[5851,130,193],[70,5,0]],[[51315,2864,5603],[5755,195,224],[45,18,12]],[[42758,4763,12261],[5163,317,694],[45,18,12]],[[34430,6314,19038],[5057,350,767],[45,18,12]],[[32356,8032,19394],[4850,510,814],[33,27,15]],[[30621,9072,20089],[3040,1226,1908],[20,30,25]]];var Xp={hiroshima:{b:[132.405,34.352,132.505,34.425],l:9.186,h:8.098,u:"km",min:0,max:414.28},tokyo:{b:[139.738,35.648,139.862,35.738],l:11.211,h:9.985,u:"km",min:0,max:44.97},reich:{b:[-3.6,46.4,21.8,56.2],l:1767.89,h:1086.33,min:0,max:3775},ruhr:{b:[6.4,51.08,8.3,51.8],l:131.84,h:79.81,min:0,max:757},hambourg:{b:[9.9,53.5,10.11,53.6],l:13.889,h:11.126,min:0,max:55.08}},Cl={uk:[["RAF Bardney",-.292,53.225],["RAF Binbrook",-.209,53.446],["RAF Bourn",-.041,52.216],["RAF Coningsby",-.166,53.093],["RAF Downham Market",.407,52.609],["RAF East Kirkby",-.001,53.139],["RAF Elsham Wolds",-.422,53.606],["RAF Elvington",-.971,53.924],["RAF Lakenheath",.561,52.409],["RAF Leeming",-1.536,54.292],["RAF Linton-on-Ouse",-1.253,54.049],["RAF Lissett",-.273,54.005],["RAF Marham",.551,52.648],["RAF Middleton St George",-1.429,54.509],["RAF Mildenhall",.481,52.365],["RAF Pocklington",-.799,53.928],["RAF Scampton",-.551,53.308],["RAF Syerston",-.912,53.023],["RAF Waddington",-.531,53.172],["RAF Wickenby",-.349,53.317],["RAF Woodhall Spa",-.184,53.132],["RAF Wyton",-.108,52.357]],us:[["RAF Bassingbourn",-.053,52.097],["RAF Bury St Edmunds",.762,52.244],["RAF Chelveston",-.533,52.302],["RAF Deenethorpe",-.585,52.502],["RAF Framlingham",1.408,52.198],["RAF Grafton Underwood",-.65,52.421],["RAF Great Ashfield",.944,52.256],["RAF Hardwick",1.311,52.471],["RAF Hethel",1.171,52.564],["RAF Horsham St Faith",1.283,52.676],["RAF Kimbolton",-.383,52.315],["RAF Knettishall",.889,52.376],["RAF Lavenham",.769,52.137],["RAF Molesworth",-.405,52.379],["RAF Polebrook",-.39,52.469],["RAF Ridgewell",.54,52.04],["RAF Thurleigh",-.475,52.23]]};var Kp=[136,132,127,123,118,115,108,98,91,87,82,79,79,89,101,106,108,114,120,127,141,156,159,160,163,166,170,168,161,152,139,129,125,117,109,102,93,82,73,71,74,78,77,66,56,45,31,12,3,3,3,3,0,2,3,3,3,0,3,3,3,3,3,3,3,3,3,3,3,3,3,1,0,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,1,0,0,0,1,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,1,0,0,3,3,3,5,22,35,41,50,56,60,60,54,43,29,22,10,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,4,7,11,13,11,8,6,5,4,3,3,3,3,3,3,3,3,3],jp="...............................................222..~....~........22222~~2222222222222222222~~~~222222222222222222222222222222222222222222.2.~~~2222...........00.00.11111111.111.000....................",Wn=122,Gi=500,dn=156,Il=Kp.length,$a=i=>Gi+(i*40-4e3)/1e3*Wn,Jp=i=>dn-Kp[i]/1e3*Wn,Si=i=>70+i*65;var dv=(i,e)=>{let t=$a(i),n=Jp(i),s=e?4:9;return`M${(t-2).toFixed(1)} ${(n+.5).toFixed(1)}v${-s}h4v${s}z`};function Yp(i,e,t,n,s){if(!i.fait){let u=`M${$a(0)} ${dn+14}`;for(let b=0;b<Il;b++)u+=`L${$a(b).toFixed(1)} ${Jp(b).toFixed(1)}`;u+=`L${$a(Il-1)} ${dn+14}z`;let h="";for(let b=0;b<Il;b++)jp[b]==="~"&&(h+=`M${($a(b)-2.6).toFixed(1)} ${dn-1.2}h5.2v5h-5.2z`);let d=[-4,-3,-2,-1,1,2,3,4].map(b=>`<g data-km="${Math.abs(b)}"><path d="M${Gi+b*Wn} ${dn+14}v5" stroke="#fff"/><text x="${Gi+b*Wn*(Math.abs(b)===4?.955:1)}" y="${dn+33}" text-anchor="middle">${Math.abs(b)} km</text></g>`).join(""),f=Array.from({length:14},(b,g)=>`<path d="M${Si(g)} 231v8" stroke="#c9d3ee"/><text x="${Si(g)}" y="254" text-anchor="middle" class="p">${g}${g===13?" s":""}</text>`).join(""),m=[[0,"Chaleur","middle"],...s.map(([b,g])=>[n(g),b,"middle"]),[n(5),"5 km","middle"]].map(([b,g,p])=>`<g data-ev="${b}"><circle cx="${Si(b)}" cy="235" r="5.5"/><text x="${p==="start"?Si(b)-8:Si(b)}" y="219" text-anchor="${p}">${g}</text></g>`).join("");i.innerHTML=`<svg viewBox="0 0 1000 262" role="img" aria-label="Vue en coupe de la ville : l'explosion a lieu \xE0 580 m\xE8tres de haut, puis l'onde de choc descend et s'\xE9tend au ras du sol. Dessous, une frise de 0 \xE0 13 secondes."><defs><clipPath id="cpH"><path d="M0 0H1000V${dn}H0z"/></clipPath></defs><g clip-path="url(#cpH)"><circle class="on" cx="${Gi}" cy="${dn-.58*Wn}" r="0"/><circle class="bf" cx="${Gi}" cy="${dn-.58*Wn}" r="0"/></g><path d="${u}" fill="#b9a780"/><path d="${h}" fill="#3aa0c8"/><path class="m0" fill="#efd9bd"/><path class="m1" fill="#f29a1f"/><path class="m2" fill="#b98af5"/><path d="M${Gi} ${dn-6}V${dn-.58*Wn+7}" stroke="#ffc247" stroke-width="1.4" stroke-dasharray="4 4"/><circle cx="${Gi}" cy="${dn-.58*Wn}" r="4.5" fill="#ffc247"/><text class="bo" x="${Gi+34}" y="${dn-.58*Wn+5}">Explosion : 580 m de haut</text><text x="14" y="22" class="t">Vue en coupe</text><text x="14" y="41" class="p">Hauteurs \xE0 l\u2019\xE9chelle, b\xE2timents agrandis</text><text x="14" y="${dn-30}" class="p">Nord-ouest</text><text x="986" y="${dn-30}" class="p" text-anchor="end">Sud-est</text><text x="${Gi+2.13*Wn}" y="${dn-20}" class="p" text-anchor="middle">Colline Hijiyama</text>${d}<path d="M${Si(0)} 235H${Si(13)}" stroke="#8fa0cc" stroke-width="3"/><path class="av" stroke="#e0182b" stroke-width="5"/>${f}${m}<path class="cu" stroke="#fff" stroke-width="2.5"/></svg>`,i.fait={on:i.querySelector(".on"),bf:i.querySelector(".bf"),m:[0,1,2].map(b=>i.querySelector(".m"+b)),km:[...i.querySelectorAll("[data-km]")],ev:[...i.querySelectorAll("[data-ev]")],av:i.querySelector(".av"),cu:i.querySelector(".cu"),g:-1}}let r=i.fait,[a,o]=t(e),c=Math.max(0,Math.min(13,e));r.on.setAttribute("r",(a*Wn).toFixed(1)),r.bf.setAttribute("r",e>0&&e<3?(.2*Math.min(1,e)*Wn).toFixed(1):0),r.bf.style.opacity=e<1?.95:Math.max(0,.95*(3-e)/2),r.av.setAttribute("d",`M${Si(0)} 235H${Si(c)}`),r.cu.setAttribute("d",`M${Si(c)} 225V245`);let l=Math.round(o*25);if(l!==r.g){r.g=l;let u=["","",""];for(let h=0;h<Il;h++){let d=jp[h];if(d==="."||d==="~")continue;let f=Math.abs(h*40-4e3)/1e3<o?+d:0;u[f]+=dv(h,f===2)}r.m.forEach((h,d)=>h.setAttribute("d",u[d])),r.km.forEach(h=>h.classList.toggle("ok",+h.dataset.km<=o))}r.ev.forEach(u=>u.classList.toggle("ok",e>=0&&e>=+u.dataset.ev))}var Wi="#1b3a9e",Mi="#45d0ff",fv="#12946a",Qa=(i,e)=>new El(i,{...Xp[i],...e}),Zp={fond:"#123b66",zenith:"#0c2749"},lm={reich:()=>Qa("reich",{...Zp,ex:20,ob:.02,vagues:.7}),ruhr:()=>Qa("ruhr",{...Zp,ex:6,ob:.02,vagues:.7}),hambourg:()=>Qa("hambourg",{fond:"#c9dbe6",zenith:"#6f9fc6",ex:2,ob:.02,fondu:6,grain:.12,grainF:10,maille:500,vagues:1.5,ville:"hambourg_b.bin",villeEx:1.6}),tokyo:()=>Qa("tokyo",{fond:"#c9dbe6",zenith:"#6f9fc6",ex:2,ob:.02,fondu:6,grain:.12,grainF:10,maille:500,vagues:1.5,ville:"tokyo_b.bin",villeEx:2.2}),hiroshima:()=>Qa("hiroshima",{fond:"#c9dbe6",zenith:"#6f9fc6",ex:1.5,ob:.02,fondu:6,grain:.12,grainF:10,maille:500,vagues:1.5,ville:"hiroshima_b.bin",villeEx:2.2,effondre:1})},Ur=i=>Math.round(i).toLocaleString("fr-FR"),tn=(i,e,t)=>ft((i-e)/t),pv=["janvier","f\xE9vrier","mars","avril","mai","juin","juillet","ao\xFBt","septembre","octobre","novembre","d\xE9cembre"],io=i=>(i=Math.floor(ft(i,0,68)+1e-6),pv[(i+8)%12]+" "+(1939+Math.floor((i+8)/12))),so=i=>i[0].toUpperCase()+i.slice(1),mv=ed.reduce((i,[e,t])=>{let n=i[i.length-1];return i.push([n[0]+e,n[1]+t]),i},[[0,0]]),$p=(i,e)=>{let t=0;for(let n=0;n<i.length&&!(i[n]>e);n+=2)t+=i[n+1];return t},Ct=(i,e)=>`<b class="h-t">${i}</b><div class="h-l">${e.map(([t,n,s])=>`<span class="${s||""}"><b>${t}</b> ${n}</span>`).join("")}</div>`,gv=(i,e)=>{let s="";ed.forEach(([a,o],c)=>{if(c>i)return;e==="uk"&&(o=0),e==="us"&&(a=0);let l=a/1e5*64,u=o/1e5*64;s+=`<rect class="uk" x="${c*3.2}" y="${66-l}" width="2.5" height="${l}"/><rect class="us" x="${c*3.2}" y="${66-l-u}" width="2.5" height="${u}"/>`});let r=[1940,1941,1942,1943,1944,1945].map((a,o)=>`<text x="${(4+o*12)*3.2-(o===5?6:0)}" y="78">${a}</text>`).join("");return`<figure class="h-c"><svg viewBox="0 0 222 82" aria-hidden="true"><line x1="0" x2="221" y1="66.5" y2="66.5"/>${s}${r}</svg><figcaption>Tonnes de bombes par mois</figcaption></figure>`},Qp=i=>Math.sqrt(i)*.15,bv=new Set(["Berlin","Hambourg","Cologne","Essen","Munich","Br\xEAme","Kiel","Mannheim","Stuttgart","Francfort","Dresde","Leuna-Merseburg","Hanovre","Nuremberg","Leipzig"]);function eo(i,e,t,n={}){let s=qp.filter(r=>r.n!=="Fribourg").map(r=>[r,$p(r.uk,t),$p(r.us,t)]).filter(([r,a,o])=>a+o>0&&(!n.seul||n.seul(r))).sort((r,a)=>a[1]+a[2]-r[1]-r[2]);for(let[r,a,o]of s){if(i.filtre==="uk"&&(o=0),i.filtre==="us"&&(a=0),!(a+o))continue;let[c,l]=e.ll(...r.p),u=e.alt(c,l)+.1,h=n.k||1;i.disques.met(c,u,l,Qp(a)*h,Qp(o)*h,Wi,Mi,{raye:1,a:.86}),n.noms!==0&&(n.tous||bv.has(r.n))&&i.dit("v"+r.n,c,l,n.chiffres?`${r.n} \xB7 ${a+o}`:r.n,"",{h:.9,gros:a+o>120?1:0})}}var to=[["uk","Royal Air Force : moiti\xE9 gauche"],["us","US Army Air Forces : moiti\xE9 droite"],["taille","Aire du disque : jours ou nuits de bombardement"]];function em(i,e,t,n,s,r,a=0){if(i.filtre&&i.filtre!==r)return;let o=Cl[r],[c,l]=e.ll(...n);for(let u=0;u<t;u++){let h=o[u%o.length],[d,f]=e.ll(h[1],h[2]),m=Le(u+a*77),b=s*1.5-m*.5;if(b<=0||b>=1)continue;let g=b<.5?_n(b*2):_n(2-b*2),p=c-d,_=l-f,y=Math.sin(g*ye)*(Le(u*3+5)-.5)*5+(b>.5?1.6*Math.sin(g*ye):0)+(Le(u*5)-.5)*.9,v=Math.hypot(p,_)||1,T=b<.5?1:-1,A=d+p*g-_/v*y,x=f+_*g+p/v*y;i.nuee.met(A,e.alt(A,x)+.5+Math.sin(g*ye)*2,x,r==="uk"?Wi:Mi,r==="us"?1:0,p*T,0,_*T)}}function Hi(i,e,t,n=1){i.filtre&&i.filtre!==t||Cl[t].slice(0,Math.ceil(n*Cl[t].length)).forEach(([,s,r])=>{let[a,o]=e.ll(s,r);i.disques.met(a,e.alt(a,o)+.15,o,.42,.42,t==="uk"?"#0d1f5c":Mi,null,{a:1})})}var xv=(i,e,t,n,s,r)=>{let[a,o]=e.ll(...t),c=n/e.o.l*100;i.disques.met(a,e.alt(a,o)+.1,o,c,c,s,null,{a:r})},tm=[[0,"\xC9t\xE9 1943","P-47 et r\xE9servoirs largables",600],[.33,"F\xE9vrier 1944","P-38",940],[.6,"Mars 1944","P-51 Mustang",1050]],_v={nom:"L\u2019Allemagne sous les bombes, 1939-1945",alt:"Carte anim\xE9e en relief de l\u2019Allemagne : villes bombard\xE9es, a\xE9rodromes de d\xE9part et nombre de raids britanniques et am\xE9ricains.",objets:"blenheim b17",id:"bombes",filtre:1,frise:"Faire d\xE9filer le temps",cote:1,pas:[{m:"reich",d:15,t:["1939-1941","L\u2019Allemagne bombarde la premi\xE8re.","Varsovie, Rotterdam, Londres et Coventry : d\xE8s le d\xE9but de la guerre, des villes sont vis\xE9es.","Au Royaume-Uni, le Blitz tue entre 40 000 et 43 000 civils de septembre 1940 \xE0 mai 1941.","Quel pays bombarde des villes le premier ?"],cam:i=>[[0,...i.ll(12,52),82,.1,.95],[.5,...i.ll(8,52),66,.02,1.05],[1,...i.ll(2.5,52.3),42,-.1,.85]],n(i,e,t,n){let s=[[.04,21,52.23,"Varsovie \xB7 septembre 1939"],[.3,4.48,51.92,"Rotterdam \xB7 14 mai 1940"],[.45,-.12,51.51,"Londres \xB7 1940-1941"],[.62,-1.51,52.41,"Coventry \xB7 437 bombardiers, novembre 1940"]];for(let[r,a,o,c]of s){let l=_n(tn(i,r,.08));if(l<=0)continue;let[u,h]=n.ll(a,o);t.disques.met(u,n.alt(u,h)+.1,h,1.5*l,1.5*l,fv,null,{a:.85}),t.dit(c,u,h,c,"axe",{h:1,gros:1})}t.legende=[["axe","Ville bombard\xE9e par l\u2019Allemagne"]]}},{m:"reich",d:22,t:["Aller plus loin","Les bombardiers d\xE9collent de l\u2019est de l\u2019Angleterre.","De jour, ils ont besoin de chasseurs d\u2019escorte. En 1944, ces chasseurs vont enfin jusqu\u2019\xE0 Berlin.","Les bombardiers aussi changent : un Wellington emporte environ 2 tonnes de bombes, un Lancaster plus de 6 tonnes.","Pourquoi les Alli\xE9s ne peuvent-ils pas frapper toute l\u2019Allemagne d\xE8s 1940 ?"],cam:i=>[[0,...i.ll(0,52.8),24,0,.95],[.3,...i.ll(.4,52.7),26,.05,.95],[.5,...i.ll(7,51.5),88,.05,1.15],[1,...i.ll(7.5,51.5),94,0,1.2]],n(i,e,t,n){Hi(t,n,"uk",tn(i,.02,.15)),Hi(t,n,"us",tn(i,.12,.15));let s=[1,52.4],r=null;if(i>.38){let a=(i-.38)/.62;tm.forEach(([o,c,l,u],h)=>{let d=_n(tn(a,o,.22));if(d<=0)return;r=[c,l,u];let f=xt(h?tm[h-1][3]:60,u,d);xv(t,n,s,f,["#0e7fc0","#2a63d6","#1b3a9e"][h],h===2?.16:.2);let[m,b]=n.ll(s[0]+u/111*Math.cos(-.35+h*.33)/.62,s[1]+u/111*Math.sin(-.35+h*.33));d>.9&&t.dit("r"+h,m,b,`${c} : ${Ur(u)} km`,"all",{h:.6,gros:h===2?1:0})});for(let[o,c,l]of[["Berlin",13.4,52.52],["Hambourg",10,53.55],["Cologne",6.95,50.93],["Munich",11.58,48.14]]){let[u,h]=n.ll(c,l);t.disques.met(u,n.alt(u,h)+.1,h,.55,.55,"#3b2320",null,{a:1}),t.dit(o,u,h,o,"",{h:.5})}t.hud=Ct(r?r[0]:"Avant l\u2019\xE9t\xE9 1943",r?[[Ur(r[2])+" km","environ : rayon d\u2019action de l\u2019escorte"],[r[1],""]]:[["Sans escorte","au-dessus de l\u2019Allemagne"]])}else t.dit("est",...n.ll(-.2,53.35),"A\xE9rodromes de l\u2019est de l\u2019Angleterre","all",{h:1.6,gros:1});t.legende=[["uk","A\xE9rodromes de la RAF (britanniques)"],["us","A\xE9rodromes de l\u2019USAAF (am\xE9ricains)"],...i>.38?[["clair","Jusqu\u2019o\xF9 vont les chasseurs d\u2019escorte"]]:[]]}},{m:"reich",d:24,date:i=>so(io(nm(i))),t:["1940-1942","Des raids nocturnes, puis des villes enti\xE8res vis\xE9es.","Le 30 mai 1942, 1 047 avions partent bombarder Cologne en une seule nuit.","Le 14 f\xE9vrier 1942, une directive britannique d\xE9signe les villes et le moral des ouvriers comme objectifs. Sur 1 047 avions, 868 atteignent Cologne.","Que change la nuit du 30 mai 1942 ?"],cam:i=>[[0,...i.ll(8.5,51.8),82,0,1.1],[.35,...i.ll(7,51.9),72,0,1.05],[.5,...i.ll(3.8,52.1),46,-.08,.85],[.85,...i.ll(5.2,51.7),40,.1,.8],[1,...i.ll(8.5,51.6),74,0,1.1]],n(i,e,t,n){let s=nm(i),r=tn(i,.38,.47);if(Hi(t,n,"uk"),eo(t,n,s,{noms:r>0&&r<1?0:1}),r>0&&r<1){em(t,n,1047,[6.95,50.93],r,"uk");let[a,o]=n.ll(6.95,50.93);t.dit("cible",a,o,"Cologne \xB7 30 mai 1942","all",{h:2.4,gros:1}),t.hud=Ct("Nuit du 30 au 31 mai 1942",[["1 047","avions de la RAF : un point\xA0=\xA0un\xA0avion","uk"],["1 478","tonnes de bombes"]])}else Pl(t,s);t.legende=to}},{m:"reich",d:24,date:i=>so(io(xt(40,51,ft(i*1.25)))),t:["1943","La Royal Air Force la nuit, l\u2019US Army Air Forces le jour.","La nuit, on vise une zone. Le jour, on vise une usine, mais les pertes sont \xE9normes.","Le 14 octobre 1943, 291 B-17 partent pour Schweinfurt et ses usines de roulements \xE0 billes. 60 sont abattus au-dessus de l\u2019Allemagne.","Pourquoi bombarder de jour co\xFBte-t-il si cher ?"],cam:i=>[[0,...i.ll(8.8,51.6),80,0,1.1],[.4,...i.ll(8,51.6),70,.05,1],[.6,...i.ll(5.5,51.3),50,.12,.85],[1,...i.ll(8.5,51.5),74,0,1.1]],n(i,e,t,n){let s=xt(40,51,ft(i*1.25)),r=tn(i,.45,.5);Hi(t,n,"uk"),Hi(t,n,"us"),eo(t,n,r>0?Math.min(s,49):s,{noms:r>0&&r<1?0:1}),r>0&&r<1?(em(t,n,291,[10.23,50.05],r,"us",3),t.dit("cible",...n.ll(10.23,50.05),"Schweinfurt \xB7 14 octobre 1943","all",{h:2,gros:1}),t.hud=Ct("14 octobre 1943, en plein jour",[["291","B-17 de l\u2019USAAF : un losange\xA0=\xA0un\xA0avion","us"],["60","abattus au-dessus de l\u2019Allemagne"]])):Pl(t,s),t.legende=to}},{m:"ruhr",d:20,t:["La Ruhr, 1943","Frapper le c\u0153ur industriel : charbon, acier, armes.","De mars \xE0 juillet 1943, 18 506 sorties sont lanc\xE9es contre la r\xE9gion.","Environ 21 000 personnes sont tu\xE9es. Dans la nuit du 16 au 17 mai, 19 Lancaster attaquent les barrages, dont celui de la M\xF6hne.","Pourquoi la Ruhr est-elle une cible prioritaire ?"],cam:i=>[[0,0,0,92,.05,1.05],[.45,...i.ll(7.05,51.46),54,-.1,.9],[.8,...i.ll(7.62,51.47),62,.08,.95],[1,0,0,84,0,1.1]],n(i,e,t,n){eo(t,n,xt(41,46,ft(i*1.4)),{k:1.5,noms:0}),[["Essen",7.01,51.455,"Essen \xB7 usines Krupp"],["Dortmund",7.46,51.51,"Dortmund \xB7 acier"],["Duisbourg",6.76,51.43,"Duisbourg \xB7 port fluvial"],["Gels",7.09,51.53,"Gelsenkirchen \xB7 carburant"],["Hamm",7.81,51.68,"Hamm \xB7 gare de triage"],["Dus",6.78,51.22,"D\xFCsseldorf \xB7 armement"],["Mohne",8.06,51.49,"Barrage de la M\xF6hne"]].forEach(([r,a,o,c],l)=>{if(i>.08+l*.09){let[u,h]=n.ll(a,o);r==="Mohne"&&t.disques.met(u,n.alt(u,h)+.1,h,1.2,1.2,"#3b2320",null,{a:1}),t.dit(r,u,h,c,r==="Mohne"?"all":"",{h:1.2,gros:r==="Essen"?1:0})}}),t.hud=Ct("5 mars - 31 juillet 1943",[["18 506","sorties d\u2019avions"],["872","avions perdus"],["21 000","morts environ, au sol"]]),t.legende=to}},{m:"reich",d:24,date:i=>so(io(xt(52,67,ft(i*1.15)))),t:["1944-1945","Carburant et chemins de fer : l\u2019\xE9conomie s\u2019effondre.","Les raids ne s\u2019arr\xEAtent presque plus. Sans essence ni trains, les usines ne servent plus \xE0 rien.","Du 13 au 15 f\xE9vrier 1945, 772 bombardiers britanniques et 527 am\xE9ricains frappent Dresde : jusqu\u2019\xE0 25 000 morts.","Quelles cibles paralysent vraiment l\u2019Allemagne ?"],cam:i=>[[0,...i.ll(9,51.4),84,0,1.1],[.5,...i.ll(11,51.2),60,-.1,.9],[.8,...i.ll(12.2,51.2),44,.1,.8],[1,...i.ll(9,51.2),84,0,1.2]],n(i,e,t,n){let s=xt(52,67,ft(i*1.15));Hi(t,n,"uk"),Hi(t,n,"us"),eo(t,n,s),s>65.3&&t.dit("vDresde",...n.ll(13.74,51.05),"Dresde \xB7 13-15 f\xE9vrier 1945","all",{h:1.6,gros:1}),Pl(t,s),t.legende=to}},{m:"reich",d:42,date:i=>so(io(i*68)),t:["Toute la guerre","Cinq ans et demi de bombardements, mois par mois.","Glisse le curseur : le nombre de raids et les tonnes augmentent d\u2019abord lentement, puis d\u2019un coup en 1944.","Les disques comptent les jours ou les nuits o\xF9 la ville a re\xE7u des bombes, petits raids compris.","\xC0 partir de quand les bombardements deviennent-ils massifs ?"],cam:i=>[[0,...i.ll(8.2,51.4),86,0,1.25],[.7,...i.ll(8.8,51.2),78,.06,1.15],[1,...i.ll(8.8,51.2),80,0,1.3]],n(i,e,t,n){let s=i*68;Hi(t,n,"uk"),s>35&&Hi(t,n,"us"),eo(t,n,s,{chiffres:1}),Pl(t,s),t.legende=to}}]};function nm(i){return i<.38?xt(8,31,i/.38):i<.85?32:xt(32,39,(i-.85)/.15)}function Pl(i,e){let t=Math.floor(ft(e,0,68)),[n,s]=mv[t+1];i.hud=Ct(so(io(t)),[[Ur(Math.round(n/100)*100),"tonnes largu\xE9es par la RAF","uk"],[Ur(Math.round(s/100)*100),"tonnes largu\xE9es par l\u2019USAAF","us"]].filter(r=>!i.filtre||r[2]===i.filtre)),i.bas=gv(t,i.filtre)}var Fl={hammer:[10.028,53.547],hamm:[10.057,53.556],roth:[10.043,53.536],borg:[10.037,53.557],barm:[10.045,53.582],wands:[10.078,53.573],altona:[9.945,53.551],eims:[9.951,53.574],hoh:[9.973,53.585],blohm:[9.956,53.5405],neuhof:[9.952,53.518],centre:[9.993,53.551],gare:[10.007,53.5527],ponts:[10.022,53.535],port:[9.985,53.532],eilb:[10.052,53.568]},um=[["raf","Royal Air Force (RAF), britannique : surtout la nuit"],["usa","US Army Air Forces (USAAF), am\xE9ricaine : le jour"]],ao=[["civil","Logements et b\xE2timents civils"],["indus","Industrie et port"],["milit","Sites militaires"],["endo","Endommag\xE9"],["detr","D\xE9truit"]],nd=[um[0],...ao],im=[...um,...ao],Ht=(i,e,t,n,s={})=>i.dit(t,...e.ll(...Fl[t]),n,s.c||"",{h:s.h||1.6,gros:s.g?1:0}),no=i=>{let e=Math.min(6,Math.floor(i)),t=i-e;return`<figure class="h-g">${["Civil","Industrie, port","Militaire"].map((s,r)=>{let a=td[e][r],o=td[e+1][r],c=a.map((u,h)=>xt(u,o[h],ft((t-.1)/.75))),l=c[0]+c[1]+c[2];return`<div class="h-b"><span>${s}</span><i><u class="${["civil","indus","milit"][r]}" style="width:${c[0]/l*100}%"></u><u class="endo" style="width:${c[1]/l*100}%"></u><u class="detr" style="width:${c[2]/l*100}%"></u></i></div>`}).join("")}<figcaption>\xC9tat des b\xE2timents de la maquette : relev\xE9 de 1944 au centre et \xE0 l\u2019est, estimation ailleurs</figcaption></figure>`};function Fs(i,e,t,n,{de:s=[-12,-46],vers:r=[8,46],l:a=20,c:o=Wi,y:c=5,id:l=0,long:u=.5}={}){let h=r[0]-s[0],d=r[1]-s[1],f=Math.hypot(h,d);for(let m=0;m<t;m++){let b=n*(1+u)-Le(m*1.7+l)*u;if(b<=0||b>=1)continue;let g=(Le(m*3.1+l)+Le(m*7.3+l)-1)*a;i.nuee.met(s[0]+h*b-d/f*g,c+(Le(m+9)-.5)*1.6,s[1]+d*b+h/f*g,o,o===Mi?1:0,h,0,d)}}var Ot=(i,e,t=0,n=-999)=>{i.villeU&&(i.villeU.vRQ.value=e,i.villeU.vOQ.value=t,i.villeU.vVQ.value=n)},Nl=(i,e,t,n=.3)=>t.forEach(([s,r],a)=>{let[o,c]=e.ll(s,r);i.fumee(o,e.alt(o,c)+.1,c,.9,{feu:0,h:5,n:9,v:.09,a:n,c:[.34,.33,.33],vent:[.9,.3],s0:-40-a})}),sm=[[0,"1940 : premiers raids",200,Wi],[1,"24-25 juillet 1943",791,Wi],[2,"25 et 26 juillet, de jour",144,Mi],[3,"27-28 juillet",787,Wi],[4,"29-30 juillet",777,Wi],[5,"2-3 ao\xFBt",740,Wi],[6,"1944-1945",307,Wi]],vv={nom:"Hambourg, raid apr\xE8s raid",alt:"Maquette anim\xE9e en relief de Hambourg : b\xE2timents intacts, endommag\xE9s et d\xE9truits apr\xE8s chaque raid.",objets:"b17",id:"hambourg",frise:"Faire d\xE9filer le temps",cote:1,pas:[{m:"hambourg",d:24,t:["La ville avant","Un grand port, des usines et des quartiers ouvriers.","Au sud du fleuve, les chantiers navals construisent des sous-marins. Au nord et \xE0 l\u2019est vivent les habitants.","Hambourg est la deuxi\xE8me ville d\u2019Allemagne. Proche de la mer et travers\xE9e par l\u2019Elbe, elle est facile \xE0 rep\xE9rer depuis le ciel.","Pourquoi Hambourg est-elle une cible ?"],cam:i=>[[0,...i.ll(9.99,53.548),64,-.5,.75],[.35,...i.ll(9.965,53.541),24,-.2,.42],[.68,...i.ll(10.03,53.548),22,.5,.45],[1,...i.ll(10,53.552),78,0,.95]],n(i,e,t,n){Ot(n,0),Ht(t,n,"blohm","Chantier Blohm & Voss : sous-marins",{c:"all",g:1}),i>.3&&(Ht(t,n,"ponts","Ponts de l\u2019Elbe"),Ht(t,n,"gare","Gare centrale")),i>.5&&(Ht(t,n,"hammer","Hammerbrook, quartier ouvrier",{g:1}),Ht(t,n,"altona","Altona"),Ht(t,n,"barm","Barmbek"),Ht(t,n,"neuhof","Centrale \xE9lectrique de Neuhof")),t.legende=ao.slice(0,3)}},{m:"hambourg",d:24,date:i=>i<.34?"11-12 mai 1941":i<.67?"26-27 juillet 1942":"3-4 mars 1943",t:["1941 - mars 1943","Des raids de plus en plus lourds, mais impr\xE9cis.","92 avions en mai 1941, 403 en juillet 1942, 417 en mars 1943.","En mars 1943, les radars confondent un banc de vase avec les docks : la plupart des bombes tombent \xE0 21 km, pr\xE8s de Wedel. En juillet 1942, 337 habitants meurent.","Que montre le raid de mars 1943 ?"],cam:i=>[[0,...i.ll(10,53.552),72,0,.9],[1,...i.ll(9.985,53.55),62,.18,.75]],n(i,e,t,n){let s=Math.min(2,Math.floor(i*3)),r=i*3-s,a=[["Nuit du 11 au 12 mai 1941",92,""],["Nuit du 26 au 27 juillet 1942",403,"337 morts, 823 maisons d\xE9truites"],["Nuit du 3 au 4 mars 1943",417,"la plupart des bombes tombent \xE0 21 km de l\xE0"]][s];Ot(n,[.02+r*.25,.27+r*.5,.77+r*.2][s]),Fs(t,n,a[1],r,{id:s*50,l:20,...s===2?{de:[-95,-46],vers:[-40,46],l:60}:{}}),t.hud=Ct(a[0],[[a[1],"avions de la RAF : un point\xA0=\xA0un\xA0avion","uk"],...a[2]?[["",a[2]]]:[]]),t.bas=no([.02+r*.25,.27+r*.5,.77+r*.2][s]),s===2&&t.dit("wedel",-46,0,"\u2190 Wedel, \xE0 21 km","all",{h:2,gros:1}),t.legende=nd}},{m:"hambourg",d:28,date:i=>i<.55?"Nuit du 24 au 25 juillet 1943":i<.78?"25 juillet 1943, de jour":"26 juillet 1943, de jour",t:["24-26 juillet 1943","La ville la nuit, le port le jour.","791 avions de la RAF touchent le centre et l\u2019ouest. Puis 90 et 54 avions de l\u2019USAAF attaquent les chantiers navals.","Des bandes d\u2019aluminium largu\xE9es du ciel aveuglent les radars allemands. Environ 1 500 personnes meurent la premi\xE8re nuit.","Britanniques et Am\xE9ricains visent-ils la m\xEAme chose ?"],cam:i=>[[0,...i.ll(9.98,53.552),82,0,.95],[.27,...i.ll(9.98,53.553),80,0,.95],[.48,...i.ll(9.955,53.564),32,-.3,.62],[.6,...i.ll(9.96,53.548),46,.05,.7],[1,...i.ll(9.957,53.539),26,.3,.55]],n(i,e,t,n){let s=i<.55,r=s?i/.55:i<.78?(i-.55)/.23:(i-.78)/.22,a=s?1+tn(r,.3,.6):i<.78?2+r*.5:2.5+r*.5;Ot(n,a),s?Fs(t,n,791,r,{de:[-34,-46],vers:[-6,46],l:20}):Fs(t,n,i<.78?90:54,r,{de:[-30,-40],vers:[-14,48],l:6,c:Mi,id:9,long:.3}),t.hud=s?Ct("Nuit du 24 au 25 juillet 1943",[["791","avions de la RAF : un point\xA0=\xA0un\xA0avion","uk"],["1 500","morts environ"]]):Ct(i<.78?"25 juillet 1943, de jour":"26 juillet 1943, de jour",[[i<.78?"90":"54","B-17 de l\u2019USAAF : un losange\xA0=\xA0un\xA0avion","us"],["",i<.78?"chantiers navals, dans la fum\xE9e":"chantiers et centrale de Neuhof"]]),t.bas=no(a),s?(Ht(t,n,"altona","Altona",{g:1}),Ht(t,n,"eims","Eimsb\xFCttel"),Ht(t,n,"centre","Centre-ville")):(Ht(t,n,"blohm","Blohm & Voss",{g:1,c:"all"}),Ht(t,n,"neuhof","Neuhof",{c:"all"})),a>1.6&&Nl(t,n,[[9.948,53.556],[9.962,53.57]]),t.legende=im}},{m:"hambourg",d:30,date:()=>"Nuit du 27 au 28 juillet 1943",t:["27-28 juillet 1943","En une nuit, les quartiers ouvriers de l\u2019est disparaissent.","Ces logements sont le but du raid. Les incendies se rejoignent et forment une temp\xEAte de feu : la chaleur et le manque d\u2019air tuent jusque dans les abris.","Une source compte 18 474 morts cette nuit-l\xE0, d\u2019autres jusqu\u2019\xE0 40 000. Le bilan de toute la s\xE9rie de raids est estim\xE9 entre 35 000 et 40 000 morts.","Qui sont les victimes de cette nuit ?"],cam:i=>[[0,...i.ll(10.015,53.552),82,0,.95],[.3,...i.ll(10.02,53.552),78,.05,.95],[.52,...i.ll(10.04,53.55),36,.35,.6],[.78,...i.ll(10.038,53.548),15,.8,.42],[1,...i.ll(10.03,53.551),40,.35,.8]],n(i,e,t,n){let s=tn(i,0,.6),r=3+tn(i,.2,.6);Ot(n,r),Fs(t,n,787,s,{de:[6,-46],vers:[22,46],l:18,id:20}),t.hud=Ct("Nuit du 27 au 28 juillet 1943",[["787","avions de la RAF : un point\xA0=\xA0un\xA0avion","uk"],["18 500 \xE0 40 000","morts selon les sources"]]),t.bas=no(r),Ht(t,n,"hammer","Hammerbrook",{g:1}),Ht(t,n,"hamm","Hamm"),Ht(t,n,"roth","Rothenburgsort"),Ht(t,n,"borg","Borgfelde"),r>3.6&&Nl(t,n,[[10.03,53.548],[10.056,53.553],[10.045,53.537]]),t.legende=nd}},{m:"hambourg",d:26,date:i=>i<.6?"Nuit du 29 au 30 juillet 1943":"Nuit du 2 au 3 ao\xFBt 1943",t:["29 juillet - 3 ao\xFBt","Le nord-est est touch\xE9 \xE0 son tour, puis l\u2019orage disperse les avions.","777 avions, puis 740 dont environ 400 seulement atteignent la ville.","Environ 900 000 habitants fuient Hambourg. En dix jours, 214 350 logements sur 414 500 sont d\xE9truits.","Que deviennent les habitants ?"],cam:i=>[[0,...i.ll(10.03,53.556),80,0,.95],[.25,...i.ll(10.03,53.556),78,0,.95],[.5,...i.ll(10.055,53.576),32,.4,.58],[.68,...i.ll(10,53.553),82,0,1],[1,...i.ll(10,53.553),84,0,1.05]],n(i,e,t,n){let s=i<.6,r=s?i/.6:(i-.6)/.4,a=s?4+tn(r,.3,.6):5+tn(r,.3,.6);Ot(n,a),Fs(t,n,s?777:400,r,s?{de:[18,-46],vers:[30,46],l:18,id:40}:{de:[-10,-46],vers:[10,46],l:62,id:60}),t.hud=s?Ct("Nuit du 29 au 30 juillet 1943",[["777","avions de la RAF : un point\xA0=\xA0un\xA0avion","uk"],["","Barmbek et Wandsbek"]]):Ct("Nuit du 2 au 3 ao\xFBt 1943",[["740","avions partis","uk"],["400","environ arrivent : un point\xA0=\xA0un\xA0avion","uk"]]),t.bas=no(a),Ht(t,n,"barm","Barmbek",{g:s}),Ht(t,n,"wands","Wandsbek"),Ht(t,n,"eilb","Eilbek"),Nl(t,n,[[10.045,53.58],[10.06,53.57]]),t.legende=nd}},{m:"hambourg",d:26,t:["Vis\xE9 / touch\xE9","Parfois les bombes manquent leur but. Parfois le but, ce sont les logements.","Le 24 juillet, on vise le centre et on touche l\u2019ouest. Le 27 juillet, les quartiers ouvriers de l\u2019est sont vis\xE9s et d\xE9truits.","Le 24 juillet, moins de la moiti\xE9 des avions bombardent \xE0 moins de 5 km du centre. Le 27, les points vis\xE9s sont les quartiers d\u2019habitation les plus denses : Hammerbrook, Hamm, Borgfelde, Rothenburgsort.","Les habitants sont-ils touch\xE9s par erreur ?"],cam:i=>[[0,...i.ll(10,53.546),88,0,1.25],[1,...i.ll(10,53.546),86,0,1.3]],n(i,e,t,n){Ot(n,6),[["24-25 juillet",Fl.centre,[9.954,53.567],"Touch\xE9 : Altona, Eimsb\xFCttel",5.4],["25-26 juillet",Fl.blohm,Fl.neuhof,"Touch\xE9 : centrale de Neuhof",2.4],["27-28 juillet",null,[10.043,53.548],"Vis\xE9 et touch\xE9 : quartiers ouvriers",5.8]].forEach(([r,a,o,c,l],u)=>{let h=tn(i,.04+u*.3,.2);if(h<=0)return;let d=n.ll(...o);if(a){let f=n.ll(...a);t.disques.met(f[0],2.2,f[1],1.9,1.9,"#1b3a9e",null,{a:.45}),t.ruban("vt"+u,[f,[(f[0]+d[0])/2+1,(f[1]+d[1])/2-1],d],{c:"#1b3a9e",l:1.3,p:h,arc:2,haut:2}),t.dit("vz"+u,...f,u?"Vis\xE9 : chantiers navals":"Vis\xE9 : le centre","all",{y:2,h:1})}else t.disques.met(d[0],2.3,d[1],6.6,6.6,"#1b3a9e",null,{a:.3});h>.7&&(t.disques.met(d[0],2.2,d[1],l,l,"#7a1f14",null,{a:.35}),t.dit("t"+u,...d,c,"vise",{y:2,gros:1})),t.hud=Ct((u===1?"USAAF, de jour : ":"RAF, de nuit : ")+r,[])}),t.legende=[["uk","Zone vis\xE9e (position approch\xE9e)"],["touche","Zone surtout touch\xE9e"],...ao.slice(3)]}},{m:"hambourg",d:22,date:()=>"Apr\xE8s | Avant",t:["Avant / apr\xE8s","La m\xEAme ville, avant et apr\xE8s dix jours de raids.","Glisse le curseur pour d\xE9placer la limite.","\xC0 Hammerbrook, 36 % des habitants sont tu\xE9s. Apr\xE8s la guerre, le quartier est reconstruit pour des entreprises, presque plus pour des logements.","Quels quartiers ont presque disparu ?"],cam:i=>[[0,...i.ll(10.03,53.552),40,0,.7],[1,...i.ll(10.03,53.552),40,0,.7]],n(i,e,t,n){let[s,r]=n.ll(10.03,53.552),a=s+xt(-26,26,_n(i));Ot(n,0,6,a),t.ruban("vol",[[a,-n.D/2+2],[a+.01,0],[a,n.D/2-2]],{c:"#ffffff",l:.45,tete:0,haut:1.4,file:0}),t.dit("ap",a-7,r+8,"Apr\xE8s","vise",{y:2,gros:1}),t.dit("av",a+7,r+8,"Avant","all",{y:2,gros:1}),Ht(t,n,"hammer","Hammerbrook"),Ht(t,n,"hamm","Hamm"),t.legende=ao}},{m:"hambourg",d:40,date:i=>sm[Math.min(6,Math.floor(i*7))][1],t:["Toute la guerre","Raid apr\xE8s raid, la ville s\u2019effondre.","Apr\xE8s ao\xFBt 1943, Hambourg est encore attaqu\xE9e 69 fois, surtout le port, les chantiers et les raffineries.","En cinq ans, les Britanniques y larguent environ 22 900 tonnes de bombes. Les chantiers de sous-marins ne ferment vraiment qu\u2019au d\xE9but de 1945.","Que reste-t-il de la ville en 1945 ?"],cam:i=>[[0,...i.ll(10,53.553),80,0,.95],[.5,...i.ll(10.01,53.553),74,.15,.85],[1,...i.ll(10,53.552),80,0,1.05]],n(i,e,t,n){let s=Math.min(6,Math.floor(i*7)),r=i*7-s,a=sm[s],o=Math.min(7,s+r);Ot(n,o),Fs(t,n,a[2],r,{id:s*31,l:s===5?60:22,c:a[3],de:[[-10,-46],[-34,-46],[-26,-46],[6,-46],[18,-46],[-10,-46],[-30,-46]][s],vers:[[4,46],[-6,46],[-14,46],[22,46],[30,46],[10,46],[-8,46]][s]}),t.hud=Ct(a[1],[[(s===0?"plus de ":"")+a[2],s===2?"B-17 de l\u2019USAAF, en deux raids":s===6?"avions le 28 juillet 1944, l\u2019un des 69 raids":"avions de la RAF : un point\xA0=\xA0un\xA0avion",a[3]===Mi?"us":"uk"]]),t.bas=no(o),t.legende=im}}]},yv={asa:[139.7967,35.7148],sumi:[139.8035,35.7015],fuka:[139.799,35.6755],joto:[139.829,35.685],koto:[139.8045,35.7125],gare:[139.7671,35.6812],pal:[139.7528,35.6852],ueno:[139.7735,35.7155],muko:[139.815,35.7245],baie:[139.822,35.655],fleuve:[139.7885,35.688]},$t=(i,e,t,n,s={})=>i.dit("k"+t,...e.ll(...yv[t]),n,s.c||"",{h:s.h||1.4,gros:s.g?1:0}),Nr=[["civil","Maisons, surtout en bois"],["endo","Gagn\xE9 par le feu"],["detr","Br\xFBl\xE9"]],Sv=[["usa","B-29 de l\u2019US Army Air Forces (USAAF), am\xE9ricaine"],...Nr],Mv=[["Fukagawa",30065],["Honjo",25017],["J\u014Dt\u014D",13757],["Asakusa",9343],["Les 31 autres",13254]],rm=()=>`<figure class="h-g h-m">${Mv.map(([i,e])=>`<div class="h-b"><span>${i}</span><i><u class="detr" style="width:${e/30065*62}%"></u><b>${Ur(e)}</b></i></div>`).join("")}<figcaption>Morts dus aux raids, par arrondissement. Relev\xE9 incomplet : 91\xA0436 au total</figcaption></figure>`,Tv=(i,e,t)=>{let[n,s]=e.ll(139.8015,35.6965),r=21.4,a=28.5,o=[[n-r,s-a],[n+r,s-a],[n+r,s+a],[n-r,s+a],[n-r,s-a]];for(let c=0;c<4;c++){let l=ft(t*4-c);l>0&&i.ruban("z"+c,[o[c],[(o[c][0]+o[c+1][0])/2,(o[c][1]+o[c+1][1])/2],o[c+1]],{c:"#45d0ff",l:.7,p:l,arc:0,haut:1.6,tete:0,file:0})}return[n,s,r,a]},Av={nom:"Tokyo, 10 mars 1945",alt:"Maquette anim\xE9e en relief de Tokyo : maisons intactes puis br\xFBl\xE9es pendant le raid du 10 mars 1945.",objets:"b17",id:"tokyo",frise:"Faire d\xE9filer le temps",cote:1,pas:[{m:"tokyo",d:22,date:()=>"Avant mars 1945",t:["La ville avant","Une capitale de maisons en bois, coup\xE9e de canaux.","\xC0 l\u2019est, entre les rivi\xE8res, vivent les ouvriers et les artisans. C\u2019est l\u2019un des endroits les plus peupl\xE9s du monde.","Environ 1,1 million d\u2019habitants vivent dans la zone qui sera vis\xE9e. Beaucoup de petits ateliers y travaillent pour les usines de guerre. 200 000 maisons ont \xE9t\xE9 d\xE9molies dans la ville pour cr\xE9er des coupe-feu.","Pourquoi cette ville peut-elle br\xFBler si vite ?"],cam:i=>[[0,...i.ll(139.8,35.692),88,-.4,.8],[.4,...i.ll(139.797,35.708),26,-.2,.45],[.72,...i.ll(139.808,35.683),24,.4,.48],[1,...i.ll(139.8,35.693),90,0,.95]],n(i,e,t,n){Ot(n,0),$t(t,n,"fleuve","Fleuve Sumida",{g:1}),(i<.2||i>.78)&&($t(t,n,"pal","Palais imp\xE9rial"),$t(t,n,"baie","Baie de Tokyo")),i>.2&&$t(t,n,"asa","Asakusa",{g:1}),i>.45&&($t(t,n,"sumi","Honjo"),$t(t,n,"fuka","Fukagawa"),$t(t,n,"joto","J\u014Dt\u014D")),t.legende=Nr.slice(0,1)}},{m:"tokyo",d:30,date:i=>i<.72?"Nuit du 9 au 10 mars 1945":"10 mars 1945, au matin",t:["Le raid","279 bombardiers, une seule nuit.","Le raid commence \xE0 0 h 08. Les B-29 volent bas et larguent des bombes incendiaires. En 30 minutes, les pompiers sont d\xE9pass\xE9s.","325 B-29 sont partis des \xEEles Mariannes, \xE0 une altitude d\u2019attaque de 1 500 \xE0 2 100 m\xE8tres. Un vent violent, avec des rafales de 72 \xE0 108 km/h, r\xE9unit les incendies.","Pourquoi utiliser des bombes incendiaires ?"],cam:i=>[[0,...i.ll(139.8,35.692),90,0,.95],[.35,...i.ll(139.803,35.692),82,.1,.85],[.6,...i.ll(139.803,35.7),40,.45,.6],[.8,...i.ll(139.808,35.69),30,.75,.5],[1,...i.ll(139.803,35.692),80,.15,.95]],n(i,e,t,n){let s=tn(i,0,.72),r=tn(i,.1,.66);Ot(n,r),Fs(t,n,279,s,{de:[30,46],vers:[-6,-46],l:24,c:Mi,id:80,long:1.1}),t.hud=Ct(i<.72?"Nuit du 9 au 10 mars 1945":"10 mars 1945, au matin",[["279","B-29 au-dessus de la ville : un losange\xA0=\xA0un\xA0avion","us"],...i>.72?[["41 km\xB2","br\xFBl\xE9s en une nuit"]]:[["1 510","tonnes de bombes"]]]),$t(t,n,"asa","Asakusa",{g:1}),$t(t,n,"sumi","Honjo"),$t(t,n,"fuka","Fukagawa"),$t(t,n,"joto","J\u014Dt\u014D"),r>.6&&Nl(t,n,[[139.8,35.705],[139.815,35.69],[139.797,35.68],[139.826,35.7]],.26),t.legende=Sv}},{m:"tokyo",d:24,date:()=>"Nuit du 9 au 10 mars 1945",t:["Fuir","Les refuges deviennent des pi\xE8ges.","Les habitants courent vers les ponts, les canaux, les parcs, les temples et les \xE9coles. Le feu les rattrape.","La plupart des victimes meurent en essayant de fuir. Ce sont surtout des femmes, des enfants et des personnes \xE2g\xE9es. Des milliers d\u2019autres sont pourtant sauv\xE9es par l\u2019eau des canaux.","O\xF9 pouvait-on se mettre \xE0 l\u2019abri ?"],cam:i=>[[0,...i.ll(139.8,35.705),44,.1,.7],[.35,...i.ll(139.8,35.7135),17,-.3,.5],[.7,...i.ll(139.803,35.682),24,.4,.55],[1,...i.ll(139.803,35.695),62,.1,.85]],n(i,e,t,n){Ot(n,1),$t(t,n,"koto","Pont Kototoi",{g:1}),$t(t,n,"asa","Temple Sens\u014D-ji",{g:1}),i>.35&&t.dit("can",...n.ll(139.806,35.6815),"Canaux de Fukagawa","",{h:1.4,gros:1}),t.hud=Ct("Le bilan de la nuit",[["90 000 \xE0 100 000","morts : estimation la plus courante"],["1 million","de personnes sans abri"]]),t.legende=Nr}},{m:"tokyo",d:22,date:()=>"10 mars 1945",t:["Vis\xE9 / touch\xE9","La zone vis\xE9e est une zone d\u2019habitation.","Le rectangle mesure environ 6,4 km sur 4,8 km. Il contient peu de grandes usines, mais beaucoup de logements et de petits ateliers.","L\u2019arm\xE9e am\xE9ricaine veut arr\xEAter les ateliers, priver les usines d\u2019ouvriers et pousser le Japon \xE0 se rendre. Jusque-l\xE0, elle visait surtout des usines, de jour et de tr\xE8s haut, avec peu de r\xE9sultats.","Les habitants sont-ils touch\xE9s par erreur ?"],cam:i=>[[0,...i.ll(139.803,35.692),88,0,1.2],[1,...i.ll(139.803,35.692),86,0,1.28]],n(i,e,t,n){Ot(n,tn(i,.5,.35));let[s,r,a,o]=Tv(t,n,tn(i,.06,.3));i>.1&&t.dit("zv",s,r-o,"Zone vis\xE9e (position approch\xE9e)","all",{y:2,h:1,gros:1}),t.hud=Ct("Zone vis\xE9e",[["1,1 million","d\u2019habitants"]]),i>.55&&(t.bas=rm()),t.legende=[["zone","Zone vis\xE9e"],...Nr]}},{m:"tokyo",d:22,date:()=>"Apr\xE8s | Avant",t:["Avant / apr\xE8s","La m\xEAme ville, avant et apr\xE8s une seule nuit.","Glisse le curseur pour d\xE9placer la limite.","267 171 b\xE2timents sont d\xE9truits cette nuit-l\xE0, un quart de tous ceux de Tokyo.","Que reste-t-il des quartiers de l\u2019est ?"],cam:i=>[[0,...i.ll(139.805,35.694),52,0,.75],[1,...i.ll(139.805,35.694),52,0,.75]],n(i,e,t,n){let[s,r]=n.ll(139.805,35.694),a=s+xt(-32,32,_n(i));Ot(n,0,1,a),t.ruban("vol",[[a,-n.D/2+2],[a+.01,0],[a,n.D/2-2]],{c:"#ffffff",l:.45,tete:0,haut:1.4,file:0}),t.dit("ap",a-7,r+8,"Apr\xE8s","vise",{y:2,gros:1}),t.dit("av",a+7,r+8,"Avant","all",{y:2,gros:1}),$t(t,n,"asa","Asakusa"),$t(t,n,"joto","J\u014Dt\u014D"),t.legende=Nr}},{m:"tokyo",d:24,date:i=>i<.4?"10 mars 1945":i<.9?"Avril et mai 1945":"Fin mai 1945",t:["Fin mai 1945","D\u2019autres raids br\xFBlent une grande partie de l\u2019ouest.","\xC0 la fin de mai, la moiti\xE9 de Tokyo est d\xE9truite. L\u2019arm\xE9e am\xE9ricaine ne juge plus utile de la bombarder.","Plus de 4 millions de personnes ont perdu leur logement. \xC0 Hambourg, la nuit la plus meurtri\xE8re mobilise 787 avions ; \xE0 Tokyo, 279 avions font bien plus de victimes.","Pourquoi Tokyo n\u2019est-elle plus une cible ?"],cam:i=>[[0,...i.ll(139.8,35.693),80,.1,.85],[.5,...i.ll(139.79,35.694),78,-.15,.85],[1,...i.ll(139.8,35.692),90,0,1]],n(i,e,t,n){Ot(n,1+tn(i,.35,.55)),t.hud=Ct(i<.4?"Apr\xE8s le 10 mars 1945":"Fin mai 1945",i<.4?[["41 km\xB2","br\xFBl\xE9s en une nuit"]]:[["50,8 %","de la ville d\xE9truits"]]),t.bas=rm(),$t(t,n,"pal","Palais imp\xE9rial"),$t(t,n,"gare","Gare de Tokyo"),$t(t,n,"ueno","Ueno"),$t(t,n,"sumi","Honjo"),t.legende=Nr}}]},Vi={zero:[132.45462,34.39468],dome:[132.45362,34.39548],pont:[132.4524,34.3966],chat:[132.4596,34.4017],port:[132.468,34.361],gare:[132.4755,34.3975],cons:[132.4335,34.3585],hiji:[132.4735,34.3835],ota:[132.4635,34.4175],ujina:[132.4665,34.369],nakaj:[132.4522,34.3925]},An=(i,e,t,n,s={})=>i.dit("k"+t,...e.ll(...Vi[t]),n,s.c||"",{h:s.h||1.4,gros:s.g?1:0}),Ns=[["civil","Maisons, surtout en bois"],["indus","Grands b\xE2timents : usines, \xE9coles, d\xE9p\xF4ts"],["milit","Casernes et \xE9tat-major"]],Ll=[...Ns,["endo","Touch\xE9, d\xE9truit en partie"],["detr","Totalement d\xE9truit"]],am=(i,e,t,n=.001,s="#ffffff",r="",a="")=>{let[o,c]=e.ll(...Vi.zero),l=t/e.o.l*100;i.disques.met(o,e.alt(o,c)+.25,c,l,l,s,null,{a:n}),a&&i.dit("an"+r,o-l*.2,c+l*.98,a,"all",{y:.6,h:.8,gros:1})},ro=(()=>{let i=Math.cbrt(75e5),e=[[0,0]],t=s=>808*(1+(s/4.5)**2)/Math.sqrt((1+(s/.048)**2)*(1+(s/.32)**2)*(1+(s/1.35)**2)),n=0;for(let s=5;s<9e3;s+=5){let r=346*Math.sqrt(1+.8571428571428571*t(s/i));n+=5/r,e.push([n,s+5,r])}return e})(),om=i=>{if(i<=0)return[0,0,0];let e=0,t=ro.length-1;for(;t-e>1;){let a=e+t>>1;ro[a][0]<=i?e=a:t=a}let n=ro[e],s=ro[t],r=xt(n[1],s[1],ft((i-n[0])/(s[0]-n[0])));return[r/1e3,r>580?Math.sqrt(r*r-580*580)/1e3:0,s[2]]},cm=i=>{let e=Math.hypot(i*1e3,580);return ro.find(t=>t[1]>=e)[0]},Dl=(i,e=1)=>i.toLocaleString("fr-FR",{minimumFractionDigits:e,maximumFractionDigits:e}),wv=[["Hambourg","27-28 juillet 1943",787,"uk"],["Tokyo","9-10 mars 1945",279,"us"],["Hiroshima","6 ao\xFBt 1945",1,"us"]],Ev=()=>`<figure class="h-g h-m">${wv.map(([i,e,t,n])=>`<div class="h-b"><span>${i}</span><i><u style="background:${n==="uk"?"#4f74e8":Mi};width:${Math.max(.6,t/787*58)}%"></u><b>${t}</b></i></div>`).join("")}<figcaption>Avions qui bombardent, en une attaque. Bleu fonc\xE9 : RAF. Bleu clair : USAAF</figcaption></figure>`,Rv={nom:"Hiroshima, 6 ao\xFBt 1945",alt:"Maquette anim\xE9e en relief de Hiroshima : la ville intacte, puis d\xE9truite par une seule bombe atomique le 6 ao\xFBt 1945.",objets:"b17",id:"hiroshima",frise:"Faire d\xE9filer le temps",cote:1,pas:[{m:"hiroshima",d:22,date:()=>"Avant le 6 ao\xFBt 1945",t:["La ville avant","Une ville de rivi\xE8res, de maisons en bois et de casernes.","Environ 350\xA0000 personnes s\u2019y trouvent le matin du 6 ao\xFBt : habitants, soldats, travailleurs venus des environs.","L\u2019\xE9tat-major qui commande la d\xE9fense du sud du Japon est install\xE9 au ch\xE2teau. La ville n\u2019a presque pas \xE9t\xE9 bombard\xE9e jusque-l\xE0 : les habitants s\u2019en \xE9tonnent.","Hiroshima est-elle une ville civile ou une ville militaire ?"],cam:i=>[[0,...i.ll(132.455,34.387),84,-.3,.85],[.4,...i.ll(132.457,34.399),28,-.2,.5],[.7,...i.ll(132.455,34.385),40,.35,.55],[1,...i.ll(132.455,34.389),80,0,.95]],n(i,e,t,n){Ot(n,0),(i<.2||i>.6)&&(An(t,n,"port","Port d\u2019Ujina"),An(t,n,"cons","Chantier naval"),An(t,n,"gare","Gare")),An(t,n,"chat","Ch\xE2teau : \xE9tat-major",{g:1,c:"all"}),i>.2&&An(t,n,"nakaj","Quartier de Nakajima",{g:1}),t.legende=Ns}},{m:"hiroshima",d:18,date:()=>"6 ao\xFBt 1945, 8\xA0h\xA015",t:["8\xA0h\xA015","Trois avions. Une seule bombe.","L\u2019alerte est lev\xE9e depuis 7\xA0h\xA031. Beaucoup d\u2019habitants sont dehors.","Un B-29 porte la bombe. Les deux autres mesurent et photographient. L\u2019\xE9quipage vise le pont Aioi, en forme de T. La bombe explose \xE0 environ 580 m\xE8tres au-dessus du sol.","Pourquoi les habitants ne se m\xE9fient-ils pas de trois avions ?"],cam:i=>[[0,...i.ll(132.475,34.393),66,.1,.8],[1,...i.ll(132.459,34.391),40,0,.75]],n(i,e,t,n){Ot(n,0);let[s,r]=n.ll(...Vi.zero);[[0,0],[5,-5],[7,5]].forEach(([a,o])=>{let c=s+xt(42,0,ft(i*1.1))+a,l=r+o-xt(4,0,ft(i*1.15));t.nuee.met(c,3.2,l,Mi,1,-1,0,.08),a||t.dit("eg",c,l,"L\u2019avion qui porte la bombe","all",{y:3.4,h:3,gros:1})}),An(t,n,"pont","Pont Aioi : point vis\xE9",{g:1,c:"all"}),i>.5&&An(t,n,"chat","Ch\xE2teau"),t.hud=Ct("6 ao\xFBt 1945, 8\xA0h\xA015",[["3","B-29 : un losange = un avion","us"],["1","seule bombe"]]),t.legende=[["usa","B-29 de l\u2019US Army Air Forces (USAAF), am\xE9ricaine"],...Ns]}},{m:"hiroshima",d:20,reel:1,date:i=>i*20<3?"Avant l\u2019explosion":`${Dl(Math.min(17,i*20-3))} s apr\xE8s l\u2019explosion`,t:["L\u2019onde de choc","En temps r\xE9el : une seconde du film dure une seconde.","L\u2019explosion comprime l\u2019air. Ce front d\u2019air renverse les maisons. Il atteint 2\xA0kilom\xE8tres en moins de 5\xA0secondes.","La chaleur arrive avant, \xE0 la vitesse de la lumi\xE8re. \xC0 500 m\xE8tres, la pression atteint 11 tonnes par m\xE8tre carr\xE9. Apr\xE8s le souffle, un vent violent repart vers le centre.","\xC0 2 kilom\xE8tres, combien de temps a-t-on pour se mettre \xE0 l\u2019abri ?"],cam:i=>[[0,...i.ll(132.4565,34.3815),94,-.2,.78],[1,...i.ll(132.4565,34.3815),96,.2,.78]],n(i,e,t,n){let s=i*20-3,[r,a,o]=om(s),[c,l]=n.ll(...Vi.zero),u=n.alt(c,l),h=100/n.o.l;Ot(n,0),n.villeU&&n.villeU.vCQ.value.set(c,l,a*h,1);for(let d=1;d<=4;d++)t.disques.met(c,u+.15,l,d*h,d*h,"#ffffff",null,{a:.001}),t.dit("km"+d,c-d*h*.5,l+d*h*.866,d+" km","",{y:.5,h:.5});s>0&&t.onde.met(c,u,l,.58*h,r*h,a*h,ft((9-s)/3)),t.dit("zero",c,l,s<0?"L\u2019explosion aura lieu ici, \xE0 580 m de haut":"Sous l\u2019explosion","all",{h:1.6,gros:1}),[["chat","Ch\xE2teau"],["gare","Gare"],["ujina","Port d\u2019Ujina"]].forEach(([d,f])=>{let[m,b]=n.ll(...Vi[d]),g=cm(Math.hypot(m-c,b-l)/h);An(t,n,d,s>=g?`${f} : ${Dl(g)} s`:f,{c:s>=g?"vise":"",g:s>=g})}),t.hud=s<0?Ct("6 ao\xFBt 1945, 8\xA0h\xA015",[[Math.ceil(-s),"s avant l\u2019explosion"]]):a<5?Ct("Temps r\xE9el",[[Dl(s)+" s","apr\xE8s l\u2019explosion"],[Dl(a)+" km","parcourus au sol"],[Ur(Math.round(o*3.6/50)*50)+" km/h","environ"]]):Ct("En 13 secondes",[["5 km","parcourus : toute la ville est touch\xE9e"]]),t.coupe=d=>Yp(d,s,om,cm,[["chat","Ch\xE2teau"],["gare","Gare"],["ujina","Port d\u2019Ujina"]].map(([f,m])=>{let[b,g]=n.ll(...Vi[f]);return[m,Math.hypot(b-c,g-l)/h]})),t.ruban("cp",[[c-4*h*.81,l-4*h*.58],[c,l+.01],[c+4*h*.81,l+4*h*.58]],{c:"#ffc247",l:.55,tete:0,haut:.5,file:0}),t.legende=[["coupe","Ligne de la coupe"],["souffle","Onde de choc"],["souf","B\xE2timent renvers\xE9"],["endo","B\xE2timent endommag\xE9"],Ns[0],Ns[1]]}},{m:"hiroshima",d:24,date:i=>i<.15?"6 ao\xFBt 1945, 8\xA0h\xA015":i<.85?"Dans la journ\xE9e du 6 ao\xFBt":"Le soir du 6 ao\xFBt",t:["Chaleur et incendies","Apr\xE8s le souffle, la ville br\xFBle toute la journ\xE9e.","La chaleur de la bombe a enflamm\xE9 les maisons et br\xFBl\xE9 la peau jusqu\u2019\xE0 3,5\xA0kilom\xE8tres. Les incendies se rejoignent.","Les maisons en bois sont d\xE9truites jusqu\u2019\xE0 2 kilom\xE8tres. Quelques b\xE2timents en b\xE9ton restent debout, vides et br\xFBl\xE9s : l\u2019un d\u2019eux est devenu le D\xF4me de Hiroshima.","Quels sont les trois effets imm\xE9diats de la bombe ?"],cam:i=>[[0,...i.ll(132.455,34.39),82,0,.98],[.5,...i.ll(132.455,34.394),26,.5,.5],[1,...i.ll(132.455,34.389),82,.1,.95]],n(i,e,t,n){Ot(n,1+tn(i,.08,.72)),t.dit("zero",...n.ll(...Vi.zero),"Sous l\u2019explosion","all",{h:2,gros:1}),i>.28&&i<.8&&An(t,n,"dome","Le futur D\xF4me",{h:1}),t.hud=Ct("Les incendies",[["11 \xE0 12 km\xB2","de ville d\xE9truits"]]),t.legende=[["souf","Renvers\xE9 par le souffle"],["detr","Br\xFBl\xE9, totalement d\xE9truit"],["endo","Touch\xE9, d\xE9truit en partie"],Ns[0],Ns[1]]}},{m:"hiroshima",d:24,date:()=>"6 ao\xFBt 1945",t:["Selon la distance","Plus on est pr\xE8s, moins on a de chances de survivre.","\xC0 1,2 kilom\xE8tre, environ la moiti\xE9 des personnes meurent le jour m\xEAme. Plus pr\xE8s, 80 \xE0 100 %.","51\xA0787 b\xE2timents sur 76\xA0327 sont totalement d\xE9truits ou br\xFBl\xE9s. Neuf b\xE2timents sur dix subissent des d\xE9g\xE2ts tr\xE8s graves.","Que se passe-t-il \xE0 2 kilom\xE8tres du centre ?"],cam:i=>[[0,...i.ll(132.455,34.393),46,0,1.1],[1,...i.ll(132.455,34.392),56,0,1.15]],n(i,e,t,n){Ot(n,2),i>.55&&am(t,n,2,.001,"#ffffff","2","2 km : presque tout est d\xE9truit"),i>.12&&am(t,n,1.2,.12,"#ffffff","1","1,2 km : 1 personne sur 2 meurt le jour m\xEAme"),t.dit("zero",...n.ll(...Vi.zero),"Sous l\u2019explosion","all",{h:1.2,gros:1}),t.legende=Ll}},{m:"hiroshima",d:22,date:()=>"Apr\xE8s | Avant",t:["Avant / apr\xE8s","La m\xEAme ville, avant et apr\xE8s une seule bombe.","Glisse le curseur pour d\xE9placer la limite.","Le quartier de Nakajima, tr\xE8s habit\xE9, a disparu. Le parc de la Paix occupe aujourd\u2019hui sa place.","Que reste-t-il au centre de la ville ?"],cam:i=>[[0,...i.ll(132.456,34.392),56,0,.8],[1,...i.ll(132.456,34.392),56,0,.8]],n(i,e,t,n){let[s,r]=n.ll(132.456,34.392),a=s+xt(-36,36,_n(i));Ot(n,0,2,a),t.ruban("vol",[[a,-n.D/2+2],[a+.01,0],[a,n.D/2-2]],{c:"#ffffff",l:.45,tete:0,haut:1.4,file:0}),t.dit("ap",a-7,r+8,"Apr\xE8s","vise",{y:2,gros:1}),t.dit("av",a+7,r+8,"Avant","all",{y:2,gros:1}),An(t,n,"chat","Ch\xE2teau"),An(t,n,"dome","Le futur D\xF4me",{h:1}),t.legende=Ll}},{m:"hiroshima",d:24,date:i=>i<.45?"6 ao\xFBt 1945":"Fin d\xE9cembre 1945",t:["Les victimes","La bombe continue de tuer apr\xE8s l\u2019explosion.","Les radiations rendent malades des personnes qui semblaient indemnes. Beaucoup meurent dans les semaines suivantes.","Environ 9 morts sur 10 sont des civils. Parmi les victimes, il y a aussi des Cor\xE9ens, alors colonis\xE9s par le Japon, des Ta\xEFwanais, des Chinois et des prisonniers am\xE9ricains. Le nombre exact de morts reste inconnu.","Pourquoi le nombre exact de morts est-il inconnu ?"],cam:i=>[[0,...i.ll(132.455,34.393),30,.3,.6],[1,...i.ll(132.455,34.39),76,.1,.95]],n(i,e,t,n){Ot(n,2),An(t,n,"nakaj","Quartier de Nakajima",{g:1}),An(t,n,"chat","Ch\xE2teau"),i>.5&&An(t,n,"hiji","Colline Hijiyama"),t.hud=Ct(i<.45?"Ce matin-l\xE0":"Fin d\xE9cembre 1945",i<.45?[["350\xA0000","personnes environ dans la ville"]]:[["140\xA0000","morts environ, selon la ville de Hiroshima"],["90\xA0000 \xE0 166\xA0000","selon les estimations"]]),t.legende=Ll}},{m:"hiroshima",d:22,date:i=>i<.4?"6 ao\xFBt 1945":i<.7?"9 ao\xFBt 1945":"15 ao\xFBt 1945",t:["Une arme nouvelle","Un seul avion suffit d\xE9sormais \xE0 d\xE9truire une ville.","Le 9 ao\xFBt, une deuxi\xE8me bombe atomique d\xE9truit Nagasaki. Le 15 ao\xFBt, le Japon annonce sa capitulation.","Les \xC9tats-Unis veulent obtenir une capitulation rapide. L\u2019URSS entre aussi en guerre contre le Japon le 8 ao\xFBt. Le r\xF4le exact de la bombe et sa n\xE9cessit\xE9 font encore d\xE9bat entre historiens.","Qu\u2019est-ce qui change avec la bombe atomique ?"],cam:i=>[[0,...i.ll(132.455,34.39),78,-.1,.9],[1,...i.ll(132.455,34.388),88,.1,1]],n(i,e,t,n){Ot(n,2),t.hud=i<.4?Ct("6 ao\xFBt 1945 : Hiroshima",[["1","bombe atomique"]]):i<.7?Ct("9 ao\xFBt 1945 : Nagasaki",[["60\xA0000 \xE0 80\xA0000","morts, selon les estimations"]]):Ct("15 ao\xFBt 1945",[["","le Japon annonce sa capitulation"]]),t.dit("zero",...n.ll(...Vi.zero),"Hiroshima","all",{h:2,gros:1}),t.bas=Ev(),t.legende=Ll.slice(3)}}]},id={bombes:_v,hambourg:vv,tokyo:Av,hiroshima:Rv};var hm=matchMedia("(prefers-reduced-motion:reduce)").matches,dm,fm,yn=null,It,vn,Dn,co,Us=null,Ul=null,oo={},qS=34*ye/180;function Cv(){if(yn)return!0;try{let i=document.createElement("canvas"),e=i.getContext("webgl2",{antialias:!0,powerPreference:"high-performance",alpha:!1,failIfMajorPerformanceCaveat:!1});if(!e)return!1;let t=e.getExtension("WEBGL_debug_renderer_info");if(!/[?&]3d/.test(location.search)&&!window.T3D_FICHIERS&&t&&/swiftshader|llvmpipe|basic render|softpipe/i.test(e.getParameter(t.UNMASKED_RENDERER_WEBGL)))return!1;yn=new cl({canvas:i,context:e,antialias:!0})}catch{return!1}return yn.shadowMap.enabled=!0,yn.shadowMap.type=Ts,yn.toneMapping=Na,It=new Rl,vn=new jt(34,1,.1,900),Dn=new Ss("#fff2dc",3.1),Dn.castShadow=!0,Dn.shadow.radius=3,Dn.shadow.mapSize.set(2048,2048),co=new Ca("#dcebff","#97886a",1.75),It.g.add(Dn,Dn.target,co),!0}var Ol=i=>oo[i]||=fm[i](),Iv={jour:["#fff2dc",3.1,"#dcebff","#97886a",1.75,1],aube:["#ffd2a0",2.7,"#cfdcf5","#8d8272",1.55,1],nuit:["#b4ccff",1.6,"#8ea6de","#525c7c",1.35,.5]},Pv=i=>{let e=new Set(i.pas.flatMap(t=>[t.m,...(t.ech||[]).map(n=>n[0])]));for(let t in oo)!e.has(t)&&oo[t].H&&(oo[t].scene.remove(It.g),oo[t].jette())};function pm(i,e){return dm=i,fm=e,location.protocol==="file:"&&!window.T3D_FICHIERS||!Cv()?!1:(document.querySelectorAll("[data-tac]").forEach(t=>{let n=dm[t.dataset.tac],s=n.pas.length,r="",a=0,o=0,c=!1,l=!1,u=!1,h=0,d=0,f=null,m=null,b=!1,g=1,p=[],_=0,y=!1,v=new Map,T={x:0,z:0,d:60,a:0,i:1};if(t.className="film tac tac3",t.setAttribute("role","group"),t.setAttribute("aria-label",n.nom),t.innerHTML=`<div class="scene"><div class="ecran" tabindex="0" role="application" aria-label="${n.alt} Fl\xE8ches du clavier pour tourner, plus et moins pour approcher."><canvas></canvas><div class="etqs"></div><div class="hud3" hidden></div><div class="leg3" hidden></div><div class="ech3" hidden><b></b><i></i><span></span></div><p class="charge" role="status">Chargement de la carte en relief\u2026</p><div class="vues" role="group" aria-label="Point de vue"><button data-v="ciel">Vue du ciel</button><button data-v="oblique">Vue oblique</button><button data-v="sol">Au ras du sol</button></div><div class="coupe3" hidden></div><div class="zooms"><button data-z="+" aria-label="Approcher">+</button><button data-z="-" aria-label="\xC9loigner">\u2212</button></div>${n.filtre?'<div class="filtre3" role="group" aria-label="Aviations affich\xE9es"><button data-f="" aria-pressed="true">Les deux</button><button data-f="uk" aria-pressed="false">RAF</button><button data-f="us" aria-pressed="false">USAAF</button></div>':""}<button class="recentre" hidden>Recentrer</button><span class="aide">Glisser pour tourner la carte</span></div><div class="cote"><span class="film-t">${n.nom}</span><div class="texte" aria-live="polite"></div></div></div><div class="regie"><button class="lire" aria-label="Lire l'animation"><i></i></button><div class="etapes">${n.pas.map(E=>`<button><i></i><span>${E.t[0]}</span></button>`).join("")}</div><button class="outil revoir">Revoir l'\xE9tape</button></div>${n.frise?`<label class="frise3"><span>${n.frise}</span><input type="range" min="0" max="1000" value="0" step="1"><output></output></label>`:""}`,n.cote){let E=t.querySelector(".cote"),ne=document.createElement("div");ne.className="bas3",E.append(t.querySelector(".leg3"),ne),E.classList.add("plein")}let A=E=>t.querySelector(E),x=A(".ecran"),M=A("canvas"),I=M.getContext("2d"),C=A(".etqs"),D=[...t.querySelectorAll(".etapes button")],O=new Map,q=()=>{if(n.pas[a].ech){let[Ie,ae,he,R,S]=n.pas[a].fin(f);return{x:Ie,z:ae,d:he,a:R,i:S}}let E=n.pas[a].cam(f),ne=0;for(;ne<E.length-2&&o>E[ne+1][0];)ne++;let se=E[ne],Ne=E[ne+1],re=_n((o-se[0])/(Ne[0]-se[0]));return{x:xt(se[1],Ne[1],re),z:xt(se[2],Ne[2],re),d:xt(se[3],Ne[3],re),a:xt(se[4],Ne[4],re),i:xt(se[5],Ne[5],re)}},F=()=>{let E=f.D/2-2;T.x=ft(T.x,-48,48),T.z=ft(T.z,-E,E),T.d=ft(T.d,f.o.fondu?5:12,f.o.b&&f.D>80?190:120),T.i=ft(T.i,.1,1.5)},B=()=>{m=null;let E=n.pas[a];E.ech&&!b&&(o=Math.max(o,E.arrive+.3),Object.assign(T,q())),b||(b=!0,A(".recentre").hidden=!1),A(".aide").hidden=!0},k=(E,ne=900)=>{if(hm)return Object.assign(T,E),$();m={o:{...T},b:E,t:performance.now(),dur:ne},Ze()},G=(E,ne)=>{let se=It.etq,Ne=[],re=new L,Ie=new Set;se.sort((ae,he)=>he.gros-ae.gros);for(let ae of[A(".hud3"),A(".vues"),A(".zooms"),A(".filtre3"),A(".recentre"),A(".aide"),A(".leg3"),A(".ech3"),A(".coupe3")])if(ae&&ae.offsetWidth&&!A(".cote").contains(ae)){let he=ae.classList.contains("zooms")?E-14-ae.offsetWidth/2:ae.offsetLeft+ae.offsetWidth/2,R=ae.classList.contains("zooms")?ne/2+ae.offsetHeight/2:ae.offsetTop+ae.offsetHeight;Ne.push([he,R+10,ae.offsetWidth/2,ae.offsetHeight+12])}for(let ae of se){let he=O.get(ae.id);he||(he=document.createElement("span"),C.append(he),O.set(ae.id,he),he.tx=""),he.tx!==ae.txt+ae.camp+ae.gros&&(he.textContent=ae.txt,he.className="etq "+ae.camp+(ae.gros?" gd":""),he.tx=ae.txt+ae.camp+ae.gros,he.l=he.offsetWidth,he.h=he.offsetHeight),Ie.add(ae.id),re.set(ae.x,ae.y,ae.z).project(vn);let R=(re.x+1)*E/2,S=(1-re.y)*ne/2,U=(he.l||(he.l=he.offsetWidth))/2+5,ie=(he.h||(he.h=he.offsetHeight))+14,Q=re.z<1&&re.z>-1&&R>-U*.5&&R<E+U*.5&&S>0&&S<ne+10;R=ft(R,U,E-U),S-ie<4&&(S=ie+4);let fe=(le,K)=>Ne.some(Z=>Math.abs(Z[0]-le)<Z[2]+U&&K-ie<Z[1]&&K>Z[1]-Z[3]);if(Q&&fe(R,S)){Q=!1;for(let[le,K]of[[0,-ie],[0,ie],[-U,0],[U,0],[0,-2*ie],[0,2*ie],[-U,-ie],[-1.6*U,0]])if(S+K-ie>4&&S+K<ne-8&&R+le-U>=0&&R+le+U<=E&&!fe(R+le,S+K)){R+=le,S+=K,Q=!0;break}}he.style.visibility=Q?"visible":"hidden",Q&&(Ne.push([R,S,U,ie]),he.style.transform=`translate(-50%,-100%) translate(${R.toFixed(1)}px,${(S-9).toFixed(1)}px)`)}O.forEach((ae,he)=>{Ie.has(he)||(ae.style.visibility="hidden")})};function $(){let E=x.clientWidth,ne=x.clientHeight,se=n.pas[a];if(!E||!ne||!f?.fait)return;let Ne=Math.min(devicePixelRatio||1,2)*(c||m||v.size?g:1),re=Math.round(E*Ne),Ie=Math.round(ne*Ne);(M.width!==re||M.height!==Ie)&&(M.width=re,M.height=Ie);let ae=yn.getSize(new ce);(ae.x!==re||ae.y!==Ie)&&yn.setSize(re,Ie,!1);let he=o*se.d,R=E/ne,S=R<1.35?1.35/R:1;if(A(".ech3").hidden=!se.ech||b,t.classList.toggle("monte",!!se.ech&&!b),t.classList.toggle("lgd",!!se.lgd),se.ech&&!b)Y(se,he,R,S);else{if(!b&&!m&&Object.assign(T,q()),m){let j=_n((performance.now()-m.t)/m.dur);for(let de in m.b)T[de]=xt(m.o[de],m.b[de],j);j>=1&&(m=null)}F(),H(f,T,T.d*S,R,he,se,()=>se.n(o,he,It,f,ft((o-(se.arrive||0))/(1-(se.arrive||0))))),I.globalAlpha=1,I.drawImage(yn.domElement,0,0)}let U=It.legende,ie=A(".leg3"),Q=U?U.map(j=>j[0]+j[1]).join():"";ie.cl!==Q&&(ie.cl=Q,ie.hidden=!U,ie.innerHTML=U?U.map(([j,de])=>`<span><i class="${j}"></i>${de}</span>`).join(""):"");let fe=A(".hud3"),le=It.hud||"";fe.tx!==le&&(fe.tx=le,fe.hidden=!le,fe.innerHTML=le);let K=A(".coupe3"),Z=It.coupe;K.hidden===!!Z&&(K.hidden=!Z,x.classList.toggle("a-coupe",!!Z)),Z&&Z(K);let pe=A(".bas3"),P=It.bas||"";pe&&pe.tx!==P&&(pe.tx=P,pe.innerHTML=P);let ee=A(".frise3");if(ee){let j=ee.children[1];(document.activeElement!==j||c)&&(j.value=o*1e3);let de=se.date?se.date(o):se.t[0];ee.tx!==de&&(ee.tx=de,ee.children[2].textContent=de,j.setAttribute("aria-valuetext",de)),j.style.setProperty("--p",o*100+"%")}G(E,ne),D[a].firstChild.style.setProperty("--p",o),t.dataset.t=(a+o).toFixed(2)}function H(E,ne,se,Ne,re,Ie,ae){let he=Iv[Ie.nuit?"nuit":Ie.aube?"aube":"jour"];Dn.color.set(he[0]),Dn.intensity=he[1],co.color.set(he[2]),co.groundColor.set(he[3]),co.intensity=he[4],It.bouf.material.uniforms.uJ.value=he[5];let R=Math.max(E.alt(ne.x,ne.z),E.niveau||0),S=ne.x+Math.sin(ne.a)*Math.cos(ne.i)*se,U=ne.z+Math.cos(ne.a)*Math.cos(ne.i)*se;vn.aspect=Ne,vn.near=se*.03,vn.far=se*5+160,vn.position.set(S,Math.max(R+Math.sin(ne.i)*se,Math.max(E.alt(S,U),E.niveau||0)+.35),U),vn.lookAt(ne.x,R+se*.012,ne.z),vn.updateProjectionMatrix(),vn.updateMatrixWorld(),E.dome.position.copy(vn.position),It.g.parent!==E.scene&&E.scene.add(It.g),It.ppx=Math.min(devicePixelRatio||1,2)*(yn.domElement.height>900?1.15:1),It.debut(E,re,vn),It.asp=vn.aspect,It.filtre=r,ae(),E.unif.uT.value=re+a*20;let ie=It.peint?.[0]||"";if(E.unif.uE.value=It.peint?.[2]||0,E.cle!==ie){E.cle=ie;let P=E.pinceau;P.clearRect(0,0,E.calque.width,E.calque.height),ie&&It.peint[1](P),E.ct.needsUpdate=!0}let Q=Math.min(62,se*(.62+.5*(1-Math.sin(ne.i)))),fe=Dn.shadow,le=Q*2/2048*8,K=Math.round(ne.x/le)*le,Z=Math.round(ne.z/le)*le;Dn.target.position.set(K,R,Z),Dn.position.set(K-Q*1.1,R+Q*(Ie.aube?.75:1.5),Z+Q*.75);let pe=fe.camera;pe.left=pe.bottom=-Q,pe.right=pe.top=Q,pe.near=.1,pe.far=Q*5,pe.updateProjectionMatrix(),fe.normalBias=Q/2048*2.2,fe.bias=-4e-4,It.fin(vn),yn.render(E.scene,vn)}function Y(E,ne,se,Ne){let Ie=E.ech.map(([je,Vt,ii,si])=>({M:Ol(je),c:Vt,nom:ii,n:si})),ae=Ie.length-1,he=Ie[ae],[R,S,U,ie,Q]=E.fin(he.M),fe=.6115*U*he.M.o.l/100,le=ft((o-E.arrive)/(1-E.arrive)),K=ft(o/E.arrive),Z=je=>.6115*je.M.o.l/100/Ne,pe=je=>Math.min(100/(.6115*se),je.M.D/.6115)*(je.M.o.fondu?.72:.92),P=je=>{for(let Vt=1;Vt<=ae;Vt++)if(Ie[Vt].M.o.l/Ie[Vt-1].M.o.l>8&&je>Math.log(pe(Ie[Vt-1])*.8*Z(Ie[Vt-1]))&&je<Math.log(5*Z(Ie[Vt])))return .28;return 1},ee=Math.log(E.km),j=Math.log(fe),de=200,xe=0;for(let je=0;je<de;je++)xe+=P(xt(ee,j,(je+.5)/de));let ve=(K*K*(3-2*K)*.5+K*.5)*xe,ke=0;for(;ke<de;){let je=P(xt(ee,j,(ke+.5)/de));if(ve<je){ke+=ve/je;break}ve-=je,ke++}let nt=Math.exp(xt(ee,j,ft(ke/de))),oe=0,Ue=0,et=je=>nt/.6115*100/je.M.o.l*Ne,Ee=je=>{let Vt=et(je),[ii,si]=je.c(je.M),ri={x:ii,z:si,a:0,i:xt(E.i0,1.52,_n(K/.22))};if(je===he){let Or=ft(Vt/(U*Ne));ri.x=xt(ii,R,Or),ri.z=xt(si,S,Or),ri.i=xt(1.52,Q,_n(le/.6)),ri.a=ie*_n(le/.6)}return[ri,Vt]};for(;oe<ae;oe++){let je=Ie[oe],Vt=Math.min(100/(.6115*se),je.M.D/.6115)*(je.M.o.fondu?.72:.92);if(Ue=_n((et(je)/Vt-.6)/.4),Ue<1)break;Ue=0}let vt=(je,Vt)=>{let[ii,si]=Ee(je);H(je.M,ii,si,se,ne,E,()=>je===he?E.n(o,ne,It,je.M,le):je.n?.(ne,It,je.M)),I.globalAlpha=Vt,I.drawImage(yn.domElement,0,0),I.globalAlpha=1,je===he&&Object.assign(T,ii,{d:si/Ne})};if(vt(Ie[oe],1),Ue>0){let je=[It.etq,It.legende,vn.position.clone()];vt(Ie[oe+1],Ue),Ue<.5&&X(Ie[oe],je)}let Bt=Ue>.5?oe+1:oe,qn=je=>je>0&&Ie[je].M.o.l/Ie[je-1].M.o.l>8,lo=je=>qn(je)?ft(1.2-et(Ie[je])/(5*Ne)):0,Os=Math.max(Ue*(1-Ue)*4*(oe<ae&&qn(oe+1)?1:.3),lo(Bt));Os>.02&&ge(Math.min(.92,Os*1.1),ft((Math.log(et(Ie[Bt]))+1)/3.2));let Bs=Se(nt),ks=A(".ech3"),uo=x.clientHeight/(nt*Ne)*Bs;ks.children[0].textContent=Ie[Ue>.5?oe+1:oe].nom,ks.children[1].style.width=uo.toFixed(0)+"px",ks.children[2].textContent=Bs<1?Bs*1e3+" m":Bs.toLocaleString("fr-FR")+" km"}let X=(E,[ne,se])=>{It.etq=ne,It.legende=se},Se=E=>{let ne=E*.24,se=10**Math.floor(Math.log10(ne));return(ne/se>=5?5:ne/se>=2?2:1)*se},ge=(E,ne)=>{let se=M.width,Ne=M.height;if(!Ul){let Ie=Ml().image,ae=document.createElement("canvas");ae.width=ae.height=Ie.width;let he=ae.getContext("2d"),R=he.createImageData(Ie.width,Ie.width);for(let S=0;S<Ie.data.length;S+=4){let U=150+Ie.data[S+1]/255*105;R.data.set([U,U,Math.min(255,U+6),Math.min(255,Ie.data[S]*1.25)],S)}he.putImageData(R,0,0),Ul=ae}let re=Ul.width/2;for(let Ie=0;Ie<26;Ie++){let ae=Ie*2.399,he=Math.sqrt(Ie/26)*.72*(1.25-ne*.3),R=se*(.8-ne*.3)*(.8+Ie%4*.15);I.globalAlpha=Math.min(1,E*1.1),I.drawImage(Ul,Ie%2*re,(Ie>>1)%2*re,re,re,se/2+Math.cos(ae)*he*se*.75-R/2,Ne/2+Math.sin(ae)*he*Ne-R/2,R,R)}I.globalAlpha=1},z=E=>me&&[n.pas[E].m,...(n.pas[E].ech||[]).map(ne=>ne[0])].every(ne=>Ol(ne).fait),me=!1,we=async E=>{let ne=[...new Set([n.pas[E].m,...(n.pas[E].ech||[]).map(se=>se[0])])].map(Ol);await Promise.all([Gp(yn,n.objets.split(" ")).then(()=>{me=!0}),...ne.map(se=>se.fait?0:se.charge(yn))])},Fe=async()=>{let E=++_,ne=Ol(n.pas[a].m);if(!z(a)){t.classList.add("attend");try{await we(a)}catch{return A(".charge").textContent="La carte n'a pas pu \xEAtre charg\xE9e. V\xE9rifier la connexion, puis recliquer sur l'\xE9tape.",!1}if(E!==_)return!1}return t.classList.remove("attend"),f=ne,$(),!0},_e=()=>{let E=n.pas[a].t;A(".texte").innerHTML=`<p class="date">${E[0]}</p>`+(u?`<p class="gros">${E[1]}</p><p>${E[2]} <span class="plus">${E[3]}</span></p>`:`<p class="demande">${E[4]}</p><button class="rvoir">Voir la r\xE9ponse</button>`);let ne=A(".rvoir");ne&&(ne.onclick=()=>{u=!0,_e();let se=A(".texte");se.tabIndex=-1,se.focus({preventScroll:!0})}),D.forEach((se,Ne)=>{se.className=Ne<a?"vu":Ne===a?"ici":"",se.setAttribute("aria-current",Ne===a?"step":"false"),se.setAttribute("aria-label",n.pas[Ne].t[0])})},He=()=>{t.classList.toggle("joue",c),A(".lire").setAttribute("aria-label",c?"Mettre en pause l'animation":"Lire l'animation")},rt=()=>{let E=c;c=!1,He(),E&&g<1&&!d&&Ze()},qe=E=>{d=0;let ne=Math.max(0,E-h);if(h=E,c){if(o+=Math.min(n.pas[a].reel?1500:250,ne)/(n.pas[a].d*1e3),o>=1)if(o=1,!l||a===s-1)rt();else return $(),Pe();ne<2e3&&p.push(ne),p.length>14&&([...p].sort((Ne,re)=>Ne-re)[7]>42&&(g>.75?g-=.2:Dn.castShadow?Dn.castShadow=!1:g>.5&&(g-=.1)),p=[])}$(),(c||m)&&(Ye=1,Ze(),Ye=0)},Ye=0,Ze=()=>{d||(Ye||(h=performance.now()),d=requestAnimationFrame(qe))},te=()=>{Us&&Us!==rt&&Us(),Us=rt,Pv(n)},ue=async()=>{if(te(),c=!0,He(),!await Fe()){t.classList.contains("attend")&&rt();return}c&&Ze(),a+1<s&&we(a+1).catch(()=>{})},be=E=>{let ne=n.pas[a].m;a=E,o=0,(n.pas[E].m!==ne||!b)&&Me(!1),_e()},Pe=()=>{be(a+1),ue()};function Me(E=!0){if(b=!1,A(".recentre").hidden=!0,E&&f?.fait){let ne=q();ne.a=T.a+Math.atan2(Math.sin(ne.a-T.a),Math.cos(ne.a-T.a)),k(ne)}else m=null}let Qe=E=>{rt(),u=!1,l=!1,b=!1,be(E),hm?(o=.8,te(),Fe()):ue()};D.forEach((E,ne)=>E.onclick=()=>Qe(ne)),A(".revoir").onclick=()=>{let E=u;Qe(a),u=E,_e()},A(".lire").onclick=()=>{if(c)return rt();l=!0,u=!0,o>=1?be(a===s-1?0:a+1):_e(),ue()},A(".frise3 input")?.addEventListener("input",async E=>{let ne=E.target.value/1e3;rt(),l=!1,!((!f?.fait||!z(a))&&!await Fe())&&(te(),o=ne,$())});let Oe=null,at=E=>{f?.fait&&(B(),E(),F(),c||Ze())},ct=(E,ne)=>{let se=T.d*.61/x.clientHeight;T.x-=(Math.cos(T.a)*E+Math.sin(T.a)*ne)*se,T.z-=(-Math.sin(T.a)*E+Math.cos(T.a)*ne)*se};x.addEventListener("pointerdown",E=>{if(!E.target.closest("button")){if(!f?.fait)return Fe();v.set(E.pointerId,[E.clientX,E.clientY]),E.pointerType!=="touch"&&x.setPointerCapture(E.pointerId),Oe=null}}),x.addEventListener("contextmenu",E=>E.preventDefault()),x.addEventListener("pointermove",E=>{let ne=v.get(E.pointerId);if(!ne)return;let se=E.clientX-ne[0],Ne=E.clientY-ne[1];!se&&!Ne||(v.set(E.pointerId,[E.clientX,E.clientY]),at(()=>{if(v.size===2){let[re,Ie]=[...v.values()],ae=Math.hypot(re[0]-Ie[0],re[1]-Ie[1]);Oe&&(T.d*=Oe/ae),Oe=ae,ct(se/2,Ne/2)}else E.buttons===2||E.shiftKey?ct(se,Ne):(T.a-=se*.005,T.i+=Ne*.004)}))});for(let E of["pointerup","pointercancel"])x.addEventListener(E,ne=>{v.delete(ne.pointerId),Oe=null,g<1&&Ze()});x.addEventListener("wheel",E=>{(document.fullscreenElement===t||x.contains(document.activeElement)||document.activeElement===x)&&(E.preventDefault(),at(()=>T.d*=Math.exp(Math.sign(E.deltaY)*Math.min(120,Math.abs(E.deltaY))*.0013)))},{passive:!1}),x.addEventListener("keydown",E=>{if(E.target!==x)return;let ne={ArrowLeft:()=>T.a-=.15,ArrowRight:()=>T.a+=.15,ArrowUp:()=>T.i+=.1,ArrowDown:()=>T.i-=.1,"+":()=>T.d*=.82,"=":()=>T.d*=.82,"-":()=>T.d*=1.22}[E.key];ne&&(E.preventDefault(),E.stopPropagation(),at(ne))}),t.querySelectorAll("[data-f]").forEach(E=>E.onclick=()=>{r=E.dataset.f,t.querySelectorAll("[data-f]").forEach(ne=>ne.setAttribute("aria-pressed",ne===E)),f?.fait&&$()}),t.querySelectorAll("[data-z]").forEach(E=>E.onclick=()=>{if(!f?.fait)return;B();let ne=T.d*(E.dataset.z==="+"?.72:1.38);k({d:ft(ne,f.o.fondu?5:12,190)},350)}),t.querySelectorAll("[data-v]").forEach(E=>E.onclick=()=>{if(!f?.fait)return;B();let ne=E.dataset.v,se=f.o.fondu?[46,26,12]:[f.D>80?150:84,56,24];k(ne==="ciel"?{a:Math.round(T.a/(2*ye))*2*ye,i:1.5,d:se[0]}:ne==="oblique"?{i:.72,d:se[1]}:n.pas[a].ech?{i:.5,d:48}:{i:.2,d:se[2]})}),A(".recentre").onclick=()=>{Me(),A(".vues button").focus({preventScroll:!0})},new IntersectionObserver(E=>{y=E[0].isIntersecting,y||rt()}).observe(t);let gt=new IntersectionObserver(E=>{E[0].isIntersecting&&(gt.disconnect(),!(_||c)&&(o=.62,Fe()))},{rootMargin:"500px"});gt.observe(t),new ResizeObserver(()=>{if(O.forEach(E=>E.l=E.h=0),f?.fait&&!d){if(Us&&Us!==rt&&!y)return;$()}}).observe(x),document.fonts?.ready.then(()=>{O.forEach(E=>E.l=E.h=0),f?.fait&&!d&&$()}),t.film3={va:(E,ne,se)=>(rt(),b=!1,a=E,o=ne,u=!!se,_e(),Fe()),vue:E=>{b=!0,Object.assign(T,E),$()},E:T,info:()=>({...yn.info.render,qual:g})},_e(),He()}),yn.domElement.addEventListener("webglcontextlost",t=>{t.preventDefault(),Us?.(),document.querySelectorAll(".tac3").forEach(n=>{n.classList.add("attend"),n.querySelector(".charge").textContent="La carte 3D s\u2019est arr\xEAt\xE9e. Recharger la page."})}),!0)}var Lv=document.currentScript?.src||"";function Dv(){document.querySelectorAll("[data-tac]").forEach(i=>{let e=id[i.dataset.tac],t=e.pas.length,n=0;i.className="film fixe",i.setAttribute("role","group"),i.setAttribute("aria-label",e.nom),i.innerHTML=`<div class="scene"><div class="ecran"><img alt=""></div><div class="cote plein" aria-live="polite"><p class="fx-n">${e.nom}</p><p class="fx-d"></p><p class="fx-g"></p><p class="fx-p"></p><p class="fx-p plus"></p></div></div><div class="regie"><button type="button">Pr\xE9c\xE9dente</button><span class="fx-c"></span><button type="button">Suivante</button></div>`;let s=o=>i.querySelector(o),r=i.querySelectorAll("button"),a=o=>{n=(o+t)%t;let c=e.pas[n].t;s("img").src=new URL("3d/vues/"+i.dataset.tac+"-"+n+".webp",Lv||location.href),s("img").alt=c[0]+". "+c[1],s(".fx-d").textContent=c[0],s(".fx-g").textContent=c[1],s(".fx-p").textContent=c[2],s(".fx-p.plus").textContent=c[3],s(".fx-c").textContent=`${n+1} / ${t}`};r[0].onclick=()=>a(n-1),r[1].onclick=()=>a(n+1),a(0)})}window.TAC3D=pm(id,lm)||Dv();})();
