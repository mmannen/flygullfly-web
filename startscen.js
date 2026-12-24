(()=>{var Ay=Object.defineProperty;var Ry=(n,t)=>{for(var e in t)Ay(n,e,{get:t[e],enumerable:!0})};var dm=0,Wf=1,pm=2;var Es=1,mm=2,To=3,Br=0,wn=1,ye=2,bs=0,wo=1,Ts=2,Xf=3,qf=4,gm=5;var ws=100,xm=101,_m=102,ym=103,vm=104,Sm=200,Mm=201,Em=202,bm=203,Yf=204,Kf=205,Tm=206,wm=207,Am=208,Rm=209,Cm=210,Im=211,Pm=212,Lm=213,Nm=214,pc=0,mc=1,gc=2,fo=3,xc=4,_c=5,yc=6,vc=7,Wa=0,Dm=1,Um=2,Fi=0,Zf=1,Jf=2,$f=3,jf=4,Qf=5,td=6,ed=7,Lf="attached",Om="detached",nd=300,As=301,Ao=302,Jc=303,$c=304,qn=1e3,ai=1001,Sc=1002,xn=1003,Fm=1004;var Xa=1005;var _n=1006,jc=1007;var hr=1008;var Kn=1009,id=1010,rd=1011,Ro=1012,Qc=1013,Ti=1014,fi=1015,wi=1016,tu=1017,eu=1018,Rs=1020,sd=35902,od=35899,ad=1021,ld=1022,di=1023,rr=1026,fr=1027,cd=1028,nu=1029,Hr=1030,iu=1031;var ru=1033,qa=33776,Ya=33777,Ka=33778,Za=33779,su=35840,ou=35841,au=35842,lu=35843,cu=36196,uu=37492,hu=37496,fu=37488,du=37489,Ja=37490,pu=37491,mu=37808,gu=37809,xu=37810,_u=37811,yu=37812,vu=37813,Su=37814,Mu=37815,Eu=37816,bu=37817,Tu=37818,wu=37819,Au=37820,Ru=37821,Cu=36492,Iu=36494,Pu=36495,Lu=36283,Nu=36284,$a=36285,Du=36286;var da=2300,Mc=2301,fc=2302,Nf=2303,Df=2400,Uf=2401,Of=2402;var Gm=3200;var ja=0,Bm=1,dr="",Mn="srgb",pa="srgb-linear",ma="linear",Ne="srgb";var dc=7680;var Hm=519,km=512,zm=513,Vm=514,ud=515,Wm=516,Xm=517,hd=518,fd=519,dd=35044;var pd="300 es",li=2e3,po=2001;function Cy(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Iy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ga(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function qm(){let n=ga("canvas");return n.style.display="block",n}var E0={},mo=null;function xa(...n){let t="THREE."+n.shift();mo?mo("log",t,...n):console.log(t,...n)}function Ym(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Wt(...n){n=Ym(n);let t="THREE."+n.shift();if(mo)mo("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Qt(...n){n=Ym(n);let t="THREE."+n.shift();if(mo)mo("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function la(...n){let t=n.join(" ");t in E0||(E0[t]=!0,Wt(...n))}function Km(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var Zm={[pc]:pc,[gc]:yc,[xc]:xc,[fo]:_c,[mc]:mc,[yc]:gc,[vc]:vc,[_c]:fo},Di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],b0=1234567,ca=Math.PI/180,go=180/Math.PI;function Gi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]+"-"+Ln[t&255]+Ln[t>>8&255]+"-"+Ln[t>>16&15|64]+Ln[t>>24&255]+"-"+Ln[e&63|128]+Ln[e>>8&255]+"-"+Ln[e>>16&255]+Ln[e>>24&255]+Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]).toLowerCase()}function pe(n,t,e){return Math.max(t,Math.min(e,n))}function md(n,t){return(n%t+t)%t}function Py(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function Ly(n,t,e){return n!==t?(e-n)/(t-n):0}function ua(n,t,e){return(1-e)*n+e*t}function Ny(n,t,e,i){return ua(n,t,1-Math.exp(-e*i))}function Dy(n,t=1){return t-Math.abs(md(n,t*2)-t)}function Uy(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Oy(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Fy(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Gy(n,t){return n+Math.random()*(t-n)}function By(n){return n*(.5-Math.random())}function Hy(n){n!==void 0&&(b0=n);let t=b0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ky(n){return n*ca}function zy(n){return n*go}function Vy(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Wy(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function gd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Xy(n,t,e,i,r){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+i)/2),u=o((t+i)/2),h=s((t-i)/2),d=o((t-i)/2),f=s((i-t)/2),p=o((i-t)/2);switch(r){case"XYX":n.set(a*u,l*h,l*d,a*c);break;case"YZY":n.set(l*d,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*d,a*u,a*c);break;case"XZX":n.set(a*u,l*p,l*f,a*c);break;case"YXY":n.set(l*f,a*u,l*p,a*c);break;case"ZYZ":n.set(l*p,l*f,a*u,a*c);break;default:Wt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Uu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xd(n,t){if(t.constructor===Float32Array)return n;let e=Uu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function _d(n,t){if(t.constructor===Float32Array)return n;let e=Uu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Ie={DEG2RAD:ca,RAD2DEG:go,generateUUID:Gi,clamp:pe,euclideanModulo:md,mapLinear:Py,inverseLerp:Ly,lerp:ua,damp:Ny,pingpong:Dy,smoothstep:Uy,smootherstep:Oy,randInt:Fy,randFloat:Gy,randFloatSpread:By,seededRandom:Hy,degToRad:ky,radToDeg:zy,isPowerOfTwo:Vy,ceilPowerOfTwo:Wy,floorPowerOfTwo:gd,setQuaternionFromProperEuler:Xy,normalize:_d,denormalize:xd},rt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},En=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],d=s[o+0],f=s[o+1],p=s[o+2],x=s[o+3];if(h!==x||l!==d||c!==f||u!==p){let m=l*d+c*f+u*p+h*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let _=Math.acos(m),M=Math.sin(_);g=Math.sin(g*_)/M,a=Math.sin(a*_)/M,l=l*g+d*a,c=c*g+f*a,u=u*g+p*a,h=h*g+x*a}else{l=l*g+d*a,c=c*g+f*a,u=u*g+p*a,h=h*g+x*a;let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[o],d=s[o+1],f=s[o+2],p=s[o+3];return t[e]=a*p+u*h+l*f-c*d,t[e+1]=l*p+u*d+c*h-a*f,t[e+2]=c*p+u*f+a*d-l*h,t[e+3]=u*p-a*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),h=a(s/2),d=l(i/2),f=l(r/2),p=l(s/2);switch(o){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=i+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(i>a&&i>h){let f=2*Math.sqrt(1+i-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-i-h);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-i-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,r=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(T0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(T0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*i),u=2*(a*e-s*r),h=2*(s*i-o*e);return this.x=e+l*c+o*h-a*u,this.y=i+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return sf.copy(this).projectOnVector(t),this.sub(sf)}reflect(t){return this.sub(sf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sf=new A,T0=new En,jt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c)}set(t,e,i,r,s,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],p=i[8],x=r[0],m=r[3],g=r[6],_=r[1],M=r[4],v=r[7],w=r[2],S=r[5],y=r[8];return s[0]=o*x+a*_+l*w,s[3]=o*m+a*M+l*S,s[6]=o*g+a*v+l*y,s[1]=c*x+u*_+h*w,s[4]=c*m+u*M+h*S,s[7]=c*g+u*v+h*y,s[2]=d*x+f*_+p*w,s[5]=d*m+f*M+p*S,s[8]=d*g+f*v+p*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*s,f=c*s-o*l,p=e*h+i*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=h*x,t[1]=(r*c-u*i)*x,t[2]=(a*i-r*o)*x,t[3]=d*x,t[4]=(u*e-r*l)*x,t[5]=(r*s-a*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return la("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(of.makeScale(t,e)),this}rotate(t){return la("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(of.makeRotation(-t)),this}translate(t,e){return la("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(of.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},of=new jt,w0=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),A0=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qy(){let n={enabled:!0,workingColorSpace:pa,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ne&&(r.r=ir(r.r),r.g=ir(r.g),r.b=ir(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ne&&(r.r=ho(r.r),r.g=ho(r.g),r.b=ho(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===dr?ma:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[pa]:{primaries:t,whitePoint:i,transfer:ma,toXYZ:w0,fromXYZ:A0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:t,whitePoint:i,transfer:Ne,toXYZ:w0,fromXYZ:A0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),n}var Ee=qy();function ir(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ho(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ks,Ec=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ks===void 0&&(Ks=ga("canvas")),Ks.width=t.width,Ks.height=t.height;let r=Ks.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=Ks}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ga("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ir(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ir(e[i]/255)*255):e[i]=ir(e[i]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Yy=0,xo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yy++}),this.uuid=Gi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(af(r[o].image)):s.push(af(r[o]))}else s=af(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function af(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ec.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var Ky=0,lf=new A,Hn=class n extends Di{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ai,r=ai,s=_n,o=hr,a=di,l=Kn,c=n.DEFAULT_ANISOTROPY,u=dr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ky++}),this.uuid=Gi(),this.name="",this.source=new xo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lf).x}get height(){return this.source.getSize(lf).y}get depth(){return this.source.getSize(lf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qn:t.x=t.x-Math.floor(t.x);break;case ai:t.x=t.x<0?0:1;break;case Sc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qn:t.y=t.y-Math.floor(t.y);break;case ai:t.y=t.y<0?0:1;break;case Sc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=nd;Hn.DEFAULT_ANISOTROPY=1;var Ce=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,r=1){this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(f+1)/2,w=(g+1)/2,S=(u+d)/4,y=(h+x)/4,E=(p+m)/4;return M>v&&M>w?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=S/i,s=y/i):v>w?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=S/r,s=E/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=y/s,r=E/s),this.set(i,r,s,e),this}let _=Math.sqrt((m-p)*(m-p)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(h-x)/_,this.z=(d-u)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bc=class extends Di{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Hn({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new xo(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends bc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},_a=class extends Hn{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=xn,this.minFilter=xn,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tc=class extends Hn{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=xn,this.minFilter=xn,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var le=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,r,s,o,a,l,c,u,h,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c,u,h,d,f,p,x,m)}set(t,e,i,r,s,o,a,l,c,u,h,d,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,r=1/Zs.setFromMatrixColumn(t,0).length(),s=1/Zs.setFromMatrixColumn(t,1).length(),o=1/Zs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let d=o*u,f=o*h,p=a*u,x=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,f=l*h,p=c*u,x=c*h;e[0]=d+x*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-p,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,f=l*h,p=c*u,x=c*h;e[0]=d-x*a,e[4]=-o*h,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*u,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,f=o*h,p=a*u,x=a*h;e[0]=l*u,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*h,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*u,e[4]=x-d*h,e[8]=p*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*h+p,e[10]=d-x*h}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+x,e[5]=o*u,e[9]=f*h-p,e[2]=p*h-f,e[6]=a*u,e[10]=x*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zy,t,Jy)}lookAt(t,e,i){let r=this.elements;return ei.subVectors(t,e),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),Rr.crossVectors(i,ei),Rr.lengthSq()===0&&(Math.abs(i.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),Rr.crossVectors(i,ei)),Rr.normalize(),Ol.crossVectors(ei,Rr),r[0]=Rr.x,r[4]=Ol.x,r[8]=ei.x,r[1]=Rr.y,r[5]=Ol.y,r[9]=ei.y,r[2]=Rr.z,r[6]=Ol.z,r[10]=ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],p=i[2],x=i[6],m=i[10],g=i[14],_=i[3],M=i[7],v=i[11],w=i[15],S=r[0],y=r[4],E=r[8],C=r[12],R=r[1],P=r[5],D=r[9],G=r[13],L=r[2],B=r[6],X=r[10],H=r[14],it=r[3],W=r[7],Z=r[11],Q=r[15];return s[0]=o*S+a*R+l*L+c*it,s[4]=o*y+a*P+l*B+c*W,s[8]=o*E+a*D+l*X+c*Z,s[12]=o*C+a*G+l*H+c*Q,s[1]=u*S+h*R+d*L+f*it,s[5]=u*y+h*P+d*B+f*W,s[9]=u*E+h*D+d*X+f*Z,s[13]=u*C+h*G+d*H+f*Q,s[2]=p*S+x*R+m*L+g*it,s[6]=p*y+x*P+m*B+g*W,s[10]=p*E+x*D+m*X+g*Z,s[14]=p*C+x*G+m*H+g*Q,s[3]=_*S+M*R+v*L+w*it,s[7]=_*y+M*P+v*B+w*W,s[11]=_*E+M*D+v*X+w*Z,s[15]=_*C+M*G+v*H+w*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],_=l*f-c*d,M=a*f-c*h,v=a*d-l*h,w=o*f-c*u,S=o*d-l*u,y=o*h-a*u;return e*(x*_-m*M+g*v)-i*(p*_-m*w+g*S)+r*(p*M-x*w+g*y)-s*(p*v-x*S+m*y)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],_=e*a-i*o,M=e*l-r*o,v=e*c-s*o,w=i*l-r*a,S=i*c-s*a,y=r*c-s*l,E=u*x-h*p,C=u*m-d*p,R=u*g-f*p,P=h*m-d*x,D=h*g-f*x,G=d*g-f*m,L=_*G-M*D+v*P+w*R-S*C+y*E;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/L;return t[0]=(a*G-l*D+c*P)*B,t[1]=(r*D-i*G-s*P)*B,t[2]=(x*y-m*S+g*w)*B,t[3]=(d*S-h*y-f*w)*B,t[4]=(l*R-o*G-c*C)*B,t[5]=(e*G-r*R+s*C)*B,t[6]=(m*v-p*y-g*M)*B,t[7]=(u*y-d*v+f*M)*B,t[8]=(o*D-a*R+c*E)*B,t[9]=(i*R-e*D-s*E)*B,t[10]=(p*S-x*v+g*_)*B,t[11]=(h*v-u*S-f*_)*B,t[12]=(a*C-o*P-l*E)*B,t[13]=(e*P-i*C+r*E)*B,t[14]=(x*M-p*w-m*_)*B,t[15]=(u*w-h*M+d*_)*B,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,u=o+o,h=a+a,d=s*c,f=s*u,p=s*h,x=o*u,m=o*h,g=a*h,_=l*c,M=l*u,v=l*h,w=i.x,S=i.y,y=i.z;return r[0]=(1-(x+g))*w,r[1]=(f+v)*w,r[2]=(p-M)*w,r[3]=0,r[4]=(f-v)*S,r[5]=(1-(d+g))*S,r[6]=(m+_)*S,r[7]=0,r[8]=(p+M)*y,r[9]=(m-_)*y,r[10]=(1-(d+x))*y,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let o=Zs.set(r[0],r[1],r[2]).length(),a=Zs.set(r[4],r[5],r[6]).length(),l=Zs.set(r[8],r[9],r[10]).length();s<0&&(o=-o),vi.copy(this);let c=1/o,u=1/a,h=1/l;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=u,vi.elements[5]*=u,vi.elements[6]*=u,vi.elements[8]*=h,vi.elements[9]*=h,vi.elements[10]*=h,e.setFromRotationMatrix(vi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,r,s,o,a=li,l=!1){let c=this.elements,u=2*s/(e-t),h=2*s/(i-r),d=(e+t)/(e-t),f=(i+r)/(i-r),p,x;if(l)p=s/(o-s),x=o*s/(o-s);else if(a===li)p=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===po)p=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=li,l=!1){let c=this.elements,u=2/(e-t),h=2/(i-r),d=-(e+t)/(e-t),f=-(i+r)/(i-r),p,x;if(l)p=1/(o-s),x=o/(o-s);else if(a===li)p=-2/(o-s),x=-(o+s)/(o-s);else if(a===po)p=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Zs=new A,vi=new le,Zy=new A(0,0,0),Jy=new A(1,1,1),Rr=new A,Ol=new A,ei=new A,R0=new le,C0=new En,ci=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],d=r[6],f=r[10];switch(e){case"XYZ":this._y=Math.asin(pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(pe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-pe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return R0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(R0,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return C0.setFromEuler(this),this.setFromQuaternion(C0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER="XYZ";var ya=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$y=0,I0=new A,Js=new En,$i=new le,Fl=new A,jo=new A,jy=new A,Qy=new En,P0=new A(1,0,0),L0=new A(0,1,0),N0=new A(0,0,1),D0={type:"added"},tv={type:"removed"},$s={type:"childadded",child:null},cf={type:"childremoved",child:null},$e=class n extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$y++}),this.uuid=Gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new A,e=new ci,i=new En,r=new A(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new le},normalMatrix:{value:new jt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Js.setFromAxisAngle(t,e),this.quaternion.multiply(Js),this}rotateOnWorldAxis(t,e){return Js.setFromAxisAngle(t,e),this.quaternion.premultiply(Js),this}rotateX(t){return this.rotateOnAxis(P0,t)}rotateY(t){return this.rotateOnAxis(L0,t)}rotateZ(t){return this.rotateOnAxis(N0,t)}translateOnAxis(t,e){return I0.copy(t).applyQuaternion(this.quaternion),this.position.add(I0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(P0,t)}translateY(t){return this.translateOnAxis(L0,t)}translateZ(t){return this.translateOnAxis(N0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Fl.copy(t):Fl.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),jo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(jo,Fl,this.up):$i.lookAt(Fl,jo,this.up),this.quaternion.setFromRotationMatrix($i),r&&($i.extractRotation(r.matrixWorld),Js.setFromRotationMatrix($i),this.quaternion.premultiply(Js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(D0),$s.child=t,this.dispatchEvent($s),$s.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tv),cf.child=t,this.dispatchEvent(cf),cf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$i.multiply(t.parent.matrixWorld)),t.applyMatrix4($i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(D0),$s.child=t,this.dispatchEvent($s),$s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,t,jy),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,Qy,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*r,s[13]+=i-s[1]*e-s[5]*i-s[9]*r,s[14]+=r-s[2]*e-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=r,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};$e.DEFAULT_UP=new A(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ue=class extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}},ev={type:"move"},_o=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ev)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ue;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Jm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cr={h:0,s:0,l:0},Gl={h:0,s:0,l:0};function uf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var It=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ee.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=Ee.workingColorSpace){if(t=md(t,1),e=pe(e,0,1),i=pe(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=uf(o,s,t+1/3),this.g=uf(o,s,t),this.b=uf(o,s,t-1/3)}return Ee.colorSpaceToWorking(this,r),this}setStyle(t,e=Mn){function i(s){s!==void 0&&parseFloat(s)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mn){let i=Jm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ir(t.r),this.g=ir(t.g),this.b=ir(t.b),this}copyLinearToSRGB(t){return this.r=ho(t.r),this.g=ho(t.g),this.b=ho(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mn){return Ee.workingToColorSpace(Nn.copy(this),t),Math.round(pe(Nn.r*255,0,255))*65536+Math.round(pe(Nn.g*255,0,255))*256+Math.round(pe(Nn.b*255,0,255))}getHexString(t=Mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.workingToColorSpace(Nn.copy(this),e);let i=Nn.r,r=Nn.g,s=Nn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Ee.workingColorSpace){return Ee.workingToColorSpace(Nn.copy(this),e),t.r=Nn.r,t.g=Nn.g,t.b=Nn.b,t}getStyle(t=Mn){Ee.workingToColorSpace(Nn.copy(this),t);let e=Nn.r,i=Nn.g,r=Nn.b;return t!==Mn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(Cr),this.setHSL(Cr.h+t,Cr.s+e,Cr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Cr),t.getHSL(Gl);let i=ua(Cr.h,Gl.h,e),r=ua(Cr.s,Gl.s,e),s=ua(Cr.l,Gl.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new It;It.NAMES=Jm;var va=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new It(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},hs=class extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Si=new A,ji=new A,hf=new A,Qi=new A,js=new A,Qs=new A,U0=new A,ff=new A,df=new A,pf=new A,mf=new Ce,gf=new Ce,xf=new Ce,nr=class n{constructor(t=new A,e=new A,i=new A){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),Si.subVectors(t,e),r.cross(Si);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){Si.subVectors(r,e),ji.subVectors(i,e),hf.subVectors(t,e);let o=Si.dot(Si),a=Si.dot(ji),l=Si.dot(hf),c=ji.dot(ji),u=ji.dot(hf),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,p=(o*u-a*l)*d;return s.set(1-f-p,p,f)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(t,e,i,r,s,o,a,l){return this.getBarycoord(t,e,i,r,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Qi.x),l.addScaledVector(o,Qi.y),l.addScaledVector(a,Qi.z),l)}static getInterpolatedAttribute(t,e,i,r,s,o){return mf.setScalar(0),gf.setScalar(0),xf.setScalar(0),mf.fromBufferAttribute(t,e),gf.fromBufferAttribute(t,i),xf.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(mf,s.x),o.addScaledVector(gf,s.y),o.addScaledVector(xf,s.z),o}static isFrontFacing(t,e,i,r){return Si.subVectors(i,e),ji.subVectors(t,e),Si.cross(ji).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Si.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),Si.cross(ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,o,a;js.subVectors(r,i),Qs.subVectors(s,i),ff.subVectors(t,i);let l=js.dot(ff),c=Qs.dot(ff);if(l<=0&&c<=0)return e.copy(i);df.subVectors(t,r);let u=js.dot(df),h=Qs.dot(df);if(u>=0&&h<=u)return e.copy(r);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(i).addScaledVector(js,o);pf.subVectors(t,s);let f=js.dot(pf),p=Qs.dot(pf);if(p>=0&&f<=p)return e.copy(s);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(Qs,a);let m=u*p-f*h;if(m<=0&&h-u>=0&&f-p>=0)return U0.subVectors(s,r),a=(h-u)/(h-u+(f-p)),e.copy(r).addScaledVector(U0,a);let g=1/(m+x+d);return o=x*g,a=d*g,e.copy(i).addScaledVector(js,o).addScaledVector(Qs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},sr=class{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Mi):Mi.fromBufferAttribute(s,o),Mi.applyMatrix4(t.matrixWorld),this.expandByPoint(Mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bl.copy(i.boundingBox)),Bl.applyMatrix4(t.matrixWorld),this.union(Bl)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mi),Mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qo),Hl.subVectors(this.max,Qo),to.subVectors(t.a,Qo),eo.subVectors(t.b,Qo),no.subVectors(t.c,Qo),Ir.subVectors(eo,to),Pr.subVectors(no,eo),as.subVectors(to,no);let e=[0,-Ir.z,Ir.y,0,-Pr.z,Pr.y,0,-as.z,as.y,Ir.z,0,-Ir.x,Pr.z,0,-Pr.x,as.z,0,-as.x,-Ir.y,Ir.x,0,-Pr.y,Pr.x,0,-as.y,as.x,0];return!_f(e,to,eo,no,Hl)||(e=[1,0,0,0,1,0,0,0,1],!_f(e,to,eo,no,Hl))?!1:(kl.crossVectors(Ir,Pr),e=[kl.x,kl.y,kl.z],_f(e,to,eo,no,Hl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(tr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),tr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),tr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),tr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),tr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),tr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),tr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),tr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(tr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},tr=[new A,new A,new A,new A,new A,new A,new A,new A],Mi=new A,Bl=new sr,to=new A,eo=new A,no=new A,Ir=new A,Pr=new A,as=new A,Qo=new A,Hl=new A,kl=new A,ls=new A;function _f(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){ls.fromArray(n,s);let a=r.x*Math.abs(ls.x)+r.y*Math.abs(ls.y)+r.z*Math.abs(ls.z),l=t.dot(ls),c=e.dot(ls),u=i.dot(ls);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var nn=new A,zl=new rt,nv=0,be=class extends Di{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=dd,this.updateRanges=[],this.gpuType=fi,this.version=0,this._normalizationScale=t!==void 0?Uu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)zl.fromBufferAttribute(this,e),zl.applyMatrix3(t),this.setXY(e,zl.x,zl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_d(t,this.array)}};var fs=class extends be{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Sa=class extends be{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var vt=class extends be{constructor(t,e,i){super(new Float32Array(t),e,i)}},iv=new sr,ta=new A,yf=new A,Ui=class{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):iv.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ta.subVectors(t,this.center);let e=ta.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(ta,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ta.copy(t.center).add(yf)),this.expandByPoint(ta.copy(t.center).sub(yf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},rv=0,oi=new le,vf=new $e,io=new A,ni=new sr,ea=new sr,gn=new A,Bt=class n extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rv++}),this.uuid=Gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cy(t)?Sa:fs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new jt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return oi.makeRotationFromQuaternion(t),this.applyMatrix4(oi),this}rotateX(t){return oi.makeRotationX(t),this.applyMatrix4(oi),this}rotateY(t){return oi.makeRotationY(t),this.applyMatrix4(oi),this}rotateZ(t){return oi.makeRotationZ(t),this.applyMatrix4(oi),this}translate(t,e,i){return oi.makeTranslation(t,e,i),this.applyMatrix4(oi),this}scale(t,e,i){return oi.makeScale(t,e,i),this.applyMatrix4(oi),this}lookAt(t){return vf.lookAt(t),vf.updateMatrix(),this.applyMatrix4(vf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(io).negate(),this.translate(io.x,io.y,io.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new vt(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];ni.setFromBufferAttribute(s),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){let i=this.boundingSphere.center;if(ni.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];ea.setFromBufferAttribute(a),this.morphTargetsRelative?(gn.addVectors(ni.min,ea.min),ni.expandByPoint(gn),gn.addVectors(ni.max,ea.max),ni.expandByPoint(gn)):(ni.expandByPoint(ea.min),ni.expandByPoint(ea.max))}ni.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)gn.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(gn));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)gn.fromBufferAttribute(a,c),l&&(io.fromBufferAttribute(t,c),gn.add(io)),r=Math.max(r,i.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new be(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new A,l[C]=new A;let u=new A,h=new A,d=new A,f=new rt,p=new rt,x=new rt,m=new A,g=new A;function _(C,R,P){c[C]=c[R]=c[P]=1,u.fromBufferAttribute(i,C),h.fromBufferAttribute(i,R),d.fromBufferAttribute(i,P),f.fromBufferAttribute(s,C),p.fromBufferAttribute(s,R),x.fromBufferAttribute(s,P),h.sub(u),d.sub(u),p.sub(f),x.sub(f);let D=1/(p.x*x.y-x.x*p.y);isFinite(D)&&(m.copy(h).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(D),g.copy(d).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(D),a[C].add(m),a[R].add(m),a[P].add(m),l[C].add(g),l[R].add(g),l[P].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,R=M.length;C<R;++C){let P=M[C],D=P.start,G=P.count;for(let L=D,B=D+G;L<B;L+=3)_(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let v=new A,w=new A,S=new A,y=new A;function E(C){S.fromBufferAttribute(r,C),y.copy(S);let R=a[C];v.copy(R),v.sub(S.multiplyScalar(S.dot(R))).normalize(),w.crossVectors(y,R);let D=w.dot(l[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,D)}for(let C=0,R=i.count;C<R;++C)c[C]&&E(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new A,s=new A,o=new A,a=new A,l=new A,c=new A,u=new A,h=new A;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);r.fromBufferAttribute(e,p),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)r.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)gn.fromBufferAttribute(t,e),gn.normalize(),t.setXYZ(e,gn.x,gn.y,gn.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let g=0;g<u;g++)d[p++]=c[f++]}return new be(d,u,h)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=t(l,i);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(r[l]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(e))}let s=t.morphAttributes;for(let c in s){let u=[],h=s[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ma=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=dd,this.updateRanges=[],this.version=0,this.uuid=Gi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=O0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=O0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function O0(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Gi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Gn=new A,yo=class n{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r,this._normalizationScale=t!==void 0?Uu(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Gn.fromBufferAttribute(this,e),Gn.applyMatrix4(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Gn.fromBufferAttribute(this,e),Gn.applyNormalMatrix(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Gn.fromBufferAttribute(this,e),Gn.transformDirection(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){xa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){xa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_d(t,this.data.array)}},Sf=new A,sv=new A,ov=new jt,Ei=class{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=Sf.subVectors(i,e).cross(sv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let r=t.delta(Sf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(r,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||ov.getNormalMatrix(t),r=this.coplanarPoint(Sf).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},av=0,ui=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:av++}),this.uuid=Gi(),this.name="",this.type="Material",this.blending=wo,this.side=Br,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yf,this.blendDst=Kf,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dc,this.stencilZFail=dc,this.stencilZPass=dc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new It().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ei().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new rt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Nr=class extends ui{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ro,na=new A,so=new A,oo=new A,ao=new rt,ia=new rt,$m=new le,Vl=new A,ra=new A,Wl=new A,F0=new rt,Mf=new rt,G0=new rt,ds=class extends $e{constructor(t=new Nr){if(super(),this.isSprite=!0,this.type="Sprite",ro===void 0){ro=new Bt;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ma(e,5);ro.setIndex([0,1,2,0,2,3]),ro.setAttribute("position",new yo(i,3,0,!1)),ro.setAttribute("uv",new yo(i,2,3,!1))}this.geometry=ro,this.material=t,this.center=new rt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),so.setFromMatrixScale(this.matrixWorld),$m.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),oo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&so.multiplyScalar(-oo.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;Xl(Vl.set(-.5,-.5,0),oo,o,so,r,s),Xl(ra.set(.5,-.5,0),oo,o,so,r,s),Xl(Wl.set(.5,.5,0),oo,o,so,r,s),F0.set(0,0),Mf.set(1,0),G0.set(1,1);let a=t.ray.intersectTriangle(Vl,ra,Wl,!1,na);if(a===null&&(Xl(ra.set(-.5,.5,0),oo,o,so,r,s),Mf.set(0,1),a=t.ray.intersectTriangle(Vl,Wl,ra,!1,na),a===null))return;let l=t.ray.origin.distanceTo(na);l<t.near||l>t.far||e.push({distance:l,point:na.clone(),uv:nr.getInterpolation(na,Vl,ra,Wl,F0,Mf,G0,new rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Xl(n,t,e,i,r,s){ao.subVectors(n,e).addScalar(.5).multiply(i),r!==void 0?(ia.x=s*ao.x-r*ao.y,ia.y=r*ao.x+s*ao.y):ia.copy(ao),n.copy(t),n.x+=ia.x,n.y+=ia.y,n.applyMatrix4($m)}var er=new A,Ef=new A,ql=new A,Yl=new A,ps=class{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,er)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=er.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(er.copy(this.origin).addScaledVector(this.direction,e),er.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){Ef.copy(t).add(e).multiplyScalar(.5),ql.copy(e).sub(t).normalize(),Yl.copy(this.origin).sub(Ef);let s=t.distanceTo(e)*.5,o=-this.direction.dot(ql),a=Yl.dot(this.direction),l=-Yl.dot(ql),c=Yl.lengthSq(),u=Math.abs(1-o*o),h,d,f,p;if(u>0)if(h=o*l-a,d=o*a-l,p=s*u,h>=0)if(d>=-p)if(d<=p){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Ef).addScaledVector(ql,d),f}intersectSphere(t,e){if(t.radius<0)return null;er.subVectors(t.center,this.origin);let i=er.dot(this.direction),r=er.dot(er)-i*i,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,r=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,r=(t.min.x-d.x)*c),u>=0?(s=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(s=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,er)!==null}intersectTriangle(t,e,i,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=t.x-o.x,d=t.y-o.y,f=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=i.x-o.x,_=i.y-o.y,M=i.z-o.z,v=Math.abs(l),w=Math.abs(c),S=Math.abs(u),y,E,C,R,P,D,G,L,B,X,H,it;if(v>=w&&v>=S?(C=l,D=h,B=p,it=g,l>=0?(y=c,E=u,R=d,P=f,G=x,L=m,X=_,H=M):(y=u,E=c,R=f,P=d,G=m,L=x,X=M,H=_)):w>=S?(C=c,D=d,B=x,it=_,c>=0?(y=u,E=l,R=f,P=h,G=m,L=p,X=M,H=g):(y=l,E=u,R=h,P=f,G=p,L=m,X=g,H=M)):(C=u,D=f,B=m,it=M,u>=0?(y=l,E=c,R=h,P=d,G=p,L=x,X=g,H=_):(y=c,E=l,R=d,P=h,G=x,L=p,X=_,H=g)),C===0)return null;let W=y/C,Z=E/C,Q=1/C,Et=R-W*D,Lt=P-Z*D,Y=G-W*B,gt=L-Z*B,At=X-W*it,zt=H-Z*it,St=At*gt-zt*Y,Xt=Et*zt-Lt*At,Le=Y*Lt-gt*Et;if(r){if(St<0||Xt<0||Le<0)return null}else if((St<0||Xt<0||Le<0)&&(St>0||Xt>0||Le>0))return null;let Vt=St+Xt+Le;if(Vt===0)return null;let ne=Q*(St*D+Xt*B+Le*it);return(Vt>0?ne<0:ne>0)?null:this.at(ne/Vt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tn=class extends ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=Wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},B0=new le,cs=new ps,Kl=new Ui,H0=new A,Zl=new A,Jl=new A,$l=new A,bf=new A,jl=new A,k0=new A,Ql=new A,ie=class extends $e{constructor(t=new Bt,e=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){jl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(bf.fromBufferAttribute(h,t),o?jl.addScaledVector(bf,u):jl.addScaledVector(bf.sub(e),u))}e.add(jl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Kl.copy(i.boundingSphere),Kl.applyMatrix4(s),cs.copy(t.ray).recast(t.near),!(Kl.containsPoint(cs.origin)===!1&&(cs.intersectSphere(Kl,H0)===null||cs.origin.distanceToSquared(H0)>(t.far-t.near)**2))&&(B0.copy(s).invert(),cs.copy(t.ray).applyMatrix4(B0),!(i.boundingBox!==null&&cs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,cs)))}_computeIntersections(t,e,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=_,w=M;v<w;v+=3){let S=a.getX(v),y=a.getX(v+1),E=a.getX(v+2);r=tc(this,g,t,i,c,u,h,S,y,E),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let _=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);r=tc(this,o,t,i,c,u,h,_,M,v),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=_,w=M;v<w;v+=3){let S=v,y=v+1,E=v+2;r=tc(this,g,t,i,c,u,h,S,y,E),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let _=m,M=m+1,v=m+2;r=tc(this,o,t,i,c,u,h,_,M,v),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};function lv(n,t,e,i,r,s,o,a){let l;if(t.side===wn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,t.side===Br,a),l===null)return null;Ql.copy(a),Ql.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ql);return c<e.near||c>e.far?null:{distance:c,point:Ql.clone(),object:n}}function tc(n,t,e,i,r,s,o,a,l,c){n.getVertexPosition(a,Zl),n.getVertexPosition(l,Jl),n.getVertexPosition(c,$l);let u=lv(n,t,e,i,Zl,Jl,$l,k0);if(u){let h=new A;nr.getBarycoord(k0,Zl,Jl,$l,h),r&&(u.uv=nr.getInterpolatedAttribute(r,a,l,c,h,new rt)),s&&(u.uv1=nr.getInterpolatedAttribute(s,a,l,c,h,new rt)),o&&(u.normal=nr.getInterpolatedAttribute(o,a,l,c,h,new A),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new A,materialIndex:0};nr.getNormal(Zl,Jl,$l,d.normal),u.face=d,u.barycoord=h}return u}var sa=new Ce,z0=new Ce,V0=new Ce,cv=new Ce,W0=new le,ec=new A,Tf=new Ui,X0=new le,wf=new ps,ms=class extends ie{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Lf,this.bindMatrix=new le,this.bindMatrixInverse=new le,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new sr),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,ec),this.boundingBox.expandByPoint(ec)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ui),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,ec),this.boundingSphere.expandByPoint(ec)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tf.copy(this.boundingSphere),Tf.applyMatrix4(r),t.ray.intersectsSphere(Tf)!==!1&&(X0.copy(r).invert(),wf.copy(t.ray).applyMatrix4(X0),!(this.boundingBox!==null&&wf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,wf)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ce,e=this.geometry.attributes.skinWeight;for(let i=0,r=e.count;i<r;i++){t.fromBufferAttribute(e,i);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Lf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Om?this.bindMatrixInverse.copy(this.bindMatrix).invert():Wt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,r=this.geometry;z0.fromBufferAttribute(r.attributes.skinIndex,t),V0.fromBufferAttribute(r.attributes.skinWeight,t),e.isVector4?(sa.copy(e),e.set(0,0,0,0)):(sa.set(e.x,e.y,e.z,1),e.set(0,0,0)),sa.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let o=V0.getComponent(s);if(o!==0){let a=z0.getComponent(s);W0.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(cv.copy(sa).applyMatrix4(W0),o)}}return e.isVector4&&(e.w=sa.w),e.applyMatrix4(this.bindMatrixInverse)}},gs=class extends $e{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ea=class extends Hn{constructor(t=null,e=1,i=1,r,s,o,a,l,c=xn,u=xn,h,d){super(null,o,a,l,c,u,r,s,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},q0=new le,uv=new le,ba=class n{constructor(t=[],e=[]){this.uuid=Gi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Wt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new le)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new le;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,o=t.length;s<o;s++){let a=t[s]?t[s].matrixWorld:uv;q0.multiplyMatrices(a,e[s]),q0.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Ea(e,t,t,di,fi);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let r=this.bones[e];if(r.name===t)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,r=t.bones.length;i<r;i++){let s=t.bones[i],o=e[s];o===void 0&&(Wt("Skeleton: No bone found with UUID:",s),o=new gs),this.bones.push(o),this.boneInverses.push(new le().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let r=0,s=e.length;r<s;r++){let o=e[r];t.bones.push(o.uuid);let a=i[r];t.boneInverses.push(a.toArray())}return t}};var us=new Ui,hv=new rt(.5,.5),nc=new A,Dr=class{constructor(t=new Ei,e=new Ei,i=new Ei,r=new Ei,s=new Ei,o=new Ei){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=li,i=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],d=s[6],f=s[7],p=s[8],x=s[9],m=s[10],g=s[11],_=s[12],M=s[13],v=s[14],w=s[15];if(r[0].setComponents(c-o,f-u,g-p,w-_).normalize(),r[1].setComponents(c+o,f+u,g+p,w+_).normalize(),r[2].setComponents(c+a,f+h,g+x,w+M).normalize(),r[3].setComponents(c-a,f-h,g-x,w-M).normalize(),i)r[4].setComponents(l,d,m,v).normalize(),r[5].setComponents(c-l,f-d,g-m,w-v).normalize();else if(r[4].setComponents(c-l,f-d,g-m,w-v).normalize(),e===li)r[5].setComponents(c+l,f+d,g+m,w+v).normalize();else if(e===po)r[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(t){us.center.set(0,0,0);let e=hv.distanceTo(t.center);return us.radius=.7071067811865476+e,us.applyMatrix4(t.matrixWorld),this.intersectsSphere(us)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(nc.x=r.normal.x>0?t.max.x:t.min.x,nc.y=r.normal.y>0?t.max.y:t.min.y,nc.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(nc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Y0=new le,wc=class n{constructor(){this.coordinateSystem=li,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];Y0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Dr),i[r].setFromProjectionMatrix(Y0,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new Dr),e[r].copy(i[r]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Ur=class extends ui{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ac=new A,Rc=new A,K0=new le,oa=new ps,ic=new Ui,Af=new A,Z0=new A,vo=class extends $e{constructor(t=new Bt,e=new Ur){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let r=1,s=e.count;r<s;r++)Ac.fromBufferAttribute(e,r-1),Rc.fromBufferAttribute(e,r),i[r]=i[r-1],i[r]+=Ac.distanceTo(Rc);t.setAttribute("lineDistance",new vt(i,1))}else Wt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ic.copy(i.boundingSphere),ic.applyMatrix4(r),ic.radius+=s,t.ray.intersectsSphere(ic)===!1)return;K0.copy(r).invert(),oa.copy(t.ray).applyMatrix4(K0);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let g=u.getX(x),_=u.getX(x+1),M=rc(this,t,oa,l,g,_,x);M&&e.push(M)}if(this.isLineLoop){let x=u.getX(p-1),m=u.getX(f),g=rc(this,t,oa,l,x,m,p-1);g&&e.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let g=rc(this,t,oa,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=rc(this,t,oa,l,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function rc(n,t,e,i,r,s,o){let a=n.geometry.attributes.position;if(Ac.fromBufferAttribute(a,r),Rc.fromBufferAttribute(a,s),e.distanceSqToSegment(Ac,Rc,Af,Z0)>i)return;Af.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Af);if(!(c<t.near||c>t.far))return{distance:c,point:Z0.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var J0=new A,$0=new A,xs=class extends vo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let r=0,s=e.count;r<s;r+=2)J0.fromBufferAttribute(e,r),$0.fromBufferAttribute(e,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+J0.distanceTo($0);t.setAttribute("lineDistance",new vt(i,1))}else Wt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var So=class extends ui{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},j0=new le,Ff=new ps,sc=new Ui,oc=new A,_s=class extends $e{constructor(t=new Bt,e=new So){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),sc.copy(i.boundingSphere),sc.applyMatrix4(r),sc.radius+=s,t.ray.intersectsSphere(sc)===!1)return;j0.copy(r).invert(),Ff.copy(t.ray).applyMatrix4(j0);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,x=f;p<x;p++){let m=c.getX(p);oc.fromBufferAttribute(h,m),Q0(oc,m,l,r,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let p=d,x=f;p<x;p++)oc.fromBufferAttribute(h,p),Q0(oc,p,l,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Q0(n,t,e,i,r,s,o){let a=Ff.distanceSqToPoint(n);if(a<e){let l=new A;Ff.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ta=class extends Hn{constructor(t=[],e=As,i,r,s,o,a,l,c,u){super(t,e,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},or=class extends Hn{constructor(t,e,i,r,s,o,a,l,c){super(t,e,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ar=class extends Hn{constructor(t,e,i=Ti,r,s,o,a=xn,l=xn,c,u=rr,h=1){if(u!==rr&&u!==fr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new xo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},wa=class extends ar{constructor(t,e=Ti,i=As,r,s,o=xn,a=xn,l,c=rr){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,i,r,s,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Aa=class extends Hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Kt=class n extends Bt{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,o,s,0),p("z","y","x",1,-1,i,e,-t,o,s,1),p("x","z","y",1,1,t,i,e,r,o,2),p("x","z","y",1,-1,t,i,-e,r,o,3),p("x","y","z",1,-1,t,e,i,r,s,4),p("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(h,2));function p(x,m,g,_,M,v,w,S,y,E,C){let R=v/y,P=w/E,D=v/2,G=w/2,L=S/2,B=y+1,X=E+1,H=0,it=0,W=new A;for(let Z=0;Z<X;Z++){let Q=Z*P-G;for(let Et=0;Et<B;Et++){let Lt=Et*R-D;W[x]=Lt*_,W[m]=Q*M,W[g]=L,c.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[g]=S>0?1:-1,u.push(W.x,W.y,W.z),h.push(Et/y),h.push(1-Z/E),H+=1}}for(let Z=0;Z<E;Z++)for(let Q=0;Q<y;Q++){let Et=d+Q+B*Z,Lt=d+Q+B*(Z+1),Y=d+(Q+1)+B*(Z+1),gt=d+(Q+1)+B*Z;l.push(Et,Lt,gt),l.push(Lt,Y,gt),it+=6}a.addGroup(f,it,C),f+=it,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},bi=class n extends Bt{constructor(t=1,e=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:r,heightSegments:s},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let o=[],a=[],l=[],c=[],u=e/2,h=Math.PI/2*t,d=e,f=2*h+d,p=i*2+s,x=r+1,m=new A,g=new A;for(let _=0;_<=p;_++){let M=0,v=0,w=0,S=0;if(_<=i){let C=_/i,R=C*Math.PI/2;v=-u-t*Math.cos(R),w=t*Math.sin(R),S=-t*Math.cos(R),M=C*h}else if(_<=i+s){let C=(_-i)/s;v=-u+C*e,w=t,S=0,M=h+C*d}else{let C=(_-i-s)/i,R=C*Math.PI/2;v=u+t*Math.sin(R),w=t*Math.cos(R),S=t*Math.sin(R),M=h+d+C*h}let y=Math.max(0,Math.min(1,M/f)),E=0;_===0?E=.5/r:_===p&&(E=-.5/r);for(let C=0;C<=r;C++){let R=C/r,P=R*Math.PI*2,D=Math.sin(P),G=Math.cos(P);g.x=-w*G,g.y=v,g.z=w*D,a.push(g.x,g.y,g.z),m.set(-w*G,S,w*D),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+E,y)}if(_>0){let C=(_-1)*x;for(let R=0;R<r;R++){let P=C+R,D=C+R+1,G=_*x+R,L=_*x+R+1;o.push(P,D,G),o.push(D,L,G)}}}this.setIndex(o),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Oi=class n extends Bt{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new A,u=new rt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let f=i+h/e*r;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new vt(o,3)),this.setAttribute("normal",new vt(a,3)),this.setAttribute("uv",new vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Zt=class n extends Bt{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],d=[],f=[],p=0,x=[],m=i/2,g=0;_(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new vt(h,3)),this.setAttribute("normal",new vt(d,3)),this.setAttribute("uv",new vt(f,2));function _(){let v=new A,w=new A,S=0,y=(e-t)/i;for(let E=0;E<=s;E++){let C=[],R=E/s,P=R*(e-t)+t;for(let D=0;D<=r;D++){let G=D/r,L=G*l+a,B=Math.sin(L),X=Math.cos(L);w.x=P*B,w.y=-R*i+m,w.z=P*X,h.push(w.x,w.y,w.z),v.set(B,y,X).normalize(),d.push(v.x,v.y,v.z),f.push(G,1-R),C.push(p++)}x.push(C)}for(let E=0;E<r;E++)for(let C=0;C<s;C++){let R=x[C][E],P=x[C+1][E],D=x[C+1][E+1],G=x[C][E+1];(t>0||C!==0)&&(u.push(R,P,G),S+=3),(e>0||C!==s-1)&&(u.push(P,D,G),S+=3)}c.addGroup(g,S,0),g+=S}function M(v){let w=p,S=new rt,y=new A,E=0,C=v===!0?t:e,R=v===!0?1:-1;for(let D=1;D<=r;D++)h.push(0,m*R,0),d.push(0,R,0),f.push(.5,.5),p++;let P=p;for(let D=0;D<=r;D++){let L=D/r*l+a,B=Math.cos(L),X=Math.sin(L);y.x=C*X,y.y=m*R,y.z=C*B,h.push(y.x,y.y,y.z),d.push(0,R,0),S.x=B*.5+.5,S.y=X*.5*R+.5,f.push(S.x,S.y),p++}for(let D=0;D<r;D++){let G=w+D,L=P+D;v===!0?u.push(L,L+1,G):u.push(L+1,L,G),E+=3}c.addGroup(g,E,v===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},je=class n extends Zt{constructor(t=1,e=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Cc=class n extends Bt{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};let s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new vt(s,3)),this.setAttribute("normal",new vt(s.slice(),3)),this.setAttribute("uv",new vt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let M=new A,v=new A,w=new A;for(let S=0;S<e.length;S+=3)f(e[S+0],M),f(e[S+1],v),f(e[S+2],w),l(M,v,w,_)}function l(_,M,v,w){let S=w+1,y=[];for(let E=0;E<=S;E++){y[E]=[];let C=_.clone().lerp(v,E/S),R=M.clone().lerp(v,E/S),P=S-E;for(let D=0;D<=P;D++)D===0&&E===S?y[E][D]=C:y[E][D]=C.clone().lerp(R,D/P)}for(let E=0;E<S;E++)for(let C=0;C<2*(S-E)-1;C++){let R=Math.floor(C/2);C%2===0?(d(y[E][R+1]),d(y[E+1][R]),d(y[E][R])):(d(y[E][R+1]),d(y[E+1][R+1]),d(y[E+1][R]))}}function c(_){let M=new A;for(let v=0;v<s.length;v+=3)M.x=s[v+0],M.y=s[v+1],M.z=s[v+2],M.normalize().multiplyScalar(_),s[v+0]=M.x,s[v+1]=M.y,s[v+2]=M.z}function u(){let _=new A;for(let M=0;M<s.length;M+=3){_.x=s[M+0],_.y=s[M+1],_.z=s[M+2];let v=m(_)/2/Math.PI+.5,w=g(_)/Math.PI+.5;o.push(v,1-w)}p(),h()}function h(){for(let _=0;_<o.length;_+=6){let M=o[_+0],v=o[_+2],w=o[_+4],S=Math.max(M,v,w),y=Math.min(M,v,w);S>.9&&y<.1&&(M<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),w<.2&&(o[_+4]+=1))}}function d(_){s.push(_.x,_.y,_.z)}function f(_,M){let v=_*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function p(){let _=new A,M=new A,v=new A,w=new A,S=new rt,y=new rt,E=new rt;for(let C=0,R=0;C<s.length;C+=9,R+=6){_.set(s[C+0],s[C+1],s[C+2]),M.set(s[C+3],s[C+4],s[C+5]),v.set(s[C+6],s[C+7],s[C+8]),S.set(o[R+0],o[R+1]),y.set(o[R+2],o[R+3]),E.set(o[R+4],o[R+5]),w.copy(_).add(M).add(v).divideScalar(3);let P=m(w);x(S,R+0,_,P),x(y,R+2,M,P),x(E,R+4,v,P)}}function x(_,M,v,w){w<0&&_.x===1&&(o[M]=_.x-1),v.x===0&&v.z===0&&(o[M]=w/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Wt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),r=0,s=i.length,o;e?o=e:o=t*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let u=i[r],d=i[r+1]-u,f=(o-u)/d;return(r+f)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=e||(o.isVector2?new rt:new A);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new A,r=[],s=[],o=[],a=new A,l=new le;for(let f=0;f<=t;f++){let p=f/t;r[f]=this.getTangentAt(p,new A)}s[0]=new A,o[0]=new A;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(pe(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(r[f],s[f])}if(e===!0){let f=Math.acos(pe(s[0].dot(s[t]),-1,1));f/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],f*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Mo=class extends ii{constructor(t=0,e=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new rt){let i=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ic=class extends Mo{constructor(t,e,i,r,s,o){super(t,e,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function yd(){let n=0,t=0,e=0,i=0;function r(s,o,a,l){n=s,t=a,e=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let d=(o-s)/c-(a-s)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,r(o,a,d,f)},calc:function(s){let o=s*s,a=o*s;return n+t*s+e*o+i*a}}}var tm=new A,em=new A,Rf=new yd,Cf=new yd,If=new yd,hi=class extends ii{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new A){let i=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(em.subVectors(r[0],r[1]).add(r[0]),c=em);let h=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(tm.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=tm),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Rf.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,p,x,m),Cf.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,p,x,m),If.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,p,x,m)}else this.curveType==="catmullrom"&&(Rf.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Cf.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),If.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return i.set(Rf.calc(l),Cf.calc(l),If.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new A().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function nm(n,t,e,i,r){let s=(i-t)*.5,o=(r-e)*.5,a=n*n,l=n*a;return(2*e-2*i+s+o)*l+(-3*e+3*i-2*s-o)*a+s*n+e}function fv(n,t){let e=1-n;return e*e*t}function dv(n,t){return 2*(1-n)*n*t}function pv(n,t){return n*n*t}function ha(n,t,e,i){return fv(n,t)+dv(n,e)+pv(n,i)}function mv(n,t){let e=1-n;return e*e*e*t}function gv(n,t){let e=1-n;return 3*e*e*n*t}function xv(n,t){return 3*(1-n)*n*n*t}function _v(n,t){return n*n*n*t}function fa(n,t,e,i,r){return mv(n,t)+gv(n,e)+xv(n,i)+_v(n,r)}var Ra=class extends ii{constructor(t=new rt,e=new rt,i=new rt,r=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new rt){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(fa(t,r.x,s.x,o.x,a.x),fa(t,r.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Pc=class extends ii{constructor(t=new A,e=new A,i=new A,r=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new A){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(fa(t,r.x,s.x,o.x,a.x),fa(t,r.y,s.y,o.y,a.y),fa(t,r.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ca=class extends ii{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lc=class extends ii{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ia=class extends ii{constructor(t=new rt,e=new rt,i=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new rt){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(ha(t,r.x,s.x,o.x),ha(t,r.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pa=class extends ii{constructor(t=new A,e=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new A){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(ha(t,r.x,s.x,o.x),ha(t,r.y,s.y,o.y),ha(t,r.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},La=class extends ii{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let i=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(nm(a,l.x,c.x,u.x,h.x),nm(a,l.y,c.y,u.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new rt().fromArray(r))}return this}},Nc=Object.freeze({__proto__:null,ArcCurve:Ic,CatmullRomCurve3:hi,CubicBezierCurve:Ra,CubicBezierCurve3:Pc,EllipseCurve:Mo,LineCurve:Ca,LineCurve3:Lc,QuadraticBezierCurve:Ia,QuadraticBezierCurve3:Pa,SplineCurve:La}),Dc=class extends ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(new Nc[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Na=class extends Dc{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ca(this.currentPoint.clone(),new rt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){let s=new Ia(this.currentPoint.clone(),new rt(t,e),new rt(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,s,o){let a=new Ra(this.currentPoint.clone(),new rt(t,e),new rt(i,r),new rt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new La(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,r,s,o),this}absarc(t,e,i,r,s,o){return this.absellipse(t,e,i,i,r,s,o),this}ellipse(t,e,i,r,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,r,s,o,a,l),this}absellipse(t,e,i,r,s,o,a,l){let c=new Mo(t,e,i,r,s,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},kn=class extends Na{constructor(t){super(t),this.uuid=Gi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(new Na().fromJSON(r))}return this}};function yv(n,t,e=2){let i=t&&t.length,r=i?t[0]*e:n.length,s=jm(n,0,r,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=bv(n,t,s,e)),n.length>80*e){a=n[0],l=n[1];let u=a,h=l;for(let d=e;d<r;d+=e){let f=n[d],p=n[d+1];f<a&&(a=f),p<l&&(l=p),f>u&&(u=f),p>h&&(h=p)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Da(s,o,e,a,l,c,0),o}function jm(n,t,e,i,r){let s;if(r===Uv(n,t,e,i)>0)for(let o=t;o<e;o+=i)s=im(o/i|0,n[o],n[o+1],s);else for(let o=e-i;o>=t;o-=i)s=im(o/i|0,n[o],n[o+1],s);return s&&Eo(s,s.next)&&(Oa(s),s=s.next),s}function ys(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Eo(e,e.next)||Ke(e.prev,e,e.next)===0)){if(Oa(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Da(n,t,e,i,r,s,o){if(!n)return;!o&&s&&Cv(n,i,r,s);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?Sv(n,i,r,s):vv(n)){t.push(l.i,n.i,c.i),Oa(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Mv(ys(n),t),Da(n,t,e,i,r,s,2)):o===2&&Ev(n,t,e,i,r,s):Da(ys(n),t,e,i,r,s,1);break}}}function vv(n){let t=n.prev,e=n,i=n.next;if(Ke(t,e,i)>=0)return!1;let r=t.x,s=e.x,o=i.x,a=t.y,l=e.y,c=i.y,u=Math.min(r,s,o),h=Math.min(a,l,c),d=Math.max(r,s,o),f=Math.max(a,l,c),p=i.next;for(;p!==t;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&aa(r,a,s,l,o,c,p.x,p.y)&&Ke(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Sv(n,t,e,i){let r=n.prev,s=n,o=n.next;if(Ke(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,u=r.y,h=s.y,d=o.y,f=Math.min(a,l,c),p=Math.min(u,h,d),x=Math.max(a,l,c),m=Math.max(u,h,d),g=Gf(f,p,t,e,i),_=Gf(x,m,t,e,i),M=n.prevZ,v=n.nextZ;for(;M&&M.z>=g&&v&&v.z<=_;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==r&&M!==o&&aa(a,u,l,h,c,d,M.x,M.y)&&Ke(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=f&&v.x<=x&&v.y>=p&&v.y<=m&&v!==r&&v!==o&&aa(a,u,l,h,c,d,v.x,v.y)&&Ke(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==r&&M!==o&&aa(a,u,l,h,c,d,M.x,M.y)&&Ke(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=_;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=m&&v!==r&&v!==o&&aa(a,u,l,h,c,d,v.x,v.y)&&Ke(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Mv(n,t){let e=n;do{let i=e.prev,r=e.next.next;!Eo(i,r)&&tg(i,e,e.next,r)&&Ua(i,r)&&Ua(r,i)&&(t.push(i.i,e.i,r.i),Oa(e),Oa(e.next),e=n=r),e=e.next}while(e!==n);return ys(e)}function Ev(n,t,e,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Lv(o,a)){let l=eg(o,a);o=ys(o,o.next),l=ys(l,l.next),Da(o,t,e,i,r,s,0),Da(l,t,e,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function bv(n,t,e,i){let r=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*i,l=s<o-1?t[s+1]*i:n.length,c=jm(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(Pv(c))}r.sort(Tv);for(let s=0;s<r.length;s++)e=wv(r[s],e);return e}function Tv(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=i-r}return e}function wv(n,t){let e=Av(n,t);if(!e)return t;let i=eg(e,n);return ys(i,i.next),ys(e,e.next)}function Av(n,t){let e=t,i=n.x,r=n.y,s=-1/0,o;if(Eo(n,e))return e;do{if(Eo(n,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let h=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>s&&(s=h,o=e.x<e.next.x?e:e.next,h===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Qm(r<c?i:s,r,l,c,r<c?s:i,r,e.x,e.y)){let h=Math.abs(r-e.y)/(i-e.x);Ua(e,n)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&Rv(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function Rv(n,t){return Ke(n.prev,n,t.prev)<0&&Ke(t.next,n,n.next)<0}function Cv(n,t,e,i){let r=n;do r.z===0&&(r.z=Gf(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Iv(r)}function Iv(n){let t,e=1;do{let i=n,r;n=null;let s=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,e*=2}while(t>1);return n}function Gf(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Pv(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Qm(n,t,e,i,r,s,o,a){return(r-o)*(t-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(i-a)}function aa(n,t,e,i,r,s,o,a){return!(n===o&&t===a)&&Qm(n,t,e,i,r,s,o,a)}function Lv(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Nv(n,t)&&(Ua(n,t)&&Ua(t,n)&&Dv(n,t)&&(Ke(n.prev,n,t.prev)||Ke(n,t.prev,t))||Eo(n,t)&&Ke(n.prev,n,n.next)>0&&Ke(t.prev,t,t.next)>0)}function Ke(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Eo(n,t){return n.x===t.x&&n.y===t.y}function tg(n,t,e,i){let r=lc(Ke(n,t,e)),s=lc(Ke(n,t,i)),o=lc(Ke(e,i,n)),a=lc(Ke(e,i,t));return!!(r!==s&&o!==a||r===0&&ac(n,e,t)||s===0&&ac(n,i,t)||o===0&&ac(e,n,i)||a===0&&ac(e,t,i))}function ac(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function lc(n){return n>0?1:n<0?-1:0}function Nv(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&tg(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ua(n,t){return Ke(n.prev,n,n.next)<0?Ke(n,t,n.next)>=0&&Ke(n,n.prev,t)>=0:Ke(n,t,n.prev)<0||Ke(n,n.next,t)<0}function Dv(n,t){let e=n,i=!1,r=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function eg(n,t){let e=Bf(n.i,n.x,n.y),i=Bf(t.i,t.x,t.y),r=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function im(n,t,e,i){let r=Bf(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Oa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Bf(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Uv(n,t,e,i){let r=0;for(let s=t,o=e-i;s<e;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var Hf=class{static triangulate(t,e,i=2){return yv(t,e,i)}},Ni=class n{static area(t){let e=t.length,i=0;for(let r=e-1,s=0;s<e;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],r=[],s=[];rm(t),sm(i,t);let o=t.length;e.forEach(rm);for(let l=0;l<e.length;l++)r.push(o),o+=e[l].length,sm(i,e[l]);let a=Hf.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function rm(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function sm(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var lr=class n extends Bt{constructor(t=new kn([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,r=[],s=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new vt(r,3)),this.setAttribute("uv",new vt(s,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Ov,M,v=!1,w,S,y,E;if(g){M=g.getSpacedPoints(u),v=!0,d=!1;let nt=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(u,nt),S=new A,y=new A,E=new A}d||(m=0,f=0,p=0,x=0);let C=a.extractPoints(c),R=C.shape,P=C.holes;if(!Ni.isClockWise(R)){R=R.reverse();for(let nt=0,ft=P.length;nt<ft;nt++){let ct=P[nt];Ni.isClockWise(ct)&&(P[nt]=ct.reverse())}}function G(nt){let ct=10000000000000001e-36,Rt=nt[0];for(let Mt=1;Mt<=nt.length;Mt++){let ae=Mt%nt.length,Ft=nt[ae],_e=Ft.x-Rt.x,ve=Ft.y-Rt.y,Ae=_e*_e+ve*ve,O=Math.max(Math.abs(Ft.x),Math.abs(Ft.y),Math.abs(Rt.x),Math.abs(Rt.y)),tn=ct*O*O;if(Ae<=tn){nt.splice(ae,1),Mt--;continue}Rt=Ft}}G(R),P.forEach(G);let L=P.length,B=R;for(let nt=0;nt<L;nt++){let ft=P[nt];R=R.concat(ft)}function X(nt,ft,ct){return ft||Qt("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(ft,ct)}let H=R.length;function it(nt,ft,ct){let Rt,Mt,ae,Ft=nt.x-ft.x,_e=nt.y-ft.y,ve=ct.x-nt.x,Ae=ct.y-nt.y,O=Ft*Ft+_e*_e,tn=Ft*Ae-_e*ve;if(Math.abs(tn)>Number.EPSILON){let me=Math.sqrt(O),Oe=Math.sqrt(ve*ve+Ae*Ae),xt=ft.x-_e/me,Je=ft.y+Ft/me,Jt=ct.x-Ae/Oe,ee=ct.y+ve/Oe,I=((Jt-xt)*Ae-(ee-Je)*ve)/(Ft*Ae-_e*ve);Rt=xt+Ft*I-nt.x,Mt=Je+_e*I-nt.y;let b=Rt*Rt+Mt*Mt;if(b<=2)return new rt(Rt,Mt);ae=Math.sqrt(b/2)}else{let me=!1;Ft>Number.EPSILON?ve>Number.EPSILON&&(me=!0):Ft<-Number.EPSILON?ve<-Number.EPSILON&&(me=!0):Math.sign(_e)===Math.sign(Ae)&&(me=!0),me?(Rt=-_e,Mt=Ft,ae=Math.sqrt(O)):(Rt=Ft,Mt=_e,ae=Math.sqrt(O/2))}return new rt(Rt/ae,Mt/ae)}let W=[];for(let nt=0,ft=B.length,ct=ft-1,Rt=nt+1;nt<ft;nt++,ct++,Rt++)ct===ft&&(ct=0),Rt===ft&&(Rt=0),W[nt]=it(B[nt],B[ct],B[Rt]);let Z=[],Q,Et=W.concat();for(let nt=0,ft=L;nt<ft;nt++){let ct=P[nt];Q=[];for(let Rt=0,Mt=ct.length,ae=Mt-1,Ft=Rt+1;Rt<Mt;Rt++,ae++,Ft++)ae===Mt&&(ae=0),Ft===Mt&&(Ft=0),Q[Rt]=it(ct[Rt],ct[ae],ct[Ft]);Z.push(Q),Et=Et.concat(Q)}let Lt;if(m===0)Lt=Ni.triangulateShape(B,P);else{let nt=[],ft=[];for(let ct=0;ct<m;ct++){let Rt=ct/m,Mt=f*Math.cos(Rt*Math.PI/2),ae=p*Math.sin(Rt*Math.PI/2)+x;for(let Ft=0,_e=B.length;Ft<_e;Ft++){let ve=X(B[Ft],W[Ft],ae);Xt(ve.x,ve.y,-Mt),Rt===0&&nt.push(ve)}for(let Ft=0,_e=L;Ft<_e;Ft++){let ve=P[Ft];Q=Z[Ft];let Ae=[];for(let O=0,tn=ve.length;O<tn;O++){let me=X(ve[O],Q[O],ae);Xt(me.x,me.y,-Mt),Rt===0&&Ae.push(me)}Rt===0&&ft.push(Ae)}}Lt=Ni.triangulateShape(nt,ft)}let Y=Lt.length,gt=p+x;for(let nt=0;nt<H;nt++){let ft=d?X(R[nt],Et[nt],gt):R[nt];v?(y.copy(w.normals[0]).multiplyScalar(ft.x),S.copy(w.binormals[0]).multiplyScalar(ft.y),E.copy(M[0]).add(y).add(S),Xt(E.x,E.y,E.z)):Xt(ft.x,ft.y,0)}for(let nt=1;nt<=u;nt++)for(let ft=0;ft<H;ft++){let ct=d?X(R[ft],Et[ft],gt):R[ft];v?(y.copy(w.normals[nt]).multiplyScalar(ct.x),S.copy(w.binormals[nt]).multiplyScalar(ct.y),E.copy(M[nt]).add(y).add(S),Xt(E.x,E.y,E.z)):Xt(ct.x,ct.y,h/u*nt)}for(let nt=m-1;nt>=0;nt--){let ft=nt/m,ct=f*Math.cos(ft*Math.PI/2),Rt=p*Math.sin(ft*Math.PI/2)+x;for(let Mt=0,ae=B.length;Mt<ae;Mt++){let Ft=X(B[Mt],W[Mt],Rt);Xt(Ft.x,Ft.y,h+ct)}for(let Mt=0,ae=P.length;Mt<ae;Mt++){let Ft=P[Mt];Q=Z[Mt];for(let _e=0,ve=Ft.length;_e<ve;_e++){let Ae=X(Ft[_e],Q[_e],Rt);v?Xt(Ae.x,Ae.y+M[u-1].y,M[u-1].x+ct):Xt(Ae.x,Ae.y,h+ct)}}}At(),zt();function At(){let nt=r.length/3;if(d){let ft=0,ct=H*ft;for(let Rt=0;Rt<Y;Rt++){let Mt=Lt[Rt];Le(Mt[2]+ct,Mt[1]+ct,Mt[0]+ct)}ft=u+m*2,ct=H*ft;for(let Rt=0;Rt<Y;Rt++){let Mt=Lt[Rt];Le(Mt[0]+ct,Mt[1]+ct,Mt[2]+ct)}}else{for(let ft=0;ft<Y;ft++){let ct=Lt[ft];Le(ct[2],ct[1],ct[0])}for(let ft=0;ft<Y;ft++){let ct=Lt[ft];Le(ct[0]+H*u,ct[1]+H*u,ct[2]+H*u)}}i.addGroup(nt,r.length/3-nt,0)}function zt(){let nt=r.length/3,ft=0;St(B,ft),ft+=B.length;for(let ct=0,Rt=P.length;ct<Rt;ct++){let Mt=P[ct];St(Mt,ft),ft+=Mt.length}i.addGroup(nt,r.length/3-nt,1)}function St(nt,ft){let ct=nt.length;for(;--ct>=0;){let Rt=ct,Mt=ct-1;Mt<0&&(Mt=nt.length-1);for(let ae=0,Ft=u+m*2;ae<Ft;ae++){let _e=H*ae,ve=H*(ae+1),Ae=ft+Rt+_e,O=ft+Mt+_e,tn=ft+Mt+ve,me=ft+Rt+ve;Vt(Ae,O,tn,me)}}}function Xt(nt,ft,ct){l.push(nt),l.push(ft),l.push(ct)}function Le(nt,ft,ct){ne(nt),ne(ft),ne(ct);let Rt=r.length/3,Mt=_.generateTopUV(i,r,Rt-3,Rt-2,Rt-1);xe(Mt[0]),xe(Mt[1]),xe(Mt[2])}function Vt(nt,ft,ct,Rt){ne(nt),ne(ft),ne(Rt),ne(ft),ne(ct),ne(Rt);let Mt=r.length/3,ae=_.generateSideWallUV(i,r,Mt-6,Mt-3,Mt-2,Mt-1);xe(ae[0]),xe(ae[1]),xe(ae[3]),xe(ae[1]),xe(ae[2]),xe(ae[3])}function ne(nt){r.push(l[nt*3+0]),r.push(l[nt*3+1]),r.push(l[nt*3+2])}function xe(nt){s.push(nt.x),s.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Fv(e,i,t)}static fromJSON(t,e){let i=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];i.push(a)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Nc[r.type]().fromJSON(r)),new n(i,t.options)}},Ov={generateTopUV:function(n,t,e,i,r){let s=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[r*3],u=t[r*3+1];return[new rt(s,o),new rt(a,l),new rt(c,u)]},generateSideWallUV:function(n,t,e,i,r,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],h=t[i*3+2],d=t[r*3],f=t[r*3+1],p=t[r*3+2],x=t[s*3],m=t[s*3+1],g=t[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new rt(o,1-l),new rt(c,1-h),new rt(d,1-p),new rt(x,1-g)]:[new rt(a,1-l),new rt(u,1-h),new rt(f,1-p),new rt(m,1-g)]}};function Fv(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Yn=class n extends Cc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Fa=class n extends Bt{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=pe(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/e,h=new A,d=new rt,f=new A,p=new A,x=new A,m=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let _=0;_<=e;_++){let M=i+_*u*r,v=Math.sin(M),w=Math.cos(M);for(let S=0;S<=t.length-1;S++){h.x=t[S].x*v,h.y=t[S].y,h.z=t[S].x*w,o.push(h.x,h.y,h.z),d.x=_/e,d.y=S/(t.length-1),a.push(d.x,d.y);let y=l[3*S+0]*v,E=l[3*S+1],C=l[3*S+0]*w;c.push(y,E,C)}}for(let _=0;_<e;_++)for(let M=0;M<t.length-1;M++){let v=M+_*t.length,w=v,S=v+t.length,y=v+t.length+1,E=v+1;s.push(w,S,E),s.push(y,E,S)}this.setIndex(s),this.setAttribute("position",new vt(o,3)),this.setAttribute("uv",new vt(a,2)),this.setAttribute("normal",new vt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var De=class n extends Bt{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,h=t/a,d=e/l,f=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let _=g*d-o;for(let M=0;M<c;M++){let v=M*h-s;p.push(v,-_,0),x.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let M=_+c*g,v=_+c*(g+1),w=_+1+c*(g+1),S=_+1+c*g;f.push(M,v,S),f.push(v,w,S)}this.setIndex(f),this.setAttribute("position",new vt(p,3)),this.setAttribute("normal",new vt(x,3)),this.setAttribute("uv",new vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},cr=class n extends Bt{constructor(t=.5,e=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],l=[],c=[],u=[],h=t,d=(e-t)/r,f=new A,p=new rt;for(let x=0;x<=r;x++){for(let m=0;m<=i;m++){let g=s+m/i*o;f.x=h*Math.cos(g),f.y=h*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,u.push(p.x,p.y)}h+=d}for(let x=0;x<r;x++){let m=x*(i+1);for(let g=0;g<i;g++){let _=g+m,M=_,v=_+i+1,w=_+i+2,S=_+1;a.push(M,v,S),a.push(v,w,S)}}this.setIndex(a),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},vs=class n extends Bt{constructor(t=new kn([new rt(0,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],r=[],s=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new vt(r,3)),this.setAttribute("normal",new vt(s,3)),this.setAttribute("uv",new vt(o,2));function c(u){let h=r.length/3,d=u.extractPoints(e),f=d.shape,p=d.holes;Ni.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let _=p[m];Ni.isClockWise(_)===!0&&(p[m]=_.reverse())}let x=Ni.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let _=p[m];f=f.concat(_)}for(let m=0,g=f.length;m<g;m++){let _=f[m];r.push(_.x,_.y,0),s.push(0,0,1),o.push(_.x,_.y)}for(let m=0,g=x.length;m<g;m++){let _=x[m],M=_[0]+h,v=_[1]+h,w=_[2]+h;i.push(M,v,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Gv(e,t)}static fromJSON(t,e){let i=[];for(let r=0,s=t.shapes.length;r<s;r++){let o=e[t.shapes[r]];i.push(o)}return new n(i,t.curveSegments)}};function Gv(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let r=n[e];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t}var te=class n extends Bt{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new A,d=new A,f=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let _=[],M=g/i,v=o+M*a,w=t*Math.cos(v),S=Math.sqrt(t*t-w*w),y=0;g===0&&o===0?y=.5/e:g===i&&l===Math.PI&&(y=-.5/e);for(let E=0;E<=e;E++){let C=E/e,R=r+C*s;h.x=-S*Math.cos(R),h.y=w,h.z=S*Math.sin(R),p.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(C+y,1-M),_.push(c++)}u.push(_)}for(let g=0;g<i;g++)for(let _=0;_<e;_++){let M=u[g][_+1],v=u[g][_],w=u[g+1][_],S=u[g+1][_+1];(g!==0||o>0)&&f.push(M,v,S),(g!==i-1||l<Math.PI)&&f.push(v,w,S)}this.setIndex(f),this.setAttribute("position",new vt(p,3)),this.setAttribute("normal",new vt(x,3)),this.setAttribute("uv",new vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var rn=class n extends Bt{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],u=[],h=[],d=new A,f=new A,p=new A;for(let x=0;x<=i;x++){let m=o+x/i*a;for(let g=0;g<=r;g++){let _=g/r*s;f.x=(t+e*Math.cos(m))*Math.cos(_),f.y=(t+e*Math.cos(m))*Math.sin(_),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),p.subVectors(f,d).normalize(),u.push(p.x,p.y,p.z),h.push(g/r),h.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=r;m++){let g=(r+1)*x+m-1,_=(r+1)*(x-1)+m-1,M=(r+1)*(x-1)+m,v=(r+1)*x+m;l.push(g,_,v),l.push(_,M,v)}this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Ga=class n extends Bt{constructor(t=new Pa(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:r,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new A,l=new A,c=new rt,u=new A,h=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new vt(h,3)),this.setAttribute("normal",new vt(d,3)),this.setAttribute("uv",new vt(f,2));function x(){for(let M=0;M<e;M++)m(M);m(s===!1?e:0),_(),g()}function m(M){u=t.getPointAt(M/e,u);let v=o.normals[M],w=o.binormals[M];for(let S=0;S<=r;S++){let y=S/r*Math.PI*2,E=Math.sin(y),C=-Math.cos(y);l.x=C*v.x+E*w.x,l.y=C*v.y+E*w.y,l.z=C*v.z+E*w.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,h.push(a.x,a.y,a.z)}}function g(){for(let M=1;M<=e;M++)for(let v=1;v<=r;v++){let w=(r+1)*(M-1)+(v-1),S=(r+1)*M+(v-1),y=(r+1)*M+v,E=(r+1)*(M-1)+v;p.push(w,S,E),p.push(S,y,E)}}function _(){for(let M=0;M<=e;M++)for(let v=0;v<=r;v++)c.x=M/e,c.y=v/r,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Nc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Cs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];if(om(r))r.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone();else if(Array.isArray(r))if(om(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();t[e][i]=s}else t[e][i]=r.slice();else t[e][i]=r}}return t}function Dn(n){let t={};for(let e=0;e<n.length;e++){let i=Cs(n[e]);for(let r in i)t[r]=i[r]}return t}function om(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Bv(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function vd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}var ng={clone:Cs,merge:Dn},Hv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hv,this.fragmentShader=kv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cs(t.uniforms),this.uniformsGroups=Bv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let r=t.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=e[r.value]||null;break;case"c":this.uniforms[i].value=new It().setHex(r.value);break;case"v2":this.uniforms[i].value=new rt().fromArray(r.value);break;case"v3":this.uniforms[i].value=new A().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ce().fromArray(r.value);break;case"m3":this.uniforms[i].value=new jt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new le().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Uc=class extends yn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ur=class extends ui{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new It(16777215),this.specular=new It(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ja,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=Wa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ss=class extends ui{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ja,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=Wa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Oc=class extends ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Fc=class extends ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function lo(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function cc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Or=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=e[++i],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Gc=class extends Or{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Df,endingEnd:Df}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Uf:s=t,a=2*e-i;break;case Of:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Uf:o=t,l=2*i-e;break;case Of:o=1,l=i+r[1]-r[0];break;default:o=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(r-e),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,_=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,M=(-1-f)*m+(1.5+f)*x+.5*p,v=f*m-f*x;for(let w=0;w!==a;++w)s[w]=g*o[u+w]+_*o[c+w]+M*o[l+w]+v*o[h+w];return s}},Bc=class extends Or{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(i-e)/(r-e),h=1-u;for(let d=0;d!==a;++d)s[d]=o[c+d]*h+o[l+d]*u;return s}},Hc=class extends Or{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},kc=class extends Or{interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(i-e)/(r-e),x=1-p;for(let m=0;m!==a;++m)s[m]=o[c+m]*x+o[l+m]*p;return s}let d=a*2,f=t-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=f*d+p*2,_=h[g],M=h[g+1],v=t*d+p*2,w=u[v],S=u[v+1],y=Vv(i,e,_,w,r);s[p]=ig(y,x,M,S,m)}return s}};function ig(n,t,e,i,r){let s=1-n;return s*s*s*t+3*s*s*n*e+3*s*n*n*i+n*n*n*r}function zv(n,t,e,i,r){let s=1-n;return 3*s*s*(e-t)+6*s*n*(i-e)+3*n*n*(r-i)}function Vv(n,t,e,i,r){let s=(n-t)/(r-t);for(let o=0;o<8;o++){let a=ig(s,t,e,i,r)-n;if(Math.abs(a)<1e-10)break;let l=zv(s,t,e,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var ri=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=lo(e,this.TimeBufferType),this.values=lo(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:lo(t.times,Array),values:lo(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r),cc(t.settings)&&(i.settings={inTangents:lo(t.settings.inTangents,Array),outTangents:lo(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Bc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new kc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case da:e=this.InterpolantFactoryMethodDiscrete;break;case Mc:e=this.InterpolantFactoryMethodLinear;break;case fc:e=this.InterpolantFactoryMethodSmooth;break;case Nf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Wt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return da;case this.InterpolantFactoryMethodLinear:return Mc;case this.InterpolantFactoryMethodSmooth:return fc;case this.InterpolantFactoryMethodBezier:return Nf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t;cc(this.settings)&&(am(this.settings.inTangents,t),am(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t;cc(this.settings)&&(lm(this.settings.inTangents,t),lm(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Qt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Qt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(r!==void 0&&Iy(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){Qt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===fc,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(r)l=!0;else{let h=a*i,d=h-i,f=h+i;for(let p=0;p!==i;++p){let x=e[h+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[h+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,cc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function am(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function lm(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}ri.prototype.ValueTypeName="";ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=Mc;var Fr=class extends ri{constructor(t,e,i){super(t,e,i)}};Fr.prototype.ValueTypeName="bool";Fr.prototype.ValueBufferType=Array;Fr.prototype.DefaultInterpolation=da;Fr.prototype.InterpolantFactoryMethodLinear=void 0;Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var zc=class extends ri{constructor(t,e,i,r){super(t,e,i,r)}};zc.prototype.ValueTypeName="color";var Vc=class extends ri{constructor(t,e,i,r){super(t,e,i,r)}};Vc.prototype.ValueTypeName="number";var Wc=class extends Or{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(r-e),c=t*a;for(let u=c+a;c!==u;c+=4)En.slerpFlat(s,0,o,c-a,o,c,l);return s}},Ba=class extends ri{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new Wc(this.times,this.values,this.getValueSize(),t)}};Ba.prototype.ValueTypeName="quaternion";Ba.prototype.InterpolantFactoryMethodSmooth=void 0;var Gr=class extends ri{constructor(t,e,i){super(t,e,i)}};Gr.prototype.ValueTypeName="string";Gr.prototype.ValueBufferType=Array;Gr.prototype.DefaultInterpolation=da;Gr.prototype.InterpolantFactoryMethodLinear=void 0;Gr.prototype.InterpolantFactoryMethodSmooth=void 0;var Xc=class extends ri{constructor(t,e,i,r){super(t,e,i,r)}};Xc.prototype.ValueTypeName="vector";var qc=class{constructor(t,e,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rg=new qc,Yc=class{constructor(t){this.manager=t!==void 0?t:rg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Yc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ha=class extends $e{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ka=class extends Ha{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Pf=new le,cm=new A,um=new A,Kc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Dr,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;cm.setFromMatrixPosition(t.matrixWorld),e.position.copy(cm),um.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(um),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,r){Pf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Pf,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;t.coordinateSystem===po||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Pf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},uc=new A,hc=new En,Li=new A,Ms=class extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(uc,hc,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uc,hc,Li.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(uc,hc,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uc,hc,Li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Lr=new A,hm=new rt,fm=new rt,Bn=class extends Ms{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=go*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ca*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return go*2*Math.atan(Math.tan(ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Lr.x,Lr.y).multiplyScalar(-t/Lr.z),Lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Lr.x,Lr.y).multiplyScalar(-t/Lr.z)}getViewSize(t,e){return this.getViewBounds(t,hm,fm),e.subVectors(fm,hm)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ca*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var za=class extends Ms{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,o=i+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},kf=class extends Kc{constructor(){super(new za(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Va=class extends Ha{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new kf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var co=-90,uo=1,bo=class extends $e{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Bn(co,uo,t,e);r.layers=this.layers,this.add(r);let s=new Bn(co,uo,t,e);s.layers=this.layers,this.add(s);let o=new Bn(co,uo,t,e);o.layers=this.layers,this.add(o);let a=new Bn(co,uo,t,e);a.layers=this.layers,this.add(a);let l=new Bn(co,uo,t,e);l.layers=this.layers,this.add(l);let c=new Bn(co,uo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===li)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===po)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Zc=class extends Bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Sd="\\[\\]\\.:\\/",Wv=new RegExp("["+Sd+"]","g"),Md="[^"+Sd+"]",Xv="[^"+Sd.replace("\\.","")+"]",qv=/((?:WC+[\/:])*)/.source.replace("WC",Md),Yv=/(WCOD+)?/.source.replace("WCOD",Xv),Kv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Md),Zv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Md),Jv=new RegExp("^"+qv+Yv+Kv+Zv+"$"),$v=["material","materials","bones","map"],zf=class{constructor(t,e,i){let r=i||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ve=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Wv,"")}static parseTrackName(t){let e=Jv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);$v.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[r];if(o===void 0){let c=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=zf;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var A3=new Float32Array(1);var Vf=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=r,this}};function Ed(n,t,e,i){let r=jv(i);switch(e){case ad:return n*t;case cd:return n*t/r.components*r.byteLength;case nu:return n*t/r.components*r.byteLength;case Hr:return n*t*2/r.components*r.byteLength;case iu:return n*t*2/r.components*r.byteLength;case ld:return n*t*3/r.components*r.byteLength;case di:return n*t*4/r.components*r.byteLength;case ru:return n*t*4/r.components*r.byteLength;case qa:case Ya:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ka:case Za:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ou:case lu:return Math.max(n,16)*Math.max(t,8)/4;case su:case au:return Math.max(n,8)*Math.max(t,8)/2;case cu:case uu:case fu:case du:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case hu:case Ja:case pu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case mu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case gu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case xu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case _u:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case yu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case vu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Su:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Mu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Eu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case bu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Tu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case wu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Au:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ru:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Cu:case Iu:case Pu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Lu:case Nu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case $a:case Du:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jv(n){switch(n){case Kn:case id:return{byteLength:1,components:1};case Ro:case rd:case wi:return{byteLength:2,components:1};case tu:case eu:return{byteLength:2,components:4};case Ti:case Qc:case fi:return{byteLength:4,components:1};case sd:case od:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function wg(){let n=null,t=!1,e=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),e(s,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function rS(n){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<h.length;f++){let p=h[d],x=h[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,p=h.length;f<p;f++){let x=h[f];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var sS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,oS=`#ifdef USE_ALPHAHASH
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
#endif`,aS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,uS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hS=`#ifdef USE_AOMAP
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
#endif`,fS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dS=`#ifdef USE_BATCHING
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
#endif`,pS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_S=`#ifdef USE_IRIDESCENCE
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
#endif`,yS=`#ifdef USE_BUMPMAP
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
#endif`,vS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,SS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,MS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ES=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,TS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,AS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,RS=`#define PI 3.141592653589793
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
} // validated`,CS=`vec3 transformedNormal = objectNormal;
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
#endif`,IS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,PS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,LS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,NS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,DS="gl_FragColor = linearToOutputTexel( gl_FragColor );",US=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,OS=`#ifdef USE_ENVMAP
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
#endif`,FS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,GS=`#ifdef USE_ENVMAP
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
#endif`,BS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,HS=`#ifdef USE_ENVMAP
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
#endif`,kS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,VS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,WS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,XS=`#ifdef USE_GRADIENTMAP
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
}`,qS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,YS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,KS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ZS=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,JS=`#ifdef USE_ENVMAP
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
#endif`,$S=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,QS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,eM=`PhysicalMaterial material;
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
#endif`,nM=`uniform sampler2D dfgLUT;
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
}`,iM=`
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
#endif`,rM=`#if defined( RE_IndirectDiffuse )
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
#endif`,sM=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,oM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,aM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pM=`#if defined( USE_POINTS_UV )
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
#endif`,mM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_M=`#if defined( USE_MORPHCOLORS )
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
#endif`,yM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vM=`#ifdef USE_MORPHTARGETS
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
#endif`,SM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,MM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,EM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,TM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,AM=`#ifdef USE_NORMALMAP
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
#endif`,RM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,CM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,IM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,PM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,LM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,NM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,DM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,UM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,OM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,FM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,GM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,BM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,HM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,VM=`float getShadowMask() {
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
}`,WM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,XM=`#ifdef USE_SKINNING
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
#endif`,qM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,YM=`#ifdef USE_SKINNING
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
#endif`,KM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ZM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,JM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$M=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jM=`#ifdef USE_TRANSMISSION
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
#endif`,QM=`#ifdef USE_TRANSMISSION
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
#endif`,tE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sE=`uniform sampler2D t2D;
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
}`,oE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,aE=`uniform float backgroundBlurriness;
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
}`,lE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uE=`#include <common>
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
}`,hE=`#if DEPTH_PACKING == 3200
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
}`,fE=`#define DISTANCE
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
}`,dE=`#define DISTANCE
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
}`,pE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gE=`uniform float scale;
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
}`,xE=`uniform vec3 diffuse;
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
}`,_E=`#include <common>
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
}`,yE=`uniform vec3 diffuse;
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
}`,vE=`#define LAMBERT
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
}`,SE=`#define LAMBERT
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
}`,ME=`#define MATCAP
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
}`,EE=`#define MATCAP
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
}`,bE=`#define NORMAL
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
}`,TE=`#define NORMAL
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
}`,wE=`#define PHONG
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
}`,AE=`#define PHONG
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
}`,RE=`#define STANDARD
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
}`,CE=`#define STANDARD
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
}`,IE=`#define TOON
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
}`,PE=`#define TOON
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
}`,LE=`uniform float size;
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
}`,NE=`uniform vec3 diffuse;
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
}`,DE=`#include <common>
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
}`,UE=`uniform vec3 color;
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
}`,OE=`uniform float rotation;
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
}`,FE=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:sS,alphahash_pars_fragment:oS,alphamap_fragment:aS,alphamap_pars_fragment:lS,alphatest_fragment:cS,alphatest_pars_fragment:uS,aomap_fragment:hS,aomap_pars_fragment:fS,batching_pars_vertex:dS,batching_vertex:pS,begin_vertex:mS,beginnormal_vertex:gS,bsdfs:xS,iridescence_fragment:_S,bumpmap_pars_fragment:yS,clipping_planes_fragment:vS,clipping_planes_pars_fragment:SS,clipping_planes_pars_vertex:MS,clipping_planes_vertex:ES,color_fragment:bS,color_pars_fragment:TS,color_pars_vertex:wS,color_vertex:AS,common:RS,defaultnormal_vertex:CS,displacementmap_pars_vertex:IS,displacementmap_vertex:PS,emissivemap_fragment:LS,emissivemap_pars_fragment:NS,colorspace_fragment:DS,colorspace_pars_fragment:US,envmap_fragment:OS,envmap_common_pars_fragment:FS,envmap_pars_fragment:GS,envmap_pars_vertex:BS,envmap_physical_pars_fragment:JS,envmap_vertex:HS,fog_vertex:kS,fog_pars_vertex:zS,fog_fragment:VS,fog_pars_fragment:WS,gradientmap_pars_fragment:XS,lightmap_pars_fragment:qS,lights_lambert_fragment:YS,lights_lambert_pars_fragment:KS,lights_pars_begin:ZS,lights_toon_fragment:$S,lights_toon_pars_fragment:jS,lights_phong_fragment:QS,lights_phong_pars_fragment:tM,lights_physical_fragment:eM,lights_physical_pars_fragment:nM,lights_fragment_begin:iM,lights_fragment_maps:rM,lights_fragment_end:sM,lightprobes_pars_fragment:oM,logdepthbuf_fragment:aM,logdepthbuf_pars_fragment:lM,logdepthbuf_pars_vertex:cM,logdepthbuf_vertex:uM,map_fragment:hM,map_pars_fragment:fM,map_particle_fragment:dM,map_particle_pars_fragment:pM,metalnessmap_fragment:mM,metalnessmap_pars_fragment:gM,morphinstance_vertex:xM,morphcolor_vertex:_M,morphnormal_vertex:yM,morphtarget_pars_vertex:vM,morphtarget_vertex:SM,normal_fragment_begin:MM,normal_fragment_maps:EM,normal_pars_fragment:bM,normal_pars_vertex:TM,normal_vertex:wM,normalmap_pars_fragment:AM,clearcoat_normal_fragment_begin:RM,clearcoat_normal_fragment_maps:CM,clearcoat_pars_fragment:IM,iridescence_pars_fragment:PM,opaque_fragment:LM,packing:NM,premultiplied_alpha_fragment:DM,project_vertex:UM,dithering_fragment:OM,dithering_pars_fragment:FM,roughnessmap_fragment:GM,roughnessmap_pars_fragment:BM,shadowmap_pars_fragment:HM,shadowmap_pars_vertex:kM,shadowmap_vertex:zM,shadowmask_pars_fragment:VM,skinbase_vertex:WM,skinning_pars_vertex:XM,skinning_vertex:qM,skinnormal_vertex:YM,specularmap_fragment:KM,specularmap_pars_fragment:ZM,tonemapping_fragment:JM,tonemapping_pars_fragment:$M,transmission_fragment:jM,transmission_pars_fragment:QM,uv_pars_fragment:tE,uv_pars_vertex:eE,uv_vertex:nE,worldpos_vertex:iE,background_vert:rE,background_frag:sE,backgroundCube_vert:oE,backgroundCube_frag:aE,cube_vert:lE,cube_frag:cE,depth_vert:uE,depth_frag:hE,distance_vert:fE,distance_frag:dE,equirect_vert:pE,equirect_frag:mE,linedashed_vert:gE,linedashed_frag:xE,meshbasic_vert:_E,meshbasic_frag:yE,meshlambert_vert:vE,meshlambert_frag:SE,meshmatcap_vert:ME,meshmatcap_frag:EE,meshnormal_vert:bE,meshnormal_frag:TE,meshphong_vert:wE,meshphong_frag:AE,meshphysical_vert:RE,meshphysical_frag:CE,meshtoon_vert:IE,meshtoon_frag:PE,points_vert:LE,points_frag:NE,shadow_vert:DE,shadow_frag:UE,sprite_vert:OE,sprite_frag:FE},Tt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Hi={basic:{uniforms:Dn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:Dn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new It(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:Dn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:Dn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:Dn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new It(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:Dn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:Dn([Tt.points,Tt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:Dn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:Dn([Tt.common,Tt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:Dn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:Dn([Tt.sprite,Tt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:Dn([Tt.common,Tt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:Dn([Tt.lights,Tt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};Hi.physical={uniforms:Dn([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var Ou={r:0,b:0,g:0},GE=new le,Ag=new jt;Ag.set(-1,0,0,0,1,0,0,0,1);function BE(n,t,e,i,r,s){let o=new It(0),a=r===!0?0:1,l,c,u=null,h=0,d=null;function f(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){let v=_.backgroundBlurriness>0;M=t.get(M,v)}return M}function p(_){let M=!1,v=f(_);v===null?m(o,a):v&&v.isColor&&(m(v,1),M=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(_,M){let v=f(M);v&&v.isCubeTexture?(c===void 0&&(c=new ie(new Kt(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:Cs(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,S,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(GE.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ag),c.material.toneMapped=Ee.getTransfer(v.colorSpace)!==Ne,(u!==v||h!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,d=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ie(new De(2,2),new yn({name:"BackgroundMaterial",uniforms:Cs(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:Br,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Ee.getTransfer(v.colorSpace)!==Ne,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,h=v.version,d=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,M){_.getRGB(Ou,vd(n)),e.buffers.color.setClear(Ou.r,Ou.g,Ou.b,M,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,M=1){o.set(_),a=M,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,m(o,a)},render:p,addToRenderList:x,dispose:g}}function HE(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(P,D,G,L,B){let X=!1,H=h(P,L,G,D);s!==H&&(s=H,c(s.object)),X=f(P,L,G,B),X&&p(P,L,G,B),B!==null&&t.update(B,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,v(P,D,G,L),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function u(P){return n.deleteVertexArray(P)}function h(P,D,G,L){let B=L.wireframe===!0,X=i[D.id];X===void 0&&(X={},i[D.id]=X);let H=P.isInstancedMesh===!0?P.id:0,it=X[H];it===void 0&&(it={},X[H]=it);let W=it[G.id];W===void 0&&(W={},it[G.id]=W);let Z=W[B];return Z===void 0&&(Z=d(l()),W[B]=Z),Z}function d(P){let D=[],G=[],L=[];for(let B=0;B<e;B++)D[B]=0,G[B]=0,L[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:G,attributeDivisors:L,object:P,attributes:{},index:null}}function f(P,D,G,L){let B=s.attributes,X=D.attributes,H=0,it=G.getAttributes();for(let W in it)if(it[W].location>=0){let Q=B[W],Et=X[W];if(Et===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(Et=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(Et=P.instanceColor)),Q===void 0||Q.attribute!==Et||Et&&Q.data!==Et.data)return!0;H++}return s.attributesNum!==H||s.index!==L}function p(P,D,G,L){let B={},X=D.attributes,H=0,it=G.getAttributes();for(let W in it)if(it[W].location>=0){let Q=X[W];Q===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(Q=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(Q=P.instanceColor));let Et={};Et.attribute=Q,Q&&Q.data&&(Et.data=Q.data),B[W]=Et,H++}s.attributes=B,s.attributesNum=H,s.index=L}function x(){let P=s.newAttributes;for(let D=0,G=P.length;D<G;D++)P[D]=0}function m(P){g(P,0)}function g(P,D){let G=s.newAttributes,L=s.enabledAttributes,B=s.attributeDivisors;G[P]=1,L[P]===0&&(n.enableVertexAttribArray(P),L[P]=1),B[P]!==D&&(n.vertexAttribDivisor(P,D),B[P]=D)}function _(){let P=s.newAttributes,D=s.enabledAttributes;for(let G=0,L=D.length;G<L;G++)D[G]!==P[G]&&(n.disableVertexAttribArray(G),D[G]=0)}function M(P,D,G,L,B,X,H){H===!0?n.vertexAttribIPointer(P,D,G,B,X):n.vertexAttribPointer(P,D,G,L,B,X)}function v(P,D,G,L){x();let B=L.attributes,X=G.getAttributes(),H=D.defaultAttributeValues;for(let it in X){let W=X[it];if(W.location>=0){let Z=B[it];if(Z===void 0&&(it==="instanceMatrix"&&P.instanceMatrix&&(Z=P.instanceMatrix),it==="instanceColor"&&P.instanceColor&&(Z=P.instanceColor)),Z!==void 0){let Q=Z.normalized,Et=Z.itemSize,Lt=t.get(Z);if(Lt===void 0)continue;let Y=Lt.buffer,gt=Lt.type,At=Lt.bytesPerElement,zt=gt===n.INT||gt===n.UNSIGNED_INT||Z.gpuType===Qc;if(Z.isInterleavedBufferAttribute){let St=Z.data,Xt=St.isInterleavedBuffer===!0?St.stride:St.itemSize,Le=Z.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let Vt=0;Vt<W.locationSize;Vt++)g(W.location+Vt,St.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Vt=0;Vt<W.locationSize;Vt++)m(W.location+Vt);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Vt=0;Vt<W.locationSize;Vt++)M(W.location+Vt,Et/W.locationSize,gt,Q,Xt*At,(Le+Et/W.locationSize*Vt)*At,zt)}else{if(Z.isInstancedBufferAttribute){for(let St=0;St<W.locationSize;St++)g(W.location+St,Z.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let St=0;St<W.locationSize;St++)m(W.location+St);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let St=0;St<W.locationSize;St++)M(W.location+St,Et/W.locationSize,gt,Q,Et*At,Et/W.locationSize*St*At,zt)}}else if(H!==void 0){let Q=H[it];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv(W.location,Q);break;case 3:n.vertexAttrib3fv(W.location,Q);break;case 4:n.vertexAttrib4fv(W.location,Q);break;default:n.vertexAttrib1fv(W.location,Q)}}}}_()}function w(){C();for(let P in i){let D=i[P];for(let G in D){let L=D[G];for(let B in L){let X=L[B];for(let H in X)u(X[H].object),delete X[H];delete L[B]}}delete i[P]}}function S(P){if(i[P.id]===void 0)return;let D=i[P.id];for(let G in D){let L=D[G];for(let B in L){let X=L[B];for(let H in X)u(X[H].object),delete X[H];delete L[B]}}delete i[P.id]}function y(P){for(let D in i){let G=i[D];for(let L in G){let B=G[L];if(B[P.id]===void 0)continue;let X=B[P.id];for(let H in X)u(X[H].object),delete X[H];delete B[P.id]}}}function E(P){for(let D in i){let G=i[D],L=P.isInstancedMesh===!0?P.id:0,B=G[L];if(B!==void 0){for(let X in B){let H=B[X];for(let it in H)u(H[it].object),delete H[it];delete B[X]}delete G[L],Object.keys(G).length===0&&delete i[D]}}}function C(){R(),o=!0,s!==r&&(s=r,c(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:E,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function kE(n,t,e){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];e.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function zE(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(y){return!(y!==di&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let E=y===wi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Kn&&y!==fi&&!E&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Wt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:v,maxSamples:w,samples:S}}function VE(n){let t=this,e=null,i=0,r=!1,s=!1,o=new Ei,a=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||r;return r=d,i=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,g=n.get(h);if(!r||p===null||p.length===0||s&&!m)s?u(null):c();else{let _=s?0:i,M=_*4,v=g.clippingState||null;l.value=v,v=u(p,d,M,f);for(let w=0;w!==M;++w)v[w]=e[w];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,d,f,p){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,v=f;M!==x;++M,v+=4)o.copy(h[M]).applyMatrix4(_,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var el=class extends bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Ta(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Kt(5,5,5),s=new yn({name:"CubemapFromEquirect",uniforms:Cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:bs});s.uniforms.tEquirect.value=e;let o=new ie(r,s),a=e.minFilter;return e.minFilter===hr&&(e.minFilter=_n),new bo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}},sg=256,WE=3,XE=20,Rg=256,Cg=16,qE=3,YE=new A,KE=new It,Gu=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new bo(1,10,null),this._boxMesh=new ie(new Kt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,r=100,s={}){let{size:o=256,position:a=YE}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(KE));let m=new bo(i,r,u);return m.position.copy(a),m.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ag(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(sg,gd(t))}_fromTexture(t,e){t.mapping===As||t.mapping===Ao?this._setSize(t.image.length===0?sg:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=og(t,!1,!1),i=Math.log2(t)-WE;for(let r=0;r<=i;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=og(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===As||t.mapping===Ao?(this._cubemapMaterial===null&&(this._cubemapMaterial=lg()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ag()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ZE(),this._integrationMaterial=JE());let e=this._cubeSize,i=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Cg);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-qE)s.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Rg*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=$E());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(t,0,i),r.envMap.value=t.texture,this._renderCube(s,0,i)}};function og(n,t,e){return new el(n,{minFilter:hr,generateMipmaps:t,type:wi,colorSpace:pa,depthBuffer:e})}function nl(n,t,e){return new yn({name:n,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:wn,blending:bs,depthTest:!1,depthWrite:!1})}function ZE(){return nl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rg}u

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
	`)}function JE(){return nl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cg}},`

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
	`)}function $E(){return nl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${XE}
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
	`)}function ag(){return nl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function lg(){return nl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function jE(n){let t=new WeakMap,e=new WeakMap,i=null;function r(d,f=!1){return d==null?null:f?o(d):s(d)}function s(d){if(d&&d.isTexture){let f=d.mapping;if(f===Jc||f===$c)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new el(p.height);return x.fromEquirectangularTexture(n,d),t.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Jc||f===$c,x=f===As||f===Ao;if(p||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Gu(n)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return p&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new Gu(n)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,f){return f===Jc?d.mapping=As:f===$c&&(d.mapping=Ao),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function QE(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r=n.getExtension(i);return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&la("WebGLRenderer: "+i+" extension not supported."),r}}}function tb(n,t,e,i){let r={},s=new WeakMap,o=new FinalizationRegistry(p=>delete r[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete r[p.id],o.unregister(p);let x=s.get(p);x&&(t.remove(x),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return r[x.id]!==void 0||(x.addEventListener("dispose",a),r[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)t.update(x[m],n.ARRAY_BUFFER)}function h(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=x!==null?x.array.length:m.array.length/3-1,M=m.count>=65535?Sa:fs,v=new M(Math.ceil(_/3)*6,1),w=v.array;if(x!==null){let y=x.array;g=x.version;for(let E=0,C=0;E<_;E+=3){let R=y[E+0],P=y[E+1],D=y[E+2];w[C++]=R,w[C++]=P,w[C++]=P,w[C++]=D,w[C++]=D,w[C++]=R}}else{g=m.version;for(let y=0,E=0;y<_;y+=3){let C=y+0,R=y+1,P=y+2;w[E++]=C,w[E++]=R,w[E++]=R,w[E++]=P,w[E++]=P,w[E++]=C}}v.version=g;let S=s.get(p);S&&t.remove(S),s.set(p,v)}function d(p){let x=s.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&h(p)}else h(p);return s.get(p)}function f(){for(let p in r){let x=r[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function eb(n,t,e){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,d){n.drawElements(i,d,s,h*o),e.update(d,i,1)}function c(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,s,h*o,f),e.update(d,i,f))}function u(h,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,h,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];e.update(x,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function nb(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:Qt("WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function ib(n,t,e){let i=new WeakMap,r=new Ce;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let C=function(){y.dispose(),i.delete(a),a.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let v=a.attributes.position.count*M,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*w*4*h),y=new _a(S,v,w,h);y.type=fi,y.needsUpdate=!0;let E=M*4;for(let R=0;R<h;R++){let P=m[R],D=g[R],G=_[R],L=v*w*4*R;for(let B=0;B<P.count;B++){let X=B*E;f===!0&&(r.fromBufferAttribute(P,B),S[L+X+0]=r.x,S[L+X+1]=r.y,S[L+X+2]=r.z,S[L+X+3]=0),p===!0&&(r.fromBufferAttribute(D,B),S[L+X+4]=r.x,S[L+X+5]=r.y,S[L+X+6]=r.z,S[L+X+7]=0),x===!0&&(r.fromBufferAttribute(G,B),S[L+X+8]=r.x,S[L+X+9]=r.y,S[L+X+10]=r.z,S[L+X+11]=G.itemSize===4?r.w:1)}}d={count:h,texture:y,size:new rt(v,w)},i.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function rb(n,t,e,i,r){let s=new WeakMap;function o(c){let u=r.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==u&&(t.update(d),s.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return d}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var sb={[Zf]:"LINEAR_TONE_MAPPING",[Jf]:"REINHARD_TONE_MAPPING",[$f]:"CINEON_TONE_MAPPING",[jf]:"ACES_FILMIC_TONE_MAPPING",[td]:"AGX_TONE_MAPPING",[ed]:"NEUTRAL_TONE_MAPPING",[Qf]:"CUSTOM_TONE_MAPPING"};function ob(n,t,e,i,r,s){let o=new bn(t,e,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Bt;u.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new vt([0,2,0,0,2,0],2));let h=new Uc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ie(u,h),f=new za(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,_=null,M=[],v=!1;this.setSize=function(w,S){o.setSize(w,S),a!==null&&a.setSize(w,S),l!==null&&l.setSize(w,S);for(let y=0;y<M.length;y++){let E=M[y];E.setSize&&E.setSize(w,S)}},this.setEffects=function(w){M=w,v=M.length>0&&M[0].isRenderPass===!0;let S=o.width,y=o.height;M.length>0&&a===null&&(a=new bn(S,y,{type:wi,depthBuffer:!1,stencilBuffer:!1}),l=new bn(S,y,{type:wi,depthBuffer:!1,stencilBuffer:!1}));let E=r===!0&&M.some(C=>C.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new ar(S,y),s===!0&&(c.format=fr,c.type=Rs)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let C=0;C<M.length;C++){let R=M[C];R.setSize&&R.setSize(S,y),E&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(w,S){if(m||w.toneMapping===Fi&&M.length===0)return!1;if(_=S,S!==null){let y=S.width,E=S.height;(o.width!==y||o.height!==E)&&this.setSize(y,E)}return v===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=Fi,!0},this.hasRenderPass=function(){return v},this.end=function(w,S){w.toneMapping=g,m=!0;let y=o,E=a;for(let C=0;C<M.length;C++){let R=M[C];R.enabled!==!1&&(R.render(w,E,y,S),R.needsSwap!==!1&&(y=E,E=E===a?l:a))}if(p!==w.outputColorSpace||x!==w.toneMapping){p=w.outputColorSpace,x=w.toneMapping,h.defines={},Ee.getTransfer(p)===Ne&&(h.defines.SRGB_TRANSFER="");let C=sb[x];C&&(h.defines[C]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=y.texture,w.setRenderTarget(_),w.render(d,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Ig=new Hn,Pg=new ar(1,1),Lg=new wa(1),Ng=new _a,Dg=new Tc,Ug=new Ta,cg=[],ug=[],hg=new Float32Array(16),fg=new Float32Array(9),dg=new Float32Array(4);function Io(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=cg[r];if(s===void 0&&(s=new Float32Array(r),cg[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function cn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function un(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Hu(n,t){let e=ug[t];e===void 0&&(e=new Int32Array(t),ug[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function ab(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function lb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;n.uniform2fv(this.addr,t),un(e,t)}}function cb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;n.uniform3fv(this.addr,t),un(e,t)}}function ub(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;n.uniform4fv(this.addr,t),un(e,t)}}function hb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(cn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),un(e,t)}else{if(cn(e,i))return;dg.set(i),n.uniformMatrix2fv(this.addr,!1,dg),un(e,i)}}function fb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(cn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),un(e,t)}else{if(cn(e,i))return;fg.set(i),n.uniformMatrix3fv(this.addr,!1,fg),un(e,i)}}function db(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(cn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),un(e,t)}else{if(cn(e,i))return;hg.set(i),n.uniformMatrix4fv(this.addr,!1,hg),un(e,i)}}function pb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function mb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;n.uniform2iv(this.addr,t),un(e,t)}}function gb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;n.uniform3iv(this.addr,t),un(e,t)}}function xb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;n.uniform4iv(this.addr,t),un(e,t)}}function _b(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function yb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;n.uniform2uiv(this.addr,t),un(e,t)}}function vb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;n.uniform3uiv(this.addr,t),un(e,t)}}function Sb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;n.uniform4uiv(this.addr,t),un(e,t)}}function ku(n){return n.version===0&&(n.compareFunction=fd,n.needsUpdate=!0),n}function Mb(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=ku(Pg):s=Ig,e.setTexture2D(t||s,r)}function Eb(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||Dg,r)}function bb(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=ku(Lg):s=Ug,e.setTextureCube(t||s,r)}function Tb(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||Ng,r)}function wb(n){switch(n){case 5126:return ab;case 35664:return lb;case 35665:return cb;case 35666:return ub;case 35674:return hb;case 35675:return fb;case 35676:return db;case 5124:case 35670:return pb;case 35667:case 35671:return mb;case 35668:case 35672:return gb;case 35669:case 35673:return xb;case 5125:return _b;case 36294:return yb;case 36295:return vb;case 36296:return Sb;case 35678:case 36198:case 36298:case 36306:case 35682:return Mb;case 35679:case 36299:case 36307:return Eb;case 35680:case 36300:case 36308:case 36293:return bb;case 36289:case 36303:case 36311:case 36292:return Tb}}function Ab(n,t){n.uniform1fv(this.addr,t)}function Rb(n,t){let e=Io(t,this.size,2);n.uniform2fv(this.addr,e)}function Cb(n,t){let e=Io(t,this.size,3);n.uniform3fv(this.addr,e)}function Ib(n,t){let e=Io(t,this.size,4);n.uniform4fv(this.addr,e)}function Pb(n,t){let e=Io(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Lb(n,t){let e=Io(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Nb(n,t){let e=Io(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Db(n,t){n.uniform1iv(this.addr,t)}function Ub(n,t){n.uniform2iv(this.addr,t)}function Ob(n,t){n.uniform3iv(this.addr,t)}function Fb(n,t){n.uniform4iv(this.addr,t)}function Gb(n,t){n.uniform1uiv(this.addr,t)}function Bb(n,t){n.uniform2uiv(this.addr,t)}function Hb(n,t){n.uniform3uiv(this.addr,t)}function kb(n,t){n.uniform4uiv(this.addr,t)}function zb(n,t,e){let i=this.cache,r=t.length,s=Hu(e,r);cn(i,s)||(n.uniform1iv(this.addr,s),un(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=ku(Pg):o=Ig;for(let a=0;a!==r;++a)e.setTexture2D(t[a]||o,s[a])}function Vb(n,t,e){let i=this.cache,r=t.length,s=Hu(e,r);cn(i,s)||(n.uniform1iv(this.addr,s),un(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Dg,s[o])}function Wb(n,t,e){let i=this.cache,r=t.length,s=Hu(e,r);cn(i,s)||(n.uniform1iv(this.addr,s),un(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=ku(Lg):o=Ug;for(let a=0;a!==r;++a)e.setTextureCube(t[a]||o,s[a])}function Xb(n,t,e){let i=this.cache,r=t.length,s=Hu(e,r);cn(i,s)||(n.uniform1iv(this.addr,s),un(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Ng,s[o])}function qb(n){switch(n){case 5126:return Ab;case 35664:return Rb;case 35665:return Cb;case 35666:return Ib;case 35674:return Pb;case 35675:return Lb;case 35676:return Nb;case 5124:case 35670:return Db;case 35667:case 35671:return Ub;case 35668:case 35672:return Ob;case 35669:case 35673:return Fb;case 5125:return Gb;case 36294:return Bb;case 36295:return Hb;case 36296:return kb;case 35678:case 36198:case 36298:case 36306:case 35682:return zb;case 35679:case 36299:case 36307:return Vb;case 35680:case 36300:case 36308:case 36293:return Wb;case 36289:case 36303:case 36311:case 36292:return Xb}}var wd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=wb(e.type)}},Ad=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=qb(e.type)}},Rd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],i)}}},bd=/(\w+)(\])?(\[|\.)?/g;function pg(n,t){n.seq.push(t),n.map[t.id]=t}function Yb(n,t,e){let i=n.name,r=i.length;for(bd.lastIndex=0;;){let s=bd.exec(i),o=bd.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){pg(e,c===void 0?new wd(a,n,t):new Ad(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new Rd(a),pg(e,h)),e=h}}}var Co=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Yb(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&i.push(o)}return i}};function mg(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Kb=37297,Zb=0;function Jb(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var gg=new jt;function $b(n){Ee._getMatrix(gg,Ee.workingColorSpace,n);let t=`mat3( ${gg.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(n)){case ma:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function xg(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Jb(n.getShaderSource(t),a)}else return s}function jb(n,t){let e=$b(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Qb={[Zf]:"Linear",[Jf]:"Reinhard",[$f]:"Cineon",[jf]:"ACESFilmic",[td]:"AgX",[ed]:"Neutral",[Qf]:"Custom"};function tT(n,t){let e=Qb[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fu=new A;function eT(){Ee.getLuminanceCoefficients(Fu);let n=Fu.x.toFixed(4),t=Fu.y.toFixed(4),e=Fu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nT(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tl).join(`
`)}function iT(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function rT(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function tl(n){return n!==""}function _g(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function yg(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var sT=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cd(n){return n.replace(sT,oT)}function oT(n,t){let e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Cd(e)}var aT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vg(n){return n.replace(aT,lT)}function lT(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Sg(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var cT={[Es]:"SHADOWMAP_TYPE_PCF",[To]:"SHADOWMAP_TYPE_VSM"};function uT(n){return cT[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var hT={[Ao]:"ENVMAP_MODE_REFRACTION"};function fT(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":hT[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var dT={[Wa]:"ENVMAP_BLENDING_MULTIPLY",[Dm]:"ENVMAP_BLENDING_MIX",[Um]:"ENVMAP_BLENDING_ADD"};function pT(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":dT[n.combine]||"ENVMAP_BLENDING_NONE"}function mT(n,t,e,i){let r=n.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=uT(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=fT(e),h=pT(e),d=nT(e),f=iT(s),p=r.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(tl).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(tl).join(`
`),m.length>0&&(m+=`
`)):(x=[Sg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tl).join(`
`),m=[Sg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fi?"#define TONE_MAPPING":"",e.toneMapping!==Fi?fe.tonemapping_pars_fragment:"",e.toneMapping!==Fi?tT("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,jb("linearToOutputTexel",e.outputColorSpace),eT(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(tl).join(`
`)),o=Cd(o),o=_g(o,e),o=yg(o,e),a=Cd(a),a=_g(a,e),a=yg(a,e),o=vg(o),a=vg(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===pd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+x+o,M=g+m+a,v=mg(r,r.VERTEX_SHADER,_),w=mg(r,r.FRAGMENT_SHADER,M);r.attachShader(p,v),r.attachShader(p,w),e.index0AttributeName!==void 0?r.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function S(R){if(n.debug.checkShaderErrors){let P=r.getProgramInfoLog(p)||"",D=r.getShaderInfoLog(v)||"",G=r.getShaderInfoLog(w)||"",L=P.trim(),B=D.trim(),X=G.trim(),H=!0,it=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,v,w);else{let W=xg(r,v,"vertex"),Z=xg(r,w,"fragment");Qt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+W+`
`+Z)}else L!==""?Wt("WebGLProgram: Program Info Log:",L):(B===""||X==="")&&(it=!1);it&&(R.diagnostics={runnable:H,programLog:L,vertexShader:{log:B,prefix:x},fragmentShader:{log:X,prefix:m}})}r.deleteShader(v),r.deleteShader(w),y=new Co(r,p),E=rT(r,p)}let y;this.getUniforms=function(){return y===void 0&&S(this),y};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(p,Kb)),C},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zb++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=w,this}var gT=0,Id=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Pd(t),e.set(t,i)),i}},Pd=class{constructor(t){this.id=gT++,this.code=t,this.usedTimes=0}};function xT(n){return n===Hr||n===Ja||n===$a}function _T(n,t,e,i,r,s){let o=new ya,a=new Id,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,E,C,R,P,D){let G=R.fog,L=P.geometry,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,X=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,H=t.get(y.envMap||B,X),it=d[y.type],W=i.precision;y.precision!==null&&(W=i.getMaxPrecision(y.precision),W!==y.precision&&Wt("WebGLProgram.getParameters:",y.precision,"not supported, using",W,"instead."));let Z=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Q=Z!==void 0?Z.length:0,Et=0;L.morphAttributes.position!==void 0&&(Et=1),L.morphAttributes.normal!==void 0&&(Et=2),L.morphAttributes.color!==void 0&&(Et=3);let Lt,Y,gt,At;if(it){let bt=Hi[it];Lt=bt.vertexShader,Y=bt.fragmentShader}else{Lt=y.vertexShader,Y=y.fragmentShader;let bt=a.getVertexShaderStage(y),Ue=a.getFragmentShaderStage(y);a.update(y,bt,Ue),gt=bt.id,At=Ue.id}let zt=n.getRenderTarget(),St=n.state.buffers.depth.getReversed(),Xt=P.isInstancedMesh===!0,Le=P.isBatchedMesh===!0,Vt=!!y.map,ne=!!y.matcap,xe=!!H,nt=xe&&H.isPMREMTexture===!0,ft=!!y.aoMap,ct=!!y.lightMap,Rt=!!y.bumpMap&&y.wireframe===!1,Mt=!!y.normalMap,ae=!!y.displacementMap,Ft=!!y.emissiveMap,_e=!!y.metalnessMap,ve=!!y.roughnessMap,Ae=y.anisotropy>0,O=y.clearcoat>0,tn=y.diffuseRoughness>0,me=y.dispersion>0,Oe=y.retroreflectivity>0,xt=y.iridescence>0,Je=y.sheen>0,Jt=y.transmission>0,ee=Ae&&!!y.anisotropyMap,I=O&&!!y.clearcoatMap,b=O&&!!y.clearcoatNormalMap,z=O&&!!y.clearcoatRoughnessMap,ot=tn&&!!y.diffuseRoughnessMap,et=xt&&!!y.iridescenceMap,ut=xt&&!!y.iridescenceThicknessMap,_t=Je&&!!y.sheenColorMap,$=Je&&!!y.sheenRoughnessMap,j=!!y.specularMap,dt=!!y.specularColorMap,N=!!y.specularIntensityMap,tt=Jt&&!!y.transmissionMap,K=Jt&&!!y.thicknessMap,pt=!!y.gradientMap,lt=!!y.alphaMap,ht=y.alphaTest>0,Gt=!!y.alphaHash,he=!!y.extensions,at=Fi;y.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(at=n.toneMapping);let Yt=nt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,ce={shaderID:it,shaderType:y.type,shaderName:y.name,vertexShader:Lt,fragmentShader:Y,defines:y.defines,customVertexShaderID:gt,customFragmentShaderID:At,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:W,batching:Le,batchingColor:Le&&P._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&P.instanceColor!==null,instancingMorph:Xt&&P.morphTexture!==null,outputColorSpace:zt===null?n.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:Ee.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Vt,matcap:ne,envMap:xe,envMapMode:xe&&H.mapping,envMapPMREM:nt,envMapMaxLod:nt?Yt.length-1:null,envMapSize:nt?Yt[0].width:null,aoMap:ft,lightMap:ct,bumpMap:Rt,normalMap:Mt,displacementMap:ae,emissiveMap:Ft,normalMapObjectSpace:Mt&&y.normalMapType===Bm,normalMapTangentSpace:Mt&&y.normalMapType===ja,packedNormalMap:Mt&&y.normalMapType===ja&&xT(y.normalMap.format),metalnessMap:_e,roughnessMap:ve,anisotropy:Ae,anisotropyMap:ee,clearcoat:O,clearcoatMap:I,clearcoatNormalMap:b,clearcoatRoughnessMap:z,diffuseRoughness:tn,diffuseRoughnessMap:ot,dispersion:me,retroreflection:Oe,iridescence:xt,iridescenceMap:et,iridescenceThicknessMap:ut,sheen:Je,sheenColorMap:_t,sheenRoughnessMap:$,specularMap:j,specularColorMap:dt,specularIntensityMap:N,transmission:Jt,transmissionMap:tt,thicknessMap:K,gradientMap:pt,opaque:y.transparent===!1&&y.blending===wo&&y.alphaToCoverage===!1,alphaMap:lt,alphaTest:ht,alphaHash:Gt,combine:y.combine,mapUv:Vt&&f(y.map.channel),aoMapUv:ft&&f(y.aoMap.channel),lightMapUv:ct&&f(y.lightMap.channel),bumpMapUv:Rt&&f(y.bumpMap.channel),normalMapUv:Mt&&f(y.normalMap.channel),displacementMapUv:ae&&f(y.displacementMap.channel),emissiveMapUv:Ft&&f(y.emissiveMap.channel),metalnessMapUv:_e&&f(y.metalnessMap.channel),roughnessMapUv:ve&&f(y.roughnessMap.channel),anisotropyMapUv:ee&&f(y.anisotropyMap.channel),clearcoatMapUv:I&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:et&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(y.sheenRoughnessMap.channel),specularMapUv:j&&f(y.specularMap.channel),specularColorMapUv:dt&&f(y.specularColorMap.channel),specularIntensityMapUv:N&&f(y.specularIntensityMap.channel),transmissionMapUv:tt&&f(y.transmissionMap.channel),thicknessMapUv:K&&f(y.thicknessMap.channel),alphaMapUv:lt&&f(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Mt||Ae),vertexNormals:!!L.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!L.attributes.uv&&(Vt||lt),fog:!!G,useFog:y.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||L.attributes.normal===void 0&&Mt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:St,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:Et,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:D.filter(bt=>bt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:at,decodeVideoTexture:Vt&&y.map.isVideoTexture===!0&&Ee.getTransfer(y.map.colorSpace)===Ne,decodeVideoTextureEmissive:Ft&&y.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(y.emissiveMap.colorSpace)===Ne,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ye,flipSided:y.side===wn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:he&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&y.extensions.multiDraw===!0||Le)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ce.vertexUv1s=l.has(1),ce.vertexUv2s=l.has(2),ce.vertexUv3s=l.has(3),l.clear(),ce}function x(y){let E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(let C in y.defines)E.push(C),E.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(m(E,y),g(E,y),E.push(n.outputColorSpace)),E.push(y.customProgramCacheKey),E.join()}function m(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapPMREM),y.push(E.envMapMaxLod),y.push(E.envMapSize),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.diffuseRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.numSunLights),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numSunLightShadows),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbes),y.push(E.numLightProbeGrids),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function g(y,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function _(y){let E=d[y.type],C;if(E){let R=Hi[E];C=ng.clone(R.uniforms)}else C=y.uniforms;return C}function M(y,E){let C=u.get(E);return C!==void 0?++C.usedTimes:(C=new mT(n,E,y,r),c.push(C),u.set(E,C)),C}function v(y){if(--y.usedTimes===0){let E=c.indexOf(y);c[E]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function w(y){a.remove(y)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:M,releaseProgram:v,releaseShaderCache:w,programs:c,dispose:S}}function yT(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function vT(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Mg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Eg(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,x,m,g){let _=n[t];return _===void 0?(_={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},n[t]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=p,_.materialVariant=o(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=m,_.group=g),t++,_}function l(d,f,p,x,m,g,_){_.reversedDepth===!0&&(m=-m);let M=a(d,f,p,x,m,g);p.transmission>0?i.push(M):p.transparent===!0?r.push(M):e.push(M)}function c(d,f,p,x,m,g){let _=a(d,f,p,x,m,g);p.transmission>0?i.unshift(_):p.transparent===!0?r.unshift(_):e.unshift(_)}function u(d,f){e.length>1&&e.sort(d||vT),i.length>1&&i.sort(f||Mg),r.length>1&&r.sort(f||Mg)}function h(){for(let d=t,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:h,sort:u}}function ST(){let n=new WeakMap;function t(i,r){let s=n.get(i),o;return s===void 0?(o=new Eg,n.set(i,[o])):r>=s.length?(o=new Eg,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function MT(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new A,color:new It};break;case"SpotLight":e={position:new A,direction:new A,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new A,halfWidth:new A,halfHeight:new A};break}return n[t.id]=e,e}}}function ET(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var bT=0;function TT(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function wT(n){let t=new MT,e=ET(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new A);let r=new A,s=new le,o=new le;function a(c){let u=0,h=0,d=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,_=0,M=0,v=0,w=0,S=0,y=0,E=0,C=0,R=0;c.sort(TT);for(let D=0,G=c.length;D<G;D++){let L=c[D],B=L.color,X=L.intensity,H=L.distance,it=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Hr?it=L.shadow.map.texture:it=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=B.r*X,h+=B.g*X,d+=B.b*X;else if(L.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(L.sh.coefficients[W],X);R++}else if(L.isSunLight){let W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Z=L.shadow,Q=e.get(L);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[p]=Q,i.sunShadowMap[p]=it;let Et=Z.getViewportCount();for(let Lt=0;Lt<Et;Lt++)i.sunShadowMatrix[x+Lt]=Z.getMatrix(Lt),i.sunShadowCascade[x+Lt]=Z._cascadeData[Lt];x+=Et,p++}i.sun[f]=W,f++}else if(L.isDirectionalLight){let W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Z=L.shadow,Q=e.get(L);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,i.directionalShadow[m]=Q,i.directionalShadowMap[m]=it,i.directionalShadowMatrix[m]=L.shadow.matrix,w++}i.directional[m]=W,m++}else if(L.isSpotLight){let W=t.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(B).multiplyScalar(X),W.distance=H,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,i.spot[_]=W;let Z=L.shadow;if(L.map&&(i.spotLightMap[E]=L.map,E++,Z.updateMatrices(L),L.castShadow&&C++),i.spotLightMatrix[_]=Z.matrix,L.castShadow){let Q=e.get(L);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,i.spotShadow[_]=Q,i.spotShadowMap[_]=it,y++}_++}else if(L.isRectAreaLight){let W=t.get(L);W.color.copy(B).multiplyScalar(X),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),i.rectArea[M]=W,M++}else if(L.isPointLight){let W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){let Z=L.shadow,Q=e.get(L);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,Q.shadowCameraNear=Z.camera.near,Q.shadowCameraFar=Z.camera.far,i.pointShadow[g]=Q,i.pointShadowMap[g]=it,i.pointShadowMatrix[g]=L.shadow.matrix,S++}i.point[g]=W,g++}else if(L.isHemisphereLight){let W=t.get(L);W.skyColor.copy(L.color).multiplyScalar(X),W.groundColor.copy(L.groundColor).multiplyScalar(X),i.hemi[v]=W,v++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let P=i.hash;(P.sunLength!==f||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==M||P.hemiLength!==v||P.numSunShadows!==p||P.numDirectionalShadows!==w||P.numPointShadows!==S||P.numSpotShadows!==y||P.numSpotMaps!==E||P.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=m,i.spot.length=_,i.rectArea.length=M,i.point.length=g,i.hemi.length=v,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+E-C,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=R,P.sunLength=f,P.directionalLength=m,P.pointLength=g,P.spotLength=_,P.rectAreaLength=M,P.hemiLength=v,P.numSunShadows=p,P.numDirectionalShadows=w,P.numPointShadows=S,P.numSpotShadows=y,P.numSpotMaps=E,P.numLightProbes=R,i.version=bT++)}function l(c,u){let h=0,d=0,f=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let v=c[_];if(v.isSunLight){let w=i.sun[h];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(g),h++}else if(v.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(g),d++}else if(v.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),o.identity(),s.copy(v.matrixWorld),s.premultiply(g),o.extractRotation(s),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function bg(n){let t=new wT(n),e=[],i=[],r=[];function s(h){u.camera=h,e.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):e.push(h)}function a(h){i.push(h)}function l(){t.setup(e),r.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function AT(n){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new bg(n),t.set(r,[a])):s>=o.length?(a=new bg(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var RT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,CT=`uniform sampler2D shadow_pass;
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
}`,IT=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],PT=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],Tg=new le,Qa=new A,Td=new A;function LT(n,t,e){let i=new Dr,r=new rt,s=new rt,o=new Ce,a=new Oc,l=new Fc,c={},u=e.maxTextureSize,h={[Br]:wn,[wn]:Br,[ye]:ye},d=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:RT,fragmentShader:CT}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Bt;p.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ie(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Es;let g=this.type;this.render=function(S,y,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===mm&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Es);let C=n.getRenderTarget(),R=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),D=n.state;D.setBlending(bs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let G=g!==this.type;G&&y.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(B=>B.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,B=S.length;L<B;L++){let X=S[L],H=X.shadow;if(H===void 0){Wt("WebGLShadowMap:",X,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let it=H.getFrameExtents();r.multiply(it),s.copy(H.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/it.x),r.x=s.x*it.x,H.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/it.y),r.y=s.y*it.y,H.mapSize.y=s.y));let W=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=W,H.map===null||G===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===To){if(X.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new bn(r.x,r.y,{format:Hr,type:wi,minFilter:_n,magFilter:_n,generateMipmaps:!1}),H.map.texture.name=X.name+".shadowMap",H.map.depthTexture=new ar(r.x,r.y,fi),H.map.depthTexture.name=X.name+".shadowMapDepth",H.map.depthTexture.format=rr,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=xn,H.map.depthTexture.magFilter=xn}else X.isPointLight?(H.map=new el(r.x),H.map.depthTexture=new wa(r.x,Ti)):(H.map=new bn(r.x,r.y),H.map.depthTexture=new ar(r.x,r.y,Ti)),H.map.depthTexture.name=X.name+".shadowMap",H.map.depthTexture.format=rr,this.type===Es?(H.map.depthTexture.compareFunction=W?hd:ud,H.map.depthTexture.minFilter=_n,H.map.depthTexture.magFilter=_n):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=xn,H.map.depthTexture.magFilter=xn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==r.x||H.map.height!==r.y)&&H.map.setSize(r.x,r.y);let Z=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();X.isPointLight!==!0&&H.updateMatrices(X,E);let Q=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:E.layers;for(let Et=0;Et<Z;Et++){let Lt=H.getCamera(Et);if(X.isPointLight){let Y=H.camera,gt=H.matrix,At=X.distance||Y.far;At!==Y.far&&(Y.far=At,Y.updateProjectionMatrix()),Qa.setFromMatrixPosition(X.matrixWorld),Y.position.copy(Qa),Td.copy(Y.position),Td.add(IT[Et]),Y.up.copy(PT[Et]),Y.lookAt(Td),Y.updateMatrixWorld(),gt.makeTranslation(-Qa.x,-Qa.y,-Qa.z),Tg.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Tg,Y.coordinateSystem,Y.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,Et),n.clear();else{Et===0&&(n.setRenderTarget(H.map),n.clear());let Y=H.getViewport(Et);o.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),D.viewport(o)}i=H.getFrustum(Et),v(y,E,Lt,X,Q,this.type)}H.isPointLightShadow!==!0&&this.type===To&&_(H,E),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(C,R,P)};function _(S,y){let E=t.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new bn(r.x,r.y,{format:Hr,type:wi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(y,null,E,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(y,null,E,f,x,null)}function M(S,y,E,C){let R=null,P=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)R=P;else if(R=E.isPointLight===!0?l:a,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let D=R.uuid,G=y.uuid,L=c[D];L===void 0&&(L={},c[D]=L);let B=L[G];B===void 0&&(B=R.clone(),L[G]=B,y.addEventListener("dispose",w)),R=B}if(R.visible=y.visible,R.wireframe=y.wireframe,C===To?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:h[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let D=n.properties.get(R);D.light=E}return R}function v(S,y,E,C,R,P){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===To)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let L=t.update(S),B=S.material;if(Array.isArray(B)){let X=L.groups;for(let H=0,it=X.length;H<it;H++){let W=X[H],Z=B[W.materialIndex];if(Z&&Z.visible){let Q=M(S,Z,C,P);S.onBeforeShadow(n,S,y,E,L,Q,W),n.renderBufferDirect(E,null,L,Q,S,W),S.onAfterShadow(n,S,y,E,L,Q,W)}}}else if(B.visible){let X=M(S,B,C,P);S.onBeforeShadow(n,S,y,E,L,X,null),n.renderBufferDirect(E,null,L,X,S,null),S.onAfterShadow(n,S,y,E,L,X,null)}}let G=S.children;for(let L=0,B=G.length;L<B;L++)v(G[L],y,E,C,R,P)}function w(S){S.target.removeEventListener("dispose",w);for(let E in c){let C=c[E],R=S.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function NT(n,t){function e(){let N=!1,tt=new Ce,K=null,pt=new Ce(0,0,0,0);return{setMask:function(lt){K!==lt&&!N&&(n.colorMask(lt,lt,lt,lt),K=lt)},setLocked:function(lt){N=lt},setClear:function(lt,ht,Gt,he,at){at===!0&&(lt*=he,ht*=he,Gt*=he),tt.set(lt,ht,Gt,he),pt.equals(tt)===!1&&(n.clearColor(lt,ht,Gt,he),pt.copy(tt))},reset:function(){N=!1,K=null,pt.set(-1,0,0,0)}}}function i(){let N=!1,tt=!1,K=null,pt=null,lt=null;return{setReversed:function(ht){if(tt!==ht){let Gt=t.get("EXT_clip_control");ht?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),tt=ht;let he=lt;lt=null,this.setClear(he)}},getReversed:function(){return tt},setTest:function(ht){ht?St(n.DEPTH_TEST):Xt(n.DEPTH_TEST)},setMask:function(ht){K!==ht&&!N&&(n.depthMask(ht),K=ht)},setFunc:function(ht){if(tt&&(ht=Zm[ht]),pt!==ht){switch(ht){case pc:n.depthFunc(n.NEVER);break;case mc:n.depthFunc(n.ALWAYS);break;case gc:n.depthFunc(n.LESS);break;case fo:n.depthFunc(n.LEQUAL);break;case xc:n.depthFunc(n.EQUAL);break;case _c:n.depthFunc(n.GEQUAL);break;case yc:n.depthFunc(n.GREATER);break;case vc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pt=ht}},setLocked:function(ht){N=ht},setClear:function(ht){lt!==ht&&(lt=ht,tt&&(ht=1-ht),n.clearDepth(ht))},reset:function(){N=!1,K=null,pt=null,lt=null,tt=!1}}}function r(){let N=!1,tt=null,K=null,pt=null,lt=null,ht=null,Gt=null,he=null,at=null;return{setTest:function(Yt){N||(Yt?St(n.STENCIL_TEST):Xt(n.STENCIL_TEST))},setMask:function(Yt){tt!==Yt&&!N&&(n.stencilMask(Yt),tt=Yt)},setFunc:function(Yt,ce,bt){(K!==Yt||pt!==ce||lt!==bt)&&(n.stencilFunc(Yt,ce,bt),K=Yt,pt=ce,lt=bt)},setOp:function(Yt,ce,bt){(ht!==Yt||Gt!==ce||he!==bt)&&(n.stencilOp(Yt,ce,bt),ht=Yt,Gt=ce,he=bt)},setLocked:function(Yt){N=Yt},setClear:function(Yt){at!==Yt&&(n.clearStencil(Yt),at=Yt)},reset:function(){N=!1,tt=null,K=null,pt=null,lt=null,ht=null,Gt=null,he=null,at=null}}}let s=new e,o=new i,a=new r,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,_=null,M=null,v=null,w=null,S=null,y=null,E=new It(0,0,0),C=0,R=!1,P=null,D=null,G=null,L=null,B=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,it=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(W)[1]),H=it>=1):W.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),H=it>=2);let Z=null,Q={},Et=n.getParameter(n.SCISSOR_BOX),Lt=n.getParameter(n.VIEWPORT),Y=new Ce().fromArray(Et),gt=new Ce().fromArray(Lt);function At(N,tt,K,pt){let lt=new Uint8Array(4),ht=n.createTexture();n.bindTexture(N,ht),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Gt=0;Gt<K;Gt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(tt,0,n.RGBA,1,1,pt,0,n.RGBA,n.UNSIGNED_BYTE,lt):n.texImage2D(tt+Gt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,lt);return ht}let zt={};zt[n.TEXTURE_2D]=At(n.TEXTURE_2D,n.TEXTURE_2D,1),zt[n.TEXTURE_CUBE_MAP]=At(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[n.TEXTURE_2D_ARRAY]=At(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),zt[n.TEXTURE_3D]=At(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),St(n.DEPTH_TEST),o.setFunc(fo),Rt(!1),Mt(Wf),St(n.CULL_FACE),ft(bs);function St(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function Xt(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function Le(N,tt){return d[N]!==tt?(n.bindFramebuffer(N,tt),d[N]=tt,N===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=tt),N===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=tt),!0):!1}function Vt(N,tt){let K=p,pt=!1;if(N){K=f.get(tt),K===void 0&&(K=[],f.set(tt,K));let lt=N.textures;if(K.length!==lt.length||K[0]!==n.COLOR_ATTACHMENT0){for(let ht=0,Gt=lt.length;ht<Gt;ht++)K[ht]=n.COLOR_ATTACHMENT0+ht;K.length=lt.length,pt=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,pt=!0);pt&&n.drawBuffers(K)}function ne(N){return x!==N?(n.useProgram(N),x=N,!0):!1}let xe={[ws]:n.FUNC_ADD,[xm]:n.FUNC_SUBTRACT,[_m]:n.FUNC_REVERSE_SUBTRACT};xe[ym]=n.MIN,xe[vm]=n.MAX;let nt={[Sm]:n.ZERO,[Mm]:n.ONE,[Em]:n.SRC_COLOR,[Yf]:n.SRC_ALPHA,[Cm]:n.SRC_ALPHA_SATURATE,[Am]:n.DST_COLOR,[Tm]:n.DST_ALPHA,[bm]:n.ONE_MINUS_SRC_COLOR,[Kf]:n.ONE_MINUS_SRC_ALPHA,[Rm]:n.ONE_MINUS_DST_COLOR,[wm]:n.ONE_MINUS_DST_ALPHA,[Im]:n.CONSTANT_COLOR,[Pm]:n.ONE_MINUS_CONSTANT_COLOR,[Lm]:n.CONSTANT_ALPHA,[Nm]:n.ONE_MINUS_CONSTANT_ALPHA};function ft(N,tt,K,pt,lt,ht,Gt,he,at,Yt){if(N===bs){m===!0&&(Xt(n.BLEND),m=!1);return}if(m===!1&&(St(n.BLEND),m=!0),N!==gm){if(N!==g||Yt!==R){if((_!==ws||w!==ws)&&(n.blendEquation(n.FUNC_ADD),_=ws,w=ws),Yt)switch(N){case wo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ts:n.blendFunc(n.ONE,n.ONE);break;case Xf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case qf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qt("WebGLState: Invalid blending: ",N);break}else switch(N){case wo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ts:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Xf:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qf:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",N);break}M=null,v=null,S=null,y=null,E.set(0,0,0),C=0,g=N,R=Yt}return}lt=lt||tt,ht=ht||K,Gt=Gt||pt,(tt!==_||lt!==w)&&(n.blendEquationSeparate(xe[tt],xe[lt]),_=tt,w=lt),(K!==M||pt!==v||ht!==S||Gt!==y)&&(n.blendFuncSeparate(nt[K],nt[pt],nt[ht],nt[Gt]),M=K,v=pt,S=ht,y=Gt),(he.equals(E)===!1||at!==C)&&(n.blendColor(he.r,he.g,he.b,at),E.copy(he),C=at),g=N,R=!1}function ct(N,tt){N.side===ye?Xt(n.CULL_FACE):St(n.CULL_FACE);let K=N.side===wn;tt&&(K=!K),Rt(K),N.blending===wo&&N.transparent===!1?ft(bs):ft(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);let pt=N.stencilWrite;a.setTest(pt),pt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ft(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?St(n.SAMPLE_ALPHA_TO_COVERAGE):Xt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(N){P!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),P=N)}function Mt(N){N!==dm?(St(n.CULL_FACE),N!==D&&(N===Wf?n.cullFace(n.BACK):N===pm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Xt(n.CULL_FACE),D=N}function ae(N){N!==G&&(H&&n.lineWidth(N),G=N)}function Ft(N,tt,K){N?(St(n.POLYGON_OFFSET_FILL),(L!==tt||B!==K)&&(L=tt,B=K,o.getReversed()&&(tt=-tt,K=-K),n.polygonOffset(tt,K))):Xt(n.POLYGON_OFFSET_FILL)}function _e(N){N?St(n.SCISSOR_TEST):Xt(n.SCISSOR_TEST)}function ve(N){N===void 0&&(N=n.TEXTURE0+X-1),Z!==N&&(n.activeTexture(N),Z=N)}function Ae(N,tt,K){K===void 0&&(Z===null?K=n.TEXTURE0+X-1:K=Z);let pt=Q[K];pt===void 0&&(pt={type:void 0,texture:void 0},Q[K]=pt),(pt.type!==N||pt.texture!==tt)&&(Z!==K&&(n.activeTexture(K),Z=K),n.bindTexture(N,tt||zt[N]),pt.type=N,pt.texture=tt)}function O(){let N=Q[Z];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function tn(){try{n.compressedTexImage2D(...arguments)}catch(N){Qt("WebGLState:",N)}}function me(){try{n.compressedTexImage3D(...arguments)}catch(N){Qt("WebGLState:",N)}}function Oe(){try{n.texSubImage2D(...arguments)}catch(N){Qt("WebGLState:",N)}}function xt(){try{n.texSubImage3D(...arguments)}catch(N){Qt("WebGLState:",N)}}function Je(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Qt("WebGLState:",N)}}function Jt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Qt("WebGLState:",N)}}function ee(){try{n.texStorage2D(...arguments)}catch(N){Qt("WebGLState:",N)}}function I(){try{n.texStorage3D(...arguments)}catch(N){Qt("WebGLState:",N)}}function b(){try{n.texImage2D(...arguments)}catch(N){Qt("WebGLState:",N)}}function z(){try{n.texImage3D(...arguments)}catch(N){Qt("WebGLState:",N)}}function ot(N){return h[N]!==void 0?h[N]:n.getParameter(N)}function et(N,tt){h[N]!==tt&&(n.pixelStorei(N,tt),h[N]=tt)}function ut(N){Y.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Y.copy(N))}function _t(N){gt.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),gt.copy(N))}function $(N,tt){let K=c.get(tt);K===void 0&&(K=new WeakMap,c.set(tt,K));let pt=K.get(N);pt===void 0&&(pt=n.getUniformBlockIndex(tt,N.name),n.uniformBlockBinding(tt,pt,pt),K.set(N,pt))}function j(N,tt,K){let lt=c.get(tt).get(N);l[lt]!==K&&(n.bindBufferBase(n.UNIFORM_BUFFER,lt,K),l[lt]=K)}function dt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},Z=null,Q={},d={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,_=null,M=null,v=null,w=null,S=null,y=null,E=new It(0,0,0),C=0,R=!1,P=null,D=null,G=null,L=null,B=null,Y.set(0,0,n.canvas.width,n.canvas.height),gt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:St,disable:Xt,bindFramebuffer:Le,drawBuffers:Vt,useProgram:ne,setBlending:ft,setMaterial:ct,setFlipSided:Rt,setCullFace:Mt,setLineWidth:ae,setPolygonOffset:Ft,setScissorTest:_e,activeTexture:ve,bindTexture:Ae,unbindTexture:O,compressedTexImage2D:tn,compressedTexImage3D:me,texImage2D:b,texImage3D:z,pixelStorei:et,getParameter:ot,updateUBOMapping:$,uniformBlockBinding:j,texStorage2D:ee,texStorage3D:I,texSubImage2D:Oe,texSubImage3D:xt,compressedTexSubImage2D:Je,compressedTexSubImage3D:Jt,scissor:ut,viewport:_t,reset:dt}}function DT(n,t,e,i,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,u=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,b){return m?new OffscreenCanvas(I,b):ga("canvas")}function _(I,b,z){let ot=1,et=ee(I);if((et.width>z||et.height>z)&&(ot=z/Math.max(et.width,et.height)),ot<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ut=Math.floor(ot*et.width),_t=Math.floor(ot*et.height);d===void 0&&(d=g(ut,_t));let $=b?g(ut,_t):d;return $.width=ut,$.height=_t,$.getContext("2d").drawImage(I,0,0,ut,_t),Wt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ut+"x"+_t+")."),$}else return"data"in I&&Wt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),I;return I}function M(I){return I.generateMipmaps}function v(I){n.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(I,b,z,ot,et,ut=!1){if(I!==null){if(n[I]!==void 0)return n[I];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let _t;ot&&(_t=t.get("EXT_texture_norm16"),_t||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=b;if(b===n.RED&&(z===n.FLOAT&&($=n.R32F),z===n.HALF_FLOAT&&($=n.R16F),z===n.UNSIGNED_BYTE&&($=n.R8),z===n.UNSIGNED_SHORT&&_t&&($=_t.R16_EXT),z===n.SHORT&&_t&&($=_t.R16_SNORM_EXT)),b===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.R8UI),z===n.UNSIGNED_SHORT&&($=n.R16UI),z===n.UNSIGNED_INT&&($=n.R32UI),z===n.BYTE&&($=n.R8I),z===n.SHORT&&($=n.R16I),z===n.INT&&($=n.R32I)),b===n.RG&&(z===n.FLOAT&&($=n.RG32F),z===n.HALF_FLOAT&&($=n.RG16F),z===n.UNSIGNED_BYTE&&($=n.RG8),z===n.UNSIGNED_SHORT&&_t&&($=_t.RG16_EXT),z===n.SHORT&&_t&&($=_t.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.RG8UI),z===n.UNSIGNED_SHORT&&($=n.RG16UI),z===n.UNSIGNED_INT&&($=n.RG32UI),z===n.BYTE&&($=n.RG8I),z===n.SHORT&&($=n.RG16I),z===n.INT&&($=n.RG32I)),b===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.RGB8UI),z===n.UNSIGNED_SHORT&&($=n.RGB16UI),z===n.UNSIGNED_INT&&($=n.RGB32UI),z===n.BYTE&&($=n.RGB8I),z===n.SHORT&&($=n.RGB16I),z===n.INT&&($=n.RGB32I)),b===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.RGBA8UI),z===n.UNSIGNED_SHORT&&($=n.RGBA16UI),z===n.UNSIGNED_INT&&($=n.RGBA32UI),z===n.BYTE&&($=n.RGBA8I),z===n.SHORT&&($=n.RGBA16I),z===n.INT&&($=n.RGBA32I)),b===n.RGB&&(z===n.UNSIGNED_SHORT&&_t&&($=_t.RGB16_EXT),z===n.SHORT&&_t&&($=_t.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),b===n.RGBA){let j=ut?ma:Ee.getTransfer(et);z===n.FLOAT&&($=n.RGBA32F),z===n.HALF_FLOAT&&($=n.RGBA16F),z===n.UNSIGNED_BYTE&&($=j===Ne?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&_t&&($=_t.RGBA16_EXT),z===n.SHORT&&_t&&($=_t.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function y(I,b){let z;return I?b===null||b===Ti||b===Rs?z=n.DEPTH24_STENCIL8:b===fi?z=n.DEPTH32F_STENCIL8:b===Ro&&(z=n.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ti||b===Rs?z=n.DEPTH_COMPONENT24:b===fi?z=n.DEPTH_COMPONENT32F:b===Ro&&(z=n.DEPTH_COMPONENT16),z}function E(I,b){return M(I)===!0||I.isFramebufferTexture&&I.minFilter!==xn&&I.minFilter!==_n?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function C(I){let b=new WeakRef(I);i.get(I).__ref=b,p.add(b),x.register(I,b,b)}function R(I){let b=i.get(I).__ref;b!==void 0&&(p.delete(b),x.unregister(b))}function P(I){G(I.target)}function D(I){L(I.target)}function G(I){I.removeEventListener("dispose",P),R(I),X(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&h.delete(I)}function L(I){I.removeEventListener("dispose",D),R(I),it(I)}function B(){for(let I of p){let b=I.deref();b!==void 0&&(b.isRenderTarget===!0?L(b):G(b))}p.clear(),h.clear()}function X(I){let b=i.get(I);if(b.__webglInit===void 0)return;let z=I.source,ot=f.get(z);if(ot){let et=ot[b.__cacheKey];et.usedTimes--,et.usedTimes===0&&H(I),Object.keys(ot).length===0&&f.delete(z)}i.remove(I)}function H(I){let b=i.get(I);n.deleteTexture(b.__webglTexture);let z=I.source,ot=f.get(z);delete ot[b.__cacheKey],o.memory.textures--}function it(I){let b=i.get(I);b.__depthDisposeCallback&&b.__depthDisposeCallback();let z=I.depthTexture;if(z&&z.renderTarget===I&&G(z),I.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(b.__webglFramebuffer[et]))for(let ut=0;ut<b.__webglFramebuffer[et].length;ut++)n.deleteFramebuffer(b.__webglFramebuffer[et][ut]);else n.deleteFramebuffer(b.__webglFramebuffer[et]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[et])}else{if(Array.isArray(b.__webglFramebuffer))for(let et=0;et<b.__webglFramebuffer.length;et++)n.deleteFramebuffer(b.__webglFramebuffer[et]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let et=0;et<b.__webglColorRenderbuffer.length;et++)b.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[et]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ot=I.textures;for(let et=0,ut=ot.length;et<ut;et++){let _t=i.get(ot[et]);_t.__webglTexture&&(n.deleteTexture(_t.__webglTexture),o.memory.textures--),i.remove(ot[et])}i.remove(I)}let W=0;function Z(){W=0}function Q(){return W}function Et(I){W=I}function Lt(){let I=W;return I>=r.maxTextures&&Wt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+r.maxTextures),W+=1,I}function Y(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.mipmapsAutoUpdate),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function gt(I,b){let z=i.get(I);if(I.isVideoTexture&&Je(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&z.__version!==I.version){let ot=I.image;if(ot===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(z,I,b);return}}else I.isExternalTexture&&(z.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+b)}function At(I,b){let z=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){ct(z,I,b);return}else I.isExternalTexture&&(z.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+b)}function zt(I,b){let z=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){ct(z,I,b);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+b)}function St(I,b){let z=i.get(I);if(I.version>0&&z.__version!==I.version){Rt(z,I,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+b)}let Xt={[qn]:n.REPEAT,[ai]:n.CLAMP_TO_EDGE,[Sc]:n.MIRRORED_REPEAT},Le={[xn]:n.NEAREST,[Fm]:n.NEAREST_MIPMAP_NEAREST,[Xa]:n.NEAREST_MIPMAP_LINEAR,[_n]:n.LINEAR,[jc]:n.LINEAR_MIPMAP_NEAREST,[hr]:n.LINEAR_MIPMAP_LINEAR},Vt={[km]:n.NEVER,[fd]:n.ALWAYS,[zm]:n.LESS,[ud]:n.LEQUAL,[Vm]:n.EQUAL,[hd]:n.GEQUAL,[Wm]:n.GREATER,[Xm]:n.NOTEQUAL};function ne(I,b){if(b.type===fi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===_n||b.magFilter===jc||b.magFilter===Xa||b.magFilter===hr||b.minFilter===_n||b.minFilter===jc||b.minFilter===Xa||b.minFilter===hr)&&Wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,Xt[b.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Xt[b.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Xt[b.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Le[b.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Le[b.minFilter]),b.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Vt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===xn||b.minFilter!==Xa&&b.minFilter!==hr||b.type===fi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function xe(I,b){let z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",P),C(b));let ot=b.source,et=f.get(ot);et===void 0&&(et={},f.set(ot,et));let ut=Y(b);if(ut!==I.__cacheKey){et[ut]===void 0&&(et[ut]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),et[ut].usedTimes++;let _t=et[I.__cacheKey];_t!==void 0&&(et[I.__cacheKey].usedTimes--,_t.usedTimes===0&&H(b)),I.__cacheKey=ut,I.__webglTexture=et[ut].texture}return z}function nt(I,b,z){return Math.floor(Math.floor(I/z)/b)}function ft(I,b,z,ot){let ut=I.updateRanges;if(ut.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,z,ot,b.data);else{ut.sort((N,tt)=>N.start-tt.start);let _t=0;for(let N=1;N<ut.length;N++){let tt=ut[_t],K=ut[N],pt=tt.start+tt.count,lt=nt(K.start,b.width,4),ht=nt(tt.start,b.width,4);K.start<=pt+1&&lt===ht&&nt(K.start+K.count-1,b.width,4)===lt?tt.count=Math.max(tt.count,K.start+K.count-tt.start):(++_t,ut[_t]=K)}ut.length=_t+1;let $=e.getParameter(n.UNPACK_ROW_LENGTH),j=e.getParameter(n.UNPACK_SKIP_PIXELS),dt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let N=0,tt=ut.length;N<tt;N++){let K=ut[N],pt=Math.floor(K.start/4),lt=Math.ceil(K.count/4),ht=pt%b.width,Gt=Math.floor(pt/b.width),he=lt,at=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(n.UNPACK_SKIP_ROWS,Gt),e.texSubImage2D(n.TEXTURE_2D,0,ht,Gt,he,at,z,ot,b.data)}I.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,$),e.pixelStorei(n.UNPACK_SKIP_PIXELS,j),e.pixelStorei(n.UNPACK_SKIP_ROWS,dt)}}function ct(I,b,z){let ot=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ot=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ot=n.TEXTURE_3D);let et=xe(I,b),ut=b.source;e.bindTexture(ot,I.__webglTexture,n.TEXTURE0+z);let _t=i.get(ut);if(ut.version!==_t.__version||et===!0){if(e.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let at=Ee.getPrimaries(Ee.workingColorSpace),Yt=b.colorSpace===dr?null:Ee.getPrimaries(b.colorSpace),ce=b.colorSpace===dr||at===Yt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce)}e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let j=_(b.image,!1,r.maxTextureSize);j=Jt(b,j);let dt=s.convert(b.format,b.colorSpace),N=s.convert(b.type),tt=S(b.internalFormat,dt,N,b.normalized,b.colorSpace,b.isVideoTexture);ne(ot,b);let K,pt=b.mipmaps,lt=b.isVideoTexture!==!0,ht=_t.__version===void 0||et===!0,Gt=ut.dataReady,he=E(b,j);if(b.isDepthTexture)tt=y(b.format===fr,b.type),ht&&(lt?e.texStorage2D(n.TEXTURE_2D,1,tt,j.width,j.height):e.texImage2D(n.TEXTURE_2D,0,tt,j.width,j.height,0,dt,N,null));else if(b.isDataTexture)if(pt.length>0){lt&&ht&&e.texStorage2D(n.TEXTURE_2D,he,tt,pt[0].width,pt[0].height);for(let at=0,Yt=pt.length;at<Yt;at++)K=pt[at],lt?Gt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,K.width,K.height,dt,N,K.data):e.texImage2D(n.TEXTURE_2D,at,tt,K.width,K.height,0,dt,N,K.data);b.generateMipmaps=!1}else lt?(ht&&e.texStorage2D(n.TEXTURE_2D,he,tt,j.width,j.height),Gt&&ft(b,j,dt,N)):e.texImage2D(n.TEXTURE_2D,0,tt,j.width,j.height,0,dt,N,j.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){lt&&ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,he,tt,pt[0].width,pt[0].height,j.depth);for(let at=0,Yt=pt.length;at<Yt;at++)if(K=pt[at],b.format!==di)if(dt!==null)if(lt){if(Gt)if(b.layerUpdates.size>0){let ce=Ed(K.width,K.height,b.format,b.type);for(let bt of b.layerUpdates){let Ue=K.data.subarray(bt*ce/K.data.BYTES_PER_ELEMENT,(bt+1)*ce/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,bt,K.width,K.height,1,dt,Ue)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,K.width,K.height,j.depth,dt,K.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,at,tt,K.width,K.height,j.depth,0,K.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?Gt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,K.width,K.height,j.depth,dt,N,K.data):e.texImage3D(n.TEXTURE_2D_ARRAY,at,tt,K.width,K.height,j.depth,0,dt,N,K.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{lt&&ht&&e.texStorage2D(n.TEXTURE_2D,he,tt,pt[0].width,pt[0].height);for(let at=0,Yt=pt.length;at<Yt;at++)K=pt[at],b.format!==di?dt!==null?lt?Gt&&e.compressedTexSubImage2D(n.TEXTURE_2D,at,0,0,K.width,K.height,dt,K.data):e.compressedTexImage2D(n.TEXTURE_2D,at,tt,K.width,K.height,0,K.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?Gt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,K.width,K.height,dt,N,K.data):e.texImage2D(n.TEXTURE_2D,at,tt,K.width,K.height,0,dt,N,K.data)}else if(b.isDataArrayTexture)if(lt){if(ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,he,tt,j.width,j.height,j.depth),Gt)if(b.layerUpdates.size>0){let at=Ed(j.width,j.height,b.format,b.type);for(let Yt of b.layerUpdates){let ce=j.data.subarray(Yt*at/j.data.BYTES_PER_ELEMENT,(Yt+1)*at/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Yt,j.width,j.height,1,dt,N,ce)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,dt,N,j.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,tt,j.width,j.height,j.depth,0,dt,N,j.data);else if(b.isData3DTexture)lt?(ht&&e.texStorage3D(n.TEXTURE_3D,he,tt,j.width,j.height,j.depth),Gt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,dt,N,j.data)):e.texImage3D(n.TEXTURE_3D,0,tt,j.width,j.height,j.depth,0,dt,N,j.data);else if(b.isFramebufferTexture){if(ht)if(lt)e.texStorage2D(n.TEXTURE_2D,he,tt,j.width,j.height);else{let at=j.width,Yt=j.height;for(let ce=0;ce<he;ce++)e.texImage2D(n.TEXTURE_2D,ce,tt,at,Yt,0,dt,N,null),at>>=1,Yt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in n){let at=n.canvas;if(at.hasAttribute("layoutsubtree")||at.setAttribute("layoutsubtree","true"),j.parentNode!==at){at.appendChild(j),h.add(b),at.onpaint=Yt=>{let ce=Yt.changedElements;for(let bt of h)ce.includes(bt.image)&&(bt.needsUpdate=!0)},at.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,j);else{let ce=n.RGBA,bt=n.RGBA,Ue=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ce,bt,Ue,j)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(pt.length>0){if(lt&&ht){let at=ee(pt[0]);e.texStorage2D(n.TEXTURE_2D,he,tt,at.width,at.height)}for(let at=0,Yt=pt.length;at<Yt;at++)K=pt[at],lt?Gt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,dt,N,K):e.texImage2D(n.TEXTURE_2D,at,tt,dt,N,K);b.generateMipmaps=!1}else if(lt){if(ht){let at=ee(j);e.texStorage2D(n.TEXTURE_2D,he,tt,at.width,at.height)}Gt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt,N,j)}else e.texImage2D(n.TEXTURE_2D,0,tt,dt,N,j);M(b)&&b.mipmapsAutoUpdate===!0&&v(ot),_t.__version=ut.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function Rt(I,b,z){if(b.image.length!==6)return;let ot=xe(I,b),et=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+z);let ut=i.get(et);if(et.version!==ut.__version||ot===!0){e.activeTexture(n.TEXTURE0+z);let _t=Ee.getPrimaries(Ee.workingColorSpace),$=b.colorSpace===dr?null:Ee.getPrimaries(b.colorSpace),j=b.colorSpace===dr||_t===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let dt=b.isCompressedTexture||b.image[0].isCompressedTexture,N=b.image[0]&&b.image[0].isDataTexture,tt=[];for(let bt=0;bt<6;bt++)!dt&&!N?tt[bt]=_(b.image[bt],!0,r.maxCubemapSize):tt[bt]=N?b.image[bt].image:b.image[bt],tt[bt]=Jt(b,tt[bt]);let K=tt[0],pt=s.convert(b.format,b.colorSpace),lt=s.convert(b.type),ht=S(b.internalFormat,pt,lt,b.normalized,b.colorSpace),Gt=b.isVideoTexture!==!0,he=ut.__version===void 0||ot===!0,at=et.dataReady,Yt=E(b,K);ne(n.TEXTURE_CUBE_MAP,b);let ce;if(b.isDepthTexture){if(ht=y(b.format===fr,b.type),he)if(Gt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,ht,K.width,K.height);else for(let bt=0;bt<6;bt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ht,K.width,K.height,0,pt,lt,null)}else if(dt){Gt&&he&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Yt,ht,K.width,K.height);for(let bt=0;bt<6;bt++){ce=tt[bt].mipmaps;for(let Ue=0;Ue<ce.length;Ue++){let pn=ce[Ue];b.format!==di?pt!==null?Gt?at&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ue,0,0,pn.width,pn.height,pt,pn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ue,ht,pn.width,pn.height,0,pn.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ue,0,0,pn.width,pn.height,pt,lt,pn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ue,ht,pn.width,pn.height,0,pt,lt,pn.data)}}}else{if(ce=b.mipmaps,Gt&&he){ce.length>0&&Yt++;let bt=ee(tt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Yt,ht,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(N){Gt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,tt[bt].width,tt[bt].height,pt,lt,tt[bt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ht,tt[bt].width,tt[bt].height,0,pt,lt,tt[bt].data);for(let Ue=0;Ue<ce.length;Ue++){let wr=ce[Ue].image[bt].image;Gt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ue+1,0,0,wr.width,wr.height,pt,lt,wr.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ue+1,ht,wr.width,wr.height,0,pt,lt,wr.data)}}else{Gt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,pt,lt,tt[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ht,pt,lt,tt[bt]);for(let Ue=0;Ue<ce.length;Ue++){let pn=ce[Ue];Gt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ue+1,0,0,pt,lt,pn.image[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ue+1,ht,pt,lt,pn.image[bt])}}}M(b)&&b.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),ut.__version=et.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function Mt(I,b,z,ot,et,ut){let _t=s.convert(z.format,z.colorSpace),$=s.convert(z.type),j=S(z.internalFormat,_t,$,z.normalized,z.colorSpace),dt=i.get(b),N=i.get(z);if(N.__renderTarget=b,!dt.__hasExternalTextures){let tt=Math.max(1,b.width>>ut),K=Math.max(1,b.height>>ut);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,ut,j,tt,K,b.depth,0,_t,$,null):e.texImage2D(et,ut,j,tt,K,0,_t,$,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),xt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,et,N.__webglTexture,0,Oe(b)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ot,et,N.__webglTexture,ut),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(I,b,z){if(n.bindRenderbuffer(n.RENDERBUFFER,I),b.depthBuffer){let ot=b.depthTexture,et=ot&&ot.isDepthTexture?ot.type:null,ut=y(b.stencilBuffer,et),_t=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;xt(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Oe(b),ut,b.width,b.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe(b),ut,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ut,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,I)}else{let ot=b.textures;for(let et=0;et<ot.length;et++){let ut=ot[et],_t=s.convert(ut.format,ut.colorSpace),$=s.convert(ut.type),j=S(ut.internalFormat,_t,$,ut.normalized,ut.colorSpace);xt(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Oe(b),j,b.width,b.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe(b),j,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,j,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ft(I,b,z){let ot=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=i.get(b.depthTexture);et.__renderTarget=b;let ut=ot?b.depthTexture.image[0]:b.depthTexture.image;(!et.__webglTexture||ut.width!==b.width||ut.height!==b.height)&&(ut.width=b.width,ut.height=b.height,b.depthTexture.needsUpdate=!0),ot?St(b.depthTexture,0):gt(b.depthTexture,0);let _t=et.__webglTexture,$=Oe(b),j=ot?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,dt=b.depthTexture.format===fr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===rr)xt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,j,_t,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,dt,j,_t,0);else if(b.depthTexture.format===fr)xt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,j,_t,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,dt,j,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _e(I){let b=i.get(I),z=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let ot=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ot){let et=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ot.removeEventListener("dispose",et)};ot.addEventListener("dispose",et),b.__depthDisposeCallback=et}b.__boundDepthTexture=ot}if(I.depthTexture&&!b.__autoAllocateDepthBuffer)if(z)for(let ot=0;ot<6;ot++)Ft(b.__webglFramebuffer[ot],I,ot);else I.texture.mipmaps.length>0?Ft(b.__webglFramebuffer[0],I,0):Ft(b.__webglFramebuffer,I,0);else if(z){b.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[ot]),b.__webglDepthbuffer[ot]===void 0)b.__webglDepthbuffer[ot]=n.createRenderbuffer(),ae(b.__webglDepthbuffer[ot],I,!1);else{let et=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=b.__webglDepthbuffer[ot];n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,ut)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),ae(b.__webglDepthbuffer,I,!1);else{let et=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,ut)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ve(I,b,z){let ot=i.get(I);b!==void 0&&Mt(ot.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&_e(I)}function Ae(I){let b=I.texture,z=i.get(I),ot=i.get(b);I.addEventListener("dispose",D),C(I);let et=I.textures,ut=I.isWebGLCubeRenderTarget===!0,_t=et.length>1;if(_t||(ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture()),ot.__version=b.version,o.memory.textures++),ut){z.__webglFramebuffer=[];for(let $=0;$<6;$++)if(b.mipmaps.length>0){z.__webglFramebuffer[$]=[];for(let j=0;j<b.mipmaps.length;j++)z.__webglFramebuffer[$][j]=n.createFramebuffer()}else z.__webglFramebuffer[$]=n.createFramebuffer()}else{if(b.mipmaps.length>0){z.__webglFramebuffer=[];for(let $=0;$<b.mipmaps.length;$++)z.__webglFramebuffer[$]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(_t)for(let $=0,j=et.length;$<j;$++){let dt=i.get(et[$]);dt.__webglTexture===void 0&&(dt.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&xt(I)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let $=0;$<et.length;$++){let j=et[$];z.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[$]);let dt=s.convert(j.format,j.colorSpace),N=s.convert(j.type),tt=S(j.internalFormat,dt,N,j.normalized,j.colorSpace,I.isXRRenderTarget===!0),K=Oe(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,tt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,z.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),ae(z.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ut){e.bindTexture(n.TEXTURE_CUBE_MAP,ot.__webglTexture),ne(n.TEXTURE_CUBE_MAP,b);for(let $=0;$<6;$++)if(b.mipmaps.length>0)for(let j=0;j<b.mipmaps.length;j++)Mt(z.__webglFramebuffer[$][j],I,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,j);else Mt(z.__webglFramebuffer[$],I,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);M(b)?v(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let $=0,j=et.length;$<j;$++){let dt=et[$],N=i.get(dt),tt=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(tt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(tt,N.__webglTexture),ne(tt,dt),Mt(z.__webglFramebuffer,I,dt,n.COLOR_ATTACHMENT0+$,tt,0),M(dt)&&v(tt)}e.unbindTexture()}else{let $=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&($=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture($,ot.__webglTexture),ne($,b),b.mipmaps.length>0)for(let j=0;j<b.mipmaps.length;j++)Mt(z.__webglFramebuffer[j],I,b,n.COLOR_ATTACHMENT0,$,j);else Mt(z.__webglFramebuffer,I,b,n.COLOR_ATTACHMENT0,$,0);M(b)?v($):b.mipmaps.length>0&&n.texParameteri($,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&_e(I)}function O(I){let b=I.textures;for(let z=0,ot=b.length;z<ot;z++){let et=b[z];if(M(et)&&et.mipmapsAutoUpdate===!0){let ut=w(I),_t=i.get(et).__webglTexture;e.bindTexture(ut,_t),v(ut),e.unbindTexture()}}}let tn=[];function me(I){if(I.samples>0){if(xt(I)===!1){let b=I.textures,z=I.width,ot=I.height,et=n.COLOR_BUFFER_BIT,ut=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=i.get(I),$=b.length>1;if($)for(let dt=0;dt<b.length;dt++)e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let dt=0;dt<b.length;dt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),$){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_t.__webglColorRenderbuffer[dt]);let N=i.get(b[dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,z,ot,0,0,z,ot,et,n.NEAREST),l===!0&&(tn.length=0,tn.push(n.COLOR_ATTACHMENT0+dt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&tn.push(ut),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,tn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let dt=0;dt<b.length;dt++){e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,_t.__webglColorRenderbuffer[dt]);let N=i.get(b[dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,N,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let b=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Oe(I){return Math.min(r.maxSamples,I.samples)}function xt(I){let b=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Je(I){let b=o.render.frame;u.get(I)!==b&&(u.set(I,b),I.update())}function Jt(I,b){let z=I.colorSpace,ot=I.format,et=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||z!==pa&&z!==dr&&(Ee.getTransfer(z)===Ne?(ot!==di||et!==Kn)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",z)),b}function ee(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Lt,this.resetTextureUnits=Z,this.getTextureUnits=Q,this.setTextureUnits=Et,this.setTexture2D=gt,this.setTexture2DArray=At,this.setTexture3D=zt,this.setTextureCube=St,this.rebindTextures=ve,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=xt,this.dispose=B}function UT(n,t){function e(i,r=dr){let s,o=Ee.getTransfer(r);if(i===Kn)return n.UNSIGNED_BYTE;if(i===tu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===eu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===sd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===od)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===id)return n.BYTE;if(i===rd)return n.SHORT;if(i===Ro)return n.UNSIGNED_SHORT;if(i===Qc)return n.INT;if(i===Ti)return n.UNSIGNED_INT;if(i===fi)return n.FLOAT;if(i===wi)return n.HALF_FLOAT;if(i===ad)return n.ALPHA;if(i===ld)return n.RGB;if(i===di)return n.RGBA;if(i===rr)return n.DEPTH_COMPONENT;if(i===fr)return n.DEPTH_STENCIL;if(i===cd)return n.RED;if(i===nu)return n.RED_INTEGER;if(i===Hr)return n.RG;if(i===iu)return n.RG_INTEGER;if(i===ru)return n.RGBA_INTEGER;if(i===qa||i===Ya||i===Ka||i===Za)if(o===Ne)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===qa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ya)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ka)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Za)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===qa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ya)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ka)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Za)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===su||i===ou||i===au||i===lu)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===su)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ou)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===au)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===lu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===cu||i===uu||i===hu||i===fu||i===du||i===Ja||i===pu)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===cu||i===uu)return o===Ne?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===hu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===fu)return s.COMPRESSED_R11_EAC;if(i===du)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Ja)return s.COMPRESSED_RG11_EAC;if(i===pu)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===mu||i===gu||i===xu||i===_u||i===yu||i===vu||i===Su||i===Mu||i===Eu||i===bu||i===Tu||i===wu||i===Au||i===Ru)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===mu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===gu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===xu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_u)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Su)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Mu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Eu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Tu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Au)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ru)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Cu||i===Iu||i===Pu)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Cu)return o===Ne?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Iu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Pu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Lu||i===Nu||i===$a||i===Du)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Lu)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Nu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$a)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Du)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Rs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var OT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FT=`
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

}`,Ld=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Aa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new yn({vertexShader:OT,fragmentShader:FT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new De(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nd=class extends Di{constructor(t,e){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new Ld,g={},_=e.getContextAttributes(),M=null,v=null,w=[],S=[],y=new rt,E=null,C=null,R=new Bn;R.viewport=new Ce;let P=new Bn;P.viewport=new Ce;let D=[R,P],G=new Zc,L=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let gt=w[Y];return gt===void 0&&(gt=new _o,w[Y]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(Y){let gt=w[Y];return gt===void 0&&(gt=new _o,w[Y]=gt),gt.getGripSpace()},this.getHand=function(Y){let gt=w[Y];return gt===void 0&&(gt=new _o,w[Y]=gt),gt.getHandSpace()};function X(Y){let gt=S.indexOf(Y.inputSource);if(gt===-1)return;let At=w[gt];At!==void 0&&(At.update(Y.inputSource,Y.frame,c||o),At.dispatchEvent({type:Y.type,data:Y.inputSource}))}function H(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",it);for(let Y=0;Y<w.length;Y++){let gt=S[Y];gt!==null&&(S[Y]=null,w[Y].disconnect(gt))}L=null,B=null,m.reset();for(let Y in g)delete g[Y];if(t.setRenderTarget(M),f=null,d=null,h=null,r=null,v=null,Lt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(y.width,y.height,!1),C!==null){let Y=C.camera;Y.fov=C.fov,Y.zoom=C.zoom,Y.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,e)),h},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(M=t.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",H),r.addEventListener("inputsourceschange",it),_.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,zt=null,St=null;_.depth&&(St=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=_.stencil?fr:rr,zt=_.stencil?Rs:Ti);let Xt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Xt),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new bn(d.textureWidth,d.textureHeight,{format:di,type:Kn,depthTexture:new ar(d.textureWidth,d.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let At={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,e,At),r.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new bn(f.framebufferWidth,f.framebufferHeight,{format:di,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Lt.setContext(r),Lt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function it(Y){for(let gt=0;gt<Y.removed.length;gt++){let At=Y.removed[gt],zt=S.indexOf(At);zt>=0&&(S[zt]=null,w[zt].disconnect(At))}for(let gt=0;gt<Y.added.length;gt++){let At=Y.added[gt],zt=S.indexOf(At);if(zt===-1){for(let Xt=0;Xt<w.length;Xt++)if(Xt>=S.length){S.push(At),zt=Xt;break}else if(S[Xt]===null){S[Xt]=At,zt=Xt;break}if(zt===-1)break}let St=w[zt];St&&St.connect(At)}}function W(Y,gt){gt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(gt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let gt=Y.near,At=Y.far;m.texture!==null&&(m.depthNear>0&&(gt=m.depthNear),m.depthFar>0&&(At=m.depthFar)),G.near=P.near=R.near=gt,G.far=P.far=R.far=At,(L!==G.near||B!==G.far)&&(r.updateRenderState({depthNear:G.near,depthFar:G.far}),L=G.near,B=G.far),G.layers.mask=Y.layers.mask|6,R.layers.mask=G.layers.mask&-5,P.layers.mask=G.layers.mask&-3;let zt=Y.parent,St=G.cameras;W(G,zt);for(let Xt=0;Xt<St.length;Xt++)W(St[Xt],zt);G.projectionMatrix.copy(R.projectionMatrix),G.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&Y.isPerspectiveCamera&&(C={camera:Y,fov:Y.fov,zoom:Y.zoom}),Z(Y,G,zt)};function Z(Y,gt,At){At===null?Y.matrix.copy(gt.matrixWorld):(Y.matrix.copy(At.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(gt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(gt.projectionMatrix),Y.projectionMatrixInverse.copy(gt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=go*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(Y){return g[Y]};let Q=null;function Et(Y,gt){if(u=gt.getViewerPose(c||o),p=gt,u!==null){let At=u.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let zt=!1;At.length!==G.cameras.length&&(G.cameras.length=0,zt=!0);for(let Vt=0;Vt<At.length;Vt++){let ne=At[Vt],xe=null;if(f!==null)xe=f.getViewport(ne);else{let ft=h.getViewSubImage(d,ne);xe=ft.viewport,Vt===0&&(t.setRenderTargetTextures(v,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(v))}let nt=D[Vt];nt===void 0&&(nt=new Bn,nt.layers.enable(Vt),nt.viewport=new Ce,D[Vt]=nt),nt.matrix.fromArray(ne.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(ne.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(xe.x,xe.y,xe.width,xe.height),Vt===0&&(G.matrix.copy(nt.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),zt===!0&&G.cameras.push(nt)}let St=r.enabledFeatures;if(St&&St.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let Vt=h.getDepthInformation(At[0]);Vt&&Vt.isValid&&Vt.texture&&m.init(Vt,r.renderState)}if(St&&St.includes("camera-access")&&x){t.state.unbindTexture(),h=i.getBinding();for(let Vt=0;Vt<At.length;Vt++){let ne=At[Vt].camera;if(ne){let xe=g[ne];xe||(xe=new Aa,g[ne]=xe);let nt=h.getCameraImage(ne);xe.sourceTexture=nt}}}}for(let At=0;At<w.length;At++){let zt=S[At],St=w[At];zt!==null&&St!==void 0&&St.update(zt,gt,c||o)}Q&&Q(Y,gt),gt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:gt}),p=null}let Lt=new wg;Lt.setAnimationLoop(Et),this.setAnimationLoop=function(Y){Q=Y},this.dispose=function(){}}},GT=new le,Og=new jt;Og.set(-1,0,0,0,1,0,0,0,1);function BT(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,vd(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,_,M,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),h(m,g)):g.isMeshPhongMaterial?(s(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,v)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),x(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,_,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===wn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===wn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),M=_.envMap,v=_.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(GT.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Og),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===wn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function HT(n,t,e,i){let r={},s={};function o(_,M){let v=M.program;i.uniformBlockBinding(_,v,r[_.id])}function a(_,M){let v=r[_.id];v===void 0&&(p(_),v=l(_),r[_.id]=v,_.addEventListener("dispose",m));let w=M.program;i.updateUBOMapping(_,w);let S=t.render.frame;s[_.id]!==S&&(c(_),s[_.id]=S)}function l(_){let M=n.createBuffer(),v=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,v,w),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(_){let M=r[_.id],v=_.uniforms,w=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let S=0,y=v.length;S<y;S++){let E=v[S];if(Array.isArray(E))for(let C=0,R=E.length;C<R;C++)u(E[C],S,C,w);else u(E,S,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,M,v,w){if(d(_,M,v,w)===!0){let S=_.__offset,y=_.value;if(Array.isArray(y)){let E=0;for(let C=0;C<y.length;C++){let R=y[C],P=x(R,!0);h(R,_.__data,E),E+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(y,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,_.__data)}}function h(_,M,v){typeof _=="number"||typeof _=="boolean"?M[v]=_:_.isMatrix3?(M[v]=_.elements[0],M[v+1]=_.elements[1],M[v+2]=_.elements[2],M[v+3]=0,M[v+4]=_.elements[3],M[v+5]=_.elements[4],M[v+6]=_.elements[5],M[v+7]=0,M[v+8]=_.elements[6],M[v+9]=_.elements[7],M[v+10]=_.elements[8],M[v+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-v),v):_.toArray(M,v)}function d(_,M,v,w){let S=_.value,y=M+"_"+v;if(Array.isArray(S)){w[y]===void 0&&(w[y]=[]);let E=w[y],C=!1;for(let R=0;R<S.length;R++)f(S[R],E,R)===!0&&(C=!0);return C}return f(S,w,y)}function f(_,M,v){if(M[v]===void 0)return typeof _=="number"||typeof _=="boolean"?M[v]=_:ArrayBuffer.isView(_)?M[v]=_.slice():M[v]=_.clone(),!0;{let w=M[v];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return M[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function p(_){let M=_.uniforms,v=0,w=16;for(let y=0,E=M.length;y<E;y++){let C=Array.isArray(M[y])?M[y]:[M[y]];for(let R=0,P=C.length;R<P;R++){let D=C[R],G=Array.isArray(D.value)?D.value:[D.value],L=Array.isArray(M[y])||Array.isArray(D.value),B=v;for(let H=0,it=G.length;H<it;H++){let W=G[H],Z=x(W,L),Q=v%w,Et=Q%Z.boundary,Lt=Q+Et;v+=Et,Lt!==0&&w-Lt<Z.storage&&(v+=w-Lt),H===0&&(B=v),v+=Z.storage}let X=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new X((v-B)/Float32Array.BYTES_PER_ELEMENT),D.__offset=B}}let S=v%w;return S>0&&(v+=w-S),_.__size=v,_.__cache={},this}function x(_,M){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(_){let M=_.target;M.removeEventListener("dispose",m),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function g(){for(let _ in r)n.deleteBuffer(r[_]);r={},s={}}return{bind:o,update:a,dispose:g}}var kT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bi=null;function zT(){return Bi===null&&(Bi=new Ea(kT,16,16,Hr,wi),Bi.name="DFG_LUT",Bi.minFilter=_n,Bi.magFilter=_n,Bi.wrapS=ai,Bi.wrapT=ai,Bi.generateMipmaps=!1,Bi.needsUpdate=!0),Bi}var Bu=class{constructor(t={}){let{canvas:e=qm(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Kn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let x=f,m=new Set([ru,iu,nu]),g=new Set([Kn,Ti,Ro,Rs,tu,eu]),_=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},w=null,S=null,y=[],E=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,D=null,G=null,L=null,B=null;this._outputColorSpace=Mn;let X=0,H=0,it=null,W=-1,Z=null,Q=new Ce,Et=new Ce,Lt=null,Y=new It(0),gt=0,At=e.width,zt=e.height,St=1,Xt=null,Le=null,Vt=new Ce(0,0,At,zt),ne=new Ce(0,0,At,zt),xe=!1,nt=new Dr,ft=new wc,ct=!1,Rt=!1,Mt=new le,ae=new A,Ft=new Ce,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function Ae(){return it===null?St:1}let O=i;function tn(T,U){return e.getContext(T,U)}let me,Oe,xt,Je,Jt,ee,I,b,z,ot,et,ut,_t,$,j,dt,N,tt,K,pt,lt,ht,Gt;try{let T={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",ce,!1),e.addEventListener("webglcontextcreationerror",bt,!1),O===null){let U="webgl2";if(O=tn(U,T),O===null)throw tn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}he()}catch(T){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",ce,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Qt("WebGLRenderer: "+T.message),T}function he(){me=new QE(O),me.init(),lt=new UT(O,me),Oe=new zE(O,me,t,lt),xt=new NT(O,me),Oe.reversedDepthBuffer&&d&&xt.buffers.depth.setReversed(!0),G=O.createFramebuffer(),L=O.createFramebuffer(),B=O.createFramebuffer(),Je=new nb(O),Jt=new yT,ee=new DT(O,me,xt,Jt,Oe,lt,Je),I=new jE(R),b=new rS(O),ht=new HE(O,b),z=new tb(O,b,Je,ht),ot=new rb(O,z,b,ht,Je),tt=new ib(O,Oe,ee),j=new VE(Jt),et=new _T(R,I,me,Oe,ht,j),ut=new BT(R,Jt),_t=new ST,$=new AT(me),N=new BE(R,I,xt,ot,p,l),dt=new LT(R,ot,Oe),Gt=new HT(O,Je,Oe,xt),K=new kE(O,me,Je),pt=new eb(O,me,Je),Je.programs=et.programs,R.capabilities=Oe,R.extensions=me,R.properties=Jt,R.renderLists=_t,R.shadowMap=dt,R.state=xt,R.info=Je}x!==Kn&&(C=new ob(x,e.width,e.height,a,r,s));let at=new Nd(R,O);this.xr=at,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let T=me.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=me.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(T){T!==void 0&&(St=T,this.setSize(At,zt,!1))},this.getSize=function(T){return T.set(At,zt)},this.setSize=function(T,U,q=!0){if(at.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}At=T,zt=U,e.width=Math.floor(T*St),e.height=Math.floor(U*St),q===!0&&(e.style.width=T+"px",e.style.height=U+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(At*St,zt*St).floor()},this.setDrawingBufferSize=function(T,U,q){At=T,zt=U,St=q,e.width=Math.floor(T*q),e.height=Math.floor(U*q),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(x===Kn){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Q)},this.getViewport=function(T){return T.copy(Vt)},this.setViewport=function(T,U,q,k){T.isVector4?Vt.set(T.x,T.y,T.z,T.w):Vt.set(T,U,q,k),xt.viewport(Q.copy(Vt).multiplyScalar(Ae()).round())},this.getScissor=function(T){return T.copy(ne)},this.setScissor=function(T,U,q,k){T.isVector4?ne.set(T.x,T.y,T.z,T.w):ne.set(T,U,q,k),xt.scissor(Et.copy(ne).multiplyScalar(Ae()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(T){xt.setScissorTest(xe=T)},this.setOpaqueSort=function(T){Xt=T},this.setTransparentSort=function(T){Le=T},this.getClearColor=function(T){return T.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,q=!0){let k=0;if(T){let V=!1;if(it!==null){let yt=it.texture.format;V=m.has(yt)}if(V){let yt=it.texture.type,Pt=g.has(yt),mt=N.getClearColor(),wt=N.getClearAlpha(),Ot=mt.r,se=mt.g,Se=mt.b;Pt?(_[0]=Ot,_[1]=se,_[2]=Se,_[3]=wt,O.clearBufferuiv(O.COLOR,0,_)):(M[0]=Ot,M[1]=se,M[2]=Se,M[3]=wt,O.clearBufferiv(O.COLOR,0,M))}else k|=O.COLOR_BUFFER_BIT}U&&(k|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(k|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&O.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),D=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",ce,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),N.dispose(),_t.dispose(),$.dispose(),ee.dispose(),Jt.dispose(),I.dispose(),ot.dispose(),z.dispose(),ht.dispose(),Gt.dispose(),et.dispose(),at.dispose(),at.removeEventListener("sessionstart",d0),at.removeEventListener("sessionend",p0),rs.stop()};function Yt(T){T.preventDefault(),xa("WebGLRenderer: Context Lost."),P=!0}function ce(){xa("WebGLRenderer: Context Restored."),P=!1;let T=Je.autoReset,U=dt.enabled,q=dt.autoUpdate,k=dt.needsUpdate,V=dt.type;he(),Je.autoReset=T,dt.enabled=U,dt.autoUpdate=q,dt.needsUpdate=k,dt.type=V}function bt(T){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ue(T){let U=T.target;U.removeEventListener("dispose",Ue),pn(U)}function pn(T){wr(T),Jt.remove(T)}function wr(T){let U=Jt.get(T).programs;U!==void 0&&(U.forEach(function(q){et.releaseProgram(q)}),T.isShaderMaterial&&et.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,q,k,V,yt){U===null&&(U=_e);let Pt=V.isMesh&&V.matrixWorld.determinantAffine()<0,mt=by(T,U,q,k,V);xt.setMaterial(k,Pt);let wt=q.index,Ot=1;if(k.wireframe===!0){if(wt=z.getWireframeAttribute(q),wt===void 0)return;Ot=2}let se=q.drawRange,Se=q.attributes.position,Nt=se.start*Ot,Me=(se.start+se.count)*Ot;yt!==null&&(Nt=Math.max(Nt,yt.start*Ot),Me=Math.min(Me,(yt.start+yt.count)*Ot)),wt!==null?(Nt=Math.max(Nt,0),Me=Math.min(Me,wt.count)):Se!=null&&(Nt=Math.max(Nt,0),Me=Math.min(Me,Se.count));let en=Me-Nt;if(en<0||en===1/0)return;ht.setup(V,k,mt,q,wt);let ke,Fe=K;if(wt!==null&&(ke=b.get(wt),Fe=pt,Fe.setIndex(ke)),V.isMesh)k.wireframe===!0?(xt.setLineWidth(k.wireframeLinewidth*Ae()),Fe.setMode(O.LINES)):Fe.setMode(O.TRIANGLES);else if(V.isLine){let In=k.linewidth;In===void 0&&(In=1),xt.setLineWidth(In*Ae()),V.isLineSegments?Fe.setMode(O.LINES):V.isLineLoop?Fe.setMode(O.LINE_LOOP):Fe.setMode(O.LINE_STRIP)}else V.isPoints?Fe.setMode(O.POINTS):V.isSprite&&Fe.setMode(O.TRIANGLES);if(V.isBatchedMesh)if(me.get("WEBGL_multi_draw"))Fe.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let In=V._multiDrawStarts,Dt=V._multiDrawCounts,Fn=V._multiDrawCount,Re=wt?b.get(wt).bytesPerElement:1,ss=Jt.get(k).currentProgram.getUniforms();for(let Pn=0;Pn<Fn;Pn++)ss.setValue(O,"_gl_DrawID",Pn),Fe.render(In[Pn]/Re,Dt[Pn])}else if(V.isInstancedMesh)Fe.renderInstances(Nt,en,V.count);else if(q.isInstancedBufferGeometry){let In=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Dt=Math.min(q.instanceCount,In);Fe.renderInstances(Nt,en,Dt)}else Fe.render(Nt,en)};function f0(T,U,q,k){D!==null&&T.isNodeMaterial&&D.setObject(k,T),ct===!0&&j.setState(T,q,!1),T.transparent===!0&&T.side===ye&&T.forceSinglePass===!1?(T.side=wn,T.needsUpdate=!0,$o(T,U,k),T.side=Br,T.needsUpdate=!0,$o(T,U,k),T.side=ye):$o(T,U,k)}this.compile=function(T,U,q=null){q===null&&(q=T),D!==null&&D.renderStart(T,U,q),S=$.get(q),S.init(U),E.push(S),q.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),T!==q&&T.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),S.setupLights(),D!==null&&D.updateLights(S.state.lightsArray),Rt=this.localClippingEnabled,ct=j.init(this.clippingPlanes,Rt),ct===!0&&j.setGlobalState(this.clippingPlanes,U),D!==null&&dt.render(S.state.shadowsArray,q,U);let k=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let yt=V.material;if(yt)if(Array.isArray(yt))for(let Pt=0;Pt<yt.length;Pt++){let mt=yt[Pt];f0(mt,q,U,V),k.add(mt)}else f0(yt,q,U,V),k.add(yt)}),S=E.pop(),D!==null&&D.renderEnd(),k},this.compileAsync=function(T,U,q=null){let k=this.compile(T,U,q);return new Promise(V=>{function yt(){if(k.forEach(function(Pt){let wt=Jt.get(Pt).currentProgram;(wt===void 0||wt.isReady())&&k.delete(Pt)}),k.size===0){V(T);return}setTimeout(yt,10)}me.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let nf=null;function My(T){nf&&nf(T)}function d0(){rs.stop()}function p0(){rs.start()}let rs=new wg;rs.setAnimationLoop(My),typeof self<"u"&&rs.setContext(self),this.setAnimationLoop=function(T){nf=T,at.setAnimationLoop(T),T===null?rs.stop():rs.start()},at.addEventListener("sessionstart",d0),at.addEventListener("sessionend",p0),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;D!==null&&D.renderStart(T,U);let q=at.enabled===!0&&at.isPresenting===!0,k=C!==null&&(it===null||q)&&C.begin(R,it);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(U),U=at.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,U,it),S=$.get(T,E.length),S.init(U),S.state.textureUnits=ee.getTextureUnits(),E.push(S),Mt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ft.setFromArrayCamera(U):nt.setFromProjectionMatrix(Mt,li,U.reversedDepth),Rt=this.localClippingEnabled,ct=j.init(this.clippingPlanes,Rt),w=_t.get(T,y.length),w.init(),y.push(w),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Pt=R.xr.getDepthSensingMesh();Pt!==null&&rf(Pt,U,-1/0,R.sortObjects)}rf(T,U,0,R.sortObjects),w.finish(),D!==null&&D.updateLights(S.state.lightsArray),R.sortObjects===!0&&w.sort(Xt,Le),ve=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,ve&&N.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),ct===!0&&j.beginShadows();let V=S.state.shadowsArray;if(dt.render(V,T,U),ct===!0&&j.endShadows(),(k&&C.hasRenderPass())===!1){let Pt=w.opaque,mt=w.transmissive;if(S.setupLights(),U.isArrayCamera){let wt=U.cameras;if(mt.length>0)for(let Ot=0,se=wt.length;Ot<se;Ot++){let Se=wt[Ot];g0(Pt,mt,T,Se)}ve&&N.render(T);for(let Ot=0,se=wt.length;Ot<se;Ot++){let Se=wt[Ot];m0(w,T,Se,Se.viewport)}}else mt.length>0&&g0(Pt,mt,T,U),ve&&N.render(T),m0(w,T,U)}it!==null&&H===0&&(ee.updateMultisampleRenderTarget(it),ee.updateRenderTargetMipmap(it)),k&&C.end(R),T.isScene===!0&&T.onAfterRender(R,T,U),ht.resetDefaultState(),W=-1,Z=null,E.pop(),E.length>0?(S=E[E.length-1],ee.setTextureUnits(S.state.textureUnits),ct===!0&&j.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,y.pop(),y.length>0?w=y[y.length-1]:w=null,D!==null&&D.renderEnd()};function rf(T,U,q,k){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let Pt=U.isArrayCamera?ft:nt;if(!T.frustumCulled||T.intersectsFrustum(Pt)){k&&Ft.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Mt);let mt=ot.update(T),wt=T.material;wt.visible&&w.push(T,mt,wt,q,Ft.z,null,U)}}else if(T.isMesh||T.isLine||T.isPoints){let Pt=U.isArrayCamera?ft:nt;if(!T.frustumCulled||T.intersectsFrustum(Pt)){let mt=ot.update(T),wt=T.material;if(k&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ft.copy(T.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Ft.copy(mt.boundingSphere.center)),Ft.applyMatrix4(T.matrixWorld).applyMatrix4(Mt)),Array.isArray(wt)){let Ot=mt.groups;for(let se=0,Se=Ot.length;se<Se;se++){let Nt=Ot[se],Me=wt[Nt.materialIndex];Me&&Me.visible&&w.push(T,mt,Me,q,Ft.z,Nt,U)}}else wt.visible&&w.push(T,mt,wt,q,Ft.z,null,U)}}}let yt=T.children;for(let Pt=0,mt=yt.length;Pt<mt;Pt++)rf(yt[Pt],U,q,k)}function m0(T,U,q,k){let{opaque:V,transmissive:yt,transparent:Pt}=T;S.setupLightsView(q),ct===!0&&j.setGlobalState(R.clippingPlanes,q),k&&xt.viewport(Q.copy(k)),V.length>0&&Dl(V,U,q),yt.length>0&&Dl(yt,U,q),Pt.length>0&&Dl(Pt,U,q),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function g0(T,U,q,k){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[k.id]===void 0){let Nt=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[k.id]=new bn(1,1,{generateMipmaps:!0,type:Nt?wi:Kn,minFilter:hr,samples:Math.max(4,Oe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ee.workingColorSpace})}let yt=S.state.transmissionRenderTarget[k.id],Pt=k.viewport||Q;yt.setSize(Pt.z*R.transmissionResolutionScale,Pt.w*R.transmissionResolutionScale);let mt=R.getRenderTarget(),wt=R.getActiveCubeFace(),Ot=R.getActiveMipmapLevel();R.setRenderTarget(yt),R.getClearColor(Y),gt=R.getClearAlpha(),gt<1&&R.setClearColor(16777215,.5),R.clear(),ve&&N.render(q);let se=R.toneMapping;R.toneMapping=Fi;let Se=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),S.setupLightsView(k),ct===!0&&j.setGlobalState(R.clippingPlanes,k),Dl(T,q,k),ee.updateMultisampleRenderTarget(yt),ee.updateRenderTargetMipmap(yt),me.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let Me=0,en=U.length;Me<en;Me++){let ke=U[Me],{object:Fe,geometry:In,material:Dt,group:Fn}=ke;if(Dt.side===ye&&Fe.layers.test(k.layers)){let Re=Dt.side;Dt.side=wn,Dt.needsUpdate=!0,x0(Fe,q,k,In,Dt,Fn),Dt.side=Re,Dt.needsUpdate=!0,Nt=!0}}Nt===!0&&(ee.updateMultisampleRenderTarget(yt),ee.updateRenderTargetMipmap(yt))}R.setRenderTarget(mt,wt,Ot),R.setClearColor(Y,gt),Se!==void 0&&(k.viewport=Se),R.toneMapping=se}function Dl(T,U,q){let k=U.isScene===!0?U.overrideMaterial:null;for(let V=0,yt=T.length;V<yt;V++){let Pt=T[V],{object:mt,geometry:wt,group:Ot}=Pt,se=Pt.material;se.allowOverride===!0&&k!==null&&(se=k),mt.layers.test(q.layers)&&x0(mt,U,q,wt,se,Ot)}}function x0(T,U,q,k,V,yt){D!==null&&V.isNodeMaterial&&D.setObject(T,V),T.onBeforeRender(R,U,q,k,V,yt),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(R,U,q,k,T,yt),V.transparent===!0&&V.side===ye&&V.forceSinglePass===!1?(V.side=wn,V.needsUpdate=!0,R.renderBufferDirect(q,U,k,V,T,yt),V.side=Br,V.needsUpdate=!0,R.renderBufferDirect(q,U,k,V,T,yt),V.side=ye):R.renderBufferDirect(q,U,k,V,T,yt),T.onAfterRender(R,U,q,k,V,yt)}function _0(T){let U=0;for(let q of T)q.texture!==null&&U++;return U}function $o(T,U,q){U.isScene!==!0&&(U=_e);let k=Jt.get(T),V=S.state.lights,yt=S.state.shadowsArray,Pt=V.state.version,mt=et.getParameters(T,V.state,yt,U,q,S.state.lightProbeGridArray),wt=et.getProgramCacheKey(mt),Ot=k.programs;k.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,k.fog=U.fog;let se=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;k.envMap=I.get(T.envMap||k.environment,se),k.envMapRotation=k.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Ot===void 0&&(T.addEventListener("dispose",Ue),Ot=new Map,k.programs=Ot,k.programVariants=new Map);let Se=Ot.get(wt);if(Se!==void 0){if(k.currentProgram===Se&&k.lightsStateVersion===Pt)return v0(T,mt),Se}else mt.uniforms=et.getUniforms(T),D!==null&&T.isNodeMaterial&&D.build(T,q,mt),T.onBeforeCompile(mt,R),Se=et.acquireProgram(mt,wt),Ot.set(wt,Se),k.uniforms=mt.uniforms;let Nt=k.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Nt.clippingPlanes=j.uniform),v0(T,mt),k.needsLights=wy(T),k.lightsStateVersion=Pt,k.needsLights&&(Nt.ambientLightColor.value=V.state.ambient,Nt.lightProbe.value=V.state.probe,Nt.sunLights.value=V.state.sun,Nt.sunLightShadows.value=V.state.sunShadow,Nt.directionalLights.value=V.state.directional,Nt.directionalLightShadows.value=V.state.directionalShadow,Nt.spotLights.value=V.state.spot,Nt.spotLightShadows.value=V.state.spotShadow,Nt.rectAreaLights.value=V.state.rectArea,Nt.ltc_1.value=V.state.rectAreaLTC1,Nt.ltc_2.value=V.state.rectAreaLTC2,Nt.pointLights.value=V.state.point,Nt.pointLightShadows.value=V.state.pointShadow,Nt.hemisphereLights.value=V.state.hemi,Nt.sunShadowMatrix.value=V.state.sunShadowMatrix,Nt.sunShadowCascade.value=V.state.sunShadowCascade,Nt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Nt.spotLightMatrix.value=V.state.spotLightMatrix,Nt.spotLightMap.value=V.state.spotLightMap,Nt.pointShadowMatrix.value=V.state.pointShadowMatrix),k.numLightProbeGrids=_0(S.state.lightProbeGridArray),k.currentProgram=Se,k.uniformsList=null,Se}function Ey(T,U,q,k,V){let yt=Jt.get(T),Pt=yt.currentProgram.id+","+k+","+V,mt=yt.programVariants.get(Pt);return mt===void 0?(mt=$o(T,U,q),yt.programVariants.set(Pt,mt)):(yt.currentProgram=mt,yt.uniformsList=null,yt.outputColorSpace=k,yt.toneMapping=V),mt}function y0(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=Co.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function v0(T,U){let q=Jt.get(T);q.outputColorSpace=U.outputColorSpace,q.batching=U.batching,q.batchingColor=U.batchingColor,q.instancing=U.instancing,q.instancingColor=U.instancingColor,q.instancingMorph=U.instancingMorph,q.skinning=U.skinning,q.morphTargets=U.morphTargets,q.morphNormals=U.morphNormals,q.morphColors=U.morphColors,q.morphTargetsCount=U.morphTargetsCount,q.numClippingPlanes=U.numClippingPlanes,q.numIntersection=U.numClipIntersection,q.vertexAlphas=U.vertexAlphas,q.vertexTangents=U.vertexTangents,q.toneMapping=U.toneMapping}function by(T,U,q,k,V){U.isScene!==!0&&(U=_e),ee.resetTextureUnits();let yt=U.fog,Pt=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?U.environment:null,mt=it===null?R.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Ee.workingColorSpace,wt=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Ot=I.get(k.envMap||Pt,wt),se=k.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Se=!!q.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Nt=!!q.morphAttributes.position,Me=!!q.morphAttributes.normal,en=!!q.morphAttributes.color,ke=Fi;k.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(ke=R.toneMapping);let Fe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,In=Fe!==void 0?Fe.length:0,Dt=Jt.get(k),Fn=S.state.lights;if(ct===!0&&(Rt===!0||T!==Z)){let Ye=T===Z&&k.id===W;j.setState(k,T,Ye)}let Re=!1,ss=!1;k.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==Fn.state.version||V.isBatchedMesh&&Dt.batching===!1||!V.isBatchedMesh&&Dt.batching===!0||V.isBatchedMesh&&Dt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Dt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Dt.instancing===!1||!V.isInstancedMesh&&Dt.instancing===!0||V.isSkinnedMesh&&Dt.skinning===!1||!V.isSkinnedMesh&&Dt.skinning===!0||V.isInstancedMesh&&Dt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Dt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Dt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Dt.instancingMorph===!1&&V.morphTexture!==null||Dt.envMap!==Ot||k.fog===!0&&Dt.fog!==yt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==j.numPlanes||Dt.numIntersection!==j.numIntersection)||Dt.vertexAlphas!==se||Dt.vertexTangents!==Se||Dt.morphTargets!==Nt||Dt.morphNormals!==Me||Dt.morphColors!==en||Dt.morphTargetsCount!==In||Dt.numLightProbeGrids!==_0(S.state.lightProbeGridArray)?Re=!0:(Dt.outputColorSpace!==mt||Dt.toneMapping!==ke)&&(ss=!0):(Re=!0,Dt.__version=k.version);let Pn=Dt.currentProgram;(Re===!0||ss===!0)&&(Pn=ss===!0?Ey(k,U,V,mt,ke):$o(k,U,V),D&&k.isNodeMaterial&&D.onUpdateProgram(k,Pn,Dt));let Ul=!1,Ar=!1,os=!1,we=Pn.getUniforms(),Sn=Dt.uniforms;if(xt.useProgram(Pn.program)&&(Ul=!0,Ar=!0,os=!0),k.id!==W&&(W=k.id,Ar=!0),Ul||Z!==T){xt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),we.setValue(O,"projectionMatrix",T.projectionMatrix),we.setValue(O,"viewMatrix",T.matrixWorldInverse);let mn=we.map.cameraPosition;mn!==void 0&&mn.setValue(O,ae.setFromMatrixPosition(T.matrixWorld)),Oe.logarithmicDepthBuffer&&we.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&we.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),Z!==T&&(Z=T,Ar=!0,os=!0)}if(Dt.needsLights&&(Fn.state.sunShadowMap.length>0&&we.setValue(O,"sunShadowMap",Fn.state.sunShadowMap,ee),Fn.state.directionalShadowMap.length>0&&we.setValue(O,"directionalShadowMap",Fn.state.directionalShadowMap,ee),Fn.state.spotShadowMap.length>0&&we.setValue(O,"spotShadowMap",Fn.state.spotShadowMap,ee),Fn.state.pointShadowMap.length>0&&we.setValue(O,"pointShadowMap",Fn.state.pointShadowMap,ee)),V.isSkinnedMesh){we.setOptional(O,V,"bindMatrix"),we.setOptional(O,V,"bindMatrixInverse");let Ye=V.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),we.setValue(O,"boneTexture",Ye.boneTexture,ee))}V.isBatchedMesh&&(we.setOptional(O,V,"batchingTexture"),we.setValue(O,"batchingTexture",V._matricesTexture,ee),we.setOptional(O,V,"batchingIdTexture"),we.setValue(O,"batchingIdTexture",V._indirectTexture,ee),we.setOptional(O,V,"batchingColorTexture"),V._colorsTexture!==null&&we.setValue(O,"batchingColorTexture",V._colorsTexture,ee));let yi=q.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&tt.update(V,q,Pn),(Ar||Dt.receiveShadow!==V.receiveShadow)&&(Dt.receiveShadow=V.receiveShadow,we.setValue(O,"receiveShadow",V.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&U.environment!==null&&(Sn.envMapIntensity.value=U.environmentIntensity),Sn.dfgLUT!==void 0&&(Sn.dfgLUT.value=zT()),Ar){if(we.setValue(O,"toneMappingExposure",R.toneMappingExposure),Dt.needsLights&&Ty(Sn,os),yt&&k.fog===!0&&ut.refreshFogUniforms(Sn,yt),ut.refreshMaterialUniforms(Sn,k,St,zt,S.state.transmissionRenderTarget[T.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let Ye=v,mn=0;for(let Ji of S.state.lightProbeGridArray)Ji.texture!==null&&(Ye.textures[mn]=Ji.texture,Ye.min[mn]=Ji.boundingBox.min,Ye.max[mn]=Ji.boundingBox.max,Ye.resolution[mn]=Ji.resolution,mn++);for(let Ji in Ye)Ye[Ji].length=mn;Sn.probesSH.value=Ye.textures,Sn.probesMin.value=Ye.min,Sn.probesMax.value=Ye.max,Sn.probesResolution.value=Ye.resolution}Co.upload(O,y0(Dt),Sn,ee)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Co.upload(O,y0(Dt),Sn,ee),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&we.setValue(O,"center",V.center),we.setValue(O,"modelViewMatrix",V.modelViewMatrix),we.setValue(O,"normalMatrix",V.normalMatrix),we.setValue(O,"modelMatrix",V.matrixWorld),k.uniformsGroups!==void 0){let Ye=k.uniformsGroups;for(let mn=0,Ji=Ye.length;mn<Ji;mn++){let M0=Ye[mn];Gt.update(M0,Pn),Gt.bind(M0,Pn)}}return Pn}function Ty(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function wy(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(T,U,q){let k=Jt.get(T);k.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Jt.get(T.texture).__webglTexture=U,Jt.get(T.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:q,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){let q=Jt.get(T);q.__webglFramebuffer=U,q.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,q=0){it=T,X=U,H=q;let k=null,V=!1,yt=!1;if(T){let mt=Jt.get(T);if(mt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(O.FRAMEBUFFER,mt.__webglFramebuffer),Q.copy(T.viewport),Et.copy(T.scissor),Lt=T.scissorTest,xt.viewport(Q),xt.scissor(Et),xt.setScissorTest(Lt),W=-1;return}else if(mt.__webglFramebuffer===void 0)ee.setupRenderTarget(T);else if(mt.__hasExternalTextures)ee.rebindTextures(T,Jt.get(T.texture).__webglTexture,Jt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let se=T.depthTexture;if(mt.__boundDepthTexture!==se){if(se!==null&&Jt.has(se)&&(T.width!==se.image.width||T.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(T)}}let wt=T.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(yt=!0);let Ot=Jt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ot[U])?k=Ot[U][q]:k=Ot[U],V=!0):T.samples>0&&ee.useMultisampledRTT(T)===!1?k=Jt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ot)?k=Ot[q]:k=Ot,Q.copy(T.viewport),Et.copy(T.scissor),Lt=T.scissorTest}else Q.copy(Vt).multiplyScalar(St).floor(),Et.copy(ne).multiplyScalar(St).floor(),Lt=xe;if(q!==0&&(k=G),xt.bindFramebuffer(O.FRAMEBUFFER,k)&&xt.drawBuffers(T,k),xt.viewport(Q),xt.scissor(Et),xt.setScissorTest(Lt),V){let mt=Jt.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,mt.__webglTexture,q)}else if(yt){let mt=U;for(let wt=0;wt<T.textures.length;wt++){let Ot=Jt.get(T.textures[wt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+wt,Ot.__webglTexture,q,mt)}}else if(T!==null&&q!==0){let mt=Jt.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,mt.__webglTexture,q)}W=-1};function S0(T){let U=Jt.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=Oe.textureFormatReadable(T.format),U.__typeReadable=Oe.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,q,k,V,yt,Pt,mt=0){if(!(T&&T.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Jt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pt!==void 0&&(wt=wt[Pt],Array.isArray(wt)&&(wt=wt[0])),wt){xt.bindFramebuffer(O.FRAMEBUFFER,wt);try{let Ot=T.textures[mt],se=Ot.format,Se=Ot.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+mt);let Nt=S0(Ot);if(Nt.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Nt.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-k&&q>=0&&q<=T.height-V&&O.readPixels(U,q,k,V,lt.convert(se),lt.convert(Se),yt)}finally{let Ot=it!==null?Jt.get(it).__webglFramebuffer:null;xt.bindFramebuffer(O.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(T,U,q,k,V,yt,Pt,mt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Jt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pt!==void 0&&(wt=wt[Pt],Array.isArray(wt)&&(wt=wt[0])),wt)if(U>=0&&U<=T.width-k&&q>=0&&q<=T.height-V){xt.bindFramebuffer(O.FRAMEBUFFER,wt);let Ot=T.textures[mt],se=Ot.format,Se=Ot.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+mt);let Nt=S0(Ot);if(Nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Me=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Me),O.bufferData(O.PIXEL_PACK_BUFFER,yt.byteLength,O.STREAM_READ),O.readPixels(U,q,k,V,lt.convert(se),lt.convert(Se),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let en=it!==null?Jt.get(it).__webglFramebuffer:null;xt.bindFramebuffer(O.FRAMEBUFFER,en);let ke=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Km(O,ke,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Me),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,yt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Me),O.deleteSync(ke),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,q=0){let k=Math.pow(2,-q),V=Math.floor(T.image.width*k),yt=Math.floor(T.image.height*k),Pt=U!==null?U.x:0,mt=U!==null?U.y:0;ee.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,q,0,0,Pt,mt,V,yt),xt.unbindTexture()},this.copyTextureToTexture=function(T,U,q=null,k=null,V=0,yt=0){let Pt,mt,wt,Ot,se,Se,Nt,Me,en,ke=T.isCompressedTexture?T.mipmaps[yt]:T.image;if(q!==null)Pt=q.max.x-q.min.x,mt=q.max.y-q.min.y,wt=q.isBox3?q.max.z-q.min.z:1,Ot=q.min.x,se=q.min.y,Se=q.isBox3?q.min.z:0;else{let we=Math.pow(2,-V);Pt=Math.floor(ke.width*we),mt=Math.floor(ke.height*we),T.isDataArrayTexture?wt=ke.depth:T.isData3DTexture?wt=Math.floor(ke.depth*we):wt=1,Ot=0,se=0,Se=0}k!==null?(Nt=k.x,Me=k.y,en=k.z):(Nt=0,Me=0,en=0);let Fe=lt.convert(U.format),In=lt.convert(U.type),Dt;U.isData3DTexture?(ee.setTexture3D(U,0),Dt=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(ee.setTexture2DArray(U,0),Dt=O.TEXTURE_2D_ARRAY):(ee.setTexture2D(U,0),Dt=O.TEXTURE_2D),xt.activeTexture(O.TEXTURE0),xt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),xt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),xt.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let Fn=xt.getParameter(O.UNPACK_ROW_LENGTH),Re=xt.getParameter(O.UNPACK_IMAGE_HEIGHT),ss=xt.getParameter(O.UNPACK_SKIP_PIXELS),Pn=xt.getParameter(O.UNPACK_SKIP_ROWS),Ul=xt.getParameter(O.UNPACK_SKIP_IMAGES);xt.pixelStorei(O.UNPACK_ROW_LENGTH,ke.width),xt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ke.height),xt.pixelStorei(O.UNPACK_SKIP_PIXELS,Ot),xt.pixelStorei(O.UNPACK_SKIP_ROWS,se),xt.pixelStorei(O.UNPACK_SKIP_IMAGES,Se);let Ar=T.isDataArrayTexture||T.isData3DTexture,os=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let we=Jt.get(T),Sn=Jt.get(U),yi=Jt.get(we.__renderTarget),Ye=Jt.get(Sn.__renderTarget);xt.bindFramebuffer(O.READ_FRAMEBUFFER,yi.__webglFramebuffer),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let mn=0;mn<wt;mn++)Ar&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Jt.get(T).__webglTexture,V,Se+mn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Jt.get(U).__webglTexture,yt,en+mn)),O.blitFramebuffer(Ot,se,Ot+Pt,se+mt,Nt,Me,Nt+Pt,Me+mt,O.DEPTH_BUFFER_BIT,O.NEAREST);xt.bindFramebuffer(O.READ_FRAMEBUFFER,null),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||Jt.has(T)){let we=Jt.get(T),Sn=Jt.get(U);xt.bindFramebuffer(O.READ_FRAMEBUFFER,L),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,B);for(let yi=0;yi<wt;yi++)Ar?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,we.__webglTexture,V,Se+yi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,we.__webglTexture,V),os?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Sn.__webglTexture,yt,en+yi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Sn.__webglTexture,yt),V!==0?O.blitFramebuffer(Ot,se,Ot+Pt,se+mt,Nt,Me,Nt+Pt,Me+mt,O.COLOR_BUFFER_BIT,O.NEAREST):os?O.copyTexSubImage3D(Dt,yt,Nt,Me,en+yi,Ot,se,Pt,mt):O.copyTexSubImage2D(Dt,yt,Nt,Me,Ot,se,Pt,mt);xt.bindFramebuffer(O.READ_FRAMEBUFFER,null),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else os?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(Dt,yt,Nt,Me,en,Pt,mt,wt,Fe,In,ke.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Dt,yt,Nt,Me,en,Pt,mt,wt,Fe,ke.data):O.texSubImage3D(Dt,yt,Nt,Me,en,Pt,mt,wt,Fe,In,ke):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,yt,Nt,Me,Pt,mt,Fe,In,ke.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,yt,Nt,Me,ke.width,ke.height,Fe,ke.data):O.texSubImage2D(O.TEXTURE_2D,yt,Nt,Me,Pt,mt,Fe,In,ke);xt.pixelStorei(O.UNPACK_ROW_LENGTH,Fn),xt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Re),xt.pixelStorei(O.UNPACK_SKIP_PIXELS,ss),xt.pixelStorei(O.UNPACK_SKIP_ROWS,Pn),xt.pixelStorei(O.UNPACK_SKIP_IMAGES,Ul),yt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(Dt),xt.unbindTexture()},this.initRenderTarget=function(T){Jt.get(T).__webglFramebuffer===void 0&&ee.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ee.setTextureCube(T,0):T.isData3DTexture?ee.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ee.setTexture2DArray(T,0):ee.setTexture2D(T,0),xt.unbindTexture()},this.resetState=function(){X=0,H=0,it=null,xt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}};var Is=11,zu=()=>Is,il=n=>{Is=n},oe=()=>(Is=Is*16807%2147483647)/2147483647,de=(n,t)=>n+oe()*(t-n),re=n=>Math.floor(oe()*n),Un=n=>n[re(n.length)],kr=n=>{let t=Is;Is=4321;let e=n();return Is=t,e};var Dd=new Map;function $t(n,t){return Dd.has(n)||Dd.set(n,t()),Dd.get(n)}var Ud=4;function VT(n,t,e){let i=t*Ud,r=e*Ud,s=document.createElement("canvas");s.width=i*3,s.height=r*3;let o=s.getContext("2d");o.imageSmoothingQuality="high";for(let c=0;c<3;c++)for(let u=0;u<3;u++)o.drawImage(n,u*i,c*r,i,r);let a=document.createElement("canvas");a.width=i,a.height=r;let l=a.getContext("2d");return n.soft&&(l.filter=`blur(${Ud*.55}px)`),l.drawImage(s,-i,-r),a}function Ht(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let r=new or(VT(i,n,t));return r.anisotropy=4,r.colorSpace=Mn,r.wrapS=r.wrapT=qn,r}var WT=.7*3;function Xe(n,t,e,[i,r,s],o){let a=n.createImageData(t,e),l=new Float32Array(t*e);n.canvas.soft=!0;for(let c=0;c<l.length;c++)l[c]=oe()-.5;for(let c=0;c<e;c++)for(let u=0;u<t;u++){let h=0;for(let p=-1;p<=1;p++)for(let x=-1;x<=1;x++)h+=l[(c+p+e)%e*t+(u+x+t)%t];let d=Math.fround(h/9*WT)*o,f=(c*t+u)*4;a.data[f]=i+d,a.data[f+1]=r+d,a.data[f+2]=s+d,a.data[f+3]=255}n.putImageData(a,0,0)}var zn=n=>[n>>16&255,n>>8&255,n&255],XT=(n,t)=>new It(n).multiplyScalar(t).getHex();var Fg={boards:(n,t=1)=>$t("boards"+n+t,()=>Ht(64,64,e=>{Xe(e,64,64,zn(n),22);for(let r=0;r<64;r+=8){e.fillStyle=`rgba(255,255,255,${.03+oe()*.07})`,e.fillRect(r,0,8,64),e.fillStyle="rgba(0,0,0,.45)",e.fillRect(r,0,1,64),e.fillStyle="rgba(255,255,255,.16)",e.fillRect(r+1,0,1,64);for(let s=0;s<3*t;s++)e.fillStyle="rgba(255,240,220,.18)",e.fillRect(r+2+re(5),re(64),1,3+re(8))}let i=e.createLinearGradient(0,40,0,64);i.addColorStop(0,"rgba(40,20,10,0)"),i.addColorStop(1,`rgba(40,20,10,${.35*t})`),e.fillStyle=i,e.fillRect(0,0,64,64)})),planks:n=>$t("planks"+n,()=>Ht(64,64,t=>{Xe(t,64,64,zn(n),18);for(let e=0;e<64;e+=8){t.fillStyle=`rgba(${oe()<.5?"0,0,0":"255,255,255"},${oe()*.12})`,t.fillRect(0,e,64,8),t.fillStyle="rgba(0,0,0,.5)",t.fillRect(0,e,64,1);for(let i=0;i<3;i++)t.fillStyle="rgba(0,0,0,.2)",t.fillRect(re(50),e+2+re(5),6+re(12),1);t.fillStyle="rgba(30,30,30,.7)",t.fillRect(re(60),e+4,1,1)}})),lockpanel:n=>$t("lockpanel"+n,()=>kr(()=>Ht(256,256,t=>{Xe(t,256,256,zn(n),12);let e=32;for(let i=0;i<256;i+=e){let r=i+17,s=14;t.fillStyle=`rgba(0,0,0,${.17+oe()*.06})`,t.fillRect(i,0,r-i,256),t.fillStyle=`rgba(${oe()<.5?"0,0,0":"255,225,205"},${.03+oe()*.05})`,t.fillRect(r,0,s,256);for(let a=0;a<9;a++){let l=i+1+re(e-2);t.fillStyle=`rgba(${oe()<.6?"50,12,8":"255,220,200"},${.06+oe()*.08})`;let c=re(256),u=20+re(90);t.fillRect(l,c,1,u),t.fillRect(l,c-256,1,u)}let o=t.createLinearGradient(r-5,0,r,0);o.addColorStop(0,"rgba(20,4,2,0)"),o.addColorStop(1,"rgba(20,4,2,.7)"),t.fillStyle=o,t.fillRect(r-5,0,5,256),t.fillStyle="rgba(20,4,2,.5)",t.fillRect(r-1,0,1,256),t.fillStyle="rgba(255,215,195,.3)",t.fillRect(r,0,2,256),t.fillStyle="rgba(20,4,2,.35)",t.fillRect(r+s-1,0,1,256),t.fillStyle="rgba(20,4,2,.18)",t.fillRect(r+s,0,2,256),t.fillStyle="rgba(30,10,6,.5)";for(let a=20+re(30);a<256;a+=70+re(30))t.fillRect(r+6,a,2,2)}for(let i=0;i<30;i++)t.fillStyle=`rgba(230,200,180,${.05+oe()*.06})`,t.fillRect(re(256),re(256),2+re(4),1+re(3))}))),roof:()=>$t("roof",()=>Ht(64,64,n=>{Xe(n,64,64,[58,56,62],16);for(let t=0;t<64;t+=8)n.fillStyle="rgba(0,0,0,.4)",n.fillRect(0,t+7,64,1),n.fillStyle="rgba(255,255,255,.08)",n.fillRect(0,t,64,1);for(let t=0;t<18;t++)n.fillStyle=oe()<.5?"rgba(90,120,60,.6)":"rgba(140,150,80,.5)",n.fillRect(re(62),re(62),2,1+re(2))})),tiles:()=>$t("tiles",()=>Ht(64,64,n=>{Xe(n,64,64,[150,52,36],20);for(let t=0;t<64;t+=8){n.fillStyle="rgba(0,0,0,.35)";for(let e=t/8%2*4;e<64;e+=8)n.fillRect(e,t,1,8);n.fillStyle="rgba(0,0,0,.45)",n.fillRect(0,t+7,64,1),n.fillStyle="rgba(255,200,170,.15)",n.fillRect(0,t,64,2)}})),tegel:()=>$t("tegel",()=>kr(()=>Ht(64,64,n=>{Xe(n,64,64,[146,72,58],10);for(let t=0;t<64;t+=8)for(let e=t/8%2*4;e<72;e+=8){let i=de(-14,12),r=n.createLinearGradient(0,t,0,t+8);r.addColorStop(0,`rgb(${136+i},${64+i*.5},${54+i*.4})`),r.addColorStop(.7,`rgb(${158+i},${80+i*.5},${66+i*.4})`),r.addColorStop(1,`rgb(${110+i},${50+i*.4},${42+i*.3})`),n.fillStyle=r,n.fillRect(e-8,t,8,8),n.fillStyle="rgba(255,200,180,.18)",n.fillRect(e-6,t+1,2,5),n.fillStyle="rgba(30,10,8,.35)",n.fillRect(e-1,t,1,8),oe()<.15&&(n.fillStyle="rgba(70,70,60,.25)",n.fillRect(e-8,t,8,8))}n.fillStyle="rgba(25,8,6,.55)";for(let t=0;t<64;t+=8)n.fillRect(0,t+7,64,1)}))),platsvart:()=>$t("platsvart",()=>kr(()=>Ht(64,64,n=>{Xe(n,64,64,[34,35,38],4);for(let t=0;t<64;t+=16)n.fillStyle="rgba(255,255,255,.05)",n.fillRect(0,t+2,64,6),n.fillStyle="rgba(120,124,132,.55)",n.fillRect(0,t,64,1),n.fillStyle="rgba(0,0,0,.6)",n.fillRect(0,t+1,64,2)}))),window:(n="#f4f0e6")=>$t("window"+n,()=>Ht(32,32,t=>{t.fillStyle=n,t.fillRect(0,0,32,32);let e=t.createLinearGradient(0,3,0,29);e.addColorStop(0,"#5a8fb8"),e.addColorStop(1,"#1d3550"),t.fillStyle=e,t.fillRect(3,3,26,26),t.fillStyle="rgba(255,255,255,.45)";for(let i=0;i<6;i++)t.fillRect(6+i,16-i,2,1);t.fillStyle=n,t.fillRect(15,3,2,26),t.fillRect(3,15,26,2)})),sash:()=>$t("sash",()=>Ht(40,48,n=>{n.fillStyle="#ffffff",n.fillRect(0,0,40,48),n.fillStyle="#3a565e",n.fillRect(6,6,28,34),n.fillStyle="rgba(255,255,255,.35)";for(let t=0;t<8;t++)n.fillRect(9+t,20-t,2,1);n.fillStyle="#ffffff",n.fillRect(19,6,3,34),n.fillRect(6,16,28,2),n.fillRect(6,28,28,2),n.fillRect(2,42,36,3)})),shutter:(n,t)=>$t("shutter"+n+t,()=>kr(()=>Ht(30,96,e=>{Xe(e,30,96,zn(n),10);for(let r=-36;r<132;r+=6)for(let s=0;s<30;s++){let o=t?r+s:r+30-s;o<0||o>=96||(e.fillStyle="rgba(30,40,20,.45)",e.fillRect(s,o,1,1),e.fillStyle="rgba(255,255,230,.18)",o+1<96&&e.fillRect(s,o+1,1,1))}e.fillStyle="rgba(30,40,20,.4)",e.fillRect(0,0,30,1),e.fillRect(0,95,30,1),e.fillRect(0,0,1,96),e.fillRect(29,0,1,96),e.fillStyle="rgba(255,255,230,.12)",e.fillRect(1,1,28,1),e.fillRect(1,1,1,94),e.fillStyle="#26262a";let i=t?0:28;e.fillRect(i,12,2,3),e.fillRect(i,81,2,3)}))),door:n=>$t("door"+n,()=>Ht(32,64,t=>{Xe(t,32,64,zn(n),18),t.fillStyle="rgba(0,0,0,.35)";for(let e=0;e<32;e+=6)t.fillRect(e,0,1,64);t.fillStyle="rgba(0,0,0,.4)",t.fillRect(0,10,32,3),t.fillRect(0,50,32,3);for(let e=0;e<36;e++)t.fillRect(4+Math.floor(e*.65),13+e,3,1);t.fillStyle="#222",t.fillRect(24,32,3,3),t.fillStyle="#f4f0e6",t.fillRect(0,0,32,2),t.fillRect(0,0,2,64),t.fillRect(30,0,2,64)})),plaster:n=>$t("plaster"+n,()=>Ht(64,64,t=>{Xe(t,64,64,zn(n),14),t.fillStyle="rgba(80,60,40,.08)";for(let i=0;i<8;i++)t.fillRect(re(60),re(60),4+re(10),2+re(8));let e=t.createLinearGradient(0,50,0,64);e.addColorStop(0,"rgba(40,30,20,0)"),e.addColorStop(1,"rgba(40,30,20,.25)"),t.fillStyle=e,t.fillRect(0,0,64,64)})),stone:()=>$t("stone",()=>Ht(64,64,n=>{Xe(n,64,64,[150,140,128],20),n.fillStyle="rgba(40,35,30,.55)";for(let t=0;t<64;t+=10){n.fillRect(0,t,64,1);for(let e=t/10%2*9;e<64;e+=18)n.fillRect(e,t,1,10)}})),cloth:()=>$t("cloth",()=>Ht(64,64,n=>{Xe(n,64,64,[248,244,232],8),n.fillStyle="rgba(120,110,90,.25)";for(let t=0;t<64;t+=16)n.fillRect(0,t,64,1)})),hull:(n,t)=>$t("hull"+n+t,()=>Ht(128,32,e=>{Xe(e,128,32,zn(n),10),e.fillStyle="rgba(0,0,0,.12)";for(let i=0;i<32;i+=5)e.fillRect(0,i,128,1);e.fillStyle=t,e.fillRect(0,0,128,5),e.fillStyle="#7a1a14",e.fillRect(0,27,128,5)})),flag:()=>$t("flag",()=>Ht(32,20,n=>{n.fillStyle="#1f5fbf",n.fillRect(0,0,32,20),n.fillStyle="#ffd21f",n.fillRect(9,0,4,20),n.fillRect(0,8,32,4)})),stripes:(n,t,e)=>$t("stripes"+n+t+e,()=>Ht(32,32,i=>{for(let r=0;r<e;r++)i.fillStyle=r%2?t:n,i.fillRect(0,r*32/e,32,32/e+1)})),sign:(n,t,e)=>$t("sign"+n+t,()=>Ht(128,32,i=>{i.fillStyle=t,i.fillRect(0,0,128,32),i.fillStyle="rgba(0,0,0,.35)",i.fillRect(0,28,128,4),i.fillStyle=e,i.font=`800 ${n.length>9?17:21}px Game, sans-serif`,i.textAlign="center",i.textBaseline="middle",i.fillText(n,64,15)}))};var Gg={granite:(n=[150,136,132])=>$t("granite"+n,()=>Ht(128,128,t=>{Xe(t,128,128,n,34);for(let e=0;e<500;e++){let i=oe();t.fillStyle=i<.35?"rgba(40,30,35,.5)":i<.7?"rgba(255,235,230,.35)":"rgba(190,110,100,.35)",t.fillRect(re(128),re(128),1+re(2),1)}for(let e=0;e<6;e++){t.strokeStyle="rgba(40,30,30,.45)",t.beginPath();let i=oe()*128,r=oe()*128;t.moveTo(i,r);for(let s=0;s<5;s++)i+=de(-12,12),r+=de(4,14),t.lineTo(i,r);t.stroke()}for(let e=0;e<14;e++){t.fillStyle=oe()<.6?"rgba(220,190,60,.75)":"rgba(225,130,50,.7)";let i=oe()*124,r=oe()*124;for(let s=0;s<8;s++)t.fillRect(Math.floor(i+de(-3,3)),Math.floor(r+de(-2,2)),1,1)}})),grass:(n=[92,130,60])=>$t("grass"+n,()=>Ht(64,64,t=>{Xe(t,64,64,n,40);for(let e=0;e<120;e++)t.fillStyle=oe()<.5?"rgba(30,60,20,.5)":"rgba(200,220,120,.35)",t.fillRect(re(64),re(64),1,2)})),moss:()=>$t("moss",()=>Ht(64,64,n=>{Xe(n,64,64,[72,98,50],34);for(let t=0;t<140;t++)n.fillStyle=Un(["rgba(30,50,20,.5)","rgba(150,170,80,.45)","rgba(120,80,40,.45)","rgba(190,160,90,.35)"]),n.fillRect(re(63),re(63),2,1)})),needles:n=>$t("needles"+n,()=>Ht(32,32,t=>{Xe(t,32,32,zn(n),40);for(let e=0;e<60;e++)t.fillStyle=oe()<.5?"rgba(0,15,5,.5)":"rgba(140,190,110,.25)",t.fillRect(re(32),re(32),1,2)})),bark:()=>$t("bark",()=>Ht(16,32,n=>{Xe(n,16,32,[92,62,44],30),n.fillStyle="rgba(0,0,0,.35)";for(let t=0;t<12;t++)n.fillRect(re(16),re(32),1,4)})),birch:()=>$t("birch",()=>Ht(8,32,n=>{Xe(n,8,32,[235,232,222],10),n.fillStyle="#222";for(let t=0;t<10;t++)n.fillRect(re(6),re(32),2+re(3),1)})),cloud:n=>Ht(128,64,t=>{let e=[];for(let i=0;i<16;i++){let r=18+oe()*92,s=7+oe()*13*(1-Math.abs(r-64)/80);e.push([r,50-s*(.5+oe()*.6),s])}e.sort((i,r)=>i[1]-r[1]);for(let[i,r,s]of e){let o=t.createLinearGradient(0,r-s,0,r+s);o.addColorStop(0,"#ffffff"),o.addColorStop(.55,n[0]),o.addColorStop(1,n[1]),t.fillStyle=o,t.beginPath(),t.arc(i,r,s,0,7),t.fill()}t.globalCompositeOperation="destination-out",t.fillRect(0,52,128,12),t.canvas.soft=!0}),feather:(n,t,e=4)=>$t("feather"+n+t+e,()=>{let i=Ht(64,64,r=>{Xe(r,64,64,zn(n),10),r.strokeStyle=t,r.lineWidth=1.4,r.globalAlpha=.45;for(let s=0;s<64;s+=16)for(let o=s/16%2*8;o<64;o+=16)for(let a of[-64,0,64])r.beginPath(),r.arc(o+8+a,s+6,8,.12*Math.PI,.88*Math.PI),r.stroke()});return i.repeat.set(e,e),i})};var kt={...Gg,...Fg};function Bg(n,t,e){let i=new yn({side:wn,depthWrite:!1,fog:!1,uniforms:{a:{value:new It(n)},b:{value:new It(t)},c:{value:new It(e)},sd:{value:new A(0,1,0)},sc:{value:new It(16767136)},sg:{value:0},sz:{value:0}},vertexShader:"varying vec3 vd; void main(){ vd = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform vec3 a,b,c,sd,sc; uniform float sg, sz; varying vec3 vd; void main(){ vec3 d = normalize(vd); float h = d.y; float k = smoothstep(-0.02,0.6,h); vec3 col = k<0.35 ? mix(b,c,k/0.35) : mix(c,a,(k-0.35)/0.65);
      float s = max(dot(d, normalize(sd)), 0.); col += sc * sg * (pow(s, 5.) * 0.22 + pow(s, 48.) * 0.45 + smoothstep(0.9993, 0.9997, s) * 1.6);
      if (sz > 0.001) col += sc * sg * sz * (pow(s, 160.) * 0.9 + smoothstep(0.9984, 0.9989, s) * 2.6);
      gl_FragColor = vec4(col,1.); }`}),r=new ie(new te(900,24,16),i);return r.renderOrder=-1,r.frustumCulled=!1,r}function Hg(n,t,e,i,r){let s=new ds(new Nr({map:kt.cloud(r),fog:!1,transparent:!0,alphaTest:.02,depthWrite:!1}));return s.position.set(n,t,e),s.scale.set(i*2,i,1),s}var rl=new A;function pi(n,t,e,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;rl.copy(t),rl[i]=0,rl.normalize();let c=.5*o/(o+a),u=1-rl.angleTo(n)/l;return Math.sign(rl[e])===1?u*c:a/(o+a)+c+c*(1-u)}var pr=class n extends Kt{constructor(t=1,e=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(t/2,e/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new A,c=new A,u=new A(t,e,i).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=h.length/6,x=new A,m=.5/o;for(let g=0,_=0;g<h.length;g+=3,_+=2)switch(l.fromArray(h,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[g+0]=u.x*Math.sign(l.x)+c.x*s,h[g+1]=u.y*Math.sign(l.y)+c.y*s,h[g+2]=u.z*Math.sign(l.z)+c.z*s,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/p)){case 0:x.set(1,0,0),f[_+0]=pi(x,c,"z","y",s,i),f[_+1]=1-pi(x,c,"y","z",s,e);break;case 1:x.set(-1,0,0),f[_+0]=1-pi(x,c,"z","y",s,i),f[_+1]=1-pi(x,c,"y","z",s,e);break;case 2:x.set(0,1,0),f[_+0]=1-pi(x,c,"x","z",s,t),f[_+1]=pi(x,c,"z","x",s,i);break;case 3:x.set(0,-1,0),f[_+0]=1-pi(x,c,"x","z",s,t),f[_+1]=1-pi(x,c,"z","x",s,i);break;case 4:x.set(0,0,1),f[_+0]=1-pi(x,c,"x","y",s,t),f[_+1]=1-pi(x,c,"y","x",s,e);break;case 5:x.set(0,0,-1),f[_+0]=pi(x,c,"x","y",s,t),f[_+1]=1-pi(x,c,"y","x",s,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function Ps(){let n=new Map;return(t,e)=>{let i=n.get(t);return i||(i=e(),n.size>3e3&&n.clear(),n.set(t,i)),i}}var zg=n=>n<.12?1:n<.4?2:3;function Vg(n,t,e,i,r=1/0){let s=Math.min(Math.min(n,t,e)*i,r);return s<.035?0:s}function Wg(n,t,e){let i=Vg(n,t,e,.24);return i?new pr(n,t,e,zg(i),i):null}function Od(n,t,e,i,r){let s=n.attributes.uv,o=s.count/6,a=[[i,e],[i,e],[t,i],[t,i],[t,e],[t,e]];for(let l=0;l<s.count;l++){let[c,u]=a[Math.floor(l/o)];s.setXY(l,s.getX(l)*c/r,s.getY(l)*u/r)}return n}var qT=Ps();function hn(n,t,e,i=2){let r=Vg(n,t,e,.22,.45);if(!r){let o=sn(n,t,e,i);return o.userData.box=[n,t,e],o}let s=qT([n,t,e,i].join(),()=>{let o=Od(new pr(n,t,e,Math.min(2,zg(r)),r),n,t,e,i);return o.userData={box:[n,t,e]},o});return new Bt().copy(s)}function sn(n,t,e,i=2){let r=Od(new Kt(n,t,e),n,t,e,i);return r.userData.exact=!0,r}var Vu=new A;function Xg(n,t){return n.traverse(e=>{if(!e.isMesh||e.userData.hard)return;let i=e.geometry,r=i.userData.box&&t(...i.userData.box,e);r&&(i.computeBoundingBox(),i.boundingBox.getCenter(Vu),e.geometry=r.translate(Vu.x,Vu.y,Vu.z),i.dispose())}),n}var YT=Ps(),mr=n=>Xg(n,(t,e,i)=>{let r=Math.min(t,e,i)*.38;if(r<.02)return null;let s=YT([t,e,i].join(),()=>new pr(t,e,i,r<.08?2:r<.3?3:4,r));return new Bt().copy(s)}),qg=n=>Xg(n,(t,e,i,{material:r})=>{let s=Math.min(Math.min(t,e,i)*.07,.05),o=s<.012?new Kt(t,e,i):new pr(t,e,i,1,s);return r.map?Od(o,t,e,i,1):o});var Fd=n=>Math.round(n*1e4)/1e4,KT=n=>n<.1?10:n<.3?16:n<1?24:32;function Yg({radiusTop:n,radiusBottom:t,height:e,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}){let l=Math.max(n,t),c=Fd(n/l),u=Fd(t/l),h=[r,s,o,a],d=f=>new Zt(c,u,1,f,...h);return{key:[c,u,i,...h],scale:[l,e,l],R:l,lowest:i,fine:KT(l),plain:()=>d(i),smooth:d}}var ZT={CylinderGeometry:Yg,ConeGeometry:n=>Yg({...n,radiusTop:0,radiusBottom:n.radius}),SphereGeometry({radius:n,widthSegments:t,heightSegments:e,phiStart:i,phiLength:r,thetaStart:s,thetaLength:o}){let a=[i,r,s,o];return{key:[t,e,...a],scale:[n,n,n],R:n,lowest:t,fine:n<.12?14:n<.4?20:n<1.2?28:32,plain:()=>new te(1,t,e,...a),smooth:l=>new te(1,l,Math.max(e,Math.round(l*.62)),...a)}},TorusGeometry({radius:n,tube:t,radialSegments:e,tubularSegments:i,arc:r}){let s=Fd(t/n),o=Math.max(e,t<.08?8:12);return{key:[s,e,i,o,r],scale:[n,n,n],R:n,lowest:i,fine:n<.5?24:36,plain:()=>new rn(1,s,e,i,r),smooth:a=>new rn(1,s,o,a,r)}},CircleGeometry({radius:n,segments:t,thetaStart:e,thetaLength:i}){let r=s=>new Oi(1,s,e,i);return{key:[t,e,i],scale:[n,n,n],R:n,lowest:t,fine:n<.3?16:28,plain:()=>r(t),smooth:r}},IcosahedronGeometry({radius:n,detail:t}){let e=i=>new Yn(1,i);return{key:[t],scale:[n,n,n],R:n,lowest:t,fine:n<.4?2:3,plain:()=>e(t),smooth:e,levelFor:i=>Math.ceil(i/5.7)-1}}},JT=Ps();function Kg(n){let t=ZT[n.type]?.(n.parameters);if(!t)return;let{plain:e,smooth:i,lowest:r,levelFor:s=Math.ceil}=t;return{unit:JT(n.type+t.key,()=>{let a=new Map;return{plain:e(),at(l){return a.has(l)||a.set(l,i(l)),a.get(l)},levelFor:l=>Math.max(r,s(l))}}),scale:t.scale,R:t.R,fine:Math.max(r,t.fine)}}function Zg(n,t,[e,i,r]){let s=n.attributes.position.array,o=t.attributes.position.array,a=n.attributes.uv.array,l=t.attributes.uv.array,c=s[0]-o[0]*e,u=s[1]-o[1]*i,h=s[2]-o[2]*r,d=1e-4*Math.max(e,i,r)+1e-6,f=(p,x)=>Math.abs(p-x)<=d;for(let p=0;p<s.length;p+=3)if(!f(s[p],o[p]*e+c)||!f(s[p+1],o[p+1]*i+u)||!f(s[p+2],o[p+2]*r+h))return null;return a.every((p,x)=>Math.abs(p-l[x])<=1e-5)?new A(c,u,h):null}function $T(n,{unit:t,scale:e,R:i,fine:r}){let s=Zg(n,t.plain,e);if(!s)return n;let o=new le().makeScale(...e).setPosition(s),a=new Bt().copy(t.at(r)).applyMatrix4(o);return a.userData={lod:{R:i,center:s,withSegments(l){let c=t.levelFor(l);return c<r?{geo:t.at(c),matrix:o}:null}}},a}var jT=[1,1,1],QT=Ps();function t2(n){let{width:t,height:e,depth:i}=n.parameters,r=QT([t,e,i].join(),()=>({plain:new Kt(t,e,i),round:Wg(t,e,i)})),s=r.round&&Zg(n,r.plain,jT),o=s?new Bt().copy(r.round):n;return s?.lengthSq()>0&&o.translate(s.x,s.y,s.z),o.userData={box:[t,e,i]},o}var Gd=new WeakMap;function Jg(n){if(!n.parameters||n.userData.exact)return n;if(Gd.has(n))return Gd.get(n);let{shared:t}=n.userData,e=Kg(n),i=e?$T(n,e):n.type==="BoxGeometry"?t2(n):n;return t&&(i.userData.shared=!0),Gd.set(n,i),i}function F(n,t,e=0,i=0,r=0,s){let o=new ie(Jg(n),t);return o.position.set(e,i,r),s&&s.add(o),o}function st(n=0,t=0,e=0,i){let r=new ue;return r.position.set(n,t,e),i&&i.add(r),r}function sl(n,t=.3){let e=new kn,i=n.length,r=([s,o],[a,l])=>[s+(a-s)*t,o+(l-o)*t];return n.forEach((s,o)=>{let a=r(s,n[(o+i-1)%i]),l=r(s,n[(o+1)%i]);o?e.lineTo(...a):e.moveTo(...a),e.quadraticCurveTo(...s,...l)}),e.closePath(),e}function e2(n){let t=new Int32Array(n.count),e=new Map,i=s=>Math.round(s*1e3),r=0;for(let s=0;s<t.length;s++){let o=i(n.getX(s))*4194304+i(n.getY(s)),a=i(n.getZ(s)),l=e.get(o);l||e.set(o,l=new Map),l.has(a)||l.set(a,r++),t[s]=l.get(a)}return{ids:t,n:r}}function zr(n){let{position:t}=n.attributes,{ids:e,n:i}=e2(t),r=new Float64Array(i*3),s=new A,o=new A,a=new A;for(let c=0;c<e.length;c+=3){s.fromBufferAttribute(t,c),o.fromBufferAttribute(t,c+1).sub(s),a.fromBufferAttribute(t,c+2).sub(s),o.cross(a);for(let u=0;u<3;u++){let h=e[c+u]*3;r[h]+=o.x,r[h+1]+=o.y,r[h+2]+=o.z}}let l=new Float32Array(e.length*3);return e.forEach((c,u)=>{let h=r[c*3],d=r[c*3+1],f=r[c*3+2],p=Math.hypot(h,d,f)||1;l[u*3]=h/p,l[u*3+1]=d/p,l[u*3+2]=f/p}),n.setAttribute("normal",new be(l,3)),n}var Wu=700,Xu=140,Bd={uTime:{value:0},uAmp:{value:0},uCell:{value:Wu/Xu}};function $g(n,t,e){Bd.uAmp.value=e;let i=new De(Wu,Wu,Xu,Xu);i.rotateX(-Math.PI/2);let r=new ur({color:16777215,shininess:50,specular:16777215}),s={uTime:Bd.uTime,uDeep:{value:new It(n)},uLight:{value:new It(t)}};r.onBeforeCompile=a=>{Object.assign(a.uniforms,s),a.vertexShader=`uniform float uTime; varying float vH; varying vec2 vW;
`+a.vertexShader.replace("#include <beginnormal_vertex>",`vec4 wq = modelMatrix * vec4(position, 1.0);
        float qa = wq.x*0.35 + wq.z*0.22 + uTime*1.3, qb = wq.z*0.55 - wq.x*0.18 + uTime*0.9, qc = wq.x*0.9 + wq.z*1.1 + uTime*1.9;
        float dhx = ${e.toFixed(2)} * (0.35*cos(qa) - 0.108*cos(qb) + 0.36*cos(qc)), dhz = ${e.toFixed(2)} * (0.22*cos(qa) + 0.33*cos(qb) + 0.44*cos(qc));
        vec3 objectNormal = normalize(vec3(-dhx, 1.0, -dhz));`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vec4 wp0 = modelMatrix * vec4(transformed, 1.0);
        float h = ${e.toFixed(2)} * (sin(wp0.x*0.35 + wp0.z*0.22 + uTime*1.3) + 0.6*sin(wp0.z*0.55 - wp0.x*0.18 + uTime*0.9) + 0.4*sin(wp0.x*0.9 + wp0.z*1.1 + uTime*1.9));
        transformed.y += h; vH = h; vW = wp0.xz;`),a.fragmentShader=`uniform vec3 uDeep; uniform vec3 uLight; varying float vH; varying vec2 vW;
float hsh(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
float vno(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(hsh(i), hsh(i+vec2(1.,0.)), f.x), mix(hsh(i+vec2(0.,1.)), hsh(i+vec2(1.,1.)), f.x), f.y); }
`+a.fragmentShader.replace("#include <color_fragment>",`
        float n = vno(vW*0.22)*0.6 + vno(vW*0.8)*0.4;
        diffuseColor.rgb = mix(uDeep, uLight, clamp(0.45 + vH/${(e*3).toFixed(2)} + (n-0.5)*0.22, 0.0, 1.0));`)},r.customProgramCacheKey=()=>"water1";let o=new ie(i,r);return o.receiveShadow=!0,o.userData={cell:Wu/Xu,uniforms:s,mat:r},o}var n2=()=>$t("foam",()=>{let n=new Tn({color:15924223,transparent:!0,opacity:.85,side:ye});return n.onBeforeCompile=t=>{Object.assign(t.uniforms,Bd),t.vertexShader=`uniform float uTime; uniform float uAmp; uniform float uCell;
float wvH(vec2 p) { return uAmp * (sin(p.x*0.35 + p.y*0.22 + uTime*1.3) + 0.6*sin(p.y*0.55 - p.x*0.18 + uTime*0.9) + 0.4*sin(p.x*0.9 + p.y*1.1 + uTime*1.9)); }
float wvSurf(vec2 p) {
  vec2 c = floor(p / uCell), f = p / uCell - c, a = c * uCell;
  float ha = wvH(a), hb = wvH(a + vec2(0., uCell)), hc = wvH(a + vec2(uCell)), hd = wvH(a + vec2(uCell, 0.));
  return f.x + f.y <= 1. ? ha + f.x * (hd - ha) + f.y * (hb - ha) : hc + (1. - f.x) * (hb - hc) + (1. - f.y) * (hd - hc);
}
`+t.vertexShader.replace("#include <project_vertex>",`vec4 wpF = modelMatrix * vec4(transformed, 1.0);
        wpF.y += wvSurf(wpF.xz) - 0.47;
        vec4 mvPosition = viewMatrix * wpF;
        gl_Position = projectionMatrix * mvPosition;`)},n.customProgramCacheKey=()=>"foam1",n.userData.shared=!0,n});function Zn(n,t,e,i,r=.55){let s=new cr(e,e+Math.min(e*.35,1.1),Math.max(14,Math.round(e*3)),1),o=s.attributes.position;for(let l=0;l<o.count;l++){let c=1+Math.sin(l*7.3)*.15;o.setXY(l,o.getX(l)*c,o.getY(l)*c)}let a=F(s,n2(),n,r,t,i);return a.rotation.x=-Math.PI/2,a.frustumCulled=!1,a.userData.noCast=!0,a}var i2=3200,Ge={w:1,h:1,aspect:1},kd=document.getElementById("canvas");function jg(){Ge.w=Math.max(1,Math.round(Math.min(kd.clientWidth*devicePixelRatio,i2))),Ge.h=Math.max(1,Math.round(Ge.w*kd.clientHeight/Math.max(1,kd.clientWidth))),Ge.aspect=Ge.w/Ge.h}jg();var An=new Bu({canvas:document.getElementById("canvas"),antialias:!1,powerPreference:"high-performance"});An.setPixelRatio(1);An.setSize(Ge.w,Ge.h,!1);An.shadowMap.enabled=!0;An.shadowMap.type=Es;An.shadowMap.autoUpdate=!1;var ge=new hs,qe=new Bn(70,Ge.aspect,.1,1200);ge.add(qe);var ol={half:32,ahead:18},on=new Va(16773590,2.4);on.castShadow=!0;on.shadow.bias=-.0015;{let n=on.shadow.camera;n.left=n.bottom=-ol.half,n.right=n.top=ol.half,n.near=10,n.far=220}ge.add(on,on.target);var Qg=[],qu=n=>Qg.push(n);addEventListener("resize",()=>{let{w:n,h:t}=Ge;if(jg(),!(Ge.w===n&&Ge.h===t)){An.setSize(Ge.w,Ge.h,!1),qe.aspect=Ge.aspect,qe.updateProjectionMatrix();for(let e of Qg)e(Ge)}});var ki=Bg(4165606,15135999,10472949),gr=new ka(14676479,4876906,1.25),tx=gr.color.clone(),ex=gr.groundColor.clone(),xr=new A(-.6,1,-.35).normalize(),Ls=$g(1007498,4174543,.45);ge.fog=new va(14282492,50,280);ge.add(ki,gr,Ls);var qt={};Ry(qt,{B:()=>Pe,M:()=>J,T:()=>Ct,TX:()=>kt,bake:()=>Ku,bakeGen:()=>al,boxG:()=>hn,ctex:()=>Ht,finish:()=>Ns,free:()=>Po,getSeed:()=>zu,group:()=>st,hardBoxG:()=>sn,hex:()=>zn,memo:()=>$t,mergeLeaves:()=>Zu,mesh:()=>F,noise:()=>Xe,own:()=>kr,pick:()=>Un,rnd:()=>oe,rndInt:()=>re,roundShape:()=>sl,rr:()=>de,setSeed:()=>il,setShadows:()=>Ai,shade:()=>XT,smoothNormals:()=>zr,soften:()=>mr,withVertexColors:()=>zd});var nx=new WeakMap,ix=n=>n&&typeof n=="object"?Object.entries(n).map(([t,e])=>t+"="+(e?.isTexture?e.uuid:e?.isColor?e.getHexString():ix(e))).join(","):String(n);function rx(n){let t=new Map;return function e(i,r={}){let s=i+ix(r),o=t.get(s);return o||(o=new n({color:i,...r}),o.userData.shared=!0,nx.set(o,{make:e,o:r}),t.set(s,o)),o}}var J=rx(Ss),Pe=rx(Tn),Ct=(n,t={})=>J(16777215,{map:n,...t});function zd(n){let t=nx.get(n);return!t||n.transparent?null:t.make(16777215,{...t.o,vertexColors:!0})}function Ai(n){n.traverse(t=>{t.isMesh&&(t.castShadow=!t.userData.noCast,t.receiveShadow=!0)})}function Po(n){n.traverse(t=>{t.geometry&&!t.geometry.userData.shared&&t.geometry.dispose(),t.material&&!t.material.userData.shared&&t.material.dispose()})}var sx=3e4,r2=new jt;function*Vd(n,t){let e=0,i=0;for(let{geo:f}of n){let p=f.attributes.position.count;e+=p,i+=f.index?f.index.count:p}let r=new Float32Array(e*3),s=new Float32Array(e*3),o=new Float32Array(e*2),a=t?new Float32Array(e*3):null,l=e>65535?new Uint32Array(i):new Uint16Array(i),c=0,u=0,h=sx;for(let{geo:f,matrix:p,color:x}of n){let{position:m,normal:g,uv:_,color:M}=f.attributes,v=m.count,w=p.elements,S=r2.getNormalMatrix(p).elements;for(let C=0;C<v;C++){--h<0&&(h=sx,yield);let R=m.getX(C),P=m.getY(C),D=m.getZ(C),G=(c+C)*3;r[G]=w[0]*R+w[4]*P+w[8]*D+w[12],r[G+1]=w[1]*R+w[5]*P+w[9]*D+w[13],r[G+2]=w[2]*R+w[6]*P+w[10]*D+w[14];let L=g.getX(C),B=g.getY(C),X=g.getZ(C),H=S[0]*L+S[3]*B+S[6]*X,it=S[1]*L+S[4]*B+S[7]*X,W=S[2]*L+S[5]*B+S[8]*X,Z=Math.hypot(H,it,W)||1;s[G]=H/Z,s[G+1]=it/Z,s[G+2]=W/Z,_&&(o[(c+C)*2]=_.getX(C),o[(c+C)*2+1]=_.getY(C)),a&&(a[G]=(M?M.getX(C):1)*(x?x.r:1),a[G+1]=(M?M.getY(C):1)*(x?x.g:1),a[G+2]=(M?M.getZ(C):1)*(x?x.b:1))}let y=f.index?.array,E=y?f.index.count:v;for(let C=0;C<E;C++)l[u+C]=c+(y?y[C]:C);u+=E,c+=v}let d=new Bt;return d.setAttribute("position",new be(r,3)),d.setAttribute("normal",new be(s,3)),d.setAttribute("uv",new be(o,2)),a&&d.setAttribute("color",new be(a,3)),d.setIndex(new be(l,1)),d.computeBoundingSphere(),d}function Ns(n){let t;do t=n.next();while(!t.done);return t.value}function ax(n,t,e,i,r){let s=zd(t.material),o=s??t.material,a=o.uuid+r;n.has(a)||n.set(a,{mat:o,meshes:[],parts:[]});let l=n.get(a);l.meshes.push(t),l.parts.push({geo:e,matrix:i,color:s&&t.material.color})}var s2=7.5,ox=[.5,22],o2=2300,a2=.8,l2=.5,Yu=new A;function c2({lod:n},t,e){if(!n)return null;Yu.copy(n.center).applyMatrix4(t);let i=n.R*t.getMaxScaleOnAxis(),r=Math.max(0,Math.abs(Yu.x)-s2),s=Math.max(0,Yu.y-ox[1],ox[0]-Yu.y),o=Math.max(Math.hypot(r,s),e?r/l2:0)-i;return o<=1?null:n.withSegments(Math.PI*Math.sqrt(i*o2/(2*a2*o)))}var Ku=(n,t)=>Ns(al(n,t));function*al(n,{lod:t}={}){n.updateMatrixWorld(!0),yield;let e=n.matrixWorld.clone().invert(),i=[],r=new Map,s=new ue;s.position.copy(n.position),n.traverse(o=>i.push(o)),yield;for(let o=0;o<i.length;o++){o%16===15&&(yield);let a=i[o];if(a.isMesh){let l=new le().multiplyMatrices(e,a.matrixWorld),c=t&&c2(a.geometry.userData,l,t.side);c?.matrix&&l.multiply(c.matrix),ax(r,a,c?c.geo:a.geometry,l,a.userData.noCast?"noCast":"")}}for(let{mat:o,meshes:a,parts:l}of r.values()){yield;let c=new ie(yield*Vd(l,o.vertexColors),o);c.castShadow=!a[0].userData.noCast,c.receiveShadow=!0,s.add(c)}for(let o of i){if(o.isMesh||!o.material)continue;let a=o.clone();a.matrix.multiplyMatrices(e,o.matrixWorld).decompose(a.position,a.quaternion,a.scale),s.add(a)}return s}function u2(n,t){let e=[];n.traverse(i=>{i!==n&&!i.isMesh&&i.children.length&&e.push(i)});for(let i of e.reverse()){if(t.has(i)||!i.visible||i.children.some(s=>!s.isMesh||s.children.length))continue;let{parent:r}=i;i.updateMatrix();for(let s of[...i.children])s.matrixAutoUpdate&&s.updateMatrix(),s.matrix.premultiply(i.matrix),s.matrixAutoUpdate=!1,r.add(s);r.remove(i)}}function Zu(n,t,{flat:e}={}){let i=new Set(t),r=[];e&&u2(n,i),n.traverse(s=>{s.children.length&&r.push(s)});for(let s of r){let o=new Map;for(let a of s.children)!a.isMesh||a.isSkinnedMesh||a.children.length||i.has(a)||a.userData.keep||!a.visible||a.material.transparent||(a.matrixAutoUpdate&&a.updateMatrix(),ax(o,a,a.geometry,a.matrix,[a.castShadow,a.receiveShadow,!!a.userData.noCast].join()));for(let{mat:a,meshes:l,parts:c}of o.values()){if(l.length<2)continue;let[u]=l,h=new ie(Ns(Vd(c,a.vertexColors)),a);h.castShadow=u.castShadow,h.receiveShadow=u.receiveShadow,h.userData.noCast=u.userData.noCast;let d=s.children.indexOf(u);s.remove(...l),s.add(h),s.children.splice(d,0,s.children.pop())}}}var{rr:Vr}=qt,h2=[[-160,90,-520,70],[90,125,-580,95],[260,80,-500,60],[-20,165,-640,80],[-330,110,-560,75]],_r=new ue,Lo=new ue;ge.add(_r,Lo);var f2=J(7309978,{fog:!1}),d2=J(4020830,{fog:!1});function p2(n){let t=-420+n*60+Vr(-15,15),e=Vr(25,55),i=-430+Vr(-30,30);F(new Yn(e,1),f2,t,-e*.15,i,_r).scale.y=Vr(.18,.32);for(let r=0;r<5;r++){let s=new je(Vr(2,3.5),Vr(8,14),5);F(s,d2,t+Vr(-e*.6,e*.6),e*.1+4,i+Vr(-8,8),_r)}}for(let n=0;n<14;n++)p2(n);for(let[n,t,e,i]of h2)Lo.add(Hg(n,t,e,i,["#eef6ff","#b8c8dc"]));var We=1.2;function m2(n,t,e,i,r,s,o=.02){let a=Math.abs(e-t),l=i-r,c=new De(a,l);c.rotateX(-Math.PI/2);let u=c.attributes.uv;for(let h=0;h<u.count;h++)u.setXY(h,u.getX(h)*a/5,u.getY(h)*l/5);F(c,Ct(s),(t+e)/2,We+o,(i+r)/2,n).userData.noCast=!0}var Ju=(n,t,e,i)=>m2(n,-160,160,t,e,i,0);var lx=()=>({gaps:[],calm:[]});function*$u(n,t){let e=zu();il(n),yield*t,il(e)}var yr={corridorX:6,ceiling:14.5,gravity:-27,flap:10,maxFall:-18,gullR:.42,speedMin:17,speedMax:27,speedCap:31,spacingMax:30,spacingMin:18,rampLen:5450},No=150,cx=1e5,ju=.95,Ri=1.35,fn={x:-.35,y:Ri+.13+.33};var Jn=[{id:"harbor",floor:"sea",env:"sea",tod:"harbor",season:"summer",seq:["harbor"],weather:["clear"]},{id:"forest",floor:"land",env:"forest",tod:"day",season:"summer",seq:["forest","forest@rail","forest@cave","forest@line"],weather:["clear","clear","cloudy","mist"]},{id:"farm",floor:"land",env:"farm",tod:"day",season:"summer",seq:["farm","farm","farm@field","farm@field"],weather:["clear","cloudy"],leaves:!0},{id:"desert",floor:"land",env:"desert",tod:"day",season:"summer",seq:["desert","desert","desert"],weather:["clear"]},{id:"rainforest",floor:"land",env:"rainforest",tod:"morning",season:"summer",seq:["rainforest","rainforest","rainforest"],weather:["mist","cloudy","rain"]},{id:"fell",floor:"land",env:"fell",tod:"blue",season:"winter",seq:["fell@jump","fell@lake","fell@sami","fell@jump"],weather:["snow"]},{id:"cave",floor:"land",env:"cave",tod:"cave",season:"winter",seq:["cave","cave@crystal","cave","cave@lake","cave@crystal"],weather:["clear"]}];Jn.forEach((n,t)=>{n.i=t});var Wd=Object.fromEntries(Jn.map(n=>[n.id,n]));var ux=n=>Jn[(n+Jn.length-1)%Jn.length],Xd={"harbor>forest":"sea2forest","forest>farm":"barn","farm>desert":"canyon","desert>rainforest":"waterfall","rainforest>fell":"cleft","fell>cave":"cavemouth","cave>harbor":"caveout"};var _L=new le,yL=new En,vL=new ci,SL=new A,ML=new A,EL=new jt,bL=new A(0,1,0);var hx=7;function Ds(n,t,e,i,r,s){let o=t*.37+i*.11,a=i*.29-t*.07,l=(t+i)*.13,c=d=>{let f=new Yn(n,d),{position:p,uv:x}=f.attributes;for(let m=0;m<p.count;m++){let g=p.getX(m)/n,_=p.getY(m)/n,M=p.getZ(m)/n,v=.97+.09*Math.sin(2.1*g+1.3*_+o)*Math.cos(1.7*M-1.1*g+a)+.05*Math.sin(3.7*_+2.9*M+l)+.025*Math.sin(5.3*g-4.1*M+2*o);p.setXYZ(m,p.getX(m)*v,p.getY(m)*v,p.getZ(m)*v),x.setXY(m,x.getX(m)*n/3,x.getY(m)*n/6)}return zr(f)},u=c(hx);u.userData.lod={R:n*1.12,center:new A,withSegments(d){let f=Math.max(3,Math.ceil(d/5.7)-1);return f<hx?{geo:c(f)}:null}};let h=F(u,Ct(kt.granite(s.color)),t,e,i,r);return h.scale.y=s.sy??.5,h.rotation.y=oe()*6,s.foam!==!1&&e<2&&Zn(t,i,n*.88,r),h}var g2=new A,x2=new A,_2=new A;function cl(n,t,e,i=Ct(kt.grass())){let{position:r,normal:s,uv:o}=n.geometry.attributes,a=n.scale.y,l={p:[],n:[],uv:[]},c={p:[],n:[],uv:[]};for(let x=0;x<r.count;x+=3){let m=g2.fromBufferAttribute(r,x),g=x2.fromBufferAttribute(r,x+1),_=_2.fromBufferAttribute(r,x+2),M=n.position.y+(m.y+g.y+_.y)/3*a;g.sub(m),_.sub(m);let v=g.y*_.z-g.z*_.y,w=(g.z*_.x-g.x*_.z)/a,S=g.x*_.y-g.y*_.x,y=w/Math.hypot(v,w,S)>t&&M>e?c:l;for(let E=x;E<x+3;E++)y.p.push(r.getX(E),r.getY(E),r.getZ(E)),y.n.push(s.getX(E),s.getY(E),s.getZ(E)),y.uv.push(o.getX(E),o.getY(E))}if(!c.p.length)return;let u=x=>new Bt().setAttribute("position",new vt(x.p,3)).setAttribute("normal",new vt(x.n,3)).setAttribute("uv",new vt(x.uv,2));n.geometry.dispose(),n.geometry=u(l);let{x:h,y:d,z:f}=n.position,p=F(u(c),i,h,d,f,n.parent);p.rotation.copy(n.rotation),p.scale.copy(n.scale)}function qd(n,t,e,i,r){let s=F(new Yn(n,1),Ct(kt.grass()),t,e,i,r);return s.scale.y=.25,s}function ul(n,t,e,i,r,s=2381114){let o=st(n,t,e,r);o.scale.setScalar(i),o.rotation.y=oe()*6,F(new Zt(.25,.4,4,5),Ct(kt.bark()),0,2,0,o);let a=Ct(kt.needles(s));return[[3.2,4,3],[2.6,3.6,5.2],[2,3.2,7.2],[1.3,2.6,9],[.7,2,10.5]].forEach(([l,c,u])=>{let h=F(new je(l,c,7),a,de(-.15,.15),u,de(-.15,.15),o);h.rotation.y=oe()*3}),o}function fx(n,t,e,i,r){let s=st(n,t,e,r);s.scale.setScalar(i),F(new Zt(.2,.3,6,5),Ct(kt.birch()),0,3,0,s);let o=Ct(kt.needles(6265402));return[[0,7,0,2.4],[1.2,6,.5,1.8],[-1.1,6.3,-.4,1.9],[.2,8.4,.3,1.6]].forEach(([a,l,c,u])=>F(new Yn(u,0),o,a,l,c,s)),s}function dx(n,t,e,i,r,s){let o=st(n,t,e,r);o.scale.setScalar(i),o.rotation.y=oe()*6;let a=Ct(kt.bark());F(new Zt(.3,.5,6,6),a,0,3,0,o);for(let f=0;f<3;f++){let p=f*2.1+de(-.3,.3),x=de(.6,.8);F(new Zt(.1,.22,3,5),a,Math.cos(p)*.8,6.6,Math.sin(p)*.8,o).rotation.set(Math.sin(p)*x,0,-Math.cos(p)*x)}let[l,c,u]=zn(s),h=Ct(kt.needles(s)),d=Ct(kt.needles(l*.78<<16|c*.8<<8|u*.75));F(new Yn(2.9,1),d,0,8.6,0,o);for(let f=0;f<6;f++){let p=f*1.05+de(-.25,.25),x=de(1.8,2.4);F(new Yn(de(1.6,2.1),1),f%2?h:d,Math.cos(p)*x,de(7.6,9),Math.sin(p)*x,o)}for(let f=0;f<3;f++){let p=f*2.1+de(0,1);F(new Yn(de(1.5,1.9),1),h,Math.cos(p)*1.1,de(10,10.8),Math.sin(p)*1.1,o)}return o}var{rr:UL,rnd:OL,pick:FL}=qt;var{rr:WL,rnd:XL}=qt;var{rr:JL,rnd:$L,pick:jL}=qt;var QL=new A(0,1,0);var{rr:xN,rnd:_N}=qt;var yN=new A(0,1,0);var b2=6.6,T2={y:We+20.5,hits:(n,t,e)=>Math.abs(n)-e<b2&&t<T2.y};var{rr:RN,rnd:CN}=qt;var Wr={z:-38,len:66,rx:8.4,spring:2.2,ry:6.4,top:23},IN=Wr.z,PN=Wr.z-Wr.len;var LN=Math.ceil(Wr.len/1.1)+1;var{rr:BN,rnd:HN}=qt,Zd={z:-75,height:14.2},kN=We+Zd.height;var C2={"masen.flaps":"100000","masen.look":'{"hair":"quiff","color":"brown","glasses":"none","neck":"none","suit":"none"}'},eh=n=>C2[n]??null,nh=n=>Number(eh(n)),ih=n=>JSON.parse(eh(n));var Ze={phase:"title",paused:!1,time:0,score:0,best:nh("masen.best",cx),region:Jn[0],startZ:0,nextZ:-70,takeT:0,deadT:0,caught:null,warned:!1,keySteer:0,flash:0,shake:0,hitStop:0,slowT:0};var ze={x:fn.x,y:fn.y,z:0,vx:0,vy:0,targetX:fn.x,flapT:1,spin:0,onGround:!1};function Us(n,t,e,i,r,s,o,a=0){let l=F(new De(e,i),Ct(t),r,s,o,n);return l.rotation.y=a,l}function fl(n,t,e,i,r){let s=(l,c)=>new rt(l,c),o=new lr(new kn([s(-n/2,0),s(n/2,0),s(0,t)]),{depth:e,bevelEnabled:!1});o.translate(0,0,-e/2);let a=o.attributes.uv;for(let l=0;l<a.count;l++){let c=a.getX(l),u=a.getY(l);r?r.lying?a.setXY(l,u/r.unit,(c+n/2)/r.unit):a.setXY(l,(c+n/2)/r.unit,(u+r.h)/r.unit):a.setXY(l,c/2,u/2)}return new ie(o,i)}var hl=.25,I2=.45;function P2(n,t,e,i){let r=Math.atan2(e,n/2);return{w:n,top:t,hgt:e,d:i,angle:r,cos:Math.cos(r),sin:Math.sin(r),x:n/4+.05,y:t+e/2+.15,half:(Math.hypot(e,n/2)+.5)/2,depth:i+2*I2}}function L2(n,{angle:t,cos:e,sin:i,x:r,y:s,half:o,depth:a},l,c,u){let h=(r+hl/2*i)/e,d=(o-h)/2;F(u(o+h,hl,a,2),c,l*(r+e*d),s-i*d,0,n).rotation.z=-l*t}function N2(n,{angle:t,cos:e,sin:i,x:r,y:s,half:o,depth:a},l){for(let p of[-1,1]){let x=o+.004,m=sn(.008,hl,a+.016);F(m,l,p*(r+e*x),s-i*x,0,n).rotation.z=-p*t}let c=(p,x,m)=>new rt(p*(r+x*e+m*i),s-x*i+m*e),u=p=>{let x=c(1,0,p);return new rt(0,x.y+x.x*i/e)},h=hl/2,d=[u(h),c(1,o,h),c(1,o,-h),u(-h),c(-1,o,-h),c(-1,o,h)],f=new vs(new kn(d));for(let p of[-1,1])F(f,l,0,0,p*(a/2+.006),n).rotation.y=p<0?Math.PI:0}var D2=()=>$t("roofShadow",()=>{let n=Ht(4,64,t=>{let e=t.createLinearGradient(0,0,0,64);e.addColorStop(0,"rgba(0,0,0,.3)"),e.addColorStop(.45,"rgba(0,0,0,.17)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,4,64)});return n.wrapS=n.wrapT=ai,Pe(0,{map:n,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})});function U2(n,{w:t,top:e,hgt:i,d:r,angle:s,cos:o,sin:a},l){let c=e+i/2+.15-hl/2/o,u=(h,d,f,p,x)=>{let m=F(new De(h,d),D2(),f,p,x,n);return m.userData.noCast=!0,m};for(let h of[-1,1])u(t/2/o,1.1,l*(t/4-a*.55),c-.55*o,h*(r/2+.006)).rotation.set(0,h<0?Math.PI:0,-l*s*h);u(r,1,l*(t/2+.006),e-.48,0).rotation.y=l*Math.PI/2}function dl(n,t,e,i,r,s,{close:o=!1,trim:a=null}={}){let l=P2(t,e,i,r);for(let c of[-1,1])L2(n,l,c,s,o?sn:hn),o&&U2(n,l,c);if(a)N2(n,l,a);else{let{depth:c}=l,u=o?sn(.35,.35,c):new Kt(.35,.35,c);F(u,s,0,e+i+.15,0,n)}}function O2(n,t,e,i,r){let s=st(t,e,i,n),o=new De(3,1.9,4,1),a=o.attributes.position;F(new Zt(.1,.14,r,5),J(16053492),0,r/2,0,s),F(new te(.2,5,3),J(16765471),0,r+.1,0,s);for(let l=0;l<a.count;l++)a.setZ(l,Math.sin(a.getX(l)*2)*.25);F(o,Ct(kt.flag(),{side:ye}),1.55,r-1,0,s)}function $d(n,t,e,i,r,s,{s:o=1,tiles:a=!1,flag:l=!1}={}){let c=st(n,t,e,s),u=8,h=5,d=6,f=2.8,p=Ct(kt.boards(r,.4));c.rotation.y=i,c.scale.setScalar(o),F(hn(u,h,d,2.2),p,0,h/2,0,c);let x=fl(d,f,u,p);x.rotation.y=Math.PI/2,x.position.y=h,c.add(x);let m=st(0,0,0,c);m.rotation.y=Math.PI/2,dl(m,d,h,f,u,Ct(a?kt.tiles():kt.roof()));for(let g of[-1,1])for(let _ of[-1,1])F(new Kt(.3,h,.3),J(16052454),g*u/2,h/2,_*d/2,c);for(let g of[-2.6,0,2.6])Us(c,kt.window(),1.2,1.4,g,2.8,d/2+.02);F(new Kt(.8,2.2,.8),Ct(kt.tiles()),2,h+2.4,0,c),l&&O2(c,-6,0,2,9)}function _x(n,t,e,i){let r=st(n,t,e,i),s=J(2763312);F(new Zt(1.4,2.2,13,8),Ct(kt.stripes("#e02a1e","#ffffff",6)),0,6.5,0,r),F(new Zt(1.9,1.9,.3,8),s,0,13.1,0,r),F(new Zt(1.2,1.2,1.8,8),Pe(16774048),0,14.1,0,r),F(new je(1.6,1.6,8),s,0,15.8,0,r)}var{sin:pl,cos:Qd,abs:yx,max:Os,min:vx,hypot:Sx,PI:Do}=Math,G2=[-1,1];function tp(n,t){let e=new Bt;return e.setAttribute("position",new vt(n,3)),e.setAttribute("uv",new vt(t,2)),e}function Ex(n,t,e,i){let o=(x,m,g)=>{let _=(x/30)**1.5,M=_<.35?i+(1-i)*pl(_/.35*Do/2):1,v=m/12*Do/2,w=1-Qd(v)**.8,S=Os(0,1-_/.2);return{p:[g*(n/2)*M*pl(v)**.8,-t/2+t*w+.3*S*S*w,-e/2+_*e],uv:[g>0?1-_:_,w]}},a=[],l=[],c=(...x)=>{for(let m of x)a.push(...m.p),l.push(...m.uv)};for(let x of G2)for(let m=0;m<30;m++)for(let g=0;g<12;g++){let _=o(m,g,x),M=o(m+1,g,x),v=o(m+1,g+1,x),w=o(m,g+1,x);x>0?(c(_,v,M),c(_,w,v)):(c(_,M,v),c(_,v,w))}let u=tp(a,l);zr(u);let h=[...u.attributes.normal.array];u.dispose();let d=(x,m,g)=>{let _=new A(...m.p).sub(new A(...x.p)).cross(new A(...g.p).sub(new A(...x.p))).normalize();c(x,m,g);for(let M=0;M<3;M++)h.push(_.x,_.y,_.z)},f=(x,m)=>({p:o(x,12,m).p,uv:[(x/30)**1.5,.5]});for(let x=0;x<30;x++)d(f(x,-1),f(x+1,-1),f(x+1,1)),d(f(x,-1),f(x+1,1),f(x,1));for(let x of[0,30]){let m=[];for(let _=12;_>=0;_--)m.push(o(x,_,-1));for(let _=1;_<=12;_++)m.push(o(x,_,1));for(let _ of m)_.uv[0]=_.p[0]/n+.5;let g={p:[0,m.reduce((_,M)=>_+M.p[1],0)/m.length,m[0].p[2]],uv:[.5,.5]};m.forEach((_,M)=>{let v=m[(M+1)%m.length];x?d(g,_,v):d(g,v,_)})}let p=tp(a,l);return p.setAttribute("normal",new vt(h,3)),p}function rh(n){let t=[],e=[],i=[];n(t,e,i);let r=tp(t,e);return r.setIndex(i),r.computeVertexNormals(),r}function jd(n,t,e,i,r){let s=n.length/3,o=[0,1,2].map(a=>i.reduce((l,c)=>l+c[a]/i.length,0));for(let a of[o,...i])n.push(...a),t.push(a[0],a[1]);for(let a=1;a<i.length;a++)r?e.push(s,s+a+1,s+a):e.push(s,s+a,s+a+1)}function Mx(n,t,e,i){let r=n.length/3;for(let s of i)n.push(...s),t.push(s[0]+s[2],s[1]);e.push(r,r+1,r+2,r,r+2,r+3)}var B2=.64;function bx({W:n,H:t,L:e,wall:i,keel:r}){let a=S=>S<.55?n/2*(.78+.22*pl(S/.55*Do/2)):n/2*Os(.02,Qd((S-.55)/.45*Do/2)**.8),l=S=>S>.6?r+t*.4*((S-.6)/.4)**1.5:r+(S<.12?t*.06*(1-S/.12):0),c=S=>r+t+.3*t*Os(0,(S-.6)/.4)**2,u=S=>e/2-S*e,h=S=>Math.sign(S)*yx(S)**.6666666666666666,d=(S,y)=>{let E=Os(.004,a(S)-y),C=c(S),R=vx(C-.01,y?Os(l(S)+y,r+.42*t,B2):l(S));return Array.from({length:13},(P,D)=>{let G=Do+D/12*Do;return[E*h(Qd(G)),C+(C-R)*h(pl(G)),u(S)]})},f=i/e,p=1-2.5*i/e,x=[],m=[];for(let S=0;S<=18;S++)x.push(d(S/18,0)),m.push(d(f+(p-f)*S/18,i));let g=S=>rh((y,E,C)=>{for(let R of S){let P=0;R.forEach((D,G)=>{G&&(P+=Sx(D[0]-R[G-1][0],D[1]-R[G-1][1])),y.push(...D),E.push(D[2],P*1.6)})}for(let R=0;R<18;R++)for(let P=0;P<12;P++){let D=R*13+P,G=D+12+1;C.push(D,G,D+1,D+1,G,G+1)}}),_=0,M=18,v=0,w=12;return{outer:g(x),inner:g(m),rim:rh((...S)=>{for(let y of[v,w])for(let E=0;E<18;E++)Mx(...S,[x[E][y],x[E+1][y],m[E+1][y],m[E][y]]);for(let y of[_,M])Mx(...S,[x[y][v],x[y][w],m[y][w],m[y][v]])}),caps:rh((...S)=>{jd(...S,x[_],!1),jd(...S,m[_],!0),jd(...S,m[M],!1)}),foam:(S,y,E)=>rh((C,R,P)=>{let D=[];for(let G=0;G<=18;G++)D.push([a(G/18)*.97,u(G/18)]);for(let G=18;G>=0;G--)D.push([-a(G/18)*.97,u(G/18)]);D.push(D[0]),D.forEach(([G,L],B)=>{let[X,H]=D[Os(0,B-1)],[it,W]=D[vx(D.length-1,B+1)],Z=Sx(it-X,W-H),Q=(W-H)/Z,Et=-(it-X)/Z,Lt=E*(1+pl(B*2.7)*.25);C.push(G+Q*y,S,L+Et*y,G+Q*Lt,S,L+Et*Lt),R.push(0,0,1,1);let Y=(B-1)*2;B&&P.push(Y,Y+2,Y+1,Y+1,Y+2,Y+3)})}),widthAt:(S,y)=>Os(0,...d(S,i).map(E=>E[1]<=y?yx(E[0]):0))}}var H2=[-1,1],ml={side:ye},Tx=(n,t,e)=>new Kt(n,t,e),Uo=(n,t,e,i)=>new Zt(n,t,e,i),Fs={y:15.2,z:-.6},Ax=[{y:1.5,z:-3.9},{y:1.5,z:3.9}];function wx(n,t){let e=new Bt;return e.setAttribute("position",new vt(n,3)),e.setAttribute("uv",new vt(t,2)),e.computeVertexNormals(),e}function k2(n,t){let e=J(parseInt(t.slice(1),16));F(Uo(.2,.24,3.8,6),e,0,2.85,1.3,n).rotation.x=Math.PI/2;for(let{y:i,z:r}of Ax){let s=Fs.y-i,o=Fs.z-r,a=Uo(.025,.025,Math.hypot(s,o),3);F(a,J(9079434),0,(Fs.y+i)/2,(Fs.z+r)/2,n).rotation.x=Math.atan2(o,s)}}function z2(n){let t=Ct(kt.cloth(),ml);F(wx([0,2.6,-.5,0,14.6,-.6,0,2.6,3.5],[0,0,0,3,1,0]),t,.05,0,0,n),F(wx([0,2,-3.7,0,12.5,-.7,0,2.2,-.9],[0,0,0,2,1,0]),t,0,0,0,n);let e=new Ur({color:3355443});for(let{y:r,z:s}of Ax){let o=[new A(0,Fs.y,Fs.z),new A(0,r,s)];n.add(new vo(new Bt().setFromPoints(o),e))}let i=st(0,1.4,4.1,n);F(new De(1.2,.75),Ct(kt.flag(),ml),0,1.4,.5,i).rotation.y=Math.PI/2,F(Uo(.04,.04,2,3),J(10066329),0,.9,0,i);for(let r of[-1,.6,2.2])F(Uo(.15,.15,.6,5),J(2771640),1.15,.9,r,n)}function ep(n,t,e=!1){let i=st(0,0,0,n);return F(Ex(2.6,1.4,8,.08),Ct(kt.hull(16184298,t)),0,.7,0,i),F(hn(2.1,.12,5.8,1),Ct(kt.planks(11569754)),0,1.42,.8,i),F(hn(1.4,.7,2.2,1),J(15921124),0,1.8,.4,i),F(Uo(.09,.11,14,5),J(14606046),0,8.3,Fs.z,i),F(Uo(.07,.07,4.2,4),J(13421772),0,2.6,1.4,i).rotation.x=Math.PI/2,e?k2(i,t):z2(i),Zn(0,-3.7,.6,i),Zn(0,0,1.6,i,.5),i}var Rx=n=>1+(n-1)*.3,Cx=.8,Ix=n=>.1*n+.12,V2=n=>{let t=Rx(n);return Math.max(Ix(t)+.42*Cx*t,.64)+.055};function np(n,t,e=1){let i=st(0,0,0,n),r=Rx(e),s=4.5*e,o=.9*r+.12,a=bx({W:1.8*e,H:Cx*r,L:s,wall:.07*Math.sqrt(e),keel:Ix(r)}),l=d=>Ct(kt.planks(d),ml);F(a.outer,l(t),0,0,0,i),F(a.inner,l(11044448),0,0,0,i),F(a.rim,J(6965808,ml),0,0,0,i),F(a.caps,l(9071176),0,0,0,i);let c=V2(e)-.025,u=c+.6*(o-c);F(hn(.9*e,.05,2.6*e,1),Ct(kt.planks(10123862)),0,c,.25*e,i);for(let d of[-.3*e,e]){let f=2*a.widthAt(.5-d/s,u)-.02;F(Tx(f,.07*r,.32*r),J(9071176),0,u,d,i)}for(let d of H2)F(Tx(.08*r,.08*r,3*e),J(13148272),d*1.3*e,o,.5*e,i).rotation.y=d*.4;Zn(0,-2.6*e,.35*e,i);let h=Pe(15924223,{transparent:!0,opacity:.85,...ml});return F(a.foam(.5,.04,.3*Math.sqrt(e)),h,0,0,0,i).userData.noCast=!0,i}var{rr:c5,rnd:u5,pick:h5}=qt,W2=-10.5,X2=2.4,f5=W2-X2/2;function vr(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new Bt;l.morphTargetsRelative=a;let c=0;for(let u=0;u<n.length;++u){let h=n[u],d=0,f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(h.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p]),f++}if(f!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0,h=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+u);u+=n[d].attributes.position.count}l.setIndex(h)}for(let u in s){let h=Lx(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let x=0;x<o[u].length;++x)f.push(o[u][x][d]);let p=Lx(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function Lx(n){let t,e,i,r=-1,s=0;for(let c=0;c<n.length;++c){let u=n[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}let o=new t(s),a=new be(o,e,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let h=l/e;for(let d=0,f=u.count;d<f;d++)for(let p=0;p<e;p++){let x=u.getComponent(d,p);a.setComponent(d+h,p,x)}}else o.set(u.array,l);l+=u.count*e}return r!==void 0&&(a.gpuType=r),a}function Nx(n,t=Math.PI/3){let e=n.index?n.toNonIndexed():n,i=e.attributes.position,r=i.count,s;if(i.isBufferAttribute===!0&&i.itemSize===3&&i.normalized===!1)s=i.array;else{s=new Float64Array(r*3);for(let v=0;v<r;v++)s[3*v+0]=i.getX(v),s[3*v+1]=i.getY(v),s[3*v+2]=i.getZ(v)}let o=Math.cos(t),a=(1+1e-10)*100,l=r/3,c=new Float64Array(l*3);for(let v=0;v<l;v++){let w=9*v,S=s[w+0],y=s[w+1],E=s[w+2],C=s[w+3],R=s[w+4],P=s[w+5],D=s[w+6],G=s[w+7],L=s[w+8],B=D-C,X=G-R,H=L-P,it=S-C,W=y-R,Z=E-P,Q=X*Z-H*W,Et=H*it-B*Z,Lt=B*W-X*it,Y=1/(Math.sqrt(Q*Q+Et*Et+Lt*Lt)||1);c[3*v+0]=Q*Y,c[3*v+1]=Et*Y,c[3*v+2]=Lt*Y}let u=new Int32Array(r),h=new Float64Array(r*3),d=1;for(;d<r*2;)d<<=1;let f=d-1,p=new Int32Array(d),x=0;for(let v=0;v<r;v++){let w=3*v,S=Math.trunc(s[w+0]*a),y=Math.trunc(s[w+1]*a),E=Math.trunc(s[w+2]*a),C=(Math.imul(S,73856093)^Math.imul(y,19349663)^Math.imul(E,83492791))&f;for(;;){let R=p[C];if(R===0){let D=3*x;h[D+0]=S,h[D+1]=y,h[D+2]=E,p[C]=x+1,u[v]=x++;break}let P=3*(R-1);if(h[P+0]===S&&h[P+1]===y&&h[P+2]===E){u[v]=R-1;break}C=C+1&f}}let m=new Int32Array(x+1);for(let v=0;v<r;v++)m[u[v]+1]++;for(let v=0;v<x;v++)m[v+1]+=m[v];let g=new Int32Array(r),_=m.slice(0,x);for(let v=0;v<l;v++){let w=3*v;g[_[u[w+0]]++]=v,g[_[u[w+1]]++]=v,g[_[u[w+2]]++]=v}let M=new Float32Array(r*3);for(let v=0;v<l;v++){let w=3*v,S=c[w+0],y=c[w+1],E=c[w+2];for(let C=0;C<3;C++){let R=w+C,P=u[R],D=0,G=0,L=0;for(let X=m[P],H=m[P+1];X<H;X++){let it=3*g[X],W=c[it+0],Z=c[it+1],Q=c[it+2];S*W+y*Z+E*Q>o&&(D+=W,G+=Z,L+=Q)}let B=1/(Math.sqrt(D*D+G*G+L*L)||1);M[3*R+0]=D*B,M[3*R+1]=G*B,M[3*R+2]=L*B}}return e.setAttribute("normal",new be(M,3,!1)),e}var{clamp:Dx}=Ie,q2=Math.PI*2;function Ox(n){let t=n,e=()=>(t=t*16807%2147483647)/2147483647;return{r:e,between:(i,r)=>i+(r-i)*e()}}function rp(n,t,e,i){let r=document.createElement("canvas");r.width=n,r.height=t,i(r.getContext("2d"));let s=new or(r);return s.colorSpace=Mn,s.anisotropy=e,s}function Fx(n,t,e,i,r,s,o){n.strokeStyle=t,n.lineWidth=e,n.beginPath(),n.moveTo(i,r),n.lineTo(s,o),n.stroke()}function Xr(n,t,e,i,r){n.beginPath(),n.ellipse(t,e,i,r,0,0,q2)}function Y2(n,t,e,{r:i,between:r}){n.fillStyle="#857a6a",n.fillRect(0,0,t,e);for(let o=0;o<18;o++)n.fillStyle=i()<.5?"rgba(60,50,40,.12)":"rgba(255,245,230,.08)",n.fillRect(i()*t,0,r(3,14),e);for(let o=0;o<90;o++){let a=i()*t,l=i()*6,c=r(.3,1.5);n.strokeStyle=i()<.7?`rgba(50,42,34,${r(.15,.35)})`:`rgba(255,248,235,${r(.08,.18)})`,n.lineWidth=r(.5,1.2),n.beginPath(),n.moveTo(a,0);for(let u=0;u<=e;u+=8)n.lineTo(a+Math.sin(u*.03+l)*c,u);n.stroke()}for(let o=0;o<7;o++){let a=i()*t,l=i()*e,c=r(30,140),u=r(1,2);Fx(n,"rgba(25,20,16,.75)",u,a,l,a+r(-2,2),l+c)}n.fillStyle="rgba(40,30,22,.7)";for(let o=0;o<4;o++){let a=i()*t,l=i()*e;Xr(n,a,l,r(2,4),r(4,7)),n.fill()}let s=n.createLinearGradient(0,0,0,e);s.addColorStop(0,"rgba(255,250,240,.06)"),s.addColorStop(1,"rgba(30,35,25,.35)"),n.fillStyle=s,n.fillRect(0,0,t,e)}function K2(n,{between:t}){n.fillStyle="#7d705e",n.fillRect(0,0,64,64),n.lineWidth=1.2;for(let e=14;e>0;e--)n.strokeStyle=e%2?"rgba(60,48,36,.45)":"rgba(255,240,215,.12)",Xr(n,32+t(-.6,.6),32+t(-.6,.6),e*2.2,e*2.1),n.stroke();Fx(n,"rgba(20,16,12,.8)",1.6,32,32,60,26),n.strokeStyle="rgba(40,32,24,.7)",n.lineWidth=3,Xr(n,32,32,30,30),n.stroke()}var oh=()=>$t("pileMats",()=>{let n=Ox(4711),t=rp(128,256,4,i=>Y2(i,128,256,n)),e=rp(64,64,4,i=>K2(i,n));return t.wrapS=e.wrapS=qn,{side:Ct(t),top:Ct(e)}}),Z2=.145,sh=.012,Ux=.05,ip=.05,J2=128,$2=[168,161,149],j2=[172,152,126],Q2=[138,133,124];function tw(n,{x0:t,x1:e,y0:i,y1:r,tone:s,nails:o},{r:a,between:l}){let c=e-t,u=r-i,h=s<.55?$2:s<.8?j2:Q2,d=l(-12,12),f=(m,g)=>{let[_,M,v]=[h[0]+d+m,h[1]+d+m,h[2]+d+m*.9].map(Math.trunc);return`rgba(${_},${M},${v},${g})`};n.fillStyle=f(0,1),n.fillRect(t,i,c,u),n.save(),n.beginPath(),n.rect(t,i,c,u),n.clip();let p=i+l(.15,.85)*u,x=t+l(.3,.7)*c;for(let m=1;m<=7;m++)n.strokeStyle=f(-30,l(.18,.32)),n.lineWidth=l(.6,1.2),Xr(n,x,p,c*.09*m,u*.035*m*m*.5+6*m),n.stroke();for(let m=0,g=Math.round(c*.9);m<g;m++){let _=t+a()*c,M=l(.3,1.2),v=a()*6,w=l(.01,.03);n.strokeStyle=a()<.7?f(-34,l(.12,.3)):f(26,l(.08,.2)),n.lineWidth=l(.5,1),n.beginPath(),n.moveTo(_,i);for(let S=i;S<=r;S+=8)n.lineTo(_+Math.sin(S*w+v)*M,S);n.stroke()}if(a()<.35){let m=t+l(.25,.75)*c,g=i+l(.1,.9)*u,_=l(1.5,3.5);n.fillStyle=f(-60,.85),Xr(n,m,g,_,_*1.5),n.fill(),n.strokeStyle=f(-40,.4),n.lineWidth=1;for(let M=1;M<4;M++)Xr(n,m,g,_+M*1.6,_*1.5+M*3),n.stroke()}for(let m=0;m<4;m++)n.fillStyle=a()<.5?"rgba(40,36,30,.08)":"rgba(255,250,240,.06)",n.fillRect(t,i+a()*u,c,l(10,50));for(let[m,g]of[[i,i+14],[r,r-14]]){let _=n.createLinearGradient(0,m,0,g);_.addColorStop(0,"rgba(40,42,30,.45)"),_.addColorStop(1,"rgba(40,42,30,0)"),n.fillStyle=_,n.fillRect(t,Math.min(m,g),c,14)}n.restore(),n.fillStyle="rgba(0,0,0,.35)",n.fillRect(t,i,1.2,u),n.fillStyle="rgba(255,250,240,.12)",n.fillRect(e-1.2,i,1.2,u);for(let m of o)for(let g of[.28,.72]){if(a()<.15)continue;let _=t+g*c+l(-1.5,1.5),M=m+l(-3,3);n.fillStyle="rgba(95,60,35,.12)",Xr(n,_,M,2.4,2.4),n.fill(),n.fillStyle=`rgba(30,25,22,${l(.35,.6)})`;let v=l(.7,1.05);Xr(n,_,M,v,v),n.fill()}}function ew(n,t,e,{r:i}){let r=n.getImageData(0,0,t,e),{data:s}=r;for(let o=0;o<s.length;o+=4){let a=(i()-.5)*14;s[o]+=a,s[o+1]+=a,s[o+2]+=a}n.putImageData(r,0,0)}function Oo(n,t,{seed:e,joists:i}){let r=Ox(e*7919%2147483647),{r:s,between:o}=r,a=Math.max(1,Math.round((n+sh)/(Z2+sh))),l=(n+sh)/a,c=[];for(let g=0;g<a;g++){let _=-n/2+g*l;c.push({x0:_,x1:_+(l-sh)*o(.94,1),z0:-t/2-o(0,ip),z1:t/2+o(0,ip),y:o(-.005,.004),tone:s()})}let u=t+2*ip,h=g=>(g+n/2)/n,d=g=>(g+u/2)/u,f=$t(`plankDeck${n},${t},${e}`,()=>{let g=(v,w)=>Math.min(w,Math.ceil(v*J2/4)*4),_=g(n,2048),M=g(u,1024);return rp(_,M,8,v=>{v.fillStyle="#2a2520",v.fillRect(0,0,_,M);for(let{x0:w,x1:S,z0:y,z1:E,tone:C}of c){let R=i.map(P=>d(P)*M);tw(v,{x0:h(w)*_,x1:h(S)*_,y0:d(y)*M,y1:d(E)*M,tone:C,nails:R},r)}ew(v,_,M,r)})}),p=.004,x=c.map(({x0:g,x1:_,z0:M,z1:v,y:w})=>{let S=new Kt(_-g,Ux,v-M).translate((g+_)/2,w-Ux/2,(M+v)/2),{position:y,uv:E}=S.attributes;for(let C=0;C<y.count;C++)E.setXY(C,h(Dx(y.getX(C),g+p,_-p)),1-d(Dx(y.getZ(C),M+p,v-p)));return S}),m=vr(x);for(let g of x)g.dispose();return new ie(m,Ct(f))}var Vn=[-1,1],Bx=16052454,$n=(n,t,e)=>new Kt(n,t,e),gl=(n,t,e,i)=>new Zt(n,t,e,i),Rn=6,Qe=7,an=2.4;function Hx(n,t){for(let[e,i]of[[-2.6,-3],[2.6,-3],[-2.6,3],[2.6,3],[0,3],[0,-3]])F(gl(.28,.28,3.4,5),t,e,.9,i,n)}function kx(n){for(let t of[-2.6,2.6,0])Zn(t,3,.45,n,.55)}function zx(n,t,e,i,r,{i:s,door:o}){let a=st(n,0,t,r),l=4.6,c=2.6,u=Qe/2+.02,h=Ct(kt.boards(i)),d=J(Bx);a.rotation.y=e,F(hn(Rn,l,Qe,2.2),h,0,an+l/2,0,a);let f=fl(Rn,c,Qe,h);f.position.y=an+l,a.add(f),dl(a,Rn,an+l,c,Qe,Ct(kt.roof()));for(let m of Vn)for(let g of Vn)F($n(.3,l,.3),d,m*Rn/2,an+l/2,g*Qe/2,a);Us(a,kt.door(o),1.9,3.2,0,an+1.6,u),Us(a,kt.window(),1.1,1.1,-1.9,an+3,u),Us(a,kt.window(),1.1,1.1,0,an+l+1,u),Us(a,kt.window(),1.3,1.1,Rn/2+.02,an+2.8,.8,Math.PI/2);let p=[15217451,16777215,16751135,15217451];for(let m=0;m<3;m++){let g=J(p[(m+s)%p.length]);F(new te(.28,6,4),g,1.1+m*.6,an+2.2-m%2*.4,Qe/2+.3,a)}let x=J(4074528);Hx(a,x),F(hn(Rn+.6,.35,3.2,2),Ct(kt.planks(9071176)),0,an,Qe/2+1.5,a);for(let m of[-2.9,2.9])F(gl(.22,.22,3,5),x,m,1,Qe/2+3,a);F(gl(.3,.25,.6,6),J(2763306),2.4,an+.45,Qe/2+2.6,a),F($n(.3,.4,.3),Pe(16773552),1.3,an+3.6,Qe/2+.3,a),kx(a)}function sp(n,t,e,i){let o=an+1.8,a=.6;Us(n,kt.sash(),1.3,1.8,t,o,e,i);for(let l of Vn){let c=l*(.65+a/2-.01),u=Ct(kt.shutter(8820074,l>0));F($n(a,1.8+.1,.08),u,i?t+.04:t+c,o,i?e+c:e+.04,n).rotation.y=i}}function Gx(n,t,e,i,r,s,o,a){let l=Oo(i,r,{seed:o,joists:a}),c=J(4866104),u=an+.025;l.position.set(t,an+.175,e),s&&(l.rotation.y=Math.PI/2),n.add(l);for(let h of a)s?F(sn(.12,.2,i-.3),c,t+h,u,e,n):F(sn(i-.4,.2,.12),c,t,u,e+h,n)}function Vx(n,t,e,i){let r=st(n,0,t,i),s=3.8,o=3.1,a=Ct(kt.lockpanel(10368550)),l=J(Bx);r.rotation.y=e,F(sn(Rn,s,Qe,2.2),a,0,an+s/2,0,r);let c=fl(Rn,o,Qe,a,{unit:2.2,lying:!0});c.position.y=an+s,r.add(c),dl(r,Rn,an+s,o,Qe,Ct(kt.tegel()),{close:!0,trim:l});for(let m of Vn)F(sn(Rn+.3,.16,.06),l,0,an+s,m*(Qe/2+.03),r);for(let m of Vn)for(let g of Vn)F(sn(.3,s,.3),l,m*Rn/2,an+s/2,g*Qe/2,r);sp(r,-1.45,Qe/2+.02,0),sp(r,Rn/2+.02,.6,Math.PI/2),sp(r,1.45,Qe/2+.02,0);let u=oh().side,h=(m,g)=>F(gl(.22,.22,3,5),u,m,1,g,r);Hx(r,u);let d=-Rn/2-2.2,f=Rn/2+.3,p=-Qe/2-.5;Gx(r,(d+f)/2,Qe/2+1.5,f-d,3.2,!1,11,[-1.2,0,1.2]);for(let m of[-2.9,2.9])h(m,Qe/2+3);let x=Qe/2-.1;Gx(r,-Rn/2-1.1,(x+p)/2,x-p,2.2,!0,12,[-.75,.75]);for(let m of[-3.6,-.5,2.6])h(-Rn/2-2,m),Zn(-Rn/2-2,m,.4,r,.55);kx(r)}var ah={w:7.6,d:8.4,base:1.5,h:5.4,rise:4.1,wall:.25},jn={w:3.9,h:4.4,corner:.75};function nw(n,t){let{w:e,d:i,base:r,h:s,rise:o,wall:a}=ah,{corner:l}=jn,c=jn.w/2,u=[[-e/2,0],[-c,0],[-c,jn.h-l],[-c+l,jn.h],[c-l,jn.h],[c,jn.h-l],[c,0],[e/2,0],[e/2,s],[0,s+o],[-e/2,s]],h=new kn(u.map(([x,m])=>new rt(x,m))),d=new lr(h,{depth:a,bevelEnabled:!1}),f=d.attributes.uv;for(let x=0;x<f.count;x++)f.setXY(x,f.getX(x)/2.2,f.getY(x)/2.2);let p=new ie(d,t);p.position.set(0,r,i/2-a),n.add(p)}function iw(n){let{w:t,d:e,base:i,h:r,wall:s}=ah,o=Ct(kt.boards(5913126,.5)),a=J(10123858),l=-e/2,c=t/2-s;for(let h of Vn)F(new De(e-2*s,r),o,h*(c-.01),i+r/2,0,n).rotation.y=-h*Math.PI/2;F(new De(t-2*s,r),o,0,i+r/2,l+s+.01,n);let u=new De(t-.5,e-.5);F(u,J(2759186),0,i+jn.h+.05,0,n).rotation.x=Math.PI/2,F($n(t-.5,.3,.3),a,0,i+jn.h-.1,e/2-.6,n);for(let h of Vn){let d=jn.w/2;F($n(.28,jn.h,.28),a,h*(d-.1),i+jn.h/2,l+1.2,n),F($n(.22,2.4,.22),a,h*(d-.75),i+jn.h-.9,l+1.2,n).rotation.z=h*.75}for(let h of Vn){for(let d of[1.9,2.8,3.6])F($n(.5,.06,3),a,h*(c-.3),i+d,-.6,n);F($n(.8,.12,2.4),a,h*(c-.45),i+.95,-1.8,n);for(let d of[-2.8,-.8])F($n(.1,.95,.1),a,h*(c-.45),i+.47,d,n)}}function rw(n){let{w:t,d:e,base:i}=ah,r=Ct(kt.planks(9071176)),s=-.6,o=2.3,a=jn.w/2,l=t/2-a+.35,c=(i+s)/2,u=e/2;for(let f of Vn)F(sn(l,i-s,e+o,1.2),r,f*(a+l/2),c,o/2,n);F(sn(jn.w,i-s,.8,1.2),r,0,c,.4-e/2,n);for(let f of Vn)F(gl(.17,.2,.42,7),J(9078140),f*(a+.25),i+.21,u+o-.3,n),Zn(f*(a+l/2),u+o,.5,n),Zn(f*a,u+o,.35,n)}function Wx(n,t,e,i){let r=st(t,0,e,n),{w:s,d:o,base:a,h:l,rise:c,wall:u}=ah,h=a+l/2,d=Ct(kt.lockpanel(i));nw(r,d);for(let x of Vn)F(hn(u,l,o-u,2.2),d,x*(s/2-u/2),h,-u/2,r);F(hn(s,l,u,2.2),d,0,h,u/2-o/2,r);let f=fl(s,c,u,d,{unit:2.2,h:l});f.position.set(0,a+l,u/2-o/2),r.add(f),dl(r,s,a+l,c,o,Ct(kt.platsvart()),{close:!0});for(let x of Vn)for(let m of Vn)F($n(.3,l,.3),J(7217176),x*s/2,h,m*o/2,r);iw(r);let p=new te(.26,10,6);return rw(r),r}var{rr:Be,rnd:zi,pick:qr}=qt;var Gs=10692383,Xx=15789280,sw=-40,Yx=n=>()=>(n=n*16807%2147483647)/2147483647,L5=Yx(4711);function*ow(n,t,e,i){let r=[],s=[];for(let o=t;o>e;o-=16,yield){let a=Be(12,18),l=-34-zi()*6,c=o-Be(0,6),u=i(l,c,a*1.1);s.push(Ds(a,u,0,c,n,{sy:.55})),r.push({x:u,z:c,r:a,y0:0,sy:.55})}for(let o=t-6;o>e;o-=22,yield){let a=Be(4,7),l=i(-23-zi()*3,o,a*1.1);Ds(a,l,0,o,n,{sy:.4}),r.push({x:l,z:o,r:a,y0:0,sy:.4})}for(let o=t-10;o>e;o-=24,yield){let a=Be(8,12);qd(a,-44,7,o,n),r.push({x:-44,z:o,r:a,y0:7,sy:.25})}for(let o of s)cl(o,.12,2.2);return r}function*aw(n,t,e){Wx(n,-17.25,t-7.4,Gs).rotation.y=Math.PI/2;let i=(s,o,a)=>{let l=a;for(let c of e){let u=(s-c.x)**2+(o-c.z)**2;u<c.r*c.r&&(l=Math.max(l,c.y0+c.r*c.sy*Math.sqrt(1-u/(c.r*c.r))))}return l},r=(s,o,a,l)=>{for(let[c,u,h]of s){let d=c+Be(-o,o),f=t+u+Be(-o,o),p=i(d,f,a)-l;dx(d,p,f,h*Be(.9,1.1),n,qr([5212718,6265396,4554538,6987840]))}};r([[-36,6,1.25],[-33,-5,1.1],[-47,-10,1.45],[-51,14,1.4],[-41,-22,1.25],[-56,1,1.6]],1.5,5.5,.6),r([[-25,7,.85],[-28,16,.95]],.8,.6,.4),yield}function*lw(n,t,e,i,{start:r,inGap:s,inMarina:o,keep:a}){let l=0;for(let c=t-8;c>e+8;c-=16,yield){if(r&&c===t+sw){yield*$u(90210,aw(n,c,i)),Vx(-17.5,c,Math.PI/2,n),l++;continue}let u=zi()<.72;if(!(o(c)||s(c,7.5)||u&&!a()))if(u){let h=qr([Gs,Gs,Gs,13214247,Xx,9382432]);zx(-17.5,c,Math.PI/2,h,n,{i:l++,door:h===Xx?2775706:8002068})}else{let h=np(n,qr([3108762,3111482,Gs]));h.position.set(-12,0,c),h.rotation.y=Be(-.3,.3)}}}function*cw(n,t,e,{start:i,keep:r}){for(let s=t-30;s>e;s-=70,yield){if(i&&s===t-30||!r())continue;let o=Math.PI/2+Be(-.25,.25),a=qr([16052194,15253834,Gs]),l={flag:zi()<.5,tiles:zi()<.4};$d(-50,8.5,s,o,a,n,l)}}function*uw(n,t,e,{inGap:i,keep:r}){let s=!1;for(let o=t-15;o>e;o-=38,yield){let a=30+Be(0,10),l=Be(12,20);Ds(l,a,-1,o,n,{sy:.5}),qd(l*.6,a+2,l*.35,o,n);for(let c=0;c<4;c++,yield){let u=a+Be(-l*.4,l*.5),h=o+Be(-l*.35,l*.35);i(h,7)||ul(u,l*.35,h,Be(.8,1.2),n)}zi()<.35?!i(o+2,9)&&r()&&$d(a+3,l*.38,o+2,-.5,qr([Gs,16052194]),n,{s:.85}):!s&&!i(o,6)&&zi()<.35&&(_x(a-l*.4,l*.25,o,n),s=!0)}}function*hw(n,t,e,{inGap:i}){for(let r=t-40;r>e;r-=55,yield){if(i(r,8))continue;let s=ep(n,qr(["#2456b8","#d8352a","#2f7a3a"]));s.position.set(15+Be(0,4),0,r),s.rotation.y=Be(-1,1)}}var qx=[2381114,2050611,2776636,3170102];function*fw(n,t,e,i){for(let r=t-2;r>e;r-=Be(2.2,3.6),yield){let s=-30-zi()*16,o=Be(1.1,1.6),a=qr(qx);i&&r<t-25&&r>t-62||ul(s,6.3,r,o,n,a)}for(let r=t-6;r>e;r-=14,yield){let s=Be(13,17),o=41+Be(0,5),a=r+Be(-3,3);cl(Ds(s,o,-1,a,n,{sy:.5}),.12,2.2);for(let l=0;l<9;l++){let c=a+Be(-s*.5,s*.5);ul(o+Be(-s*.45,s*.4),s*.33,c,Be(1,1.5),n,qr(qx))}}}function*dw(n,t,e,{start:i=!1,berths:r=null,gaps:s}){let o=Yx(i?1234:5678),a={start:i,keep:()=>o()<.2,inGap:(u,h)=>s.some(d=>Math.abs(d-u)<h),inMarina:u=>!!r&&u<t+r[0]+4&&u>t+r[1]-4},c=yield*ow(n,t,e,(u,h,d)=>{let f=(p,x,m)=>{let g=Math.max(0,h-p,x-h);g<d&&(u=Math.min(u,m-Math.sqrt(d*d-g*g)))};return i&&f(t-43,t-50.6,-21.5),r&&f(t+r[0]+1,t+r[1]-1,-21),u});for(let u=t-4;u>e;u-=11,yield)ul(-38-zi()*16,6.5,u+Be(-3,3),Be(.9,1.35),n);for(let u=t-20;u>e;u-=45,yield)a.inGap(u,6)||fx(-30-zi()*4,4.5,u,Be(.9,1.1),n);yield*cw(n,t,e,a),yield*lw(n,t,e,c,a),yield*uw(n,t,e,a),yield*hw(n,t,e,a),yield*$u(i?777:778,fw(n,t,e,i))}var Kx=(n,t,e)=>dw(n,t,e,{start:!0,berths:[-56,-100],gaps:[-118]});var lh={harbor:Kx},op={};var pw=-75,Zx=n=>op[Xd[n]].z??pw;function*mw(n,t){let[e,i]=t.split(">"),r=Zx(t),{from:s=lh[e],to:o=lh[i],ends:a,starts:l,yard:c,shore:u,floor:h}=op[Xd[t]];yield*s(n,0,r+a),c&&Ju(n,r+a,r,c()),u&&(yield*u(n,r)),yield*o(n,r-l,-No),h&&Ju(n,r,r-l,h())}function*gw(n){let t=new ue,e=lx();t.userData.notes=e,yield*n.includes(">")?mw(t,n):lh[n](t,0,-No);let i=yield*al(t,{lod:{side:!n.startsWith("harbor")}});return i.userData.notes=e,i}var ap=n=>Ns(gw(n));var xw={};var _w={},ch=[],uh=null;function Jx(n,t){let e=r=>!r.gate&&r.type===n,i=(xw[n]?.length??0)+(uh&&e(uh)?1:0)+ch.filter(e).length;for(let r=i;r<t;r++)ch.push({type:n,gate:!1})}function yw(n){let t=e=>e.gate&&e.type===n;!_w[n]&&!(uh&&t(uh))&&!ch.some(t)&&ch.push({type:n,gate:!0})}function $x(n){let t=ux(n.i).id+">"+n.id,{seq:e}=n;Jx(t,1),yw(t);for(let i of new Set(e))Jx(i,Math.min(5,e.filter(r=>r===i).length))}function vw(){$x(Jn[1]),$x(Jn[2])}vw();var xl=[];function Fo(n){for(let t=0;t<xl.length;t++){let e=xl[t];if(n<=e.z0&&n>e.z0-No)return e}return null}function hh(n){let t=Fo(n);return t?t.b&&n<=t.gateZ?t.b:t.a:Jn[0]}var Sw=.55,lp=We+.45;function jx(n){let t=Fo(n);return(t?t.b?n>t.edgeZ?t.a.floor:t.b.floor:t.a.floor:"sea")==="sea"?Sw:lp}var Qx=(n,t)=>xl.some(e=>e.gateZ!==null&&Math.abs(e.gateZ-n)<t);function t_(n){for(let t of xl){let e=n-t.z0;if(t.type==="forest@cave"&&e<Wr.z+14&&e>Wr.z-Wr.len-14||t.type==="forest@rail"&&Math.abs(e-Zd.z)<50)return!0}for(let t of fh)if(n<t.z0+12&&n>t.z1-12)return!0;return!1}var fh=[];var{clamp:e_}=Ie,_l=Math.PI/2,Vi={x:1.18,y:.33,r:.33},mh={y0:1.08,y1:1.6,front0:.62,front1:.3,back0:-1.66,back1:-1.52,z0:.79,z1:.66},Mw=.84,ph=-1.87,cp=1.89,Go=.07,Yr=.4;function Sr(n,t=0){let e=.075*e_((.66-n)/.46,0,1)**1.6,i=.03*e_((n-.78)/.32,0,1);return Mw*(1-e-i)+t}var up=n=>Math.sqrt(Math.max(0,1-n*n));function Ew(n){return n<-1.73?.97+.13*up((n+1.73)/.14):n<.66?1.1:n<1.62?1.1-.1*((n-.66)/.96)**2:.72+.28*up((n-1.62)/.27)}var i_=.15,r_=n=>Vi.y+Math.sqrt(Math.max(0,Yr*Yr-n*n));function n_(n){let t=Math.abs(n)-Vi.x;if(Math.abs(t)<Yr)return r_(t);let e=Math.max(0,ph+.1-n,n-(cp-.1))/.1;return i_+.1*(1-up(e))}function bw(){let t=[ph+Go+.001],e=[],i=(s,o)=>({x:s,bottom:n_(s),inset:Go*(1-Math.sin(o))});for(let s=0;s<=4;s++){let o=s/4*_l;e.push(i(ph+Go*(1-Math.cos(o)),o))}for(let s=ph+.1;s<cp-Go-.05;s+=.08)t.push(s);let r=[-Vi.x-Yr,-Vi.x+Yr,Vi.x-Yr,Vi.x+Yr];for(let s of[...t,...r].sort((o,a)=>o-a)){let o=r.indexOf(s);if(o<0)e.push({x:s,bottom:n_(s),inset:0});else{let a=[i_,r_(Yr)];o%2&&a.reverse();for(let l of a)e.push({x:s,bottom:l,inset:0})}}for(let s=4;s>=0;s--){let o=s/4*_l;e.push(i(cp-Go*(1-Math.cos(o)),o))}return e}function Tw({x:n,bottom:t,inset:e}){let i=Ew(n),r=Math.min(Go,(i-t)/2-.01),s=t+r,o=i-r,a=h=>Sr(h)-e,l=[],c=(h,d,f)=>{for(let p=0;p<=3;p++){let x=f+p/3*_l;l.push([n,d+Math.sin(x)*r,h+Math.cos(x)*r])}},u=[1,2,3,4,5,6,7].map(h=>s+(o-s)*h/8);c(a(s)-r,s,-_l);for(let h of u)l.push([n,h,a(h)]);c(a(o)-r,o,0),c(r-a(o),o,_l);for(let h of u.reverse())l.push([n,h,-a(h)]);return c(r-a(s),s,Math.PI),l}var s_=()=>$t("car.body",()=>{let n=bw().map(Tw),t=n[0].length,e=[],i=(a,l,c)=>e.push(...a,...l,...c);for(let a=0;a+1<n.length;a++)for(let l=0;l<t;l++){let c=(l+1)%t;i(n[a][l],n[a+1][c],n[a][c]),i(n[a][l],n[a+1][l],n[a+1][c])}let r=(a,l)=>{let c=[0,1,2].map(u=>a.reduce((h,d)=>h+d[u]/t,0));a.forEach((u,h)=>{let d=a[(h+1)%t];l?i(c,d,u):i(c,u,d)})};r(n[0],!1),r(n.at(-1),!0);let s=new Bt;s.setAttribute("position",new vt(e,3)),s.setAttribute("uv",new vt(new Float32Array(e.length/3*2),2));let o=Nx(s,.6);return s.dispose(),o}),o_=()=>$t("car.cabin",()=>{let{y0:n,y1:t,front0:e,front1:i,back0:r,back1:s,z0:o,z1:a}=mh,l=new Kt(1,1,1),c=l.attributes.position;for(let u=0;u<c.count;u++){let[h,d,f,p]=c.getY(u)>0?[i,s,t,a]:[e,r,n,o];c.setXYZ(u,c.getX(u)>0?h:d,f,Math.sign(c.getZ(u))*p)}return l.computeVertexNormals(),l}),ww=new A(-.6,1.3,0);function dh([n,t,e,i],[r,s],[o,a],l){let c=(g,_)=>n.clone().lerp(t,g).lerp(i.clone().lerp(e,g),_),u=[c(r,o),c(s,o),c(s,a),c(r,a)],h=t.clone().sub(n).cross(i.clone().sub(n)).normalize(),d=u[0].clone().add(u[2]).multiplyScalar(.5),f=h.dot(d.sub(ww))<=0;f&&h.negate();let p=new Bt,x=u.flatMap(g=>g.addScaledVector(h,l).toArray()),m=u.flatMap(()=>h.toArray());return p.setAttribute("position",new vt(x,3)),p.setAttribute("normal",new vt(m,3)),p.setAttribute("uv",new vt([0,0,1,0,1,1,0,1],2)),p.setIndex(f?[0,2,1,0,3,2]:[0,1,2,0,2,3]),p}var hp=(n,t)=>$t(`car.windows${n},${t}`,()=>{let{y0:e,y1:i,front0:r,front1:s,back0:o,back1:a,z0:l,z1:c}=mh,u=(m,g,_)=>new A(m,g,_),h=(m,g)=>[m-t,g+t],d=[u(r,e,l),u(r,e,-l),u(s,i,-c),u(s,i,c)],f=[u(o,e,-l),u(o,e,l),u(a,i,c),u(a,i,-c)],p=[dh(d,h(.07,.93),h(.1,.9),n),dh(f,h(.1,.9),h(.14,.86),n)];for(let m of[-1,1]){let g=[u(r,e,m*l),u(o,e,m*l),u(a,i,m*c),u(s,i,m*c)];p.push(dh(g,h(.06,.47),h(.1,.88),n),dh(g,h(.52,.95),h(.1,.88),n))}let x=vr(p);for(let m of p)m.dispose();return x});var Mr=Math.PI/2,Wi=[-1,1],fp=15921124,Aw=[5996468,15258746,12068382,3103290,fp,9422016,14711338,2763312,2056127,16762911],Rw=6,a_="ABCDEFGHJKLMNPRSTUVWXY",Cw=(n,t)=>$t("car.plate"+n+t,()=>Ht(128,32,e=>{let i=()=>a_[re(a_.length)];e.fillStyle=n,e.fillRect(0,0,128,32),e.strokeStyle="#222",e.lineWidth=2,e.strokeRect(2,2,124,28),e.fillStyle="#16161a",e.font="bold 24px Arial, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i()+i()+i()+" "+(100+re(900)),64,17)}));function Iw(){let n=Un(Aw),t=n===fp?2763312:oe()<.7?fp:n;return{body:J(n),roof:J(t),chrome:J(14212578,{emissive:2764338}),black:J(1908002),dark:J(1052692),rubber:J(2500138),glass:J(3821668,{emissive:923682}),lamp:J(16184030,{emissive:4867642}),amber:J(15763998,{emissive:3808774}),red:J(13115420,{emissive:3803142}),rim:oe()<.5?J(12896460):J(2895410)}}function Pw(n){let t=(e,i,r=0,s=0,o=0)=>{let a=new ie(e,i);return a.position.set(r,s,o),a.userData.hard=!0,n.add(a),a};return{add:t,box:(e,i,r,s,o,a,l)=>t(new Kt(e,i,r),s,o,a,l),disc:(e,i,r,s,o,a,l)=>t(new Zt(e,e,i,l),r,s,o,a),ring:(e,i,r,s,o,a,l,c)=>t(new rn(e,i,r,s),o,a,l,c)}}function Lw({add:n,disc:t,ring:e},i,r,s){let{y:o,r:a}=Vi,l=s*.7;t(a,.22,i.rubber,r,o,l,20).rotation.x=Mr,e(a-.05,.05,6,20,i.rubber,r,o,l+s*.1),t(.2,.03,i.rim,r,o,l+s*.11,18).rotation.x=Mr,e(.195,.016,5,20,i.chrome,r,o,l+s*.125),t(.065,.04,i.chrome,r,o,l+s*.13,12).rotation.x=Mr;for(let c=0;c<4;c++){let u=c*Mr+.4;t(.022,.02,i.dark,r+Math.cos(u)*.12,o+Math.sin(u)*.12,l+s*.128,6).rotation.x=Mr}n(new rn(.43,.045,6,18,Math.PI),i.black,r,o,s*Sr(.5,-.01))}function Nw({add:n,box:t,disc:e,ring:i},r){for(let s of Wi){let o=s*.58;e(.165,.16,r.body,1.83,.78,o,18).rotation.z=Mr,i(.135,.024,6,20,r.chrome,1.92,.78,o).rotation.y=Mr,n(new te(.125,14,10),r.lamp,1.9,.78,o).scale.x=.32,e(.04,.03,r.amber,1.89,.5,s*.67,10).rotation.z=Mr}t(.03,.3,.82,r.dark,1.88,.56,0);for(let s of[.4,.72])t(.04,.04,.88,r.chrome,1.9,s,0);for(let s of Wi)t(.04,.36,.04,r.chrome,1.9,.56,s*.44);for(let s=0;s<5;s++)t(.025,.016,.84,r.chrome,1.905,.46+s*.05,0);for(let s=-3;s<=3;s++)t(.02,.3,.01,r.chrome,1.9,.56,s*.11);t(.03,.04,.1,r.chrome,1.9,.86,0)}function l_({box:n},t,e){n(.07,.09,1.5,t.chrome,e*1.94,.36,0);for(let i of Wi)n(.2,.09,.06,t.chrome,e*1.86,.36,i*.79).rotation.y=e*i*.6;for(let i of Wi)n(.08,.26,.06,t.chrome,e*1.99,.4,i*.36)}function Dw({box:n},t){for(let e of Wi){let i=e*.7;n(.025,.32,.13,t.chrome,-1.875,.6,i),n(.03,.18,.1,t.red,-1.885,.66,i),n(.03,.08,.1,t.amber,-1.885,.51,i)}for(let e of[.42,.95])n(.012,.012,1.1,t.dark,-1.872,e,0);for(let e of Wi)n(.012,.53,.012,t.dark,-1.872,.685,e*.55);n(.03,.025,.16,t.chrome,-1.885,.8,0)}function Uw({add:n,box:t,disc:e},i,r){let a=.10666666666666667;for(let l=0;l<6;l++){let c=.44+a*l,u=Sr(c,.01),h=Sr(c+a,.01);t(.03,Math.hypot(a,h-u)+.004,.03,i.body,.7,c+a/2,r*(u+h)/2).rotation.x=r*Math.atan2(u-h,a)}t(1.5,.03,.02,i.chrome,0,.24,r*Sr(.24,.006)),t(.12,.025,.035,i.chrome,-.3,.97,r*Sr(.97,.015)),e(.012,.12,i.chrome,.48,1.13,r*Sr(1.1,.05),6).rotation.x=Mr,n(new te(.06,12,8),i.chrome,.48,1.15,r*Sr(1.1,.12)).scale.x=.5}function c_(){let n=new ue,t=Pw(n),{add:e,box:i}=t,r=Iw();e(s_(),r.body),e(o_(),r.body),e(hp(.004,.015),r.chrome),e(hp(.008,0),r.glass);let{front1:s,back1:o,y1:a,z1:l}=mh,c=new pr(s-o+.1,.08,l*2+.1,2,.035);e(c,r.roof,(s+o)/2,a+.035,0),i(2.9,.16,1.1,r.dark,0,.26,0);for(let d of Wi)i(.86,.42,1.2,r.dark,d*Vi.x,.58,0);for(let d of Wi)for(let f of Wi)Lw(t,r,d*Vi.x,f);Nw(t,r),l_(t,r,1),l_(t,r,-1);let u=re(Rw),h=(d,f,p)=>i(.02,.13,.52,J(16777215,{map:Cw(d,u)}),f,p,0);h("#f4f2ea",1.9,.24),Dw(t,r),h("#f2c81e",-1.885,.6);for(let d of Wi)Uw(t,r,d);for(let d of[-.12,.38])i(.02,.02,.5,r.black,.58,1.14,d).rotation.x=.2;return n}var Zr=[-1,1],gh=Math.PI*2,Ci=(n,t,e,i,r,s,o,a)=>F(hn(t,e,i,1),r,s,o,a,n),Ho=(n,t,e,i,r,s,o,a)=>F(new Kt(t,e,i),r,s,o,a,n),Kr=(n,t,e,i,r,s,o,a)=>F(new Zt(t,t,e,i),r,s,o,a,n),dp=(n,t,e,i,r,s,o,a)=>{for(let l of Zr)for(let c of Zr)Ho(n,t,e,i,r,l*s,o,c*a)},pp=.78,Bo=.5,xh=.46;function Ow(n){let t=new ue,e=J(2302758),i=J(13159632),r=J(9080982),s=Bo/2;t.rotation.x=Math.PI/2,t.scale.setScalar(xh),n.add(t);let o=(a,l,c,u,h)=>F(a,l,Math.cos(c)*u,h,Math.sin(c)*u,t);Kr(t,pp,Bo,28,e,0,0,0);for(let a of Zr)F(new rn(pp-.06,.08,6,28),e,0,a*s,0,t).rotation.x=Math.PI/2;for(let a=0;a<18;a++){let l=a/18*gh,c=(a%2?1:-1)*Bo*.22;o(new Kt(.09,Bo*.42,.13),e,l,pp+.035,c).rotation.y=-l}Kr(t,.47,Bo+.04,20,i,0,0,0),Kr(t,.4,Bo+.06,20,J(2763824),0,0,0);for(let a=0;a<5;a++){let l=a/5*gh;for(let c of Zr)o(new Kt(.1,.05,.36),i,l,.22,c*(s+.03)).rotation.y=Math.PI/2-l}for(let a of Zr){Kr(t,.13,.06,10,r,0,a*(s+.05),0);for(let l=0;l<5;l++)o(new Zt(.03,.03,.05,6),J(3816512),l/5*gh+.6,.08,a*(s+.08))}}var mp=()=>Ct(kt.boards(9067066,.8)),Fw={car(n){let t=c_();return t.position.y=-.92,n.add(t),[1.95,.8,.85]},sofa(n){let t=J(Un([9058858,3103370,5929530,14196778]));Ci(n,2.6,.55,1,t,0,-.2,0),Ci(n,2.6,.9,.3,t,0,.25,-.38);for(let e of Zr)Ci(n,.3,.75,1,t,e*1.2,.05,0);for(let e of Zr)Ci(n,1.15,.2,.8,J(15788248),e*.62,.12,.08);return[1.35,.6,.55]},fridge(n){return Ci(n,.9,1.9,.8,J(15921902),0,0,0),Ho(n,.06,.5,.06,J(10133668),.32,.35,.43),Ho(n,.92,.04,.04,J(13158596),0,.3,.41),[.45,.95,.42]},wardrobe(n){Ci(n,1.4,2.2,.7,mp(),0,0,0);for(let t of Zr)Ho(n,.05,.2,.05,J(14200906),t*.06,.1,.37);return Ho(n,.02,2,.02,J(3810324),0,0,.36),[.7,1.1,.36]},bathtub(n){return Ci(n,1.9,.7,.9,J(16053490),0,0,0),Ho(n,1.6,.05,.62,J(6994136),0,.34,0),dp(n,.12,.2,.12,J(14200906),.8,-.42,.35),[.95,.42,.45]},chair(n){let t=J(Un([15217451,2056127,16053492,9067066]));return Ci(n,.5,.08,.5,t,0,-.05,0),Ci(n,.5,.5,.06,t,0,.24,-.22),dp(n,.06,.45,.06,t,.21,-.3,.21),[.27,.5,.27]},table(n){return Ci(n,1.6,.12,1,mp(),0,.4,0),dp(n,.1,.8,.1,mp(),.7,0,.42),[.8,.46,.5]},barrel(n){Kr(n,.3,.9,14,J(Un([3107482,14168875,3111482])),0,0,0);for(let t of[-.3,.3])Kr(n,.315,.05,14,J(3816e3),0,t,0);return[.3,.45,.3]},roof(n){let t=J(Un([10133668,11028282,9083550]));for(let e=0;e<6;e++)Ci(n,.34,.06,2.4,t,-.85+e*.34,0,0).rotation.z=(e%2?1:-1)*.35;return[1,.2,1.2]},tyre(n){return Ow(n),[.8*xh,.8*xh,.3*xh]},trampoline(n){Kr(n,1.6,.12,14,J(1908002),0,.3,0),F(new rn(1.6,.08,4,16),J(3126090),0,.32,0,n).rotation.x=Math.PI/2;for(let t=0;t<4;t++){let e=t/4*gh;Kr(n,.05,.7,4,J(10133668),Math.cos(e)*1.4,-.05,Math.sin(e)*1.4)}return[1.6,.4,1.6]}};function u_(n){let t=new ue,e=Fw[n](t);return qg(t),{g:t,h:e}}var{rr:Bs}=qt,f_=80,Gw="car tyre roof barrel chair fridge tyre roof sofa table barrel trampoline".split(" ");function Bw(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),i=e.createImageData(128,128),r=[[4,.5],[8,.27],[16,.15],[32,.08]].map(([a,l])=>({f:a,amp:l,v:Array.from({length:a*a},oe)})),s=a=>a*a*(3-2*a);for(let a=0;a<128;a++)for(let l=0;l<128;l++){let c=0;for(let{f:h,amp:d,v:f}of r){let p=l/128*h,x=a/128*h,m=Math.floor(p),g=Math.floor(x),_=s(p-m),M=s(x-g),v=(S,y)=>f[y%h*h+S%h],w=S=>v(m,S)*(1-_)+v(m+1,S)*_;c+=d*(w(g)*(1-M)+w(g+1)*M)}let u=(a*128+l)*4;i.data[u]=i.data[u+1]=i.data[u+2]=Math.min(255,Math.max(0,(c-.1)*300))|0,i.data[u+3]=255}e.putImageData(i,0,0);let o=new or(t);return o.wrapS=o.wrapT=qn,o}var Hw=`uniform float uTime, uH, uK; varying float vH; varying vec2 vUv; varying vec3 vN, vV;
    void main() {
      float h = position.y + 0.5, a0 = atan(position.z, position.x);
      float r = (3.5 + 14.0 * pow(h, 2.8) + 14.0 * smoothstep(0.78, 1.0, h)) * uK;
      float lump = 1.0 + 0.10 * sin(a0 * 3.0 + h * 18.0 - uTime * 2.2) + 0.06 * sin(a0 * 5.0 - h * 31.0 + uTime * 1.3);
      vec3 c = vec3(6.0 * sin(3.1416 * h * 0.9) + 3.0 * h + 1.8 * sin(uTime * 0.9 - h * 3.0) * (1.0 - h), 0.0, 1.4 * cos(uTime * 0.7 - h * 2.5) * (1.0 - h));
      vec3 n = vec3(position.x, 0.0, position.z), p = c + n * r * lump + vec3(0.0, h * uH, 0.0);
      vec4 wp = modelMatrix * vec4(p, 1.0);
      vN = normalize(mat3(modelMatrix) * n); vV = normalize(cameraPosition - wp.xyz); vH = h; vUv = uv;
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,kw=`uniform sampler2D uNoise; uniform float uTime, uSpd, uA, uGrow; uniform vec3 uDark, uLit, uRim, uSun; varying float vH; varying vec2 vUv; varying vec3 vN, vV;
    void main() {
      float spd = mix(0.42, 0.1, pow(vH, 0.7)) * uSpd, k = mix(1.0, 0.35, vH);
      vec2 uv = vec2(vUv.x + vH * 1.2 * k - uTime * spd, vH * 13.0 - uTime * 0.06);
      float band = texture2D(uNoise, uv).r * 0.65 + texture2D(uNoise, uv * vec2(1.0, 2.6) + vec2(-uTime * spd * 1.6, 0.3)).r * 0.35;
      float f = abs(dot(vN, vV)), side = dot(vN, uSun) * 0.5 + 0.5;
      float a = smoothstep(0.32, 0.62, band * 0.55 + f * 0.7) * smoothstep(0.0, 0.1, vH) * (1.0 - smoothstep(0.9, 1.0, vH)) * smoothstep(1.0 - uGrow * 1.15, 1.12 - uGrow * 1.15, vH);
      vec3 col = mix(uDark, uLit, clamp(band * 0.6 + side * 0.45 - vH * 0.3, 0.0, 1.0)) + uRim * pow(1.0 - f, 3.0) * side;
      gl_FragColor = vec4(col, a * uA);
      #include <colorspace_fragment>
    }`,zw=n=>3.5+14*n**2.8,Vw=(n,t)=>6*Math.sin(Math.PI*n*.9)+3*n+1.8*Math.sin(t*.9-n*3)*(1-n),yl={uTime:{value:0},uGrow:{value:0},uA:{value:0}};function h_(n,t,{width:e,speed:i,dark:r,lit:s}){let o=new yn({vertexShader:Hw,fragmentShader:kw,transparent:!0,depthWrite:!1,side:ye,uniforms:{uNoise:{value:n},uH:{value:f_},uK:{value:e},uSpd:{value:i},uDark:{value:new It(r)},uLit:{value:new It(s)},uRim:{value:new It(6965800)},uSun:{value:new A(-1,.15,.55).normalize()}}});Object.assign(o.uniforms,yl);let a=new ie(new Zt(1,1,1,40,56,!0),o);return a.frustumCulled=!1,a.renderOrder=t,a}var Ww=n=>({obj:u_(n).g,y:Bs(2,64),angle:Bs(0,6.3),speed:Bs(1.3,2),out:Bs(2,7),spin:[Bs(-1.5,1.5),Bs(-2,2),Bs(-1.5,1.5)]});function Xw(n,t,e,i){let{obj:r,y:s,spin:o}=n;if(n.angle-=t*n.speed*(1.7-s/80),r.visible=s>(1-i)*70,!r.visible)return;let a=s/f_,l=zw(a)+n.out;r.position.set(Math.cos(n.angle)*l+Vw(a,e),s,Math.sin(n.angle)*l),r.rotation.set(e*o[0],n.angle+e*o[1],e*o[2])}function qw(){let n=new ue,t=kr(Bw);n.visible=!1,ge.add(n),n.add(h_(t,2,{width:1,speed:1,dark:1316120,lit:5920854}),h_(t,3,{width:1.2,speed:.6,dark:1974308,lit:6447196}));let e=Gw.map(Ww);for(let{obj:s}of e)n.add(s);let i=0,r=s=>Fo(s)?.type==="farm@field";return{update(s,o,a){let l=r(a.z-150)||r(a.z-260);if(i=Ie.clamp(i+(l?s/6:-s/4.5),0,1),n.visible=i>.001,!n.visible)return;let c=Ie.smoothstep(i,.3,1);yl.uGrow.value=c*c*(3-2*c),yl.uA.value=Ie.smootherstep(i,0,1),yl.uTime.value=o,n.position.set(-40,We,a.z-175);for(let u of e)Xw(u,s,o,yl.uGrow.value)}}}var d_=qw();function Yw(){let t=new Float32Array(2100);for(let r=0;r<700;r++){let s=oe()*Math.PI*2,o=.06+oe()*.92,a=Math.sqrt(1-o*o);t.set([Math.cos(s)*a*850,o*850,Math.sin(s)*a*850],r*3)}let e=new So({color:16777215,size:2,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1}),i=new _s(new Bt,e);return i.geometry.setAttribute("position",new be(t,3)),i.frustumCulled=!1,i.visible=!1,ge.add(i),i}var Kw=()=>Ht(64,64,n=>{let t=n.createRadialGradient(32,32,8,32,32,32);t.addColorStop(0,"rgba(255,250,228,1)"),t.addColorStop(.42,"rgba(255,250,228,1)"),t.addColorStop(.5,"rgba(255,238,200,.35)"),t.addColorStop(1,"rgba(255,238,200,0)"),n.fillStyle=t,n.fillRect(0,0,64,64),n.fillStyle="rgba(200,196,180,.5)",n.beginPath(),n.arc(26,28,4,0,7),n.arc(38,36,3,0,7),n.fill()});function Zw(){let n=new Nr({map:Kw(),fog:!1,transparent:!0,depthWrite:!1,opacity:0}),t=new ds(n);return t.scale.set(80,80,1),t.visible=!1,ge.add(t),t}var vl=Yw(),Sl=Zw(),p_=new A(.38,.4,-.84).normalize().multiplyScalar(800);var{rr:_h,rnd:Jw}=qt,Er=.24,gp=new Tn({color:9085112,fog:!1}),xp=new Tn({color:16777215,fog:!1}),Hs=new ue;ge.add(Hs);function m_(n,t,e=1,i=1){let r=Math.sqrt(1+Er*Er)-Er,s=Math.sqrt((e*r+Er)**2-Er*Er),o=[];for(let a=0;a<=32;a++){let l=s*(1-a/32);o.push(new rt(i*n*l,t/2-t*(Math.sqrt(l*l+Er*Er)-Er)/r))}return new Fa(o,48)}for(let n=0;n<22;n++){let t=-900+n*85+_h(-30,30),e=_h(110,260),i=e*_h(.9,1.4),r=-720+_h(-60,40),s=Jw()*6;F(m_(i,e),gp,t,e/2-25,r,Hs).rotation.y=s,F(m_(i,e,.3,1.04),xp,t,e/2-25+.5,r,Hs).rotation.y=s}function vh(n,t=1){let e=st(0,0,0,n);e.scale.setScalar(t),F(new te(.6,7,5),J(16777215),0,0,0,e).scale.set(.7,.7,1.6);let r=[];for(let s of[-1,1]){let o=st(s*.3,.1,0,e);F(new Kt(2.6,.08,.8),J(11187648),s*1.3,0,0,o),F(new Kt(.8,.09,.6),J(2236962),s*2.3,0,0,o),r.push([o,s])}return e.userData.wings=r,e}var g_=.46,$w=.8;function jw(){let n=new hi([[0,-.34,.36],[0,-.2,.17],[0,-.07,.04],[0,.03,-.1],[0,.045,-.28],[0,.035,-.44]].map(E=>new A(...E))),t=64,e=24,i=.66,r=.08,s=.92,o=(E,C,R,P,D)=>{let G=Math.min(1,Math.max(0,(E-C)/(R-C)));return P+(D-P)*(.5-.5*Math.cos(G*Math.PI))},a=E=>{let C=E<.38?o(E,r,.38,.25,.24):o(E,.38,i,.24,.235);return E>i?C*Math.sqrt(Math.max(0,1-((E-i)/(1-i))**2)):E<r?C*Math.sqrt(Math.max(0,1-((r-E)/r)**2)):C},l=[0,.3,-.7],c=[.36,.3,.725],u=n.getLength(),h=.5/t,d=[],f=[],p=[],x=[],m=[],g=[],_=new A(1,0,0),M=new A,v=new A,w=new A,S=new A;for(let E=0;E<=t;E++){let C=E/t,R=n.getPointAt(C),P=a(C),D=Math.max(0,C-h),G=Math.min(1,C+h),L=Math.max(-25,Math.min(25,(a(G)-a(D))/((G-D)*u))),B=Math.min(1,Math.max(0,(C-g_)/($w-g_))),X=B*B*(3-2*B),H=X<.5?[1-2*X,2*X,0]:[0,2-2*X,2*X-1];n.getTangentAt(C,v),M.crossVectors(v,_).normalize();let it=null;for(let W=0;W<=e;W++){let Z=W/e*Math.PI*2-Math.PI/2,Q=Math.cos(Z),Et=Math.sin(Z),Lt=R.x+_.x*Q*P*s+M.x*Et*P,Y=R.y+_.y*Q*P*s+M.y*Et*P,gt=R.z+_.z*Q*P*s+M.z*Et*P;d.push(Lt,Y,gt),w.copy(_).multiplyScalar(Q/s).addScaledVector(M,Et).normalize().addScaledVector(v,-L).normalize();let At=Lt+l[0],zt=Y+l[1],St=gt+l[2],Xt=Math.sqrt((At/c[0])**2+(zt/c[1])**2+(St/c[2])**2),Le=1-Math.min(1,Math.max(0,(Xt-1)/.55));Le>0&&(S.set(At/c[0]**2,zt/c[1]**2,St/c[2]**2).normalize(),w.lerp(S,Le*Le*(3-2*Le)).normalize()),f.push(w.x,w.y,w.z);let Vt=Math.atan2(Lt,-gt)/(Math.PI*2);if(it!==null&&(Vt+=Math.round(it-Vt)),it=Vt,p.push(Vt,.5+Y*1.5),m.push(0,1,2,0),g.push(H[0],H[1],H[2],0),E<t&&W<e){let ne=E*(e+1)+W;x.push(ne,ne+1,ne+e+1,ne+1,ne+e+2,ne+e+1)}}}let y=new Bt;return y.setAttribute("position",new vt(d,3)),y.setAttribute("normal",new vt(f,3)),y.setAttribute("uv",new vt(p,2)),y.setAttribute("skinIndex",new fs(m,4)),y.setAttribute("skinWeight",new vt(g,4)),y.setIndex(x),y}function Qw(n,t,e){let i=new gs,r=new gs,s=new En;i.position.copy(t.position),r.position.copy(t.position),r.updateMatrix=function(){this.quaternion.slerpQuaternions(s,t.quaternion,.5),$e.prototype.updateMatrix.call(this)},n.add(i,r);let o=new ms(jw(),e);return o.position.copy(t.position),o.frustumCulled=!1,n.add(o),n.updateWorldMatrix(!0,!0),o.bind(new ba([i,r,t])),o}function tA(n){let t=new je(.08,.44,28);t.rotateX(-Math.PI/2),F(t,J(16172057,{emissive:3811840}),0,-.01,-.53,n).scale.y=.7;for(let e of[-1,1])F(new te(.036,20,14),Pe(15917168),e*.2,.11,-.26,n),F(new te(.02,16,12),Pe(1118481),e*.225,.112,-.275,n)}var yh=(n,t)=>new vs(sl(n,t),10);function eA(n){let t=[[-.28,0],[.28,0],[.32,-.75],[0,-.68],[-.32,-.75]],e=J(15921906,{side:ye,emissive:2763306});F(yh(t,.3),e,0,.05,.6,n).rotation.x=-Math.PI/2}function nA(n,t,{grey:e,light:i,white:r,black:s}){let o=st(0,0,0,n);o.scale.x=t;let a=st(.28,.12,-.2,o);a.rotation.order="YXZ";let l=st(0,0,0,a);l.rotation.x=-Math.PI/2;let c=(f,p,x,m=l)=>F(yh(f,.28),p,0,0,x,m);c([[0,.28],[1.3,.2],[1.3,-.5],[0,-.42]],e,0),c([[0,.28],[1.3,.2],[1.3,.02],[0,.1]],i,.004);for(let f=0;f<5;f++)c([[f*.26,-.38],[.3+f*.26,-.42],[.24+f*.26,-.62],[f*.26,-.58]],r,.003+f*3e-4);let u=st(1.3,0,0,a),h=st(0,0,0,u);h.rotation.x=-Math.PI/2,c([[-.02,.2],[.55,.12],[.6,-.45],[-.02,-.5]],e,0,h);let d=Pe(16777215,{side:ye});for(let f=0;f<7;f++){let p=st(.45,.06-f*.085,.006+f*.001,h),x=1.15-f*.06;p.rotation.z=.08-f*.12;let m=[[0,.1],[x*.45,.11],[x*.45,-.1],[0,-.1]],g=[[x*.44,.11],[x*.8,.1],[x,.02],[x*.85,-.09],[x*.44,-.1]];F(yh(m,.2),e,0,0,0,p),F(yh(g,.45),s,0,0,.001,p),f<2?F(new Oi(.055,5),d,x*.8,0,.002,p):F(new Oi(.04,4),d,x*.97,0,.002,p)}return{shoulder:a,hand:u,mats:[e,i,r]}}function iA(n){let t=st(0,0,0,n),e=J(16747034,{emissive:3807744});t.visible=!1;let i=[-.13,.13].map(r=>{let s=st(r,-.21,.05,t),o=st(0,-.21,0,s);F(new Zt(.035,.0325,.21,5),e,0,-.105,0,s),F(new Zt(.0325,.03,.21,5),e,0,-.105,0,o);for(let a of[-.5,0,.5]){let l=new bi(.014,.17,4,10);F(l,e,Math.sin(a)*.09,-.2,-Math.cos(a)*.09,o).rotation.set(Math.PI/2,0,a,"YXZ")}return{hip:s,knee:o}});return{legs:t,joints:i}}function x_(){let n=new ue,t=st(0,0,0,n),e=Ct(kt.feather(16185078,"rgba(190,195,205,.5)",3),{emissive:2763306}),i=Ct(kt.feather(9938097,"rgba(95,110,125,.7)",3),{emissive:1317408});F(new te(.5,12,9),e,0,0,0,t).scale.set(.72,.6,1.45);let r=new te(.51,12,6,0,Math.PI*2,0,Math.PI*.42);F(r,i,0,.02,.05,t).scale.set(.72,.6,1.4);let s=st(0,.3,-.7,t),o=Qw(t,s,e);tA(s),eA(t);let a=(f,p)=>Ct(kt.feather(f,p,3),{side:ye,emissive:1054236}),l={grey:a(9938097,"rgba(95,110,125,.75)"),light:a(12042956,"rgba(130,140,150,.6)"),white:a(16448250,"rgba(200,205,210,.7)"),black:J(1447450,{side:ye})},c=[-1,1].map(f=>nA(t,f,l)),{legs:u,joints:h}=iA(t);n.userData={body:t,head:s,headSkin:o,wings:c,legs:u,legJ:h};let d=[t,s,u,...h.flatMap(f=>[f.hip,f.knee]),...c.flatMap(f=>[f.shoulder,f.hand])];return Zu(n,d,{flat:!0}),n.traverse(f=>{f.isMesh&&(f.castShadow=!0)}),n}var{rr:Ml,rnd:y_}=qt,rA=[["#e0a020","#9a6410"],["#d86a1a","#8a3e0c"],["#c23a1e","#7a1e0e"],["#e8c040","#a07c18"],["#b8761c","#6e4410"]],sA=(n,t)=>Ht(64,64,e=>{e.clearRect(0,0,64,64),e.fillStyle=n,e.beginPath(),e.moveTo(32,4),e.bezierCurveTo(52,16,54,38,32,54),e.bezierCurveTo(10,38,12,16,32,4),e.fill(),e.strokeStyle=t,e.lineCap="round",e.lineWidth=2.4,e.beginPath(),e.moveTo(32,62),e.lineTo(32,8),e.stroke(),e.lineWidth=1.4;for(let i=0;i<4;i++){let r=46-i*9;e.beginPath();for(let s of[-1,1])e.moveTo(32,r),e.lineTo(32+s*(11-i*1.5),r-7);e.stroke()}});function v_(n){let t=new De(.42,.42),e=rA.map(([r,s])=>Pe(16777215,{map:sA(r,s),alphaTest:.5,side:ye})),i=Array.from({length:40},()=>{let r=new ie(t,e[0]);return r.visible=!1,n.add(r),{obj:r,ph:y_()*6,fall:Ml(.7,1.3),sway:Ml(1.4,2.2),yaw:y_()*6}});return function(s,o,a,l){for(let{obj:c,ph:u,fall:h,sway:d,yaw:f}of i){if(!l){c.visible=!1;continue}let p=c.position;(!c.visible||p.y<.5||p.z>a.z+3)&&(c.visible=!0,c.material=Un(e),p.set(a.x+Ml(-14,14),a.y+Ml(1,12),a.z-Ml(8,70)));let x=Math.sin(o*d+u);p.y-=h*(.75+.5*Math.abs(Math.cos(o*d+u)))*s,p.x+=x*s*1.6,c.rotation.set(-1.1+x*.5,f+o*.4,x*.6,"YXZ")}}}function S_(n,t){let e=st(0,0,0,n),i=st(0,0,0,e),r=J(16052194),s=J(15129803),o=Pe(1315348),a=(f,p,x,m,g,_,M,v)=>F(new Kt(f,p,x),m,g,_,M,v);e.scale.setScalar(t),a(1.35,1.2,2.5,r,0,1.3,-.05,i),a(1.25,1.15,1,r,0,1.42,.85,i),a(1.3,1.1,.9,s,0,1.36,-1.05,i),a(.18,.2,.2,s,0,1.5,-1.52,i);let l=.5,c=st(0,1.55,1.25,i);c.rotation.x=l,a(.72,.7,1,r,0,0,.35,c);let u=st(0,-.1,.95,c);u.rotation.x=-.35,a(.62,.55,.62,r,0,0,.05,u),a(.38,.32,.46,s,0,-.08,.42,u),a(.16,.12,.1,o,0,-.02,.66,u);for(let f of[-1,1])a(.07,.08,.05,o,f*.17,.1,.33,u),F(new te(.11,10,8),r,f*.22,.27,-.05,u).scale.set(1,1,.55);let h=[],d=[];for(let[f,p]of[[-.42,.9],[.42,.9],[-.44,-.95],[.44,-.95]]){let x=st(f,1.1,p,i);a(.44,.62,.5,r,0,-.26,0,x);let m=st(0,-.52,0,x);a(.38,.5,.42,r,0,-.22,0,m),a(.46,.16,.62,s,0,-.5,.08,m),h.push(x),d.push({g:m,base:0,sign:p>0?1:-.8})}return mr(e),Ai(e),Object.assign(e.userData,{body:i,legs:h,knees:d,neck:c,neckX:l,kneeK:.55}),e}var{rr:El,rnd:_p}=qt,{clamp:M_}=Ie,oA=1.4;function E_({body:n,legs:t,knees:e,kneeK:i},r,s,o){n.position.y=Math.abs(Math.sin(r))*o*(s>.2?1:.3),n.rotation.z=Math.sin(r)*.03*(s/.4);for(let a=0;a<t.length;a++){let l=r+(a===0||a===3?0:Math.PI),{g:c,base:u,sign:h}=e[a];t[a].rotation.x=Math.sin(l)*s,c.rotation.x=u+h*Math.max(0,-Math.cos(l))*1.2*i*(s/.4)}}var aA=n=>n.sniff<0&&n.sniff>-1.6;function lA(n,t,e){let{bear:i,sd:r}=n,s=aA(n)?0:oA,o=Math.sin(n.t*.35)*.18;n.sniff<-1.6&&(n.sniff=El(2.5,5)),n.z+=Math.cos(o)*s*t,n.x+=Math.sin(o)*s*t*.6,n.ph+=t*s*2.3,E_(i.userData,n.ph,s>0?.35:0,.03),i.position.set(n.x,We,n.z),i.rotation.y=o;let{neck:a}=i.userData,l=M_(1+(n.z-e+40)/30,0,1),c=s?.5-l*.45:1.25;a.rotation.x+=(c-a.rotation.x)*Math.min(1,t*3),a.rotation.y=l*-r*.5}function cA(n,t,e,i){let{bear:r}=t,s=r.position,o=n.x+(e?-1:1)*1.3*n.sd,a=n.z-3.4-e*1.8;n.fresh&&s.set(o,We,a);let l=M_((a-s.z)*1.6,0,3.2);s.z+=l*i,s.x+=(o-s.x)*Math.min(1,i),r.rotation.y=Math.sin(n.t*1.1+e)*.3,t.ph+=i*(l*3.2+.5),E_(r.userData,t.ph,l>.2?.45:.1,.06),r.userData.neck.rotation.x=.5+Math.sin(n.t*2+e*2)*.25}function b_(n,t){let e=o=>{let a=S_(n,o);return a.visible=!1,{bear:a,ph:_p()*6}},i=Array.from({length:2},()=>({...e(1),cubs:[e(.5),e(.44)],on:!1,n:2,t:0,sniff:0,x:0,z:0,sd:1})),r=(o,a)=>{o.on=a,o.bear.visible=a,o.cubs.forEach((l,c)=>l.bear.visible=a&&c<o.n)},s=6;return function(a,l,c){if(c&&(s-=a)<=0){s=El(14,22);let u=i.find(d=>!d.on),h=l.z-El(110,150);u&&t(h)&&t(h-6)&&(u.t=0,u.fresh=!0,u.sniff=El(1,3),u.sd=_p()<.5?-1:1,u.x=u.sd*El(15.6,17.6),u.z=h,u.n=_p()<.55?2:1,r(u,!0))}for(let u of i)if(u.on){if(!c||u.z>l.z+16){r(u,!1);continue}u.t+=a,u.sniff-=a,lA(u,a,l.z);for(let h=0;h<u.n;h++)cA(u,u.cubs[h],h,a);u.fresh=!1}}}var{rr:yp,rnd:vp}=qt,Sh=Math.PI,T_=Sh*2,ko=[{wing:"#ec7c12",dark:"#1a1008",dots:"#fff6e0",edge:10},{wing:"#f4dc3a",dark:"#6a5a10",edge:2,mark:uA},{wing:"#f6f4ec",dark:"#2a2a2a",edge:0,mark:hA},{wing:"#3a8ae8",dark:"#0e1a3a",dots:"#e8f4ff",edge:8},{wing:"#c8202a",dark:"#1a0a0a",dots:"#fff0e8",edge:8,mark:fA},{wing:"#8a4ad0",dark:"#1c0e30",dots:"#f4e8ff",edge:8},{wing:"#3cb86a",dark:"#0e2a18",dots:"#eaffef",edge:8},{wing:"#f27ab4",dark:"#3a0e24",dots:"#fff0f8",edge:8},{wing:"#22bcc4",dark:"#08282c",dots:"#e8ffff",edge:8}];function mi(n,t,e,i,r){n.fillStyle=r,n.beginPath(),n.arc(t,e,i,0,T_),n.fill()}function uA(n){mi(n,60,36,3,"#e87a1a"),mi(n,54,90,3,"#e87a1a")}function hA(n,t){mi(n,116,10,22,t),mi(n,66,38,5,t)}function fA(n){for(let[t,e,i]of[[100,22,11],[72,96,9]])mi(n,t,e,i,"#1a1020"),mi(n,t,e,i*.75,"#3a6ae8"),mi(n,t,e,i*.4,"#f4e8c8"),mi(n,t,e,i*.22,"#1a1020")}function dA(){let n=new Path2D;return n.moveTo(2,46),n.bezierCurveTo(30,18,80,4,122,6),n.bezierCurveTo(126,26,118,50,104,64),n.bezierCurveTo(70,66,30,64,2,62),n.closePath(),n}function pA(){let n=new Path2D;return n.moveTo(2,58),n.bezierCurveTo(40,54,96,58,100,76),n.bezierCurveTo(102,96,80,116,56,116),n.bezierCurveTo(30,116,8,100,2,84),n.closePath(),n}function mA(n,t,{dots:e,edge:i}){let r=(o,a)=>n.isPointInPath(t,o,a),s=i*1.1;for(let o=0;o<160;o++){let a=6+o*37%122,l=2+o*53%124;r(a,l)&&!(r(a+s,l)&&r(a,l+s)&&r(a-s,l)&&r(a,l-s))&&mi(n,a,l,1.9,e)}}function gA(n,t,e){let{dark:i,edge:r}=e;n.save(),n.clip(t),n.fillStyle=e.wing,n.fillRect(0,0,128,128),n.fillStyle="rgba(0,0,0,0.18)",n.beginPath(),n.ellipse(0,60,26,30,0,0,T_),n.fill(),n.strokeStyle=i,n.lineCap="round",n.lineWidth=r?4:1.4;for(let s=0;s<7;s++){let o=Math.cos(-1.15+s*.36),a=Math.sin(-1.15+s*.36);n.beginPath(),n.moveTo(2,60),n.quadraticCurveTo(40*o,60+40*a,140*o,60+140*a),n.stroke()}r&&(n.lineWidth=r*2,n.stroke(t)),e.dots&&mA(n,t,e),e.mark?.(n,i),n.restore()}var w_=n=>Pe(16777215,{map:$t("fly"+n,()=>Ht(128,128,t=>{t.clearRect(0,0,128,128);for(let e of[pA(),dA()])gA(t,e,ko[n]);ko[n].dots&&(mi(t,104,18,2.6,ko[n].dots),mi(t,110,26,2.6,ko[n].dots),mi(t,96,22,2.6,ko[n].dots))})),alphaTest:.5,side:ye}),xA=new De(.56,.56).rotateX(Sh/2).translate(.28,0,0);function _A(){let n=new ue,t=Pe(1709070),e=[];for(let i of[-1,1]){let r=st(i*.015,0,0,n),s=new ie(xA,w_(0));s.scale.x=i,r.add(s),e.push([r,i]),F(new Zt(.004,.004,.2,3),t,i*.04,.03,.25,n).rotation.set(Sh/2-.4,0,-i*.35)}return F(new Zt(.022,.012,.3,5),t,0,0,0,n).rotation.x=Sh/2,F(new te(.03,6,4),t,0,0,.16,n),{obj:n,wings:e}}function A_(n){let t=Array.from({length:3},()=>{let s={..._A(),ph:vp()*6};return s.obj.scale.setScalar(.6),s.obj.visible=!1,n.add(s.obj),s}),e=[];function i(){if(!e.length){e=ko.map((s,o)=>o);for(let s=e.length-1;s>0;s--){let o=Math.floor(vp()*(s+1));[e[s],e[o]]=[e[o],e[s]]}}return e.pop()}function r({obj:s,wings:o},a){let l=w_(i());for(let[c]of o)c.children[0].material=l;s.position.set((vp()<.5?-1:1)*yp(4,10),We+yp(.8,3),a),s.visible=!0}return function(o,a,l,c){for(let u of t){let{obj:h,wings:d,ph:f}=u;if(!c){h.visible=!1;continue}(!h.visible||h.position.z>l.z+4)&&r(u,l.z-yp(30,90));let p=Math.sin(a*1.3+f)*1.5,x=Math.cos(a*.9+f),m=Math.sin(a*17+f);h.position.x+=p*o,h.position.y+=(Math.sin(a*2.1+f)*.8+m*.35)*o,h.position.z+=x*o,h.rotation.set(-.25,Math.atan2(p,x),-p*.15);for(let[g,_]of d)g.rotation.z=_*(.45+m*.8)}}}var Mh=[[0,.1],[.55,.22],[1.15,.3],[1.7,.12],[1.55,-.2],[1.25,-.05],[1.05,-.38],[.75,-.16],[.5,-.42],[.25,-.18],[0,-.3]];function yA(n,t,e,i=1){let r=[];for(let o=1;o<Mh.length-1;o++)for(let[a,l]of[Mh[0],Mh[o],Mh[o+1]])r.push(t*a*i,Math.sin(a*1.6)*.08*i,l*i);let s=new Bt;s.setAttribute("position",new vt(r,3)),s.computeVertexNormals(),F(s,e,0,0,0,n)}function R_(n,t){let e=st(0,0,0,n),i=J(3812400),r=J(2760742,{side:ye}),s=[];e.scale.setScalar(t),F(new te(.2,12,8),i,0,0,0,e).scale.set(.9,.85,1.35);let o=st(0,.06,.26,e);F(new te(.13,12,8),i,0,0,0,o),F(new te(.06,8,6),J(4864060),0,-.03,.11,o).scale.set(1.2,.8,.9);for(let a of[-1,1]){F(new je(.06,.2,8),i,a*.07,.15,-.01,o).rotation.z=-a*.35,F(new te(.022,6,4),Pe(16765562),a*.055,.03,.115,o);let l=st(a*.12,.03,.02,e);yA(l,a,r,.62),s.push([l,a])}for(let a of[-1,1])F(new te(.04,6,4),i,a*.07,-.05,-.27,e);return{g:e,wings:s}}var{rr:Wn,rnd:bh}=qt,{clamp:C_}=Ie,Eh=new A;function I_(n){let{target:t,pos:e}=n;if(n.crossing)n.side=-n.side,n.crossing=!1;else if(bh()<.18){n.crossing=!0,t.set(Wn(-4,4),We+Wn(15.2,16.2),e.z+Wn(-6,6));return}t.set(n.side*Wn(7.6,10.8),We+Wn(3,13.5),e.z+Wn(-14,10))}function vA(n,t){n.g.visible=!0,n.side=bh()<.5?-1:1,n.crossing=!1,n.pos.set(n.side*Wn(8,10.5),We+Wn(4,12),t),n.vel.set(0,0,Wn(-5,5)),I_(n),n.rate=Wn(10,14)}function SA(n,t){let{g:e,pos:i,vel:r,target:s}=n;Eh.subVectors(s,i),Eh.length()<1.8&&I_(n),Eh.normalize().multiplyScalar(n.glide>0?6.5:7.5),r.lerp(Eh,Math.min(1,t*2.4)),i.addScaledVector(r,t),n.crossing||(i.x=n.side*C_(Math.abs(i.x),7.2,11.2));let o=Math.atan2(r.x,r.z),a=Math.atan2(Math.sin(o-n.yaw),Math.cos(o-n.yaw));n.yaw=o,n.roll+=(C_(-a/Math.max(t,.001)*.28,-.9,.9)-n.roll)*Math.min(1,t*5),e.position.copy(i),e.rotation.set(-Math.atan2(r.y,Math.hypot(r.x,r.z))*.7,o,n.roll,"YXZ")}function MA(n,t){if(n.next-=t,n.next<=0&&(n.next=Wn(.5,1.8),n.glide=bh()<.35?Wn(.18,.45):0,n.rate=Wn(9,15)),n.glide-=t,n.glide>0){for(let[e,i]of n.wings)e.rotation.z+=(i*-.15-e.rotation.z)*Math.min(1,t*10);return}n.ph+=t*(n.rate+Math.max(0,n.vel.y)*1.5);for(let[e,i]of n.wings)e.rotation.z=i*(Math.sin(n.ph)*.95+.15)}function P_(n,t){let e=Array.from({length:10},()=>{let{g:i,wings:r}=R_(n,Wn(.55,.8));return i.visible=!1,{g:i,wings:r,pos:new A,vel:new A,target:new A,side:1,crossing:!1,ph:bh()*6,rate:11,glide:0,next:1,yaw:0,roll:0}});return function(r,s,o){for(let a of e){if(!o){a.g.visible=!1;continue}if(!a.g.visible||a.pos.z>s.z+6||a.pos.z<s.z-140){let l=s.z-Wn(30,120);if(!t(l)){a.g.visible=!1;continue}vA(a,l)}SA(a,r),MA(a,r)}}}var Th=[-1,1];function L_(){let n=new ue,t=st(0,0,0,n),e=J(11036730),i=J(6962722),r=[],s=[];F(new Kt(.7,.75,1.7),e,0,1.6,0,t),F(new Kt(.55,.5,.2),J(16052454),0,1.7,-.86,t);let o=st(0,1.9,.75,t);F(new Kt(.32,.9,.35),e,0,.4,.05,o).rotation.x=.35,F(new Kt(.34,.36,.7),e,0,.85,.35,o);for(let l of Th)F(new je(.1,.35,4),e,l*.18,1.1,.2,o).rotation.z=-l*.6;let a=(l,c)=>{let u=st(l,1.3,c?.65:-.65,t),h=st(0,0,0,u),d=c?.65:.67,f=c?0:.25,p=m=>F(new Kt(.12,d+.06,.12),i,0,-d/2,0,m);h.rotation.x=f,p(h);let x=st(0,-d,0,h);x.rotation.x=-2*f,p(x),r.push(u),s.push({g:x,base:-2*f,sign:c?1:-.8})};for(let l of[!0,!1])for(let c of Th)a(c*.22,l);return n.userData={body:t,legs:r,knees:s},mr(n),Ai(n),n}function N_(n,t){let e=st(0,0,0,n),i=st(0,0,0,e),r=J(Un([9075306,6969932,10127992])),s=J(15394008),o=J(3813416),a=[],l=.55;e.scale.setScalar(t),F(new Kt(.75,.72,1.6),r,0,1.45,0,i),F(new Kt(.62,.5,.5),s,0,1.38,.72,i);let c=st(0,1.6,.8,i);c.rotation.x=l,F(new Kt(.36,.8,.4),s,0,.35,0,c);let u=st(0,.78,.1,c);u.rotation.x=-.4,F(new Kt(.34,.34,.62),r,0,0,.18,u),F(new Kt(.26,.24,.16),o,0,-.04,.5,u);for(let h of Th)EA(u,h),F(new Kt(.06,.06,.04),Pe(1118481),h*.17,.06,.24,u);for(let h of[.6,-.6])for(let d of Th){let f=st(d*.24,1.15,h,i);F(new Kt(.15,1.15,.15),r,0,-.57,0,f),F(new Kt(.18,.12,.2),o,0,-1.12,.02,f),a.push(f)}return F(new Kt(.2,.2,.16),s,0,1.6,-.82,i),e.userData={body:i,legs:a,neck:c,neckX:l},mr(e),Ai(e),e}function EA(n,t){let e=J(14207144),i=st(t*.12,.18,0,n);i.rotation.set(-.6,0,-t*.45),F(new Zt(.035,.045,.95,5),e,0,.45,0,i);for(let[r,s]of[[.35,.9],[.65,-.8],[.85,.7]])F(new Zt(.025,.03,.35,4),e,0,r,.12,i).rotation.x=s}var D_=Math.PI,Jr=[-1,1];function He(n,t,[e,i,r],[s,o,a],{tilt:l=0,seg:c=28}={}){let u=F(new te(1,c,Math.round(c*.7)),t,e,i,r,n),h=u.geometry.attributes.position;for(let d=0;d<h.count;d++){let f=h.getX(d),p=h.getY(d),x=h.getZ(d),m=Math.hypot(f,p,x)/(Math.abs(f)**3+Math.abs(p)**3+Math.abs(x)**3)**(1/3);h.setXYZ(d,f*m,p*m,x*m)}return u.geometry.computeVertexNormals(),u.scale.set(s,o,a),u.rotation.x=l,u}var F_=n=>{let t=new ue;return t.userData={body:st(0,0,0,t),legs:[],knees:[],kneeBend:n},t};function G_(n){return mr(n),Ai(n),n}function B_(n,t,e,i,r){let s=st(0,-e,0,t);return s.rotation.x=i,n.push({g:s,base:i,sign:r?1:-.8}),s}function H_(){let n=F_(.7),{body:t}=n.userData,e=J(15902384),i=J(14715544);He(t,e,[0,.64,0],[.36,.31,.62],{seg:40}),He(t,e,[0,.67,-.46],[.335,.285,.32]),He(t,e,[0,.65,.4],[.32,.275,.28]),He(t,e,[0,.6,.6],[.24,.21,.2]);let r=st(0,.7,.66,t);r.rotation.x=.18,He(r,e,[0,0,.12],[.24,.21,.2]),He(r,e,[0,-.06,.38],[.15,.13,.16]),F(new Zt(.13,.13,.06,20),i,0,-.06,.53,r).rotation.x=D_/2;for(let o of Jr)F(new te(.022,10,6),Pe(5909040),o*.05,-.06,.565,r),F(new te(.03,10,8),Pe(1118481),o*.15,.08,.3,r),He(r,e,[o*.16,.22,.22],[.1,.025,.12],{tilt:.7}).rotation.z=o*.35;for(let o of Jr)U_(n,o*.21,.42,!0);for(let o of Jr)U_(n,o*.22,-.48,!1);let s=st(0,.84,-.76,t);return F(new rn(.07,.022,8,16,5),i,0,0,-.04,s).rotation.y=D_/2,Object.assign(n.userData,{tail:s,tailX:0}),G_(n)}function U_(n,t,e,i){let{body:r,legs:s,knees:o}=n.userData,a=J(15902384),l=st(t,i?.4:.55,e,r),c=st(0,0,0,l);i||(c.rotation.x=-.45,He(c,a,[0,-.084,0],[.115,.15,.162],{seg:20}),c=st(0,-.2,0,c),c.rotation.x=.85,He(c,a,[0,0,0],[.06,.0675,.07125],{seg:14}));let u=i?.19:.165,[h,d]=i?[.09,.1]:[.1,.12];He(c,a,[0,-u*.36,0],[h,u*.66,d],{seg:20});let f=B_(o,c,u,i?0:-.4,i);He(f,a,[0,0,0],[.06875,.0825,.0715],{seg:14}),F(new bi(.055,.016,6,12),a,0,-.069,0,f),He(f,a,[0,-.129,.005],[.06325,.0605,.066],{seg:12}),F(new Zt(.0595,.07,.06,14),J(6965828),0,-.162,.012,f),s.push(l)}function k_(){let n=F_(.8),{body:t}=n.userData,e=TA(),i=J(16052972),r=J(15245472);He(t,e,[0,1.06,-.02],[.42,.42,.95],{seg:40}),He(t,e,[0,1.09,.56],[.37,.39,.48]),He(t,e,[0,1.12,-.64],[.39,.36,.44]);for(let o of Jr)He(t,e,[o*.24,1.34,-.7],[.13,.1,.16]);He(t,e,[0,.86,.02],[.37,.24,.72]),He(t,e,[0,1.2,.96],[.24,.3,.38],{tilt:-.35}),He(t,i,[0,.9,.98],[.08,.22,.26]),bA(t,e,i,r),He(t,r,[0,.62,-.42],[.19,.12,.2]);for(let o of Jr)for(let a of[-.08,.08])F(new Zt(.022,.026,.1,8),r,o*.08,.49,-.42+a,t);for(let o of Jr)O_(n,e,o*.24,.66,!0);for(let o of Jr)O_(n,e,o*.25,-.7,!1);let s=st(0,1.44,-1,t);return F(new bi(.03,.8,4,10),i,0,-.42,0,s),He(s,J(1908002),[0,-.9,0],[.065,.13,.065],{seg:14}),s.rotation.x=.12,Object.assign(n.userData,{tail:s,tailX:.12}),wA(n,e),G_(n)}function bA(n,t,e,i){let r=st(0,1.22,1.22,n);r.rotation.x=.55,He(r,t,[0,0,.1],[.23,.21,.26]),He(r,e,[0,-.02,.38],[.17,.15,.25]),He(r,i,[0,-.04,.58],[.2,.135,.12]);for(let s of Jr)F(new Kt(.05,.05,.02),Pe(5909040),s*.08,-.03,.69,r),F(new te(.035,12,8),Pe(1118481),s*.205,.05,.18,r),He(r,t,[s*.3,.08,0],[.13,.04,.075]).rotation.z=-s*.15,F(new je(.04,.17,10),J(15260864),s*.15,.22,-.04,r).rotation.set(-.5,0,-s*.6)}function O_(n,t,e,i,r){let{body:s,legs:o,knees:a}=n.userData,l=.36,c=.3,u=st(e,.78,i,s),h=st(0,0,0,u);r||(h.rotation.x=c),He(h,t,[0,-l*.3,r?.01:0],[r?.1:.13,l*.72,r?.13:.18]);let d=B_(a,h,l,r?0:-c,r);He(d,t,[0,0,0],[.068,.075,.072],{seg:16}),F(new bi(.055,.24,6,14),t,0,-.16,0,d),F(new Zt(.07,.085,.1,16),J(3814448),0,-.37,.012,d),o.push(u)}function TA(){let n=Array.from({length:20},()=>new Ce(Un([-1,1])*de(.15,.45),de(.75,1.55),de(-1.05,1.3),de(.17,.32))),t=new Ss({color:16777215});return t.customProgramCacheKey=()=>"cowSpots",t.onBeforeCompile=e=>{e.uniforms.uSpots={value:n},e.vertexShader=`attribute vec3 aRoot;
varying vec3 vRoot;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vRoot = aRoot;`),e.fragmentShader=`uniform vec4 uSpots[20];
varying vec3 vRoot;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float d = 9.0;
      for (int i = 0; i < 20; i++) { vec3 q = vRoot - uSpots[i].xyz; q.y *= 1.15; d = min(d, length(q) / uSpots[i].w); }
      float f = smoothstep(0.93, 1.0, d);
      if (vRoot.y < 0.42) f = 1.0;
      diffuseColor.rgb = mix(vec3(0.0116, 0.0116, 0.0152), vec3(0.905, 0.888, 0.838), f);`)},t}function wA(n,t){n.updateMatrixWorld(!0);let e=new A;n.traverse(i=>{if(i.material!==t)return;let r=i.geometry.attributes.position,s=new Float32Array(r.count*3);for(let o=0;o<r.count;o++)e.fromBufferAttribute(r,o).applyMatrix4(i.matrixWorld).toArray(s,o*3);i.geometry.setAttribute("aRoot",new be(s,3))})}var{rr:gi,rnd:Sp,pick:AA}=qt,wh=[0,Math.PI,Math.PI,0],RA={stride:9,bob:.7,swing:.8,phases:[0,0,1.6,1.6]},Mp={pig:{slow:.42,stride:7.4,bob:.03,swing:.42,phases:wh},cow:{slow:.36,stride:3.9,bob:.03,swing:.34,phases:wh},reindeer:{stride:1.6,bob:.08,swing:.55,phases:wh}},z_=(n,t)=>({...n,stride:t*n.stride});function V_(n,{landAt:t,worldAt:e}){let i=[],r=3;function s(u,h,d,f,p,x,m){u.position.set(-h*d,We,f),u.rotation.y=h*Math.PI/2,n.add(u),i.push({obj:u,t:p,sd:h,speed:x,gait:m})}let o={forest(u,h,d){r=gi(7,13);for(let f=0;f<d;f++)s(L_(),u,40+f*3.5,h+gi(-3,3),-f*.35,gi(13,16),RA)},farm(u,h,d){r=gi(6,11);let f=AA(["pig","cow"]),p=gi(3.2,4.2)*Mp[f].slow,x=z_(Mp[f],p);for(let m=0;m<d;m++){let g=f==="pig"?H_():k_(),_=gi(9,18)+m*3;s(g,u,_,h+gi(-4,4),Sp(),p,x)}},fell(u,h,d){r=gi(9,15);let f=gi(6,7.5),p=z_(Mp.reindeer,f);for(let x=0;x<d+1;x++)s(N_(null,gi(.9,1.05)),u,34+x*2.6,h+gi(-4,4),-x*.25,f,p)}};function a(u){let[{obj:h}]=i.splice(u,1);n.remove(h),Po(h)}function l(u,h,d){if(r-=u,r<=0&&o[d]){let f=Sp()<.5?-1:1,p=h.z-gi(65,110),x=1+Math.floor(Sp()*3);t(p)&&e(p)===d?o[d](f,p,x):r=1}for(let f=i.length-1;f>=0;f--){let p=i[f],x=p.obj.position;p.t+=u,p.t>0&&(x.x+=p.sd*p.speed*u,CA(p.obj.userData,p.t,p.gait)),(Math.abs(x.x)>46&&p.t>1||x.z>h.z+20||!t(x.z))&&a(f)}}function c(){for(;i.length;)a(0)}return{update:l,clear:c}}function CA({body:n,legs:t,knees:e,kneeBend:i=1,tail:r,tailX:s,neck:o,neckX:a},l,{stride:c,bob:u,swing:h,phases:d}){let f=l*c;n.position.y=Math.abs(Math.sin(f))*u,n.rotation.x=Math.cos(f)*.15*u/.7;for(let p=0;p<t.length;p++)t[p].rotation.x=Math.sin(f+d[p])*h;if(e)for(let p=0;p<e.length;p++){let{g:x,base:m,sign:g}=e[p];x.rotation.x=m+g*Math.max(0,-Math.cos(f+wh[p]))*1.2*i}r&&(r.rotation.z=Math.sin(l*2.2)*.18,r.rotation.x=s+Math.sin(f*2)*.05),o&&(o.rotation.x=a+Math.sin(f*2)*.03)}var{rr:bl,rnd:q_}=qt,W_=20,X_=40;function IA(n){let t=new ue;return t.userData.geese=Array.from({length:9},(e,i)=>{let r=Math.ceil(i/2)*(i%2?1:-1),s=vh(t,1.4);return s.position.set(-n*Math.abs(r)*2.6,0,r*2.6),s.rotation.y=n*Math.PI/2,s}),t}function Y_(n){let t=10,e=null,i=0,r=1,s=0,o=0;function a(){e&&(n.remove(e),Po(e),e=null)}function l(c,u,h,d){if(t-=c,t<=0&&d&&(t=bl(22,35),r=q_()<.5?-1:1,e=IA(r),s=bl(38,55),o=bl(110,160),i=0,n.add(e)),!e)return;i+=c;let{geese:f}=e.userData;e.position.set(h.x-r*(180-360*i/W_),s+Math.sin(i*.5)*2,h.z-o);for(let p=0;p<f.length;p++)for(let[x,m]of f[p].userData.wings)x.rotation.z=m*Math.sin(u*4+p*.6)*.5;i>W_&&a()}return{update:l,clear:a}}function PA(){let n=new ue,t=["#e8332b","#ffd21f","#1f5fbf","#ffffff","#2fb34a","#ff9a1f"],e=Ht(64,32,s=>{for(let o=0;o<8;o++)s.fillStyle=t[o%t.length],s.fillRect(o*8,0,8,32)}),i=[];F(new te(9,16,12),Ct(e),0,14,0,n).scale.y=1.2,F(new je(4,6,16,1,!0),Ct(e),0,3.5,0,n).rotation.x=Math.PI,F(hn(2.2,1.6,2.2,1),Ct(kt.planks(9071176)),0,-1.5,0,n);for(let[s,o]of[[-1,-1],[1,-1],[-1,1],[1,1]])i.push(new A(s,-.7,o),new A(s*2.6,1,o*2.6));let r=new Bt().setFromPoints(i);return n.add(new xs(r,new Ur({color:3811872}))),n}function K_(n){let t=PA(),e=15,i=0,r=0;return t.visible=!1,n.add(t),function(o,a,l){e-=o,e<=0&&i<=0&&(e=bl(40,60),i=X_,r=(q_()<.5?-1:1)*bl(60,120)),t.visible=i>0,t.visible&&(i-=o,r-=Math.sign(r)*o*1.5,t.position.set(l.x+r,70+Math.sin(a*.3)*4,l.z-330),t.scale.setScalar(Math.min(1,i/3,(X_-i)/3)))}}var{rr:Ep,rnd:Z_}=qt,bp="255,244,200";function LA(){return Ht(16,64,n=>{let t=n.createLinearGradient(0,0,0,64);t.addColorStop(0,`rgba(${bp},0)`),t.addColorStop(.3,`rgba(${bp},.55)`),t.addColorStop(1,`rgba(${bp},0)`),n.fillStyle=t,n.fillRect(0,0,16,64);let e=n.createLinearGradient(0,0,16,0);e.addColorStop(0,"rgba(0,0,0,1)"),e.addColorStop(.5,"rgba(0,0,0,0)"),e.addColorStop(1,"rgba(0,0,0,1)"),n.globalCompositeOperation="destination-out",n.fillStyle=e,n.fillRect(0,0,16,64)})}function J_(n){let t=LA(),e=Array.from({length:8},()=>{let i=new Tn({map:t,transparent:!0,depthWrite:!1,blending:Ts,fog:!1,opacity:0,side:ye}),r=new ie(new De(1,1),i);return r.userData.ph=Z_()*6,n.add(r),r});return function(r,s,o,a){for(let l of e){let c=l.position,u=l.material;(c.z>o.z+5||Math.abs(c.z-o.z)>200)&&(c.set((Z_()<.5?-1:1)*Ep(7,24),We+12,o.z-Ep(40,160)),l.scale.set(Ep(2.5,6),30,1)),l.lookAt(o.x,c.y,o.z),l.rotation.z=.35;let h=(.22+Math.sin(s*.7+l.userData.ph)*.08)*a;u.opacity+=(h-u.opacity)*Math.min(1,r*1.5),l.visible=u.opacity>.01}}}var NA=new Set(["forest","rainforest","farm"]);function $_(n,{landAt:t,worldAt:e}){let i=V_(n,{landAt:t,worldAt:e}),r=J_(n),s=A_(n),o=b_(n,f=>t(f)&&e(f)==="fell"),a=K_(n),l=P_(n,f=>e(f)==="cave"),c=v_(n),u=Y_(n);function h(f,p,{cam:x,region:m,grey:g,night:_,playing:M}){let v=m.env;i.update(f,x,v),r(f,p,x,v==="forest"?(1-g)*(1-_*.6):0),s(f,p,x,NA.has(v)&&_<.5),o(f,x,v==="fell"),l(f,x,v==="cave"),c(f,p,x,m.leaves),u.update(f,p,x,M),a(f,p,x)}function d(){i.clear(),u.clear()}return{update:h,clear:d}}var zo={clear:{dark:0,grey:0,rain:0,snow:0,fogNear:1,fogFar:1},cloudy:{dark:.22,grey:.45,rain:0,snow:0,fogNear:.85,fogFar:.85},rain:{dark:.32,grey:.6,rain:.75,snow:0,fogNear:.6,fogFar:.7},mist:{dark:.12,grey:.5,rain:0,snow:0,fogNear:.08,fogFar:.38},snow:{dark:.08,grey:.25,rain:0,snow:1,fogNear:.75,fogFar:.8}},DA=Object.keys(zo.clear),Ah=new It(9279654),j_=30;function Q_(n,t){return new yn({transparent:!0,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uCam:{value:new A},uAmt:{value:0}},vertexShader:`uniform float uTime; uniform vec3 uCam; uniform float uAmt; varying float vA; ${n}`,fragmentShader:`varying float vA; ${t}`})}function UA(){let t=[],e=[];for(let s=0;s<1400;s++){let o=[de(-32,32),de(0,34),de(-70,6)];t.push(...o,...o),e.push(0,1)}let i=new Bt;i.setAttribute("position",new vt(t,3)),i.setAttribute("off",new vt(e,1));let r=Q_(`attribute float off;
      void main(){ vec3 p = position; p.y = mod(p.y - uTime * 30.0, 34.0) - 4.0; p += uCam; p += off * vec3(0.35, -1.6, 0.6);
        vA = step(fract(position.x * 7.13 + position.z * 3.7), uAmt) * (0.55 - off * 0.35);
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,"void main(){ if (vA < 0.01) discard; gl_FragColor = vec4(0.82, 0.88, 0.96, vA); }");return new xs(i,r)}function OA(){let t=[];for(let r=0;r<1100;r++)t.push(de(-30,30),de(0,30),de(-66,0));let e=new Bt;e.setAttribute("position",new vt(t,3));let i=Q_(`void main(){ vec3 p = position; float ph = position.x * 1.7 + position.z * 0.9;
        p.y = mod(p.y - uTime * 3.0, 30.0) - 4.0; p.x += sin(uTime * 1.2 + ph) * 0.9; p.z = mod(p.z + uTime * 12.0, 66.0) - 60.0; p += uCam;
        vA = step(fract(position.x * 5.31 + position.z * 2.7), uAmt);
        vec4 mv = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = clamp(110.0 / -mv.z, 1.5, 7.0); }`,`void main(){ if (vA < 0.5) discard; vec2 q = gl_PointCoord - 0.5; float a = smoothstep(0.25, 0.08, dot(q, q));
        if (a < 0.01) discard; gl_FragColor = vec4(1.0, 1.0, 1.0, 0.9 * a); }`);return new _s(e,i)}var FA=["#ff3b30","#ff9500","#ffcc00","#34c759","#32ade6","#5856d6","#af52de"];function GA(){let n=Ht(8,64,o=>{let a=o.createLinearGradient(0,0,0,64),l=o.createLinearGradient(0,0,0,64);FA.forEach((c,u)=>a.addColorStop(.15+u*.7/6,c));for(let[c,u]of[[0,0],[.2,1],[.8,1],[1,0]])l.addColorStop(c,`rgba(0,0,0,${u})`);o.fillStyle=a,o.fillRect(0,0,8,64),o.globalCompositeOperation="destination-in",o.fillStyle=l,o.fillRect(0,0,8,64)}),t=380,e=new cr(t,t+60,64,1,0,Math.PI),{uv:i,position:r}=e.attributes;for(let o=0;o<r.count;o++)i.setXY(o,.5,(Math.hypot(r.getX(o),r.getY(o))-t)/60);let s=new Tn({map:n,transparent:!0,opacity:0,depthWrite:!1,fog:!1,blending:Ts,side:ye});return new ie(e,s)}function t1(n){let t={...zo.clear},e=UA(),i=OA(),r=GA(),s=zo.clear,o=0;e.frustumCulled=i.frustumCulled=!1;for(let h of[e,i,r])h.visible=!1,n.add(h);function a(h){zo[h]!==s&&(s===zo.rain&&h==="clear"&&(o=j_),s=zo[h])}function l(h,d,f,p){let x=h.material.uniforms;x.uTime.value=f,x.uCam.value.copy(p.position),x.uAmt.value=d,h.visible=d>.02}function c(h,d,f){let p=1-Math.exp(-h*.5);for(let m of DA)t[m]+=(s[m]-t[m])*p;l(e,t.rain,d,f),l(i,t.snow,d,f),o=Math.max(0,o-h);let x=Math.min(1,o/4,(j_-o)/4)*.55*(1-t.grey);r.material.opacity+=(x-r.material.opacity)*Math.min(1,h*2),r.visible=r.material.opacity>.01,r.position.set(f.position.x*.8+120,-40,f.position.z-700)}function u(h,d,f,p,x){let{a:m,b:g,c:_}=h.material.uniforms;m.value.lerp(Ah,t.grey*.75),g.value.lerp(Ah,t.grey*.5),_.value.lerp(Ah,t.grey*.65),m.value.multiplyScalar(1-t.dark*.5),_.value.multiplyScalar(1-t.dark*.35),d.color.lerp(Ah,t.grey*.55).multiplyScalar(1-t.dark*.35),d.near*=t.fogNear,d.far*=t.fogFar,f.intensity*=1-t.dark,p.intensity*=1-t.dark*.45;for(let M of x.children)M.material.color.setScalar(1-t.grey*.45-t.dark*.25)}return{update:c,apply:u,set:a,cur:t}}var $r=t1(ge),e1=$_(ge,{landAt:n=>[n+5,n,n-5].every(t=>jx(t)===lp)&&!Qx(n,16)&&!t_(n),worldAt:n=>Fo(n)?.type==="farm@field"?"farm@field":hh(n).env}),BA=Array.from({length:4},()=>{let n=vh(ge,1.2),t=new A(de(-30,30),de(12,30),de(-120,-60));return{gull:n,off:t,ph:oe()*6}});function n1(n,t){for(let{gull:e,off:i,ph:r}of BA){e.position.set(t.x+i.x+Math.sin(n*.3+r)*8,i.y+Math.sin(n*.7+r)*2,t.z+i.z);for(let[s,o]of e.userData.wings)s.rotation.z=o*Math.sin(n*5+r)*.5}}var Rh=Math.PI,br=Ri+.13,Vo=-10.8,Tl=.6,i1=Tl-Vo,Tp=2.6,{side:r1,top:HA}=oh();function kA(n){let t=new ue,e=J(4866104),i=J(4016692);for(let r of[-1,0,1])F(sn(i1-1.3,.2,.12),e,(Vo+Tl-1.3)/2,br-.15,r,t);for(let r=Vo+.2;r<=Tl+.01;r+=2.24){F(sn(.16,.22,Tp+.5),e,Math.min(r,Tl-1.2),br-.36,0,t);for(let s of[-1.42,1.42]){let o=s>0&&Math.abs(r+3.6)<.8,a=o?br-.12:br+.22,l=-1.4;F(new Zt(.19,.2,a-l,14),r1,r,(l+a)/2,s,t),F(new Zt(.19,.19,.012,14),HA,r,a+.004,s,t),F(new Zt(.205,.205,.5,10),i,r,.05,s,t),Zn(r,s,.32,n)}}n.add(Ku(t))}function zA(n){let e=(2.575-br)/5,i=Tp-.3;for(let r=1;r<=4;r++){let s=.45*(5-r),o=e*r,a=Vo+s/2,l=br+(o-.05)/2,c=Oo(s,i,{seed:4+r,joists:[-.8,.8]});c.position.set(a,br+o,0);let u=Oo(o-.05,i,{seed:6+r,joists:[]});u.rotation.z=-Rh/2,u.position.set(Vo+s,l,0),n.add(c,u),F(sn(s-.06,o-.05,i-.06),J(6183506),a-.03,l,0,n)}}function VA(n){let t=st(-3.2,Ri,1.2,n);t.rotation.y=Rh,F(new Zt(.1,.11,Ri+3.25,10),r1,0,(.45-Ri)/2,0,t),F(new rn(.42,.12,6,14),J(15217451),0,1.1,.12,t);for(let e=0;e<4;e++){let i=F(new rn(.42,.125,10,3,.4),J(16053492),0,1.1,.12,t);i.rotation.z=e*Rh/2+.2}}function WA(){let n=new ue,t=Oo(i1,Tp,{seed:3,joists:[-1,0,1]});return t.position.set((Vo+Tl)/2,br,0),n.add(t),kA(n),zA(n),VA(n),Ai(n),ge.add(n),n}var XA=()=>Ht(32,32,n=>{n.fillStyle="#e0a85a",n.fillRect(0,0,32,32),n.strokeStyle="rgba(140,82,30,.85)",n.lineWidth=2;for(let t=-32;t<64;t+=8)n.beginPath(),n.moveTo(t,0),n.lineTo(t+32,32),n.stroke(),n.beginPath(),n.moveTo(t,32),n.lineTo(t+32,0),n.stroke()});function qA(n){let t=st(fn.x+.03,br,-.85,n),e=J(16748480,{emissive:3805216}),i=J(8014380,{emissive:1970184});t.scale.setScalar(1.05),F(new Zt(.17,.17,.012,14),e,.03,.006,.01,t).scale.z=.75,F(new Zt(.08,.08,.012,10),i,-.09,.008,-.07,t).scale.z=.8,F(new te(.095,12,8),e,0,.055,0,t).scale.set(1.18,.62,1.18),F(new te(.088,12,8),i,-.01,.15,0,t);let r=st(-.012,.19,-.012,t);return r.rotation.set(-.45,0,.12),F(new je(.078,.25,12),Ct(XA()),0,.125,0,r),F(new rn(.076,.016,5,14),J(13142592),0,.004,0,r).rotation.x=Rh/2,Ai(t),t}var Wo=WA(),Ch=qA(Wo);var YA=matchMedia("(prefers-reduced-motion: reduce)"),Ih=()=>YA.matches;var wp=16.666666666666668,KA=1e3/30;function s1({levels:n,start:t,onChange:e}){let i=new Float32Array(45),r=new Float32Array(n).fill(3),s=t,o=n-1,a=0,l=0,c=0,u=0,h=1,d=0,f=wp,p=1/0,x=0,m=0;function g(){i.fill(0),a=l=c=u=d=0,h=1}function _(v){s=v,e(s),g()}function M(v){if(p=Math.min(p,v),++x<90)return!1;let w=p>25?KA:wp;return p=1/0,x=0,w===f?!1:(f=w,!0)}return{get level(){return s},exclude(v){m=v},frame(v){if(!(v>0)||v>500||M(v))return g();let w=f/wp,S=Math.min(Math.max(1,v-m),34*w),y=i[a];if(h-=Math.max(1,v-m)/1e3,m=0,c+=S-y,u+=(S>25*w)-(y>25*w),i[a]=S,a=(a+1)%45,l<45&&l++,l<45||h>0)return;let E=c/45;if(E>17.5*w)return s===0?void 0:(r[s]=Math.min(60,r[s]*2),_(s-1));d=E<17*w&&u===0?d+S/1e3:0,s<o&&d>r[s+1]&&_(s+1)},limit(v){o=Math.min(v,n-1),s>o&&_(o)}}}var o1={minFilter:_n,magFilter:_n},ZA="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",JA=new De(2,2),$A=new Ms;function Ap(n,t,e){let i=new yn({uniforms:n,vertexShader:ZA,fragmentShader:t,depthTest:!1,depthWrite:!1,...e}),r=new hs;return r.add(new ie(JA,i)),s=>{An.setRenderTarget(s),An.render(r,$A)}}var ks=new bn(Ge.w,Ge.h,{...o1,samples:2}),Rp=new bn(Ge.w>>1,Ge.h>>1,{...o1,depthBuffer:!1}),a1=new bn(1,1,{depthBuffer:!1}),Ph={value:ks.texture},Lh={value:Ge.aspect},Cp={value:new rt(.5,2)},jr={flash:{value:0},warm:{value:1},glow:{value:1},gold:{value:0},rays:{value:0},sunOn:{value:0},sunUv:Cp},jA=Ap({t:Ph,asp:Lh,sunUv:Cp,rays:jr.rays},`uniform sampler2D t; uniform float asp, rays; uniform vec2 sunUv; varying vec2 vUv;
  void main(){
    vec3 glow = vec3(0.0);
    for (int i = 0; i < 8; i++) { float a = float(i) * 0.7854; vec2 o = vec2(cos(a), sin(a) * asp) * 0.012; glow += max(texture2D(t, vUv + o).rgb - 0.6, 0.0); }
    glow *= 0.9 / 8.0;
    if (rays > 0.001) {
      vec2 st = (vUv - sunUv) * 0.06, p = vUv; float acc = 0.0, w = 1.0;
      for (int i = 0; i < 10; i++) { p -= st; acc += smoothstep(0.8, 1.1, dot(texture2D(t, clamp(p, vec2(0.002), vec2(0.998))).rgb, vec3(0.299, 0.587, 0.114))) * w; w *= 0.86; }
      float d = length((vUv - sunUv) * vec2(asp, 1.0));
      glow += vec3(1.0, 0.72, 0.4) * acc * 0.05 * rays * (0.3 + 0.7 * exp(-d * 1.6));
    }
    gl_FragColor = vec4(glow, 1.0);
  }`),QA=Ap({t:Ph,sunUv:Cp,asp:Lh},`uniform sampler2D t; uniform vec2 sunUv; uniform float asp; varying vec2 vUv;
  void main(){
    float v = 0.0;
    for (int i = 0; i < 9; i++) {
      float a = float(i) * 0.698; vec2 o = i == 8 ? vec2(0.0) : vec2(cos(a) / asp, sin(a)) * 0.035;
      v += smoothstep(0.35, 0.8, dot(texture2D(t, clamp(sunUv + o, vec2(0.02), vec2(0.98))).rgb, vec3(0.299, 0.587, 0.114)));
    }
    gl_FragColor = vec4(vec3(v / 9.0), 0.08);
  }`,{transparent:!0}),tR={value:0},eR=Ap({t:Ph,g:{value:Rp.texture},vt:{value:a1.texture},asp:Lh,bgOn:tR,bgCol:{value:new A(169/255,219/255,251/255)},...jr},`uniform sampler2D t, g, vt; uniform float flash, warm, glow, gold, sunOn, asp, bgOn; uniform vec3 bgCol; uniform vec2 sunUv; varying vec2 vUv;
  void main(){
    vec3 c = texture2D(t, vUv).rgb + texture2D(g, vUv).rgb * (1.0 + 0.25 * warm) * glow; // scenen och gl\xF6den
    c = pow(c, vec3(1.0 / 2.2));
    c = smoothstep(-0.03, 1.0, c);                                    // kontrast
    float l = dot(c, vec3(0.299, 0.587, 0.114));
    c = mix(c, c * vec3(0.95, 1.0, 1.05), (1.0 - smoothstep(0.05, 0.5, l)) * warm * 0.55); // skuggorna lite svalare
    c = mix(c, c * vec3(1.09, 1.0, 0.86), smoothstep(0.3, 1.0, l) * warm * 0.75);       // gyllene h\xF6gdagrar
    if (sunOn > 0.001) {                                              // solens sken (bara mot ljus himmel)
      float vis = texture2D(vt, vec2(0.5)).r;
      float d = length((vUv - sunUv) * vec2(asp, 1.0));
      c += mix(vec3(1.0, 0.74, 0.42), vec3(1.0, 0.85, 0.62), min(gold * 3.0, 1.0)) * (exp(-d * 2.4) * 0.16 + exp(-d * 9.0) * 0.22) * sunOn * vis;
      if (gold > 0.001) {                                             // fiskel\xE4get: man blir lite bl\xE4ndad
        float g2 = gold * sunOn * smoothstep(1.25, 0.95, sunUv.y);    // bara n\xE4r solen st\xE5r (n\xE4stan) i bild
        c += vec3(1.0, 0.9, 0.74) * (exp(-d * 1.6) * 0.1 + exp(-d * 6.0) * 0.26) * g2 * vis;
        vec2 ax = vec2(0.5) - sunUv; float f = 0.0;                    // svaga linsreflexer l\xE4ngs axeln genom bildens mitt
        f += smoothstep(0.07, 0.0, length((vUv - (sunUv + ax * 1.4)) * vec2(asp, 1.0))) * 0.5;
        f += smoothstep(0.035, 0.0, length((vUv - (sunUv + ax * 1.9)) * vec2(asp, 1.0)));
        f += smoothstep(0.12, 0.08, length((vUv - (sunUv + ax * 2.4)) * vec2(asp, 1.0))) * 0.4;
        c += vec3(1.0, 0.7, 0.4) * f * 0.07 * g2 * vis;
      }
    }
    l = dot(c, vec3(0.299, 0.587, 0.114));
    c = mix(vec3(l), c, 1.28);                                        // m\xE4ttade, starka f\xE4rger
    if (gold > 0.001) {                                               // golden hour: orange ljus, bl\xE5gr\xF6na skuggor
      c = mix(c, c * vec3(0.84, 0.97, 1.14), (1.0 - smoothstep(0.08, 0.55, l)) * gold * 0.7);
      c = mix(c, c * vec3(1.08, 1.0, 0.91), smoothstep(0.3, 1.0, l) * gold * 0.7);
      l = dot(c, vec3(0.299, 0.587, 0.114)); c = mix(vec3(l), c, 1.0 + 0.32 * gold);
    }
    vec2 q = vUv - 0.5; float e = smoothstep(0.18, 0.62, length(q * vec2(1.0, 0.8)));
    c *= 1.0 - e * (0.18 + 0.12 * gold);                              // l\xE4tt vinjett
    if (bgOn > 0.5) c = mix(bgCol, c, clamp(texture2D(t, vUv).a, 0.0, 1.0));
    c = mix(c, vec3(1.0), flash);
    gl_FragColor = vec4(c, 1.0);
  }`);function nR(n){Ph.value=n,jr.sunOn.value>.001&&(An.autoClear=!1,QA(a1),An.autoClear=!0),jA(Rp),eR(null)}function l1(n,t){An.setRenderTarget(ks),An.render(n,t),nR(ks.texture)}var iR=null;function c1(n,t){let e=s=>Math.max(2,Math.round(s*n/2)*2),i=e(Ge.w),r=e(Ge.h);ks.samples!==t&&(ks.samples=t,ks.dispose()),ks.setSize(i,r),Rp.setSize(Math.max(1,i>>1),Math.max(1,r>>1))}qu(()=>{Lh.value=Ge.aspect,iR?.setSize(Ge.w,Ge.h)});var u1=(n,t,e)=>(1-e)*n+e*t;var h1=()=>Math.max(0,Ze.startZ-ze.z),rR=()=>Math.min(1,h1()/yr.rampLen),sR=()=>Math.max(0,h1()-yr.rampLen);var Nh=()=>Ze.phase==="title"?0:Ze.phase==="takeoff"?yr.speedMin*Math.min(1,Ze.takeT/ju):Math.min(yr.speedCap,u1(yr.speedMin,yr.speedMax,rR())+sR()/1e3);var oR={sv:"SVENSKA",en:"ENGLISH",es:"ESPA\xD1OL",fr:"FRAN\xC7AIS",no:"NORSK",da:"DANSK",fi:"SUOMI"},f1=n=>Object.hasOwn(oR,n);function aR(){let n=eh("masen.lang");if(f1(n))return n;for(let t of window.__deviceLanguages||navigator.languages){let e=String(t).toLowerCase().slice(0,2);if(e==="nb"||e==="nn")return"no";if(f1(e))return e}return"en"}var uU=aR();var d1={hair:["none","quiff","long"],color:["blond","brown","black","ginger","pink","clown"],glasses:["none","round","hearts","stars","shades"],neck:["none","redtie","bowtie","stripetie","pearls","scarf"],suit:["none","disco"]},Ip=[{slot:"hair",id:"quiff",at:100},{slot:"neck",id:"redtie",at:250},{slot:"glasses",id:"hearts",at:500},{slot:"color",id:"brown",at:800},{slot:"neck",id:"bowtie",at:1200},{slot:"color",id:"black",at:1800},{slot:"glasses",id:"stars",at:2500},{slot:"neck",id:"stripetie",at:3500},{slot:"hair",id:"long",at:4500},{slot:"color",id:"ginger",at:6e3},{slot:"neck",id:"pearls",at:8e3},{slot:"glasses",id:"shades",at:1e4},{slot:"neck",id:"scarf",at:12500},{slot:"color",id:"pink",at:16e3},{slot:"color",id:"clown",at:2e4},{slot:"suit",id:"disco",at:3e4}],p1=(n,t)=>n==="color"&&t==="blond"?p1("hair","quiff"):Ip.find(e=>e.slot===n&&e.id===t)?.at??0,lR={hair:"none",color:"blond",glasses:"none",neck:"none",suit:"none"};function m1(n,t=1/0){let e={...lR};if(n&&typeof n=="object")for(let i of Object.keys(d1))d1[i].includes(n[i])&&p1(i,n[i])<=t&&(e[i]=n[i]);return e}var g1=n=>{let t=ih(n);return Array.isArray(t)?t:[]},_U=new Set(g1("masen.seen").filter(n=>Object.hasOwn(Wd,n)));var Pp=nh("masen.flaps");var cR=({slot:n,id:t})=>`${n}:${t}`,yU=new Set(g1("masen.fresh").filter(n=>Ip.some(t=>cR(t)===n&&t.at<=Pp)));var x1=m1(ih("masen.look"),Pp),uR=[],_1=n=>uR.push(n);var y1=new A(0,-1,0),Lp=new En,Np=new En,v1=new A,S1=new A,On=new A,wl=n=>({swing:null,back:-1,dir:n.rest.clone(),vel:new A,...n});function Dh(n,t,e,i,r){n.pivot.getWorldQuaternion(Lp).invert(),v1.copy(y1).applyQuaternion(Lp),S1.copy(i).applyQuaternion(Lp);let s=1+.35*Math.sin(e*19+n.phase)*Math.min(1,i.length());On.copy(n.rest).addScaledVector(v1,n.weight).addScaledVector(S1,n.drag*s),On.y=Math.min(On.y,-.15),On.normalize(),n.back>-1&&hR(n,r),n.vel.addScaledVector(On.sub(n.dir),n.stiff*t).multiplyScalar(Math.exp(-n.damp*t)),n.dir.addScaledVector(n.vel,t).normalize(),n.swing.quaternion.setFromUnitVectors(y1,n.dir)}function hR({pivot:n,back:t},e){if(Np.multiplyQuaternions(e.quaternion,n.quaternion),On.applyQuaternion(Np),On.y<t){On.x*=.35;let i=Math.sqrt((1-t*t)/Math.max(1e-6,On.x*On.x+On.z*On.z));On.set(On.x*i,t,On.z*i)}On.applyQuaternion(Np.invert())}var Te=(n,t,e,i=0,r=0,s=0)=>F(t,e,i,r,s,n);function Qr(n,t,e=28,i=12){let r=new hi(n.map(h=>new A(...h))),{normals:s,binormals:o}=r.computeFrenetFrames(e,!1),a=[],l=[],c=[],u=new A;for(let h=0;h<=e;h++){let d=h/e,f=t(d),p=s[h],x=o[h];r.getPointAt(d,u);for(let m=0;m<=i;m++){let g=m/i*Math.PI*2,_=Math.cos(g)*f,M=Math.sin(g)*f;a.push(u.x+_*p.x+M*x.x,u.y+_*p.y+M*x.y,u.z+_*p.z+M*x.z),l.push(m/i,d)}}for(let h=0;h<e;h++)for(let d=0;d<i;d++){let f=h*(i+1)+d,p=f+i+1;c.push(f,f+1,p,p,f+1,p+1)}for(let h of[0,1]){let d=a.length/3,f=h*e*(i+1);r.getPointAt(h,u),a.push(u.x,u.y,u.z),l.push(.5,h);for(let p=0;p<i;p++)c.push(f+p+(1-h),f+p+h,d)}return Uh(a,l,c)}function Uh(n,t,e){let i=new Bt;return i.setIndex(e),i.setAttribute("position",new vt(n,3)),i.setAttribute("uv",new vt(t,2)),i.computeVertexNormals(),i}function Xo(n,t,e=.006){let i=new lr(n,{depth:t,bevelEnabled:!0,bevelThickness:e,bevelSize:e,bevelSegments:2,curveSegments:16});return i.translate(0,0,-t/2),i}var Xi=(n,t,e,i)=>Xo(sl(n,t),e,i);function Dp(n){let t=new kn,e=n/2;return t.moveTo(0,-.9*e),t.bezierCurveTo(-.35*e,-.55*e,-1.05*e,-.2*e,-.95*e,.32*e),t.bezierCurveTo(-.85*e,.82*e,-.2*e,.9*e,0,.45*e),t.bezierCurveTo(.2*e,.9*e,.85*e,.82*e,.95*e,.32*e),t.bezierCurveTo(1.05*e,-.2*e,.35*e,-.55*e,0,-.9*e),t}function Up(n){let t=new kn,e=n/2,i=e*.48;for(let r=0;r<10;r++){let s=Math.PI/2+r*Math.PI/5,o=r%2?i:e;t[r?"lineTo":"moveTo"](Math.cos(s)*o,Math.sin(s)*o-e*.08)}return t.closePath(),t}var dn=[.236,.115,-.27],Op=.35,M1=(n,t)=>new Tn({color:n,transparent:!0,opacity:t,depthWrite:!1,side:ye}),fR=M1(13627135,.3),dR=M1(16777215,.85);function Oh(n,t,e,i){for(let c of[-1,1]){let u=st(c*(dn[0]+.012),dn[1],dn[2],n);u.rotation.y=c*(Math.PI/2+Op),i(u,c)}let r=(c,u)=>[c*(dn[0]+.012+u*Math.sin(Op)*.074),dn[1]+.01,dn[2]+u*Math.cos(Op)*.074],s=r(-1,-1),o=r(1,-1),a=()=>e,l=[s,[s[0]*.5,dn[1]+.06,-.42],[0,dn[1]+.075,-.445],[o[0]*.5,dn[1]+.06,-.42],o];Te(n,Qr(l,a,20,8),t);for(let c of[-1,1]){let u=[r(c,1),[c*.25,dn[1]+.02,-.1],[c*.21,dn[1]-.01,.02]];Te(n,Qr(u,a,12,8),t)}}function Fh(n,t,e,i,r,s,o){Te(n,new De(t,e),dR,i,r,s).rotation.z=o}var pR={round(n){let t=J(14264368,{emissive:4862464});Oh(n,t,.009,e=>{Te(e,new rn(.074,.011,8,28),t),Te(e,new Oi(.07,28),fR,0,0,-.002),Fh(e,.012,.07,-.02,.012,-.004,-.7)})},hearts(n){let t=J(16727435,{emissive:5900842}),e=J(9047877,{emissive:3801112}),i=Xo(Dp(.19),.018,.005),r=Xo(Dp(.15),.012,.003);Oh(n,t,.01,s=>{Te(s,i,t,0,.005,.004),Te(s,r,e,0,.007,-.008),Fh(s,.014,.05,-.03,.03,-.016,-.6)})},stars(n){let t=J(16765471,{emissive:5915136}),e=J(3811978,{emissive:1707850}),i=Xo(Up(.2),.018,.005),r=Xo(Up(.15),.012,.003);Oh(n,t,.01,(s,o)=>{s.rotation.z=o*.15,Te(s,i,t,0,.005,.004),Te(s,r,e,0,.007,-.008),Fh(s,.012,.045,-.02,.025,-.016,-.6)})},shades(n){let t=J(1842210,{emissive:657932}),e=J(1382174,{emissive:329226}),i=[[-.085,.05],[.085,.05],[.08,-.01],[.04,-.065],[-.04,-.065],[-.08,-.01]],r=i.map(([a,l])=>[a*.84,l*.8]),s=Xi(i,.3,.016,.005),o=Xi(r,.3,.012,.003);Oh(n,t,.011,a=>{Te(a,s,t,0,0,.004),Te(a,o,e,0,0,-.008),Fh(a,.012,.06,-.03,.01,-.016,-.7)})}};function E1(n){let t=st(0,dn[1],dn[2],n),e={};for(let[i,r]of Object.entries(pR))e[i]=st(0,-dn[1],-dn[2],t),r(e[i]);return{mount:t,items:e}}var{lerp:Al,smoothstep:Gp}=Ie,ts=[0,.04,-.14],zs=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)};function T1(n,{width:t,wave:e,turns:i,phase:r,light:s,flat:o=.45,segments:a=24,dark:l=.62}){let c=[];for(let p=0;p<=14;p++){let x=p/14,m=n(x),g=e*Gp(x,.05,.5),_=r+x*i*Math.PI*2;c.push([m[0]+Math.sin(_)*g,m[1],(m[2]+Math.cos(_)*g*.55)/o])}let u=p=>t*Math.min(1,.55+p*2.2)*(1-p*p)**.7+.003,h=Qr(c,u,a,8);h.scale(1,1,o),h.computeVertexNormals();let{uv:d}=h.attributes,f=new Float32Array(d.count*3);for(let p=0;p<d.count;p++){let x=Al(l,1.15+s,Gp(d.getY(p),0,.8));f.set([x,x*(1+s*.4),x*(1+s*.8)],p*3)}return h.setAttribute("color",new be(f,3)),h}function b1(n,t,e){Te(n,vr(t,!1),e);for(let i of t)i.dispose()}function mR(n,t){let e=t/6,i=-.34+e*.4,r=-.09+e*.4;return T1(o=>{let a=-.06+o*(1.85-e*.95),l=Al(i,r,Math.sin(o*Math.PI/2)),c=(l-ts[2])/.36,u=Math.sqrt(Math.max(.2,1-c*c*(c<0?1:.35)));return[n*Math.sin(a)*.235*u,ts[1]+Math.cos(a)*.246*u-Math.max(0,l-.05)*.55,l]},{width:.05,wave:.016,turns:1.1,phase:t*1.3+n,light:.3*zs(t,n+3),flat:.8,segments:18,dark:.66})}function gR(n,t,e){let i=n*3+t,r=(.92-e*.2)*(.78+.3*zs(i,1)),s=(t-1)*.034,o=(t-1)*.055+(zs(i,2)-.5)*.07,a=[0,.028,.008][t];return T1(c=>[s+(o-s)*c,.03-(r+.03)*c,-.02+a+.075*Math.sin(c*Math.PI*.6)],{width:t===1?.076:.066,wave:.036+.014*zs(i,3),turns:1.7+.6*zs(i,4),phase:n*.55+t*1.9+zs(i,5)*1.2,light:i%5===1?.8:.3*zs(i,6)})}var Fp=17;function w1(n,t){let e=[-1,1].flatMap(i=>[0,1,2,3,4,5,6].map(r=>mR(i,r)));return b1(n,e,t),Array.from({length:Fp},(i,r)=>{let s=(r/(Fp-1)-.5)*3.1,o=Math.abs(Math.sin(s)),a=r%2?.96:1,l=st(ts[0]+Math.sin(s)*.205*a,ts[1]+.1-o*.02,ts[2]+Math.cos(s)*.25*a,n),c=st(0,0,0,l);return l.rotation.y=s,b1(c,[0,1,2].map(u=>gR(r,u,o)),t),wl({pivot:l,swing:c,rest:new A(0,Al(-.3,-1,o),Al(1,.35,o)).normalize(),stiff:40,damp:6,weight:.45,drag:1.1,phase:r*1.7*(9/Fp),back:Al(-.2,-1,Gp(o,.35,.85))})})}var A1={blond:15910748,brown:9062946,black:2827555,ginger:14243870,pink:16744383},R1=[16726832,16749824,16766474,3458905,689407,12540658,16734900],I1=({hair:n,color:t})=>t==="clown"?"afro":n,xR=()=>$t("look.hair",()=>Ht(32,32,n=>{n.fillStyle="#fff",n.fillRect(0,0,32,32);for(let t=0;t<32;t++){let e=[.1,.22,.05,.16,.28,.08,.18,.12][t%8];n.fillStyle=`rgba(40,25,10,${e})`,n.fillRect(t,0,1,32)}})),Rl=(n,t)=>Ct(xR(),{color:A1[n]??A1.blond,emissive:n==="black"?1446416:1972756,...t&&{vertexColors:!0}});function _R(n,t){let e=r=>r<.72?(.075+.06*Math.sin(r/.72*Math.PI/2))*(.12+.88*Math.sqrt(Math.min(1,r/.22))):.135*(1-(r-.72)/.28)**.75+.012;Te(n,Qr([[0,.185,.09],[0,.225,-.02],[0,.28,-.12],[0,.32,-.26],[0,.3,-.37],[0,.24,-.41],[0,.19,-.36]],e),t);for(let r of[-1,1]){let s=[[r*.085,.165,.06],[r*.1,.19,-.04],[r*.115,.23,-.13],[r*.1,.26,-.25],[r*.08,.23,-.33],[r*.06,.19,-.33]];Te(n,Qr(s,o=>e(o)*.75),t)}}function yR(n){let t=[],e=new It,i=(s,o,a,l,c,u,h)=>{if(Math.hypot(Math.abs(s)-dn[0],o-dn[1],a-dn[2])<l+.07)return;let d=new te(l,c,u),f=new Float32Array(d.attributes.position.count*3);d.translate(s,o,a),e.setHex(R1[h%R1.length]);for(let p=0;p<f.length;p+=3)e.toArray(f,p);d.setAttribute("color",new be(f,3)),t.push(d)},r=(s,o,a)=>{for(let l=0;l<s;l++){let c=1-(l+.5)/s*2,u=Math.sqrt(1-c*c),h=l*2.39996+o;a(l,Math.cos(h)*u,c,Math.sin(h)*u)}};r(150,0,(s,o,a,l)=>{if(l<-.25&&a<.35||a<-.55)return;let c=1-s%5*.03;i(o*.36*c,.17+a*.3*c,-.06+l*.37*c,.07+s%4*.008,12,9,s*3)}),r(90,1.2,(s,o,a,l)=>{l<-.3&&a<.3||a<-.6||i(o*.29,.15+a*.24,-.06+l*.3,.085,10,8,s*5)}),n.add(new ie(vr(t,!1),J(16777215,{vertexColors:!0,emissive:1973790})));for(let s of t)s.dispose()}function vR(n){let{position:t,skinIndex:e,skinWeight:i}=n.geometry.attributes,r=new A,s=new A;return[-1,1].map(o=>{r.set(o*.214,.02,-.11);let a=0,l=1/0;for(let f=0;f<t.count;f++){let p=s.fromBufferAttribute(t,f).distanceToSquared(r);p<l&&(l=p,a=f)}let c=new te(1,14,10);c.scale(.03,.085,.05),c.translate(r.x,r.y,r.z);let u=c.attributes.position.count*4,h=new Uint16Array(u),d=new Float32Array(u);for(let f=0;f<u;f++)h[f]=e.getComponent(a,f%4),d[f]=i.getComponent(a,f%4);return c.setAttribute("skinIndex",new be(h,4)),c.setAttribute("skinWeight",new be(d,4)),c})}function C1(n,t,e){let i=n.geometry.clone(),{position:r,normal:s,uv:o}=i.attributes,a=25,l=r.count/a-1,c=[];for(let f=0;f<r.count;f++){let p=.66*(r.getY(f)-ts[1])/.236+.75*(r.getZ(f)-ts[2])/.312;e||(p=Math.min(p,(Math.floor(f/a)/l-.5-.06*(r.getX(f)/.22)**2)*4)),c.push(p<=-.14);let x=Ie.lerp(-.03,.02,Ie.smoothstep(p,-.14,.14));r.setXYZ(f,r.getX(f)+s.getX(f)*x,r.getY(f)+s.getY(f)*x,r.getZ(f)+s.getZ(f)*x),o.setXY(f,f%a/(a-1)*5,0)}let u=i.index.array,h=[];for(let f=0;f<u.length;f+=3){let p=u.slice(f,f+3);p.every(x=>c[x])||h.push(...p)}if(i.setIndex(h),e)i.setAttribute("color",new be(new Float32Array(r.count*3).fill(.66),3));else{let f=[i,...vR(n)];i=vr(f,!1);for(let p of f)p.dispose()}let d=new ms(i,t);return d.position.copy(n.position),d.frustumCulled=!1,d.visible=!1,n.parent.add(d),d.bind(n.skeleton,n.bindMatrix),d}function P1(n,t){let e=st(0,.12,-.1,n),i=()=>st(0,-.12,.1,e),r={quiff:i(),long:i(),afro:i()},s={quiff:C1(t,Rl("blond",!1),!1),long:C1(t,Rl("blond",!0),!0)};_R(r.quiff,Rl("blond",!1));let o=w1(r.long,Rl("blond",!0));return yR(r.afro),{mount:e,items:r,locks:o,dye(a){for(let[l,c]of Object.entries(s)){let u=Rl(a,l==="long");c.material=u,r[l].traverse(h=>{h.isMesh&&(h.material=u)})}},showScalp(){for(let[a,l]of Object.entries(s))l.visible=r[a].visible&&r[a].scale.x>.85}}}var L1=(n,t)=>$t(`look.knit${n}${t}`,()=>{let e=Ht(64,64,i=>{t&&(i.translate(64,0),i.rotate(Math.PI/2)),i.fillStyle="#ff8a1e",i.fillRect(0,0,64,64);for(let r=0;r<64;r+=8)for(let s=0;s<64;s+=8){i.fillStyle="rgba(120,40,0,.45)",i.fillRect(s+3.5,r,1,8),i.fillStyle="rgba(255,200,120,.4)";for(let o of[-1,1])i.save(),i.translate(s+4+o*1.8,r+4),i.rotate(o*.5),i.beginPath(),i.ellipse(0,0,1.3,3.2,0,0,Math.PI*2),i.fill(),i.restore();i.fillStyle="rgba(0,0,0,.18)",i.fillRect(s,r+7,8,1)}});return e.wrapS=e.wrapT=qn,e.repeat.set(...n),e});function SR(n,t,e){let i=new hi(n.map(([h,d])=>new A(0,h,d))),r=24,s=i.getSpacedPoints(r),o=i.getLength(),a=[],l=[],c=[];for(let h=0;h<=r;h++){let d=s[h],f=i.getTangentAt(h/r),p=new A(0,-f.z,f.y),x=t(h/r),m=-(h/r)*o;for(let[g,_]of[[-1,-1],[1,-1],[1,1],[-1,1]])a.push(g*x,d.y+p.y*_*e*.5,d.z+p.z*_*e*.5),l.push(g*x,m)}for(let h=0;h<r;h++)for(let d=0;d<4;d++){let f=h*4+d,p=h*4+(d+1)%4;c.push(f,p,p+4,f,p+4,f+4)}let u=r*4;return c.push(0,2,1,0,3,2,u,u+1,u+2,u,u+2,u+3),Uh(a,l,c)}function N1(n,t,e,i,r){let o=[],a=[],l=[],c=0,u=null;for(let h=0;h<=64;h++){let d=h/64*Math.PI*2,f=n+.008*Math.sin(d*3+r)+.005*Math.sin(d*5+r*2),p=i+.01*Math.sin(d*2+r),x=Math.cos(d),m=Math.sin(d);u&&(c+=Math.hypot(x*f-u[0],m*f-u[1])),u=[x*f,m*f];for(let[g,_]of[[-e/2,-t/2],[e/2,-t/2],[e/2,t/2],[-e/2,t/2]])o.push(x*(f+g),m*(f+g),p+_),a.push(c,_)}for(let h=0;h<64;h++)for(let d=0;d<4;d++){let f=h*4+d,p=h*4+(d+1)%4;l.push(f,f+4,p,p,f+4,p+4)}return Uh(o,a,l)}function D1(n,t,e,i,r,s){let o=[[.075,0],[.075,-.05],[.035,-.085],[-.02,-.095],[-.08,-.085],[-e,-.07]];Te(n,SR(o,a=>i*(.85+.2*a),.022),r,t).rotation.y=t*1.5;for(let a=0;a<5;a++){let l=t-i+(a+.5)*(2*i/5),c=.05+a%2*.012,u=new Zt(.006,.004,c,4);Te(n,u,s,l*1.02,-e-c/2+.005,-.07).rotation.z=(a-2)*.08}}function U1(n){let t={emissive:1710618},e=Ct(L1([3.2,12],!0),t),i=Ct(L1([12,3.2],!1),t),r=st(0,.1,-.64,n);r.rotation.x=.28,Te(r,N1(.27,.11,.026,.045,.4),e),Te(r,N1(.285,.11,.026,-.05,2.1),e);let s=st(.08,-.15,-.73,n),o=st(0,0,0,s),a=J(16747038,t);return D1(o,-.04,.36,.05,i,a),D1(o,.045,.29,.046,i,a),{pivot:s,swing:o}}var Cl=[0,.17,-.6],Vs=.248,Hp=Math.PI/4,qo=[0,Cl[1]-Vs*Math.sin(Hp),Cl[2]-Vs*Math.cos(Hp)];function Gh(n,t){let e=st(Cl[0]-qo[0],Cl[1]-qo[1],Cl[2]-qo[2],n),i=.075,r=Vs-.02;e.rotation.x=Hp,e.scale.x=.95;let s=new Zt(Vs,Vs,i,64,1,!0),{uv:o}=s.attributes;for(let a=0;a<o.count;a++)o.setXY(a,o.getX(a)*Math.PI*2*Vs,o.getY(a)*i);s.rotateX(Math.PI/2),Te(e,s,t);for(let a of[-1,1]){let l=new cr(r,Vs,64);a<0&&l.rotateY(Math.PI),Te(e,l,t,0,0,a*i/2)}}function kp(n,t,{corners:e,depth:i,knot:r,knotDepth:s}){for(let a of[-1,1]){let l=e.map(([c,u])=>[a*c,u]);Te(n,Xi(l,.3,i,.008),t,0,0,-.015)}let o=[[-r,r],[r,r],[r,-r],[-r,-r]];Te(n,Xi(o,.35,s,.008),t,0,0,-.025)}var MR=()=>$t("look.dots",()=>{let n=Ht(32,32,t=>{t.fillStyle="#d8261e",t.fillRect(0,0,32,32),t.fillStyle="#fff";for(let[e,i,r]of[[8,8,2.6],[24,24,2.6],[24,8,3.2],[8,24,3.2]])t.beginPath(),t.arc(e,i,r,0,Math.PI*2),t.fill()});return n.repeat.set(5,5),n});function ER(n){let t=Ct(MR(),{emissive:1710618});kp(n,t,{corners:[[.025,.025],[.15,.075],[.16,-.075],[.025,-.025]],depth:.04,knot:.035,knotDepth:.06}),Gh(n,t)}var O1=(n,t,e)=>$t("look.tie"+n+t,()=>{let i=Ht(32,32,r=>{r.fillStyle=n,r.fillRect(0,0,32,32),r.fillStyle=t;for(let s=-32;s<64;s+=16)r.beginPath(),r.moveTo(s,0),r.lineTo(s+e,0),r.lineTo(s+e+32,32),r.lineTo(s+32,32),r.closePath(),r.fill()});return i.repeat.set(7,7),i});function F1(n,t){let e=st(0,0,0,n),i=Ct(t,{emissive:1710618}),r=[[-.036,-.045],[.036,-.045],[.078,-.4],[0,-.5],[-.078,-.4]],s=[[-.045,.012],[.045,.012],[.032,-.058],[-.032,-.058]];return Te(e,Xi(r,.18,.022),i,0,0,-.012),Te(e,Xi(s,.2,.045),i,0,0,-.02),Gh(n,i),e}var bR=new ur({color:16511722,specular:16777215,shininess:90,emissive:3814190});function TR(n){let i=[];for(let s=0;s<24;s++){let o=s/24*Math.PI*2,a=Math.cos(o),l=Math.max(0,-a)**2,c=new te(.03+.012*l*l,14,10);i.push(Te(n,c,bR,Math.sin(o)*.278,.125+a*.262-l*.05,-.67+a*.075-l*.03))}let r=-1;return{putOn(s){r=s?0:-1;for(let o of i)o.scale.setScalar(s?.001:1)},update(s){r<0||(r+=s,i.forEach((o,a)=>{let l=Ie.clamp((r-a*.035)/.12,0,1);o.scale.setScalar(Math.max(.001,l<1?l*1.3:1))}),r>24*.035+.15&&(r=-1))}}}var Bp=[0,.11,-.65],wR=[0,.2,-.67],G1=.5;function B1(n){let t=st(...wR,n),e=st(-Bp[0],-Bp[1],-Bp[2],t),i=st(...qo,n),r={redtie:st(0,0,0,i),stripetie:st(0,0,0,i),bowtie:st(0,0,0,i),pearls:st(0,0,0,e),scarf:st(0,0,0,e)};t.rotation.x=G1;let s={redtie:F1(r.redtie,O1("#d8261e","#a8160f",5)),stripetie:F1(r.stripetie,O1("#1d3f8f","#ffcf1f",6))};ER(r.bowtie);let o=TR(r.pearls),{pivot:a,swing:l}=U1(r.scarf);a.rotation.x=-G1;let c=wl({pivot:i,rest:new A(0,-1,-.18).normalize(),stiff:55,damp:7,weight:1,drag:1.6,phase:.4}),u=wl({pivot:a,swing:l,rest:new A(.15,-1,.1).normalize(),dir:new A(0,-1,0),stiff:45,damp:6,weight:1,drag:1.9,phase:1.3});return{items:r,ties:s,pearls:o,tie:c,scarf:u}}var AR=()=>$t("look.sequins",()=>{let n=Ht(64,64,t=>{t.fillStyle="#5a1a8a",t.fillRect(0,0,64,64);let e=["#ffd84a","#f4f4ff","#ff5ad8","#7ae8ff","#c08aff"];for(let i=0,r=0;i<64;i+=5,r++)for(let s=r%2*2.5;s<64;s+=5)t.fillStyle=e[Math.floor((s*7+i*3+r)%e.length)],t.beginPath(),t.arc(s,i,2.1,0,Math.PI*2),t.fill()});return n.wrapS=n.wrapT=qn,n.repeat.set(5,3),n}),Bh=[.78,.68,1.6],zp=.62,Hh=-.32,RR=.45,Vp=-.52,Wp=n=>zp*Math.min(1,Math.max(0,(n-Hh)/(RR-Hh)));function CR(){let n=new te(.5,72,48),{position:t,uv:e}=n.attributes,i=n.index.array,r=[];for(let a=0;a<t.count;a++){let l=Math.atan2(t.getY(a),t.getX(a))/(Math.PI*2)+.5;e.setXY(a,l,(t.getZ(a)/.5+1)*.5)}let s=new A,o=new A;for(let a=0;a<i.length;a+=3){s.set(0,0,0);for(let d=0;d<3;d++)s.add(o.fromBufferAttribute(t,i[a+d]));let{x:l,y:c,z:u}=s.divideScalar(s.length()||1);u<Vp&&Math.abs(l)<Wp(c)||r.push(i[a],i[a+1],i[a+2])}return n.setIndex(r),n}function IR(){let t=Math.sqrt(1-Vp*Vp),e=Math.sqrt(t*t-zp*zp),i=[],r=(a,l)=>{let c=-Math.sqrt(Math.max(0,1-a*a-l*l)),u=new A(a*.5*Bh[0],l*.5*Bh[1]+.005,c*.5*Bh[2]);i.push(u.multiplyScalar(1.012))},s=a=>Hh+(e-Hh)*(a/14);for(let a=0;a<=14;a++)r(-Wp(s(a)),s(a));let o=Math.asin(e/t);for(let a=1;a<12;a++){let l=Math.PI-o-(Math.PI-2*o)*(a/12);r(Math.cos(l)*t,Math.sin(l)*t)}for(let a=14;a>=0;a--)r(Wp(s(a)),s(a));return new Ga(new hi(i),160,.026,10,!1)}function H1(n){let t=st(0,0,0,n),e=l=>new ur(l),i=e({map:AR(),specular:16777215,shininess:110,emissive:2755136}),r=e({color:1315864,specular:9079456,shininess:70,side:ye}),s=e({color:16762938,specular:16777215,shininess:120,emissive:3810304});Te(t,CR(),i,0,.005,0).scale.set(...Bh),Te(t,IR(),r);for(let l of[-1,1]){let c=st(l*.13,-.1,.55,t),u=[[-.11,0],[.11,0],[.07,-.62],[0,-.68],[-.06,-.6]];c.rotation.set(-1.25,0,l*.12),Te(c,Xi(u,.2,.02,.006),i)}let o=st(...qo,t),a=[[.025,.025],[.14,.07],[.15,-.07],[.025,-.025]];return Gh(o,s),kp(o,s,{corners:a,depth:.035,knot:.03,knotDepth:.05}),{items:{disco:t},bow:o}}var PR=new A,LR=1/30;function NR(){let n=new Map;return{show(t,e,i){n.delete(t),i&&(e||t.visible)?(n.set(t,{t:0,on:e}),t.visible=!0,e&&t.scale.setScalar(.001)):(t.visible=e,t.scale.setScalar(1))},update(t){for(let[e,i]of n){i.t+=t;let r=Math.min(1,i.t/(i.on?.42:.16)),s=1+Math.sin(r*Math.PI*1.5)*(1-r)*.55-(1-r)**3;r<1?e.scale.setScalar(Math.max(.001,i.on?s:1-r)):(e.scale.setScalar(1),e.visible=i.on,n.delete(e))}}}}var k1=(n,t)=>({x:0,v:0,step(e){this.v+=(-n*this.x-t*this.v)*e,this.x+=this.v*e}});function z1(n){let{body:t,head:e,headSkin:i}=n.userData,r=P1(e,i),s=E1(e),o=B1(t),a=H1(t),l={hair:r,glasses:s,neck:o,suit:a};for(let{items:S}of Object.values(l))for(let y of Object.values(S))y.visible=!1;n.traverse(S=>{S.isMesh&&(S.castShadow=!0)});let{locks:c}=r,{tie:u,scarf:h,pearls:d}=o,f=NR(),p=k1(160,9),x=k1(120,8),m=new A,g={},_=0;function M(S,y=!1){let E={...S,hair:I1(S)};r.dye(S.color);for(let[C,{items:R}]of Object.entries(l)){let P=R[g[C]],D=R[E[C]];P!==D&&(P&&f.show(P,!1,y),D&&f.show(D,!0,y&&E[C]!=="pearls"),E[C]==="pearls"&&d.putOn(y),o.ties[E[C]]&&(u.swing=o.ties[E[C]],u.dir.copy(u.rest),u.vel.set(0,0,0)))}r.showScalp(),a.bow.visible=S.neck==="none",g=E}function v(S,y=PR){if(!(S<=0)){if(S=Math.min(S,LR),_+=S,f.update(S),r.showScalp(),d.update(S),p.step(S),x.step(S),r.mount.scale.set(1-p.x*.45,1+p.x,1-p.x*.45),r.mount.rotation.x=x.x,g.hair==="long")for(let E of c)Dh(E,S,_,y,e);o.ties[g.neck]&&Dh(u,S,_,y,e),g.neck==="scarf"&&Dh(h,S,_,y,e)}}return{apply:M,update:v,poke:{stroke(S){p.v-=3.2*S,x.v+=2.4*S;for(let y of c)y.vel.add(m.set(0,.2,1.6*S))},boing(S){p.v+=6*S},shake(S){x.v+=3*S;for(let y of c)y.vel.add(m.set((Math.random()-.5)*3*S,.4,0));u.vel.x+=2*S},adjust(S){for(let y of[u,h])y.vel.x+=2.5*S,y.vel.z-=S}},glasses:s.mount}}var{lerp:Yo,clamp:V1,smoothstep:W1}=Ie,ln=x_();ln.scale.setScalar(.52);ge.add(ln);var oO={x:ze.x,y:ze.y,z:ze.z},Il={x:ze.x,y:ze.y,z:ze.z,vx:0,vy:0};var qp=z1(ln);qp.apply(x1);_1(n=>qp.apply(n));var kh={yaw:0,pitch:0,hit:0};function DR(n){let t=n%4.6,e=(t-2.7)/.62,i=0;if(e>=0&&e<3){let r=e%1;i=r<.22?W1(r,0,.22):r<.36?1:1-W1(r,.36,.75)}return kh.yaw=t>2.2?.04:Math.sin(n*.55)*.45+Math.sin(n*1.9)*.08,kh.pitch=.16+Math.sin(n*1.6)*.03*(1-i)-.625*i,kh.hit=i>.97?1:0,kh}var Xp=n=>n*n*(3-2*n),X1=(n,t,e,i)=>n<.3?Yo(t,e,Xp(n/.3)):n<.72?Yo(e,i,Xp((n-.3)/.42)):Yo(i,t,Xp((n-.72)/.28)),q1=new A;function Y1(n,t){let{wings:e,body:i,legs:r}=ln.userData,{phase:s,caught:o}=Ze;ze.flapT=Math.min(1,ze.flapT+n/.34);let a=.16+Math.sin(t*2.6)*.05,l=-.1+Math.sin(t*2.6-.6)*.04;ze.flapT<1&&(a=X1(ze.flapT,a,.95,-.65),l=X1(ze.flapT,l,-.5,.45)),s==="dead"&&(a=ze.onGround?.9:.6+Math.sin(t*(o?40:30))*(o?.7:.4),l=ze.onGround?.3:-.6);let c=s==="title"?1:s==="takeoff"?Math.max(0,1-Ze.takeT/.22):0;for(let m of e)m.shoulder.rotation.set(-.3*c,-1.45*c,a*(1-c)+.04*c),m.shoulder.scale.x=1-.56*c,m.hand.rotation.z=l*(1-c);r.visible=c>.4;let u=s==="title"?DR(t):null,h=u?u.pitch:V1(ze.vy*.035,-.55,.4),d=V1(-ze.vx*.07,-.7,.7);i.rotation.y=Yo(i.rotation.y,u?u.yaw:0,Math.min(1,n*5)),i.rotation.x=u?h:Yo(i.rotation.x,o?-.9:h,Math.min(1,n*12)),r.rotation.x=-i.rotation.x,i.rotation.z=s==="dead"&&!o?i.rotation.z+ze.spin*n:Yo(i.rotation.z,d,Math.min(1,n*8));let f=u?u.hit:0,p=Ch.scale,x=Math.min(1,n*20);p.set(p.x+(1.05*(1+.05*f)-p.x)*x,p.y+(1.05*(1-.08*f)-p.y)*x,p.x),ln.position.set(Il.x,Il.y,Il.z),q1.set(-ze.vx*.04,-ze.vy*.04,Nh()*.055),ln.updateMatrixWorld(!0),qp.update(n,q1)}var{clamp:zh,lerp:UR,smoothstep:OR}=Ie,es=new A(0,9,5),xi=new A,K1=new A,Z1=new A,qi=new A,Yp=(n,t)=>n.ceil?n.ceil(t.x,t.z):n.y1;function FR(n,t){let{z:e}=Wo.position;K1.set(fn.x+6.2+Math.sin(n*.25)*.15,Ri+1.5+Math.sin(n*.33)*.05,e-.2),Z1.set(fn.x-2,Ri+1.15,e-.28);let i=Ze.phase==="title"?0:OR(Ze.takeT/ju,0,1);return es.lerpVectors(K1,xi,i),qi.lerpVectors(Z1,qi,i),UR(52,t,i)}function GR(n){for(let t of fh)xi.z>=t.z0+12||xi.z<=t.z1-3||(xi.y=zh(xi.y,t.y0+.8,Yp(t,xi)-.7),qi.y=zh(qi.y,t.y0+.3,Yp(t,qi)-.3));es.lerp(xi,Math.min(1,n*(Ze.phase==="dead"?2:7)));for(let t of fh)es.z<t.z0+1.5&&es.z>t.z1-1&&(es.y=zh(es.y,t.y0+.6,Yp(t,es)-.5))}function J1(n,t){let{x:e,y:i,z:r,vx:s}=Il,{phase:o,caught:a}=Ze,l=Math.max(0,Nh()-yr.speedMin);xi.set(e*.8,Math.max(2.45,i+1.55+l*.025),r+3.35+l*.06),o==="dead"&&(xi.y=Math.max(xi.y,3.2)),qi.set(e*.9,Math.max(1.55,i+.08),r-15),a&&(xi.y=i+2.5,xi.z=r+6,qi.z=r,qi.copy(a.look.lerp(qi,1-Math.exp(-5*n))));let c=66+l*.6;if(o==="title"||o==="takeoff"?c=FR(t,c):GR(n),qe.position.copy(es),Ze.shake>0){let u=Ze.shake*.6*(Ih()?.15:1);qe.position.x+=de(-1,1)*u,qe.position.y+=de(-1,1)*u,Ze.shake=Math.max(0,Ze.shake-n*1.4)}qe.lookAt(qi),qe.rotation.z+=zh(-s*.018,-.18,.18),qe.fov!==c&&(qe.fov=c,qe.updateProjectionMatrix())}var Ko={deep:1007498,light:4174543},Vh={sea:{top:4165606,hor:15135999,mid:10472949,fog:14282492,near:50,far:280,hemi:1.25,sun:2.4,sunC:16773590,isl:1,mnt:1,...Ko},forest:{top:3831469,hor:14215888,mid:9420718,fog:10929828,near:22,far:175,hemi:.95,sun:2,sunC:16773312,isl:0,mnt:0,...Ko},desert:{top:3837664,hor:16773330,mid:15914660,fog:15916212,near:55,far:290,hemi:1.2,sun:2.8,sunC:16773320,isl:0,mnt:0,...Ko},rainforest:{top:4097712,hor:13954248,mid:9356448,fog:9747608,near:18,far:150,hemi:1,sun:1.9,sunC:16773832,isl:0,mnt:0,...Ko},farm:{top:4883140,hor:16180420,mid:13029296,fog:15259836,near:45,far:250,hemi:1.15,sun:2.4,sunC:16769712,isl:0,mnt:0,...Ko},fell:{top:6262480,hor:15922943,mid:12900078,fog:15002872,near:35,far:230,hemi:1.35,sun:2.3,sunC:16774890,isl:0,mnt:1,deep:1722986,light:6986424},cave:{top:658966,hor:1317928,mid:922654,fog:659480,near:12,far:105,hemi:.62,sun:.35,sunC:10139864,isl:0,mnt:0,...Ko}},Wh={day:{k:0,top:4165606,hor:15135999,mid:10472949,fog:14282492,sunC:16773590,sun:1,hemi:1,night:0,dir:new A(-.7,.85,-.3)},harbor:{k:.9,top:3828928,hor:16374976,mid:14212578,fog:15131100,sunC:16769730,sun:.92,hemi:.95,night:0,dir:new A(-.13,.37,-.92)},blue:{k:.82,top:1846378,hor:15771840,mid:6977720,fog:10134736,sunC:16763096,sun:.62,hemi:.82,night:.75,dir:new A(-.7,.35,-.8)},morning:{k:.6,top:5932744,hor:16771010,mid:13162736,fog:15656148,sunC:16771010,sun:.95,hemi:.95,night:0,dir:new A(.75,.6,.25)},cave:{k:0,top:658966,hor:1317928,mid:922654,fog:659480,sunC:10139864,sun:1,hemi:1,night:0,dir:new A(-.3,1,-.2)}};var{smoothstep:$1}=Ie,BR=520,Yi=1,si=1,Kp=1,Yh=["top","hor","mid","fog","sunC"],HR=["near","far","hemi","sun","isl","mnt"],j1=["k","sun","hemi","night"],Zp=n=>Object.fromEntries(Yh.map(t=>[t,new It(n[t])])),Cn={...Vh.sea,...Zp(Vh.sea)},qh=Wh[Jn[0].tod],vn={...qh,...Zp(qh),dir:qh.dir.clone()},Xh={...Zp(qh),dir:new A},Qn=new It,Ws=null,Q1=null,ty=0;function kR(n,t,e){for(let i of Yh)Xh[i].set(t[i]).lerp(Qn.set(n[i]),e);for(let i of j1)Xh[i]=t[i]+(n[i]-t[i])*e;return Xh.dir.copy(t.dir).lerp(n.dir,e),Xh}function ey(n,t){t!==Ws&&(Q1=Ws,Ws=t,ty=qe.position.z);let e=1-Math.exp(-n*1.3);zR(Vh[t.env],e);let i=VR(n);WR(i,e),$r.apply(ki,ge.fog,on,gr,Lo),XR()}function zR(n,t){for(let s of Yh)Cn[s].lerp(Qn.setHex(n[s]),t);for(let s of HR)Cn[s]+=(n[s]-Cn[s])*t;let{uDeep:e,uLight:i}=Ls.userData.uniforms;e.value.lerp(Qn.setHex(n.deep),t),i.value.lerp(Qn.setHex(n.light),t);let r=ki.material.uniforms;r.a.value.copy(Cn.top),r.b.value.copy(Cn.hor),r.c.value.copy(Cn.mid),ge.fog.color.copy(Cn.fog),ge.fog.near=Cn.near,ge.fog.far=Cn.far,gr.intensity=Cn.hemi,on.intensity=Cn.sun,on.color.copy(Cn.sunC),_r.position.y=-(1-Cn.isl)*90,_r.visible=Cn.isl>.02}function VR(n){let t=Ws.id==="harbor",e=Q1?.id==="harbor"?ty-qe.position.z:1/0,i=t?1:1-$1(e,40,BR);Kp=t?1:1-$1(e,0,90);let r=Wh[Ws.tod],s=1-Math.exp(-n*.5);i>.001&&!t&&(r=kR(Wh.harbor,r,i),s=1-Math.exp(-n*2.5));for(let l of Yh)vn[l].lerp(Qn.set(r[l]),s);for(let l of j1)vn[l]+=(r[l]-vn[l])*s;vn.dir.lerp(r.dir,s);let o=ki.material.uniforms,a=vn.k;return o.a.value.lerp(vn.top,a),o.b.value.lerp(vn.hor,a),o.c.value.lerp(vn.mid,a),ge.fog.color.lerp(vn.fog,a),on.color.lerp(vn.sunC,a),on.intensity*=vn.sun,gr.intensity*=vn.hemi,xr.copy(vn.dir).normalize(),i}function WR(n,t){let e=Ws.env==="cave"?0:Ws.season==="winter"?.35:1,{grey:i}=$r.cur,r=e*(1-vn.night)*(1-i*.7)*(1-.3*n);si+=(r-si)*t,Yi+=(.32*n*(1-i*.6)-Yi)*t,jr.gold.value=Yi,on.color.lerp(Qn.set(16761466),.32*si),on.intensity*=1+.1*si,gr.color.copy(tx).lerp(Qn.set(16771532),.45*si),gr.groundColor.copy(ex).lerp(Qn.set(6969924),.5*si);let s=ki.material.uniforms;s.b.value.lerp(Qn.set(16767398),.26*si),s.c.value.lerp(Qn.set(16770756),.1*si),ge.fog.color.lerp(Qn.set(16769725),.16*si);let{uniforms:o,mat:a}=Ls.userData;Yi>.001&&(o.uLight.value.lerp(Qn.set(4094096),.8*Yi),o.uDeep.value.lerp(Qn.set(930918),.5*Yi)),a.specular.setScalar(1-Yi*1.1)}function XR(){let n=ki.material.uniforms;gp.color.copy(ge.fog.color).lerp(n.a.value,.35).multiplyScalar(.82).lerp(n.b.value,1-Cn.mnt),xp.color.copy(ge.fog.color).lerp(Qn.set(16777215),.55).lerp(n.b.value,1-Cn.mnt),Hs.visible=Cn.mnt>.03;let t=vn.night*(1-$r.cur.grey*.8);vl.material.opacity=t,vl.visible=Sl.visible=t>.02,Sl.material.opacity=Math.min(1,t*1.2)}var qR=new A(0,1,0),Zo=new A,Kh=new A,Jp=new A,$p=new A,YR=new A;function KR(){Zo.set(ze.x,0,ze.z-ol.ahead),Kh.crossVectors(qR,xr).normalize(),Jp.crossVectors(xr,Kh);let n=2*ol.half/on.shadow.mapSize.x,t=Zo.dot(Kh),e=Zo.dot(Jp);Zo.addScaledVector(Kh,Math.round(t/n)*n-t).addScaledVector(Jp,Math.round(e/n)*n-e),on.target.position.copy(Zo),on.position.copy(Zo).addScaledVector(xr,110)}var ny=()=>(1-vn.night)*(1-$r.cur.grey)*(Ze.region.env==="cave"?0:1);function ZR(n,t){ki.position.copy(n),_r.position.x=n.x,_r.position.z=n.z,Lo.position.set(n.x,0,n.z),Hs.position.set(n.x*.9,0,n.z),vl.position.copy(n),Sl.position.copy(n).add(p_);let{cell:e,uniforms:i}=Ls.userData;Ls.position.set(Math.round(n.x/e)*e,0,Math.round(n.z/e)*e),i.uTime.value=t}function JR(){let{sd:n,sc:t,sz:e,sg:i}=ki.material.uniforms;n.value.copy(xr),t.value.copy(on.color),e.value=Yi,i.value=(.35+.65*si)*ny()}function $R(n){let{sunUv:t,sunOn:e,rays:i}=jr;$p.copy(n).addScaledVector(xr,400).project(qe),t.value.set($p.x*.5+.5,$p.y*.5+.5),jr.warm.value=si,e.value=xr.dot(qe.getWorldDirection(YR))>.05?(.4+.6*si)*ny():0,i.value=Kp*Yi*e.value*Ie.smoothstep(1.25-t.value.y,0,.3)}function jp(n,t){let e=qe.position;JR(),ZR(e,t),KR(),n1(t,e),Ze.region=hh(e.z-25),$r.update(n,t,qe),d_.update(n,t,e),ey(n,Ze.region),$R(e),Wo.visible=Math.abs(Wo.position.z-ze.z)<260,e1.update(n,t,{cam:e,region:Ze.region,grey:$r.cur.grey,night:vn.night,playing:Ze.phase!=="title"})}var{lerp:ti,clamp:Nl,smoothstep:Ki}=Ie,tf=Math.PI*2,{body:Jo,head:ly,wings:jR,legs:QR}=ln.userData,_i=ln.scale.x;Jo.rotation.order=ly.rotation.order="YXZ";var s0={pitch:.13,yaw:0,roll:0,dip:-.02,lean:0,nx:-.1,ny:0,nz:0,foldL:1,foldR:1,armL:.16,armR:.16,handL:-.1,handR:-.1},t3={pitch:7,yaw:4.5,roll:7,dip:11,lean:8,nx:9,ny:8,nz:7,foldL:11,foldR:11,armL:34,armR:34,handL:34,handR:34},Xn={...s0},Jh=Object.fromEntries(Object.keys(s0).map(n=>[n,0]));function e3(n,t,e){for(let i of Object.keys(Xn)){let r=Math.max(t3[i],t),s=Math.exp(-r*e),o=Xn[i]-n[i],a=(Jh[i]+r*o)*e;Jh[i]=(Jh[i]-r*a)*s,Xn[i]=n[i]+(o+a)*s}}var n3=(n,t,e,i=.2)=>Ki(n,t,t+i)*(1-Ki(n,e-i,e)),i3=n=>Math.sin(tf*5*n)*(.5+.5*Math.sin(tf*.7*n-1)),n0=.62,$h=0;function r3(n,t){let e=n%n0/n0,i=e<.22?Ki(e,0,.22):e<.36?1:1-Ki(e,.36,.75);return Object.assign(t,{pitch:.16-.625*i,dip:0,nx:0}),$h=i>.97?1:0,120}var Qp=[[.5,{}],[n0*3,{},r3]],cy=[[2.2,{ny:-.42}],...Qp,[2.2,{ny:.22}],...Qp,[1.6,{ny:-.28}],[3.6,{ny:-1.95,nx:-.5,dip:-.03,foldR:.95},(n,t)=>(t.ny-=.1*Math.sin(tf*.4*n),t.nx+=.035*i3(n),n>.9?20:0)],[1,{ny:-.15}],[.8,{},(n,t)=>{let e=n3(n,0,.8,.3),i=Math.sin(tf*6*n);return t.roll=.05*e*i,t.nz=-.07*e*i,t.foldL=t.foldR=1-.03*e,32}],[1.4,{ny:.08}],...Qp,[1.8,{ny:.05}],[.6,{ny:-.35}],[3.4,{yaw:-.32,ny:-.12}],[.6,{yaw:-.32,ny:.3}],[1.4,{ny:.05}]],s3=cy.reduce((n,[t])=>n+t,0),i0=1.5;function o3(n,t){if(n<i0){Object.assign(t,{foldR:n>.2?1:0,foldL:n>.34?1:0});for(let i of["armL","armR"])t[i]=n<.34?.35:.16;return n<.25&&(t.dip=-.09),0}let e=(n-i0)%s3;for(let[i,r,s]of cy){if(e>=i){e-=i;continue}return Object.assign(t,r),s?.(e,t)||0}return 0}var uy=9.8;function hy(n,t){let e=0;for(;e<n.length-2&&t>=n[e+1];)e++;let i=n[e+1]-n[e],r=Nl((t-n[e])/i,0,1);return{hop:uy/2*i*i*r*(1-r),next:n[e+1]-t,since:t-n[e]}}var iy=.12,jh=n=>n*n*(3-2*n);function a3(n,{next:t,since:e}){let r;t<iy?r=ti(0,1,jh(1-t/iy)):e<.2?r=ti(1,-.75,jh(e/.2)):r=ti(-.75,0,jh(Math.min(1,(e-.2)/.14))),n.armL=n.armR=.14+.6*r,n.handL=n.handR=-.08-.32*r}var Ll=.22,l3=3.6,c3=Array.from({length:9},(n,t)=>t*.44),u3=n=>1.7*n+1.25*n*n;function h3(n,t){let e=n-Ll;if(t.foldL=t.foldR=0,ln.rotation.y=0,e<0)return Object.assign(t,{dip:-.1,pitch:.17,armL:.6,armR:.6,handL:-.25,handR:-.25}),ln.position.set(fn.x,fn.y,0),16;let i=hy(c3,e);return ln.position.set(fn.x,fn.y+1.1*e+.35*e*e+i.hop,-u3(e)),fy(t,i,1.1+.7*e),0}function fy(n,t,e){let i=t.since+t.next,r=e+uy*(i/2-t.since);n.pitch=Nl(r*.045,-.2,.25),n.nx=-.75*n.pitch,n.dip=0,a3(n,t)}var Pi=2.9,f3=[0,.44,.88,1.32,1.72,2.08,2.38,2.64,Pi];function d3(n,t){let e=hy(f3,n),i=(1-Nl(n/Pi,0,1))**2,r=Ki(n,Pi-1,Pi-.35);return ln.position.set(fn.x,fn.y+1.5*i+.45*Math.sqrt(i)+e.hop,12*i),ln.rotation.y=0,fy(t,e,-.7),t.foldL=t.foldR=0,t.pitch=ti(t.pitch,ti(.34,.2,Ki(n,Pi-.35,Pi)),r),t.nx=-.75*t.pitch,t.armL+=.12*r,t.armR+=.12*r,0}QR.traverse(n=>{n.visible=!1});var Qh=.21*_i,r0=.2*_i,ry=Ri+.13+.014*_i,p3=J(16747034,{emissive:3807744}),sy=(n,t,e)=>new Zt(t*_i,e*_i,n,8).translate(0,-n/2,0),t0=(n,t=ge)=>{let e=new ie(n,p3);return e.castShadow=!0,e.frustumCulled=!1,t.add(e),e},o0=(n,t)=>({x:fn.x+(n*.13*Math.cos(t)+.05*Math.sin(t))*_i,z:(.05*Math.cos(t)-n*.13*Math.sin(t))*_i,yaw:t}),Tr=[-1,1].map(n=>{let t=new ue;t.rotation.order="YXZ",ge.add(t);for(let e of[-.5,0,.5])t0(new bi(.014*_i,.17*_i,4,10),t).translateX(-Math.sin(e)*.09*_i).translateZ(-Math.cos(e)*.09*_i).rotation.set(Math.PI/2,0,-e,"YXZ");return{side:n,foot:t,thigh:t0(sy(Qh,.035,.0325)),shank:t0(sy(r0,.0325,.03)),at:o0(n,0),from:null,step:1}}),m3=.2;function g3(n,t){for(let r of Tr)r.step<1&&(r.step=Math.min(1,r.step+n/m3));if(Tr.some(r=>r.step<1))return;let e=r=>Math.abs(t-r.at.yaw),i=e(Tr[0])>e(Tr[1])?Tr[0]:Tr[1];e(i)<.1||(i.from=i.at,i.at=o0(i.side,i.at.yaw+Nl(t-i.at.yaw,-.45,.45)),i.step=0)}var Pl=new A,Xs=new A,oy=new A,e0=new A,ns=new A,Zh=new A,x3=new A(0,-1,0);function ay(n,t,e){n.position.copy(t),n.quaternion.setFromUnitVectors(x3,ns.subVectors(e,t).normalize())}function _3(n,t){for(let e of Tr){let i=jh(e.step),{at:r}=e,s=e.from??r;Pl.set(e.side*.13,-.21,.05).applyMatrix4(Jo.matrixWorld),oy.set(e.side*ti(.15,.1,t),ti(-.6,-.235,t),ti(-.1,.52,t)).applyMatrix4(Jo.matrixWorld),Xs.set(ti(s.x,r.x,i),ry+.05*_i*Math.sin(Math.PI*i),ti(s.z,r.z,i)).lerp(oy,1-n),(n>0||t<1)&&(Xs.y=Math.max(Xs.y,ry)),ns.subVectors(Xs,Pl);let o=Math.min(ns.length(),(Qh+r0)*.999);ns.normalize(),Xs.copy(Pl).addScaledVector(ns,o);let a=(Qh**2-r0**2+o**2)/(2*o);Zh.set(0,0,1).transformDirection(Jo.matrixWorld),Zh.addScaledVector(ns,-Zh.dot(ns)).normalize(),e0.copy(Pl).addScaledVector(ns,a).addScaledVector(Zh,Math.sqrt(Math.max(0,Qh**2-a*a))),ay(e.thigh,Pl,e0),ay(e.shank,e0,Xs),e.foot.position.copy(Xs);let l=ln.rotation.y+Xn.yaw;e.foot.rotation.set(ti(ti(.35,-2.5,t),-.5*Math.sin(Math.PI*i),n),ti(l,ti(s.yaw,r.yaw,i),n),0);for(let c of[e.foot,e.thigh,e.shank])c.visible=ln.visible}}var y3=24,v3=8,is="perched",Ii=i0;function S3(n){return is==="perched"?n>y3&&"leaving":is==="leaving"?Ii>=l3&&"gone":is==="gone"?n<v3&&"landing":Ii>=Pi&&"perched"}var qs={x:1.05,y:1.05};function dy(n,t,e){Y1(n,t),Ii+=n;let i=S3(e);if(i){if(i==="perched"){Jh.dip=-.7;for(let c of Tr)Object.assign(c,{at:o0(c.side,0),from:null,step:1})}is=i,Ii=0}ln.visible=is!=="gone",$h=0;let r={...s0},s=0,o=1,a=0;if(is==="perched"){ln.position.set(fn.x,fn.y,0),ln.rotation.y=0,s=o3(Ii,r),r.dip+=.004*Math.sin(t*2.4),g3(n,r.yaw);for(let c of Tr)c.step<1&&(r.roll-=c.side*.03)}else is==="leaving"?(s=h3(Ii,r),o=1-Ki(Ii,Ll,Ll+.12),a=Ki(Ii,Ll+.1,Ll+.6)):is==="landing"&&(s=d3(Ii,r),o=Ki(Ii,Pi-.16,Pi),a=1-Ki(Ii,Pi-1.1,Pi-.5));e3(r,s,n),Jo.rotation.set(Xn.pitch,Xn.yaw,Xn.roll),Jo.position.set(0,Xn.dip,-Xn.lean),ly.rotation.set(Xn.nx,Xn.ny,Xn.nz);for(let[c,u]of["L","R"].entries()){let h=Nl(Xn[`fold${u}`],0,1),{shoulder:d,hand:f}=jR[c];d.rotation.set(-.3*h,-1.45*h,Xn[`arm${u}`]*(1-h)+.04*h),d.scale.x=1-.56*h,f.rotation.z=Xn[`hand${u}`]*(1-h)}let l=Math.min(1,n*20);qs.x+=(1.05*(1+.05*$h)-qs.x)*l,qs.y+=(1.05*(1-.08*$h)-qs.y)*l,Ch.scale.set(qs.x,qs.y,qs.x),ln.updateMatrixWorld(!0),_3(o,a)}var Zi=An.domElement,u0=[.4,.5,.6,.7,.85,1],my=u0.length-1,h0=Ih(),gy=ap("harbor");gy.position.z=40;ge.add(gy);on.shadow.mapSize.set(2048,2048);var xy=n=>c1(u0[n],4),_y=s1({levels:u0.length,start:my-1,onChange:xy});function M3(){let{clientWidth:n,clientHeight:t}=Zi,e=t+parseFloat(getComputedStyle(Zi.parentElement).top);qe.setViewOffset(n,e,0,0,n,t)}var a0=document.querySelector(".lid"),Ys=a0.querySelector("canvas"),E3=Ys.getContext("2d"),l0=0,c0=0;function b3(){let n=Zi.height/Zi.getBoundingClientRect().height,t=parseFloat(getComputedStyle(document.querySelector(".tabs")).top);c0=-parseFloat(getComputedStyle(Zi.parentElement).top),l0=Math.floor(c0*n),Ys.width=Zi.width,Ys.height=Math.ceil((t+24)*n),Object.assign(Ys.style,{top:`${l0/n}px`,height:`${Ys.height/n}px`})}function T3(){let n=h0||scrollY>c0/2;a0.style.visibility=n?"":"hidden",n&&a0.clientWidth&&E3.drawImage(Zi,0,-l0)}var ef=0;function yy(n){ef+=n,dy(n,ef,scrollY),J1(n,ef),jp(n,ef),An.shadowMap.needsUpdate=!0,l1(ge,qe),T3()}function vy(){xy(h0?my:_y.level),M3(),b3(),yy(0)}qu(vy);for(let n=0;n<60;n++)jp(.25,0);vy();Zi.classList.add("ready");Ys.classList.add("ready");Zi.addEventListener("webglcontextlost",()=>{Zi.classList.remove("ready"),Ys.classList.remove("ready")});var py=performance.now();function Sy(n){requestAnimationFrame(Sy);let t=n-py;py=n,_y.frame(t),yy(Math.min(1/30,t/1e3))}h0||requestAnimationFrame(Sy);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
