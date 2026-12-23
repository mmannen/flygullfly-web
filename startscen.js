(()=>{var iy=Object.defineProperty;var ry=(n,t)=>{for(var e in t)iy(n,e,{get:t[e],enumerable:!0})};var X0=0,Lf=1,q0=2;var _s=1,Y0=2,_o=3,Lr=0,Tn=1,ye=2,ys=0,yo=1,vs=2,Nf=3,Df=4,K0=5;var Ss=100,Z0=101,J0=102,$0=103,j0=104,Q0=200,tm=201,em=202,nm=203,Uf=204,Of=205,im=206,rm=207,sm=208,om=209,am=210,lm=211,cm=212,um=213,hm=214,lc=0,cc=1,uc=2,so=3,hc=4,fc=5,dc=6,pc=7,Fa=0,fm=1,dm=2,Ii=0,Ff=1,Gf=2,Bf=3,kf=4,Hf=5,zf=6,Vf=7,vf="attached",pm="detached",Wf=300,Ms=301,vo=302,Wc=303,Xc=304,Yn=1e3,ri=1001,mc=1002,mn=1003,mm=1004;var Ga=1005;var gn=1006,qc=1007;var ir=1008;var Zn=1009,Xf=1010,qf=1011,So=1012,Yc=1013,vi=1014,ci=1015,Si=1016,Kc=1017,Zc=1018,Es=1020,Yf=35902,Kf=35899,Zf=1021,Jf=1022,ui=1023,Zi=1026,rr=1027,$f=1028,Jc=1029,Nr=1030,$c=1031;var jc=1033,Ba=33776,ka=33777,Ha=33778,za=33779,Qc=35840,tu=35841,eu=35842,nu=35843,iu=36196,ru=37492,su=37496,ou=37488,au=37489,Va=37490,lu=37491,cu=37808,uu=37809,hu=37810,fu=37811,du=37812,pu=37813,mu=37814,gu=37815,xu=37816,_u=37817,yu=37818,vu=37819,Su=37820,Mu=37821,Eu=36492,bu=36494,Tu=36495,wu=36283,Au=36284,Wa=36285,Ru=36286;var oa=2300,gc=2301,oc=2302,Sf=2303,Mf=2400,Ef=2401,bf=2402;var gm=3200;var Xa=0,xm=1,sr="",Sn="srgb",aa="srgb-linear",la="linear",Ne="srgb";var ac=7680;var _m=519,ym=512,vm=513,Sm=514,jf=515,Mm=516,Em=517,Qf=518,td=519,ed=35044;var nd="300 es",si=2e3,oo=2001;function sy(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function oy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ca(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function bm(){let n=ca("canvas");return n.style.display="block",n}var e0={},ao=null;function ua(...n){let t="THREE."+n.shift();ao?ao("log",t,...n):console.log(t,...n)}function Tm(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Wt(...n){n=Tm(n);let t="THREE."+n.shift();if(ao)ao("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function te(...n){n=Tm(n);let t="THREE."+n.shift();if(ao)ao("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ea(...n){let t=n.join(" ");t in e0||(e0[t]=!0,Wt(...n))}function wm(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var Am={[lc]:lc,[uc]:dc,[hc]:hc,[so]:fc,[cc]:cc,[dc]:uc,[pc]:pc,[fc]:so},Ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],n0=1234567,na=Math.PI/180,lo=180/Math.PI;function Pi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]+"-"+Pn[t&255]+Pn[t>>8&255]+"-"+Pn[t>>16&15|64]+Pn[t>>24&255]+"-"+Pn[e&63|128]+Pn[e>>8&255]+"-"+Pn[e>>16&255]+Pn[e>>24&255]+Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]).toLowerCase()}function pe(n,t,e){return Math.max(t,Math.min(e,n))}function id(n,t){return(n%t+t)%t}function ay(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function ly(n,t,e){return n!==t?(e-n)/(t-n):0}function ia(n,t,e){return(1-e)*n+e*t}function cy(n,t,e,i){return ia(n,t,1-Math.exp(-e*i))}function uy(n,t=1){return t-Math.abs(id(n,t*2)-t)}function hy(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function fy(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function dy(n,t){return n+Math.floor(Math.random()*(t-n+1))}function py(n,t){return n+Math.random()*(t-n)}function my(n){return n*(.5-Math.random())}function gy(n){n!==void 0&&(n0=n);let t=n0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function xy(n){return n*na}function _y(n){return n*lo}function yy(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function vy(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function rd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Sy(n,t,e,i,r){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+i)/2),u=o((t+i)/2),h=s((t-i)/2),d=o((t-i)/2),f=s((i-t)/2),p=o((i-t)/2);switch(r){case"XYX":n.set(a*u,l*h,l*d,a*c);break;case"YZY":n.set(l*d,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*d,a*u,a*c);break;case"XZX":n.set(a*u,l*p,l*f,a*c);break;case"YXY":n.set(l*f,a*u,l*p,a*c);break;case"ZYZ":n.set(l*p,l*f,a*u,a*c);break;default:Wt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Cu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sd(n,t){if(t.constructor===Float32Array)return n;let e=Cu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function od(n,t){if(t.constructor===Float32Array)return n;let e=Cu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Oe={DEG2RAD:na,RAD2DEG:lo,generateUUID:Pi,clamp:pe,euclideanModulo:id,mapLinear:ay,inverseLerp:ly,lerp:ia,damp:cy,pingpong:uy,smoothstep:hy,smootherstep:fy,randInt:dy,randFloat:py,randFloatSpread:my,seededRandom:gy,degToRad:xy,radToDeg:_y,isPowerOfTwo:yy,ceilPowerOfTwo:vy,floorPowerOfTwo:rd,setQuaternionFromProperEuler:Sy,normalize:od,denormalize:sd},rt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mn=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],d=s[o+0],f=s[o+1],p=s[o+2],x=s[o+3];if(h!==x||l!==d||c!==f||u!==p){let m=l*d+c*f+u*p+h*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let _=Math.acos(m),M=Math.sin(_);g=Math.sin(g*_)/M,a=Math.sin(a*_)/M,l=l*g+d*a,c=c*g+f*a,u=u*g+p*a,h=h*g+x*a}else{l=l*g+d*a,c=c*g+f*a,u=u*g+p*a,h=h*g+x*a;let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[o],d=s[o+1],f=s[o+2],p=s[o+3];return t[e]=a*p+u*h+l*f-c*d,t[e+1]=l*p+u*d+c*h-a*f,t[e+2]=c*p+u*f+a*d-l*h,t[e+3]=u*p-a*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),h=a(s/2),d=l(i/2),f=l(r/2),p=l(s/2);switch(o){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=i+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(i>a&&i>h){let f=2*Math.sqrt(1+i-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-i-h);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-i-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,r=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(i0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(i0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*i),u=2*(a*e-s*r),h=2*(s*i-o*e);return this.x=e+l*c+o*h-a*u,this.y=i+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return qh.copy(this).projectOnVector(t),this.sub(qh)}reflect(t){return this.sub(qh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qh=new A,i0=new Mn,Qt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c)}set(t,e,i,r,s,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],p=i[8],x=r[0],m=r[3],g=r[6],_=r[1],M=r[4],v=r[7],w=r[2],S=r[5],y=r[8];return s[0]=o*x+a*_+l*w,s[3]=o*m+a*M+l*S,s[6]=o*g+a*v+l*y,s[1]=c*x+u*_+h*w,s[4]=c*m+u*M+h*S,s[7]=c*g+u*v+h*y,s[2]=d*x+f*_+p*w,s[5]=d*m+f*M+p*S,s[8]=d*g+f*v+p*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*s,f=c*s-o*l,p=e*h+i*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=h*x,t[1]=(r*c-u*i)*x,t[2]=(a*i-r*o)*x,t[3]=d*x,t[4]=(u*e-r*l)*x,t[5]=(r*s-a*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ea("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yh.makeScale(t,e)),this}rotate(t){return ea("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yh.makeRotation(-t)),this}translate(t,e){return ea("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Yh=new Qt,r0=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),s0=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function My(){let n={enabled:!0,workingColorSpace:aa,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ne&&(r.r=Ki(r.r),r.g=Ki(r.g),r.b=Ki(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ne&&(r.r=ro(r.r),r.g=ro(r.g),r.b=ro(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===sr?la:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[aa]:{primaries:t,whitePoint:i,transfer:la,toXYZ:r0,fromXYZ:s0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:t,whitePoint:i,transfer:Ne,toXYZ:r0,fromXYZ:s0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),n}var Ee=My();function Ki(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ro(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Hs,xc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Hs===void 0&&(Hs=ca("canvas")),Hs.width=t.width,Hs.height=t.height;let r=Hs.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=Hs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ca("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ki(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ki(e[i]/255)*255):e[i]=Ki(e[i]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ey=0,co=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ey++}),this.uuid=Pi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Kh(r[o].image)):s.push(Kh(r[o]))}else s=Kh(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function Kh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var by=0,Zh=new A,Hn=class n extends Ai{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ri,r=ri,s=gn,o=ir,a=ui,l=Zn,c=n.DEFAULT_ANISOTROPY,u=sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:by++}),this.uuid=Pi(),this.name="",this.source=new co(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zh).x}get height(){return this.source.getSize(Zh).y}get depth(){return this.source.getSize(Zh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Yn:t.x=t.x-Math.floor(t.x);break;case ri:t.x=t.x<0?0:1;break;case mc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Yn:t.y=t.y-Math.floor(t.y);break;case ri:t.y=t.y<0?0:1;break;case mc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=Wf;Hn.DEFAULT_ANISOTROPY=1;var Pe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,r=1){this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(f+1)/2,w=(g+1)/2,S=(u+d)/4,y=(h+x)/4,E=(p+m)/4;return M>v&&M>w?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=S/i,s=y/i):v>w?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=S/r,s=E/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=y/s,r=E/s),this.set(i,r,s,e),this}let _=Math.sqrt((m-p)*(m-p)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(h-x)/_,this.z=(d-u)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_c=class extends Ai{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Hn({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new co(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends _c{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ha=class extends Hn{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=mn,this.minFilter=mn,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var yc=class extends Hn{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=mn,this.minFilter=mn,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ce=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,r,s,o,a,l,c,u,h,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c,u,h,d,f,p,x,m)}set(t,e,i,r,s,o,a,l,c,u,h,d,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,r=1/zs.setFromMatrixColumn(t,0).length(),s=1/zs.setFromMatrixColumn(t,1).length(),o=1/zs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let d=o*u,f=o*h,p=a*u,x=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,f=l*h,p=c*u,x=c*h;e[0]=d+x*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-p,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,f=l*h,p=c*u,x=c*h;e[0]=d-x*a,e[4]=-o*h,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*u,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,f=o*h,p=a*u,x=a*h;e[0]=l*u,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*h,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*u,e[4]=x-d*h,e[8]=p*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*h+p,e[10]=d-x*h}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+x,e[5]=o*u,e[9]=f*h-p,e[2]=p*h-f,e[6]=a*u,e[10]=x*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ty,t,wy)}lookAt(t,e,i){let r=this.elements;return jn.subVectors(t,e),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),Sr.crossVectors(i,jn),Sr.lengthSq()===0&&(Math.abs(i.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),Sr.crossVectors(i,jn)),Sr.normalize(),Il.crossVectors(jn,Sr),r[0]=Sr.x,r[4]=Il.x,r[8]=jn.x,r[1]=Sr.y,r[5]=Il.y,r[9]=jn.y,r[2]=Sr.z,r[6]=Il.z,r[10]=jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],p=i[2],x=i[6],m=i[10],g=i[14],_=i[3],M=i[7],v=i[11],w=i[15],S=r[0],y=r[4],E=r[8],C=r[12],R=r[1],P=r[5],D=r[9],G=r[13],L=r[2],B=r[6],X=r[10],k=r[14],it=r[3],W=r[7],J=r[11],Q=r[15];return s[0]=o*S+a*R+l*L+c*it,s[4]=o*y+a*P+l*B+c*W,s[8]=o*E+a*D+l*X+c*J,s[12]=o*C+a*G+l*k+c*Q,s[1]=u*S+h*R+d*L+f*it,s[5]=u*y+h*P+d*B+f*W,s[9]=u*E+h*D+d*X+f*J,s[13]=u*C+h*G+d*k+f*Q,s[2]=p*S+x*R+m*L+g*it,s[6]=p*y+x*P+m*B+g*W,s[10]=p*E+x*D+m*X+g*J,s[14]=p*C+x*G+m*k+g*Q,s[3]=_*S+M*R+v*L+w*it,s[7]=_*y+M*P+v*B+w*W,s[11]=_*E+M*D+v*X+w*J,s[15]=_*C+M*G+v*k+w*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],_=l*f-c*d,M=a*f-c*h,v=a*d-l*h,w=o*f-c*u,S=o*d-l*u,y=o*h-a*u;return e*(x*_-m*M+g*v)-i*(p*_-m*w+g*S)+r*(p*M-x*w+g*y)-s*(p*v-x*S+m*y)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],_=e*a-i*o,M=e*l-r*o,v=e*c-s*o,w=i*l-r*a,S=i*c-s*a,y=r*c-s*l,E=u*x-h*p,C=u*m-d*p,R=u*g-f*p,P=h*m-d*x,D=h*g-f*x,G=d*g-f*m,L=_*G-M*D+v*P+w*R-S*C+y*E;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/L;return t[0]=(a*G-l*D+c*P)*B,t[1]=(r*D-i*G-s*P)*B,t[2]=(x*y-m*S+g*w)*B,t[3]=(d*S-h*y-f*w)*B,t[4]=(l*R-o*G-c*C)*B,t[5]=(e*G-r*R+s*C)*B,t[6]=(m*v-p*y-g*M)*B,t[7]=(u*y-d*v+f*M)*B,t[8]=(o*D-a*R+c*E)*B,t[9]=(i*R-e*D-s*E)*B,t[10]=(p*S-x*v+g*_)*B,t[11]=(h*v-u*S-f*_)*B,t[12]=(a*C-o*P-l*E)*B,t[13]=(e*P-i*C+r*E)*B,t[14]=(x*M-p*w-m*_)*B,t[15]=(u*w-h*M+d*_)*B,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,u=o+o,h=a+a,d=s*c,f=s*u,p=s*h,x=o*u,m=o*h,g=a*h,_=l*c,M=l*u,v=l*h,w=i.x,S=i.y,y=i.z;return r[0]=(1-(x+g))*w,r[1]=(f+v)*w,r[2]=(p-M)*w,r[3]=0,r[4]=(f-v)*S,r[5]=(1-(d+g))*S,r[6]=(m+_)*S,r[7]=0,r[8]=(p+M)*y,r[9]=(m-_)*y,r[10]=(1-(d+x))*y,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let o=zs.set(r[0],r[1],r[2]).length(),a=zs.set(r[4],r[5],r[6]).length(),l=zs.set(r[8],r[9],r[10]).length();s<0&&(o=-o),gi.copy(this);let c=1/o,u=1/a,h=1/l;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=u,gi.elements[5]*=u,gi.elements[6]*=u,gi.elements[8]*=h,gi.elements[9]*=h,gi.elements[10]*=h,e.setFromRotationMatrix(gi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,r,s,o,a=si,l=!1){let c=this.elements,u=2*s/(e-t),h=2*s/(i-r),d=(e+t)/(e-t),f=(i+r)/(i-r),p,x;if(l)p=s/(o-s),x=o*s/(o-s);else if(a===si)p=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===oo)p=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=si,l=!1){let c=this.elements,u=2/(e-t),h=2/(i-r),d=-(e+t)/(e-t),f=-(i+r)/(i-r),p,x;if(l)p=1/(o-s),x=o/(o-s);else if(a===si)p=-2/(o-s),x=-(o+s)/(o-s);else if(a===oo)p=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},zs=new A,gi=new ce,Ty=new A(0,0,0),wy=new A(1,1,1),Sr=new A,Il=new A,jn=new A,o0=new ce,a0=new Mn,oi=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],d=r[6],f=r[10];switch(e){case"XYZ":this._y=Math.asin(pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(pe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-pe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return o0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(o0,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return a0.setFromEuler(this),this.setFromQuaternion(a0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";var fa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ay=0,l0=new A,Vs=new Mn,zi=new ce,Pl=new A,Xo=new A,Ry=new A,Cy=new Mn,c0=new A(1,0,0),u0=new A(0,1,0),h0=new A(0,0,1),f0={type:"added"},Iy={type:"removed"},Ws={type:"childadded",child:null},Jh={type:"childremoved",child:null},Qe=class n extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ay++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new A,e=new oi,i=new Mn,r=new A(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ce},normalMatrix:{value:new Qt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.premultiply(Vs),this}rotateX(t){return this.rotateOnAxis(c0,t)}rotateY(t){return this.rotateOnAxis(u0,t)}rotateZ(t){return this.rotateOnAxis(h0,t)}translateOnAxis(t,e){return l0.copy(t).applyQuaternion(this.quaternion),this.position.add(l0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(c0,t)}translateY(t){return this.translateOnAxis(u0,t)}translateZ(t){return this.translateOnAxis(h0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Pl.copy(t):Pl.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(Xo,Pl,this.up):zi.lookAt(Pl,Xo,this.up),this.quaternion.setFromRotationMatrix(zi),r&&(zi.extractRotation(r.matrixWorld),Vs.setFromRotationMatrix(zi),this.quaternion.premultiply(Vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(f0),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Iy),Jh.child=t,this.dispatchEvent(Jh),Jh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(f0),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,t,Ry),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,Cy,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*r,s[13]+=i-s[1]*e-s[5]*i-s[9]*r,s[14]+=r-s[2]*e-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=r,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Qe.DEFAULT_UP=new A(0,1,0);Qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var me=class extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Py={type:"move"},uo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Py)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new me;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Rm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mr={h:0,s:0,l:0},Ll={h:0,s:0,l:0};function $h(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var It=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ee.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=Ee.workingColorSpace){if(t=id(t,1),e=pe(e,0,1),i=pe(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=$h(o,s,t+1/3),this.g=$h(o,s,t),this.b=$h(o,s,t-1/3)}return Ee.colorSpaceToWorking(this,r),this}setStyle(t,e=Sn){function i(s){s!==void 0&&parseFloat(s)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Sn){let i=Rm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}copyLinearToSRGB(t){return this.r=ro(t.r),this.g=ro(t.g),this.b=ro(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Sn){return Ee.workingToColorSpace(Ln.copy(this),t),Math.round(pe(Ln.r*255,0,255))*65536+Math.round(pe(Ln.g*255,0,255))*256+Math.round(pe(Ln.b*255,0,255))}getHexString(t=Sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.workingToColorSpace(Ln.copy(this),e);let i=Ln.r,r=Ln.g,s=Ln.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Ee.workingColorSpace){return Ee.workingToColorSpace(Ln.copy(this),e),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=Sn){Ee.workingToColorSpace(Ln.copy(this),t);let e=Ln.r,i=Ln.g,r=Ln.b;return t!==Sn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(Mr),this.setHSL(Mr.h+t,Mr.s+e,Mr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Mr),t.getHSL(Ll);let i=ia(Mr.h,Ll.h,e),r=ia(Mr.s,Ll.s,e),s=ia(Mr.l,Ll.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new It;It.NAMES=Rm;var da=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new It(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},os=class extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},xi=new A,Vi=new A,jh=new A,Wi=new A,Xs=new A,qs=new A,d0=new A,Qh=new A,tf=new A,ef=new A,nf=new Pe,rf=new Pe,sf=new Pe,Yi=class n{constructor(t=new A,e=new A,i=new A){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),xi.subVectors(t,e),r.cross(xi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){xi.subVectors(r,e),Vi.subVectors(i,e),jh.subVectors(t,e);let o=xi.dot(xi),a=xi.dot(Vi),l=xi.dot(jh),c=Vi.dot(Vi),u=Vi.dot(jh),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,p=(o*u-a*l)*d;return s.set(1-f-p,p,f)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(t,e,i,r,s,o,a,l){return this.getBarycoord(t,e,i,r,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Wi.x),l.addScaledVector(o,Wi.y),l.addScaledVector(a,Wi.z),l)}static getInterpolatedAttribute(t,e,i,r,s,o){return nf.setScalar(0),rf.setScalar(0),sf.setScalar(0),nf.fromBufferAttribute(t,e),rf.fromBufferAttribute(t,i),sf.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(nf,s.x),o.addScaledVector(rf,s.y),o.addScaledVector(sf,s.z),o}static isFrontFacing(t,e,i,r){return xi.subVectors(i,e),Vi.subVectors(t,e),xi.cross(Vi).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xi.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),xi.cross(Vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,o,a;Xs.subVectors(r,i),qs.subVectors(s,i),Qh.subVectors(t,i);let l=Xs.dot(Qh),c=qs.dot(Qh);if(l<=0&&c<=0)return e.copy(i);tf.subVectors(t,r);let u=Xs.dot(tf),h=qs.dot(tf);if(u>=0&&h<=u)return e.copy(r);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(i).addScaledVector(Xs,o);ef.subVectors(t,s);let f=Xs.dot(ef),p=qs.dot(ef);if(p>=0&&f<=p)return e.copy(s);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(qs,a);let m=u*p-f*h;if(m<=0&&h-u>=0&&f-p>=0)return d0.subVectors(s,r),a=(h-u)/(h-u+(f-p)),e.copy(r).addScaledVector(d0,a);let g=1/(m+x+d);return o=x*g,a=d*g,e.copy(i).addScaledVector(Xs,o).addScaledVector(qs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ji=class{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(_i.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(_i.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=_i.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,_i):_i.fromBufferAttribute(s,o),_i.applyMatrix4(t.matrixWorld),this.expandByPoint(_i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Nl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Nl.copy(i.boundingBox)),Nl.applyMatrix4(t.matrixWorld),this.union(Nl)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_i),_i.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qo),Dl.subVectors(this.max,qo),Ys.subVectors(t.a,qo),Ks.subVectors(t.b,qo),Zs.subVectors(t.c,qo),Er.subVectors(Ks,Ys),br.subVectors(Zs,Ks),ns.subVectors(Ys,Zs);let e=[0,-Er.z,Er.y,0,-br.z,br.y,0,-ns.z,ns.y,Er.z,0,-Er.x,br.z,0,-br.x,ns.z,0,-ns.x,-Er.y,Er.x,0,-br.y,br.x,0,-ns.y,ns.x,0];return!of(e,Ys,Ks,Zs,Dl)||(e=[1,0,0,0,1,0,0,0,1],!of(e,Ys,Ks,Zs,Dl))?!1:(Ul.crossVectors(Er,br),e=[Ul.x,Ul.y,Ul.z],of(e,Ys,Ks,Zs,Dl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Xi=[new A,new A,new A,new A,new A,new A,new A,new A],_i=new A,Nl=new Ji,Ys=new A,Ks=new A,Zs=new A,Er=new A,br=new A,ns=new A,qo=new A,Dl=new A,Ul=new A,is=new A;function of(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){is.fromArray(n,s);let a=r.x*Math.abs(is.x)+r.y*Math.abs(is.y)+r.z*Math.abs(is.z),l=t.dot(is),c=e.dot(is),u=i.dot(is);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var sn=new A,Ol=new rt,Ly=0,Te=class extends Ai{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ly++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ed,this.updateRanges=[],this.gpuType=ci,this.version=0,this._normalizationScale=t!==void 0?Cu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ol.fromBufferAttribute(this,e),Ol.applyMatrix3(t),this.setXY(e,Ol.x,Ol.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix3(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):sd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):od(t,this.array)}};var as=class extends Te{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var pa=class extends Te{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var vt=class extends Te{constructor(t,e,i){super(new Float32Array(t),e,i)}},Ny=new Ji,Yo=new A,af=new A,Ri=class{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Ny.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yo.subVectors(t,this.center);let e=Yo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Yo,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(af.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yo.copy(t.center).add(af)),this.expandByPoint(Yo.copy(t.center).sub(af))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Dy=0,ii=new ce,lf=new Qe,Js=new A,Qn=new Ji,Ko=new Ji,pn=new A,kt=class n extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dy++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sy(t)?pa:as)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Qt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,e,i){return ii.makeTranslation(t,e,i),this.applyMatrix4(ii),this}scale(t,e,i){return ii.makeScale(t,e,i),this.applyMatrix4(ii),this}lookAt(t){return lf.lookAt(t),lf.updateMatrix(),this.applyMatrix4(lf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new vt(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];Qn.setFromBufferAttribute(s),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){let i=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Ko.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(Qn.min,Ko.min),Qn.expandByPoint(pn),pn.addVectors(Qn.max,Ko.max),Qn.expandByPoint(pn)):(Qn.expandByPoint(Ko.min),Qn.expandByPoint(Ko.max))}Qn.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)pn.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(pn));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)pn.fromBufferAttribute(a,c),l&&(Js.fromBufferAttribute(t,c),pn.add(Js)),r=Math.max(r,i.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Te(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new A,l[C]=new A;let u=new A,h=new A,d=new A,f=new rt,p=new rt,x=new rt,m=new A,g=new A;function _(C,R,P){c[C]=c[R]=c[P]=1,u.fromBufferAttribute(i,C),h.fromBufferAttribute(i,R),d.fromBufferAttribute(i,P),f.fromBufferAttribute(s,C),p.fromBufferAttribute(s,R),x.fromBufferAttribute(s,P),h.sub(u),d.sub(u),p.sub(f),x.sub(f);let D=1/(p.x*x.y-x.x*p.y);isFinite(D)&&(m.copy(h).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(D),g.copy(d).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(D),a[C].add(m),a[R].add(m),a[P].add(m),l[C].add(g),l[R].add(g),l[P].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,R=M.length;C<R;++C){let P=M[C],D=P.start,G=P.count;for(let L=D,B=D+G;L<B;L+=3)_(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let v=new A,w=new A,S=new A,y=new A;function E(C){S.fromBufferAttribute(r,C),y.copy(S);let R=a[C];v.copy(R),v.sub(S.multiplyScalar(S.dot(R))).normalize(),w.crossVectors(y,R);let D=w.dot(l[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,D)}for(let C=0,R=i.count;C<R;++C)c[C]&&E(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new A,s=new A,o=new A,a=new A,l=new A,c=new A,u=new A,h=new A;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);r.fromBufferAttribute(e,p),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)r.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)pn.fromBufferAttribute(t,e),pn.normalize(),t.setXYZ(e,pn.x,pn.y,pn.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let g=0;g<u;g++)d[p++]=c[f++]}return new Te(d,u,h)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=t(l,i);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(r[l]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(e))}let s=t.morphAttributes;for(let c in s){let u=[],h=s[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ma=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ed,this.updateRanges=[],this.version=0,this.uuid=Pi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=p0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=p0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function p0(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Pi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Bn=new A,ho=class n{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r,this._normalizationScale=t!==void 0?Cu(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Bn.fromBufferAttribute(this,e),Bn.applyMatrix4(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Bn.fromBufferAttribute(this,e),Bn.applyNormalMatrix(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Bn.fromBufferAttribute(this,e),Bn.transformDirection(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){ua("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new Te(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ua("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):sd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):od(t,this.data.array)}},cf=new A,Uy=new A,Oy=new Qt,yi=class{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=cf.subVectors(i,e).cross(Uy.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let r=t.delta(cf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(r,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Oy.getNormalMatrix(t),r=this.coplanarPoint(cf).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Fy=0,ai=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fy++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=yo,this.side=Lr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uf,this.blendDst=Of,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=so,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_m,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ac,this.stencilZFail=ac,this.stencilZPass=ac,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new It().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new yi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new rt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},wr=class extends ai{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},$s,Zo=new A,js=new A,Qs=new A,to=new rt,Jo=new rt,Cm=new ce,Fl=new A,$o=new A,Gl=new A,m0=new rt,uf=new rt,g0=new rt,ls=class extends Qe{constructor(t=new wr){if(super(),this.isSprite=!0,this.type="Sprite",$s===void 0){$s=new kt;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ma(e,5);$s.setIndex([0,1,2,0,2,3]),$s.setAttribute("position",new ho(i,3,0,!1)),$s.setAttribute("uv",new ho(i,2,3,!1))}this.geometry=$s,this.material=t,this.center=new rt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&te('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),js.setFromMatrixScale(this.matrixWorld),Cm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Qs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&js.multiplyScalar(-Qs.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;Bl(Fl.set(-.5,-.5,0),Qs,o,js,r,s),Bl($o.set(.5,-.5,0),Qs,o,js,r,s),Bl(Gl.set(.5,.5,0),Qs,o,js,r,s),m0.set(0,0),uf.set(1,0),g0.set(1,1);let a=t.ray.intersectTriangle(Fl,$o,Gl,!1,Zo);if(a===null&&(Bl($o.set(-.5,.5,0),Qs,o,js,r,s),uf.set(0,1),a=t.ray.intersectTriangle(Fl,Gl,$o,!1,Zo),a===null))return;let l=t.ray.origin.distanceTo(Zo);l<t.near||l>t.far||e.push({distance:l,point:Zo.clone(),uv:Yi.getInterpolation(Zo,Fl,$o,Gl,m0,uf,g0,new rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Bl(n,t,e,i,r,s){to.subVectors(n,e).addScalar(.5).multiply(i),r!==void 0?(Jo.x=s*to.x-r*to.y,Jo.y=r*to.x+s*to.y):Jo.copy(to),n.copy(t),n.x+=Jo.x,n.y+=Jo.y,n.applyMatrix4(Cm)}var qi=new A,hf=new A,kl=new A,Hl=new A,cs=class{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qi.copy(this.origin).addScaledVector(this.direction,e),qi.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){hf.copy(t).add(e).multiplyScalar(.5),kl.copy(e).sub(t).normalize(),Hl.copy(this.origin).sub(hf);let s=t.distanceTo(e)*.5,o=-this.direction.dot(kl),a=Hl.dot(this.direction),l=-Hl.dot(kl),c=Hl.lengthSq(),u=Math.abs(1-o*o),h,d,f,p;if(u>0)if(h=o*l-a,d=o*a-l,p=s*u,h>=0)if(d>=-p)if(d<=p){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(hf).addScaledVector(kl,d),f}intersectSphere(t,e){if(t.radius<0)return null;qi.subVectors(t.center,this.origin);let i=qi.dot(this.direction),r=qi.dot(qi)-i*i,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,r=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,r=(t.min.x-d.x)*c),u>=0?(s=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(s=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,qi)!==null}intersectTriangle(t,e,i,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=t.x-o.x,d=t.y-o.y,f=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=i.x-o.x,_=i.y-o.y,M=i.z-o.z,v=Math.abs(l),w=Math.abs(c),S=Math.abs(u),y,E,C,R,P,D,G,L,B,X,k,it;if(v>=w&&v>=S?(C=l,D=h,B=p,it=g,l>=0?(y=c,E=u,R=d,P=f,G=x,L=m,X=_,k=M):(y=u,E=c,R=f,P=d,G=m,L=x,X=M,k=_)):w>=S?(C=c,D=d,B=x,it=_,c>=0?(y=u,E=l,R=f,P=h,G=m,L=p,X=M,k=g):(y=l,E=u,R=h,P=f,G=p,L=m,X=g,k=M)):(C=u,D=f,B=m,it=M,u>=0?(y=l,E=c,R=h,P=d,G=p,L=x,X=g,k=_):(y=c,E=l,R=d,P=h,G=x,L=p,X=_,k=g)),C===0)return null;let W=y/C,J=E/C,Q=1/C,Et=R-W*D,Lt=P-J*D,Y=G-W*B,gt=L-J*B,Rt=X-W*it,zt=k-J*it,St=Rt*gt-zt*Y,qt=Et*zt-Lt*Rt,Le=Y*Lt-gt*Et;if(r){if(St<0||qt<0||Le<0)return null}else if((St<0||qt<0||Le<0)&&(St>0||qt>0||Le>0))return null;let Vt=St+qt+Le;if(Vt===0)return null;let ne=Q*(St*D+qt*B+Le*it);return(Vt>0?ne<0:ne>0)?null:this.at(ne/Vt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bn=class extends ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=Fa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},x0=new ce,rs=new cs,zl=new Ri,_0=new A,Vl=new A,Wl=new A,Xl=new A,ff=new A,ql=new A,y0=new A,Yl=new A,oe=class extends Qe{constructor(t=new kt,e=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){ql.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(ff.fromBufferAttribute(h,t),o?ql.addScaledVector(ff,u):ql.addScaledVector(ff.sub(e),u))}e.add(ql)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),zl.copy(i.boundingSphere),zl.applyMatrix4(s),rs.copy(t.ray).recast(t.near),!(zl.containsPoint(rs.origin)===!1&&(rs.intersectSphere(zl,_0)===null||rs.origin.distanceToSquared(_0)>(t.far-t.near)**2))&&(x0.copy(s).invert(),rs.copy(t.ray).applyMatrix4(x0),!(i.boundingBox!==null&&rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,rs)))}_computeIntersections(t,e,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=_,w=M;v<w;v+=3){let S=a.getX(v),y=a.getX(v+1),E=a.getX(v+2);r=Kl(this,g,t,i,c,u,h,S,y,E),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let _=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);r=Kl(this,o,t,i,c,u,h,_,M,v),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=_,w=M;v<w;v+=3){let S=v,y=v+1,E=v+2;r=Kl(this,g,t,i,c,u,h,S,y,E),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let _=m,M=m+1,v=m+2;r=Kl(this,o,t,i,c,u,h,_,M,v),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};function Gy(n,t,e,i,r,s,o,a){let l;if(t.side===Tn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,t.side===Lr,a),l===null)return null;Yl.copy(a),Yl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Yl);return c<e.near||c>e.far?null:{distance:c,point:Yl.clone(),object:n}}function Kl(n,t,e,i,r,s,o,a,l,c){n.getVertexPosition(a,Vl),n.getVertexPosition(l,Wl),n.getVertexPosition(c,Xl);let u=Gy(n,t,e,i,Vl,Wl,Xl,y0);if(u){let h=new A;Yi.getBarycoord(y0,Vl,Wl,Xl,h),r&&(u.uv=Yi.getInterpolatedAttribute(r,a,l,c,h,new rt)),s&&(u.uv1=Yi.getInterpolatedAttribute(s,a,l,c,h,new rt)),o&&(u.normal=Yi.getInterpolatedAttribute(o,a,l,c,h,new A),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new A,materialIndex:0};Yi.getNormal(Vl,Wl,Xl,d.normal),u.face=d,u.barycoord=h}return u}var jo=new Pe,v0=new Pe,S0=new Pe,By=new Pe,M0=new ce,Zl=new A,df=new Ri,E0=new ce,pf=new cs,us=class extends oe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vf,this.bindMatrix=new ce,this.bindMatrixInverse=new ce,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ji),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Zl),this.boundingBox.expandByPoint(Zl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ri),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Zl),this.boundingSphere.expandByPoint(Zl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),df.copy(this.boundingSphere),df.applyMatrix4(r),t.ray.intersectsSphere(df)!==!1&&(E0.copy(r).invert(),pf.copy(t.ray).applyMatrix4(E0),!(this.boundingBox!==null&&pf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,pf)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Pe,e=this.geometry.attributes.skinWeight;for(let i=0,r=e.count;i<r;i++){t.fromBufferAttribute(e,i);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===vf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===pm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Wt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,r=this.geometry;v0.fromBufferAttribute(r.attributes.skinIndex,t),S0.fromBufferAttribute(r.attributes.skinWeight,t),e.isVector4?(jo.copy(e),e.set(0,0,0,0)):(jo.set(e.x,e.y,e.z,1),e.set(0,0,0)),jo.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let o=S0.getComponent(s);if(o!==0){let a=v0.getComponent(s);M0.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(By.copy(jo).applyMatrix4(M0),o)}}return e.isVector4&&(e.w=jo.w),e.applyMatrix4(this.bindMatrixInverse)}},hs=class extends Qe{constructor(){super(),this.isBone=!0,this.type="Bone"}},ga=class extends Hn{constructor(t=null,e=1,i=1,r,s,o,a,l,c=mn,u=mn,h,d){super(null,o,a,l,c,u,r,s,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},b0=new ce,ky=new ce,xa=class n{constructor(t=[],e=[]){this.uuid=Pi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Wt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new ce)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new ce;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,o=t.length;s<o;s++){let a=t[s]?t[s].matrixWorld:ky;b0.multiplyMatrices(a,e[s]),b0.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new ga(e,t,t,ui,ci);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let r=this.bones[e];if(r.name===t)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,r=t.bones.length;i<r;i++){let s=t.bones[i],o=e[s];o===void 0&&(Wt("Skeleton: No bone found with UUID:",s),o=new hs),this.bones.push(o),this.boneInverses.push(new ce().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let r=0,s=e.length;r<s;r++){let o=e[r];t.bones.push(o.uuid);let a=i[r];t.boneInverses.push(a.toArray())}return t}};var ss=new Ri,Hy=new rt(.5,.5),Jl=new A,Ar=class{constructor(t=new yi,e=new yi,i=new yi,r=new yi,s=new yi,o=new yi){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=si,i=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],d=s[6],f=s[7],p=s[8],x=s[9],m=s[10],g=s[11],_=s[12],M=s[13],v=s[14],w=s[15];if(r[0].setComponents(c-o,f-u,g-p,w-_).normalize(),r[1].setComponents(c+o,f+u,g+p,w+_).normalize(),r[2].setComponents(c+a,f+h,g+x,w+M).normalize(),r[3].setComponents(c-a,f-h,g-x,w-M).normalize(),i)r[4].setComponents(l,d,m,v).normalize(),r[5].setComponents(c-l,f-d,g-m,w-v).normalize();else if(r[4].setComponents(c-l,f-d,g-m,w-v).normalize(),e===si)r[5].setComponents(c+l,f+d,g+m,w+v).normalize();else if(e===oo)r[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(t){ss.center.set(0,0,0);let e=Hy.distanceTo(t.center);return ss.radius=.7071067811865476+e,ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(Jl.x=r.normal.x>0?t.max.x:t.min.x,Jl.y=r.normal.y>0?t.max.y:t.min.y,Jl.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Jl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},T0=new ce,vc=class n{constructor(){this.coordinateSystem=si,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];T0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Ar),i[r].setFromProjectionMatrix(T0,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new Ar),e[r].copy(i[r]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Rr=class extends ai{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Sc=new A,Mc=new A,w0=new ce,Qo=new cs,$l=new Ri,mf=new A,A0=new A,fo=class extends Qe{constructor(t=new kt,e=new Rr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let r=1,s=e.count;r<s;r++)Sc.fromBufferAttribute(e,r-1),Mc.fromBufferAttribute(e,r),i[r]=i[r-1],i[r]+=Sc.distanceTo(Mc);t.setAttribute("lineDistance",new vt(i,1))}else Wt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$l.copy(i.boundingSphere),$l.applyMatrix4(r),$l.radius+=s,t.ray.intersectsSphere($l)===!1)return;w0.copy(r).invert(),Qo.copy(t.ray).applyMatrix4(w0);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let g=u.getX(x),_=u.getX(x+1),M=jl(this,t,Qo,l,g,_,x);M&&e.push(M)}if(this.isLineLoop){let x=u.getX(p-1),m=u.getX(f),g=jl(this,t,Qo,l,x,m,p-1);g&&e.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let g=jl(this,t,Qo,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=jl(this,t,Qo,l,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function jl(n,t,e,i,r,s,o){let a=n.geometry.attributes.position;if(Sc.fromBufferAttribute(a,r),Mc.fromBufferAttribute(a,s),e.distanceSqToSegment(Sc,Mc,mf,A0)>i)return;mf.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(mf);if(!(c<t.near||c>t.far))return{distance:c,point:A0.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var R0=new A,C0=new A,fs=class extends fo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let r=0,s=e.count;r<s;r+=2)R0.fromBufferAttribute(e,r),C0.fromBufferAttribute(e,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+R0.distanceTo(C0);t.setAttribute("lineDistance",new vt(i,1))}else Wt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var po=class extends ai{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},I0=new ce,Tf=new cs,Ql=new Ri,tc=new A,ds=class extends Qe{constructor(t=new kt,e=new po){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ql.copy(i.boundingSphere),Ql.applyMatrix4(r),Ql.radius+=s,t.ray.intersectsSphere(Ql)===!1)return;I0.copy(r).invert(),Tf.copy(t.ray).applyMatrix4(I0);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,x=f;p<x;p++){let m=c.getX(p);tc.fromBufferAttribute(h,m),P0(tc,m,l,r,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let p=d,x=f;p<x;p++)tc.fromBufferAttribute(h,p),P0(tc,p,l,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function P0(n,t,e,i,r,s,o){let a=Tf.distanceSqToPoint(n);if(a<e){let l=new A;Tf.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var _a=class extends Hn{constructor(t=[],e=Ms,i,r,s,o,a,l,c,u){super(t,e,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$i=class extends Hn{constructor(t,e,i,r,s,o,a,l,c){super(t,e,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ji=class extends Hn{constructor(t,e,i=vi,r,s,o,a=mn,l=mn,c,u=Zi,h=1){if(u!==Zi&&u!==rr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new co(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ya=class extends ji{constructor(t,e=vi,i=Ms,r,s,o=mn,a=mn,l,c=Zi){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,i,r,s,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},va=class extends Hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Xt=class n extends kt{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,o,s,0),p("z","y","x",1,-1,i,e,-t,o,s,1),p("x","z","y",1,1,t,i,e,r,o,2),p("x","z","y",1,-1,t,i,-e,r,o,3),p("x","y","z",1,-1,t,e,i,r,s,4),p("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(h,2));function p(x,m,g,_,M,v,w,S,y,E,C){let R=v/y,P=w/E,D=v/2,G=w/2,L=S/2,B=y+1,X=E+1,k=0,it=0,W=new A;for(let J=0;J<X;J++){let Q=J*P-G;for(let Et=0;Et<B;Et++){let Lt=Et*R-D;W[x]=Lt*_,W[m]=Q*M,W[g]=L,c.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[g]=S>0?1:-1,u.push(W.x,W.y,W.z),h.push(Et/y),h.push(1-J/E),k+=1}}for(let J=0;J<E;J++)for(let Q=0;Q<y;Q++){let Et=d+Q+B*J,Lt=d+Q+B*(J+1),Y=d+(Q+1)+B*(J+1),gt=d+(Q+1)+B*J;l.push(Et,Lt,gt),l.push(Lt,Y,gt),it+=6}a.addGroup(f,it,C),f+=it,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Qi=class n extends kt{constructor(t=1,e=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:r,heightSegments:s},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let o=[],a=[],l=[],c=[],u=e/2,h=Math.PI/2*t,d=e,f=2*h+d,p=i*2+s,x=r+1,m=new A,g=new A;for(let _=0;_<=p;_++){let M=0,v=0,w=0,S=0;if(_<=i){let C=_/i,R=C*Math.PI/2;v=-u-t*Math.cos(R),w=t*Math.sin(R),S=-t*Math.cos(R),M=C*h}else if(_<=i+s){let C=(_-i)/s;v=-u+C*e,w=t,S=0,M=h+C*d}else{let C=(_-i-s)/i,R=C*Math.PI/2;v=u+t*Math.sin(R),w=t*Math.cos(R),S=t*Math.sin(R),M=h+d+C*h}let y=Math.max(0,Math.min(1,M/f)),E=0;_===0?E=.5/r:_===p&&(E=-.5/r);for(let C=0;C<=r;C++){let R=C/r,P=R*Math.PI*2,D=Math.sin(P),G=Math.cos(P);g.x=-w*G,g.y=v,g.z=w*D,a.push(g.x,g.y,g.z),m.set(-w*G,S,w*D),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+E,y)}if(_>0){let C=(_-1)*x;for(let R=0;R<r;R++){let P=C+R,D=C+R+1,G=_*x+R,L=_*x+R+1;o.push(P,D,G),o.push(D,L,G)}}}this.setIndex(o),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ci=class n extends kt{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new A,u=new rt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let f=i+h/e*r;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new vt(o,3)),this.setAttribute("normal",new vt(a,3)),this.setAttribute("uv",new vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Yt=class n extends kt{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],d=[],f=[],p=0,x=[],m=i/2,g=0;_(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new vt(h,3)),this.setAttribute("normal",new vt(d,3)),this.setAttribute("uv",new vt(f,2));function _(){let v=new A,w=new A,S=0,y=(e-t)/i;for(let E=0;E<=s;E++){let C=[],R=E/s,P=R*(e-t)+t;for(let D=0;D<=r;D++){let G=D/r,L=G*l+a,B=Math.sin(L),X=Math.cos(L);w.x=P*B,w.y=-R*i+m,w.z=P*X,h.push(w.x,w.y,w.z),v.set(B,y,X).normalize(),d.push(v.x,v.y,v.z),f.push(G,1-R),C.push(p++)}x.push(C)}for(let E=0;E<r;E++)for(let C=0;C<s;C++){let R=x[C][E],P=x[C+1][E],D=x[C+1][E+1],G=x[C][E+1];(t>0||C!==0)&&(u.push(R,P,G),S+=3),(e>0||C!==s-1)&&(u.push(P,D,G),S+=3)}c.addGroup(g,S,0),g+=S}function M(v){let w=p,S=new rt,y=new A,E=0,C=v===!0?t:e,R=v===!0?1:-1;for(let D=1;D<=r;D++)h.push(0,m*R,0),d.push(0,R,0),f.push(.5,.5),p++;let P=p;for(let D=0;D<=r;D++){let L=D/r*l+a,B=Math.cos(L),X=Math.sin(L);y.x=C*X,y.y=m*R,y.z=C*B,h.push(y.x,y.y,y.z),d.push(0,R,0),S.x=B*.5+.5,S.y=X*.5*R+.5,f.push(S.x,S.y),p++}for(let D=0;D<r;D++){let G=w+D,L=P+D;v===!0?u.push(L,L+1,G):u.push(L+1,L,G),E+=3}c.addGroup(g,E,v===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},tn=class n extends Yt{constructor(t=1,e=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ec=class n extends kt{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};let s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new vt(s,3)),this.setAttribute("normal",new vt(s.slice(),3)),this.setAttribute("uv",new vt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let M=new A,v=new A,w=new A;for(let S=0;S<e.length;S+=3)f(e[S+0],M),f(e[S+1],v),f(e[S+2],w),l(M,v,w,_)}function l(_,M,v,w){let S=w+1,y=[];for(let E=0;E<=S;E++){y[E]=[];let C=_.clone().lerp(v,E/S),R=M.clone().lerp(v,E/S),P=S-E;for(let D=0;D<=P;D++)D===0&&E===S?y[E][D]=C:y[E][D]=C.clone().lerp(R,D/P)}for(let E=0;E<S;E++)for(let C=0;C<2*(S-E)-1;C++){let R=Math.floor(C/2);C%2===0?(d(y[E][R+1]),d(y[E+1][R]),d(y[E][R])):(d(y[E][R+1]),d(y[E+1][R+1]),d(y[E+1][R]))}}function c(_){let M=new A;for(let v=0;v<s.length;v+=3)M.x=s[v+0],M.y=s[v+1],M.z=s[v+2],M.normalize().multiplyScalar(_),s[v+0]=M.x,s[v+1]=M.y,s[v+2]=M.z}function u(){let _=new A;for(let M=0;M<s.length;M+=3){_.x=s[M+0],_.y=s[M+1],_.z=s[M+2];let v=m(_)/2/Math.PI+.5,w=g(_)/Math.PI+.5;o.push(v,1-w)}p(),h()}function h(){for(let _=0;_<o.length;_+=6){let M=o[_+0],v=o[_+2],w=o[_+4],S=Math.max(M,v,w),y=Math.min(M,v,w);S>.9&&y<.1&&(M<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),w<.2&&(o[_+4]+=1))}}function d(_){s.push(_.x,_.y,_.z)}function f(_,M){let v=_*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function p(){let _=new A,M=new A,v=new A,w=new A,S=new rt,y=new rt,E=new rt;for(let C=0,R=0;C<s.length;C+=9,R+=6){_.set(s[C+0],s[C+1],s[C+2]),M.set(s[C+3],s[C+4],s[C+5]),v.set(s[C+6],s[C+7],s[C+8]),S.set(o[R+0],o[R+1]),y.set(o[R+2],o[R+3]),E.set(o[R+4],o[R+5]),w.copy(_).add(M).add(v).divideScalar(3);let P=m(w);x(S,R+0,_,P),x(y,R+2,M,P),x(E,R+4,v,P)}}function x(_,M,v,w){w<0&&_.x===1&&(o[M]=_.x-1),v.x===0&&v.z===0&&(o[M]=w/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Wt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),r=0,s=i.length,o;e?o=e:o=t*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let u=i[r],d=i[r+1]-u,f=(o-u)/d;return(r+f)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=e||(o.isVector2?new rt:new A);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new A,r=[],s=[],o=[],a=new A,l=new ce;for(let f=0;f<=t;f++){let p=f/t;r[f]=this.getTangentAt(p,new A)}s[0]=new A,o[0]=new A;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(pe(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(r[f],s[f])}if(e===!0){let f=Math.acos(pe(s[0].dot(s[t]),-1,1));f/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],f*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},mo=class extends ti{constructor(t=0,e=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new rt){let i=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},bc=class extends mo{constructor(t,e,i,r,s,o){super(t,e,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ad(){let n=0,t=0,e=0,i=0;function r(s,o,a,l){n=s,t=a,e=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let d=(o-s)/c-(a-s)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,r(o,a,d,f)},calc:function(s){let o=s*s,a=o*s;return n+t*s+e*o+i*a}}}var L0=new A,N0=new A,gf=new ad,xf=new ad,_f=new ad,li=class extends ti{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new A){let i=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(N0.subVectors(r[0],r[1]).add(r[0]),c=N0);let h=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(L0.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=L0),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),gf.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,p,x,m),xf.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,p,x,m),_f.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,p,x,m)}else this.curveType==="catmullrom"&&(gf.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),xf.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),_f.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return i.set(gf.calc(l),xf.calc(l),_f.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new A().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function D0(n,t,e,i,r){let s=(i-t)*.5,o=(r-e)*.5,a=n*n,l=n*a;return(2*e-2*i+s+o)*l+(-3*e+3*i-2*s-o)*a+s*n+e}function zy(n,t){let e=1-n;return e*e*t}function Vy(n,t){return 2*(1-n)*n*t}function Wy(n,t){return n*n*t}function ra(n,t,e,i){return zy(n,t)+Vy(n,e)+Wy(n,i)}function Xy(n,t){let e=1-n;return e*e*e*t}function qy(n,t){let e=1-n;return 3*e*e*n*t}function Yy(n,t){return 3*(1-n)*n*n*t}function Ky(n,t){return n*n*n*t}function sa(n,t,e,i,r){return Xy(n,t)+qy(n,e)+Yy(n,i)+Ky(n,r)}var Sa=class extends ti{constructor(t=new rt,e=new rt,i=new rt,r=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new rt){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(sa(t,r.x,s.x,o.x,a.x),sa(t,r.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Tc=class extends ti{constructor(t=new A,e=new A,i=new A,r=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new A){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(sa(t,r.x,s.x,o.x,a.x),sa(t,r.y,s.y,o.y,a.y),sa(t,r.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ma=class extends ti{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wc=class extends ti{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ea=class extends ti{constructor(t=new rt,e=new rt,i=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new rt){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(ra(t,r.x,s.x,o.x),ra(t,r.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ba=class extends ti{constructor(t=new A,e=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new A){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(ra(t,r.x,s.x,o.x),ra(t,r.y,s.y,o.y),ra(t,r.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ta=class extends ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let i=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(D0(a,l.x,c.x,u.x,h.x),D0(a,l.y,c.y,u.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new rt().fromArray(r))}return this}},Ac=Object.freeze({__proto__:null,ArcCurve:bc,CatmullRomCurve3:li,CubicBezierCurve:Sa,CubicBezierCurve3:Tc,EllipseCurve:mo,LineCurve:Ma,LineCurve3:wc,QuadraticBezierCurve:Ea,QuadraticBezierCurve3:ba,SplineCurve:Ta}),Rc=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ac[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(new Ac[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},wa=class extends Rc{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ma(this.currentPoint.clone(),new rt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){let s=new Ea(this.currentPoint.clone(),new rt(t,e),new rt(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,s,o){let a=new Sa(this.currentPoint.clone(),new rt(t,e),new rt(i,r),new rt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ta(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,r,s,o),this}absarc(t,e,i,r,s,o){return this.absellipse(t,e,i,i,r,s,o),this}ellipse(t,e,i,r,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,r,s,o,a,l),this}absellipse(t,e,i,r,s,o,a,l){let c=new mo(t,e,i,r,s,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},zn=class extends wa{constructor(t){super(t),this.uuid=Pi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(new wa().fromJSON(r))}return this}};function Zy(n,t,e=2){let i=t&&t.length,r=i?t[0]*e:n.length,s=Im(n,0,r,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=tv(n,t,s,e)),n.length>80*e){a=n[0],l=n[1];let u=a,h=l;for(let d=e;d<r;d+=e){let f=n[d],p=n[d+1];f<a&&(a=f),p<l&&(l=p),f>u&&(u=f),p>h&&(h=p)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Aa(s,o,e,a,l,c,0),o}function Im(n,t,e,i,r){let s;if(r===hv(n,t,e,i)>0)for(let o=t;o<e;o+=i)s=U0(o/i|0,n[o],n[o+1],s);else for(let o=e-i;o>=t;o-=i)s=U0(o/i|0,n[o],n[o+1],s);return s&&go(s,s.next)&&(Ca(s),s=s.next),s}function ps(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(go(e,e.next)||Ze(e.prev,e,e.next)===0)){if(Ca(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Aa(n,t,e,i,r,s,o){if(!n)return;!o&&s&&sv(n,i,r,s);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?$y(n,i,r,s):Jy(n)){t.push(l.i,n.i,c.i),Ca(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=jy(ps(n),t),Aa(n,t,e,i,r,s,2)):o===2&&Qy(n,t,e,i,r,s):Aa(ps(n),t,e,i,r,s,1);break}}}function Jy(n){let t=n.prev,e=n,i=n.next;if(Ze(t,e,i)>=0)return!1;let r=t.x,s=e.x,o=i.x,a=t.y,l=e.y,c=i.y,u=Math.min(r,s,o),h=Math.min(a,l,c),d=Math.max(r,s,o),f=Math.max(a,l,c),p=i.next;for(;p!==t;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&ta(r,a,s,l,o,c,p.x,p.y)&&Ze(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function $y(n,t,e,i){let r=n.prev,s=n,o=n.next;if(Ze(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,u=r.y,h=s.y,d=o.y,f=Math.min(a,l,c),p=Math.min(u,h,d),x=Math.max(a,l,c),m=Math.max(u,h,d),g=wf(f,p,t,e,i),_=wf(x,m,t,e,i),M=n.prevZ,v=n.nextZ;for(;M&&M.z>=g&&v&&v.z<=_;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==r&&M!==o&&ta(a,u,l,h,c,d,M.x,M.y)&&Ze(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=f&&v.x<=x&&v.y>=p&&v.y<=m&&v!==r&&v!==o&&ta(a,u,l,h,c,d,v.x,v.y)&&Ze(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==r&&M!==o&&ta(a,u,l,h,c,d,M.x,M.y)&&Ze(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=_;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=m&&v!==r&&v!==o&&ta(a,u,l,h,c,d,v.x,v.y)&&Ze(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function jy(n,t){let e=n;do{let i=e.prev,r=e.next.next;!go(i,r)&&Lm(i,e,e.next,r)&&Ra(i,r)&&Ra(r,i)&&(t.push(i.i,e.i,r.i),Ca(e),Ca(e.next),e=n=r),e=e.next}while(e!==n);return ps(e)}function Qy(n,t,e,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&lv(o,a)){let l=Nm(o,a);o=ps(o,o.next),l=ps(l,l.next),Aa(o,t,e,i,r,s,0),Aa(l,t,e,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function tv(n,t,e,i){let r=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*i,l=s<o-1?t[s+1]*i:n.length,c=Im(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(av(c))}r.sort(ev);for(let s=0;s<r.length;s++)e=nv(r[s],e);return e}function ev(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=i-r}return e}function nv(n,t){let e=iv(n,t);if(!e)return t;let i=Nm(e,n);return ps(i,i.next),ps(e,e.next)}function iv(n,t){let e=t,i=n.x,r=n.y,s=-1/0,o;if(go(n,e))return e;do{if(go(n,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let h=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>s&&(s=h,o=e.x<e.next.x?e:e.next,h===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Pm(r<c?i:s,r,l,c,r<c?s:i,r,e.x,e.y)){let h=Math.abs(r-e.y)/(i-e.x);Ra(e,n)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&rv(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function rv(n,t){return Ze(n.prev,n,t.prev)<0&&Ze(t.next,n,n.next)<0}function sv(n,t,e,i){let r=n;do r.z===0&&(r.z=wf(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,ov(r)}function ov(n){let t,e=1;do{let i=n,r;n=null;let s=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,e*=2}while(t>1);return n}function wf(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function av(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Pm(n,t,e,i,r,s,o,a){return(r-o)*(t-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(i-a)}function ta(n,t,e,i,r,s,o,a){return!(n===o&&t===a)&&Pm(n,t,e,i,r,s,o,a)}function lv(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!cv(n,t)&&(Ra(n,t)&&Ra(t,n)&&uv(n,t)&&(Ze(n.prev,n,t.prev)||Ze(n,t.prev,t))||go(n,t)&&Ze(n.prev,n,n.next)>0&&Ze(t.prev,t,t.next)>0)}function Ze(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function go(n,t){return n.x===t.x&&n.y===t.y}function Lm(n,t,e,i){let r=nc(Ze(n,t,e)),s=nc(Ze(n,t,i)),o=nc(Ze(e,i,n)),a=nc(Ze(e,i,t));return!!(r!==s&&o!==a||r===0&&ec(n,e,t)||s===0&&ec(n,i,t)||o===0&&ec(e,n,i)||a===0&&ec(e,t,i))}function ec(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function nc(n){return n>0?1:n<0?-1:0}function cv(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Lm(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ra(n,t){return Ze(n.prev,n,n.next)<0?Ze(n,t,n.next)>=0&&Ze(n,n.prev,t)>=0:Ze(n,t,n.prev)<0||Ze(n,n.next,t)<0}function uv(n,t){let e=n,i=!1,r=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Nm(n,t){let e=Af(n.i,n.x,n.y),i=Af(t.i,t.x,t.y),r=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function U0(n,t,e,i){let r=Af(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Ca(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Af(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hv(n,t,e,i){let r=0;for(let s=t,o=e-i;s<e;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var Rf=class{static triangulate(t,e,i=2){return Zy(t,e,i)}},wi=class n{static area(t){let e=t.length,i=0;for(let r=e-1,s=0;s<e;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],r=[],s=[];O0(t),F0(i,t);let o=t.length;e.forEach(O0);for(let l=0;l<e.length;l++)r.push(o),o+=e[l].length,F0(i,e[l]);let a=Rf.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function O0(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function F0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var tr=class n extends kt{constructor(t=new zn([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,r=[],s=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new vt(r,3)),this.setAttribute("uv",new vt(s,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:fv,M,v=!1,w,S,y,E;if(g){M=g.getSpacedPoints(u),v=!0,d=!1;let nt=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(u,nt),S=new A,y=new A,E=new A}d||(m=0,f=0,p=0,x=0);let C=a.extractPoints(c),R=C.shape,P=C.holes;if(!wi.isClockWise(R)){R=R.reverse();for(let nt=0,ft=P.length;nt<ft;nt++){let ct=P[nt];wi.isClockWise(ct)&&(P[nt]=ct.reverse())}}function G(nt){let ct=10000000000000001e-36,Ct=nt[0];for(let Mt=1;Mt<=nt.length;Mt++){let le=Mt%nt.length,Gt=nt[le],_e=Gt.x-Ct.x,ve=Gt.y-Ct.y,Re=_e*_e+ve*ve,F=Math.max(Math.abs(Gt.x),Math.abs(Gt.y),Math.abs(Ct.x),Math.abs(Ct.y)),nn=ct*F*F;if(Re<=nn){nt.splice(le,1),Mt--;continue}Ct=Gt}}G(R),P.forEach(G);let L=P.length,B=R;for(let nt=0;nt<L;nt++){let ft=P[nt];R=R.concat(ft)}function X(nt,ft,ct){return ft||te("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(ft,ct)}let k=R.length;function it(nt,ft,ct){let Ct,Mt,le,Gt=nt.x-ft.x,_e=nt.y-ft.y,ve=ct.x-nt.x,Re=ct.y-nt.y,F=Gt*Gt+_e*_e,nn=Gt*Re-_e*ve;if(Math.abs(nn)>Number.EPSILON){let ge=Math.sqrt(F),Fe=Math.sqrt(ve*ve+Re*Re),xt=ft.x-_e/ge,je=ft.y+Gt/ge,Jt=ct.x-Re/Fe,ee=ct.y+ve/Fe,I=((Jt-xt)*Re-(ee-je)*ve)/(Gt*Re-_e*ve);Ct=xt+Gt*I-nt.x,Mt=je+_e*I-nt.y;let b=Ct*Ct+Mt*Mt;if(b<=2)return new rt(Ct,Mt);le=Math.sqrt(b/2)}else{let ge=!1;Gt>Number.EPSILON?ve>Number.EPSILON&&(ge=!0):Gt<-Number.EPSILON?ve<-Number.EPSILON&&(ge=!0):Math.sign(_e)===Math.sign(Re)&&(ge=!0),ge?(Ct=-_e,Mt=Gt,le=Math.sqrt(F)):(Ct=Gt,Mt=_e,le=Math.sqrt(F/2))}return new rt(Ct/le,Mt/le)}let W=[];for(let nt=0,ft=B.length,ct=ft-1,Ct=nt+1;nt<ft;nt++,ct++,Ct++)ct===ft&&(ct=0),Ct===ft&&(Ct=0),W[nt]=it(B[nt],B[ct],B[Ct]);let J=[],Q,Et=W.concat();for(let nt=0,ft=L;nt<ft;nt++){let ct=P[nt];Q=[];for(let Ct=0,Mt=ct.length,le=Mt-1,Gt=Ct+1;Ct<Mt;Ct++,le++,Gt++)le===Mt&&(le=0),Gt===Mt&&(Gt=0),Q[Ct]=it(ct[Ct],ct[le],ct[Gt]);J.push(Q),Et=Et.concat(Q)}let Lt;if(m===0)Lt=wi.triangulateShape(B,P);else{let nt=[],ft=[];for(let ct=0;ct<m;ct++){let Ct=ct/m,Mt=f*Math.cos(Ct*Math.PI/2),le=p*Math.sin(Ct*Math.PI/2)+x;for(let Gt=0,_e=B.length;Gt<_e;Gt++){let ve=X(B[Gt],W[Gt],le);qt(ve.x,ve.y,-Mt),Ct===0&&nt.push(ve)}for(let Gt=0,_e=L;Gt<_e;Gt++){let ve=P[Gt];Q=J[Gt];let Re=[];for(let F=0,nn=ve.length;F<nn;F++){let ge=X(ve[F],Q[F],le);qt(ge.x,ge.y,-Mt),Ct===0&&Re.push(ge)}Ct===0&&ft.push(Re)}}Lt=wi.triangulateShape(nt,ft)}let Y=Lt.length,gt=p+x;for(let nt=0;nt<k;nt++){let ft=d?X(R[nt],Et[nt],gt):R[nt];v?(y.copy(w.normals[0]).multiplyScalar(ft.x),S.copy(w.binormals[0]).multiplyScalar(ft.y),E.copy(M[0]).add(y).add(S),qt(E.x,E.y,E.z)):qt(ft.x,ft.y,0)}for(let nt=1;nt<=u;nt++)for(let ft=0;ft<k;ft++){let ct=d?X(R[ft],Et[ft],gt):R[ft];v?(y.copy(w.normals[nt]).multiplyScalar(ct.x),S.copy(w.binormals[nt]).multiplyScalar(ct.y),E.copy(M[nt]).add(y).add(S),qt(E.x,E.y,E.z)):qt(ct.x,ct.y,h/u*nt)}for(let nt=m-1;nt>=0;nt--){let ft=nt/m,ct=f*Math.cos(ft*Math.PI/2),Ct=p*Math.sin(ft*Math.PI/2)+x;for(let Mt=0,le=B.length;Mt<le;Mt++){let Gt=X(B[Mt],W[Mt],Ct);qt(Gt.x,Gt.y,h+ct)}for(let Mt=0,le=P.length;Mt<le;Mt++){let Gt=P[Mt];Q=J[Mt];for(let _e=0,ve=Gt.length;_e<ve;_e++){let Re=X(Gt[_e],Q[_e],Ct);v?qt(Re.x,Re.y+M[u-1].y,M[u-1].x+ct):qt(Re.x,Re.y,h+ct)}}}Rt(),zt();function Rt(){let nt=r.length/3;if(d){let ft=0,ct=k*ft;for(let Ct=0;Ct<Y;Ct++){let Mt=Lt[Ct];Le(Mt[2]+ct,Mt[1]+ct,Mt[0]+ct)}ft=u+m*2,ct=k*ft;for(let Ct=0;Ct<Y;Ct++){let Mt=Lt[Ct];Le(Mt[0]+ct,Mt[1]+ct,Mt[2]+ct)}}else{for(let ft=0;ft<Y;ft++){let ct=Lt[ft];Le(ct[2],ct[1],ct[0])}for(let ft=0;ft<Y;ft++){let ct=Lt[ft];Le(ct[0]+k*u,ct[1]+k*u,ct[2]+k*u)}}i.addGroup(nt,r.length/3-nt,0)}function zt(){let nt=r.length/3,ft=0;St(B,ft),ft+=B.length;for(let ct=0,Ct=P.length;ct<Ct;ct++){let Mt=P[ct];St(Mt,ft),ft+=Mt.length}i.addGroup(nt,r.length/3-nt,1)}function St(nt,ft){let ct=nt.length;for(;--ct>=0;){let Ct=ct,Mt=ct-1;Mt<0&&(Mt=nt.length-1);for(let le=0,Gt=u+m*2;le<Gt;le++){let _e=k*le,ve=k*(le+1),Re=ft+Ct+_e,F=ft+Mt+_e,nn=ft+Mt+ve,ge=ft+Ct+ve;Vt(Re,F,nn,ge)}}}function qt(nt,ft,ct){l.push(nt),l.push(ft),l.push(ct)}function Le(nt,ft,ct){ne(nt),ne(ft),ne(ct);let Ct=r.length/3,Mt=_.generateTopUV(i,r,Ct-3,Ct-2,Ct-1);xe(Mt[0]),xe(Mt[1]),xe(Mt[2])}function Vt(nt,ft,ct,Ct){ne(nt),ne(ft),ne(Ct),ne(ft),ne(ct),ne(Ct);let Mt=r.length/3,le=_.generateSideWallUV(i,r,Mt-6,Mt-3,Mt-2,Mt-1);xe(le[0]),xe(le[1]),xe(le[3]),xe(le[1]),xe(le[2]),xe(le[3])}function ne(nt){r.push(l[nt*3+0]),r.push(l[nt*3+1]),r.push(l[nt*3+2])}function xe(nt){s.push(nt.x),s.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return dv(e,i,t)}static fromJSON(t,e){let i=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];i.push(a)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Ac[r.type]().fromJSON(r)),new n(i,t.options)}},fv={generateTopUV:function(n,t,e,i,r){let s=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[r*3],u=t[r*3+1];return[new rt(s,o),new rt(a,l),new rt(c,u)]},generateSideWallUV:function(n,t,e,i,r,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],h=t[i*3+2],d=t[r*3],f=t[r*3+1],p=t[r*3+2],x=t[s*3],m=t[s*3+1],g=t[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new rt(o,1-l),new rt(c,1-h),new rt(d,1-p),new rt(x,1-g)]:[new rt(a,1-l),new rt(u,1-h),new rt(f,1-p),new rt(m,1-g)]}};function dv(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Kn=class n extends Ec{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Ia=class n extends kt{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=pe(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/e,h=new A,d=new rt,f=new A,p=new A,x=new A,m=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let _=0;_<=e;_++){let M=i+_*u*r,v=Math.sin(M),w=Math.cos(M);for(let S=0;S<=t.length-1;S++){h.x=t[S].x*v,h.y=t[S].y,h.z=t[S].x*w,o.push(h.x,h.y,h.z),d.x=_/e,d.y=S/(t.length-1),a.push(d.x,d.y);let y=l[3*S+0]*v,E=l[3*S+1],C=l[3*S+0]*w;c.push(y,E,C)}}for(let _=0;_<e;_++)for(let M=0;M<t.length-1;M++){let v=M+_*t.length,w=v,S=v+t.length,y=v+t.length+1,E=v+1;s.push(w,S,E),s.push(y,E,S)}this.setIndex(s),this.setAttribute("position",new vt(o,3)),this.setAttribute("uv",new vt(a,2)),this.setAttribute("normal",new vt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var De=class n extends kt{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,h=t/a,d=e/l,f=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let _=g*d-o;for(let M=0;M<c;M++){let v=M*h-s;p.push(v,-_,0),x.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let M=_+c*g,v=_+c*(g+1),w=_+1+c*(g+1),S=_+1+c*g;f.push(M,v,S),f.push(v,w,S)}this.setIndex(f),this.setAttribute("position",new vt(p,3)),this.setAttribute("normal",new vt(x,3)),this.setAttribute("uv",new vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},er=class n extends kt{constructor(t=.5,e=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],l=[],c=[],u=[],h=t,d=(e-t)/r,f=new A,p=new rt;for(let x=0;x<=r;x++){for(let m=0;m<=i;m++){let g=s+m/i*o;f.x=h*Math.cos(g),f.y=h*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,u.push(p.x,p.y)}h+=d}for(let x=0;x<r;x++){let m=x*(i+1);for(let g=0;g<i;g++){let _=g+m,M=_,v=_+i+1,w=_+i+2,S=_+1;a.push(M,v,S),a.push(v,w,S)}}this.setIndex(a),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ms=class n extends kt{constructor(t=new zn([new rt(0,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],r=[],s=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new vt(r,3)),this.setAttribute("normal",new vt(s,3)),this.setAttribute("uv",new vt(o,2));function c(u){let h=r.length/3,d=u.extractPoints(e),f=d.shape,p=d.holes;wi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let _=p[m];wi.isClockWise(_)===!0&&(p[m]=_.reverse())}let x=wi.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let _=p[m];f=f.concat(_)}for(let m=0,g=f.length;m<g;m++){let _=f[m];r.push(_.x,_.y,0),s.push(0,0,1),o.push(_.x,_.y)}for(let m=0,g=x.length;m<g;m++){let _=x[m],M=_[0]+h,v=_[1]+h,w=_[2]+h;i.push(M,v,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return pv(e,t)}static fromJSON(t,e){let i=[];for(let r=0,s=t.shapes.length;r<s;r++){let o=e[t.shapes[r]];i.push(o)}return new n(i,t.curveSegments)}};function pv(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let r=n[e];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t}var jt=class n extends kt{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new A,d=new A,f=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let _=[],M=g/i,v=o+M*a,w=t*Math.cos(v),S=Math.sqrt(t*t-w*w),y=0;g===0&&o===0?y=.5/e:g===i&&l===Math.PI&&(y=-.5/e);for(let E=0;E<=e;E++){let C=E/e,R=r+C*s;h.x=-S*Math.cos(R),h.y=w,h.z=S*Math.sin(R),p.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(C+y,1-M),_.push(c++)}u.push(_)}for(let g=0;g<i;g++)for(let _=0;_<e;_++){let M=u[g][_+1],v=u[g][_],w=u[g+1][_],S=u[g+1][_+1];(g!==0||o>0)&&f.push(M,v,S),(g!==i-1||l<Math.PI)&&f.push(v,w,S)}this.setIndex(f),this.setAttribute("position",new vt(p,3)),this.setAttribute("normal",new vt(x,3)),this.setAttribute("uv",new vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var on=class n extends kt{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],u=[],h=[],d=new A,f=new A,p=new A;for(let x=0;x<=i;x++){let m=o+x/i*a;for(let g=0;g<=r;g++){let _=g/r*s;f.x=(t+e*Math.cos(m))*Math.cos(_),f.y=(t+e*Math.cos(m))*Math.sin(_),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),p.subVectors(f,d).normalize(),u.push(p.x,p.y,p.z),h.push(g/r),h.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=r;m++){let g=(r+1)*x+m-1,_=(r+1)*(x-1)+m-1,M=(r+1)*(x-1)+m,v=(r+1)*x+m;l.push(g,_,v),l.push(_,M,v)}this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Pa=class n extends kt{constructor(t=new ba(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:r,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new A,l=new A,c=new rt,u=new A,h=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new vt(h,3)),this.setAttribute("normal",new vt(d,3)),this.setAttribute("uv",new vt(f,2));function x(){for(let M=0;M<e;M++)m(M);m(s===!1?e:0),_(),g()}function m(M){u=t.getPointAt(M/e,u);let v=o.normals[M],w=o.binormals[M];for(let S=0;S<=r;S++){let y=S/r*Math.PI*2,E=Math.sin(y),C=-Math.cos(y);l.x=C*v.x+E*w.x,l.y=C*v.y+E*w.y,l.z=C*v.z+E*w.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,h.push(a.x,a.y,a.z)}}function g(){for(let M=1;M<=e;M++)for(let v=1;v<=r;v++){let w=(r+1)*(M-1)+(v-1),S=(r+1)*M+(v-1),y=(r+1)*M+v,E=(r+1)*(M-1)+v;p.push(w,S,E),p.push(S,y,E)}}function _(){for(let M=0;M<=e;M++)for(let v=0;v<=r;v++)c.x=M/e,c.y=v/r,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Ac[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function bs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];if(G0(r))r.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone();else if(Array.isArray(r))if(G0(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();t[e][i]=s}else t[e][i]=r.slice();else t[e][i]=r}}return t}function Nn(n){let t={};for(let e=0;e<n.length;e++){let i=bs(n[e]);for(let r in i)t[r]=i[r]}return t}function G0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function mv(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ld(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}var Dm={clone:bs,merge:Nn},gv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gv,this.fragmentShader=xv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bs(t.uniforms),this.uniformsGroups=mv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let r=t.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=e[r.value]||null;break;case"c":this.uniforms[i].value=new It().setHex(r.value);break;case"v2":this.uniforms[i].value=new rt().fromArray(r.value);break;case"v3":this.uniforms[i].value=new A().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Pe().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Qt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new ce().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Cc=class extends xn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var nr=class extends ai{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new It(16777215),this.specular=new It(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xa,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=Fa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var gs=class extends ai{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xa,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=Fa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ic=class extends ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Pc=class extends ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function eo(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ic(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Cr=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=e[++i],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Lc=class extends Cr{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mf,endingEnd:Mf}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ef:s=t,a=2*e-i;break;case bf:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ef:o=t,l=2*i-e;break;case bf:o=1,l=i+r[1]-r[0];break;default:o=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(r-e),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,_=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,M=(-1-f)*m+(1.5+f)*x+.5*p,v=f*m-f*x;for(let w=0;w!==a;++w)s[w]=g*o[u+w]+_*o[c+w]+M*o[l+w]+v*o[h+w];return s}},Nc=class extends Cr{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(i-e)/(r-e),h=1-u;for(let d=0;d!==a;++d)s[d]=o[c+d]*h+o[l+d]*u;return s}},Dc=class extends Cr{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Uc=class extends Cr{interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(i-e)/(r-e),x=1-p;for(let m=0;m!==a;++m)s[m]=o[c+m]*x+o[l+m]*p;return s}let d=a*2,f=t-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=f*d+p*2,_=h[g],M=h[g+1],v=t*d+p*2,w=u[v],S=u[v+1],y=yv(i,e,_,w,r);s[p]=Um(y,x,M,S,m)}return s}};function Um(n,t,e,i,r){let s=1-n;return s*s*s*t+3*s*s*n*e+3*s*n*n*i+n*n*n*r}function _v(n,t,e,i,r){let s=1-n;return 3*s*s*(e-t)+6*s*n*(i-e)+3*n*n*(r-i)}function yv(n,t,e,i,r){let s=(n-t)/(r-t);for(let o=0;o<8;o++){let a=Um(s,t,e,i,r)-n;if(Math.abs(a)<1e-10)break;let l=_v(s,t,e,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var ei=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=eo(e,this.TimeBufferType),this.values=eo(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:eo(t.times,Array),values:eo(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r),ic(t.settings)&&(i.settings={inTangents:eo(t.settings.inTangents,Array),outTangents:eo(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Uc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case oa:e=this.InterpolantFactoryMethodDiscrete;break;case gc:e=this.InterpolantFactoryMethodLinear;break;case oc:e=this.InterpolantFactoryMethodSmooth;break;case Sf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Wt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oa;case this.InterpolantFactoryMethodLinear:return gc;case this.InterpolantFactoryMethodSmooth:return oc;case this.InterpolantFactoryMethodBezier:return Sf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t;ic(this.settings)&&(B0(this.settings.inTangents,t),B0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t;ic(this.settings)&&(k0(this.settings.inTangents,t),k0(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){te("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){te("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(r!==void 0&&oy(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){te("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===oc,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(r)l=!0;else{let h=a*i,d=h-i,f=h+i;for(let p=0;p!==i;++p){let x=e[h+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[h+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,ic(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function B0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function k0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=gc;var Ir=class extends ei{constructor(t,e,i){super(t,e,i)}};Ir.prototype.ValueTypeName="bool";Ir.prototype.ValueBufferType=Array;Ir.prototype.DefaultInterpolation=oa;Ir.prototype.InterpolantFactoryMethodLinear=void 0;Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Oc=class extends ei{constructor(t,e,i,r){super(t,e,i,r)}};Oc.prototype.ValueTypeName="color";var Fc=class extends ei{constructor(t,e,i,r){super(t,e,i,r)}};Fc.prototype.ValueTypeName="number";var Gc=class extends Cr{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(r-e),c=t*a;for(let u=c+a;c!==u;c+=4)Mn.slerpFlat(s,0,o,c-a,o,c,l);return s}},La=class extends ei{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new Gc(this.times,this.values,this.getValueSize(),t)}};La.prototype.ValueTypeName="quaternion";La.prototype.InterpolantFactoryMethodSmooth=void 0;var Pr=class extends ei{constructor(t,e,i){super(t,e,i)}};Pr.prototype.ValueTypeName="string";Pr.prototype.ValueBufferType=Array;Pr.prototype.DefaultInterpolation=oa;Pr.prototype.InterpolantFactoryMethodLinear=void 0;Pr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bc=class extends ei{constructor(t,e,i,r){super(t,e,i,r)}};Bc.prototype.ValueTypeName="vector";var kc=class{constructor(t,e,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Om=new kc,Hc=class{constructor(t){this.manager=t!==void 0?t:Om,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Hc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Na=class extends Qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Da=class extends Na{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},yf=new ce,H0=new A,z0=new A,zc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ar,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;H0.setFromMatrixPosition(t.matrixWorld),e.position.copy(H0),z0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(z0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,r){yf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(yf,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;t.coordinateSystem===oo||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(yf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},rc=new A,sc=new Mn,Ti=new A,xs=class extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(rc,sc,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rc,sc,Ti.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(rc,sc,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rc,sc,Ti.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Tr=new A,V0=new rt,W0=new rt,kn=class extends xs{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=lo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(na*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lo*2*Math.atan(Math.tan(na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Tr.x,Tr.y).multiplyScalar(-t/Tr.z),Tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Tr.x,Tr.y).multiplyScalar(-t/Tr.z)}getViewSize(t,e){return this.getViewBounds(t,V0,W0),e.subVectors(W0,V0)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(na*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ua=class extends xs{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,o=i+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Cf=class extends zc{constructor(){super(new Ua(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Oa=class extends Na{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.shadow=new Cf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var no=-90,io=1,xo=class extends Qe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new kn(no,io,t,e);r.layers=this.layers,this.add(r);let s=new kn(no,io,t,e);s.layers=this.layers,this.add(s);let o=new kn(no,io,t,e);o.layers=this.layers,this.add(o);let a=new kn(no,io,t,e);a.layers=this.layers,this.add(a);let l=new kn(no,io,t,e);l.layers=this.layers,this.add(l);let c=new kn(no,io,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===si)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===oo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Vc=class extends kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var cd="\\[\\]\\.:\\/",vv=new RegExp("["+cd+"]","g"),ud="[^"+cd+"]",Sv="[^"+cd.replace("\\.","")+"]",Mv=/((?:WC+[\/:])*)/.source.replace("WC",ud),Ev=/(WCOD+)?/.source.replace("WCOD",Sv),bv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ud),Tv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ud),wv=new RegExp("^"+Mv+Ev+bv+Tv+"$"),Av=["material","materials","bones","map"],If=class{constructor(t,e,i){let r=i||We.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},We=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vv,"")}static parseTrackName(t){let e=wv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Av.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[r];if(o===void 0){let c=e.nodeName;te("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};We.Composite=If;We.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};We.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};We.prototype.GetterByBindingType=[We.prototype._getValue_direct,We.prototype._getValue_array,We.prototype._getValue_arrayElement,We.prototype._getValue_toArray];We.prototype.SetterByBindingTypeAndVersioning=[[We.prototype._setValue_direct,We.prototype._setValue_direct_setNeedsUpdate,We.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[We.prototype._setValue_array,We.prototype._setValue_array_setNeedsUpdate,We.prototype._setValue_array_setMatrixWorldNeedsUpdate],[We.prototype._setValue_arrayElement,We.prototype._setValue_arrayElement_setNeedsUpdate,We.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[We.prototype._setValue_fromArray,We.prototype._setValue_fromArray_setNeedsUpdate,We.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kR=new Float32Array(1);var Pf=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=r,this}};function hd(n,t,e,i){let r=Rv(i);switch(e){case Zf:return n*t;case $f:return n*t/r.components*r.byteLength;case Jc:return n*t/r.components*r.byteLength;case Nr:return n*t*2/r.components*r.byteLength;case $c:return n*t*2/r.components*r.byteLength;case Jf:return n*t*3/r.components*r.byteLength;case ui:return n*t*4/r.components*r.byteLength;case jc:return n*t*4/r.components*r.byteLength;case Ba:case ka:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ha:case za:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case tu:case nu:return Math.max(n,16)*Math.max(t,8)/4;case Qc:case eu:return Math.max(n,8)*Math.max(t,8)/2;case iu:case ru:case ou:case au:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case su:case Va:case lu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case cu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case uu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case hu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case fu:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case du:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case pu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case mu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case gu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case xu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case _u:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case yu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case vu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Su:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Mu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Eu:case bu:case Tu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case wu:case Au:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Wa:case Ru:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Rv(n){switch(n){case Zn:case Xf:return{byteLength:1,components:1};case So:case qf:case Si:return{byteLength:2,components:1};case Kc:case Zc:return{byteLength:2,components:4};case vi:case Yc:case ci:return{byteLength:4,components:1};case Yf:case Kf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function rg(){let n=null,t=!1,e=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),e(s,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function Dv(n){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<h.length;f++){let p=h[d],x=h[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,p=h.length;f<p;f++){let x=h[f];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Uv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ov=`#ifdef USE_ALPHAHASH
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
#endif`,Fv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hv=`#ifdef USE_AOMAP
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
#endif`,zv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vv=`#ifdef USE_BATCHING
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
#endif`,Wv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kv=`#ifdef USE_IRIDESCENCE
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
#endif`,Zv=`#ifdef USE_BUMPMAP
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
#endif`,Jv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$v=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,eS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,nS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,iS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,rS=`#define PI 3.141592653589793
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
} // validated`,sS=`vec3 transformedNormal = objectNormal;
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
#endif`,oS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,aS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,uS="gl_FragColor = linearToOutputTexel( gl_FragColor );",hS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fS=`#ifdef USE_ENVMAP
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
#endif`,dS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pS=`#ifdef USE_ENVMAP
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
#endif`,mS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gS=`#ifdef USE_ENVMAP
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
#endif`,xS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_S=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,SS=`#ifdef USE_GRADIENTMAP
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
}`,MS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ES=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,TS=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,wS=`#ifdef USE_ENVMAP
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
#endif`,AS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,RS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,CS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,IS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,PS=`PhysicalMaterial material;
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
#endif`,LS=`uniform sampler2D dfgLUT;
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
}`,NS=`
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
#endif`,DS=`#if defined( RE_IndirectDiffuse )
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
#endif`,US=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,OS=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,FS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,GS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,BS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,HS=`#ifdef USE_MAP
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
#endif`,WS=`#if defined( USE_POINTS_UV )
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
#endif`,XS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,YS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,KS=`#if defined( USE_MORPHCOLORS )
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
#endif`,ZS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,JS=`#ifdef USE_MORPHTARGETS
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
#endif`,$S=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,QS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,iM=`#ifdef USE_NORMALMAP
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
#endif`,rM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,oM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,aM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,uM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_M=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yM=`float getShadowMask() {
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
}`,vM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,SM=`#ifdef USE_SKINNING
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
#endif`,MM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,EM=`#ifdef USE_SKINNING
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
#endif`,bM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,TM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,AM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,RM=`#ifdef USE_TRANSMISSION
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
#endif`,CM=`#ifdef USE_TRANSMISSION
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
#endif`,IM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,PM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,LM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,NM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,DM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,UM=`uniform sampler2D t2D;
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
}`,OM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,FM=`uniform float backgroundBlurriness;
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
}`,GM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,BM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kM=`#include <common>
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
}`,HM=`#if DEPTH_PACKING == 3200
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
}`,zM=`#define DISTANCE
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
}`,VM=`#define DISTANCE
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
}`,WM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,XM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qM=`uniform float scale;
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
}`,YM=`uniform vec3 diffuse;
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
}`,KM=`#include <common>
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
}`,ZM=`uniform vec3 diffuse;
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
}`,JM=`#define LAMBERT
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
}`,$M=`#define LAMBERT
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
}`,jM=`#define MATCAP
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
}`,QM=`#define MATCAP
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
}`,tE=`#define NORMAL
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
}`,eE=`#define NORMAL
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
}`,nE=`#define PHONG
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
}`,iE=`#define PHONG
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
}`,rE=`#define STANDARD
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
}`,sE=`#define STANDARD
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
}`,oE=`#define TOON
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
}`,aE=`#define TOON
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
}`,lE=`uniform float size;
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
}`,cE=`uniform vec3 diffuse;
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
}`,uE=`#include <common>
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
}`,hE=`uniform vec3 color;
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
}`,fE=`uniform float rotation;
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
}`,dE=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:Uv,alphahash_pars_fragment:Ov,alphamap_fragment:Fv,alphamap_pars_fragment:Gv,alphatest_fragment:Bv,alphatest_pars_fragment:kv,aomap_fragment:Hv,aomap_pars_fragment:zv,batching_pars_vertex:Vv,batching_vertex:Wv,begin_vertex:Xv,beginnormal_vertex:qv,bsdfs:Yv,iridescence_fragment:Kv,bumpmap_pars_fragment:Zv,clipping_planes_fragment:Jv,clipping_planes_pars_fragment:$v,clipping_planes_pars_vertex:jv,clipping_planes_vertex:Qv,color_fragment:tS,color_pars_fragment:eS,color_pars_vertex:nS,color_vertex:iS,common:rS,defaultnormal_vertex:sS,displacementmap_pars_vertex:oS,displacementmap_vertex:aS,emissivemap_fragment:lS,emissivemap_pars_fragment:cS,colorspace_fragment:uS,colorspace_pars_fragment:hS,envmap_fragment:fS,envmap_common_pars_fragment:dS,envmap_pars_fragment:pS,envmap_pars_vertex:mS,envmap_physical_pars_fragment:wS,envmap_vertex:gS,fog_vertex:xS,fog_pars_vertex:_S,fog_fragment:yS,fog_pars_fragment:vS,gradientmap_pars_fragment:SS,lightmap_pars_fragment:MS,lights_lambert_fragment:ES,lights_lambert_pars_fragment:bS,lights_pars_begin:TS,lights_toon_fragment:AS,lights_toon_pars_fragment:RS,lights_phong_fragment:CS,lights_phong_pars_fragment:IS,lights_physical_fragment:PS,lights_physical_pars_fragment:LS,lights_fragment_begin:NS,lights_fragment_maps:DS,lights_fragment_end:US,lightprobes_pars_fragment:OS,logdepthbuf_fragment:FS,logdepthbuf_pars_fragment:GS,logdepthbuf_pars_vertex:BS,logdepthbuf_vertex:kS,map_fragment:HS,map_pars_fragment:zS,map_particle_fragment:VS,map_particle_pars_fragment:WS,metalnessmap_fragment:XS,metalnessmap_pars_fragment:qS,morphinstance_vertex:YS,morphcolor_vertex:KS,morphnormal_vertex:ZS,morphtarget_pars_vertex:JS,morphtarget_vertex:$S,normal_fragment_begin:jS,normal_fragment_maps:QS,normal_pars_fragment:tM,normal_pars_vertex:eM,normal_vertex:nM,normalmap_pars_fragment:iM,clearcoat_normal_fragment_begin:rM,clearcoat_normal_fragment_maps:sM,clearcoat_pars_fragment:oM,iridescence_pars_fragment:aM,opaque_fragment:lM,packing:cM,premultiplied_alpha_fragment:uM,project_vertex:hM,dithering_fragment:fM,dithering_pars_fragment:dM,roughnessmap_fragment:pM,roughnessmap_pars_fragment:mM,shadowmap_pars_fragment:gM,shadowmap_pars_vertex:xM,shadowmap_vertex:_M,shadowmask_pars_fragment:yM,skinbase_vertex:vM,skinning_pars_vertex:SM,skinning_vertex:MM,skinnormal_vertex:EM,specularmap_fragment:bM,specularmap_pars_fragment:TM,tonemapping_fragment:wM,tonemapping_pars_fragment:AM,transmission_fragment:RM,transmission_pars_fragment:CM,uv_pars_fragment:IM,uv_pars_vertex:PM,uv_vertex:LM,worldpos_vertex:NM,background_vert:DM,background_frag:UM,backgroundCube_vert:OM,backgroundCube_frag:FM,cube_vert:GM,cube_frag:BM,depth_vert:kM,depth_frag:HM,distance_vert:zM,distance_frag:VM,equirect_vert:WM,equirect_frag:XM,linedashed_vert:qM,linedashed_frag:YM,meshbasic_vert:KM,meshbasic_frag:ZM,meshlambert_vert:JM,meshlambert_frag:$M,meshmatcap_vert:jM,meshmatcap_frag:QM,meshnormal_vert:tE,meshnormal_frag:eE,meshphong_vert:nE,meshphong_frag:iE,meshphysical_vert:rE,meshphysical_frag:sE,meshtoon_vert:oE,meshtoon_frag:aE,points_vert:lE,points_frag:cE,shadow_vert:uE,shadow_frag:hE,sprite_vert:fE,sprite_frag:dE},Tt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},Ni={basic:{uniforms:Nn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:Nn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new It(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:Nn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:Nn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:Nn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new It(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:Nn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:Nn([Tt.points,Tt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:Nn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:Nn([Tt.common,Tt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:Nn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:Nn([Tt.sprite,Tt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:Nn([Tt.common,Tt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:Nn([Tt.lights,Tt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};Ni.physical={uniforms:Nn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var Iu={r:0,b:0,g:0},pE=new ce,sg=new Qt;sg.set(-1,0,0,0,1,0,0,0,1);function mE(n,t,e,i,r,s){let o=new It(0),a=r===!0?0:1,l,c,u=null,h=0,d=null;function f(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){let v=_.backgroundBlurriness>0;M=t.get(M,v)}return M}function p(_){let M=!1,v=f(_);v===null?m(o,a):v&&v.isColor&&(m(v,1),M=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(_,M){let v=f(M);v&&v.isCubeTexture?(c===void 0&&(c=new oe(new Xt(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:bs(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,S,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(pE.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(sg),c.material.toneMapped=Ee.getTransfer(v.colorSpace)!==Ne,(u!==v||h!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,d=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new oe(new De(2,2),new xn({name:"BackgroundMaterial",uniforms:bs(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:Lr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Ee.getTransfer(v.colorSpace)!==Ne,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,h=v.version,d=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,M){_.getRGB(Iu,ld(n)),e.buffers.color.setClear(Iu.r,Iu.g,Iu.b,M,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,M=1){o.set(_),a=M,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,m(o,a)},render:p,addToRenderList:x,dispose:g}}function gE(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(P,D,G,L,B){let X=!1,k=h(P,L,G,D);s!==k&&(s=k,c(s.object)),X=f(P,L,G,B),X&&p(P,L,G,B),B!==null&&t.update(B,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,v(P,D,G,L),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function u(P){return n.deleteVertexArray(P)}function h(P,D,G,L){let B=L.wireframe===!0,X=i[D.id];X===void 0&&(X={},i[D.id]=X);let k=P.isInstancedMesh===!0?P.id:0,it=X[k];it===void 0&&(it={},X[k]=it);let W=it[G.id];W===void 0&&(W={},it[G.id]=W);let J=W[B];return J===void 0&&(J=d(l()),W[B]=J),J}function d(P){let D=[],G=[],L=[];for(let B=0;B<e;B++)D[B]=0,G[B]=0,L[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:G,attributeDivisors:L,object:P,attributes:{},index:null}}function f(P,D,G,L){let B=s.attributes,X=D.attributes,k=0,it=G.getAttributes();for(let W in it)if(it[W].location>=0){let Q=B[W],Et=X[W];if(Et===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(Et=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(Et=P.instanceColor)),Q===void 0||Q.attribute!==Et||Et&&Q.data!==Et.data)return!0;k++}return s.attributesNum!==k||s.index!==L}function p(P,D,G,L){let B={},X=D.attributes,k=0,it=G.getAttributes();for(let W in it)if(it[W].location>=0){let Q=X[W];Q===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(Q=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(Q=P.instanceColor));let Et={};Et.attribute=Q,Q&&Q.data&&(Et.data=Q.data),B[W]=Et,k++}s.attributes=B,s.attributesNum=k,s.index=L}function x(){let P=s.newAttributes;for(let D=0,G=P.length;D<G;D++)P[D]=0}function m(P){g(P,0)}function g(P,D){let G=s.newAttributes,L=s.enabledAttributes,B=s.attributeDivisors;G[P]=1,L[P]===0&&(n.enableVertexAttribArray(P),L[P]=1),B[P]!==D&&(n.vertexAttribDivisor(P,D),B[P]=D)}function _(){let P=s.newAttributes,D=s.enabledAttributes;for(let G=0,L=D.length;G<L;G++)D[G]!==P[G]&&(n.disableVertexAttribArray(G),D[G]=0)}function M(P,D,G,L,B,X,k){k===!0?n.vertexAttribIPointer(P,D,G,B,X):n.vertexAttribPointer(P,D,G,L,B,X)}function v(P,D,G,L){x();let B=L.attributes,X=G.getAttributes(),k=D.defaultAttributeValues;for(let it in X){let W=X[it];if(W.location>=0){let J=B[it];if(J===void 0&&(it==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),it==="instanceColor"&&P.instanceColor&&(J=P.instanceColor)),J!==void 0){let Q=J.normalized,Et=J.itemSize,Lt=t.get(J);if(Lt===void 0)continue;let Y=Lt.buffer,gt=Lt.type,Rt=Lt.bytesPerElement,zt=gt===n.INT||gt===n.UNSIGNED_INT||J.gpuType===Yc;if(J.isInterleavedBufferAttribute){let St=J.data,qt=St.isInterleavedBuffer===!0?St.stride:St.itemSize,Le=J.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let Vt=0;Vt<W.locationSize;Vt++)g(W.location+Vt,St.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Vt=0;Vt<W.locationSize;Vt++)m(W.location+Vt);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Vt=0;Vt<W.locationSize;Vt++)M(W.location+Vt,Et/W.locationSize,gt,Q,qt*Rt,(Le+Et/W.locationSize*Vt)*Rt,zt)}else{if(J.isInstancedBufferAttribute){for(let St=0;St<W.locationSize;St++)g(W.location+St,J.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let St=0;St<W.locationSize;St++)m(W.location+St);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let St=0;St<W.locationSize;St++)M(W.location+St,Et/W.locationSize,gt,Q,Et*Rt,Et/W.locationSize*St*Rt,zt)}}else if(k!==void 0){let Q=k[it];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv(W.location,Q);break;case 3:n.vertexAttrib3fv(W.location,Q);break;case 4:n.vertexAttrib4fv(W.location,Q);break;default:n.vertexAttrib1fv(W.location,Q)}}}}_()}function w(){C();for(let P in i){let D=i[P];for(let G in D){let L=D[G];for(let B in L){let X=L[B];for(let k in X)u(X[k].object),delete X[k];delete L[B]}}delete i[P]}}function S(P){if(i[P.id]===void 0)return;let D=i[P.id];for(let G in D){let L=D[G];for(let B in L){let X=L[B];for(let k in X)u(X[k].object),delete X[k];delete L[B]}}delete i[P.id]}function y(P){for(let D in i){let G=i[D];for(let L in G){let B=G[L];if(B[P.id]===void 0)continue;let X=B[P.id];for(let k in X)u(X[k].object),delete X[k];delete B[P.id]}}}function E(P){for(let D in i){let G=i[D],L=P.isInstancedMesh===!0?P.id:0,B=G[L];if(B!==void 0){for(let X in B){let k=B[X];for(let it in k)u(k[it].object),delete k[it];delete B[X]}delete G[L],Object.keys(G).length===0&&delete i[D]}}}function C(){R(),o=!0,s!==r&&(s=r,c(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:E,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function xE(n,t,e){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];e.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function _E(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(y){return!(y!==ui&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let E=y===Si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Zn&&y!==ci&&!E&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Wt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:v,maxSamples:w,samples:S}}function yE(n){let t=this,e=null,i=0,r=!1,s=!1,o=new yi,a=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||r;return r=d,i=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,g=n.get(h);if(!r||p===null||p.length===0||s&&!m)s?u(null):c();else{let _=s?0:i,M=_*4,v=g.clippingState||null;l.value=v,v=u(p,d,M,f);for(let w=0;w!==M;++w)v[w]=e[w];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,d,f,p){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,v=f;M!==x;++M,v+=4)o.copy(h[M]).applyMatrix4(_,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Ka=class extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new _a(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Xt(5,5,5),s=new xn({name:"CubemapFromEquirect",uniforms:bs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Tn,blending:ys});s.uniforms.tEquirect.value=e;let o=new oe(r,s),a=e.minFilter;return e.minFilter===ir&&(e.minFilter=gn),new xo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}},Fm=256,vE=3,SE=20,og=256,ag=16,ME=3,EE=new A,bE=new It,Lu=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new xo(1,10,null),this._boxMesh=new oe(new Xt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,r=100,s={}){let{size:o=256,position:a=EE}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(bE));let m=new xo(i,r,u);return m.position.copy(a),m.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=km(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Fm,rd(t))}_fromTexture(t,e){t.mapping===Ms||t.mapping===vo?this._setSize(t.image.length===0?Fm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Gm(t,!1,!1),i=Math.log2(t)-vE;for(let r=0;r<=i;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Gm(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ms||t.mapping===vo?(this._cubemapMaterial===null&&(this._cubemapMaterial=km()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bm()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=TE(),this._integrationMaterial=wE());let e=this._cubeSize,i=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/ag);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-ME)s.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(og*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=AE());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(t,0,i),r.envMap.value=t.texture,this._renderCube(s,0,i)}};function Gm(n,t,e){return new Ka(n,{minFilter:ir,generateMipmaps:t,type:Si,colorSpace:aa,depthBuffer:e})}function Za(n,t,e){return new xn({name:n,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:Tn,blending:ys,depthTest:!1,depthWrite:!1})}function TE(){return Za("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${og}u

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
	`)}function wE(){return Za("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ag}},`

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
	`)}function AE(){return Za("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${SE}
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
	`)}function Bm(){return Za("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function km(){return Za("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function RE(n){let t=new WeakMap,e=new WeakMap,i=null;function r(d,f=!1){return d==null?null:f?o(d):s(d)}function s(d){if(d&&d.isTexture){let f=d.mapping;if(f===Wc||f===Xc)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Ka(p.height);return x.fromEquirectangularTexture(n,d),t.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Wc||f===Xc,x=f===Ms||f===vo;if(p||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Lu(n)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return p&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new Lu(n)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,f){return f===Wc?d.mapping=Ms:f===Xc&&(d.mapping=vo),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function CE(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r=n.getExtension(i);return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&ea("WebGLRenderer: "+i+" extension not supported."),r}}}function IE(n,t,e,i){let r={},s=new WeakMap,o=new FinalizationRegistry(p=>delete r[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete r[p.id],o.unregister(p);let x=s.get(p);x&&(t.remove(x),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return r[x.id]!==void 0||(x.addEventListener("dispose",a),r[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)t.update(x[m],n.ARRAY_BUFFER)}function h(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=x!==null?x.array.length:m.array.length/3-1,M=m.count>=65535?pa:as,v=new M(Math.ceil(_/3)*6,1),w=v.array;if(x!==null){let y=x.array;g=x.version;for(let E=0,C=0;E<_;E+=3){let R=y[E+0],P=y[E+1],D=y[E+2];w[C++]=R,w[C++]=P,w[C++]=P,w[C++]=D,w[C++]=D,w[C++]=R}}else{g=m.version;for(let y=0,E=0;y<_;y+=3){let C=y+0,R=y+1,P=y+2;w[E++]=C,w[E++]=R,w[E++]=R,w[E++]=P,w[E++]=P,w[E++]=C}}v.version=g;let S=s.get(p);S&&t.remove(S),s.set(p,v)}function d(p){let x=s.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&h(p)}else h(p);return s.get(p)}function f(){for(let p in r){let x=r[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function PE(n,t,e){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,d){n.drawElements(i,d,s,h*o),e.update(d,i,1)}function c(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,s,h*o,f),e.update(d,i,f))}function u(h,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,h,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];e.update(x,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function LE(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:te("WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function NE(n,t,e){let i=new WeakMap,r=new Pe;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let C=function(){y.dispose(),i.delete(a),a.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let v=a.attributes.position.count*M,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*w*4*h),y=new ha(S,v,w,h);y.type=ci,y.needsUpdate=!0;let E=M*4;for(let R=0;R<h;R++){let P=m[R],D=g[R],G=_[R],L=v*w*4*R;for(let B=0;B<P.count;B++){let X=B*E;f===!0&&(r.fromBufferAttribute(P,B),S[L+X+0]=r.x,S[L+X+1]=r.y,S[L+X+2]=r.z,S[L+X+3]=0),p===!0&&(r.fromBufferAttribute(D,B),S[L+X+4]=r.x,S[L+X+5]=r.y,S[L+X+6]=r.z,S[L+X+7]=0),x===!0&&(r.fromBufferAttribute(G,B),S[L+X+8]=r.x,S[L+X+9]=r.y,S[L+X+10]=r.z,S[L+X+11]=G.itemSize===4?r.w:1)}}d={count:h,texture:y,size:new rt(v,w)},i.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function DE(n,t,e,i,r){let s=new WeakMap;function o(c){let u=r.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==u&&(t.update(d),s.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return d}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var UE={[Ff]:"LINEAR_TONE_MAPPING",[Gf]:"REINHARD_TONE_MAPPING",[Bf]:"CINEON_TONE_MAPPING",[kf]:"ACES_FILMIC_TONE_MAPPING",[zf]:"AGX_TONE_MAPPING",[Vf]:"NEUTRAL_TONE_MAPPING",[Hf]:"CUSTOM_TONE_MAPPING"};function OE(n,t,e,i,r,s){let o=new En(t,e,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new kt;u.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new vt([0,2,0,0,2,0],2));let h=new Cc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new oe(u,h),f=new Ua(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,_=null,M=[],v=!1;this.setSize=function(w,S){o.setSize(w,S),a!==null&&a.setSize(w,S),l!==null&&l.setSize(w,S);for(let y=0;y<M.length;y++){let E=M[y];E.setSize&&E.setSize(w,S)}},this.setEffects=function(w){M=w,v=M.length>0&&M[0].isRenderPass===!0;let S=o.width,y=o.height;M.length>0&&a===null&&(a=new En(S,y,{type:Si,depthBuffer:!1,stencilBuffer:!1}),l=new En(S,y,{type:Si,depthBuffer:!1,stencilBuffer:!1}));let E=r===!0&&M.some(C=>C.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new ji(S,y),s===!0&&(c.format=rr,c.type=Es)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let C=0;C<M.length;C++){let R=M[C];R.setSize&&R.setSize(S,y),E&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(w,S){if(m||w.toneMapping===Ii&&M.length===0)return!1;if(_=S,S!==null){let y=S.width,E=S.height;(o.width!==y||o.height!==E)&&this.setSize(y,E)}return v===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=Ii,!0},this.hasRenderPass=function(){return v},this.end=function(w,S){w.toneMapping=g,m=!0;let y=o,E=a;for(let C=0;C<M.length;C++){let R=M[C];R.enabled!==!1&&(R.render(w,E,y,S),R.needsSwap!==!1&&(y=E,E=E===a?l:a))}if(p!==w.outputColorSpace||x!==w.toneMapping){p=w.outputColorSpace,x=w.toneMapping,h.defines={},Ee.getTransfer(p)===Ne&&(h.defines.SRGB_TRANSFER="");let C=UE[x];C&&(h.defines[C]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=y.texture,w.setRenderTarget(_),w.render(d,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var lg=new Hn,cg=new ji(1,1),ug=new ya(1),hg=new ha,fg=new yc,dg=new _a,Hm=[],zm=[],Vm=new Float32Array(16),Wm=new Float32Array(9),Xm=new Float32Array(4);function Eo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=Hm[r];if(s===void 0&&(s=new Float32Array(r),Hm[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function cn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function un(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Du(n,t){let e=zm[t];e===void 0&&(e=new Int32Array(t),zm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function FE(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function GE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;n.uniform2fv(this.addr,t),un(e,t)}}function BE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;n.uniform3fv(this.addr,t),un(e,t)}}function kE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;n.uniform4fv(this.addr,t),un(e,t)}}function HE(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(cn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),un(e,t)}else{if(cn(e,i))return;Xm.set(i),n.uniformMatrix2fv(this.addr,!1,Xm),un(e,i)}}function zE(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(cn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),un(e,t)}else{if(cn(e,i))return;Wm.set(i),n.uniformMatrix3fv(this.addr,!1,Wm),un(e,i)}}function VE(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(cn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),un(e,t)}else{if(cn(e,i))return;Vm.set(i),n.uniformMatrix4fv(this.addr,!1,Vm),un(e,i)}}function WE(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function XE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;n.uniform2iv(this.addr,t),un(e,t)}}function qE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;n.uniform3iv(this.addr,t),un(e,t)}}function YE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;n.uniform4iv(this.addr,t),un(e,t)}}function KE(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function ZE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;n.uniform2uiv(this.addr,t),un(e,t)}}function JE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;n.uniform3uiv(this.addr,t),un(e,t)}}function $E(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;n.uniform4uiv(this.addr,t),un(e,t)}}function Uu(n){return n.version===0&&(n.compareFunction=td,n.needsUpdate=!0),n}function jE(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Uu(cg):s=lg,e.setTexture2D(t||s,r)}function QE(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||fg,r)}function tb(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Uu(ug):s=dg,e.setTextureCube(t||s,r)}function eb(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||hg,r)}function nb(n){switch(n){case 5126:return FE;case 35664:return GE;case 35665:return BE;case 35666:return kE;case 35674:return HE;case 35675:return zE;case 35676:return VE;case 5124:case 35670:return WE;case 35667:case 35671:return XE;case 35668:case 35672:return qE;case 35669:case 35673:return YE;case 5125:return KE;case 36294:return ZE;case 36295:return JE;case 36296:return $E;case 35678:case 36198:case 36298:case 36306:case 35682:return jE;case 35679:case 36299:case 36307:return QE;case 35680:case 36300:case 36308:case 36293:return tb;case 36289:case 36303:case 36311:case 36292:return eb}}function ib(n,t){n.uniform1fv(this.addr,t)}function rb(n,t){let e=Eo(t,this.size,2);n.uniform2fv(this.addr,e)}function sb(n,t){let e=Eo(t,this.size,3);n.uniform3fv(this.addr,e)}function ob(n,t){let e=Eo(t,this.size,4);n.uniform4fv(this.addr,e)}function ab(n,t){let e=Eo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function lb(n,t){let e=Eo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function cb(n,t){let e=Eo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function ub(n,t){n.uniform1iv(this.addr,t)}function hb(n,t){n.uniform2iv(this.addr,t)}function fb(n,t){n.uniform3iv(this.addr,t)}function db(n,t){n.uniform4iv(this.addr,t)}function pb(n,t){n.uniform1uiv(this.addr,t)}function mb(n,t){n.uniform2uiv(this.addr,t)}function gb(n,t){n.uniform3uiv(this.addr,t)}function xb(n,t){n.uniform4uiv(this.addr,t)}function _b(n,t,e){let i=this.cache,r=t.length,s=Du(e,r);cn(i,s)||(n.uniform1iv(this.addr,s),un(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Uu(cg):o=lg;for(let a=0;a!==r;++a)e.setTexture2D(t[a]||o,s[a])}function yb(n,t,e){let i=this.cache,r=t.length,s=Du(e,r);cn(i,s)||(n.uniform1iv(this.addr,s),un(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||fg,s[o])}function vb(n,t,e){let i=this.cache,r=t.length,s=Du(e,r);cn(i,s)||(n.uniform1iv(this.addr,s),un(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Uu(ug):o=dg;for(let a=0;a!==r;++a)e.setTextureCube(t[a]||o,s[a])}function Sb(n,t,e){let i=this.cache,r=t.length,s=Du(e,r);cn(i,s)||(n.uniform1iv(this.addr,s),un(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||hg,s[o])}function Mb(n){switch(n){case 5126:return ib;case 35664:return rb;case 35665:return sb;case 35666:return ob;case 35674:return ab;case 35675:return lb;case 35676:return cb;case 5124:case 35670:return ub;case 35667:case 35671:return hb;case 35668:case 35672:return fb;case 35669:case 35673:return db;case 5125:return pb;case 36294:return mb;case 36295:return gb;case 36296:return xb;case 35678:case 36198:case 36298:case 36306:case 35682:return _b;case 35679:case 36299:case 36307:return yb;case 35680:case 36300:case 36308:case 36293:return vb;case 36289:case 36303:case 36311:case 36292:return Sb}}var pd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=nb(e.type)}},md=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Mb(e.type)}},gd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],i)}}},fd=/(\w+)(\])?(\[|\.)?/g;function qm(n,t){n.seq.push(t),n.map[t.id]=t}function Eb(n,t,e){let i=n.name,r=i.length;for(fd.lastIndex=0;;){let s=fd.exec(i),o=fd.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){qm(e,c===void 0?new pd(a,n,t):new md(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new gd(a),qm(e,h)),e=h}}}var Mo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Eb(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&i.push(o)}return i}};function Ym(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var bb=37297,Tb=0;function wb(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Km=new Qt;function Ab(n){Ee._getMatrix(Km,Ee.workingColorSpace,n);let t=`mat3( ${Km.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(n)){case la:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Zm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+wb(n.getShaderSource(t),a)}else return s}function Rb(n,t){let e=Ab(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Cb={[Ff]:"Linear",[Gf]:"Reinhard",[Bf]:"Cineon",[kf]:"ACESFilmic",[zf]:"AgX",[Vf]:"Neutral",[Hf]:"Custom"};function Ib(n,t){let e=Cb[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Pu=new A;function Pb(){Ee.getLuminanceCoefficients(Pu);let n=Pu.x.toFixed(4),t=Pu.y.toFixed(4),e=Pu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ya).join(`
`)}function Nb(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Db(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ya(n){return n!==""}function Jm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function $m(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ub=/^[ \t]*#include +<([\w\d./]+)>/gm;function xd(n){return n.replace(Ub,Ob)}function Ob(n,t){let e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return xd(e)}var Fb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jm(n){return n.replace(Fb,Gb)}function Gb(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Qm(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var Bb={[_s]:"SHADOWMAP_TYPE_PCF",[_o]:"SHADOWMAP_TYPE_VSM"};function kb(n){return Bb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Hb={[vo]:"ENVMAP_MODE_REFRACTION"};function zb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Hb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Vb={[Fa]:"ENVMAP_BLENDING_MULTIPLY",[fm]:"ENVMAP_BLENDING_MIX",[dm]:"ENVMAP_BLENDING_ADD"};function Wb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Vb[n.combine]||"ENVMAP_BLENDING_NONE"}function Xb(n,t,e,i){let r=n.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=kb(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=zb(e),h=Wb(e),d=Lb(e),f=Nb(s),p=r.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ya).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ya).join(`
`),m.length>0&&(m+=`
`)):(x=[Qm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ya).join(`
`),m=[Qm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ii?"#define TONE_MAPPING":"",e.toneMapping!==Ii?fe.tonemapping_pars_fragment:"",e.toneMapping!==Ii?Ib("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,Rb("linearToOutputTexel",e.outputColorSpace),Pb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ya).join(`
`)),o=xd(o),o=Jm(o,e),o=$m(o,e),a=xd(a),a=Jm(a,e),a=$m(a,e),o=jm(o),a=jm(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===nd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+x+o,M=g+m+a,v=Ym(r,r.VERTEX_SHADER,_),w=Ym(r,r.FRAGMENT_SHADER,M);r.attachShader(p,v),r.attachShader(p,w),e.index0AttributeName!==void 0?r.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function S(R){if(n.debug.checkShaderErrors){let P=r.getProgramInfoLog(p)||"",D=r.getShaderInfoLog(v)||"",G=r.getShaderInfoLog(w)||"",L=P.trim(),B=D.trim(),X=G.trim(),k=!0,it=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,v,w);else{let W=Zm(r,v,"vertex"),J=Zm(r,w,"fragment");te("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+W+`
`+J)}else L!==""?Wt("WebGLProgram: Program Info Log:",L):(B===""||X==="")&&(it=!1);it&&(R.diagnostics={runnable:k,programLog:L,vertexShader:{log:B,prefix:x},fragmentShader:{log:X,prefix:m}})}r.deleteShader(v),r.deleteShader(w),y=new Mo(r,p),E=Db(r,p)}let y;this.getUniforms=function(){return y===void 0&&S(this),y};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(p,bb)),C},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Tb++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=w,this}var qb=0,_d=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new yd(t),e.set(t,i)),i}},yd=class{constructor(t){this.id=qb++,this.code=t,this.usedTimes=0}};function Yb(n){return n===Nr||n===Va||n===Wa}function Kb(n,t,e,i,r,s){let o=new fa,a=new _d,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,E,C,R,P,D){let G=R.fog,L=P.geometry,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,X=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,k=t.get(y.envMap||B,X),it=d[y.type],W=i.precision;y.precision!==null&&(W=i.getMaxPrecision(y.precision),W!==y.precision&&Wt("WebGLProgram.getParameters:",y.precision,"not supported, using",W,"instead."));let J=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Q=J!==void 0?J.length:0,Et=0;L.morphAttributes.position!==void 0&&(Et=1),L.morphAttributes.normal!==void 0&&(Et=2),L.morphAttributes.color!==void 0&&(Et=3);let Lt,Y,gt,Rt;if(it){let bt=Ni[it];Lt=bt.vertexShader,Y=bt.fragmentShader}else{Lt=y.vertexShader,Y=y.fragmentShader;let bt=a.getVertexShaderStage(y),Ue=a.getFragmentShaderStage(y);a.update(y,bt,Ue),gt=bt.id,Rt=Ue.id}let zt=n.getRenderTarget(),St=n.state.buffers.depth.getReversed(),qt=P.isInstancedMesh===!0,Le=P.isBatchedMesh===!0,Vt=!!y.map,ne=!!y.matcap,xe=!!k,nt=xe&&k.isPMREMTexture===!0,ft=!!y.aoMap,ct=!!y.lightMap,Ct=!!y.bumpMap&&y.wireframe===!1,Mt=!!y.normalMap,le=!!y.displacementMap,Gt=!!y.emissiveMap,_e=!!y.metalnessMap,ve=!!y.roughnessMap,Re=y.anisotropy>0,F=y.clearcoat>0,nn=y.diffuseRoughness>0,ge=y.dispersion>0,Fe=y.retroreflectivity>0,xt=y.iridescence>0,je=y.sheen>0,Jt=y.transmission>0,ee=Re&&!!y.anisotropyMap,I=F&&!!y.clearcoatMap,b=F&&!!y.clearcoatNormalMap,z=F&&!!y.clearcoatRoughnessMap,ot=nn&&!!y.diffuseRoughnessMap,et=xt&&!!y.iridescenceMap,ut=xt&&!!y.iridescenceThicknessMap,_t=je&&!!y.sheenColorMap,$=je&&!!y.sheenRoughnessMap,j=!!y.specularMap,dt=!!y.specularColorMap,N=!!y.specularIntensityMap,tt=Jt&&!!y.transmissionMap,Z=Jt&&!!y.thicknessMap,pt=!!y.gradientMap,lt=!!y.alphaMap,ht=y.alphaTest>0,Bt=!!y.alphaHash,he=!!y.extensions,at=Ii;y.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(at=n.toneMapping);let Zt=nt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,ue={shaderID:it,shaderType:y.type,shaderName:y.name,vertexShader:Lt,fragmentShader:Y,defines:y.defines,customVertexShaderID:gt,customFragmentShaderID:Rt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:W,batching:Le,batchingColor:Le&&P._colorsTexture!==null,instancing:qt,instancingColor:qt&&P.instanceColor!==null,instancingMorph:qt&&P.morphTexture!==null,outputColorSpace:zt===null?n.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:Ee.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Vt,matcap:ne,envMap:xe,envMapMode:xe&&k.mapping,envMapPMREM:nt,envMapMaxLod:nt?Zt.length-1:null,envMapSize:nt?Zt[0].width:null,aoMap:ft,lightMap:ct,bumpMap:Ct,normalMap:Mt,displacementMap:le,emissiveMap:Gt,normalMapObjectSpace:Mt&&y.normalMapType===xm,normalMapTangentSpace:Mt&&y.normalMapType===Xa,packedNormalMap:Mt&&y.normalMapType===Xa&&Yb(y.normalMap.format),metalnessMap:_e,roughnessMap:ve,anisotropy:Re,anisotropyMap:ee,clearcoat:F,clearcoatMap:I,clearcoatNormalMap:b,clearcoatRoughnessMap:z,diffuseRoughness:nn,diffuseRoughnessMap:ot,dispersion:ge,retroreflection:Fe,iridescence:xt,iridescenceMap:et,iridescenceThicknessMap:ut,sheen:je,sheenColorMap:_t,sheenRoughnessMap:$,specularMap:j,specularColorMap:dt,specularIntensityMap:N,transmission:Jt,transmissionMap:tt,thicknessMap:Z,gradientMap:pt,opaque:y.transparent===!1&&y.blending===yo&&y.alphaToCoverage===!1,alphaMap:lt,alphaTest:ht,alphaHash:Bt,combine:y.combine,mapUv:Vt&&f(y.map.channel),aoMapUv:ft&&f(y.aoMap.channel),lightMapUv:ct&&f(y.lightMap.channel),bumpMapUv:Ct&&f(y.bumpMap.channel),normalMapUv:Mt&&f(y.normalMap.channel),displacementMapUv:le&&f(y.displacementMap.channel),emissiveMapUv:Gt&&f(y.emissiveMap.channel),metalnessMapUv:_e&&f(y.metalnessMap.channel),roughnessMapUv:ve&&f(y.roughnessMap.channel),anisotropyMapUv:ee&&f(y.anisotropyMap.channel),clearcoatMapUv:I&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:et&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(y.sheenRoughnessMap.channel),specularMapUv:j&&f(y.specularMap.channel),specularColorMapUv:dt&&f(y.specularColorMap.channel),specularIntensityMapUv:N&&f(y.specularIntensityMap.channel),transmissionMapUv:tt&&f(y.transmissionMap.channel),thicknessMapUv:Z&&f(y.thicknessMap.channel),alphaMapUv:lt&&f(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Mt||Re),vertexNormals:!!L.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!L.attributes.uv&&(Vt||lt),fog:!!G,useFog:y.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||L.attributes.normal===void 0&&Mt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:St,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:Et,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:D.filter(bt=>bt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:at,decodeVideoTexture:Vt&&y.map.isVideoTexture===!0&&Ee.getTransfer(y.map.colorSpace)===Ne,decodeVideoTextureEmissive:Gt&&y.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(y.emissiveMap.colorSpace)===Ne,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ye,flipSided:y.side===Tn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:he&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&y.extensions.multiDraw===!0||Le)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ue.vertexUv1s=l.has(1),ue.vertexUv2s=l.has(2),ue.vertexUv3s=l.has(3),l.clear(),ue}function x(y){let E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(let C in y.defines)E.push(C),E.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(m(E,y),g(E,y),E.push(n.outputColorSpace)),E.push(y.customProgramCacheKey),E.join()}function m(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapPMREM),y.push(E.envMapMaxLod),y.push(E.envMapSize),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.diffuseRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.numSunLights),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numSunLightShadows),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbes),y.push(E.numLightProbeGrids),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function g(y,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function _(y){let E=d[y.type],C;if(E){let R=Ni[E];C=Dm.clone(R.uniforms)}else C=y.uniforms;return C}function M(y,E){let C=u.get(E);return C!==void 0?++C.usedTimes:(C=new Xb(n,E,y,r),c.push(C),u.set(E,C)),C}function v(y){if(--y.usedTimes===0){let E=c.indexOf(y);c[E]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function w(y){a.remove(y)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:M,releaseProgram:v,releaseShaderCache:w,programs:c,dispose:S}}function Zb(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function Jb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function tg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function eg(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,x,m,g){let _=n[t];return _===void 0?(_={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},n[t]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=p,_.materialVariant=o(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=m,_.group=g),t++,_}function l(d,f,p,x,m,g,_){_.reversedDepth===!0&&(m=-m);let M=a(d,f,p,x,m,g);p.transmission>0?i.push(M):p.transparent===!0?r.push(M):e.push(M)}function c(d,f,p,x,m,g){let _=a(d,f,p,x,m,g);p.transmission>0?i.unshift(_):p.transparent===!0?r.unshift(_):e.unshift(_)}function u(d,f){e.length>1&&e.sort(d||Jb),i.length>1&&i.sort(f||tg),r.length>1&&r.sort(f||tg)}function h(){for(let d=t,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:h,sort:u}}function $b(){let n=new WeakMap;function t(i,r){let s=n.get(i),o;return s===void 0?(o=new eg,n.set(i,[o])):r>=s.length?(o=new eg,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function jb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new A,color:new It};break;case"SpotLight":e={position:new A,direction:new A,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new A,halfWidth:new A,halfHeight:new A};break}return n[t.id]=e,e}}}function Qb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var tT=0;function eT(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function nT(n){let t=new jb,e=Qb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new A);let r=new A,s=new ce,o=new ce;function a(c){let u=0,h=0,d=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,_=0,M=0,v=0,w=0,S=0,y=0,E=0,C=0,R=0;c.sort(eT);for(let D=0,G=c.length;D<G;D++){let L=c[D],B=L.color,X=L.intensity,k=L.distance,it=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Nr?it=L.shadow.map.texture:it=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=B.r*X,h+=B.g*X,d+=B.b*X;else if(L.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(L.sh.coefficients[W],X);R++}else if(L.isSunLight){let W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let J=L.shadow,Q=e.get(L);Q.shadowIntensity=J.intensity,Q.shadowBias=J.bias,Q.shadowNormalBias=J.normalBias,Q.shadowRadius=J.radius,Q.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[p]=Q,i.sunShadowMap[p]=it;let Et=J.getViewportCount();for(let Lt=0;Lt<Et;Lt++)i.sunShadowMatrix[x+Lt]=J.getMatrix(Lt),i.sunShadowCascade[x+Lt]=J._cascadeData[Lt];x+=Et,p++}i.sun[f]=W,f++}else if(L.isDirectionalLight){let W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let J=L.shadow,Q=e.get(L);Q.shadowIntensity=J.intensity,Q.shadowBias=J.bias,Q.shadowNormalBias=J.normalBias,Q.shadowRadius=J.radius,Q.shadowMapSize=J.mapSize,i.directionalShadow[m]=Q,i.directionalShadowMap[m]=it,i.directionalShadowMatrix[m]=L.shadow.matrix,w++}i.directional[m]=W,m++}else if(L.isSpotLight){let W=t.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(B).multiplyScalar(X),W.distance=k,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,i.spot[_]=W;let J=L.shadow;if(L.map&&(i.spotLightMap[E]=L.map,E++,J.updateMatrices(L),L.castShadow&&C++),i.spotLightMatrix[_]=J.matrix,L.castShadow){let Q=e.get(L);Q.shadowIntensity=J.intensity,Q.shadowBias=J.bias,Q.shadowNormalBias=J.normalBias,Q.shadowRadius=J.radius,Q.shadowMapSize=J.mapSize,i.spotShadow[_]=Q,i.spotShadowMap[_]=it,y++}_++}else if(L.isRectAreaLight){let W=t.get(L);W.color.copy(B).multiplyScalar(X),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),i.rectArea[M]=W,M++}else if(L.isPointLight){let W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){let J=L.shadow,Q=e.get(L);Q.shadowIntensity=J.intensity,Q.shadowBias=J.bias,Q.shadowNormalBias=J.normalBias,Q.shadowRadius=J.radius,Q.shadowMapSize=J.mapSize,Q.shadowCameraNear=J.camera.near,Q.shadowCameraFar=J.camera.far,i.pointShadow[g]=Q,i.pointShadowMap[g]=it,i.pointShadowMatrix[g]=L.shadow.matrix,S++}i.point[g]=W,g++}else if(L.isHemisphereLight){let W=t.get(L);W.skyColor.copy(L.color).multiplyScalar(X),W.groundColor.copy(L.groundColor).multiplyScalar(X),i.hemi[v]=W,v++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let P=i.hash;(P.sunLength!==f||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==M||P.hemiLength!==v||P.numSunShadows!==p||P.numDirectionalShadows!==w||P.numPointShadows!==S||P.numSpotShadows!==y||P.numSpotMaps!==E||P.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=m,i.spot.length=_,i.rectArea.length=M,i.point.length=g,i.hemi.length=v,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+E-C,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=R,P.sunLength=f,P.directionalLength=m,P.pointLength=g,P.spotLength=_,P.rectAreaLength=M,P.hemiLength=v,P.numSunShadows=p,P.numDirectionalShadows=w,P.numPointShadows=S,P.numSpotShadows=y,P.numSpotMaps=E,P.numLightProbes=R,i.version=tT++)}function l(c,u){let h=0,d=0,f=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let v=c[_];if(v.isSunLight){let w=i.sun[h];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(g),h++}else if(v.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(g),d++}else if(v.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),o.identity(),s.copy(v.matrixWorld),s.premultiply(g),o.extractRotation(s),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function ng(n){let t=new nT(n),e=[],i=[],r=[];function s(h){u.camera=h,e.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):e.push(h)}function a(h){i.push(h)}function l(){t.setup(e),r.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function iT(n){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new ng(n),t.set(r,[a])):s>=o.length?(a=new ng(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var rT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sT=`uniform sampler2D shadow_pass;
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
}`,oT=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],aT=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],ig=new ce,qa=new A,dd=new A;function lT(n,t,e){let i=new Ar,r=new rt,s=new rt,o=new Pe,a=new Ic,l=new Pc,c={},u=e.maxTextureSize,h={[Lr]:Tn,[Tn]:Lr,[ye]:ye},d=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:rT,fragmentShader:sT}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new kt;p.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new oe(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_s;let g=this.type;this.render=function(S,y,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Y0&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_s);let C=n.getRenderTarget(),R=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),D=n.state;D.setBlending(ys),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let G=g!==this.type;G&&y.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(B=>B.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,B=S.length;L<B;L++){let X=S[L],k=X.shadow;if(k===void 0){Wt("WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);let it=k.getFrameExtents();r.multiply(it),s.copy(k.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/it.x),r.x=s.x*it.x,k.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/it.y),r.y=s.y*it.y,k.mapSize.y=s.y));let W=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=W,k.map===null||G===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===_o){if(X.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new En(r.x,r.y,{format:Nr,type:Si,minFilter:gn,magFilter:gn,generateMipmaps:!1}),k.map.texture.name=X.name+".shadowMap",k.map.depthTexture=new ji(r.x,r.y,ci),k.map.depthTexture.name=X.name+".shadowMapDepth",k.map.depthTexture.format=Zi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=mn,k.map.depthTexture.magFilter=mn}else X.isPointLight?(k.map=new Ka(r.x),k.map.depthTexture=new ya(r.x,vi)):(k.map=new En(r.x,r.y),k.map.depthTexture=new ji(r.x,r.y,vi)),k.map.depthTexture.name=X.name+".shadowMap",k.map.depthTexture.format=Zi,this.type===_s?(k.map.depthTexture.compareFunction=W?Qf:jf,k.map.depthTexture.minFilter=gn,k.map.depthTexture.magFilter=gn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=mn,k.map.depthTexture.magFilter=mn);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==r.x||k.map.height!==r.y)&&k.map.setSize(r.x,r.y);let J=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();X.isPointLight!==!0&&k.updateMatrices(X,E);let Q=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:E.layers;for(let Et=0;Et<J;Et++){let Lt=k.getCamera(Et);if(X.isPointLight){let Y=k.camera,gt=k.matrix,Rt=X.distance||Y.far;Rt!==Y.far&&(Y.far=Rt,Y.updateProjectionMatrix()),qa.setFromMatrixPosition(X.matrixWorld),Y.position.copy(qa),dd.copy(Y.position),dd.add(oT[Et]),Y.up.copy(aT[Et]),Y.lookAt(dd),Y.updateMatrixWorld(),gt.makeTranslation(-qa.x,-qa.y,-qa.z),ig.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),k._frustum.setFromProjectionMatrix(ig,Y.coordinateSystem,Y.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,Et),n.clear();else{Et===0&&(n.setRenderTarget(k.map),n.clear());let Y=k.getViewport(Et);o.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),D.viewport(o)}i=k.getFrustum(Et),v(y,E,Lt,X,Q,this.type)}k.isPointLightShadow!==!0&&this.type===_o&&_(k,E),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(C,R,P)};function _(S,y){let E=t.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new En(r.x,r.y,{format:Nr,type:Si}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(y,null,E,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(y,null,E,f,x,null)}function M(S,y,E,C){let R=null,P=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)R=P;else if(R=E.isPointLight===!0?l:a,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let D=R.uuid,G=y.uuid,L=c[D];L===void 0&&(L={},c[D]=L);let B=L[G];B===void 0&&(B=R.clone(),L[G]=B,y.addEventListener("dispose",w)),R=B}if(R.visible=y.visible,R.wireframe=y.wireframe,C===_o?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:h[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let D=n.properties.get(R);D.light=E}return R}function v(S,y,E,C,R,P){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===_o)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let L=t.update(S),B=S.material;if(Array.isArray(B)){let X=L.groups;for(let k=0,it=X.length;k<it;k++){let W=X[k],J=B[W.materialIndex];if(J&&J.visible){let Q=M(S,J,C,P);S.onBeforeShadow(n,S,y,E,L,Q,W),n.renderBufferDirect(E,null,L,Q,S,W),S.onAfterShadow(n,S,y,E,L,Q,W)}}}else if(B.visible){let X=M(S,B,C,P);S.onBeforeShadow(n,S,y,E,L,X,null),n.renderBufferDirect(E,null,L,X,S,null),S.onAfterShadow(n,S,y,E,L,X,null)}}let G=S.children;for(let L=0,B=G.length;L<B;L++)v(G[L],y,E,C,R,P)}function w(S){S.target.removeEventListener("dispose",w);for(let E in c){let C=c[E],R=S.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function cT(n,t){function e(){let N=!1,tt=new Pe,Z=null,pt=new Pe(0,0,0,0);return{setMask:function(lt){Z!==lt&&!N&&(n.colorMask(lt,lt,lt,lt),Z=lt)},setLocked:function(lt){N=lt},setClear:function(lt,ht,Bt,he,at){at===!0&&(lt*=he,ht*=he,Bt*=he),tt.set(lt,ht,Bt,he),pt.equals(tt)===!1&&(n.clearColor(lt,ht,Bt,he),pt.copy(tt))},reset:function(){N=!1,Z=null,pt.set(-1,0,0,0)}}}function i(){let N=!1,tt=!1,Z=null,pt=null,lt=null;return{setReversed:function(ht){if(tt!==ht){let Bt=t.get("EXT_clip_control");ht?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),tt=ht;let he=lt;lt=null,this.setClear(he)}},getReversed:function(){return tt},setTest:function(ht){ht?St(n.DEPTH_TEST):qt(n.DEPTH_TEST)},setMask:function(ht){Z!==ht&&!N&&(n.depthMask(ht),Z=ht)},setFunc:function(ht){if(tt&&(ht=Am[ht]),pt!==ht){switch(ht){case lc:n.depthFunc(n.NEVER);break;case cc:n.depthFunc(n.ALWAYS);break;case uc:n.depthFunc(n.LESS);break;case so:n.depthFunc(n.LEQUAL);break;case hc:n.depthFunc(n.EQUAL);break;case fc:n.depthFunc(n.GEQUAL);break;case dc:n.depthFunc(n.GREATER);break;case pc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pt=ht}},setLocked:function(ht){N=ht},setClear:function(ht){lt!==ht&&(lt=ht,tt&&(ht=1-ht),n.clearDepth(ht))},reset:function(){N=!1,Z=null,pt=null,lt=null,tt=!1}}}function r(){let N=!1,tt=null,Z=null,pt=null,lt=null,ht=null,Bt=null,he=null,at=null;return{setTest:function(Zt){N||(Zt?St(n.STENCIL_TEST):qt(n.STENCIL_TEST))},setMask:function(Zt){tt!==Zt&&!N&&(n.stencilMask(Zt),tt=Zt)},setFunc:function(Zt,ue,bt){(Z!==Zt||pt!==ue||lt!==bt)&&(n.stencilFunc(Zt,ue,bt),Z=Zt,pt=ue,lt=bt)},setOp:function(Zt,ue,bt){(ht!==Zt||Bt!==ue||he!==bt)&&(n.stencilOp(Zt,ue,bt),ht=Zt,Bt=ue,he=bt)},setLocked:function(Zt){N=Zt},setClear:function(Zt){at!==Zt&&(n.clearStencil(Zt),at=Zt)},reset:function(){N=!1,tt=null,Z=null,pt=null,lt=null,ht=null,Bt=null,he=null,at=null}}}let s=new e,o=new i,a=new r,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,_=null,M=null,v=null,w=null,S=null,y=null,E=new It(0,0,0),C=0,R=!1,P=null,D=null,G=null,L=null,B=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,it=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=it>=1):W.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=it>=2);let J=null,Q={},Et=n.getParameter(n.SCISSOR_BOX),Lt=n.getParameter(n.VIEWPORT),Y=new Pe().fromArray(Et),gt=new Pe().fromArray(Lt);function Rt(N,tt,Z,pt){let lt=new Uint8Array(4),ht=n.createTexture();n.bindTexture(N,ht),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Bt=0;Bt<Z;Bt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(tt,0,n.RGBA,1,1,pt,0,n.RGBA,n.UNSIGNED_BYTE,lt):n.texImage2D(tt+Bt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,lt);return ht}let zt={};zt[n.TEXTURE_2D]=Rt(n.TEXTURE_2D,n.TEXTURE_2D,1),zt[n.TEXTURE_CUBE_MAP]=Rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[n.TEXTURE_2D_ARRAY]=Rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),zt[n.TEXTURE_3D]=Rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),St(n.DEPTH_TEST),o.setFunc(so),Ct(!1),Mt(Lf),St(n.CULL_FACE),ft(ys);function St(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function qt(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function Le(N,tt){return d[N]!==tt?(n.bindFramebuffer(N,tt),d[N]=tt,N===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=tt),N===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=tt),!0):!1}function Vt(N,tt){let Z=p,pt=!1;if(N){Z=f.get(tt),Z===void 0&&(Z=[],f.set(tt,Z));let lt=N.textures;if(Z.length!==lt.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let ht=0,Bt=lt.length;ht<Bt;ht++)Z[ht]=n.COLOR_ATTACHMENT0+ht;Z.length=lt.length,pt=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,pt=!0);pt&&n.drawBuffers(Z)}function ne(N){return x!==N?(n.useProgram(N),x=N,!0):!1}let xe={[Ss]:n.FUNC_ADD,[Z0]:n.FUNC_SUBTRACT,[J0]:n.FUNC_REVERSE_SUBTRACT};xe[$0]=n.MIN,xe[j0]=n.MAX;let nt={[Q0]:n.ZERO,[tm]:n.ONE,[em]:n.SRC_COLOR,[Uf]:n.SRC_ALPHA,[am]:n.SRC_ALPHA_SATURATE,[sm]:n.DST_COLOR,[im]:n.DST_ALPHA,[nm]:n.ONE_MINUS_SRC_COLOR,[Of]:n.ONE_MINUS_SRC_ALPHA,[om]:n.ONE_MINUS_DST_COLOR,[rm]:n.ONE_MINUS_DST_ALPHA,[lm]:n.CONSTANT_COLOR,[cm]:n.ONE_MINUS_CONSTANT_COLOR,[um]:n.CONSTANT_ALPHA,[hm]:n.ONE_MINUS_CONSTANT_ALPHA};function ft(N,tt,Z,pt,lt,ht,Bt,he,at,Zt){if(N===ys){m===!0&&(qt(n.BLEND),m=!1);return}if(m===!1&&(St(n.BLEND),m=!0),N!==K0){if(N!==g||Zt!==R){if((_!==Ss||w!==Ss)&&(n.blendEquation(n.FUNC_ADD),_=Ss,w=Ss),Zt)switch(N){case yo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vs:n.blendFunc(n.ONE,n.ONE);break;case Nf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Df:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:te("WebGLState: Invalid blending: ",N);break}else switch(N){case yo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Nf:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Df:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",N);break}M=null,v=null,S=null,y=null,E.set(0,0,0),C=0,g=N,R=Zt}return}lt=lt||tt,ht=ht||Z,Bt=Bt||pt,(tt!==_||lt!==w)&&(n.blendEquationSeparate(xe[tt],xe[lt]),_=tt,w=lt),(Z!==M||pt!==v||ht!==S||Bt!==y)&&(n.blendFuncSeparate(nt[Z],nt[pt],nt[ht],nt[Bt]),M=Z,v=pt,S=ht,y=Bt),(he.equals(E)===!1||at!==C)&&(n.blendColor(he.r,he.g,he.b,at),E.copy(he),C=at),g=N,R=!1}function ct(N,tt){N.side===ye?qt(n.CULL_FACE):St(n.CULL_FACE);let Z=N.side===Tn;tt&&(Z=!Z),Ct(Z),N.blending===yo&&N.transparent===!1?ft(ys):ft(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);let pt=N.stencilWrite;a.setTest(pt),pt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Gt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?St(n.SAMPLE_ALPHA_TO_COVERAGE):qt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(N){P!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),P=N)}function Mt(N){N!==X0?(St(n.CULL_FACE),N!==D&&(N===Lf?n.cullFace(n.BACK):N===q0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):qt(n.CULL_FACE),D=N}function le(N){N!==G&&(k&&n.lineWidth(N),G=N)}function Gt(N,tt,Z){N?(St(n.POLYGON_OFFSET_FILL),(L!==tt||B!==Z)&&(L=tt,B=Z,o.getReversed()&&(tt=-tt,Z=-Z),n.polygonOffset(tt,Z))):qt(n.POLYGON_OFFSET_FILL)}function _e(N){N?St(n.SCISSOR_TEST):qt(n.SCISSOR_TEST)}function ve(N){N===void 0&&(N=n.TEXTURE0+X-1),J!==N&&(n.activeTexture(N),J=N)}function Re(N,tt,Z){Z===void 0&&(J===null?Z=n.TEXTURE0+X-1:Z=J);let pt=Q[Z];pt===void 0&&(pt={type:void 0,texture:void 0},Q[Z]=pt),(pt.type!==N||pt.texture!==tt)&&(J!==Z&&(n.activeTexture(Z),J=Z),n.bindTexture(N,tt||zt[N]),pt.type=N,pt.texture=tt)}function F(){let N=Q[J];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function nn(){try{n.compressedTexImage2D(...arguments)}catch(N){te("WebGLState:",N)}}function ge(){try{n.compressedTexImage3D(...arguments)}catch(N){te("WebGLState:",N)}}function Fe(){try{n.texSubImage2D(...arguments)}catch(N){te("WebGLState:",N)}}function xt(){try{n.texSubImage3D(...arguments)}catch(N){te("WebGLState:",N)}}function je(){try{n.compressedTexSubImage2D(...arguments)}catch(N){te("WebGLState:",N)}}function Jt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){te("WebGLState:",N)}}function ee(){try{n.texStorage2D(...arguments)}catch(N){te("WebGLState:",N)}}function I(){try{n.texStorage3D(...arguments)}catch(N){te("WebGLState:",N)}}function b(){try{n.texImage2D(...arguments)}catch(N){te("WebGLState:",N)}}function z(){try{n.texImage3D(...arguments)}catch(N){te("WebGLState:",N)}}function ot(N){return h[N]!==void 0?h[N]:n.getParameter(N)}function et(N,tt){h[N]!==tt&&(n.pixelStorei(N,tt),h[N]=tt)}function ut(N){Y.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Y.copy(N))}function _t(N){gt.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),gt.copy(N))}function $(N,tt){let Z=c.get(tt);Z===void 0&&(Z=new WeakMap,c.set(tt,Z));let pt=Z.get(N);pt===void 0&&(pt=n.getUniformBlockIndex(tt,N.name),n.uniformBlockBinding(tt,pt,pt),Z.set(N,pt))}function j(N,tt,Z){let lt=c.get(tt).get(N);l[lt]!==Z&&(n.bindBufferBase(n.UNIFORM_BUFFER,lt,Z),l[lt]=Z)}function dt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},J=null,Q={},d={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,_=null,M=null,v=null,w=null,S=null,y=null,E=new It(0,0,0),C=0,R=!1,P=null,D=null,G=null,L=null,B=null,Y.set(0,0,n.canvas.width,n.canvas.height),gt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:St,disable:qt,bindFramebuffer:Le,drawBuffers:Vt,useProgram:ne,setBlending:ft,setMaterial:ct,setFlipSided:Ct,setCullFace:Mt,setLineWidth:le,setPolygonOffset:Gt,setScissorTest:_e,activeTexture:ve,bindTexture:Re,unbindTexture:F,compressedTexImage2D:nn,compressedTexImage3D:ge,texImage2D:b,texImage3D:z,pixelStorei:et,getParameter:ot,updateUBOMapping:$,uniformBlockBinding:j,texStorage2D:ee,texStorage3D:I,texSubImage2D:Fe,texSubImage3D:xt,compressedTexSubImage2D:je,compressedTexSubImage3D:Jt,scissor:ut,viewport:_t,reset:dt}}function uT(n,t,e,i,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,u=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,b){return m?new OffscreenCanvas(I,b):ca("canvas")}function _(I,b,z){let ot=1,et=ee(I);if((et.width>z||et.height>z)&&(ot=z/Math.max(et.width,et.height)),ot<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ut=Math.floor(ot*et.width),_t=Math.floor(ot*et.height);d===void 0&&(d=g(ut,_t));let $=b?g(ut,_t):d;return $.width=ut,$.height=_t,$.getContext("2d").drawImage(I,0,0,ut,_t),Wt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ut+"x"+_t+")."),$}else return"data"in I&&Wt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),I;return I}function M(I){return I.generateMipmaps}function v(I){n.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(I,b,z,ot,et,ut=!1){if(I!==null){if(n[I]!==void 0)return n[I];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let _t;ot&&(_t=t.get("EXT_texture_norm16"),_t||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=b;if(b===n.RED&&(z===n.FLOAT&&($=n.R32F),z===n.HALF_FLOAT&&($=n.R16F),z===n.UNSIGNED_BYTE&&($=n.R8),z===n.UNSIGNED_SHORT&&_t&&($=_t.R16_EXT),z===n.SHORT&&_t&&($=_t.R16_SNORM_EXT)),b===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.R8UI),z===n.UNSIGNED_SHORT&&($=n.R16UI),z===n.UNSIGNED_INT&&($=n.R32UI),z===n.BYTE&&($=n.R8I),z===n.SHORT&&($=n.R16I),z===n.INT&&($=n.R32I)),b===n.RG&&(z===n.FLOAT&&($=n.RG32F),z===n.HALF_FLOAT&&($=n.RG16F),z===n.UNSIGNED_BYTE&&($=n.RG8),z===n.UNSIGNED_SHORT&&_t&&($=_t.RG16_EXT),z===n.SHORT&&_t&&($=_t.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.RG8UI),z===n.UNSIGNED_SHORT&&($=n.RG16UI),z===n.UNSIGNED_INT&&($=n.RG32UI),z===n.BYTE&&($=n.RG8I),z===n.SHORT&&($=n.RG16I),z===n.INT&&($=n.RG32I)),b===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.RGB8UI),z===n.UNSIGNED_SHORT&&($=n.RGB16UI),z===n.UNSIGNED_INT&&($=n.RGB32UI),z===n.BYTE&&($=n.RGB8I),z===n.SHORT&&($=n.RGB16I),z===n.INT&&($=n.RGB32I)),b===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.RGBA8UI),z===n.UNSIGNED_SHORT&&($=n.RGBA16UI),z===n.UNSIGNED_INT&&($=n.RGBA32UI),z===n.BYTE&&($=n.RGBA8I),z===n.SHORT&&($=n.RGBA16I),z===n.INT&&($=n.RGBA32I)),b===n.RGB&&(z===n.UNSIGNED_SHORT&&_t&&($=_t.RGB16_EXT),z===n.SHORT&&_t&&($=_t.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),b===n.RGBA){let j=ut?la:Ee.getTransfer(et);z===n.FLOAT&&($=n.RGBA32F),z===n.HALF_FLOAT&&($=n.RGBA16F),z===n.UNSIGNED_BYTE&&($=j===Ne?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&_t&&($=_t.RGBA16_EXT),z===n.SHORT&&_t&&($=_t.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function y(I,b){let z;return I?b===null||b===vi||b===Es?z=n.DEPTH24_STENCIL8:b===ci?z=n.DEPTH32F_STENCIL8:b===So&&(z=n.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===vi||b===Es?z=n.DEPTH_COMPONENT24:b===ci?z=n.DEPTH_COMPONENT32F:b===So&&(z=n.DEPTH_COMPONENT16),z}function E(I,b){return M(I)===!0||I.isFramebufferTexture&&I.minFilter!==mn&&I.minFilter!==gn?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function C(I){let b=new WeakRef(I);i.get(I).__ref=b,p.add(b),x.register(I,b,b)}function R(I){let b=i.get(I).__ref;b!==void 0&&(p.delete(b),x.unregister(b))}function P(I){G(I.target)}function D(I){L(I.target)}function G(I){I.removeEventListener("dispose",P),R(I),X(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&h.delete(I)}function L(I){I.removeEventListener("dispose",D),R(I),it(I)}function B(){for(let I of p){let b=I.deref();b!==void 0&&(b.isRenderTarget===!0?L(b):G(b))}p.clear(),h.clear()}function X(I){let b=i.get(I);if(b.__webglInit===void 0)return;let z=I.source,ot=f.get(z);if(ot){let et=ot[b.__cacheKey];et.usedTimes--,et.usedTimes===0&&k(I),Object.keys(ot).length===0&&f.delete(z)}i.remove(I)}function k(I){let b=i.get(I);n.deleteTexture(b.__webglTexture);let z=I.source,ot=f.get(z);delete ot[b.__cacheKey],o.memory.textures--}function it(I){let b=i.get(I);b.__depthDisposeCallback&&b.__depthDisposeCallback();let z=I.depthTexture;if(z&&z.renderTarget===I&&G(z),I.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(b.__webglFramebuffer[et]))for(let ut=0;ut<b.__webglFramebuffer[et].length;ut++)n.deleteFramebuffer(b.__webglFramebuffer[et][ut]);else n.deleteFramebuffer(b.__webglFramebuffer[et]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[et])}else{if(Array.isArray(b.__webglFramebuffer))for(let et=0;et<b.__webglFramebuffer.length;et++)n.deleteFramebuffer(b.__webglFramebuffer[et]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let et=0;et<b.__webglColorRenderbuffer.length;et++)b.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[et]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ot=I.textures;for(let et=0,ut=ot.length;et<ut;et++){let _t=i.get(ot[et]);_t.__webglTexture&&(n.deleteTexture(_t.__webglTexture),o.memory.textures--),i.remove(ot[et])}i.remove(I)}let W=0;function J(){W=0}function Q(){return W}function Et(I){W=I}function Lt(){let I=W;return I>=r.maxTextures&&Wt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+r.maxTextures),W+=1,I}function Y(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.mipmapsAutoUpdate),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function gt(I,b){let z=i.get(I);if(I.isVideoTexture&&je(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&z.__version!==I.version){let ot=I.image;if(ot===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(z,I,b);return}}else I.isExternalTexture&&(z.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+b)}function Rt(I,b){let z=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){ct(z,I,b);return}else I.isExternalTexture&&(z.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+b)}function zt(I,b){let z=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){ct(z,I,b);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+b)}function St(I,b){let z=i.get(I);if(I.version>0&&z.__version!==I.version){Ct(z,I,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+b)}let qt={[Yn]:n.REPEAT,[ri]:n.CLAMP_TO_EDGE,[mc]:n.MIRRORED_REPEAT},Le={[mn]:n.NEAREST,[mm]:n.NEAREST_MIPMAP_NEAREST,[Ga]:n.NEAREST_MIPMAP_LINEAR,[gn]:n.LINEAR,[qc]:n.LINEAR_MIPMAP_NEAREST,[ir]:n.LINEAR_MIPMAP_LINEAR},Vt={[ym]:n.NEVER,[td]:n.ALWAYS,[vm]:n.LESS,[jf]:n.LEQUAL,[Sm]:n.EQUAL,[Qf]:n.GEQUAL,[Mm]:n.GREATER,[Em]:n.NOTEQUAL};function ne(I,b){if(b.type===ci&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===gn||b.magFilter===qc||b.magFilter===Ga||b.magFilter===ir||b.minFilter===gn||b.minFilter===qc||b.minFilter===Ga||b.minFilter===ir)&&Wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,qt[b.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,qt[b.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,qt[b.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Le[b.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Le[b.minFilter]),b.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Vt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===mn||b.minFilter!==Ga&&b.minFilter!==ir||b.type===ci&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function xe(I,b){let z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",P),C(b));let ot=b.source,et=f.get(ot);et===void 0&&(et={},f.set(ot,et));let ut=Y(b);if(ut!==I.__cacheKey){et[ut]===void 0&&(et[ut]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),et[ut].usedTimes++;let _t=et[I.__cacheKey];_t!==void 0&&(et[I.__cacheKey].usedTimes--,_t.usedTimes===0&&k(b)),I.__cacheKey=ut,I.__webglTexture=et[ut].texture}return z}function nt(I,b,z){return Math.floor(Math.floor(I/z)/b)}function ft(I,b,z,ot){let ut=I.updateRanges;if(ut.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,z,ot,b.data);else{ut.sort((N,tt)=>N.start-tt.start);let _t=0;for(let N=1;N<ut.length;N++){let tt=ut[_t],Z=ut[N],pt=tt.start+tt.count,lt=nt(Z.start,b.width,4),ht=nt(tt.start,b.width,4);Z.start<=pt+1&&lt===ht&&nt(Z.start+Z.count-1,b.width,4)===lt?tt.count=Math.max(tt.count,Z.start+Z.count-tt.start):(++_t,ut[_t]=Z)}ut.length=_t+1;let $=e.getParameter(n.UNPACK_ROW_LENGTH),j=e.getParameter(n.UNPACK_SKIP_PIXELS),dt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let N=0,tt=ut.length;N<tt;N++){let Z=ut[N],pt=Math.floor(Z.start/4),lt=Math.ceil(Z.count/4),ht=pt%b.width,Bt=Math.floor(pt/b.width),he=lt,at=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(n.UNPACK_SKIP_ROWS,Bt),e.texSubImage2D(n.TEXTURE_2D,0,ht,Bt,he,at,z,ot,b.data)}I.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,$),e.pixelStorei(n.UNPACK_SKIP_PIXELS,j),e.pixelStorei(n.UNPACK_SKIP_ROWS,dt)}}function ct(I,b,z){let ot=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ot=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ot=n.TEXTURE_3D);let et=xe(I,b),ut=b.source;e.bindTexture(ot,I.__webglTexture,n.TEXTURE0+z);let _t=i.get(ut);if(ut.version!==_t.__version||et===!0){if(e.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let at=Ee.getPrimaries(Ee.workingColorSpace),Zt=b.colorSpace===sr?null:Ee.getPrimaries(b.colorSpace),ue=b.colorSpace===sr||at===Zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue)}e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let j=_(b.image,!1,r.maxTextureSize);j=Jt(b,j);let dt=s.convert(b.format,b.colorSpace),N=s.convert(b.type),tt=S(b.internalFormat,dt,N,b.normalized,b.colorSpace,b.isVideoTexture);ne(ot,b);let Z,pt=b.mipmaps,lt=b.isVideoTexture!==!0,ht=_t.__version===void 0||et===!0,Bt=ut.dataReady,he=E(b,j);if(b.isDepthTexture)tt=y(b.format===rr,b.type),ht&&(lt?e.texStorage2D(n.TEXTURE_2D,1,tt,j.width,j.height):e.texImage2D(n.TEXTURE_2D,0,tt,j.width,j.height,0,dt,N,null));else if(b.isDataTexture)if(pt.length>0){lt&&ht&&e.texStorage2D(n.TEXTURE_2D,he,tt,pt[0].width,pt[0].height);for(let at=0,Zt=pt.length;at<Zt;at++)Z=pt[at],lt?Bt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,Z.width,Z.height,dt,N,Z.data):e.texImage2D(n.TEXTURE_2D,at,tt,Z.width,Z.height,0,dt,N,Z.data);b.generateMipmaps=!1}else lt?(ht&&e.texStorage2D(n.TEXTURE_2D,he,tt,j.width,j.height),Bt&&ft(b,j,dt,N)):e.texImage2D(n.TEXTURE_2D,0,tt,j.width,j.height,0,dt,N,j.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){lt&&ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,he,tt,pt[0].width,pt[0].height,j.depth);for(let at=0,Zt=pt.length;at<Zt;at++)if(Z=pt[at],b.format!==ui)if(dt!==null)if(lt){if(Bt)if(b.layerUpdates.size>0){let ue=hd(Z.width,Z.height,b.format,b.type);for(let bt of b.layerUpdates){let Ue=Z.data.subarray(bt*ue/Z.data.BYTES_PER_ELEMENT,(bt+1)*ue/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,bt,Z.width,Z.height,1,dt,Ue)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,Z.width,Z.height,j.depth,dt,Z.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,at,tt,Z.width,Z.height,j.depth,0,Z.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?Bt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,Z.width,Z.height,j.depth,dt,N,Z.data):e.texImage3D(n.TEXTURE_2D_ARRAY,at,tt,Z.width,Z.height,j.depth,0,dt,N,Z.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{lt&&ht&&e.texStorage2D(n.TEXTURE_2D,he,tt,pt[0].width,pt[0].height);for(let at=0,Zt=pt.length;at<Zt;at++)Z=pt[at],b.format!==ui?dt!==null?lt?Bt&&e.compressedTexSubImage2D(n.TEXTURE_2D,at,0,0,Z.width,Z.height,dt,Z.data):e.compressedTexImage2D(n.TEXTURE_2D,at,tt,Z.width,Z.height,0,Z.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?Bt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,Z.width,Z.height,dt,N,Z.data):e.texImage2D(n.TEXTURE_2D,at,tt,Z.width,Z.height,0,dt,N,Z.data)}else if(b.isDataArrayTexture)if(lt){if(ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,he,tt,j.width,j.height,j.depth),Bt)if(b.layerUpdates.size>0){let at=hd(j.width,j.height,b.format,b.type);for(let Zt of b.layerUpdates){let ue=j.data.subarray(Zt*at/j.data.BYTES_PER_ELEMENT,(Zt+1)*at/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Zt,j.width,j.height,1,dt,N,ue)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,dt,N,j.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,tt,j.width,j.height,j.depth,0,dt,N,j.data);else if(b.isData3DTexture)lt?(ht&&e.texStorage3D(n.TEXTURE_3D,he,tt,j.width,j.height,j.depth),Bt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,dt,N,j.data)):e.texImage3D(n.TEXTURE_3D,0,tt,j.width,j.height,j.depth,0,dt,N,j.data);else if(b.isFramebufferTexture){if(ht)if(lt)e.texStorage2D(n.TEXTURE_2D,he,tt,j.width,j.height);else{let at=j.width,Zt=j.height;for(let ue=0;ue<he;ue++)e.texImage2D(n.TEXTURE_2D,ue,tt,at,Zt,0,dt,N,null),at>>=1,Zt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in n){let at=n.canvas;if(at.hasAttribute("layoutsubtree")||at.setAttribute("layoutsubtree","true"),j.parentNode!==at){at.appendChild(j),h.add(b),at.onpaint=Zt=>{let ue=Zt.changedElements;for(let bt of h)ue.includes(bt.image)&&(bt.needsUpdate=!0)},at.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,j);else{let ue=n.RGBA,bt=n.RGBA,Ue=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ue,bt,Ue,j)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(pt.length>0){if(lt&&ht){let at=ee(pt[0]);e.texStorage2D(n.TEXTURE_2D,he,tt,at.width,at.height)}for(let at=0,Zt=pt.length;at<Zt;at++)Z=pt[at],lt?Bt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,dt,N,Z):e.texImage2D(n.TEXTURE_2D,at,tt,dt,N,Z);b.generateMipmaps=!1}else if(lt){if(ht){let at=ee(j);e.texStorage2D(n.TEXTURE_2D,he,tt,at.width,at.height)}Bt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt,N,j)}else e.texImage2D(n.TEXTURE_2D,0,tt,dt,N,j);M(b)&&b.mipmapsAutoUpdate===!0&&v(ot),_t.__version=ut.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function Ct(I,b,z){if(b.image.length!==6)return;let ot=xe(I,b),et=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+z);let ut=i.get(et);if(et.version!==ut.__version||ot===!0){e.activeTexture(n.TEXTURE0+z);let _t=Ee.getPrimaries(Ee.workingColorSpace),$=b.colorSpace===sr?null:Ee.getPrimaries(b.colorSpace),j=b.colorSpace===sr||_t===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let dt=b.isCompressedTexture||b.image[0].isCompressedTexture,N=b.image[0]&&b.image[0].isDataTexture,tt=[];for(let bt=0;bt<6;bt++)!dt&&!N?tt[bt]=_(b.image[bt],!0,r.maxCubemapSize):tt[bt]=N?b.image[bt].image:b.image[bt],tt[bt]=Jt(b,tt[bt]);let Z=tt[0],pt=s.convert(b.format,b.colorSpace),lt=s.convert(b.type),ht=S(b.internalFormat,pt,lt,b.normalized,b.colorSpace),Bt=b.isVideoTexture!==!0,he=ut.__version===void 0||ot===!0,at=et.dataReady,Zt=E(b,Z);ne(n.TEXTURE_CUBE_MAP,b);let ue;if(b.isDepthTexture){if(ht=y(b.format===rr,b.type),he)if(Bt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,ht,Z.width,Z.height);else for(let bt=0;bt<6;bt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ht,Z.width,Z.height,0,pt,lt,null)}else if(dt){Bt&&he&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Zt,ht,Z.width,Z.height);for(let bt=0;bt<6;bt++){ue=tt[bt].mipmaps;for(let Ue=0;Ue<ue.length;Ue++){let fn=ue[Ue];b.format!==ui?pt!==null?Bt?at&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ue,0,0,fn.width,fn.height,pt,fn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ue,ht,fn.width,fn.height,0,fn.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ue,0,0,fn.width,fn.height,pt,lt,fn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ue,ht,fn.width,fn.height,0,pt,lt,fn.data)}}}else{if(ue=b.mipmaps,Bt&&he){ue.length>0&&Zt++;let bt=ee(tt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Zt,ht,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(N){Bt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,tt[bt].width,tt[bt].height,pt,lt,tt[bt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ht,tt[bt].width,tt[bt].height,0,pt,lt,tt[bt].data);for(let Ue=0;Ue<ue.length;Ue++){let yr=ue[Ue].image[bt].image;Bt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ue+1,0,0,yr.width,yr.height,pt,lt,yr.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ue+1,ht,yr.width,yr.height,0,pt,lt,yr.data)}}else{Bt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,pt,lt,tt[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ht,pt,lt,tt[bt]);for(let Ue=0;Ue<ue.length;Ue++){let fn=ue[Ue];Bt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ue+1,0,0,pt,lt,fn.image[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ue+1,ht,pt,lt,fn.image[bt])}}}M(b)&&b.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),ut.__version=et.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function Mt(I,b,z,ot,et,ut){let _t=s.convert(z.format,z.colorSpace),$=s.convert(z.type),j=S(z.internalFormat,_t,$,z.normalized,z.colorSpace),dt=i.get(b),N=i.get(z);if(N.__renderTarget=b,!dt.__hasExternalTextures){let tt=Math.max(1,b.width>>ut),Z=Math.max(1,b.height>>ut);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,ut,j,tt,Z,b.depth,0,_t,$,null):e.texImage2D(et,ut,j,tt,Z,0,_t,$,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),xt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,et,N.__webglTexture,0,Fe(b)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ot,et,N.__webglTexture,ut),e.bindFramebuffer(n.FRAMEBUFFER,null)}function le(I,b,z){if(n.bindRenderbuffer(n.RENDERBUFFER,I),b.depthBuffer){let ot=b.depthTexture,et=ot&&ot.isDepthTexture?ot.type:null,ut=y(b.stencilBuffer,et),_t=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;xt(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Fe(b),ut,b.width,b.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe(b),ut,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ut,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,I)}else{let ot=b.textures;for(let et=0;et<ot.length;et++){let ut=ot[et],_t=s.convert(ut.format,ut.colorSpace),$=s.convert(ut.type),j=S(ut.internalFormat,_t,$,ut.normalized,ut.colorSpace);xt(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Fe(b),j,b.width,b.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe(b),j,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,j,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Gt(I,b,z){let ot=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=i.get(b.depthTexture);et.__renderTarget=b;let ut=ot?b.depthTexture.image[0]:b.depthTexture.image;(!et.__webglTexture||ut.width!==b.width||ut.height!==b.height)&&(ut.width=b.width,ut.height=b.height,b.depthTexture.needsUpdate=!0),ot?St(b.depthTexture,0):gt(b.depthTexture,0);let _t=et.__webglTexture,$=Fe(b),j=ot?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,dt=b.depthTexture.format===rr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===Zi)xt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,j,_t,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,dt,j,_t,0);else if(b.depthTexture.format===rr)xt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,j,_t,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,dt,j,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _e(I){let b=i.get(I),z=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let ot=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ot){let et=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ot.removeEventListener("dispose",et)};ot.addEventListener("dispose",et),b.__depthDisposeCallback=et}b.__boundDepthTexture=ot}if(I.depthTexture&&!b.__autoAllocateDepthBuffer)if(z)for(let ot=0;ot<6;ot++)Gt(b.__webglFramebuffer[ot],I,ot);else I.texture.mipmaps.length>0?Gt(b.__webglFramebuffer[0],I,0):Gt(b.__webglFramebuffer,I,0);else if(z){b.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[ot]),b.__webglDepthbuffer[ot]===void 0)b.__webglDepthbuffer[ot]=n.createRenderbuffer(),le(b.__webglDepthbuffer[ot],I,!1);else{let et=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=b.__webglDepthbuffer[ot];n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,ut)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),le(b.__webglDepthbuffer,I,!1);else{let et=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,ut)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ve(I,b,z){let ot=i.get(I);b!==void 0&&Mt(ot.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&_e(I)}function Re(I){let b=I.texture,z=i.get(I),ot=i.get(b);I.addEventListener("dispose",D),C(I);let et=I.textures,ut=I.isWebGLCubeRenderTarget===!0,_t=et.length>1;if(_t||(ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture()),ot.__version=b.version,o.memory.textures++),ut){z.__webglFramebuffer=[];for(let $=0;$<6;$++)if(b.mipmaps.length>0){z.__webglFramebuffer[$]=[];for(let j=0;j<b.mipmaps.length;j++)z.__webglFramebuffer[$][j]=n.createFramebuffer()}else z.__webglFramebuffer[$]=n.createFramebuffer()}else{if(b.mipmaps.length>0){z.__webglFramebuffer=[];for(let $=0;$<b.mipmaps.length;$++)z.__webglFramebuffer[$]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(_t)for(let $=0,j=et.length;$<j;$++){let dt=i.get(et[$]);dt.__webglTexture===void 0&&(dt.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&xt(I)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let $=0;$<et.length;$++){let j=et[$];z.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[$]);let dt=s.convert(j.format,j.colorSpace),N=s.convert(j.type),tt=S(j.internalFormat,dt,N,j.normalized,j.colorSpace,I.isXRRenderTarget===!0),Z=Fe(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,tt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,z.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),le(z.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ut){e.bindTexture(n.TEXTURE_CUBE_MAP,ot.__webglTexture),ne(n.TEXTURE_CUBE_MAP,b);for(let $=0;$<6;$++)if(b.mipmaps.length>0)for(let j=0;j<b.mipmaps.length;j++)Mt(z.__webglFramebuffer[$][j],I,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,j);else Mt(z.__webglFramebuffer[$],I,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);M(b)?v(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let $=0,j=et.length;$<j;$++){let dt=et[$],N=i.get(dt),tt=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(tt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(tt,N.__webglTexture),ne(tt,dt),Mt(z.__webglFramebuffer,I,dt,n.COLOR_ATTACHMENT0+$,tt,0),M(dt)&&v(tt)}e.unbindTexture()}else{let $=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&($=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture($,ot.__webglTexture),ne($,b),b.mipmaps.length>0)for(let j=0;j<b.mipmaps.length;j++)Mt(z.__webglFramebuffer[j],I,b,n.COLOR_ATTACHMENT0,$,j);else Mt(z.__webglFramebuffer,I,b,n.COLOR_ATTACHMENT0,$,0);M(b)?v($):b.mipmaps.length>0&&n.texParameteri($,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&_e(I)}function F(I){let b=I.textures;for(let z=0,ot=b.length;z<ot;z++){let et=b[z];if(M(et)&&et.mipmapsAutoUpdate===!0){let ut=w(I),_t=i.get(et).__webglTexture;e.bindTexture(ut,_t),v(ut),e.unbindTexture()}}}let nn=[];function ge(I){if(I.samples>0){if(xt(I)===!1){let b=I.textures,z=I.width,ot=I.height,et=n.COLOR_BUFFER_BIT,ut=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=i.get(I),$=b.length>1;if($)for(let dt=0;dt<b.length;dt++)e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let dt=0;dt<b.length;dt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),$){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_t.__webglColorRenderbuffer[dt]);let N=i.get(b[dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,z,ot,0,0,z,ot,et,n.NEAREST),l===!0&&(nn.length=0,nn.push(n.COLOR_ATTACHMENT0+dt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&nn.push(ut),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,nn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let dt=0;dt<b.length;dt++){e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,_t.__webglColorRenderbuffer[dt]);let N=i.get(b[dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,N,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let b=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Fe(I){return Math.min(r.maxSamples,I.samples)}function xt(I){let b=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function je(I){let b=o.render.frame;u.get(I)!==b&&(u.set(I,b),I.update())}function Jt(I,b){let z=I.colorSpace,ot=I.format,et=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||z!==aa&&z!==sr&&(Ee.getTransfer(z)===Ne?(ot!==ui||et!==Zn)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",z)),b}function ee(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Lt,this.resetTextureUnits=J,this.getTextureUnits=Q,this.setTextureUnits=Et,this.setTexture2D=gt,this.setTexture2DArray=Rt,this.setTexture3D=zt,this.setTextureCube=St,this.rebindTextures=ve,this.setupRenderTarget=Re,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=xt,this.dispose=B}function hT(n,t){function e(i,r=sr){let s,o=Ee.getTransfer(r);if(i===Zn)return n.UNSIGNED_BYTE;if(i===Kc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Zc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Yf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Kf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Xf)return n.BYTE;if(i===qf)return n.SHORT;if(i===So)return n.UNSIGNED_SHORT;if(i===Yc)return n.INT;if(i===vi)return n.UNSIGNED_INT;if(i===ci)return n.FLOAT;if(i===Si)return n.HALF_FLOAT;if(i===Zf)return n.ALPHA;if(i===Jf)return n.RGB;if(i===ui)return n.RGBA;if(i===Zi)return n.DEPTH_COMPONENT;if(i===rr)return n.DEPTH_STENCIL;if(i===$f)return n.RED;if(i===Jc)return n.RED_INTEGER;if(i===Nr)return n.RG;if(i===$c)return n.RG_INTEGER;if(i===jc)return n.RGBA_INTEGER;if(i===Ba||i===ka||i===Ha||i===za)if(o===Ne)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ba)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ka)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ha)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===za)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ba)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ka)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ha)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===za)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qc||i===tu||i===eu||i===nu)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Qc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===tu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===eu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===nu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===iu||i===ru||i===su||i===ou||i===au||i===Va||i===lu)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===iu||i===ru)return o===Ne?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===su)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===ou)return s.COMPRESSED_R11_EAC;if(i===au)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Va)return s.COMPRESSED_RG11_EAC;if(i===lu)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===cu||i===uu||i===hu||i===fu||i===du||i===pu||i===mu||i===gu||i===xu||i===_u||i===yu||i===vu||i===Su||i===Mu)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===cu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===uu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===du)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===pu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===mu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_u)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Su)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Mu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Eu||i===bu||i===Tu)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Eu)return o===Ne?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===bu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Tu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wu||i===Au||i===Wa||i===Ru)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===wu)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Au)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ru)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Es?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var fT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dT=`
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

}`,vd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new va(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new xn({vertexShader:fT,fragmentShader:dT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new De(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sd=class extends Ai{constructor(t,e){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new vd,g={},_=e.getContextAttributes(),M=null,v=null,w=[],S=[],y=new rt,E=null,C=null,R=new kn;R.viewport=new Pe;let P=new kn;P.viewport=new Pe;let D=[R,P],G=new Vc,L=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let gt=w[Y];return gt===void 0&&(gt=new uo,w[Y]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(Y){let gt=w[Y];return gt===void 0&&(gt=new uo,w[Y]=gt),gt.getGripSpace()},this.getHand=function(Y){let gt=w[Y];return gt===void 0&&(gt=new uo,w[Y]=gt),gt.getHandSpace()};function X(Y){let gt=S.indexOf(Y.inputSource);if(gt===-1)return;let Rt=w[gt];Rt!==void 0&&(Rt.update(Y.inputSource,Y.frame,c||o),Rt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function k(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",it);for(let Y=0;Y<w.length;Y++){let gt=S[Y];gt!==null&&(S[Y]=null,w[Y].disconnect(gt))}L=null,B=null,m.reset();for(let Y in g)delete g[Y];if(t.setRenderTarget(M),f=null,d=null,h=null,r=null,v=null,Lt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(y.width,y.height,!1),C!==null){let Y=C.camera;Y.fov=C.fov,Y.zoom=C.zoom,Y.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,e)),h},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(M=t.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",k),r.addEventListener("inputsourceschange",it),_.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,zt=null,St=null;_.depth&&(St=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=_.stencil?rr:Zi,zt=_.stencil?Es:vi);let qt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(qt),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new En(d.textureWidth,d.textureHeight,{format:ui,type:Zn,depthTexture:new ji(d.textureWidth,d.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Rt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,e,Rt),r.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new En(f.framebufferWidth,f.framebufferHeight,{format:ui,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Lt.setContext(r),Lt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function it(Y){for(let gt=0;gt<Y.removed.length;gt++){let Rt=Y.removed[gt],zt=S.indexOf(Rt);zt>=0&&(S[zt]=null,w[zt].disconnect(Rt))}for(let gt=0;gt<Y.added.length;gt++){let Rt=Y.added[gt],zt=S.indexOf(Rt);if(zt===-1){for(let qt=0;qt<w.length;qt++)if(qt>=S.length){S.push(Rt),zt=qt;break}else if(S[qt]===null){S[qt]=Rt,zt=qt;break}if(zt===-1)break}let St=w[zt];St&&St.connect(Rt)}}function W(Y,gt){gt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(gt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let gt=Y.near,Rt=Y.far;m.texture!==null&&(m.depthNear>0&&(gt=m.depthNear),m.depthFar>0&&(Rt=m.depthFar)),G.near=P.near=R.near=gt,G.far=P.far=R.far=Rt,(L!==G.near||B!==G.far)&&(r.updateRenderState({depthNear:G.near,depthFar:G.far}),L=G.near,B=G.far),G.layers.mask=Y.layers.mask|6,R.layers.mask=G.layers.mask&-5,P.layers.mask=G.layers.mask&-3;let zt=Y.parent,St=G.cameras;W(G,zt);for(let qt=0;qt<St.length;qt++)W(St[qt],zt);G.projectionMatrix.copy(R.projectionMatrix),G.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&Y.isPerspectiveCamera&&(C={camera:Y,fov:Y.fov,zoom:Y.zoom}),J(Y,G,zt)};function J(Y,gt,Rt){Rt===null?Y.matrix.copy(gt.matrixWorld):(Y.matrix.copy(Rt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(gt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(gt.projectionMatrix),Y.projectionMatrixInverse.copy(gt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=lo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(Y){return g[Y]};let Q=null;function Et(Y,gt){if(u=gt.getViewerPose(c||o),p=gt,u!==null){let Rt=u.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let zt=!1;Rt.length!==G.cameras.length&&(G.cameras.length=0,zt=!0);for(let Vt=0;Vt<Rt.length;Vt++){let ne=Rt[Vt],xe=null;if(f!==null)xe=f.getViewport(ne);else{let ft=h.getViewSubImage(d,ne);xe=ft.viewport,Vt===0&&(t.setRenderTargetTextures(v,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(v))}let nt=D[Vt];nt===void 0&&(nt=new kn,nt.layers.enable(Vt),nt.viewport=new Pe,D[Vt]=nt),nt.matrix.fromArray(ne.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(ne.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(xe.x,xe.y,xe.width,xe.height),Vt===0&&(G.matrix.copy(nt.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),zt===!0&&G.cameras.push(nt)}let St=r.enabledFeatures;if(St&&St.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let Vt=h.getDepthInformation(Rt[0]);Vt&&Vt.isValid&&Vt.texture&&m.init(Vt,r.renderState)}if(St&&St.includes("camera-access")&&x){t.state.unbindTexture(),h=i.getBinding();for(let Vt=0;Vt<Rt.length;Vt++){let ne=Rt[Vt].camera;if(ne){let xe=g[ne];xe||(xe=new va,g[ne]=xe);let nt=h.getCameraImage(ne);xe.sourceTexture=nt}}}}for(let Rt=0;Rt<w.length;Rt++){let zt=S[Rt],St=w[Rt];zt!==null&&St!==void 0&&St.update(zt,gt,c||o)}Q&&Q(Y,gt),gt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:gt}),p=null}let Lt=new rg;Lt.setAnimationLoop(Et),this.setAnimationLoop=function(Y){Q=Y},this.dispose=function(){}}},pT=new ce,pg=new Qt;pg.set(-1,0,0,0,1,0,0,0,1);function mT(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,ld(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,_,M,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),h(m,g)):g.isMeshPhongMaterial?(s(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,v)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),x(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,_,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Tn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Tn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),M=_.envMap,v=_.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(pT.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(pg),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Tn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function gT(n,t,e,i){let r={},s={};function o(_,M){let v=M.program;i.uniformBlockBinding(_,v,r[_.id])}function a(_,M){let v=r[_.id];v===void 0&&(p(_),v=l(_),r[_.id]=v,_.addEventListener("dispose",m));let w=M.program;i.updateUBOMapping(_,w);let S=t.render.frame;s[_.id]!==S&&(c(_),s[_.id]=S)}function l(_){let M=n.createBuffer(),v=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,v,w),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(_){let M=r[_.id],v=_.uniforms,w=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let S=0,y=v.length;S<y;S++){let E=v[S];if(Array.isArray(E))for(let C=0,R=E.length;C<R;C++)u(E[C],S,C,w);else u(E,S,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,M,v,w){if(d(_,M,v,w)===!0){let S=_.__offset,y=_.value;if(Array.isArray(y)){let E=0;for(let C=0;C<y.length;C++){let R=y[C],P=x(R,!0);h(R,_.__data,E),E+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(y,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,_.__data)}}function h(_,M,v){typeof _=="number"||typeof _=="boolean"?M[v]=_:_.isMatrix3?(M[v]=_.elements[0],M[v+1]=_.elements[1],M[v+2]=_.elements[2],M[v+3]=0,M[v+4]=_.elements[3],M[v+5]=_.elements[4],M[v+6]=_.elements[5],M[v+7]=0,M[v+8]=_.elements[6],M[v+9]=_.elements[7],M[v+10]=_.elements[8],M[v+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-v),v):_.toArray(M,v)}function d(_,M,v,w){let S=_.value,y=M+"_"+v;if(Array.isArray(S)){w[y]===void 0&&(w[y]=[]);let E=w[y],C=!1;for(let R=0;R<S.length;R++)f(S[R],E,R)===!0&&(C=!0);return C}return f(S,w,y)}function f(_,M,v){if(M[v]===void 0)return typeof _=="number"||typeof _=="boolean"?M[v]=_:ArrayBuffer.isView(_)?M[v]=_.slice():M[v]=_.clone(),!0;{let w=M[v];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return M[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function p(_){let M=_.uniforms,v=0,w=16;for(let y=0,E=M.length;y<E;y++){let C=Array.isArray(M[y])?M[y]:[M[y]];for(let R=0,P=C.length;R<P;R++){let D=C[R],G=Array.isArray(D.value)?D.value:[D.value],L=Array.isArray(M[y])||Array.isArray(D.value),B=v;for(let k=0,it=G.length;k<it;k++){let W=G[k],J=x(W,L),Q=v%w,Et=Q%J.boundary,Lt=Q+Et;v+=Et,Lt!==0&&w-Lt<J.storage&&(v+=w-Lt),k===0&&(B=v),v+=J.storage}let X=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new X((v-B)/Float32Array.BYTES_PER_ELEMENT),D.__offset=B}}let S=v%w;return S>0&&(v+=w-S),_.__size=v,_.__cache={},this}function x(_,M){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(_){let M=_.target;M.removeEventListener("dispose",m),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function g(){for(let _ in r)n.deleteBuffer(r[_]);r={},s={}}return{bind:o,update:a,dispose:g}}var xT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Li=null;function _T(){return Li===null&&(Li=new ga(xT,16,16,Nr,Si),Li.name="DFG_LUT",Li.minFilter=gn,Li.magFilter=gn,Li.wrapS=ri,Li.wrapT=ri,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}var Nu=class{constructor(t={}){let{canvas:e=bm(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Zn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let x=f,m=new Set([jc,$c,Jc]),g=new Set([Zn,vi,So,Es,Kc,Zc]),_=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},w=null,S=null,y=[],E=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,D=null,G=null,L=null,B=null;this._outputColorSpace=Sn;let X=0,k=0,it=null,W=-1,J=null,Q=new Pe,Et=new Pe,Lt=null,Y=new It(0),gt=0,Rt=e.width,zt=e.height,St=1,qt=null,Le=null,Vt=new Pe(0,0,Rt,zt),ne=new Pe(0,0,Rt,zt),xe=!1,nt=new Ar,ft=new vc,ct=!1,Ct=!1,Mt=new ce,le=new A,Gt=new Pe,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function Re(){return it===null?St:1}let F=i;function nn(T,O){return e.getContext(T,O)}let ge,Fe,xt,je,Jt,ee,I,b,z,ot,et,ut,_t,$,j,dt,N,tt,Z,pt,lt,ht,Bt;try{let T={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",ue,!1),e.addEventListener("webglcontextcreationerror",bt,!1),F===null){let O="webgl2";if(F=nn(O,T),F===null)throw nn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}he()}catch(T){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",ue,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),te("WebGLRenderer: "+T.message),T}function he(){ge=new CE(F),ge.init(),lt=new hT(F,ge),Fe=new _E(F,ge,t,lt),xt=new cT(F,ge),Fe.reversedDepthBuffer&&d&&xt.buffers.depth.setReversed(!0),G=F.createFramebuffer(),L=F.createFramebuffer(),B=F.createFramebuffer(),je=new LE(F),Jt=new Zb,ee=new uT(F,ge,xt,Jt,Fe,lt,je),I=new RE(R),b=new Dv(F),ht=new gE(F,b),z=new IE(F,b,je,ht),ot=new DE(F,z,b,ht,je),tt=new NE(F,Fe,ee),j=new yE(Jt),et=new Kb(R,I,ge,Fe,ht,j),ut=new mT(R,Jt),_t=new $b,$=new iT(ge),N=new mE(R,I,xt,ot,p,l),dt=new lT(R,ot,Fe),Bt=new gT(F,je,Fe,xt),Z=new xE(F,ge,je),pt=new PE(F,ge,je),je.programs=et.programs,R.capabilities=Fe,R.extensions=ge,R.properties=Jt,R.renderLists=_t,R.shadowMap=dt,R.state=xt,R.info=je}x!==Zn&&(C=new OE(x,e.width,e.height,a,r,s));let at=new Sd(R,F);this.xr=at,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let T=ge.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ge.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(T){T!==void 0&&(St=T,this.setSize(Rt,zt,!1))},this.getSize=function(T){return T.set(Rt,zt)},this.setSize=function(T,O,q=!0){if(at.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=T,zt=O,e.width=Math.floor(T*St),e.height=Math.floor(O*St),q===!0&&(e.style.width=T+"px",e.style.height=O+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(Rt*St,zt*St).floor()},this.setDrawingBufferSize=function(T,O,q){Rt=T,zt=O,St=q,e.width=Math.floor(T*q),e.height=Math.floor(O*q),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(x===Zn){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Q)},this.getViewport=function(T){return T.copy(Vt)},this.setViewport=function(T,O,q,H){T.isVector4?Vt.set(T.x,T.y,T.z,T.w):Vt.set(T,O,q,H),xt.viewport(Q.copy(Vt).multiplyScalar(Re()).round())},this.getScissor=function(T){return T.copy(ne)},this.setScissor=function(T,O,q,H){T.isVector4?ne.set(T.x,T.y,T.z,T.w):ne.set(T,O,q,H),xt.scissor(Et.copy(ne).multiplyScalar(Re()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(T){xt.setScissorTest(xe=T)},this.setOpaqueSort=function(T){qt=T},this.setTransparentSort=function(T){Le=T},this.getClearColor=function(T){return T.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,q=!0){let H=0;if(T){let V=!1;if(it!==null){let yt=it.texture.format;V=m.has(yt)}if(V){let yt=it.texture.type,Pt=g.has(yt),mt=N.getClearColor(),wt=N.getClearAlpha(),Ft=mt.r,se=mt.g,Se=mt.b;Pt?(_[0]=Ft,_[1]=se,_[2]=Se,_[3]=wt,F.clearBufferuiv(F.COLOR,0,_)):(M[0]=Ft,M[1]=se,M[2]=Se,M[3]=wt,F.clearBufferiv(F.COLOR,0,M))}else H|=F.COLOR_BUFFER_BIT}O&&(H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),D=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",ue,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),N.dispose(),_t.dispose(),$.dispose(),ee.dispose(),Jt.dispose(),I.dispose(),ot.dispose(),z.dispose(),ht.dispose(),Bt.dispose(),et.dispose(),at.dispose(),at.removeEventListener("sessionstart",Xp),at.removeEventListener("sessionend",qp),Qr.stop()};function Zt(T){T.preventDefault(),ua("WebGLRenderer: Context Lost."),P=!0}function ue(){ua("WebGLRenderer: Context Restored."),P=!1;let T=je.autoReset,O=dt.enabled,q=dt.autoUpdate,H=dt.needsUpdate,V=dt.type;he(),je.autoReset=T,dt.enabled=O,dt.autoUpdate=q,dt.needsUpdate=H,dt.type=V}function bt(T){te("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ue(T){let O=T.target;O.removeEventListener("dispose",Ue),fn(O)}function fn(T){yr(T),Jt.remove(T)}function yr(T){let O=Jt.get(T).programs;O!==void 0&&(O.forEach(function(q){et.releaseProgram(q)}),T.isShaderMaterial&&et.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,q,H,V,yt){O===null&&(O=_e);let Pt=V.isMesh&&V.matrixWorld.determinantAffine()<0,mt=ty(T,O,q,H,V);xt.setMaterial(H,Pt);let wt=q.index,Ft=1;if(H.wireframe===!0){if(wt=z.getWireframeAttribute(q),wt===void 0)return;Ft=2}let se=q.drawRange,Se=q.attributes.position,Nt=se.start*Ft,Me=(se.start+se.count)*Ft;yt!==null&&(Nt=Math.max(Nt,yt.start*Ft),Me=Math.min(Me,(yt.start+yt.count)*Ft)),wt!==null?(Nt=Math.max(Nt,0),Me=Math.min(Me,wt.count)):Se!=null&&(Nt=Math.max(Nt,0),Me=Math.min(Me,Se.count));let rn=Me-Nt;if(rn<0||rn===1/0)return;ht.setup(V,H,mt,q,wt);let Ve,Ge=Z;if(wt!==null&&(Ve=b.get(wt),Ge=pt,Ge.setIndex(Ve)),V.isMesh)H.wireframe===!0?(xt.setLineWidth(H.wireframeLinewidth*Re()),Ge.setMode(F.LINES)):Ge.setMode(F.TRIANGLES);else if(V.isLine){let Cn=H.linewidth;Cn===void 0&&(Cn=1),xt.setLineWidth(Cn*Re()),V.isLineSegments?Ge.setMode(F.LINES):V.isLineLoop?Ge.setMode(F.LINE_LOOP):Ge.setMode(F.LINE_STRIP)}else V.isPoints?Ge.setMode(F.POINTS):V.isSprite&&Ge.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))Ge.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Cn=V._multiDrawStarts,Dt=V._multiDrawCounts,Gn=V._multiDrawCount,Ie=wt?b.get(wt).bytesPerElement:1,ts=Jt.get(H).currentProgram.getUniforms();for(let In=0;In<Gn;In++)ts.setValue(F,"_gl_DrawID",In),Ge.render(Cn[In]/Ie,Dt[In])}else if(V.isInstancedMesh)Ge.renderInstances(Nt,rn,V.count);else if(q.isInstancedBufferGeometry){let Cn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Dt=Math.min(q.instanceCount,Cn);Ge.renderInstances(Nt,rn,Dt)}else Ge.render(Nt,rn)};function Wp(T,O,q,H){D!==null&&T.isNodeMaterial&&D.setObject(H,T),ct===!0&&j.setState(T,q,!1),T.transparent===!0&&T.side===ye&&T.forceSinglePass===!1?(T.side=Tn,T.needsUpdate=!0,Wo(T,O,H),T.side=Lr,T.needsUpdate=!0,Wo(T,O,H),T.side=ye):Wo(T,O,H)}this.compile=function(T,O,q=null){q===null&&(q=T),D!==null&&D.renderStart(T,O,q),S=$.get(q),S.init(O),E.push(S),q.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),T!==q&&T.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),S.setupLights(),D!==null&&D.updateLights(S.state.lightsArray),Ct=this.localClippingEnabled,ct=j.init(this.clippingPlanes,Ct),ct===!0&&j.setGlobalState(this.clippingPlanes,O),D!==null&&dt.render(S.state.shadowsArray,q,O);let H=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let yt=V.material;if(yt)if(Array.isArray(yt))for(let Pt=0;Pt<yt.length;Pt++){let mt=yt[Pt];Wp(mt,q,O,V),H.add(mt)}else Wp(yt,q,O,V),H.add(yt)}),S=E.pop(),D!==null&&D.renderEnd(),H},this.compileAsync=function(T,O,q=null){let H=this.compile(T,O,q);return new Promise(V=>{function yt(){if(H.forEach(function(Pt){let wt=Jt.get(Pt).currentProgram;(wt===void 0||wt.isReady())&&H.delete(Pt)}),H.size===0){V(T);return}setTimeout(yt,10)}ge.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let Wh=null;function j1(T){Wh&&Wh(T)}function Xp(){Qr.stop()}function qp(){Qr.start()}let Qr=new rg;Qr.setAnimationLoop(j1),typeof self<"u"&&Qr.setContext(self),this.setAnimationLoop=function(T){Wh=T,at.setAnimationLoop(T),T===null?Qr.stop():Qr.start()},at.addEventListener("sessionstart",Xp),at.addEventListener("sessionend",qp),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;D!==null&&D.renderStart(T,O);let q=at.enabled===!0&&at.isPresenting===!0,H=C!==null&&(it===null||q)&&C.begin(R,it);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(O),O=at.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,O,it),S=$.get(T,E.length),S.init(O),S.state.textureUnits=ee.getTextureUnits(),E.push(S),Mt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ft.setFromArrayCamera(O):nt.setFromProjectionMatrix(Mt,si,O.reversedDepth),Ct=this.localClippingEnabled,ct=j.init(this.clippingPlanes,Ct),w=_t.get(T,y.length),w.init(),y.push(w),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Pt=R.xr.getDepthSensingMesh();Pt!==null&&Xh(Pt,O,-1/0,R.sortObjects)}Xh(T,O,0,R.sortObjects),w.finish(),D!==null&&D.updateLights(S.state.lightsArray),R.sortObjects===!0&&w.sort(qt,Le),ve=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,ve&&N.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),ct===!0&&j.beginShadows();let V=S.state.shadowsArray;if(dt.render(V,T,O),ct===!0&&j.endShadows(),(H&&C.hasRenderPass())===!1){let Pt=w.opaque,mt=w.transmissive;if(S.setupLights(),O.isArrayCamera){let wt=O.cameras;if(mt.length>0)for(let Ft=0,se=wt.length;Ft<se;Ft++){let Se=wt[Ft];Kp(Pt,mt,T,Se)}ve&&N.render(T);for(let Ft=0,se=wt.length;Ft<se;Ft++){let Se=wt[Ft];Yp(w,T,Se,Se.viewport)}}else mt.length>0&&Kp(Pt,mt,T,O),ve&&N.render(T),Yp(w,T,O)}it!==null&&k===0&&(ee.updateMultisampleRenderTarget(it),ee.updateRenderTargetMipmap(it)),H&&C.end(R),T.isScene===!0&&T.onAfterRender(R,T,O),ht.resetDefaultState(),W=-1,J=null,E.pop(),E.length>0?(S=E[E.length-1],ee.setTextureUnits(S.state.textureUnits),ct===!0&&j.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,y.pop(),y.length>0?w=y[y.length-1]:w=null,D!==null&&D.renderEnd()};function Xh(T,O,q,H){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let Pt=O.isArrayCamera?ft:nt;if(!T.frustumCulled||T.intersectsFrustum(Pt)){H&&Gt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Mt);let mt=ot.update(T),wt=T.material;wt.visible&&w.push(T,mt,wt,q,Gt.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){let Pt=O.isArrayCamera?ft:nt;if(!T.frustumCulled||T.intersectsFrustum(Pt)){let mt=ot.update(T),wt=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Gt.copy(T.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Gt.copy(mt.boundingSphere.center)),Gt.applyMatrix4(T.matrixWorld).applyMatrix4(Mt)),Array.isArray(wt)){let Ft=mt.groups;for(let se=0,Se=Ft.length;se<Se;se++){let Nt=Ft[se],Me=wt[Nt.materialIndex];Me&&Me.visible&&w.push(T,mt,Me,q,Gt.z,Nt,O)}}else wt.visible&&w.push(T,mt,wt,q,Gt.z,null,O)}}}let yt=T.children;for(let Pt=0,mt=yt.length;Pt<mt;Pt++)Xh(yt[Pt],O,q,H)}function Yp(T,O,q,H){let{opaque:V,transmissive:yt,transparent:Pt}=T;S.setupLightsView(q),ct===!0&&j.setGlobalState(R.clippingPlanes,q),H&&xt.viewport(Q.copy(H)),V.length>0&&Rl(V,O,q),yt.length>0&&Rl(yt,O,q),Pt.length>0&&Rl(Pt,O,q),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function Kp(T,O,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[H.id]===void 0){let Nt=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[H.id]=new En(1,1,{generateMipmaps:!0,type:Nt?Si:Zn,minFilter:ir,samples:Math.max(4,Fe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ee.workingColorSpace})}let yt=S.state.transmissionRenderTarget[H.id],Pt=H.viewport||Q;yt.setSize(Pt.z*R.transmissionResolutionScale,Pt.w*R.transmissionResolutionScale);let mt=R.getRenderTarget(),wt=R.getActiveCubeFace(),Ft=R.getActiveMipmapLevel();R.setRenderTarget(yt),R.getClearColor(Y),gt=R.getClearAlpha(),gt<1&&R.setClearColor(16777215,.5),R.clear(),ve&&N.render(q);let se=R.toneMapping;R.toneMapping=Ii;let Se=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),S.setupLightsView(H),ct===!0&&j.setGlobalState(R.clippingPlanes,H),Rl(T,q,H),ee.updateMultisampleRenderTarget(yt),ee.updateRenderTargetMipmap(yt),ge.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let Me=0,rn=O.length;Me<rn;Me++){let Ve=O[Me],{object:Ge,geometry:Cn,material:Dt,group:Gn}=Ve;if(Dt.side===ye&&Ge.layers.test(H.layers)){let Ie=Dt.side;Dt.side=Tn,Dt.needsUpdate=!0,Zp(Ge,q,H,Cn,Dt,Gn),Dt.side=Ie,Dt.needsUpdate=!0,Nt=!0}}Nt===!0&&(ee.updateMultisampleRenderTarget(yt),ee.updateRenderTargetMipmap(yt))}R.setRenderTarget(mt,wt,Ft),R.setClearColor(Y,gt),Se!==void 0&&(H.viewport=Se),R.toneMapping=se}function Rl(T,O,q){let H=O.isScene===!0?O.overrideMaterial:null;for(let V=0,yt=T.length;V<yt;V++){let Pt=T[V],{object:mt,geometry:wt,group:Ft}=Pt,se=Pt.material;se.allowOverride===!0&&H!==null&&(se=H),mt.layers.test(q.layers)&&Zp(mt,O,q,wt,se,Ft)}}function Zp(T,O,q,H,V,yt){D!==null&&V.isNodeMaterial&&D.setObject(T,V),T.onBeforeRender(R,O,q,H,V,yt),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(R,O,q,H,T,yt),V.transparent===!0&&V.side===ye&&V.forceSinglePass===!1?(V.side=Tn,V.needsUpdate=!0,R.renderBufferDirect(q,O,H,V,T,yt),V.side=Lr,V.needsUpdate=!0,R.renderBufferDirect(q,O,H,V,T,yt),V.side=ye):R.renderBufferDirect(q,O,H,V,T,yt),T.onAfterRender(R,O,q,H,V,yt)}function Jp(T){let O=0;for(let q of T)q.texture!==null&&O++;return O}function Wo(T,O,q){O.isScene!==!0&&(O=_e);let H=Jt.get(T),V=S.state.lights,yt=S.state.shadowsArray,Pt=V.state.version,mt=et.getParameters(T,V.state,yt,O,q,S.state.lightProbeGridArray),wt=et.getProgramCacheKey(mt),Ft=H.programs;H.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,H.fog=O.fog;let se=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;H.envMap=I.get(T.envMap||H.environment,se),H.envMapRotation=H.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Ft===void 0&&(T.addEventListener("dispose",Ue),Ft=new Map,H.programs=Ft,H.programVariants=new Map);let Se=Ft.get(wt);if(Se!==void 0){if(H.currentProgram===Se&&H.lightsStateVersion===Pt)return jp(T,mt),Se}else mt.uniforms=et.getUniforms(T),D!==null&&T.isNodeMaterial&&D.build(T,q,mt),T.onBeforeCompile(mt,R),Se=et.acquireProgram(mt,wt),Ft.set(wt,Se),H.uniforms=mt.uniforms;let Nt=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Nt.clippingPlanes=j.uniform),jp(T,mt),H.needsLights=ny(T),H.lightsStateVersion=Pt,H.needsLights&&(Nt.ambientLightColor.value=V.state.ambient,Nt.lightProbe.value=V.state.probe,Nt.sunLights.value=V.state.sun,Nt.sunLightShadows.value=V.state.sunShadow,Nt.directionalLights.value=V.state.directional,Nt.directionalLightShadows.value=V.state.directionalShadow,Nt.spotLights.value=V.state.spot,Nt.spotLightShadows.value=V.state.spotShadow,Nt.rectAreaLights.value=V.state.rectArea,Nt.ltc_1.value=V.state.rectAreaLTC1,Nt.ltc_2.value=V.state.rectAreaLTC2,Nt.pointLights.value=V.state.point,Nt.pointLightShadows.value=V.state.pointShadow,Nt.hemisphereLights.value=V.state.hemi,Nt.sunShadowMatrix.value=V.state.sunShadowMatrix,Nt.sunShadowCascade.value=V.state.sunShadowCascade,Nt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Nt.spotLightMatrix.value=V.state.spotLightMatrix,Nt.spotLightMap.value=V.state.spotLightMap,Nt.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=Jp(S.state.lightProbeGridArray),H.currentProgram=Se,H.uniformsList=null,Se}function Q1(T,O,q,H,V){let yt=Jt.get(T),Pt=yt.currentProgram.id+","+H+","+V,mt=yt.programVariants.get(Pt);return mt===void 0?(mt=Wo(T,O,q),yt.programVariants.set(Pt,mt)):(yt.currentProgram=mt,yt.uniformsList=null,yt.outputColorSpace=H,yt.toneMapping=V),mt}function $p(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=Mo.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function jp(T,O){let q=Jt.get(T);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function ty(T,O,q,H,V){O.isScene!==!0&&(O=_e),ee.resetTextureUnits();let yt=O.fog,Pt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?O.environment:null,mt=it===null?R.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Ee.workingColorSpace,wt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ft=I.get(H.envMap||Pt,wt),se=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Se=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Nt=!!q.morphAttributes.position,Me=!!q.morphAttributes.normal,rn=!!q.morphAttributes.color,Ve=Ii;H.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Ve=R.toneMapping);let Ge=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Cn=Ge!==void 0?Ge.length:0,Dt=Jt.get(H),Gn=S.state.lights;if(ct===!0&&(Ct===!0||T!==J)){let Ke=T===J&&H.id===W;j.setState(H,T,Ke)}let Ie=!1,ts=!1;H.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==Gn.state.version||V.isBatchedMesh&&Dt.batching===!1||!V.isBatchedMesh&&Dt.batching===!0||V.isBatchedMesh&&Dt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Dt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Dt.instancing===!1||!V.isInstancedMesh&&Dt.instancing===!0||V.isSkinnedMesh&&Dt.skinning===!1||!V.isSkinnedMesh&&Dt.skinning===!0||V.isInstancedMesh&&Dt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Dt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Dt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Dt.instancingMorph===!1&&V.morphTexture!==null||Dt.envMap!==Ft||H.fog===!0&&Dt.fog!==yt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==j.numPlanes||Dt.numIntersection!==j.numIntersection)||Dt.vertexAlphas!==se||Dt.vertexTangents!==Se||Dt.morphTargets!==Nt||Dt.morphNormals!==Me||Dt.morphColors!==rn||Dt.morphTargetsCount!==Cn||Dt.numLightProbeGrids!==Jp(S.state.lightProbeGridArray)?Ie=!0:(Dt.outputColorSpace!==mt||Dt.toneMapping!==Ve)&&(ts=!0):(Ie=!0,Dt.__version=H.version);let In=Dt.currentProgram;(Ie===!0||ts===!0)&&(In=ts===!0?Q1(H,O,V,mt,Ve):Wo(H,O,V),D&&H.isNodeMaterial&&D.onUpdateProgram(H,In,Dt));let Cl=!1,vr=!1,es=!1,Ae=In.getUniforms(),vn=Dt.uniforms;if(xt.useProgram(In.program)&&(Cl=!0,vr=!0,es=!0),H.id!==W&&(W=H.id,vr=!0),Cl||J!==T){xt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ae.setValue(F,"projectionMatrix",T.projectionMatrix),Ae.setValue(F,"viewMatrix",T.matrixWorldInverse);let dn=Ae.map.cameraPosition;dn!==void 0&&dn.setValue(F,le.setFromMatrixPosition(T.matrixWorld)),Fe.logarithmicDepthBuffer&&Ae.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Ae.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),J!==T&&(J=T,vr=!0,es=!0)}if(Dt.needsLights&&(Gn.state.sunShadowMap.length>0&&Ae.setValue(F,"sunShadowMap",Gn.state.sunShadowMap,ee),Gn.state.directionalShadowMap.length>0&&Ae.setValue(F,"directionalShadowMap",Gn.state.directionalShadowMap,ee),Gn.state.spotShadowMap.length>0&&Ae.setValue(F,"spotShadowMap",Gn.state.spotShadowMap,ee),Gn.state.pointShadowMap.length>0&&Ae.setValue(F,"pointShadowMap",Gn.state.pointShadowMap,ee)),V.isSkinnedMesh){Ae.setOptional(F,V,"bindMatrix"),Ae.setOptional(F,V,"bindMatrixInverse");let Ke=V.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),Ae.setValue(F,"boneTexture",Ke.boneTexture,ee))}V.isBatchedMesh&&(Ae.setOptional(F,V,"batchingTexture"),Ae.setValue(F,"batchingTexture",V._matricesTexture,ee),Ae.setOptional(F,V,"batchingIdTexture"),Ae.setValue(F,"batchingIdTexture",V._indirectTexture,ee),Ae.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&Ae.setValue(F,"batchingColorTexture",V._colorsTexture,ee));let mi=q.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&tt.update(V,q,In),(vr||Dt.receiveShadow!==V.receiveShadow)&&(Dt.receiveShadow=V.receiveShadow,Ae.setValue(F,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&O.environment!==null&&(vn.envMapIntensity.value=O.environmentIntensity),vn.dfgLUT!==void 0&&(vn.dfgLUT.value=_T()),vr){if(Ae.setValue(F,"toneMappingExposure",R.toneMappingExposure),Dt.needsLights&&ey(vn,es),yt&&H.fog===!0&&ut.refreshFogUniforms(vn,yt),ut.refreshMaterialUniforms(vn,H,St,zt,S.state.transmissionRenderTarget[T.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let Ke=v,dn=0;for(let Hi of S.state.lightProbeGridArray)Hi.texture!==null&&(Ke.textures[dn]=Hi.texture,Ke.min[dn]=Hi.boundingBox.min,Ke.max[dn]=Hi.boundingBox.max,Ke.resolution[dn]=Hi.resolution,dn++);for(let Hi in Ke)Ke[Hi].length=dn;vn.probesSH.value=Ke.textures,vn.probesMin.value=Ke.min,vn.probesMax.value=Ke.max,vn.probesResolution.value=Ke.resolution}Mo.upload(F,$p(Dt),vn,ee)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Mo.upload(F,$p(Dt),vn,ee),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Ae.setValue(F,"center",V.center),Ae.setValue(F,"modelViewMatrix",V.modelViewMatrix),Ae.setValue(F,"normalMatrix",V.normalMatrix),Ae.setValue(F,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){let Ke=H.uniformsGroups;for(let dn=0,Hi=Ke.length;dn<Hi;dn++){let t0=Ke[dn];Bt.update(t0,In),Bt.bind(t0,In)}}return In}function ey(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function ny(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(T,O,q){let H=Jt.get(T);H.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Jt.get(T.texture).__webglTexture=O,Jt.get(T.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let q=Jt.get(T);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,q=0){it=T,X=O,k=q;let H=null,V=!1,yt=!1;if(T){let mt=Jt.get(T);if(mt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(F.FRAMEBUFFER,mt.__webglFramebuffer),Q.copy(T.viewport),Et.copy(T.scissor),Lt=T.scissorTest,xt.viewport(Q),xt.scissor(Et),xt.setScissorTest(Lt),W=-1;return}else if(mt.__webglFramebuffer===void 0)ee.setupRenderTarget(T);else if(mt.__hasExternalTextures)ee.rebindTextures(T,Jt.get(T.texture).__webglTexture,Jt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let se=T.depthTexture;if(mt.__boundDepthTexture!==se){if(se!==null&&Jt.has(se)&&(T.width!==se.image.width||T.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(T)}}let wt=T.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(yt=!0);let Ft=Jt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ft[O])?H=Ft[O][q]:H=Ft[O],V=!0):T.samples>0&&ee.useMultisampledRTT(T)===!1?H=Jt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ft)?H=Ft[q]:H=Ft,Q.copy(T.viewport),Et.copy(T.scissor),Lt=T.scissorTest}else Q.copy(Vt).multiplyScalar(St).floor(),Et.copy(ne).multiplyScalar(St).floor(),Lt=xe;if(q!==0&&(H=G),xt.bindFramebuffer(F.FRAMEBUFFER,H)&&xt.drawBuffers(T,H),xt.viewport(Q),xt.scissor(Et),xt.setScissorTest(Lt),V){let mt=Jt.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,mt.__webglTexture,q)}else if(yt){let mt=O;for(let wt=0;wt<T.textures.length;wt++){let Ft=Jt.get(T.textures[wt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+wt,Ft.__webglTexture,q,mt)}}else if(T!==null&&q!==0){let mt=Jt.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,mt.__webglTexture,q)}W=-1};function Qp(T){let O=Jt.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=Fe.textureFormatReadable(T.format),O.__typeReadable=Fe.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,q,H,V,yt,Pt,mt=0){if(!(T&&T.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Jt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pt!==void 0&&(wt=wt[Pt],Array.isArray(wt)&&(wt=wt[0])),wt){xt.bindFramebuffer(F.FRAMEBUFFER,wt);try{let Ft=T.textures[mt],se=Ft.format,Se=Ft.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+mt);let Nt=Qp(Ft);if(Nt.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Nt.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-H&&q>=0&&q<=T.height-V&&F.readPixels(O,q,H,V,lt.convert(se),lt.convert(Se),yt)}finally{let Ft=it!==null?Jt.get(it).__webglFramebuffer:null;xt.bindFramebuffer(F.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(T,O,q,H,V,yt,Pt,mt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Jt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pt!==void 0&&(wt=wt[Pt],Array.isArray(wt)&&(wt=wt[0])),wt)if(O>=0&&O<=T.width-H&&q>=0&&q<=T.height-V){xt.bindFramebuffer(F.FRAMEBUFFER,wt);let Ft=T.textures[mt],se=Ft.format,Se=Ft.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+mt);let Nt=Qp(Ft);if(Nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Me=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Me),F.bufferData(F.PIXEL_PACK_BUFFER,yt.byteLength,F.STREAM_READ),F.readPixels(O,q,H,V,lt.convert(se),lt.convert(Se),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let rn=it!==null?Jt.get(it).__webglFramebuffer:null;xt.bindFramebuffer(F.FRAMEBUFFER,rn);let Ve=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await wm(F,Ve,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Me),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,yt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Me),F.deleteSync(Ve),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,q=0){let H=Math.pow(2,-q),V=Math.floor(T.image.width*H),yt=Math.floor(T.image.height*H),Pt=O!==null?O.x:0,mt=O!==null?O.y:0;ee.setTexture2D(T,0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,Pt,mt,V,yt),xt.unbindTexture()},this.copyTextureToTexture=function(T,O,q=null,H=null,V=0,yt=0){let Pt,mt,wt,Ft,se,Se,Nt,Me,rn,Ve=T.isCompressedTexture?T.mipmaps[yt]:T.image;if(q!==null)Pt=q.max.x-q.min.x,mt=q.max.y-q.min.y,wt=q.isBox3?q.max.z-q.min.z:1,Ft=q.min.x,se=q.min.y,Se=q.isBox3?q.min.z:0;else{let Ae=Math.pow(2,-V);Pt=Math.floor(Ve.width*Ae),mt=Math.floor(Ve.height*Ae),T.isDataArrayTexture?wt=Ve.depth:T.isData3DTexture?wt=Math.floor(Ve.depth*Ae):wt=1,Ft=0,se=0,Se=0}H!==null?(Nt=H.x,Me=H.y,rn=H.z):(Nt=0,Me=0,rn=0);let Ge=lt.convert(O.format),Cn=lt.convert(O.type),Dt;O.isData3DTexture?(ee.setTexture3D(O,0),Dt=F.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(ee.setTexture2DArray(O,0),Dt=F.TEXTURE_2D_ARRAY):(ee.setTexture2D(O,0),Dt=F.TEXTURE_2D),xt.activeTexture(F.TEXTURE0),xt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),xt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),xt.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);let Gn=xt.getParameter(F.UNPACK_ROW_LENGTH),Ie=xt.getParameter(F.UNPACK_IMAGE_HEIGHT),ts=xt.getParameter(F.UNPACK_SKIP_PIXELS),In=xt.getParameter(F.UNPACK_SKIP_ROWS),Cl=xt.getParameter(F.UNPACK_SKIP_IMAGES);xt.pixelStorei(F.UNPACK_ROW_LENGTH,Ve.width),xt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ve.height),xt.pixelStorei(F.UNPACK_SKIP_PIXELS,Ft),xt.pixelStorei(F.UNPACK_SKIP_ROWS,se),xt.pixelStorei(F.UNPACK_SKIP_IMAGES,Se);let vr=T.isDataArrayTexture||T.isData3DTexture,es=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let Ae=Jt.get(T),vn=Jt.get(O),mi=Jt.get(Ae.__renderTarget),Ke=Jt.get(vn.__renderTarget);xt.bindFramebuffer(F.READ_FRAMEBUFFER,mi.__webglFramebuffer),xt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let dn=0;dn<wt;dn++)vr&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Jt.get(T).__webglTexture,V,Se+dn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Jt.get(O).__webglTexture,yt,rn+dn)),F.blitFramebuffer(Ft,se,Ft+Pt,se+mt,Nt,Me,Nt+Pt,Me+mt,F.DEPTH_BUFFER_BIT,F.NEAREST);xt.bindFramebuffer(F.READ_FRAMEBUFFER,null),xt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||Jt.has(T)){let Ae=Jt.get(T),vn=Jt.get(O);xt.bindFramebuffer(F.READ_FRAMEBUFFER,L),xt.bindFramebuffer(F.DRAW_FRAMEBUFFER,B);for(let mi=0;mi<wt;mi++)vr?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ae.__webglTexture,V,Se+mi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ae.__webglTexture,V),es?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,vn.__webglTexture,yt,rn+mi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,vn.__webglTexture,yt),V!==0?F.blitFramebuffer(Ft,se,Ft+Pt,se+mt,Nt,Me,Nt+Pt,Me+mt,F.COLOR_BUFFER_BIT,F.NEAREST):es?F.copyTexSubImage3D(Dt,yt,Nt,Me,rn+mi,Ft,se,Pt,mt):F.copyTexSubImage2D(Dt,yt,Nt,Me,Ft,se,Pt,mt);xt.bindFramebuffer(F.READ_FRAMEBUFFER,null),xt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else es?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Dt,yt,Nt,Me,rn,Pt,mt,wt,Ge,Cn,Ve.data):O.isCompressedArrayTexture?F.compressedTexSubImage3D(Dt,yt,Nt,Me,rn,Pt,mt,wt,Ge,Ve.data):F.texSubImage3D(Dt,yt,Nt,Me,rn,Pt,mt,wt,Ge,Cn,Ve):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,yt,Nt,Me,Pt,mt,Ge,Cn,Ve.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,yt,Nt,Me,Ve.width,Ve.height,Ge,Ve.data):F.texSubImage2D(F.TEXTURE_2D,yt,Nt,Me,Pt,mt,Ge,Cn,Ve);xt.pixelStorei(F.UNPACK_ROW_LENGTH,Gn),xt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ie),xt.pixelStorei(F.UNPACK_SKIP_PIXELS,ts),xt.pixelStorei(F.UNPACK_SKIP_ROWS,In),xt.pixelStorei(F.UNPACK_SKIP_IMAGES,Cl),yt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&F.generateMipmap(Dt),xt.unbindTexture()},this.initRenderTarget=function(T){Jt.get(T).__webglFramebuffer===void 0&&ee.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ee.setTextureCube(T,0):T.isData3DTexture?ee.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ee.setTexture2DArray(T,0):ee.setTexture2D(T,0),xt.unbindTexture()},this.resetState=function(){X=0,k=0,it=null,xt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}};var Ts=11,Ou=()=>Ts,Ja=n=>{Ts=n},ae=()=>(Ts=Ts*16807%2147483647)/2147483647,de=(n,t)=>n+ae()*(t-n),ie=n=>Math.floor(ae()*n),Dn=n=>n[ie(n.length)],Dr=n=>{let t=Ts;Ts=4321;let e=n();return Ts=t,e};var Md=new Map;function $t(n,t){return Md.has(n)||Md.set(n,t()),Md.get(n)}var Ed=4;function yT(n,t,e){let i=t*Ed,r=e*Ed,s=document.createElement("canvas");s.width=i*3,s.height=r*3;let o=s.getContext("2d");o.imageSmoothingQuality="high";for(let c=0;c<3;c++)for(let u=0;u<3;u++)o.drawImage(n,u*i,c*r,i,r);let a=document.createElement("canvas");a.width=i,a.height=r;let l=a.getContext("2d");return n.soft&&(l.filter=`blur(${Ed*.55}px)`),l.drawImage(s,-i,-r),a}function Ht(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let r=new $i(yT(i,n,t));return r.anisotropy=4,r.colorSpace=Sn,r.wrapS=r.wrapT=Yn,r}var vT=.7*3;function Ye(n,t,e,[i,r,s],o){let a=n.createImageData(t,e),l=new Float32Array(t*e);n.canvas.soft=!0;for(let c=0;c<l.length;c++)l[c]=ae()-.5;for(let c=0;c<e;c++)for(let u=0;u<t;u++){let h=0;for(let p=-1;p<=1;p++)for(let x=-1;x<=1;x++)h+=l[(c+p+e)%e*t+(u+x+t)%t];let d=Math.fround(h/9*vT)*o,f=(c*t+u)*4;a.data[f]=i+d,a.data[f+1]=r+d,a.data[f+2]=s+d,a.data[f+3]=255}n.putImageData(a,0,0)}var Vn=n=>[n>>16&255,n>>8&255,n&255],ST=(n,t)=>new It(n).multiplyScalar(t).getHex();var mg={boards:(n,t=1)=>$t("boards"+n+t,()=>Ht(64,64,e=>{Ye(e,64,64,Vn(n),22);for(let r=0;r<64;r+=8){e.fillStyle=`rgba(255,255,255,${.03+ae()*.07})`,e.fillRect(r,0,8,64),e.fillStyle="rgba(0,0,0,.45)",e.fillRect(r,0,1,64),e.fillStyle="rgba(255,255,255,.16)",e.fillRect(r+1,0,1,64);for(let s=0;s<3*t;s++)e.fillStyle="rgba(255,240,220,.18)",e.fillRect(r+2+ie(5),ie(64),1,3+ie(8))}let i=e.createLinearGradient(0,40,0,64);i.addColorStop(0,"rgba(40,20,10,0)"),i.addColorStop(1,`rgba(40,20,10,${.35*t})`),e.fillStyle=i,e.fillRect(0,0,64,64)})),planks:n=>$t("planks"+n,()=>Ht(64,64,t=>{Ye(t,64,64,Vn(n),18);for(let e=0;e<64;e+=8){t.fillStyle=`rgba(${ae()<.5?"0,0,0":"255,255,255"},${ae()*.12})`,t.fillRect(0,e,64,8),t.fillStyle="rgba(0,0,0,.5)",t.fillRect(0,e,64,1);for(let i=0;i<3;i++)t.fillStyle="rgba(0,0,0,.2)",t.fillRect(ie(50),e+2+ie(5),6+ie(12),1);t.fillStyle="rgba(30,30,30,.7)",t.fillRect(ie(60),e+4,1,1)}})),lockpanel:n=>$t("lockpanel"+n,()=>Dr(()=>Ht(256,256,t=>{Ye(t,256,256,Vn(n),12);let e=32;for(let i=0;i<256;i+=e){let r=i+17,s=14;t.fillStyle=`rgba(0,0,0,${.17+ae()*.06})`,t.fillRect(i,0,r-i,256),t.fillStyle=`rgba(${ae()<.5?"0,0,0":"255,225,205"},${.03+ae()*.05})`,t.fillRect(r,0,s,256);for(let a=0;a<9;a++){let l=i+1+ie(e-2);t.fillStyle=`rgba(${ae()<.6?"50,12,8":"255,220,200"},${.06+ae()*.08})`;let c=ie(256),u=20+ie(90);t.fillRect(l,c,1,u),t.fillRect(l,c-256,1,u)}let o=t.createLinearGradient(r-5,0,r,0);o.addColorStop(0,"rgba(20,4,2,0)"),o.addColorStop(1,"rgba(20,4,2,.7)"),t.fillStyle=o,t.fillRect(r-5,0,5,256),t.fillStyle="rgba(20,4,2,.5)",t.fillRect(r-1,0,1,256),t.fillStyle="rgba(255,215,195,.3)",t.fillRect(r,0,2,256),t.fillStyle="rgba(20,4,2,.35)",t.fillRect(r+s-1,0,1,256),t.fillStyle="rgba(20,4,2,.18)",t.fillRect(r+s,0,2,256),t.fillStyle="rgba(30,10,6,.5)";for(let a=20+ie(30);a<256;a+=70+ie(30))t.fillRect(r+6,a,2,2)}for(let i=0;i<30;i++)t.fillStyle=`rgba(230,200,180,${.05+ae()*.06})`,t.fillRect(ie(256),ie(256),2+ie(4),1+ie(3))}))),roof:()=>$t("roof",()=>Ht(64,64,n=>{Ye(n,64,64,[58,56,62],16);for(let t=0;t<64;t+=8)n.fillStyle="rgba(0,0,0,.4)",n.fillRect(0,t+7,64,1),n.fillStyle="rgba(255,255,255,.08)",n.fillRect(0,t,64,1);for(let t=0;t<18;t++)n.fillStyle=ae()<.5?"rgba(90,120,60,.6)":"rgba(140,150,80,.5)",n.fillRect(ie(62),ie(62),2,1+ie(2))})),tiles:()=>$t("tiles",()=>Ht(64,64,n=>{Ye(n,64,64,[150,52,36],20);for(let t=0;t<64;t+=8){n.fillStyle="rgba(0,0,0,.35)";for(let e=t/8%2*4;e<64;e+=8)n.fillRect(e,t,1,8);n.fillStyle="rgba(0,0,0,.45)",n.fillRect(0,t+7,64,1),n.fillStyle="rgba(255,200,170,.15)",n.fillRect(0,t,64,2)}})),tegel:()=>$t("tegel",()=>Dr(()=>Ht(64,64,n=>{Ye(n,64,64,[146,72,58],10);for(let t=0;t<64;t+=8)for(let e=t/8%2*4;e<72;e+=8){let i=de(-14,12),r=n.createLinearGradient(0,t,0,t+8);r.addColorStop(0,`rgb(${136+i},${64+i*.5},${54+i*.4})`),r.addColorStop(.7,`rgb(${158+i},${80+i*.5},${66+i*.4})`),r.addColorStop(1,`rgb(${110+i},${50+i*.4},${42+i*.3})`),n.fillStyle=r,n.fillRect(e-8,t,8,8),n.fillStyle="rgba(255,200,180,.18)",n.fillRect(e-6,t+1,2,5),n.fillStyle="rgba(30,10,8,.35)",n.fillRect(e-1,t,1,8),ae()<.15&&(n.fillStyle="rgba(70,70,60,.25)",n.fillRect(e-8,t,8,8))}n.fillStyle="rgba(25,8,6,.55)";for(let t=0;t<64;t+=8)n.fillRect(0,t+7,64,1)}))),platsvart:()=>$t("platsvart",()=>Dr(()=>Ht(64,64,n=>{Ye(n,64,64,[34,35,38],4);for(let t=0;t<64;t+=16)n.fillStyle="rgba(255,255,255,.05)",n.fillRect(0,t+2,64,6),n.fillStyle="rgba(120,124,132,.55)",n.fillRect(0,t,64,1),n.fillStyle="rgba(0,0,0,.6)",n.fillRect(0,t+1,64,2)}))),window:(n="#f4f0e6")=>$t("window"+n,()=>Ht(32,32,t=>{t.fillStyle=n,t.fillRect(0,0,32,32);let e=t.createLinearGradient(0,3,0,29);e.addColorStop(0,"#5a8fb8"),e.addColorStop(1,"#1d3550"),t.fillStyle=e,t.fillRect(3,3,26,26),t.fillStyle="rgba(255,255,255,.45)";for(let i=0;i<6;i++)t.fillRect(6+i,16-i,2,1);t.fillStyle=n,t.fillRect(15,3,2,26),t.fillRect(3,15,26,2)})),sash:()=>$t("sash",()=>Ht(40,48,n=>{n.fillStyle="#ffffff",n.fillRect(0,0,40,48),n.fillStyle="#3a565e",n.fillRect(6,6,28,34),n.fillStyle="rgba(255,255,255,.35)";for(let t=0;t<8;t++)n.fillRect(9+t,20-t,2,1);n.fillStyle="#ffffff",n.fillRect(19,6,3,34),n.fillRect(6,16,28,2),n.fillRect(6,28,28,2),n.fillRect(2,42,36,3)})),shutter:(n,t)=>$t("shutter"+n+t,()=>Dr(()=>Ht(30,96,e=>{Ye(e,30,96,Vn(n),10);for(let r=-36;r<132;r+=6)for(let s=0;s<30;s++){let o=t?r+s:r+30-s;o<0||o>=96||(e.fillStyle="rgba(30,40,20,.45)",e.fillRect(s,o,1,1),e.fillStyle="rgba(255,255,230,.18)",o+1<96&&e.fillRect(s,o+1,1,1))}e.fillStyle="rgba(30,40,20,.4)",e.fillRect(0,0,30,1),e.fillRect(0,95,30,1),e.fillRect(0,0,1,96),e.fillRect(29,0,1,96),e.fillStyle="rgba(255,255,230,.12)",e.fillRect(1,1,28,1),e.fillRect(1,1,1,94),e.fillStyle="#26262a";let i=t?0:28;e.fillRect(i,12,2,3),e.fillRect(i,81,2,3)}))),door:n=>$t("door"+n,()=>Ht(32,64,t=>{Ye(t,32,64,Vn(n),18),t.fillStyle="rgba(0,0,0,.35)";for(let e=0;e<32;e+=6)t.fillRect(e,0,1,64);t.fillStyle="rgba(0,0,0,.4)",t.fillRect(0,10,32,3),t.fillRect(0,50,32,3);for(let e=0;e<36;e++)t.fillRect(4+Math.floor(e*.65),13+e,3,1);t.fillStyle="#222",t.fillRect(24,32,3,3),t.fillStyle="#f4f0e6",t.fillRect(0,0,32,2),t.fillRect(0,0,2,64),t.fillRect(30,0,2,64)})),plaster:n=>$t("plaster"+n,()=>Ht(64,64,t=>{Ye(t,64,64,Vn(n),14),t.fillStyle="rgba(80,60,40,.08)";for(let i=0;i<8;i++)t.fillRect(ie(60),ie(60),4+ie(10),2+ie(8));let e=t.createLinearGradient(0,50,0,64);e.addColorStop(0,"rgba(40,30,20,0)"),e.addColorStop(1,"rgba(40,30,20,.25)"),t.fillStyle=e,t.fillRect(0,0,64,64)})),stone:()=>$t("stone",()=>Ht(64,64,n=>{Ye(n,64,64,[150,140,128],20),n.fillStyle="rgba(40,35,30,.55)";for(let t=0;t<64;t+=10){n.fillRect(0,t,64,1);for(let e=t/10%2*9;e<64;e+=18)n.fillRect(e,t,1,10)}})),cloth:()=>$t("cloth",()=>Ht(64,64,n=>{Ye(n,64,64,[248,244,232],8),n.fillStyle="rgba(120,110,90,.25)";for(let t=0;t<64;t+=16)n.fillRect(0,t,64,1)})),hull:(n,t)=>$t("hull"+n+t,()=>Ht(128,32,e=>{Ye(e,128,32,Vn(n),10),e.fillStyle="rgba(0,0,0,.12)";for(let i=0;i<32;i+=5)e.fillRect(0,i,128,1);e.fillStyle=t,e.fillRect(0,0,128,5),e.fillStyle="#7a1a14",e.fillRect(0,27,128,5)})),flag:()=>$t("flag",()=>Ht(32,20,n=>{n.fillStyle="#1f5fbf",n.fillRect(0,0,32,20),n.fillStyle="#ffd21f",n.fillRect(9,0,4,20),n.fillRect(0,8,32,4)})),stripes:(n,t,e)=>$t("stripes"+n+t+e,()=>Ht(32,32,i=>{for(let r=0;r<e;r++)i.fillStyle=r%2?t:n,i.fillRect(0,r*32/e,32,32/e+1)})),sign:(n,t,e)=>$t("sign"+n+t,()=>Ht(128,32,i=>{i.fillStyle=t,i.fillRect(0,0,128,32),i.fillStyle="rgba(0,0,0,.35)",i.fillRect(0,28,128,4),i.fillStyle=e,i.font=`800 ${n.length>9?17:21}px Game, sans-serif`,i.textAlign="center",i.textBaseline="middle",i.fillText(n,64,15)}))};var gg={granite:(n=[150,136,132])=>$t("granite"+n,()=>Ht(128,128,t=>{Ye(t,128,128,n,34);for(let e=0;e<500;e++){let i=ae();t.fillStyle=i<.35?"rgba(40,30,35,.5)":i<.7?"rgba(255,235,230,.35)":"rgba(190,110,100,.35)",t.fillRect(ie(128),ie(128),1+ie(2),1)}for(let e=0;e<6;e++){t.strokeStyle="rgba(40,30,30,.45)",t.beginPath();let i=ae()*128,r=ae()*128;t.moveTo(i,r);for(let s=0;s<5;s++)i+=de(-12,12),r+=de(4,14),t.lineTo(i,r);t.stroke()}for(let e=0;e<14;e++){t.fillStyle=ae()<.6?"rgba(220,190,60,.75)":"rgba(225,130,50,.7)";let i=ae()*124,r=ae()*124;for(let s=0;s<8;s++)t.fillRect(Math.floor(i+de(-3,3)),Math.floor(r+de(-2,2)),1,1)}})),grass:(n=[92,130,60])=>$t("grass"+n,()=>Ht(64,64,t=>{Ye(t,64,64,n,40);for(let e=0;e<120;e++)t.fillStyle=ae()<.5?"rgba(30,60,20,.5)":"rgba(200,220,120,.35)",t.fillRect(ie(64),ie(64),1,2)})),moss:()=>$t("moss",()=>Ht(64,64,n=>{Ye(n,64,64,[72,98,50],34);for(let t=0;t<140;t++)n.fillStyle=Dn(["rgba(30,50,20,.5)","rgba(150,170,80,.45)","rgba(120,80,40,.45)","rgba(190,160,90,.35)"]),n.fillRect(ie(63),ie(63),2,1)})),needles:n=>$t("needles"+n,()=>Ht(32,32,t=>{Ye(t,32,32,Vn(n),40);for(let e=0;e<60;e++)t.fillStyle=ae()<.5?"rgba(0,15,5,.5)":"rgba(140,190,110,.25)",t.fillRect(ie(32),ie(32),1,2)})),bark:()=>$t("bark",()=>Ht(16,32,n=>{Ye(n,16,32,[92,62,44],30),n.fillStyle="rgba(0,0,0,.35)";for(let t=0;t<12;t++)n.fillRect(ie(16),ie(32),1,4)})),birch:()=>$t("birch",()=>Ht(8,32,n=>{Ye(n,8,32,[235,232,222],10),n.fillStyle="#222";for(let t=0;t<10;t++)n.fillRect(ie(6),ie(32),2+ie(3),1)})),cloud:n=>Ht(128,64,t=>{let e=[];for(let i=0;i<16;i++){let r=18+ae()*92,s=7+ae()*13*(1-Math.abs(r-64)/80);e.push([r,50-s*(.5+ae()*.6),s])}e.sort((i,r)=>i[1]-r[1]);for(let[i,r,s]of e){let o=t.createLinearGradient(0,r-s,0,r+s);o.addColorStop(0,"#ffffff"),o.addColorStop(.55,n[0]),o.addColorStop(1,n[1]),t.fillStyle=o,t.beginPath(),t.arc(i,r,s,0,7),t.fill()}t.globalCompositeOperation="destination-out",t.fillRect(0,52,128,12),t.canvas.soft=!0}),feather:(n,t,e=4)=>$t("feather"+n+t+e,()=>{let i=Ht(64,64,r=>{Ye(r,64,64,Vn(n),10),r.strokeStyle=t,r.lineWidth=1.4,r.globalAlpha=.45;for(let s=0;s<64;s+=16)for(let o=s/16%2*8;o<64;o+=16)for(let a of[-64,0,64])r.beginPath(),r.arc(o+8+a,s+6,8,.12*Math.PI,.88*Math.PI),r.stroke()});return i.repeat.set(e,e),i})};var Ut={...gg,...mg};function xg(n,t,e){let i=new xn({side:Tn,depthWrite:!1,fog:!1,uniforms:{a:{value:new It(n)},b:{value:new It(t)},c:{value:new It(e)},sd:{value:new A(0,1,0)},sc:{value:new It(16767136)},sg:{value:0},sz:{value:0}},vertexShader:"varying vec3 vd; void main(){ vd = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform vec3 a,b,c,sd,sc; uniform float sg, sz; varying vec3 vd; void main(){ vec3 d = normalize(vd); float h = d.y; float k = smoothstep(-0.02,0.6,h); vec3 col = k<0.35 ? mix(b,c,k/0.35) : mix(c,a,(k-0.35)/0.65);
      float s = max(dot(d, normalize(sd)), 0.); col += sc * sg * (pow(s, 5.) * 0.22 + pow(s, 48.) * 0.45 + smoothstep(0.9993, 0.9997, s) * 1.6);
      if (sz > 0.001) col += sc * sg * sz * (pow(s, 160.) * 0.9 + smoothstep(0.9984, 0.9989, s) * 2.6);
      gl_FragColor = vec4(col,1.); }`}),r=new oe(new jt(900,24,16),i);return r.renderOrder=-1,r.frustumCulled=!1,r}function _g(n,t,e,i,r){let s=new ls(new wr({map:Ut.cloud(r),fog:!1,transparent:!0,alphaTest:.02,depthWrite:!1}));return s.position.set(n,t,e),s.scale.set(i*2,i,1),s}var $a=new A;function hi(n,t,e,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;$a.copy(t),$a[i]=0,$a.normalize();let c=.5*o/(o+a),u=1-$a.angleTo(n)/l;return Math.sign($a[e])===1?u*c:a/(o+a)+c+c*(1-u)}var or=class n extends Xt{constructor(t=1,e=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(t/2,e/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new A,c=new A,u=new A(t,e,i).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=h.length/6,x=new A,m=.5/o;for(let g=0,_=0;g<h.length;g+=3,_+=2)switch(l.fromArray(h,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[g+0]=u.x*Math.sign(l.x)+c.x*s,h[g+1]=u.y*Math.sign(l.y)+c.y*s,h[g+2]=u.z*Math.sign(l.z)+c.z*s,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/p)){case 0:x.set(1,0,0),f[_+0]=hi(x,c,"z","y",s,i),f[_+1]=1-hi(x,c,"y","z",s,e);break;case 1:x.set(-1,0,0),f[_+0]=1-hi(x,c,"z","y",s,i),f[_+1]=1-hi(x,c,"y","z",s,e);break;case 2:x.set(0,1,0),f[_+0]=1-hi(x,c,"x","z",s,t),f[_+1]=hi(x,c,"z","x",s,i);break;case 3:x.set(0,-1,0),f[_+0]=1-hi(x,c,"x","z",s,t),f[_+1]=1-hi(x,c,"z","x",s,i);break;case 4:x.set(0,0,1),f[_+0]=1-hi(x,c,"x","y",s,t),f[_+1]=1-hi(x,c,"y","x",s,e);break;case 5:x.set(0,0,-1),f[_+0]=hi(x,c,"x","y",s,t),f[_+1]=1-hi(x,c,"y","x",s,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function ws(){let n=new Map;return(t,e)=>{let i=n.get(t);return i||(i=e(),n.size>3e3&&n.clear(),n.set(t,i)),i}}var vg=n=>n<.12?1:n<.4?2:3;function Sg(n,t,e,i,r=1/0){let s=Math.min(Math.min(n,t,e)*i,r);return s<.035?0:s}function Mg(n,t,e){let i=Sg(n,t,e,.24);return i?new or(n,t,e,vg(i),i):null}function bd(n,t,e,i,r){let s=n.attributes.uv,o=s.count/6,a=[[i,e],[i,e],[t,i],[t,i],[t,e],[t,e]];for(let l=0;l<s.count;l++){let[c,u]=a[Math.floor(l/o)];s.setXY(l,s.getX(l)*c/r,s.getY(l)*u/r)}return n}var MT=ws();function Je(n,t,e,i=2){let r=Sg(n,t,e,.22,.45);if(!r){let o=$e(n,t,e,i);return o.userData.box=[n,t,e],o}let s=MT([n,t,e,i].join(),()=>{let o=bd(new or(n,t,e,Math.min(2,vg(r)),r),n,t,e,i);return o.userData={box:[n,t,e]},o});return new kt().copy(s)}function $e(n,t,e,i=2){let r=bd(new Xt(n,t,e),n,t,e,i);return r.userData.exact=!0,r}var Fu=new A;function Eg(n,t){return n.traverse(e=>{if(!e.isMesh||e.userData.hard)return;let i=e.geometry,r=i.userData.box&&t(...i.userData.box,e);r&&(i.computeBoundingBox(),i.boundingBox.getCenter(Fu),e.geometry=r.translate(Fu.x,Fu.y,Fu.z),i.dispose())}),n}var ET=ws(),ar=n=>Eg(n,(t,e,i)=>{let r=Math.min(t,e,i)*.38;if(r<.02)return null;let s=ET([t,e,i].join(),()=>new or(t,e,i,r<.08?2:r<.3?3:4,r));return new kt().copy(s)}),bg=n=>Eg(n,(t,e,i,{material:r})=>{let s=Math.min(Math.min(t,e,i)*.07,.05),o=s<.012?new Xt(t,e,i):new or(t,e,i,1,s);return r.map?bd(o,t,e,i,1):o});var Td=n=>Math.round(n*1e4)/1e4,bT=n=>n<.1?10:n<.3?16:n<1?24:32;function Tg({radiusTop:n,radiusBottom:t,height:e,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}){let l=Math.max(n,t),c=Td(n/l),u=Td(t/l),h=[r,s,o,a],d=f=>new Yt(c,u,1,f,...h);return{key:[c,u,i,...h],scale:[l,e,l],R:l,lowest:i,fine:bT(l),plain:()=>d(i),smooth:d}}var TT={CylinderGeometry:Tg,ConeGeometry:n=>Tg({...n,radiusTop:0,radiusBottom:n.radius}),SphereGeometry({radius:n,widthSegments:t,heightSegments:e,phiStart:i,phiLength:r,thetaStart:s,thetaLength:o}){let a=[i,r,s,o];return{key:[t,e,...a],scale:[n,n,n],R:n,lowest:t,fine:n<.12?14:n<.4?20:n<1.2?28:32,plain:()=>new jt(1,t,e,...a),smooth:l=>new jt(1,l,Math.max(e,Math.round(l*.62)),...a)}},TorusGeometry({radius:n,tube:t,radialSegments:e,tubularSegments:i,arc:r}){let s=Td(t/n),o=Math.max(e,t<.08?8:12);return{key:[s,e,i,o,r],scale:[n,n,n],R:n,lowest:i,fine:n<.5?24:36,plain:()=>new on(1,s,e,i,r),smooth:a=>new on(1,s,o,a,r)}},CircleGeometry({radius:n,segments:t,thetaStart:e,thetaLength:i}){let r=s=>new Ci(1,s,e,i);return{key:[t,e,i],scale:[n,n,n],R:n,lowest:t,fine:n<.3?16:28,plain:()=>r(t),smooth:r}},IcosahedronGeometry({radius:n,detail:t}){let e=i=>new Kn(1,i);return{key:[t],scale:[n,n,n],R:n,lowest:t,fine:n<.4?2:3,plain:()=>e(t),smooth:e,levelFor:i=>Math.ceil(i/5.7)-1}}},wT=ws();function wg(n){let t=TT[n.type]?.(n.parameters);if(!t)return;let{plain:e,smooth:i,lowest:r,levelFor:s=Math.ceil}=t;return{unit:wT(n.type+t.key,()=>{let a=new Map;return{plain:e(),at(l){return a.has(l)||a.set(l,i(l)),a.get(l)},levelFor:l=>Math.max(r,s(l))}}),scale:t.scale,R:t.R,fine:Math.max(r,t.fine)}}function Ag(n,t,[e,i,r]){let s=n.attributes.position.array,o=t.attributes.position.array,a=n.attributes.uv.array,l=t.attributes.uv.array,c=s[0]-o[0]*e,u=s[1]-o[1]*i,h=s[2]-o[2]*r,d=1e-4*Math.max(e,i,r)+1e-6,f=(p,x)=>Math.abs(p-x)<=d;for(let p=0;p<s.length;p+=3)if(!f(s[p],o[p]*e+c)||!f(s[p+1],o[p+1]*i+u)||!f(s[p+2],o[p+2]*r+h))return null;return a.every((p,x)=>Math.abs(p-l[x])<=1e-5)?new A(c,u,h):null}function AT(n,{unit:t,scale:e,R:i,fine:r}){let s=Ag(n,t.plain,e);if(!s)return n;let o=new ce().makeScale(...e).setPosition(s),a=new kt().copy(t.at(r)).applyMatrix4(o);return a.userData={lod:{R:i,center:s,withSegments(l){let c=t.levelFor(l);return c<r?{geo:t.at(c),matrix:o}:null}}},a}var RT=[1,1,1],CT=ws();function IT(n){let{width:t,height:e,depth:i}=n.parameters,r=CT([t,e,i].join(),()=>({plain:new Xt(t,e,i),round:Mg(t,e,i)})),s=r.round&&Ag(n,r.plain,RT),o=s?new kt().copy(r.round):n;return s?.lengthSq()>0&&o.translate(s.x,s.y,s.z),o.userData={box:[t,e,i]},o}var wd=new WeakMap;function Rg(n){if(!n.parameters||n.userData.exact)return n;if(wd.has(n))return wd.get(n);let{shared:t}=n.userData,e=wg(n),i=e?AT(n,e):n.type==="BoxGeometry"?IT(n):n;return t&&(i.userData.shared=!0),wd.set(n,i),i}function U(n,t,e=0,i=0,r=0,s){let o=new oe(Rg(n),t);return o.position.set(e,i,r),s&&s.add(o),o}function st(n=0,t=0,e=0,i){let r=new me;return r.position.set(n,t,e),i&&i.add(r),r}function ja(n,t=.3){let e=new zn,i=n.length,r=([s,o],[a,l])=>[s+(a-s)*t,o+(l-o)*t];return n.forEach((s,o)=>{let a=r(s,n[(o+i-1)%i]),l=r(s,n[(o+1)%i]);o?e.lineTo(...a):e.moveTo(...a),e.quadraticCurveTo(...s,...l)}),e.closePath(),e}function PT(n){let t=new Int32Array(n.count),e=new Map,i=s=>Math.round(s*1e3),r=0;for(let s=0;s<t.length;s++){let o=i(n.getX(s))*4194304+i(n.getY(s)),a=i(n.getZ(s)),l=e.get(o);l||e.set(o,l=new Map),l.has(a)||l.set(a,r++),t[s]=l.get(a)}return{ids:t,n:r}}function Ur(n){let{position:t}=n.attributes,{ids:e,n:i}=PT(t),r=new Float64Array(i*3),s=new A,o=new A,a=new A;for(let c=0;c<e.length;c+=3){s.fromBufferAttribute(t,c),o.fromBufferAttribute(t,c+1).sub(s),a.fromBufferAttribute(t,c+2).sub(s),o.cross(a);for(let u=0;u<3;u++){let h=e[c+u]*3;r[h]+=o.x,r[h+1]+=o.y,r[h+2]+=o.z}}let l=new Float32Array(e.length*3);return e.forEach((c,u)=>{let h=r[c*3],d=r[c*3+1],f=r[c*3+2],p=Math.hypot(h,d,f)||1;l[u*3]=h/p,l[u*3+1]=d/p,l[u*3+2]=f/p}),n.setAttribute("normal",new Te(l,3)),n}var Gu=700,Bu=140,Ad={uTime:{value:0},uAmp:{value:0},uCell:{value:Gu/Bu}};function Cg(n,t,e){Ad.uAmp.value=e;let i=new De(Gu,Gu,Bu,Bu);i.rotateX(-Math.PI/2);let r=new nr({color:16777215,shininess:50,specular:16777215}),s={uTime:Ad.uTime,uDeep:{value:new It(n)},uLight:{value:new It(t)}};r.onBeforeCompile=a=>{Object.assign(a.uniforms,s),a.vertexShader=`uniform float uTime; varying float vH; varying vec2 vW;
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
        diffuseColor.rgb = mix(uDeep, uLight, clamp(0.45 + vH/${(e*3).toFixed(2)} + (n-0.5)*0.22, 0.0, 1.0));`)},r.customProgramCacheKey=()=>"water1";let o=new oe(i,r);return o.receiveShadow=!0,o.userData={cell:Gu/Bu,uniforms:s,mat:r},o}var LT=()=>$t("foam",()=>{let n=new bn({color:15924223,transparent:!0,opacity:.85,side:ye});return n.onBeforeCompile=t=>{Object.assign(t.uniforms,Ad),t.vertexShader=`uniform float uTime; uniform float uAmp; uniform float uCell;
float wvH(vec2 p) { return uAmp * (sin(p.x*0.35 + p.y*0.22 + uTime*1.3) + 0.6*sin(p.y*0.55 - p.x*0.18 + uTime*0.9) + 0.4*sin(p.x*0.9 + p.y*1.1 + uTime*1.9)); }
float wvSurf(vec2 p) {
  vec2 c = floor(p / uCell), f = p / uCell - c, a = c * uCell;
  float ha = wvH(a), hb = wvH(a + vec2(0., uCell)), hc = wvH(a + vec2(uCell)), hd = wvH(a + vec2(uCell, 0.));
  return f.x + f.y <= 1. ? ha + f.x * (hd - ha) + f.y * (hb - ha) : hc + (1. - f.x) * (hb - hc) + (1. - f.y) * (hd - hc);
}
`+t.vertexShader.replace("#include <project_vertex>",`vec4 wpF = modelMatrix * vec4(transformed, 1.0);
        wpF.y += wvSurf(wpF.xz) - 0.47;
        vec4 mvPosition = viewMatrix * wpF;
        gl_Position = projectionMatrix * mvPosition;`)},n.customProgramCacheKey=()=>"foam1",n.userData.shared=!0,n});function _n(n,t,e,i,r=.55){let s=new er(e,e+Math.min(e*.35,1.1),Math.max(14,Math.round(e*3)),1),o=s.attributes.position;for(let l=0;l<o.count;l++){let c=1+Math.sin(l*7.3)*.15;o.setXY(l,o.getX(l)*c,o.getY(l)*c)}let a=U(s,LT(),n,r,t,i);return a.rotation.x=-Math.PI/2,a.frustumCulled=!1,a.userData.noCast=!0,a}var NT=3200,Be={w:1,h:1,aspect:1},Cd=document.getElementById("canvas");function Ig(){Be.w=Math.max(1,Math.round(Math.min(Cd.clientWidth*devicePixelRatio,NT))),Be.h=Math.max(1,Math.round(Be.w*Cd.clientHeight/Math.max(1,Cd.clientWidth))),Be.aspect=Be.w/Be.h}Ig();var wn=new Nu({canvas:document.getElementById("canvas"),antialias:!1,powerPreference:"high-performance"});wn.setPixelRatio(1);wn.setSize(Be.w,Be.h,!1);wn.shadowMap.enabled=!0;wn.shadowMap.type=_s;wn.shadowMap.autoUpdate=!1;var be=new os,Xe=new kn(70,Be.aspect,.1,1200);be.add(Xe);var Qa={half:32,ahead:18},an=new Oa(16773590,2.4);an.castShadow=!0;an.shadow.bias=-.0015;{let n=an.shadow.camera;n.left=n.bottom=-Qa.half,n.right=n.top=Qa.half,n.near=10,n.far=220}be.add(an,an.target);var Pg=[],ku=n=>Pg.push(n);addEventListener("resize",()=>{let{w:n,h:t}=Be;if(Ig(),!(Be.w===n&&Be.h===t)){wn.setSize(Be.w,Be.h,!1),Xe.aspect=Be.aspect,Xe.updateProjectionMatrix();for(let e of Pg)e(Be)}});var Di=xg(4165606,15135999,10472949),lr=new Da(14676479,4876906,1.25),Lg=lr.color.clone(),Ng=lr.groundColor.clone(),cr=new A(-.6,1,-.35).normalize(),As=Cg(1007498,4174543,.45);be.fog=new da(14282492,50,280);be.add(Di,lr,As);var Kt={};ry(Kt,{B:()=>Ce,M:()=>K,T:()=>At,TX:()=>Ut,bake:()=>zu,bakeGen:()=>tl,boxG:()=>Je,ctex:()=>Ht,finish:()=>Rs,free:()=>bo,getSeed:()=>Ou,group:()=>st,hardBoxG:()=>$e,hex:()=>Vn,memo:()=>$t,mergeLeaves:()=>Vu,mesh:()=>U,noise:()=>Ye,own:()=>Dr,pick:()=>Dn,rnd:()=>ae,rndInt:()=>ie,roundShape:()=>ja,rr:()=>de,setSeed:()=>Ja,setShadows:()=>Mi,shade:()=>ST,smoothNormals:()=>Ur,soften:()=>ar,withVertexColors:()=>Id});var Dg=new WeakMap,Ug=n=>n&&typeof n=="object"?Object.entries(n).map(([t,e])=>t+"="+(e?.isTexture?e.uuid:e?.isColor?e.getHexString():Ug(e))).join(","):String(n);function Og(n){let t=new Map;return function e(i,r={}){let s=i+Ug(r),o=t.get(s);return o||(o=new n({color:i,...r}),o.userData.shared=!0,Dg.set(o,{make:e,o:r}),t.set(s,o)),o}}var K=Og(gs),Ce=Og(bn),At=(n,t={})=>K(16777215,{map:n,...t});function Id(n){let t=Dg.get(n);return!t||n.transparent?null:t.make(16777215,{...t.o,vertexColors:!0})}function Mi(n){n.traverse(t=>{t.isMesh&&(t.castShadow=!t.userData.noCast,t.receiveShadow=!0)})}function bo(n){n.traverse(t=>{t.geometry&&!t.geometry.userData.shared&&t.geometry.dispose(),t.material&&!t.material.userData.shared&&t.material.dispose()})}var Fg=3e4,DT=new Qt;function*Pd(n,t){let e=0,i=0;for(let{geo:f}of n){let p=f.attributes.position.count;e+=p,i+=f.index?f.index.count:p}let r=new Float32Array(e*3),s=new Float32Array(e*3),o=new Float32Array(e*2),a=t?new Float32Array(e*3):null,l=e>65535?new Uint32Array(i):new Uint16Array(i),c=0,u=0,h=Fg;for(let{geo:f,matrix:p,color:x}of n){let{position:m,normal:g,uv:_,color:M}=f.attributes,v=m.count,w=p.elements,S=DT.getNormalMatrix(p).elements;for(let C=0;C<v;C++){--h<0&&(h=Fg,yield);let R=m.getX(C),P=m.getY(C),D=m.getZ(C),G=(c+C)*3;r[G]=w[0]*R+w[4]*P+w[8]*D+w[12],r[G+1]=w[1]*R+w[5]*P+w[9]*D+w[13],r[G+2]=w[2]*R+w[6]*P+w[10]*D+w[14];let L=g.getX(C),B=g.getY(C),X=g.getZ(C),k=S[0]*L+S[3]*B+S[6]*X,it=S[1]*L+S[4]*B+S[7]*X,W=S[2]*L+S[5]*B+S[8]*X,J=Math.hypot(k,it,W)||1;s[G]=k/J,s[G+1]=it/J,s[G+2]=W/J,_&&(o[(c+C)*2]=_.getX(C),o[(c+C)*2+1]=_.getY(C)),a&&(a[G]=(M?M.getX(C):1)*(x?x.r:1),a[G+1]=(M?M.getY(C):1)*(x?x.g:1),a[G+2]=(M?M.getZ(C):1)*(x?x.b:1))}let y=f.index?.array,E=y?f.index.count:v;for(let C=0;C<E;C++)l[u+C]=c+(y?y[C]:C);u+=E,c+=v}let d=new kt;return d.setAttribute("position",new Te(r,3)),d.setAttribute("normal",new Te(s,3)),d.setAttribute("uv",new Te(o,2)),a&&d.setAttribute("color",new Te(a,3)),d.setIndex(new Te(l,1)),d.computeBoundingSphere(),d}function Rs(n){let t;do t=n.next();while(!t.done);return t.value}function Bg(n,t,e,i,r){let s=Id(t.material),o=s??t.material,a=o.uuid+r;n.has(a)||n.set(a,{mat:o,meshes:[],parts:[]});let l=n.get(a);l.meshes.push(t),l.parts.push({geo:e,matrix:i,color:s&&t.material.color})}var UT=7.5,Gg=[.5,22],OT=2300,FT=.8,GT=.5,Hu=new A;function BT({lod:n},t,e){if(!n)return null;Hu.copy(n.center).applyMatrix4(t);let i=n.R*t.getMaxScaleOnAxis(),r=Math.max(0,Math.abs(Hu.x)-UT),s=Math.max(0,Hu.y-Gg[1],Gg[0]-Hu.y),o=Math.max(Math.hypot(r,s),e?r/GT:0)-i;return o<=1?null:n.withSegments(Math.PI*Math.sqrt(i*OT/(2*FT*o)))}var zu=(n,t)=>Rs(tl(n,t));function*tl(n,{lod:t}={}){n.updateMatrixWorld(!0),yield;let e=n.matrixWorld.clone().invert(),i=[],r=new Map,s=new me;s.position.copy(n.position),n.traverse(o=>i.push(o)),yield;for(let o=0;o<i.length;o++){o%16===15&&(yield);let a=i[o];if(a.isMesh){let l=new ce().multiplyMatrices(e,a.matrixWorld),c=t&&BT(a.geometry.userData,l,t.side);c?.matrix&&l.multiply(c.matrix),Bg(r,a,c?c.geo:a.geometry,l,a.userData.noCast?"noCast":"")}}for(let{mat:o,meshes:a,parts:l}of r.values()){yield;let c=new oe(yield*Pd(l,o.vertexColors),o);c.castShadow=!a[0].userData.noCast,c.receiveShadow=!0,s.add(c)}for(let o of i){if(o.isMesh||!o.material)continue;let a=o.clone();a.matrix.multiplyMatrices(e,o.matrixWorld).decompose(a.position,a.quaternion,a.scale),s.add(a)}return s}function kT(n,t){let e=[];n.traverse(i=>{i!==n&&!i.isMesh&&i.children.length&&e.push(i)});for(let i of e.reverse()){if(t.has(i)||!i.visible||i.children.some(s=>!s.isMesh||s.children.length))continue;let{parent:r}=i;i.updateMatrix();for(let s of[...i.children])s.matrixAutoUpdate&&s.updateMatrix(),s.matrix.premultiply(i.matrix),s.matrixAutoUpdate=!1,r.add(s);r.remove(i)}}function Vu(n,t,{flat:e}={}){let i=new Set(t),r=[];e&&kT(n,i),n.traverse(s=>{s.children.length&&r.push(s)});for(let s of r){let o=new Map;for(let a of s.children)!a.isMesh||a.isSkinnedMesh||a.children.length||i.has(a)||a.userData.keep||!a.visible||a.material.transparent||(a.matrixAutoUpdate&&a.updateMatrix(),Bg(o,a,a.geometry,a.matrix,[a.castShadow,a.receiveShadow,!!a.userData.noCast].join()));for(let{mat:a,meshes:l,parts:c}of o.values()){if(l.length<2)continue;let[u]=l,h=new oe(Rs(Pd(c,a.vertexColors)),a);h.castShadow=u.castShadow,h.receiveShadow=u.receiveShadow,h.userData.noCast=u.userData.noCast;let d=s.children.indexOf(u);s.remove(...l),s.add(h),s.children.splice(d,0,s.children.pop())}}}var{rr:Or}=Kt,HT=[[-160,90,-520,70],[90,125,-580,95],[260,80,-500,60],[-20,165,-640,80],[-330,110,-560,75]],ur=new me,To=new me;be.add(ur,To);var zT=K(7309978,{fog:!1}),VT=K(4020830,{fog:!1});function WT(n){let t=-420+n*60+Or(-15,15),e=Or(25,55),i=-430+Or(-30,30);U(new Kn(e,1),zT,t,-e*.15,i,ur).scale.y=Or(.18,.32);for(let r=0;r<5;r++){let s=new tn(Or(2,3.5),Or(8,14),5);U(s,VT,t+Or(-e*.6,e*.6),e*.1+4,i+Or(-8,8),ur)}}for(let n=0;n<14;n++)WT(n);for(let[n,t,e,i]of HT)To.add(_g(n,t,e,i,["#eef6ff","#b8c8dc"]));var qe=1.2;function XT(n,t,e,i,r,s,o=.02){let a=Math.abs(e-t),l=i-r,c=new De(a,l);c.rotateX(-Math.PI/2);let u=c.attributes.uv;for(let h=0;h<u.count;h++)u.setXY(h,u.getX(h)*a/5,u.getY(h)*l/5);U(c,At(s),(t+e)/2,qe+o,(i+r)/2,n).userData.noCast=!0}var Wu=(n,t,e,i)=>XT(n,-160,160,t,e,i,0);var kg=()=>({gaps:[],calm:[]});function*el(n,t){let e=Ou();Ja(n),yield*t,Ja(e)}var hr={corridorX:6,ceiling:14.5,gravity:-27,flap:10,maxFall:-18,gullR:.42,speedMin:17,speedMax:27,speedCap:31,spacingMax:30,spacingMin:18,rampLen:5450},wo=150,Hg=1e5,Xu=.95,fr=1.35,Un={x:-.35,y:fr+.13+.33};var Jn=[{id:"harbor",floor:"sea",env:"sea",tod:"harbor",season:"summer",seq:["harbor"],weather:["clear"]},{id:"forest",floor:"land",env:"forest",tod:"day",season:"summer",seq:["forest","forest@rail","forest@cave","forest@line"],weather:["clear","clear","cloudy","mist"]},{id:"farm",floor:"land",env:"farm",tod:"day",season:"summer",seq:["farm","farm","farm@field","farm@field"],weather:["clear","cloudy"],leaves:!0},{id:"desert",floor:"land",env:"desert",tod:"day",season:"summer",seq:["desert","desert","desert"],weather:["clear"]},{id:"rainforest",floor:"land",env:"rainforest",tod:"morning",season:"summer",seq:["rainforest","rainforest","rainforest"],weather:["mist","cloudy","rain"]},{id:"fell",floor:"land",env:"fell",tod:"blue",season:"winter",seq:["fell@jump","fell@lake","fell@sami","fell@jump"],weather:["snow"]},{id:"cave",floor:"land",env:"cave",tod:"cave",season:"winter",seq:["cave","cave@crystal","cave","cave@lake","cave@crystal"],weather:["clear"]}];Jn.forEach((n,t)=>{n.i=t});var Ld=Object.fromEntries(Jn.map(n=>[n.id,n]));var zg=n=>Jn[(n+Jn.length-1)%Jn.length],Nd={"harbor>forest":"sea2forest","forest>farm":"barn","farm>desert":"canyon","desert>rainforest":"waterfall","rainforest>fell":"cleft","fell>cave":"cavemouth","cave>harbor":"caveout"};var PP=new ce,LP=new Mn,NP=new oi,DP=new A,UP=new A,OP=new Qt,FP=new A(0,1,0);var Vg=7;function Cs(n,t,e,i,r,s){let o=t*.37+i*.11,a=i*.29-t*.07,l=(t+i)*.13,c=d=>{let f=new Kn(n,d),{position:p,uv:x}=f.attributes;for(let m=0;m<p.count;m++){let g=p.getX(m)/n,_=p.getY(m)/n,M=p.getZ(m)/n,v=.97+.09*Math.sin(2.1*g+1.3*_+o)*Math.cos(1.7*M-1.1*g+a)+.05*Math.sin(3.7*_+2.9*M+l)+.025*Math.sin(5.3*g-4.1*M+2*o);p.setXYZ(m,p.getX(m)*v,p.getY(m)*v,p.getZ(m)*v),x.setXY(m,x.getX(m)*n/3,x.getY(m)*n/6)}return Ur(f)},u=c(Vg);u.userData.lod={R:n*1.12,center:new A,withSegments(d){let f=Math.max(3,Math.ceil(d/5.7)-1);return f<Vg?{geo:c(f)}:null}};let h=U(u,At(Ut.granite(s.color)),t,e,i,r);return h.scale.y=s.sy??.5,h.rotation.y=ae()*6,s.foam!==!1&&e<2&&_n(t,i,n*.88,r),h}var qT=new A,YT=new A,KT=new A;function il(n,t,e,i=At(Ut.grass())){let{position:r,normal:s,uv:o}=n.geometry.attributes,a=n.scale.y,l={p:[],n:[],uv:[]},c={p:[],n:[],uv:[]};for(let x=0;x<r.count;x+=3){let m=qT.fromBufferAttribute(r,x),g=YT.fromBufferAttribute(r,x+1),_=KT.fromBufferAttribute(r,x+2),M=n.position.y+(m.y+g.y+_.y)/3*a;g.sub(m),_.sub(m);let v=g.y*_.z-g.z*_.y,w=(g.z*_.x-g.x*_.z)/a,S=g.x*_.y-g.y*_.x,y=w/Math.hypot(v,w,S)>t&&M>e?c:l;for(let E=x;E<x+3;E++)y.p.push(r.getX(E),r.getY(E),r.getZ(E)),y.n.push(s.getX(E),s.getY(E),s.getZ(E)),y.uv.push(o.getX(E),o.getY(E))}if(!c.p.length)return;let u=x=>new kt().setAttribute("position",new vt(x.p,3)).setAttribute("normal",new vt(x.n,3)).setAttribute("uv",new vt(x.uv,2));n.geometry.dispose(),n.geometry=u(l);let{x:h,y:d,z:f}=n.position,p=U(u(c),i,h,d,f,n.parent);p.rotation.copy(n.rotation),p.scale.copy(n.scale)}function Dd(n,t,e,i,r){let s=U(new Kn(n,1),At(Ut.grass()),t,e,i,r);return s.scale.y=.25,s}function rl(n,t,e,i,r,s=2381114){let o=st(n,t,e,r);o.scale.setScalar(i),o.rotation.y=ae()*6,U(new Yt(.25,.4,4,5),At(Ut.bark()),0,2,0,o);let a=At(Ut.needles(s));return[[3.2,4,3],[2.6,3.6,5.2],[2,3.2,7.2],[1.3,2.6,9],[.7,2,10.5]].forEach(([l,c,u])=>{let h=U(new tn(l,c,7),a,de(-.15,.15),u,de(-.15,.15),o);h.rotation.y=ae()*3}),o}function Wg(n,t,e,i,r){let s=st(n,t,e,r);s.scale.setScalar(i),U(new Yt(.2,.3,6,5),At(Ut.birch()),0,3,0,s);let o=At(Ut.needles(6265402));return[[0,7,0,2.4],[1.2,6,.5,1.8],[-1.1,6.3,-.4,1.9],[.2,8.4,.3,1.6]].forEach(([a,l,c,u])=>U(new Kn(u,0),o,a,l,c,s)),s}function Xg(n,t,e,i,r,s){let o=st(n,t,e,r);o.scale.setScalar(i),o.rotation.y=ae()*6;let a=At(Ut.bark());U(new Yt(.3,.5,6,6),a,0,3,0,o);for(let f=0;f<3;f++){let p=f*2.1+de(-.3,.3),x=de(.6,.8);U(new Yt(.1,.22,3,5),a,Math.cos(p)*.8,6.6,Math.sin(p)*.8,o).rotation.set(Math.sin(p)*x,0,-Math.cos(p)*x)}let[l,c,u]=Vn(s),h=At(Ut.needles(s)),d=At(Ut.needles(l*.78<<16|c*.8<<8|u*.75));U(new Kn(2.9,1),d,0,8.6,0,o);for(let f=0;f<6;f++){let p=f*1.05+de(-.25,.25),x=de(1.8,2.4);U(new Kn(de(1.6,2.1),1),f%2?h:d,Math.cos(p)*x,de(7.6,9),Math.sin(p)*x,o)}for(let f=0;f<3;f++){let p=f*2.1+de(0,1);U(new Kn(de(1.5,1.9),1),h,Math.cos(p)*1.1,de(10,10.8),Math.sin(p)*1.1,o)}return o}var{rr:KP,rnd:ZP,pick:JP}=Kt;var{rr:iL,rnd:rL}=Kt;var{rr:cL,rnd:uL,pick:hL}=Kt;var fL=new A(0,1,0);var{rr:IL,rnd:PL}=Kt;var LL=new A(0,1,0);var t2=6.6,e2={y:qe+20.5,hits:(n,t,e)=>Math.abs(n)-e<t2&&t<e2.y};var{rr:HL,rnd:zL}=Kt;var Fr={z:-38,len:66,rx:8.4,spring:2.2,ry:6.4,top:23},VL=Fr.z,WL=Fr.z-Fr.len;var XL=Math.ceil(Fr.len/1.1)+1;var{rr:jL,rnd:QL}=Kt,Fd={z:-75,height:14.2},tN=qe+Fd.height;var s2={"masen.flaps":"100000","masen.look":'{"hair":"quiff","color":"brown","glasses":"none","neck":"none","suit":"none"}'},Ku=n=>s2[n]??null,Zu=n=>Number(Ku(n)),Ju=n=>JSON.parse(Ku(n));var ke={phase:"title",paused:!1,time:0,score:0,best:Zu("masen.best",Hg),region:Jn[0],startZ:0,nextZ:-70,takeT:0,deadT:0,caught:null,warned:!1,keySteer:0,flash:0,shake:0,hitStop:0,slowT:0};var re={x:Un.x,y:Un.y,z:0,vx:0,vy:0,targetX:Un.x,flapT:1,spin:0,onGround:!1};function Gr(n,t,e,i,r,s,o,a=0){let l=U(new De(e,i),At(t),r,s,o,n);return l.rotation.y=a,l}function ol(n,t,e,i,r){let s=(l,c)=>new rt(l,c),o=new tr(new zn([s(-n/2,0),s(n/2,0),s(0,t)]),{depth:e,bevelEnabled:!1});o.translate(0,0,-e/2);let a=o.attributes.uv;for(let l=0;l<a.count;l++){let c=a.getX(l),u=a.getY(l);r?r.lying?a.setXY(l,u/r.unit,(c+n/2)/r.unit):a.setXY(l,(c+n/2)/r.unit,(u+r.h)/r.unit):a.setXY(l,c/2,u/2)}return new oe(o,i)}var sl=.25,o2=.45;function a2(n,t,e,i){let r=Math.atan2(e,n/2);return{w:n,top:t,hgt:e,d:i,angle:r,cos:Math.cos(r),sin:Math.sin(r),x:n/4+.05,y:t+e/2+.15,half:(Math.hypot(e,n/2)+.5)/2,depth:i+2*o2}}function l2(n,{angle:t,cos:e,sin:i,x:r,y:s,half:o,depth:a},l,c,u){let h=(r+sl/2*i)/e,d=(o-h)/2;U(u(o+h,sl,a,2),c,l*(r+e*d),s-i*d,0,n).rotation.z=-l*t}function c2(n,{angle:t,cos:e,sin:i,x:r,y:s,half:o,depth:a},l){for(let p of[-1,1]){let x=o+.004,m=$e(.008,sl,a+.016);U(m,l,p*(r+e*x),s-i*x,0,n).rotation.z=-p*t}let c=(p,x,m)=>new rt(p*(r+x*e+m*i),s-x*i+m*e),u=p=>{let x=c(1,0,p);return new rt(0,x.y+x.x*i/e)},h=sl/2,d=[u(h),c(1,o,h),c(1,o,-h),u(-h),c(-1,o,-h),c(-1,o,h)],f=new ms(new zn(d));for(let p of[-1,1])U(f,l,0,0,p*(a/2+.006),n).rotation.y=p<0?Math.PI:0}var u2=()=>$t("roofShadow",()=>{let n=Ht(4,64,t=>{let e=t.createLinearGradient(0,0,0,64);e.addColorStop(0,"rgba(0,0,0,.3)"),e.addColorStop(.45,"rgba(0,0,0,.17)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,4,64)});return n.wrapS=n.wrapT=ri,Ce(0,{map:n,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})});function h2(n,{w:t,top:e,hgt:i,d:r,angle:s,cos:o,sin:a},l){let c=e+i/2+.15-sl/2/o,u=(h,d,f,p,x)=>{let m=U(new De(h,d),u2(),f,p,x,n);return m.userData.noCast=!0,m};for(let h of[-1,1])u(t/2/o,1.1,l*(t/4-a*.55),c-.55*o,h*(r/2+.006)).rotation.set(0,h<0?Math.PI:0,-l*s*h);u(r,1,l*(t/2+.006),e-.48,0).rotation.y=l*Math.PI/2}function al(n,t,e,i,r,s,{close:o=!1,trim:a=null}={}){let l=a2(t,e,i,r);for(let c of[-1,1])l2(n,l,c,s,o?$e:Je),o&&h2(n,l,c);if(a)c2(n,l,a);else{let{depth:c}=l,u=o?$e(.35,.35,c):new Xt(.35,.35,c);U(u,s,0,e+i+.15,0,n)}}function f2(n,t,e,i,r){let s=st(t,e,i,n),o=new De(3,1.9,4,1),a=o.attributes.position;U(new Yt(.1,.14,r,5),K(16053492),0,r/2,0,s),U(new jt(.2,5,3),K(16765471),0,r+.1,0,s);for(let l=0;l<a.count;l++)a.setZ(l,Math.sin(a.getX(l)*2)*.25);U(o,At(Ut.flag(),{side:ye}),1.55,r-1,0,s)}function Bd(n,t,e,i,r,s,{s:o=1,tiles:a=!1,flag:l=!1}={}){let c=st(n,t,e,s),u=8,h=5,d=6,f=2.8,p=At(Ut.boards(r,.4));c.rotation.y=i,c.scale.setScalar(o),U(Je(u,h,d,2.2),p,0,h/2,0,c);let x=ol(d,f,u,p);x.rotation.y=Math.PI/2,x.position.y=h,c.add(x);let m=st(0,0,0,c);m.rotation.y=Math.PI/2,al(m,d,h,f,u,At(a?Ut.tiles():Ut.roof()));for(let g of[-1,1])for(let _ of[-1,1])U(new Xt(.3,h,.3),K(16052454),g*u/2,h/2,_*d/2,c);for(let g of[-2.6,0,2.6])Gr(c,Ut.window(),1.2,1.4,g,2.8,d/2+.02);U(new Xt(.8,2.2,.8),At(Ut.tiles()),2,h+2.4,0,c),l&&f2(c,-6,0,2,9)}function Jg(n,t,e,i){let r=st(n,t,e,i),s=K(2763312);U(new Yt(1.4,2.2,13,8),At(Ut.stripes("#e02a1e","#ffffff",6)),0,6.5,0,r),U(new Yt(1.9,1.9,.3,8),s,0,13.1,0,r),U(new Yt(1.2,1.2,1.8,8),Ce(16774048),0,14.1,0,r),U(new tn(1.6,1.6,8),s,0,15.8,0,r)}var{sin:ll,cos:Hd,abs:$g,max:Is,min:jg,hypot:Qg,PI:Ao}=Math,p2=[-1,1];function zd(n,t){let e=new kt;return e.setAttribute("position",new vt(n,3)),e.setAttribute("uv",new vt(t,2)),e}function Vd(n,t,e,i){let o=(x,m,g)=>{let _=(x/30)**1.5,M=_<.35?i+(1-i)*ll(_/.35*Ao/2):1,v=m/12*Ao/2,w=1-Hd(v)**.8,S=Is(0,1-_/.2);return{p:[g*(n/2)*M*ll(v)**.8,-t/2+t*w+.3*S*S*w,-e/2+_*e],uv:[g>0?1-_:_,w]}},a=[],l=[],c=(...x)=>{for(let m of x)a.push(...m.p),l.push(...m.uv)};for(let x of p2)for(let m=0;m<30;m++)for(let g=0;g<12;g++){let _=o(m,g,x),M=o(m+1,g,x),v=o(m+1,g+1,x),w=o(m,g+1,x);x>0?(c(_,v,M),c(_,w,v)):(c(_,M,v),c(_,v,w))}let u=zd(a,l);Ur(u);let h=[...u.attributes.normal.array];u.dispose();let d=(x,m,g)=>{let _=new A(...m.p).sub(new A(...x.p)).cross(new A(...g.p).sub(new A(...x.p))).normalize();c(x,m,g);for(let M=0;M<3;M++)h.push(_.x,_.y,_.z)},f=(x,m)=>({p:o(x,12,m).p,uv:[(x/30)**1.5,.5]});for(let x=0;x<30;x++)d(f(x,-1),f(x+1,-1),f(x+1,1)),d(f(x,-1),f(x+1,1),f(x,1));for(let x of[0,30]){let m=[];for(let _=12;_>=0;_--)m.push(o(x,_,-1));for(let _=1;_<=12;_++)m.push(o(x,_,1));for(let _ of m)_.uv[0]=_.p[0]/n+.5;let g={p:[0,m.reduce((_,M)=>_+M.p[1],0)/m.length,m[0].p[2]],uv:[.5,.5]};m.forEach((_,M)=>{let v=m[(M+1)%m.length];x?d(g,_,v):d(g,v,_)})}let p=zd(a,l);return p.setAttribute("normal",new vt(h,3)),p}function $u(n){let t=[],e=[],i=[];n(t,e,i);let r=zd(t,e);return r.setIndex(i),r.computeVertexNormals(),r}function kd(n,t,e,i,r){let s=n.length/3,o=[0,1,2].map(a=>i.reduce((l,c)=>l+c[a]/i.length,0));for(let a of[o,...i])n.push(...a),t.push(a[0],a[1]);for(let a=1;a<i.length;a++)r?e.push(s,s+a+1,s+a):e.push(s,s+a,s+a+1)}function tx(n,t,e,i){let r=n.length/3;for(let s of i)n.push(...s),t.push(s[0]+s[2],s[1]);e.push(r,r+1,r+2,r,r+2,r+3)}var m2=.64;function ex({W:n,H:t,L:e,wall:i,keel:r}){let a=S=>S<.55?n/2*(.78+.22*ll(S/.55*Ao/2)):n/2*Is(.02,Hd((S-.55)/.45*Ao/2)**.8),l=S=>S>.6?r+t*.4*((S-.6)/.4)**1.5:r+(S<.12?t*.06*(1-S/.12):0),c=S=>r+t+.3*t*Is(0,(S-.6)/.4)**2,u=S=>e/2-S*e,h=S=>Math.sign(S)*$g(S)**.6666666666666666,d=(S,y)=>{let E=Is(.004,a(S)-y),C=c(S),R=jg(C-.01,y?Is(l(S)+y,r+.42*t,m2):l(S));return Array.from({length:13},(P,D)=>{let G=Ao+D/12*Ao;return[E*h(Hd(G)),C+(C-R)*h(ll(G)),u(S)]})},f=i/e,p=1-2.5*i/e,x=[],m=[];for(let S=0;S<=18;S++)x.push(d(S/18,0)),m.push(d(f+(p-f)*S/18,i));let g=S=>$u((y,E,C)=>{for(let R of S){let P=0;R.forEach((D,G)=>{G&&(P+=Qg(D[0]-R[G-1][0],D[1]-R[G-1][1])),y.push(...D),E.push(D[2],P*1.6)})}for(let R=0;R<18;R++)for(let P=0;P<12;P++){let D=R*13+P,G=D+12+1;C.push(D,G,D+1,D+1,G,G+1)}}),_=0,M=18,v=0,w=12;return{outer:g(x),inner:g(m),rim:$u((...S)=>{for(let y of[v,w])for(let E=0;E<18;E++)tx(...S,[x[E][y],x[E+1][y],m[E+1][y],m[E][y]]);for(let y of[_,M])tx(...S,[x[y][v],x[y][w],m[y][w],m[y][v]])}),caps:$u((...S)=>{kd(...S,x[_],!1),kd(...S,m[_],!0),kd(...S,m[M],!1)}),foam:(S,y,E)=>$u((C,R,P)=>{let D=[];for(let G=0;G<=18;G++)D.push([a(G/18)*.97,u(G/18)]);for(let G=18;G>=0;G--)D.push([-a(G/18)*.97,u(G/18)]);D.push(D[0]),D.forEach(([G,L],B)=>{let[X,k]=D[Is(0,B-1)],[it,W]=D[jg(D.length-1,B+1)],J=Qg(it-X,W-k),Q=(W-k)/J,Et=-(it-X)/J,Lt=E*(1+ll(B*2.7)*.25);C.push(G+Q*y,S,L+Et*y,G+Q*Lt,S,L+Et*Lt),R.push(0,0,1,1);let Y=(B-1)*2;B&&P.push(Y,Y+2,Y+1,Y+1,Y+2,Y+3)})}),widthAt:(S,y)=>Is(0,...d(S,i).map(E=>E[1]<=y?$g(E[0]):0))}}var g2=[-1,1],cl={side:ye},dr=(n,t,e)=>new Xt(n,t,e),Ro=(n,t,e,i)=>new Yt(n,t,e,i),Ps={y:15.2,z:-.6},ix=[{y:1.5,z:-3.9},{y:1.5,z:3.9}];function nx(n,t){let e=new kt;return e.setAttribute("position",new vt(n,3)),e.setAttribute("uv",new vt(t,2)),e.computeVertexNormals(),e}function x2(n,t){let e=K(parseInt(t.slice(1),16));U(Ro(.2,.24,3.8,6),e,0,2.85,1.3,n).rotation.x=Math.PI/2;for(let{y:i,z:r}of ix){let s=Ps.y-i,o=Ps.z-r,a=Ro(.025,.025,Math.hypot(s,o),3);U(a,K(9079434),0,(Ps.y+i)/2,(Ps.z+r)/2,n).rotation.x=Math.atan2(o,s)}}function _2(n){let t=At(Ut.cloth(),cl);U(nx([0,2.6,-.5,0,14.6,-.6,0,2.6,3.5],[0,0,0,3,1,0]),t,.05,0,0,n),U(nx([0,2,-3.7,0,12.5,-.7,0,2.2,-.9],[0,0,0,2,1,0]),t,0,0,0,n);let e=new Rr({color:3355443});for(let{y:r,z:s}of ix){let o=[new A(0,Ps.y,Ps.z),new A(0,r,s)];n.add(new fo(new kt().setFromPoints(o),e))}let i=st(0,1.4,4.1,n);U(new De(1.2,.75),At(Ut.flag(),cl),0,1.4,.5,i).rotation.y=Math.PI/2,U(Ro(.04,.04,2,3),K(10066329),0,.9,0,i);for(let r of[-1,.6,2.2])U(Ro(.15,.15,.6,5),K(2771640),1.15,.9,r,n)}function ju(n,t,e=!1){let i=st(0,0,0,n);return U(Vd(2.6,1.4,8,.08),At(Ut.hull(16184298,t)),0,.7,0,i),U(Je(2.1,.12,5.8,1),At(Ut.planks(11569754)),0,1.42,.8,i),U(Je(1.4,.7,2.2,1),K(15921124),0,1.8,.4,i),U(Ro(.09,.11,14,5),K(14606046),0,8.3,Ps.z,i),U(Ro(.07,.07,4.2,4),K(13421772),0,2.6,1.4,i).rotation.x=Math.PI/2,e?x2(i,t):_2(i),_n(0,-3.7,.6,i),_n(0,0,1.6,i,.5),i}function rx(n,t,e){let i=st(0,0,0,n),r=K(2768714),s=K(15921124);if(U(Vd(2.4,1.1,6.5,.1),At(Ut.hull(16184298,t)),0,.55,0,i),U(Je(1.9,.1,4.4,1),At(Ut.planks(11569754)),0,1.06,.8,i),e){U(Je(1.8,.7,2.3,1),s,0,1.4,-1.1,i),U(dr(1.84,.28,1.4),r,0,1.45,-1,i),U(dr(1.6,.5,.06),r,0,1.95,.05,i).rotation.x=-.55,U(dr(1.5,.1,.9),s,0,1.92,.75,i);for(let o of[-.7,.7])U(dr(.06,.8,.06),s,o,1.5,1.15,i)}else U(Je(.8,.8,.7,1),s,0,1.45,-.1,i),U(dr(.8,.35,.05),r,0,2,-.35,i).rotation.x=-.5,U(Je(1.6,.35,.6,1),K(14209730),0,1.25,1.9,i);return U(dr(.5,.7,.45),K(2763310),0,1.25,3.4,i),U(dr(.16,.8,.22),K(3816e3),0,.55,3.45,i),_n(0,-3,.5,i),_n(0,0,1.4,i,.5),i}var sx=n=>1+(n-1)*.3,ox=.8,ax=n=>.1*n+.12,y2=n=>{let t=sx(n);return Math.max(ax(t)+.42*ox*t,.64)+.055};function ul(n,t,e=1){let i=st(0,0,0,n),r=sx(e),s=4.5*e,o=.9*r+.12,a=ex({W:1.8*e,H:ox*r,L:s,wall:.07*Math.sqrt(e),keel:ax(r)}),l=d=>At(Ut.planks(d),cl);U(a.outer,l(t),0,0,0,i),U(a.inner,l(11044448),0,0,0,i),U(a.rim,K(6965808,cl),0,0,0,i),U(a.caps,l(9071176),0,0,0,i);let c=y2(e)-.025,u=c+.6*(o-c);U(Je(.9*e,.05,2.6*e,1),At(Ut.planks(10123862)),0,c,.25*e,i);for(let d of[-.3*e,e]){let f=2*a.widthAt(.5-d/s,u)-.02;U(dr(f,.07*r,.32*r),K(9071176),0,u,d,i)}for(let d of g2)U(dr(.08*r,.08*r,3*e),K(13148272),d*1.3*e,o,.5*e,i).rotation.y=d*.4;_n(0,-2.6*e,.35*e,i);let h=Ce(15924223,{transparent:!0,opacity:.85,...cl});return U(a.foam(.5,.04,.3*Math.sqrt(e)),h,0,0,0,i).userData.noCast=!0,i}var{rr:fx,rnd:hl,pick:Qu}=Kt,fl=-10.5,th=2.4,Ls=fl-th/2,Co=.62,Wd={length:7,width:.8,step:7},cx=["#2456b8","#d8352a","#2f7a3a","#1d1d22","#e0a21f"],dx=[3108762,3111482,10692383,15789280];function px(n,t,e,i,r){U($e(t,.22,e,1.2),At(Ut.planks(9071176)),i,Co,r,n),U($e(t-.3,.45,e-.3),K(5131080),i,Co-.33,r,n)}function v2(n,t){let i=K(4074528);U($e(Ls- -21.5,.22,1.6,1.2),At(Ut.planks(9071176)),(Ls+-21.5)/2,Co+.1,t,n);for(let r=Ls-2;r>-21.5;r-=3)for(let s of[-.7,.7])U(new Yt(.14,.14,1.6,5),i,r,0,t+s,n)}function ux(n,t,e){let i=fl+th/2-.25;_n(fl,t,1.4,n),U(new Yt(.1,.1,1.4,6),K(16053488),i,Co+.8,e,n),U(new jt(.2,8,5),Ce(16773552),i,Co+1.6,e,n)}function S2(n,t){let{length:e,width:i}=Wd;px(n,e,i,Ls-e/2,t);for(let r of[-1,1]){let s=r*(i/2+.1);U(new Xt(.55,.2,.55),K(16053488),Ls-.15,Co+.02,t+s,n).rotation.y=Math.PI/4}_n(Ls-e,t,.5,n)}var M2={sail:{width:2.6,out:4.4,skew:.03,build:n=>ju(n,Qu(cx),!0)},motor:{width:2.4,out:3.65,skew:.03,build:n=>rx(n,Qu(cx),hl()<.6)},row:{width:1.8,out:2.75,skew:.05,build:n=>ul(n,Qu(dx))}};function hx(n,t,e){if(hl()>=.9)return;let i=hl(),{width:r,out:s,skew:o,build:a}=M2[i<.45?"sail":i<.8?"motor":"row"],l=a(n);l.position.set(Ls-s,0,t+e*(Wd.width/2+.25+r/2)),l.rotation.y=-Math.PI/2+fx(-o,o)}function*E2(n,t,e){let i=(t+e)/2;px(n,th,t-e,fl,i),v2(n,i),ux(n,t,t-.4),ux(n,e,e+.4),yield;let r=[];for(let s=t-2.5;s>e+1;s-=Wd.step)r.push(s),S2(n,s);for(let s=0;s+1<r.length;s++,yield)hx(n,r[s],-1),hx(n,r[s+1],1);for(let s=t-4;s>e+3;s-=fx(5.5,8))if(hl()<.6){let o=ul(n,Qu(dx));o.position.set(fl+th/2+1.1,0,s),o.rotation.y=hl()<.5?0:Math.PI}}var mx=(n,t,e,i)=>el(i,E2(n,t,e));function pr(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new kt;l.morphTargetsRelative=a;let c=0;for(let u=0;u<n.length;++u){let h=n[u],d=0,f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(h.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p]),f++}if(f!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0,h=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+u);u+=n[d].attributes.position.count}l.setIndex(h)}for(let u in s){let h=gx(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let x=0;x<o[u].length;++x)f.push(o[u][x][d]);let p=gx(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function gx(n){let t,e,i,r=-1,s=0;for(let c=0;c<n.length;++c){let u=n[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}let o=new t(s),a=new Te(o,e,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let h=l/e;for(let d=0,f=u.count;d<f;d++)for(let p=0;p<e;p++){let x=u.getComponent(d,p);a.setComponent(d+h,p,x)}}else o.set(u.array,l);l+=u.count*e}return r!==void 0&&(a.gpuType=r),a}function xx(n,t=Math.PI/3){let e=n.index?n.toNonIndexed():n,i=e.attributes.position,r=i.count,s;if(i.isBufferAttribute===!0&&i.itemSize===3&&i.normalized===!1)s=i.array;else{s=new Float64Array(r*3);for(let v=0;v<r;v++)s[3*v+0]=i.getX(v),s[3*v+1]=i.getY(v),s[3*v+2]=i.getZ(v)}let o=Math.cos(t),a=(1+1e-10)*100,l=r/3,c=new Float64Array(l*3);for(let v=0;v<l;v++){let w=9*v,S=s[w+0],y=s[w+1],E=s[w+2],C=s[w+3],R=s[w+4],P=s[w+5],D=s[w+6],G=s[w+7],L=s[w+8],B=D-C,X=G-R,k=L-P,it=S-C,W=y-R,J=E-P,Q=X*J-k*W,Et=k*it-B*J,Lt=B*W-X*it,Y=1/(Math.sqrt(Q*Q+Et*Et+Lt*Lt)||1);c[3*v+0]=Q*Y,c[3*v+1]=Et*Y,c[3*v+2]=Lt*Y}let u=new Int32Array(r),h=new Float64Array(r*3),d=1;for(;d<r*2;)d<<=1;let f=d-1,p=new Int32Array(d),x=0;for(let v=0;v<r;v++){let w=3*v,S=Math.trunc(s[w+0]*a),y=Math.trunc(s[w+1]*a),E=Math.trunc(s[w+2]*a),C=(Math.imul(S,73856093)^Math.imul(y,19349663)^Math.imul(E,83492791))&f;for(;;){let R=p[C];if(R===0){let D=3*x;h[D+0]=S,h[D+1]=y,h[D+2]=E,p[C]=x+1,u[v]=x++;break}let P=3*(R-1);if(h[P+0]===S&&h[P+1]===y&&h[P+2]===E){u[v]=R-1;break}C=C+1&f}}let m=new Int32Array(x+1);for(let v=0;v<r;v++)m[u[v]+1]++;for(let v=0;v<x;v++)m[v+1]+=m[v];let g=new Int32Array(r),_=m.slice(0,x);for(let v=0;v<l;v++){let w=3*v;g[_[u[w+0]]++]=v,g[_[u[w+1]]++]=v,g[_[u[w+2]]++]=v}let M=new Float32Array(r*3);for(let v=0;v<l;v++){let w=3*v,S=c[w+0],y=c[w+1],E=c[w+2];for(let C=0;C<3;C++){let R=w+C,P=u[R],D=0,G=0,L=0;for(let X=m[P],k=m[P+1];X<k;X++){let it=3*g[X],W=c[it+0],J=c[it+1],Q=c[it+2];S*W+y*J+E*Q>o&&(D+=W,G+=J,L+=Q)}let B=1/(Math.sqrt(D*D+G*G+L*L)||1);M[3*R+0]=D*B,M[3*R+1]=G*B,M[3*R+2]=L*B}}return e.setAttribute("normal",new Te(M,3,!1)),e}var{clamp:_x}=Oe,b2=Math.PI*2;function vx(n){let t=n,e=()=>(t=t*16807%2147483647)/2147483647;return{r:e,between:(i,r)=>i+(r-i)*e()}}function qd(n,t,e,i){let r=document.createElement("canvas");r.width=n,r.height=t,i(r.getContext("2d"));let s=new $i(r);return s.colorSpace=Sn,s.anisotropy=e,s}function Sx(n,t,e,i,r,s,o){n.strokeStyle=t,n.lineWidth=e,n.beginPath(),n.moveTo(i,r),n.lineTo(s,o),n.stroke()}function Br(n,t,e,i,r){n.beginPath(),n.ellipse(t,e,i,r,0,0,b2)}function T2(n,t,e,{r:i,between:r}){n.fillStyle="#857a6a",n.fillRect(0,0,t,e);for(let o=0;o<18;o++)n.fillStyle=i()<.5?"rgba(60,50,40,.12)":"rgba(255,245,230,.08)",n.fillRect(i()*t,0,r(3,14),e);for(let o=0;o<90;o++){let a=i()*t,l=i()*6,c=r(.3,1.5);n.strokeStyle=i()<.7?`rgba(50,42,34,${r(.15,.35)})`:`rgba(255,248,235,${r(.08,.18)})`,n.lineWidth=r(.5,1.2),n.beginPath(),n.moveTo(a,0);for(let u=0;u<=e;u+=8)n.lineTo(a+Math.sin(u*.03+l)*c,u);n.stroke()}for(let o=0;o<7;o++){let a=i()*t,l=i()*e,c=r(30,140),u=r(1,2);Sx(n,"rgba(25,20,16,.75)",u,a,l,a+r(-2,2),l+c)}n.fillStyle="rgba(40,30,22,.7)";for(let o=0;o<4;o++){let a=i()*t,l=i()*e;Br(n,a,l,r(2,4),r(4,7)),n.fill()}let s=n.createLinearGradient(0,0,0,e);s.addColorStop(0,"rgba(255,250,240,.06)"),s.addColorStop(1,"rgba(30,35,25,.35)"),n.fillStyle=s,n.fillRect(0,0,t,e)}function w2(n,{between:t}){n.fillStyle="#7d705e",n.fillRect(0,0,64,64),n.lineWidth=1.2;for(let e=14;e>0;e--)n.strokeStyle=e%2?"rgba(60,48,36,.45)":"rgba(255,240,215,.12)",Br(n,32+t(-.6,.6),32+t(-.6,.6),e*2.2,e*2.1),n.stroke();Sx(n,"rgba(20,16,12,.8)",1.6,32,32,60,26),n.strokeStyle="rgba(40,32,24,.7)",n.lineWidth=3,Br(n,32,32,30,30),n.stroke()}var nh=()=>$t("pileMats",()=>{let n=vx(4711),t=qd(128,256,4,i=>T2(i,128,256,n)),e=qd(64,64,4,i=>w2(i,n));return t.wrapS=e.wrapS=Yn,{side:At(t),top:At(e)}}),A2=.145,eh=.012,yx=.05,Xd=.05,R2=128,C2=[168,161,149],I2=[172,152,126],P2=[138,133,124];function L2(n,{x0:t,x1:e,y0:i,y1:r,tone:s,nails:o},{r:a,between:l}){let c=e-t,u=r-i,h=s<.55?C2:s<.8?I2:P2,d=l(-12,12),f=(m,g)=>{let[_,M,v]=[h[0]+d+m,h[1]+d+m,h[2]+d+m*.9].map(Math.trunc);return`rgba(${_},${M},${v},${g})`};n.fillStyle=f(0,1),n.fillRect(t,i,c,u),n.save(),n.beginPath(),n.rect(t,i,c,u),n.clip();let p=i+l(.15,.85)*u,x=t+l(.3,.7)*c;for(let m=1;m<=7;m++)n.strokeStyle=f(-30,l(.18,.32)),n.lineWidth=l(.6,1.2),Br(n,x,p,c*.09*m,u*.035*m*m*.5+6*m),n.stroke();for(let m=0,g=Math.round(c*.9);m<g;m++){let _=t+a()*c,M=l(.3,1.2),v=a()*6,w=l(.01,.03);n.strokeStyle=a()<.7?f(-34,l(.12,.3)):f(26,l(.08,.2)),n.lineWidth=l(.5,1),n.beginPath(),n.moveTo(_,i);for(let S=i;S<=r;S+=8)n.lineTo(_+Math.sin(S*w+v)*M,S);n.stroke()}if(a()<.35){let m=t+l(.25,.75)*c,g=i+l(.1,.9)*u,_=l(1.5,3.5);n.fillStyle=f(-60,.85),Br(n,m,g,_,_*1.5),n.fill(),n.strokeStyle=f(-40,.4),n.lineWidth=1;for(let M=1;M<4;M++)Br(n,m,g,_+M*1.6,_*1.5+M*3),n.stroke()}for(let m=0;m<4;m++)n.fillStyle=a()<.5?"rgba(40,36,30,.08)":"rgba(255,250,240,.06)",n.fillRect(t,i+a()*u,c,l(10,50));for(let[m,g]of[[i,i+14],[r,r-14]]){let _=n.createLinearGradient(0,m,0,g);_.addColorStop(0,"rgba(40,42,30,.45)"),_.addColorStop(1,"rgba(40,42,30,0)"),n.fillStyle=_,n.fillRect(t,Math.min(m,g),c,14)}n.restore(),n.fillStyle="rgba(0,0,0,.35)",n.fillRect(t,i,1.2,u),n.fillStyle="rgba(255,250,240,.12)",n.fillRect(e-1.2,i,1.2,u);for(let m of o)for(let g of[.28,.72]){if(a()<.15)continue;let _=t+g*c+l(-1.5,1.5),M=m+l(-3,3);n.fillStyle="rgba(95,60,35,.12)",Br(n,_,M,2.4,2.4),n.fill(),n.fillStyle=`rgba(30,25,22,${l(.35,.6)})`;let v=l(.7,1.05);Br(n,_,M,v,v),n.fill()}}function N2(n,t,e,{r:i}){let r=n.getImageData(0,0,t,e),{data:s}=r;for(let o=0;o<s.length;o+=4){let a=(i()-.5)*14;s[o]+=a,s[o+1]+=a,s[o+2]+=a}n.putImageData(r,0,0)}function Io(n,t,{seed:e,joists:i}){let r=vx(e*7919%2147483647),{r:s,between:o}=r,a=Math.max(1,Math.round((n+eh)/(A2+eh))),l=(n+eh)/a,c=[];for(let g=0;g<a;g++){let _=-n/2+g*l;c.push({x0:_,x1:_+(l-eh)*o(.94,1),z0:-t/2-o(0,Xd),z1:t/2+o(0,Xd),y:o(-.005,.004),tone:s()})}let u=t+2*Xd,h=g=>(g+n/2)/n,d=g=>(g+u/2)/u,f=$t(`plankDeck${n},${t},${e}`,()=>{let g=(v,w)=>Math.min(w,Math.ceil(v*R2/4)*4),_=g(n,2048),M=g(u,1024);return qd(_,M,8,v=>{v.fillStyle="#2a2520",v.fillRect(0,0,_,M);for(let{x0:w,x1:S,z0:y,z1:E,tone:C}of c){let R=i.map(P=>d(P)*M);L2(v,{x0:h(w)*_,x1:h(S)*_,y0:d(y)*M,y1:d(E)*M,tone:C,nails:R},r)}N2(v,_,M,r)})}),p=.004,x=c.map(({x0:g,x1:_,z0:M,z1:v,y:w})=>{let S=new Xt(_-g,yx,v-M).translate((g+_)/2,w-yx/2,(M+v)/2),{position:y,uv:E}=S.attributes;for(let C=0;C<y.count;C++)E.setXY(C,h(_x(y.getX(C),g+p,_-p)),1-d(_x(y.getZ(C),M+p,v-p)));return S}),m=pr(x);for(let g of x)g.dispose();return new oe(m,At(f))}var Xn=[-1,1],Kd=16052454,Wn=(n,t,e)=>new Xt(n,t,e),kr=(n,t,e,i)=>new Yt(n,t,e,i),An=6,en=7,ln=2.4;function Ex(n,t){for(let[e,i]of[[-2.6,-3],[2.6,-3],[-2.6,3],[2.6,3],[0,3],[0,-3]])U(kr(.28,.28,3.4,5),t,e,.9,i,n)}function bx(n){for(let t of[-2.6,2.6,0])_n(t,3,.45,n,.55)}function Tx(n,t,e,i,r,{i:s,door:o}){let a=st(n,0,t,r),l=4.6,c=2.6,u=en/2+.02,h=At(Ut.boards(i)),d=K(Kd);a.rotation.y=e,U(Je(An,l,en,2.2),h,0,ln+l/2,0,a);let f=ol(An,c,en,h);f.position.y=ln+l,a.add(f),al(a,An,ln+l,c,en,At(Ut.roof()));for(let m of Xn)for(let g of Xn)U(Wn(.3,l,.3),d,m*An/2,ln+l/2,g*en/2,a);Gr(a,Ut.door(o),1.9,3.2,0,ln+1.6,u),Gr(a,Ut.window(),1.1,1.1,-1.9,ln+3,u),Gr(a,Ut.window(),1.1,1.1,0,ln+l+1,u),Gr(a,Ut.window(),1.3,1.1,An/2+.02,ln+2.8,.8,Math.PI/2);let p=[15217451,16777215,16751135,15217451];for(let m=0;m<3;m++){let g=K(p[(m+s)%p.length]);U(new jt(.28,6,4),g,1.1+m*.6,ln+2.2-m%2*.4,en/2+.3,a)}let x=K(4074528);Ex(a,x),U(Je(An+.6,.35,3.2,2),At(Ut.planks(9071176)),0,ln,en/2+1.5,a);for(let m of[-2.9,2.9])U(kr(.22,.22,3,5),x,m,1,en/2+3,a);U(kr(.3,.25,.6,6),K(2763306),2.4,ln+.45,en/2+2.6,a),U(Wn(.3,.4,.3),Ce(16773552),1.3,ln+3.6,en/2+.3,a),bx(a)}function Yd(n,t,e,i){let o=ln+1.8,a=.6;Gr(n,Ut.sash(),1.3,1.8,t,o,e,i);for(let l of Xn){let c=l*(.65+a/2-.01),u=At(Ut.shutter(8820074,l>0));U(Wn(a,1.8+.1,.08),u,i?t+.04:t+c,o,i?e+c:e+.04,n).rotation.y=i}}function Mx(n,t,e,i,r,s,o,a){let l=Io(i,r,{seed:o,joists:a}),c=K(4866104),u=ln+.025;l.position.set(t,ln+.175,e),s&&(l.rotation.y=Math.PI/2),n.add(l);for(let h of a)s?U($e(.12,.2,i-.3),c,t+h,u,e,n):U($e(i-.4,.2,.12),c,t,u,e+h,n)}function wx(n,t,e,i){let r=st(n,0,t,i),s=3.8,o=3.1,a=At(Ut.lockpanel(10368550)),l=K(Kd);r.rotation.y=e,U($e(An,s,en,2.2),a,0,ln+s/2,0,r);let c=ol(An,o,en,a,{unit:2.2,lying:!0});c.position.y=ln+s,r.add(c),al(r,An,ln+s,o,en,At(Ut.tegel()),{close:!0,trim:l});for(let m of Xn)U($e(An+.3,.16,.06),l,0,ln+s,m*(en/2+.03),r);for(let m of Xn)for(let g of Xn)U($e(.3,s,.3),l,m*An/2,ln+s/2,g*en/2,r);Yd(r,-1.45,en/2+.02,0),Yd(r,An/2+.02,.6,Math.PI/2),Yd(r,1.45,en/2+.02,0);let u=nh().side,h=(m,g)=>U(kr(.22,.22,3,5),u,m,1,g,r);Ex(r,u);let d=-An/2-2.2,f=An/2+.3,p=-en/2-.5;Mx(r,(d+f)/2,en/2+1.5,f-d,3.2,!1,11,[-1.2,0,1.2]);for(let m of[-2.9,2.9])h(m,en/2+3);let x=en/2-.1;Mx(r,-An/2-1.1,(x+p)/2,x-p,2.2,!0,12,[-.75,.75]);for(let m of[-3.6,-.5,2.6])h(-An/2-2,m),_n(-An/2-2,m,.4,r,.55);bx(r)}var dl={w:7.6,d:8.4,base:1.5,h:5.4,rise:4.1,wall:.25},On={w:3.9,h:4.4,corner:.75};function D2(n,t){let{w:e,d:i,base:r,h:s,rise:o,wall:a}=dl,{corner:l}=On,c=On.w/2,u=[[-e/2,0],[-c,0],[-c,On.h-l],[-c+l,On.h],[c-l,On.h],[c,On.h-l],[c,0],[e/2,0],[e/2,s],[0,s+o],[-e/2,s]],h=new zn(u.map(([x,m])=>new rt(x,m))),d=new tr(h,{depth:a,bevelEnabled:!1}),f=d.attributes.uv;for(let x=0;x<f.count;x++)f.setXY(x,f.getX(x)/2.2,f.getY(x)/2.2);let p=new oe(d,t);p.position.set(0,r,i/2-a),n.add(p)}function U2(n){let{w:t,d:e,base:i,h:r,wall:s}=dl,o=At(Ut.boards(5913126,.5)),a=K(10123858),l=-e/2,c=t/2-s;for(let h of Xn)U(new De(e-.6,r),o,h*(c-.01),i+r/2,0,n).rotation.y=-h*Math.PI/2;U(new De(t-.6,r),o,0,i+r/2,l+s+.01,n);let u=new De(t-.5,e-.5);U(u,K(2759186),0,i+On.h+.05,0,n).rotation.x=Math.PI/2,U(Wn(t-.5,.3,.3),a,0,i+On.h-.1,e/2-.6,n);for(let h of Xn){let d=On.w/2;U(Wn(.28,On.h,.28),a,h*(d-.1),i+On.h/2,l+1.2,n),U(Wn(.22,2.4,.22),a,h*(d-.75),i+On.h-.9,l+1.2,n).rotation.z=h*.75}Gr(n,Ut.window(),1.4,1,0,i+2.6,l+s+.03);for(let h of Xn){for(let d of[1.9,2.8,3.6])U(Wn(.5,.06,3),a,h*(c-.3),i+d,-.6,n);U(Wn(.8,.12,2.4),a,h*(c-.45),i+.95,-1.8,n);for(let d of[-2.8,-.8])U(Wn(.1,.95,.1),a,h*(c-.45),i+.47,d,n)}}function O2(n){let{w:t,d:e,base:i}=dl,r=At(Ut.planks(9071176)),s=-.6,o=2.3,a=On.w/2,l=t/2-a+.35,c=(i+s)/2,u=e/2;for(let f of Xn)U($e(l,i-s,e+o,1.2),r,f*(a+l/2),c,o/2,n);U($e(On.w,i-s,.8,1.2),r,0,c,.4-e/2,n);for(let f of Xn)U(kr(.17,.2,.42,7),K(9078140),f*(a+.25),i+.21,u+o-.3,n),_n(f*(a+l/2),u+o,.5,n),_n(f*a,u+o,.35,n);let h=K(9075302),d=a+l/2;U(Wn(1.7,.08,.5),h,d,i+.48,u+.45,n),U(Wn(1.7,.42,.06),h,d,i+.82,u+.2,n).rotation.x=-.15;for(let f of Xn)U(Wn(.08,.48,.5),h,d+f*.78,i+.24,u+.45,n),U(Wn(.08,.06,.55),h,d+f*.82,i+.72,u+.45,n)}function F2(n){let{w:t,d:e,base:i,h:r}=dl,s=K(1842208),o=t/2-.55,a=e/2+.12;U(Wn(.2,.18,e+.9),s,t/2+.35,i+r-.15,0,n),U(kr(.08,.08,r-.5,6),s,o,i+r/2-.25,a,n),U(kr(.08,.08,1,6),s,t/2-.1,i+r-.35,a,n).rotation.z=-1.1,U(kr(.09,.08,.3,6),s,o,i+.15,e/2+.18,n).rotation.x=.6}function Ax(n,t,e,i){let r=st(t,0,e,n),{w:s,d:o,base:a,h:l,rise:c,wall:u}=dl,h=a+l/2,d=At(Ut.lockpanel(i));D2(r,d);for(let x of Xn)U(Je(u,l,o-u,2.2),d,x*(s/2-u/2),h,-u/2,r);U(Je(s,l,u,2.2),d,0,h,u/2-o/2,r);let f=ol(s,c,u,d,{unit:2.2,h:l});f.position.set(0,a+l,u/2-o/2),r.add(f),al(r,s,a+l,c,o,At(Ut.platsvart()),{close:!0});for(let x of Xn)for(let m of Xn)U(Wn(.3,l,.3),K(7217176),x*s/2,h,m*o/2,r);U2(r);let p=new jt(.26,10,6);return U(p,K(Kd),On.w/2+.75,a+On.h+.35,o/2+.12,r).scale.z=.55,O2(r),F2(r),r}var{rr:He,rnd:Ui,pick:Hr}=Kt;var Ns=10692383,Rx=15789280,G2=-40,Ix=n=>()=>(n=n*16807%2147483647)/2147483647,BN=Ix(4711);function*B2(n,t,e,i){let r=[],s=[];for(let o=t;o>e;o-=16,yield){let a=He(12,18),l=-34-Ui()*6,c=o-He(0,6),u=i(l,c,a*1.1);s.push(Cs(a,u,0,c,n,{sy:.55})),r.push({x:u,z:c,r:a,y0:0,sy:.55})}for(let o=t-6;o>e;o-=22,yield){let a=He(4,7),l=i(-23-Ui()*3,o,a*1.1);Cs(a,l,0,o,n,{sy:.4}),r.push({x:l,z:o,r:a,y0:0,sy:.4})}for(let o=t-10;o>e;o-=24,yield){let a=He(8,12);Dd(a,-44,7,o,n),r.push({x:-44,z:o,r:a,y0:7,sy:.25})}for(let o of s)il(o,.12,2.2);return r}function*k2(n,t,e){Ax(n,-17.25,t-7.4,Ns).rotation.y=Math.PI/2;let i=(s,o,a)=>{let l=a;for(let c of e){let u=(s-c.x)**2+(o-c.z)**2;u<c.r*c.r&&(l=Math.max(l,c.y0+c.r*c.sy*Math.sqrt(1-u/(c.r*c.r))))}return l},r=(s,o,a,l)=>{for(let[c,u,h]of s){let d=c+He(-o,o),f=t+u+He(-o,o),p=i(d,f,a)-l;Xg(d,p,f,h*He(.9,1.1),n,Hr([5212718,6265396,4554538,6987840]))}};r([[-36,6,1.25],[-33,-5,1.1],[-47,-10,1.45],[-51,14,1.4],[-41,-22,1.25],[-56,1,1.6]],1.5,5.5,.6),r([[-25,7,.85],[-28,16,.95]],.8,.6,.4),yield}function*H2(n,t,e,i,{start:r,inGap:s,inMarina:o,keep:a}){let l=0;for(let c=t-8;c>e+8;c-=16,yield){if(r&&c===t+G2){yield*el(90210,k2(n,c,i)),wx(-17.5,c,Math.PI/2,n),l++;continue}let u=Ui()<.72;if(!(o(c)||s(c,7.5)||u&&!a()))if(u){let h=Hr([Ns,Ns,Ns,13214247,Rx,9382432]);Tx(-17.5,c,Math.PI/2,h,n,{i:l++,door:h===Rx?2775706:8002068})}else{let h=ul(n,Hr([3108762,3111482,Ns]));h.position.set(-12,0,c),h.rotation.y=He(-.3,.3)}}}function*z2(n,t,e,{start:i,keep:r}){for(let s=t-30;s>e;s-=70,yield){if(i&&s===t-30||!r())continue;let o=Math.PI/2+He(-.25,.25),a=Hr([16052194,15253834,Ns]),l={flag:Ui()<.5,tiles:Ui()<.4};Bd(-50,8.5,s,o,a,n,l)}}function*V2(n,t,e,{inGap:i,keep:r}){let s=!1;for(let o=t-15;o>e;o-=38,yield){let a=30+He(0,10),l=He(12,20);Cs(l,a,-1,o,n,{sy:.5}),Dd(l*.6,a+2,l*.35,o,n);for(let c=0;c<4;c++,yield){let u=a+He(-l*.4,l*.5),h=o+He(-l*.35,l*.35);i(h,7)||rl(u,l*.35,h,He(.8,1.2),n)}Ui()<.35?!i(o+2,9)&&r()&&Bd(a+3,l*.38,o+2,-.5,Hr([Ns,16052194]),n,{s:.85}):!s&&!i(o,6)&&Ui()<.35&&(Jg(a-l*.4,l*.25,o,n),s=!0)}}function*W2(n,t,e,{inGap:i}){for(let r=t-40;r>e;r-=55,yield){if(i(r,8))continue;let s=ju(n,Hr(["#2456b8","#d8352a","#2f7a3a"]));s.position.set(15+He(0,4),0,r),s.rotation.y=He(-1,1)}}var Cx=[2381114,2050611,2776636,3170102];function*X2(n,t,e,i){for(let r=t-2;r>e;r-=He(2.2,3.6),yield){let s=-30-Ui()*16,o=He(1.1,1.6),a=Hr(Cx);i&&r<t-25&&r>t-62||rl(s,6.3,r,o,n,a)}for(let r=t-6;r>e;r-=14,yield){let s=He(13,17),o=41+He(0,5),a=r+He(-3,3);il(Cs(s,o,-1,a,n,{sy:.5}),.12,2.2);for(let l=0;l<9;l++){let c=a+He(-s*.5,s*.5);rl(o+He(-s*.45,s*.4),s*.33,c,He(1,1.5),n,Hr(Cx))}}}function*q2(n,t,e,{start:i=!1,berths:r=null,gaps:s}){r&&(yield*mx(n,t+r[0],t+r[1],4242+r[0]));let o=Ix(i?1234:5678),a={start:i,keep:()=>o()<.2,inGap:(u,h)=>s.some(d=>Math.abs(d-u)<h),inMarina:u=>!!r&&u<t+r[0]+4&&u>t+r[1]-4},c=yield*B2(n,t,e,(u,h,d)=>{let f=(p,x,m)=>{let g=Math.max(0,h-p,x-h);g<d&&(u=Math.min(u,m-Math.sqrt(d*d-g*g)))};return i&&f(t-43,t-50.6,-21.5),r&&f(t+r[0]+1,t+r[1]-1,-21),u});for(let u=t-4;u>e;u-=11,yield)rl(-38-Ui()*16,6.5,u+He(-3,3),He(.9,1.35),n);for(let u=t-20;u>e;u-=45,yield)a.inGap(u,6)||Wg(-30-Ui()*4,4.5,u,He(.9,1.1),n);yield*z2(n,t,e,a),yield*H2(n,t,e,c,a),yield*V2(n,t,e,a),yield*W2(n,t,e,a),yield*el(i?777:778,X2(n,t,e,i))}var Px=(n,t,e)=>q2(n,t,e,{start:!0,berths:[-56,-100],gaps:[-118]});var ih={harbor:Px},Zd={};var Y2=-75,Lx=n=>Zd[Nd[n]].z??Y2;function*K2(n,t){let[e,i]=t.split(">"),r=Lx(t),{from:s=ih[e],to:o=ih[i],ends:a,starts:l,yard:c,shore:u,floor:h}=Zd[Nd[t]];yield*s(n,0,r+a),c&&Wu(n,r+a,r,c()),u&&(yield*u(n,r)),yield*o(n,r-l,-wo),h&&Wu(n,r,r-l,h())}function*Z2(n){let t=new me,e=kg();t.userData.notes=e,yield*n.includes(">")?K2(t,n):ih[n](t,0,-wo);let i=yield*tl(t,{lod:{side:!n.startsWith("harbor")}});return i.userData.notes=e,i}var Jd=n=>Rs(Z2(n));var J2={};var $2={},rh=[],sh=null;function Nx(n,t){let e=r=>!r.gate&&r.type===n,i=(J2[n]?.length??0)+(sh&&e(sh)?1:0)+rh.filter(e).length;for(let r=i;r<t;r++)rh.push({type:n,gate:!1})}function j2(n){let t=e=>e.gate&&e.type===n;!$2[n]&&!(sh&&t(sh))&&!rh.some(t)&&rh.push({type:n,gate:!0})}function Dx(n){let t=zg(n.i).id+">"+n.id,{seq:e}=n;Nx(t,1),j2(t);for(let i of new Set(e))Nx(i,Math.min(5,e.filter(r=>r===i).length))}function Q2(){Dx(Jn[1]),Dx(Jn[2])}Q2();var pl=[];function Po(n){for(let t=0;t<pl.length;t++){let e=pl[t];if(n<=e.z0&&n>e.z0-wo)return e}return null}function oh(n){let t=Po(n);return t?t.b&&n<=t.gateZ?t.b:t.a:Jn[0]}var tw=.55,$d=qe+.45;function Ux(n){let t=Po(n);return(t?t.b?n>t.edgeZ?t.a.floor:t.b.floor:t.a.floor:"sea")==="sea"?tw:$d}var Ox=(n,t)=>pl.some(e=>e.gateZ!==null&&Math.abs(e.gateZ-n)<t);function Fx(n){for(let t of pl){let e=n-t.z0;if(t.type==="forest@cave"&&e<Fr.z+14&&e>Fr.z-Fr.len-14||t.type==="forest@rail"&&Math.abs(e-Fd.z)<50)return!0}for(let t of ah)if(n<t.z0+12&&n>t.z1-12)return!0;return!1}var ah=[];var{clamp:Gx}=Oe,ml=Math.PI/2,Oi={x:1.18,y:.33,r:.33},uh={y0:1.08,y1:1.6,front0:.62,front1:.3,back0:-1.66,back1:-1.52,z0:.79,z1:.66},ew=.84,ch=-1.87,jd=1.89,Lo=.07,zr=.4;function mr(n,t=0){let e=.075*Gx((.66-n)/.46,0,1)**1.6,i=.03*Gx((n-.78)/.32,0,1);return ew*(1-e-i)+t}var Qd=n=>Math.sqrt(Math.max(0,1-n*n));function nw(n){return n<-1.73?.97+.13*Qd((n+1.73)/.14):n<.66?1.1:n<1.62?1.1-.1*((n-.66)/.96)**2:.72+.28*Qd((n-1.62)/.27)}var kx=.15,Hx=n=>Oi.y+Math.sqrt(Math.max(0,zr*zr-n*n));function Bx(n){let t=Math.abs(n)-Oi.x;if(Math.abs(t)<zr)return Hx(t);let e=Math.max(0,ch+.1-n,n-(jd-.1))/.1;return kx+.1*(1-Qd(e))}function iw(){let t=[ch+Lo+.001],e=[],i=(s,o)=>({x:s,bottom:Bx(s),inset:Lo*(1-Math.sin(o))});for(let s=0;s<=4;s++){let o=s/4*ml;e.push(i(ch+Lo*(1-Math.cos(o)),o))}for(let s=ch+.1;s<jd-Lo-.05;s+=.08)t.push(s);let r=[-Oi.x-zr,-Oi.x+zr,Oi.x-zr,Oi.x+zr];for(let s of[...t,...r].sort((o,a)=>o-a)){let o=r.indexOf(s);if(o<0)e.push({x:s,bottom:Bx(s),inset:0});else{let a=[kx,Hx(zr)];o%2&&a.reverse();for(let l of a)e.push({x:s,bottom:l,inset:0})}}for(let s=4;s>=0;s--){let o=s/4*ml;e.push(i(jd-Lo*(1-Math.cos(o)),o))}return e}function rw({x:n,bottom:t,inset:e}){let i=nw(n),r=Math.min(Lo,(i-t)/2-.01),s=t+r,o=i-r,a=h=>mr(h)-e,l=[],c=(h,d,f)=>{for(let p=0;p<=3;p++){let x=f+p/3*ml;l.push([n,d+Math.sin(x)*r,h+Math.cos(x)*r])}},u=[1,2,3,4,5,6,7].map(h=>s+(o-s)*h/8);c(a(s)-r,s,-ml);for(let h of u)l.push([n,h,a(h)]);c(a(o)-r,o,0),c(r-a(o),o,ml);for(let h of u.reverse())l.push([n,h,-a(h)]);return c(r-a(s),s,Math.PI),l}var zx=()=>$t("car.body",()=>{let n=iw().map(rw),t=n[0].length,e=[],i=(a,l,c)=>e.push(...a,...l,...c);for(let a=0;a+1<n.length;a++)for(let l=0;l<t;l++){let c=(l+1)%t;i(n[a][l],n[a+1][c],n[a][c]),i(n[a][l],n[a+1][l],n[a+1][c])}let r=(a,l)=>{let c=[0,1,2].map(u=>a.reduce((h,d)=>h+d[u]/t,0));a.forEach((u,h)=>{let d=a[(h+1)%t];l?i(c,d,u):i(c,u,d)})};r(n[0],!1),r(n.at(-1),!0);let s=new kt;s.setAttribute("position",new vt(e,3)),s.setAttribute("uv",new vt(new Float32Array(e.length/3*2),2));let o=xx(s,.6);return s.dispose(),o}),Vx=()=>$t("car.cabin",()=>{let{y0:n,y1:t,front0:e,front1:i,back0:r,back1:s,z0:o,z1:a}=uh,l=new Xt(1,1,1),c=l.attributes.position;for(let u=0;u<c.count;u++){let[h,d,f,p]=c.getY(u)>0?[i,s,t,a]:[e,r,n,o];c.setXYZ(u,c.getX(u)>0?h:d,f,Math.sign(c.getZ(u))*p)}return l.computeVertexNormals(),l}),sw=new A(-.6,1.3,0);function lh([n,t,e,i],[r,s],[o,a],l){let c=(g,_)=>n.clone().lerp(t,g).lerp(i.clone().lerp(e,g),_),u=[c(r,o),c(s,o),c(s,a),c(r,a)],h=t.clone().sub(n).cross(i.clone().sub(n)).normalize(),d=u[0].clone().add(u[2]).multiplyScalar(.5),f=h.dot(d.sub(sw))<=0;f&&h.negate();let p=new kt,x=u.flatMap(g=>g.addScaledVector(h,l).toArray()),m=u.flatMap(()=>h.toArray());return p.setAttribute("position",new vt(x,3)),p.setAttribute("normal",new vt(m,3)),p.setAttribute("uv",new vt([0,0,1,0,1,1,0,1],2)),p.setIndex(f?[0,2,1,0,3,2]:[0,1,2,0,2,3]),p}var tp=(n,t)=>$t(`car.windows${n},${t}`,()=>{let{y0:e,y1:i,front0:r,front1:s,back0:o,back1:a,z0:l,z1:c}=uh,u=(m,g,_)=>new A(m,g,_),h=(m,g)=>[m-t,g+t],d=[u(r,e,l),u(r,e,-l),u(s,i,-c),u(s,i,c)],f=[u(o,e,-l),u(o,e,l),u(a,i,c),u(a,i,-c)],p=[lh(d,h(.07,.93),h(.1,.9),n),lh(f,h(.1,.9),h(.14,.86),n)];for(let m of[-1,1]){let g=[u(r,e,m*l),u(o,e,m*l),u(a,i,m*c),u(s,i,m*c)];p.push(lh(g,h(.06,.47),h(.1,.88),n),lh(g,h(.52,.95),h(.1,.88),n))}let x=pr(p);for(let m of p)m.dispose();return x});var gr=Math.PI/2,Fi=[-1,1],ep=15921124,ow=[5996468,15258746,12068382,3103290,ep,9422016,14711338,2763312,2056127,16762911],aw=6,Wx="ABCDEFGHJKLMNPRSTUVWXY",lw=(n,t)=>$t("car.plate"+n+t,()=>Ht(128,32,e=>{let i=()=>Wx[ie(Wx.length)];e.fillStyle=n,e.fillRect(0,0,128,32),e.strokeStyle="#222",e.lineWidth=2,e.strokeRect(2,2,124,28),e.fillStyle="#16161a",e.font="bold 24px Arial, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i()+i()+i()+" "+(100+ie(900)),64,17)}));function cw(){let n=Dn(ow),t=n===ep?2763312:ae()<.7?ep:n;return{body:K(n),roof:K(t),chrome:K(14212578,{emissive:2764338}),black:K(1908002),dark:K(1052692),rubber:K(2500138),glass:K(3821668,{emissive:923682}),lamp:K(16184030,{emissive:4867642}),amber:K(15763998,{emissive:3808774}),red:K(13115420,{emissive:3803142}),rim:ae()<.5?K(12896460):K(2895410)}}function uw(n){let t=(e,i,r=0,s=0,o=0)=>{let a=new oe(e,i);return a.position.set(r,s,o),a.userData.hard=!0,n.add(a),a};return{add:t,box:(e,i,r,s,o,a,l)=>t(new Xt(e,i,r),s,o,a,l),disc:(e,i,r,s,o,a,l)=>t(new Yt(e,e,i,l),r,s,o,a),ring:(e,i,r,s,o,a,l,c)=>t(new on(e,i,r,s),o,a,l,c)}}function hw({add:n,disc:t,ring:e},i,r,s){let{y:o,r:a}=Oi,l=s*.7;t(a,.22,i.rubber,r,o,l,20).rotation.x=gr,e(a-.05,.05,6,20,i.rubber,r,o,l+s*.1),t(.2,.03,i.rim,r,o,l+s*.11,18).rotation.x=gr,e(.195,.016,5,20,i.chrome,r,o,l+s*.125),t(.065,.04,i.chrome,r,o,l+s*.13,12).rotation.x=gr;for(let c=0;c<4;c++){let u=c*gr+.4;t(.022,.02,i.dark,r+Math.cos(u)*.12,o+Math.sin(u)*.12,l+s*.128,6).rotation.x=gr}n(new on(.43,.045,6,18,Math.PI),i.black,r,o,s*mr(.5,-.01))}function fw({add:n,box:t,disc:e,ring:i},r){for(let s of Fi){let o=s*.58;e(.165,.16,r.body,1.83,.78,o,18).rotation.z=gr,i(.135,.024,6,20,r.chrome,1.92,.78,o).rotation.y=gr,n(new jt(.125,14,10),r.lamp,1.9,.78,o).scale.x=.32,e(.04,.03,r.amber,1.89,.5,s*.67,10).rotation.z=gr}t(.03,.3,.82,r.dark,1.88,.56,0);for(let s of[.4,.72])t(.04,.04,.88,r.chrome,1.9,s,0);for(let s of Fi)t(.04,.36,.04,r.chrome,1.9,.56,s*.44);for(let s=0;s<5;s++)t(.025,.016,.84,r.chrome,1.905,.46+s*.05,0);for(let s=-3;s<=3;s++)t(.02,.3,.01,r.chrome,1.9,.56,s*.11);t(.03,.04,.1,r.chrome,1.9,.86,0)}function Xx({box:n},t,e){n(.07,.09,1.5,t.chrome,e*1.94,.36,0);for(let i of Fi)n(.2,.09,.06,t.chrome,e*1.86,.36,i*.79).rotation.y=e*i*.6;for(let i of Fi)n(.08,.26,.06,t.chrome,e*1.99,.4,i*.36)}function dw({box:n},t){for(let e of Fi){let i=e*.7;n(.025,.32,.13,t.chrome,-1.875,.6,i),n(.03,.18,.1,t.red,-1.885,.66,i),n(.03,.08,.1,t.amber,-1.885,.51,i)}for(let e of[.42,.95])n(.012,.012,1.1,t.dark,-1.872,e,0);for(let e of Fi)n(.012,.53,.012,t.dark,-1.872,.685,e*.55);n(.03,.025,.16,t.chrome,-1.885,.8,0)}function pw({add:n,box:t,disc:e},i,r){let a=.10666666666666667;for(let l=0;l<6;l++){let c=.44+a*l,u=mr(c,.01),h=mr(c+a,.01);t(.03,Math.hypot(a,h-u)+.004,.03,i.body,.7,c+a/2,r*(u+h)/2).rotation.x=r*Math.atan2(u-h,a)}t(1.5,.03,.02,i.chrome,0,.24,r*mr(.24,.006)),t(.12,.025,.035,i.chrome,-.3,.97,r*mr(.97,.015)),e(.012,.12,i.chrome,.48,1.13,r*mr(1.1,.05),6).rotation.x=gr,n(new jt(.06,12,8),i.chrome,.48,1.15,r*mr(1.1,.12)).scale.x=.5}function qx(){let n=new me,t=uw(n),{add:e,box:i}=t,r=cw();e(zx(),r.body),e(Vx(),r.body),e(tp(.004,.015),r.chrome),e(tp(.008,0),r.glass);let{front1:s,back1:o,y1:a,z1:l}=uh,c=new or(s-o+.1,.08,l*2+.1,2,.035);e(c,r.roof,(s+o)/2,a+.035,0),i(2.9,.16,1.1,r.dark,0,.26,0);for(let d of Fi)i(.86,.42,1.2,r.dark,d*Oi.x,.58,0);for(let d of Fi)for(let f of Fi)hw(t,r,d*Oi.x,f);fw(t,r),Xx(t,r,1),Xx(t,r,-1);let u=ie(aw),h=(d,f,p)=>i(.02,.13,.52,K(16777215,{map:lw(d,u)}),f,p,0);h("#f4f2ea",1.9,.24),dw(t,r),h("#f2c81e",-1.885,.6);for(let d of Fi)pw(t,r,d);for(let d of[-.12,.38])i(.02,.02,.5,r.black,.58,1.14,d).rotation.x=.2;return n}var Wr=[-1,1],hh=Math.PI*2,Ei=(n,t,e,i,r,s,o,a)=>U(Je(t,e,i,1),r,s,o,a,n),Do=(n,t,e,i,r,s,o,a)=>U(new Xt(t,e,i),r,s,o,a,n),Vr=(n,t,e,i,r,s,o,a)=>U(new Yt(t,t,e,i),r,s,o,a,n),np=(n,t,e,i,r,s,o,a)=>{for(let l of Wr)for(let c of Wr)Do(n,t,e,i,r,l*s,o,c*a)},ip=.78,No=.5,fh=.46;function mw(n){let t=new me,e=K(2302758),i=K(13159632),r=K(9080982),s=No/2;t.rotation.x=Math.PI/2,t.scale.setScalar(fh),n.add(t);let o=(a,l,c,u,h)=>U(a,l,Math.cos(c)*u,h,Math.sin(c)*u,t);Vr(t,ip,No,28,e,0,0,0);for(let a of Wr)U(new on(ip-.06,.08,6,28),e,0,a*s,0,t).rotation.x=Math.PI/2;for(let a=0;a<18;a++){let l=a/18*hh,c=(a%2?1:-1)*No*.22;o(new Xt(.09,No*.42,.13),e,l,ip+.035,c).rotation.y=-l}Vr(t,.47,No+.04,20,i,0,0,0),Vr(t,.4,No+.06,20,K(2763824),0,0,0);for(let a=0;a<5;a++){let l=a/5*hh;for(let c of Wr)o(new Xt(.1,.05,.36),i,l,.22,c*(s+.03)).rotation.y=Math.PI/2-l}for(let a of Wr){Vr(t,.13,.06,10,r,0,a*(s+.05),0);for(let l=0;l<5;l++)o(new Yt(.03,.03,.05,6),K(3816512),l/5*hh+.6,.08,a*(s+.08))}}var rp=()=>At(Ut.boards(9067066,.8)),gw={car(n){let t=qx();return t.position.y=-.92,n.add(t),[1.95,.8,.85]},sofa(n){let t=K(Dn([9058858,3103370,5929530,14196778]));Ei(n,2.6,.55,1,t,0,-.2,0),Ei(n,2.6,.9,.3,t,0,.25,-.38);for(let e of Wr)Ei(n,.3,.75,1,t,e*1.2,.05,0);for(let e of Wr)Ei(n,1.15,.2,.8,K(15788248),e*.62,.12,.08);return[1.35,.6,.55]},fridge(n){return Ei(n,.9,1.9,.8,K(15921902),0,0,0),Do(n,.06,.5,.06,K(10133668),.32,.35,.43),Do(n,.92,.04,.04,K(13158596),0,.3,.41),[.45,.95,.42]},wardrobe(n){Ei(n,1.4,2.2,.7,rp(),0,0,0);for(let t of Wr)Do(n,.05,.2,.05,K(14200906),t*.06,.1,.37);return Do(n,.02,2,.02,K(3810324),0,0,.36),[.7,1.1,.36]},bathtub(n){return Ei(n,1.9,.7,.9,K(16053490),0,0,0),Do(n,1.6,.05,.62,K(6994136),0,.34,0),np(n,.12,.2,.12,K(14200906),.8,-.42,.35),[.95,.42,.45]},chair(n){let t=K(Dn([15217451,2056127,16053492,9067066]));return Ei(n,.5,.08,.5,t,0,-.05,0),Ei(n,.5,.5,.06,t,0,.24,-.22),np(n,.06,.45,.06,t,.21,-.3,.21),[.27,.5,.27]},table(n){return Ei(n,1.6,.12,1,rp(),0,.4,0),np(n,.1,.8,.1,rp(),.7,0,.42),[.8,.46,.5]},barrel(n){Vr(n,.3,.9,14,K(Dn([3107482,14168875,3111482])),0,0,0);for(let t of[-.3,.3])Vr(n,.315,.05,14,K(3816e3),0,t,0);return[.3,.45,.3]},roof(n){let t=K(Dn([10133668,11028282,9083550]));for(let e=0;e<6;e++)Ei(n,.34,.06,2.4,t,-.85+e*.34,0,0).rotation.z=(e%2?1:-1)*.35;return[1,.2,1.2]},tyre(n){return mw(n),[.8*fh,.8*fh,.3*fh]},trampoline(n){Vr(n,1.6,.12,14,K(1908002),0,.3,0),U(new on(1.6,.08,4,16),K(3126090),0,.32,0,n).rotation.x=Math.PI/2;for(let t=0;t<4;t++){let e=t/4*hh;Vr(n,.05,.7,4,K(10133668),Math.cos(e)*1.4,-.05,Math.sin(e)*1.4)}return[1.6,.4,1.6]}};function Yx(n){let t=new me,e=gw[n](t);return bg(t),{g:t,h:e}}var{rr:Ds}=Kt,Zx=80,xw="car tyre roof barrel chair fridge tyre roof sofa table barrel trampoline".split(" ");function _w(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),i=e.createImageData(128,128),r=[[4,.5],[8,.27],[16,.15],[32,.08]].map(([a,l])=>({f:a,amp:l,v:Array.from({length:a*a},ae)})),s=a=>a*a*(3-2*a);for(let a=0;a<128;a++)for(let l=0;l<128;l++){let c=0;for(let{f:h,amp:d,v:f}of r){let p=l/128*h,x=a/128*h,m=Math.floor(p),g=Math.floor(x),_=s(p-m),M=s(x-g),v=(S,y)=>f[y%h*h+S%h],w=S=>v(m,S)*(1-_)+v(m+1,S)*_;c+=d*(w(g)*(1-M)+w(g+1)*M)}let u=(a*128+l)*4;i.data[u]=i.data[u+1]=i.data[u+2]=Math.min(255,Math.max(0,(c-.1)*300))|0,i.data[u+3]=255}e.putImageData(i,0,0);let o=new $i(t);return o.wrapS=o.wrapT=Yn,o}var yw=`uniform float uTime, uH, uK; varying float vH; varying vec2 vUv; varying vec3 vN, vV;
    void main() {
      float h = position.y + 0.5, a0 = atan(position.z, position.x);
      float r = (3.5 + 14.0 * pow(h, 2.8) + 14.0 * smoothstep(0.78, 1.0, h)) * uK;
      float lump = 1.0 + 0.10 * sin(a0 * 3.0 + h * 18.0 - uTime * 2.2) + 0.06 * sin(a0 * 5.0 - h * 31.0 + uTime * 1.3);
      vec3 c = vec3(6.0 * sin(3.1416 * h * 0.9) + 3.0 * h + 1.8 * sin(uTime * 0.9 - h * 3.0) * (1.0 - h), 0.0, 1.4 * cos(uTime * 0.7 - h * 2.5) * (1.0 - h));
      vec3 n = vec3(position.x, 0.0, position.z), p = c + n * r * lump + vec3(0.0, h * uH, 0.0);
      vec4 wp = modelMatrix * vec4(p, 1.0);
      vN = normalize(mat3(modelMatrix) * n); vV = normalize(cameraPosition - wp.xyz); vH = h; vUv = uv;
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,vw=`uniform sampler2D uNoise; uniform float uTime, uSpd, uA, uGrow; uniform vec3 uDark, uLit, uRim, uSun; varying float vH; varying vec2 vUv; varying vec3 vN, vV;
    void main() {
      float spd = mix(0.42, 0.1, pow(vH, 0.7)) * uSpd, k = mix(1.0, 0.35, vH);
      vec2 uv = vec2(vUv.x + vH * 1.2 * k - uTime * spd, vH * 13.0 - uTime * 0.06);
      float band = texture2D(uNoise, uv).r * 0.65 + texture2D(uNoise, uv * vec2(1.0, 2.6) + vec2(-uTime * spd * 1.6, 0.3)).r * 0.35;
      float f = abs(dot(vN, vV)), side = dot(vN, uSun) * 0.5 + 0.5;
      float a = smoothstep(0.32, 0.62, band * 0.55 + f * 0.7) * smoothstep(0.0, 0.1, vH) * (1.0 - smoothstep(0.9, 1.0, vH)) * smoothstep(1.0 - uGrow * 1.15, 1.12 - uGrow * 1.15, vH);
      vec3 col = mix(uDark, uLit, clamp(band * 0.6 + side * 0.45 - vH * 0.3, 0.0, 1.0)) + uRim * pow(1.0 - f, 3.0) * side;
      gl_FragColor = vec4(col, a * uA);
      #include <colorspace_fragment>
    }`,Sw=n=>3.5+14*n**2.8,Mw=(n,t)=>6*Math.sin(Math.PI*n*.9)+3*n+1.8*Math.sin(t*.9-n*3)*(1-n),gl={uTime:{value:0},uGrow:{value:0},uA:{value:0}};function Kx(n,t,{width:e,speed:i,dark:r,lit:s}){let o=new xn({vertexShader:yw,fragmentShader:vw,transparent:!0,depthWrite:!1,side:ye,uniforms:{uNoise:{value:n},uH:{value:Zx},uK:{value:e},uSpd:{value:i},uDark:{value:new It(r)},uLit:{value:new It(s)},uRim:{value:new It(6965800)},uSun:{value:new A(-1,.15,.55).normalize()}}});Object.assign(o.uniforms,gl);let a=new oe(new Yt(1,1,1,40,56,!0),o);return a.frustumCulled=!1,a.renderOrder=t,a}var Ew=n=>({obj:Yx(n).g,y:Ds(2,64),angle:Ds(0,6.3),speed:Ds(1.3,2),out:Ds(2,7),spin:[Ds(-1.5,1.5),Ds(-2,2),Ds(-1.5,1.5)]});function bw(n,t,e,i){let{obj:r,y:s,spin:o}=n;if(n.angle-=t*n.speed*(1.7-s/80),r.visible=s>(1-i)*70,!r.visible)return;let a=s/Zx,l=Sw(a)+n.out;r.position.set(Math.cos(n.angle)*l+Mw(a,e),s,Math.sin(n.angle)*l),r.rotation.set(e*o[0],n.angle+e*o[1],e*o[2])}function Tw(){let n=new me,t=Dr(_w);n.visible=!1,be.add(n),n.add(Kx(t,2,{width:1,speed:1,dark:1316120,lit:5920854}),Kx(t,3,{width:1.2,speed:.6,dark:1974308,lit:6447196}));let e=xw.map(Ew);for(let{obj:s}of e)n.add(s);let i=0,r=s=>Po(s)?.type==="farm@field";return{update(s,o,a){let l=r(a.z-150)||r(a.z-260);if(i=Oe.clamp(i+(l?s/6:-s/4.5),0,1),n.visible=i>.001,!n.visible)return;let c=Oe.smoothstep(i,.3,1);gl.uGrow.value=c*c*(3-2*c),gl.uA.value=Oe.smootherstep(i,0,1),gl.uTime.value=o,n.position.set(-40,qe,a.z-175);for(let u of e)bw(u,s,o,gl.uGrow.value)}}}var Jx=Tw();function ww(){let t=new Float32Array(2100);for(let r=0;r<700;r++){let s=ae()*Math.PI*2,o=.06+ae()*.92,a=Math.sqrt(1-o*o);t.set([Math.cos(s)*a*850,o*850,Math.sin(s)*a*850],r*3)}let e=new po({color:16777215,size:2,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1}),i=new ds(new kt,e);return i.geometry.setAttribute("position",new Te(t,3)),i.frustumCulled=!1,i.visible=!1,be.add(i),i}var Aw=()=>Ht(64,64,n=>{let t=n.createRadialGradient(32,32,8,32,32,32);t.addColorStop(0,"rgba(255,250,228,1)"),t.addColorStop(.42,"rgba(255,250,228,1)"),t.addColorStop(.5,"rgba(255,238,200,.35)"),t.addColorStop(1,"rgba(255,238,200,0)"),n.fillStyle=t,n.fillRect(0,0,64,64),n.fillStyle="rgba(200,196,180,.5)",n.beginPath(),n.arc(26,28,4,0,7),n.arc(38,36,3,0,7),n.fill()});function Rw(){let n=new wr({map:Aw(),fog:!1,transparent:!0,depthWrite:!1,opacity:0}),t=new ls(n);return t.scale.set(80,80,1),t.visible=!1,be.add(t),t}var xl=ww(),_l=Rw(),$x=new A(.38,.4,-.84).normalize().multiplyScalar(800);var{rr:dh,rnd:Cw}=Kt,xr=.24,sp=new bn({color:9085112,fog:!1}),op=new bn({color:16777215,fog:!1}),Us=new me;be.add(Us);function jx(n,t,e=1,i=1){let r=Math.sqrt(1+xr*xr)-xr,s=Math.sqrt((e*r+xr)**2-xr*xr),o=[];for(let a=0;a<=32;a++){let l=s*(1-a/32);o.push(new rt(i*n*l,t/2-t*(Math.sqrt(l*l+xr*xr)-xr)/r))}return new Ia(o,48)}for(let n=0;n<22;n++){let t=-900+n*85+dh(-30,30),e=dh(110,260),i=e*dh(.9,1.4),r=-720+dh(-60,40),s=Cw()*6;U(jx(i,e),sp,t,e/2-25,r,Us).rotation.y=s,U(jx(i,e,.3,1.04),op,t,e/2-25+.5,r,Us).rotation.y=s}function mh(n,t=1){let e=st(0,0,0,n);e.scale.setScalar(t),U(new jt(.6,7,5),K(16777215),0,0,0,e).scale.set(.7,.7,1.6);let r=[];for(let s of[-1,1]){let o=st(s*.3,.1,0,e);U(new Xt(2.6,.08,.8),K(11187648),s*1.3,0,0,o),U(new Xt(.8,.09,.6),K(2236962),s*2.3,0,0,o),r.push([o,s])}return e.userData.wings=r,e}var Qx=.46,Iw=.8;function Pw(){let n=new li([[0,-.34,.36],[0,-.2,.17],[0,-.07,.04],[0,.03,-.1],[0,.045,-.28],[0,.035,-.44]].map(E=>new A(...E))),t=64,e=24,i=.66,r=.08,s=.92,o=(E,C,R,P,D)=>{let G=Math.min(1,Math.max(0,(E-C)/(R-C)));return P+(D-P)*(.5-.5*Math.cos(G*Math.PI))},a=E=>{let C=E<.38?o(E,r,.38,.25,.24):o(E,.38,i,.24,.235);return E>i?C*Math.sqrt(Math.max(0,1-((E-i)/(1-i))**2)):E<r?C*Math.sqrt(Math.max(0,1-((r-E)/r)**2)):C},l=[0,.3,-.7],c=[.36,.3,.725],u=n.getLength(),h=.5/t,d=[],f=[],p=[],x=[],m=[],g=[],_=new A(1,0,0),M=new A,v=new A,w=new A,S=new A;for(let E=0;E<=t;E++){let C=E/t,R=n.getPointAt(C),P=a(C),D=Math.max(0,C-h),G=Math.min(1,C+h),L=Math.max(-25,Math.min(25,(a(G)-a(D))/((G-D)*u))),B=Math.min(1,Math.max(0,(C-Qx)/(Iw-Qx))),X=B*B*(3-2*B),k=X<.5?[1-2*X,2*X,0]:[0,2-2*X,2*X-1];n.getTangentAt(C,v),M.crossVectors(v,_).normalize();let it=null;for(let W=0;W<=e;W++){let J=W/e*Math.PI*2-Math.PI/2,Q=Math.cos(J),Et=Math.sin(J),Lt=R.x+_.x*Q*P*s+M.x*Et*P,Y=R.y+_.y*Q*P*s+M.y*Et*P,gt=R.z+_.z*Q*P*s+M.z*Et*P;d.push(Lt,Y,gt),w.copy(_).multiplyScalar(Q/s).addScaledVector(M,Et).normalize().addScaledVector(v,-L).normalize();let Rt=Lt+l[0],zt=Y+l[1],St=gt+l[2],qt=Math.sqrt((Rt/c[0])**2+(zt/c[1])**2+(St/c[2])**2),Le=1-Math.min(1,Math.max(0,(qt-1)/.55));Le>0&&(S.set(Rt/c[0]**2,zt/c[1]**2,St/c[2]**2).normalize(),w.lerp(S,Le*Le*(3-2*Le)).normalize()),f.push(w.x,w.y,w.z);let Vt=Math.atan2(Lt,-gt)/(Math.PI*2);if(it!==null&&(Vt+=Math.round(it-Vt)),it=Vt,p.push(Vt,.5+Y*1.5),m.push(0,1,2,0),g.push(k[0],k[1],k[2],0),E<t&&W<e){let ne=E*(e+1)+W;x.push(ne,ne+1,ne+e+1,ne+1,ne+e+2,ne+e+1)}}}let y=new kt;return y.setAttribute("position",new vt(d,3)),y.setAttribute("normal",new vt(f,3)),y.setAttribute("uv",new vt(p,2)),y.setAttribute("skinIndex",new as(m,4)),y.setAttribute("skinWeight",new vt(g,4)),y.setIndex(x),y}function Lw(n,t,e){let i=new hs,r=new hs,s=new Mn;i.position.copy(t.position),r.position.copy(t.position),r.updateMatrix=function(){this.quaternion.slerpQuaternions(s,t.quaternion,.5),Qe.prototype.updateMatrix.call(this)},n.add(i,r);let o=new us(Pw(),e);return o.position.copy(t.position),o.frustumCulled=!1,n.add(o),n.updateWorldMatrix(!0,!0),o.bind(new xa([i,r,t])),o}function Nw(n){let t=new tn(.08,.44,28);t.rotateX(-Math.PI/2),U(t,K(16172057,{emissive:3811840}),0,-.01,-.53,n).scale.y=.7;for(let e of[-1,1])U(new jt(.036,20,14),Ce(15917168),e*.2,.11,-.26,n),U(new jt(.02,16,12),Ce(1118481),e*.225,.112,-.275,n)}var ph=(n,t)=>new ms(ja(n,t),10);function Dw(n){let t=[[-.28,0],[.28,0],[.32,-.75],[0,-.68],[-.32,-.75]],e=K(15921906,{side:ye,emissive:2763306});U(ph(t,.3),e,0,.05,.6,n).rotation.x=-Math.PI/2}function Uw(n,t,{grey:e,light:i,white:r,black:s}){let o=st(0,0,0,n);o.scale.x=t;let a=st(.28,.12,-.2,o);a.rotation.order="YXZ";let l=st(0,0,0,a);l.rotation.x=-Math.PI/2;let c=(f,p,x,m=l)=>U(ph(f,.28),p,0,0,x,m);c([[0,.28],[1.3,.2],[1.3,-.5],[0,-.42]],e,0),c([[0,.28],[1.3,.2],[1.3,.02],[0,.1]],i,.004);for(let f=0;f<5;f++)c([[f*.26,-.38],[.3+f*.26,-.42],[.24+f*.26,-.62],[f*.26,-.58]],r,.003+f*3e-4);let u=st(1.3,0,0,a),h=st(0,0,0,u);h.rotation.x=-Math.PI/2,c([[-.02,.2],[.55,.12],[.6,-.45],[-.02,-.5]],e,0,h);let d=Ce(16777215,{side:ye});for(let f=0;f<7;f++){let p=st(.45,.06-f*.085,.006+f*.001,h),x=1.15-f*.06;p.rotation.z=.08-f*.12;let m=[[0,.1],[x*.45,.11],[x*.45,-.1],[0,-.1]],g=[[x*.44,.11],[x*.8,.1],[x,.02],[x*.85,-.09],[x*.44,-.1]];U(ph(m,.2),e,0,0,0,p),U(ph(g,.45),s,0,0,.001,p),f<2?U(new Ci(.055,5),d,x*.8,0,.002,p):U(new Ci(.04,4),d,x*.97,0,.002,p)}return{shoulder:a,hand:u,mats:[e,i,r]}}function Ow(n){let t=st(0,0,0,n),e=K(16747034,{emissive:3807744});t.visible=!1;let i=[-.13,.13].map(r=>{let s=st(r,-.21,.05,t),o=st(0,-.21,0,s);U(new Yt(.035,.0325,.21,5),e,0,-.105,0,s),U(new Yt(.0325,.03,.21,5),e,0,-.105,0,o);for(let a of[-.5,0,.5]){let l=new Qi(.014,.17,4,10);U(l,e,Math.sin(a)*.09,-.2,-Math.cos(a)*.09,o).rotation.set(Math.PI/2,0,a,"YXZ")}return{hip:s,knee:o}});return{legs:t,joints:i}}function t_(){let n=new me,t=st(0,0,0,n),e=At(Ut.feather(16185078,"rgba(190,195,205,.5)",3),{emissive:2763306}),i=At(Ut.feather(9938097,"rgba(95,110,125,.7)",3),{emissive:1317408});U(new jt(.5,12,9),e,0,0,0,t).scale.set(.72,.6,1.45);let r=new jt(.51,12,6,0,Math.PI*2,0,Math.PI*.42);U(r,i,0,.02,.05,t).scale.set(.72,.6,1.4);let s=st(0,.3,-.7,t),o=Lw(t,s,e);Nw(s),Dw(t);let a=(f,p)=>At(Ut.feather(f,p,3),{side:ye,emissive:1054236}),l={grey:a(9938097,"rgba(95,110,125,.75)"),light:a(12042956,"rgba(130,140,150,.6)"),white:a(16448250,"rgba(200,205,210,.7)"),black:K(1447450,{side:ye})},c=[-1,1].map(f=>Uw(t,f,l)),{legs:u,joints:h}=Ow(t);n.userData={body:t,head:s,headSkin:o,wings:c,legs:u,legJ:h};let d=[t,s,u,...h.flatMap(f=>[f.hip,f.knee]),...c.flatMap(f=>[f.shoulder,f.hand])];return Vu(n,d,{flat:!0}),n.traverse(f=>{f.isMesh&&(f.castShadow=!0)}),n}var{rr:yl,rnd:n_}=Kt,Fw=[["#e0a020","#9a6410"],["#d86a1a","#8a3e0c"],["#c23a1e","#7a1e0e"],["#e8c040","#a07c18"],["#b8761c","#6e4410"]],Gw=(n,t)=>Ht(64,64,e=>{e.clearRect(0,0,64,64),e.fillStyle=n,e.beginPath(),e.moveTo(32,4),e.bezierCurveTo(52,16,54,38,32,54),e.bezierCurveTo(10,38,12,16,32,4),e.fill(),e.strokeStyle=t,e.lineCap="round",e.lineWidth=2.4,e.beginPath(),e.moveTo(32,62),e.lineTo(32,8),e.stroke(),e.lineWidth=1.4;for(let i=0;i<4;i++){let r=46-i*9;e.beginPath();for(let s of[-1,1])e.moveTo(32,r),e.lineTo(32+s*(11-i*1.5),r-7);e.stroke()}});function i_(n){let t=new De(.42,.42),e=Fw.map(([r,s])=>Ce(16777215,{map:Gw(r,s),alphaTest:.5,side:ye})),i=Array.from({length:40},()=>{let r=new oe(t,e[0]);return r.visible=!1,n.add(r),{obj:r,ph:n_()*6,fall:yl(.7,1.3),sway:yl(1.4,2.2),yaw:n_()*6}});return function(s,o,a,l){for(let{obj:c,ph:u,fall:h,sway:d,yaw:f}of i){if(!l){c.visible=!1;continue}let p=c.position;(!c.visible||p.y<.5||p.z>a.z+3)&&(c.visible=!0,c.material=Dn(e),p.set(a.x+yl(-14,14),a.y+yl(1,12),a.z-yl(8,70)));let x=Math.sin(o*d+u);p.y-=h*(.75+.5*Math.abs(Math.cos(o*d+u)))*s,p.x+=x*s*1.6,c.rotation.set(-1.1+x*.5,f+o*.4,x*.6,"YXZ")}}}function r_(n,t){let e=st(0,0,0,n),i=st(0,0,0,e),r=K(16052194),s=K(15129803),o=Ce(1315348),a=(f,p,x,m,g,_,M,v)=>U(new Xt(f,p,x),m,g,_,M,v);e.scale.setScalar(t),a(1.35,1.2,2.5,r,0,1.3,-.05,i),a(1.25,1.15,1,r,0,1.42,.85,i),a(1.3,1.1,.9,s,0,1.36,-1.05,i),a(.18,.2,.2,s,0,1.5,-1.52,i);let l=.5,c=st(0,1.55,1.25,i);c.rotation.x=l,a(.72,.7,1,r,0,0,.35,c);let u=st(0,-.1,.95,c);u.rotation.x=-.35,a(.62,.55,.62,r,0,0,.05,u),a(.38,.32,.46,s,0,-.08,.42,u),a(.16,.12,.1,o,0,-.02,.66,u);for(let f of[-1,1])a(.07,.08,.05,o,f*.17,.1,.33,u),U(new jt(.11,10,8),r,f*.22,.27,-.05,u).scale.set(1,1,.55);let h=[],d=[];for(let[f,p]of[[-.42,.9],[.42,.9],[-.44,-.95],[.44,-.95]]){let x=st(f,1.1,p,i);a(.44,.62,.5,r,0,-.26,0,x);let m=st(0,-.52,0,x);a(.38,.5,.42,r,0,-.22,0,m),a(.46,.16,.62,s,0,-.5,.08,m),h.push(x),d.push({g:m,base:0,sign:p>0?1:-.8})}return ar(e),Mi(e),Object.assign(e.userData,{body:i,legs:h,knees:d,neck:c,neckX:l,kneeK:.55}),e}var{rr:vl,rnd:ap}=Kt,{clamp:s_}=Oe,Bw=1.4;function o_({body:n,legs:t,knees:e,kneeK:i},r,s,o){n.position.y=Math.abs(Math.sin(r))*o*(s>.2?1:.3),n.rotation.z=Math.sin(r)*.03*(s/.4);for(let a=0;a<t.length;a++){let l=r+(a===0||a===3?0:Math.PI),{g:c,base:u,sign:h}=e[a];t[a].rotation.x=Math.sin(l)*s,c.rotation.x=u+h*Math.max(0,-Math.cos(l))*1.2*i*(s/.4)}}var kw=n=>n.sniff<0&&n.sniff>-1.6;function Hw(n,t,e){let{bear:i,sd:r}=n,s=kw(n)?0:Bw,o=Math.sin(n.t*.35)*.18;n.sniff<-1.6&&(n.sniff=vl(2.5,5)),n.z+=Math.cos(o)*s*t,n.x+=Math.sin(o)*s*t*.6,n.ph+=t*s*2.3,o_(i.userData,n.ph,s>0?.35:0,.03),i.position.set(n.x,qe,n.z),i.rotation.y=o;let{neck:a}=i.userData,l=s_(1+(n.z-e+40)/30,0,1),c=s?.5-l*.45:1.25;a.rotation.x+=(c-a.rotation.x)*Math.min(1,t*3),a.rotation.y=l*-r*.5}function zw(n,t,e,i){let{bear:r}=t,s=r.position,o=n.x+(e?-1:1)*1.3*n.sd,a=n.z-3.4-e*1.8;n.fresh&&s.set(o,qe,a);let l=s_((a-s.z)*1.6,0,3.2);s.z+=l*i,s.x+=(o-s.x)*Math.min(1,i),r.rotation.y=Math.sin(n.t*1.1+e)*.3,t.ph+=i*(l*3.2+.5),o_(r.userData,t.ph,l>.2?.45:.1,.06),r.userData.neck.rotation.x=.5+Math.sin(n.t*2+e*2)*.25}function a_(n,t){let e=o=>{let a=r_(n,o);return a.visible=!1,{bear:a,ph:ap()*6}},i=Array.from({length:2},()=>({...e(1),cubs:[e(.5),e(.44)],on:!1,n:2,t:0,sniff:0,x:0,z:0,sd:1})),r=(o,a)=>{o.on=a,o.bear.visible=a,o.cubs.forEach((l,c)=>l.bear.visible=a&&c<o.n)},s=6;return function(a,l,c){if(c&&(s-=a)<=0){s=vl(14,22);let u=i.find(d=>!d.on),h=l.z-vl(110,150);u&&t(h)&&t(h-6)&&(u.t=0,u.fresh=!0,u.sniff=vl(1,3),u.sd=ap()<.5?-1:1,u.x=u.sd*vl(15.6,17.6),u.z=h,u.n=ap()<.55?2:1,r(u,!0))}for(let u of i)if(u.on){if(!c||u.z>l.z+16){r(u,!1);continue}u.t+=a,u.sniff-=a,Hw(u,a,l.z);for(let h=0;h<u.n;h++)zw(u,u.cubs[h],h,a);u.fresh=!1}}}var{rr:lp,rnd:cp}=Kt,gh=Math.PI,l_=gh*2,Uo=[{wing:"#ec7c12",dark:"#1a1008",dots:"#fff6e0",edge:10},{wing:"#f4dc3a",dark:"#6a5a10",edge:2,mark:Vw},{wing:"#f6f4ec",dark:"#2a2a2a",edge:0,mark:Ww},{wing:"#3a8ae8",dark:"#0e1a3a",dots:"#e8f4ff",edge:8},{wing:"#c8202a",dark:"#1a0a0a",dots:"#fff0e8",edge:8,mark:Xw},{wing:"#8a4ad0",dark:"#1c0e30",dots:"#f4e8ff",edge:8},{wing:"#3cb86a",dark:"#0e2a18",dots:"#eaffef",edge:8},{wing:"#f27ab4",dark:"#3a0e24",dots:"#fff0f8",edge:8},{wing:"#22bcc4",dark:"#08282c",dots:"#e8ffff",edge:8}];function fi(n,t,e,i,r){n.fillStyle=r,n.beginPath(),n.arc(t,e,i,0,l_),n.fill()}function Vw(n){fi(n,60,36,3,"#e87a1a"),fi(n,54,90,3,"#e87a1a")}function Ww(n,t){fi(n,116,10,22,t),fi(n,66,38,5,t)}function Xw(n){for(let[t,e,i]of[[100,22,11],[72,96,9]])fi(n,t,e,i,"#1a1020"),fi(n,t,e,i*.75,"#3a6ae8"),fi(n,t,e,i*.4,"#f4e8c8"),fi(n,t,e,i*.22,"#1a1020")}function qw(){let n=new Path2D;return n.moveTo(2,46),n.bezierCurveTo(30,18,80,4,122,6),n.bezierCurveTo(126,26,118,50,104,64),n.bezierCurveTo(70,66,30,64,2,62),n.closePath(),n}function Yw(){let n=new Path2D;return n.moveTo(2,58),n.bezierCurveTo(40,54,96,58,100,76),n.bezierCurveTo(102,96,80,116,56,116),n.bezierCurveTo(30,116,8,100,2,84),n.closePath(),n}function Kw(n,t,{dots:e,edge:i}){let r=(o,a)=>n.isPointInPath(t,o,a),s=i*1.1;for(let o=0;o<160;o++){let a=6+o*37%122,l=2+o*53%124;r(a,l)&&!(r(a+s,l)&&r(a,l+s)&&r(a-s,l)&&r(a,l-s))&&fi(n,a,l,1.9,e)}}function Zw(n,t,e){let{dark:i,edge:r}=e;n.save(),n.clip(t),n.fillStyle=e.wing,n.fillRect(0,0,128,128),n.fillStyle="rgba(0,0,0,0.18)",n.beginPath(),n.ellipse(0,60,26,30,0,0,l_),n.fill(),n.strokeStyle=i,n.lineCap="round",n.lineWidth=r?4:1.4;for(let s=0;s<7;s++){let o=Math.cos(-1.15+s*.36),a=Math.sin(-1.15+s*.36);n.beginPath(),n.moveTo(2,60),n.quadraticCurveTo(40*o,60+40*a,140*o,60+140*a),n.stroke()}r&&(n.lineWidth=r*2,n.stroke(t)),e.dots&&Kw(n,t,e),e.mark?.(n,i),n.restore()}var c_=n=>Ce(16777215,{map:$t("fly"+n,()=>Ht(128,128,t=>{t.clearRect(0,0,128,128);for(let e of[Yw(),qw()])Zw(t,e,Uo[n]);Uo[n].dots&&(fi(t,104,18,2.6,Uo[n].dots),fi(t,110,26,2.6,Uo[n].dots),fi(t,96,22,2.6,Uo[n].dots))})),alphaTest:.5,side:ye}),Jw=new De(.56,.56).rotateX(gh/2).translate(.28,0,0);function $w(){let n=new me,t=Ce(1709070),e=[];for(let i of[-1,1]){let r=st(i*.015,0,0,n),s=new oe(Jw,c_(0));s.scale.x=i,r.add(s),e.push([r,i]),U(new Yt(.004,.004,.2,3),t,i*.04,.03,.25,n).rotation.set(gh/2-.4,0,-i*.35)}return U(new Yt(.022,.012,.3,5),t,0,0,0,n).rotation.x=gh/2,U(new jt(.03,6,4),t,0,0,.16,n),{obj:n,wings:e}}function u_(n){let t=Array.from({length:3},()=>{let s={...$w(),ph:cp()*6};return s.obj.scale.setScalar(.6),s.obj.visible=!1,n.add(s.obj),s}),e=[];function i(){if(!e.length){e=Uo.map((s,o)=>o);for(let s=e.length-1;s>0;s--){let o=Math.floor(cp()*(s+1));[e[s],e[o]]=[e[o],e[s]]}}return e.pop()}function r({obj:s,wings:o},a){let l=c_(i());for(let[c]of o)c.children[0].material=l;s.position.set((cp()<.5?-1:1)*lp(4,10),qe+lp(.8,3),a),s.visible=!0}return function(o,a,l,c){for(let u of t){let{obj:h,wings:d,ph:f}=u;if(!c){h.visible=!1;continue}(!h.visible||h.position.z>l.z+4)&&r(u,l.z-lp(30,90));let p=Math.sin(a*1.3+f)*1.5,x=Math.cos(a*.9+f),m=Math.sin(a*17+f);h.position.x+=p*o,h.position.y+=(Math.sin(a*2.1+f)*.8+m*.35)*o,h.position.z+=x*o,h.rotation.set(-.25,Math.atan2(p,x),-p*.15);for(let[g,_]of d)g.rotation.z=_*(.45+m*.8)}}}var xh=[[0,.1],[.55,.22],[1.15,.3],[1.7,.12],[1.55,-.2],[1.25,-.05],[1.05,-.38],[.75,-.16],[.5,-.42],[.25,-.18],[0,-.3]];function jw(n,t,e,i=1){let r=[];for(let o=1;o<xh.length-1;o++)for(let[a,l]of[xh[0],xh[o],xh[o+1]])r.push(t*a*i,Math.sin(a*1.6)*.08*i,l*i);let s=new kt;s.setAttribute("position",new vt(r,3)),s.computeVertexNormals(),U(s,e,0,0,0,n)}function h_(n,t){let e=st(0,0,0,n),i=K(3812400),r=K(2760742,{side:ye}),s=[];e.scale.setScalar(t),U(new jt(.2,12,8),i,0,0,0,e).scale.set(.9,.85,1.35);let o=st(0,.06,.26,e);U(new jt(.13,12,8),i,0,0,0,o),U(new jt(.06,8,6),K(4864060),0,-.03,.11,o).scale.set(1.2,.8,.9);for(let a of[-1,1]){U(new tn(.06,.2,8),i,a*.07,.15,-.01,o).rotation.z=-a*.35,U(new jt(.022,6,4),Ce(16765562),a*.055,.03,.115,o);let l=st(a*.12,.03,.02,e);jw(l,a,r,.62),s.push([l,a])}for(let a of[-1,1])U(new jt(.04,6,4),i,a*.07,-.05,-.27,e);return{g:e,wings:s}}var{rr:qn,rnd:yh}=Kt,{clamp:f_}=Oe,_h=new A;function d_(n){let{target:t,pos:e}=n;if(n.crossing)n.side=-n.side,n.crossing=!1;else if(yh()<.18){n.crossing=!0,t.set(qn(-4,4),qe+qn(15.2,16.2),e.z+qn(-6,6));return}t.set(n.side*qn(7.6,10.8),qe+qn(3,13.5),e.z+qn(-14,10))}function Qw(n,t){n.g.visible=!0,n.side=yh()<.5?-1:1,n.crossing=!1,n.pos.set(n.side*qn(8,10.5),qe+qn(4,12),t),n.vel.set(0,0,qn(-5,5)),d_(n),n.rate=qn(10,14)}function tA(n,t){let{g:e,pos:i,vel:r,target:s}=n;_h.subVectors(s,i),_h.length()<1.8&&d_(n),_h.normalize().multiplyScalar(n.glide>0?6.5:7.5),r.lerp(_h,Math.min(1,t*2.4)),i.addScaledVector(r,t),n.crossing||(i.x=n.side*f_(Math.abs(i.x),7.2,11.2));let o=Math.atan2(r.x,r.z),a=Math.atan2(Math.sin(o-n.yaw),Math.cos(o-n.yaw));n.yaw=o,n.roll+=(f_(-a/Math.max(t,.001)*.28,-.9,.9)-n.roll)*Math.min(1,t*5),e.position.copy(i),e.rotation.set(-Math.atan2(r.y,Math.hypot(r.x,r.z))*.7,o,n.roll,"YXZ")}function eA(n,t){if(n.next-=t,n.next<=0&&(n.next=qn(.5,1.8),n.glide=yh()<.35?qn(.18,.45):0,n.rate=qn(9,15)),n.glide-=t,n.glide>0){for(let[e,i]of n.wings)e.rotation.z+=(i*-.15-e.rotation.z)*Math.min(1,t*10);return}n.ph+=t*(n.rate+Math.max(0,n.vel.y)*1.5);for(let[e,i]of n.wings)e.rotation.z=i*(Math.sin(n.ph)*.95+.15)}function p_(n,t){let e=Array.from({length:10},()=>{let{g:i,wings:r}=h_(n,qn(.55,.8));return i.visible=!1,{g:i,wings:r,pos:new A,vel:new A,target:new A,side:1,crossing:!1,ph:yh()*6,rate:11,glide:0,next:1,yaw:0,roll:0}});return function(r,s,o){for(let a of e){if(!o){a.g.visible=!1;continue}if(!a.g.visible||a.pos.z>s.z+6||a.pos.z<s.z-140){let l=s.z-qn(30,120);if(!t(l)){a.g.visible=!1;continue}Qw(a,l)}tA(a,r),eA(a,r)}}}var vh=[-1,1];function m_(){let n=new me,t=st(0,0,0,n),e=K(11036730),i=K(6962722),r=[],s=[];U(new Xt(.7,.75,1.7),e,0,1.6,0,t),U(new Xt(.55,.5,.2),K(16052454),0,1.7,-.86,t);let o=st(0,1.9,.75,t);U(new Xt(.32,.9,.35),e,0,.4,.05,o).rotation.x=.35,U(new Xt(.34,.36,.7),e,0,.85,.35,o);for(let l of vh)U(new tn(.1,.35,4),e,l*.18,1.1,.2,o).rotation.z=-l*.6;let a=(l,c)=>{let u=st(l,1.3,c?.65:-.65,t),h=st(0,0,0,u),d=c?.65:.67,f=c?0:.25,p=m=>U(new Xt(.12,d+.06,.12),i,0,-d/2,0,m);h.rotation.x=f,p(h);let x=st(0,-d,0,h);x.rotation.x=-2*f,p(x),r.push(u),s.push({g:x,base:-2*f,sign:c?1:-.8})};for(let l of[!0,!1])for(let c of vh)a(c*.22,l);return n.userData={body:t,legs:r,knees:s},ar(n),Mi(n),n}function g_(n,t){let e=st(0,0,0,n),i=st(0,0,0,e),r=K(Dn([9075306,6969932,10127992])),s=K(15394008),o=K(3813416),a=[],l=.55;e.scale.setScalar(t),U(new Xt(.75,.72,1.6),r,0,1.45,0,i),U(new Xt(.62,.5,.5),s,0,1.38,.72,i);let c=st(0,1.6,.8,i);c.rotation.x=l,U(new Xt(.36,.8,.4),s,0,.35,0,c);let u=st(0,.78,.1,c);u.rotation.x=-.4,U(new Xt(.34,.34,.62),r,0,0,.18,u),U(new Xt(.26,.24,.16),o,0,-.04,.5,u);for(let h of vh)nA(u,h),U(new Xt(.06,.06,.04),Ce(1118481),h*.17,.06,.24,u);for(let h of[.6,-.6])for(let d of vh){let f=st(d*.24,1.15,h,i);U(new Xt(.15,1.15,.15),r,0,-.57,0,f),U(new Xt(.18,.12,.2),o,0,-1.12,.02,f),a.push(f)}return U(new Xt(.2,.2,.16),s,0,1.6,-.82,i),e.userData={body:i,legs:a,neck:c,neckX:l},ar(e),Mi(e),e}function nA(n,t){let e=K(14207144),i=st(t*.12,.18,0,n);i.rotation.set(-.6,0,-t*.45),U(new Yt(.035,.045,.95,5),e,0,.45,0,i);for(let[r,s]of[[.35,.9],[.65,-.8],[.85,.7]])U(new Yt(.025,.03,.35,4),e,0,r,.12,i).rotation.x=s}var x_=Math.PI,Xr=[-1,1];function ze(n,t,[e,i,r],[s,o,a],{tilt:l=0,seg:c=28}={}){let u=U(new jt(1,c,Math.round(c*.7)),t,e,i,r,n),h=u.geometry.attributes.position;for(let d=0;d<h.count;d++){let f=h.getX(d),p=h.getY(d),x=h.getZ(d),m=Math.hypot(f,p,x)/(Math.abs(f)**3+Math.abs(p)**3+Math.abs(x)**3)**(1/3);h.setXYZ(d,f*m,p*m,x*m)}return u.geometry.computeVertexNormals(),u.scale.set(s,o,a),u.rotation.x=l,u}var v_=n=>{let t=new me;return t.userData={body:st(0,0,0,t),legs:[],knees:[],kneeBend:n},t};function S_(n){return ar(n),Mi(n),n}function M_(n,t,e,i,r){let s=st(0,-e,0,t);return s.rotation.x=i,n.push({g:s,base:i,sign:r?1:-.8}),s}function E_(){let n=v_(.7),{body:t}=n.userData,e=K(15902384),i=K(14715544);ze(t,e,[0,.64,0],[.36,.31,.62],{seg:40}),ze(t,e,[0,.67,-.46],[.335,.285,.32]),ze(t,e,[0,.65,.4],[.32,.275,.28]),ze(t,e,[0,.6,.6],[.24,.21,.2]);let r=st(0,.7,.66,t);r.rotation.x=.18,ze(r,e,[0,0,.12],[.24,.21,.2]),ze(r,e,[0,-.06,.38],[.15,.13,.16]),U(new Yt(.13,.13,.06,20),i,0,-.06,.53,r).rotation.x=x_/2;for(let o of Xr)U(new jt(.022,10,6),Ce(5909040),o*.05,-.06,.565,r),U(new jt(.03,10,8),Ce(1118481),o*.15,.08,.3,r),ze(r,e,[o*.16,.22,.22],[.1,.025,.12],{tilt:.7}).rotation.z=o*.35;for(let o of Xr)__(n,o*.21,.42,!0);for(let o of Xr)__(n,o*.22,-.48,!1);let s=st(0,.84,-.76,t);return U(new on(.07,.022,8,16,5),i,0,0,-.04,s).rotation.y=x_/2,Object.assign(n.userData,{tail:s,tailX:0}),S_(n)}function __(n,t,e,i){let{body:r,legs:s,knees:o}=n.userData,a=K(15902384),l=st(t,i?.4:.55,e,r),c=st(0,0,0,l);i||(c.rotation.x=-.45,ze(c,a,[0,-.084,0],[.115,.15,.162],{seg:20}),c=st(0,-.2,0,c),c.rotation.x=.85,ze(c,a,[0,0,0],[.06,.0675,.07125],{seg:14}));let u=i?.19:.165,[h,d]=i?[.09,.1]:[.1,.12];ze(c,a,[0,-u*.36,0],[h,u*.66,d],{seg:20});let f=M_(o,c,u,i?0:-.4,i);ze(f,a,[0,0,0],[.06875,.0825,.0715],{seg:14}),U(new Qi(.055,.016,6,12),a,0,-.069,0,f),ze(f,a,[0,-.129,.005],[.06325,.0605,.066],{seg:12}),U(new Yt(.0595,.07,.06,14),K(6965828),0,-.162,.012,f),s.push(l)}function b_(){let n=v_(.8),{body:t}=n.userData,e=rA(),i=K(16052972),r=K(15245472);ze(t,e,[0,1.06,-.02],[.42,.42,.95],{seg:40}),ze(t,e,[0,1.09,.56],[.37,.39,.48]),ze(t,e,[0,1.12,-.64],[.39,.36,.44]);for(let o of Xr)ze(t,e,[o*.24,1.34,-.7],[.13,.1,.16]);ze(t,e,[0,.86,.02],[.37,.24,.72]),ze(t,e,[0,1.2,.96],[.24,.3,.38],{tilt:-.35}),ze(t,i,[0,.9,.98],[.08,.22,.26]),iA(t,e,i,r),ze(t,r,[0,.62,-.42],[.19,.12,.2]);for(let o of Xr)for(let a of[-.08,.08])U(new Yt(.022,.026,.1,8),r,o*.08,.49,-.42+a,t);for(let o of Xr)y_(n,e,o*.24,.66,!0);for(let o of Xr)y_(n,e,o*.25,-.7,!1);let s=st(0,1.44,-1,t);return U(new Qi(.03,.8,4,10),i,0,-.42,0,s),ze(s,K(1908002),[0,-.9,0],[.065,.13,.065],{seg:14}),s.rotation.x=.12,Object.assign(n.userData,{tail:s,tailX:.12}),sA(n,e),S_(n)}function iA(n,t,e,i){let r=st(0,1.22,1.22,n);r.rotation.x=.55,ze(r,t,[0,0,.1],[.23,.21,.26]),ze(r,e,[0,-.02,.38],[.17,.15,.25]),ze(r,i,[0,-.04,.58],[.2,.135,.12]);for(let s of Xr)U(new Xt(.05,.05,.02),Ce(5909040),s*.08,-.03,.69,r),U(new jt(.035,12,8),Ce(1118481),s*.205,.05,.18,r),ze(r,t,[s*.3,.08,0],[.13,.04,.075]).rotation.z=-s*.15,U(new tn(.04,.17,10),K(15260864),s*.15,.22,-.04,r).rotation.set(-.5,0,-s*.6)}function y_(n,t,e,i,r){let{body:s,legs:o,knees:a}=n.userData,l=.36,c=.3,u=st(e,.78,i,s),h=st(0,0,0,u);r||(h.rotation.x=c),ze(h,t,[0,-l*.3,r?.01:0],[r?.1:.13,l*.72,r?.13:.18]);let d=M_(a,h,l,r?0:-c,r);ze(d,t,[0,0,0],[.068,.075,.072],{seg:16}),U(new Qi(.055,.24,6,14),t,0,-.16,0,d),U(new Yt(.07,.085,.1,16),K(3814448),0,-.37,.012,d),o.push(u)}function rA(){let n=Array.from({length:20},()=>new Pe(Dn([-1,1])*de(.15,.45),de(.75,1.55),de(-1.05,1.3),de(.17,.32))),t=new gs({color:16777215});return t.customProgramCacheKey=()=>"cowSpots",t.onBeforeCompile=e=>{e.uniforms.uSpots={value:n},e.vertexShader=`attribute vec3 aRoot;
varying vec3 vRoot;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vRoot = aRoot;`),e.fragmentShader=`uniform vec4 uSpots[20];
varying vec3 vRoot;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float d = 9.0;
      for (int i = 0; i < 20; i++) { vec3 q = vRoot - uSpots[i].xyz; q.y *= 1.15; d = min(d, length(q) / uSpots[i].w); }
      float f = smoothstep(0.93, 1.0, d);
      if (vRoot.y < 0.42) f = 1.0;
      diffuseColor.rgb = mix(vec3(0.0116, 0.0116, 0.0152), vec3(0.905, 0.888, 0.838), f);`)},t}function sA(n,t){n.updateMatrixWorld(!0);let e=new A;n.traverse(i=>{if(i.material!==t)return;let r=i.geometry.attributes.position,s=new Float32Array(r.count*3);for(let o=0;o<r.count;o++)e.fromBufferAttribute(r,o).applyMatrix4(i.matrixWorld).toArray(s,o*3);i.geometry.setAttribute("aRoot",new Te(s,3))})}var{rr:di,rnd:up,pick:oA}=Kt,Sh=[0,Math.PI,Math.PI,0],aA={stride:9,bob:.7,swing:.8,phases:[0,0,1.6,1.6]},hp={pig:{slow:.42,stride:7.4,bob:.03,swing:.42,phases:Sh},cow:{slow:.36,stride:3.9,bob:.03,swing:.34,phases:Sh},reindeer:{stride:1.6,bob:.08,swing:.55,phases:Sh}},T_=(n,t)=>({...n,stride:t*n.stride});function w_(n,{landAt:t,worldAt:e}){let i=[],r=3;function s(u,h,d,f,p,x,m){u.position.set(-h*d,qe,f),u.rotation.y=h*Math.PI/2,n.add(u),i.push({obj:u,t:p,sd:h,speed:x,gait:m})}let o={forest(u,h,d){r=di(7,13);for(let f=0;f<d;f++)s(m_(),u,40+f*3.5,h+di(-3,3),-f*.35,di(13,16),aA)},farm(u,h,d){r=di(6,11);let f=oA(["pig","cow"]),p=di(3.2,4.2)*hp[f].slow,x=T_(hp[f],p);for(let m=0;m<d;m++){let g=f==="pig"?E_():b_(),_=di(9,18)+m*3;s(g,u,_,h+di(-4,4),up(),p,x)}},fell(u,h,d){r=di(9,15);let f=di(6,7.5),p=T_(hp.reindeer,f);for(let x=0;x<d+1;x++)s(g_(null,di(.9,1.05)),u,34+x*2.6,h+di(-4,4),-x*.25,f,p)}};function a(u){let[{obj:h}]=i.splice(u,1);n.remove(h),bo(h)}function l(u,h,d){if(r-=u,r<=0&&o[d]){let f=up()<.5?-1:1,p=h.z-di(65,110),x=1+Math.floor(up()*3);t(p)&&e(p)===d?o[d](f,p,x):r=1}for(let f=i.length-1;f>=0;f--){let p=i[f],x=p.obj.position;p.t+=u,p.t>0&&(x.x+=p.sd*p.speed*u,lA(p.obj.userData,p.t,p.gait)),(Math.abs(x.x)>46&&p.t>1||x.z>h.z+20||!t(x.z))&&a(f)}}function c(){for(;i.length;)a(0)}return{update:l,clear:c}}function lA({body:n,legs:t,knees:e,kneeBend:i=1,tail:r,tailX:s,neck:o,neckX:a},l,{stride:c,bob:u,swing:h,phases:d}){let f=l*c;n.position.y=Math.abs(Math.sin(f))*u,n.rotation.x=Math.cos(f)*.15*u/.7;for(let p=0;p<t.length;p++)t[p].rotation.x=Math.sin(f+d[p])*h;if(e)for(let p=0;p<e.length;p++){let{g:x,base:m,sign:g}=e[p];x.rotation.x=m+g*Math.max(0,-Math.cos(f+Sh[p]))*1.2*i}r&&(r.rotation.z=Math.sin(l*2.2)*.18,r.rotation.x=s+Math.sin(f*2)*.05),o&&(o.rotation.x=a+Math.sin(f*2)*.03)}var{rr:Sl,rnd:C_}=Kt,A_=20,R_=40;function cA(n){let t=new me;return t.userData.geese=Array.from({length:9},(e,i)=>{let r=Math.ceil(i/2)*(i%2?1:-1),s=mh(t,1.4);return s.position.set(-n*Math.abs(r)*2.6,0,r*2.6),s.rotation.y=n*Math.PI/2,s}),t}function I_(n){let t=10,e=null,i=0,r=1,s=0,o=0;function a(){e&&(n.remove(e),bo(e),e=null)}function l(c,u,h,d){if(t-=c,t<=0&&d&&(t=Sl(22,35),r=C_()<.5?-1:1,e=cA(r),s=Sl(38,55),o=Sl(110,160),i=0,n.add(e)),!e)return;i+=c;let{geese:f}=e.userData;e.position.set(h.x-r*(180-360*i/A_),s+Math.sin(i*.5)*2,h.z-o);for(let p=0;p<f.length;p++)for(let[x,m]of f[p].userData.wings)x.rotation.z=m*Math.sin(u*4+p*.6)*.5;i>A_&&a()}return{update:l,clear:a}}function uA(){let n=new me,t=["#e8332b","#ffd21f","#1f5fbf","#ffffff","#2fb34a","#ff9a1f"],e=Ht(64,32,s=>{for(let o=0;o<8;o++)s.fillStyle=t[o%t.length],s.fillRect(o*8,0,8,32)}),i=[];U(new jt(9,16,12),At(e),0,14,0,n).scale.y=1.2,U(new tn(4,6,16,1,!0),At(e),0,3.5,0,n).rotation.x=Math.PI,U(Je(2.2,1.6,2.2,1),At(Ut.planks(9071176)),0,-1.5,0,n);for(let[s,o]of[[-1,-1],[1,-1],[-1,1],[1,1]])i.push(new A(s,-.7,o),new A(s*2.6,1,o*2.6));let r=new kt().setFromPoints(i);return n.add(new fs(r,new Rr({color:3811872}))),n}function P_(n){let t=uA(),e=15,i=0,r=0;return t.visible=!1,n.add(t),function(o,a,l){e-=o,e<=0&&i<=0&&(e=Sl(40,60),i=R_,r=(C_()<.5?-1:1)*Sl(60,120)),t.visible=i>0,t.visible&&(i-=o,r-=Math.sign(r)*o*1.5,t.position.set(l.x+r,70+Math.sin(a*.3)*4,l.z-330),t.scale.setScalar(Math.min(1,i/3,(R_-i)/3)))}}var{rr:fp,rnd:L_}=Kt,dp="255,244,200";function hA(){return Ht(16,64,n=>{let t=n.createLinearGradient(0,0,0,64);t.addColorStop(0,`rgba(${dp},0)`),t.addColorStop(.3,`rgba(${dp},.55)`),t.addColorStop(1,`rgba(${dp},0)`),n.fillStyle=t,n.fillRect(0,0,16,64);let e=n.createLinearGradient(0,0,16,0);e.addColorStop(0,"rgba(0,0,0,1)"),e.addColorStop(.5,"rgba(0,0,0,0)"),e.addColorStop(1,"rgba(0,0,0,1)"),n.globalCompositeOperation="destination-out",n.fillStyle=e,n.fillRect(0,0,16,64)})}function N_(n){let t=hA(),e=Array.from({length:8},()=>{let i=new bn({map:t,transparent:!0,depthWrite:!1,blending:vs,fog:!1,opacity:0,side:ye}),r=new oe(new De(1,1),i);return r.userData.ph=L_()*6,n.add(r),r});return function(r,s,o,a){for(let l of e){let c=l.position,u=l.material;(c.z>o.z+5||Math.abs(c.z-o.z)>200)&&(c.set((L_()<.5?-1:1)*fp(7,24),qe+12,o.z-fp(40,160)),l.scale.set(fp(2.5,6),30,1)),l.lookAt(o.x,c.y,o.z),l.rotation.z=.35;let h=(.22+Math.sin(s*.7+l.userData.ph)*.08)*a;u.opacity+=(h-u.opacity)*Math.min(1,r*1.5),l.visible=u.opacity>.01}}}var fA=new Set(["forest","rainforest","farm"]);function D_(n,{landAt:t,worldAt:e}){let i=w_(n,{landAt:t,worldAt:e}),r=N_(n),s=u_(n),o=a_(n,f=>t(f)&&e(f)==="fell"),a=P_(n),l=p_(n,f=>e(f)==="cave"),c=i_(n),u=I_(n);function h(f,p,{cam:x,region:m,grey:g,night:_,playing:M}){let v=m.env;i.update(f,x,v),r(f,p,x,v==="forest"?(1-g)*(1-_*.6):0),s(f,p,x,fA.has(v)&&_<.5),o(f,x,v==="fell"),l(f,x,v==="cave"),c(f,p,x,m.leaves),u.update(f,p,x,M),a(f,p,x)}function d(){i.clear(),u.clear()}return{update:h,clear:d}}var Oo={clear:{dark:0,grey:0,rain:0,snow:0,fogNear:1,fogFar:1},cloudy:{dark:.22,grey:.45,rain:0,snow:0,fogNear:.85,fogFar:.85},rain:{dark:.32,grey:.6,rain:.75,snow:0,fogNear:.6,fogFar:.7},mist:{dark:.12,grey:.5,rain:0,snow:0,fogNear:.08,fogFar:.38},snow:{dark:.08,grey:.25,rain:0,snow:1,fogNear:.75,fogFar:.8}},dA=Object.keys(Oo.clear),Mh=new It(9279654),U_=30;function O_(n,t){return new xn({transparent:!0,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uCam:{value:new A},uAmt:{value:0}},vertexShader:`uniform float uTime; uniform vec3 uCam; uniform float uAmt; varying float vA; ${n}`,fragmentShader:`varying float vA; ${t}`})}function pA(){let t=[],e=[];for(let s=0;s<1400;s++){let o=[de(-32,32),de(0,34),de(-70,6)];t.push(...o,...o),e.push(0,1)}let i=new kt;i.setAttribute("position",new vt(t,3)),i.setAttribute("off",new vt(e,1));let r=O_(`attribute float off;
      void main(){ vec3 p = position; p.y = mod(p.y - uTime * 30.0, 34.0) - 4.0; p += uCam; p += off * vec3(0.35, -1.6, 0.6);
        vA = step(fract(position.x * 7.13 + position.z * 3.7), uAmt) * (0.55 - off * 0.35);
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,"void main(){ if (vA < 0.01) discard; gl_FragColor = vec4(0.82, 0.88, 0.96, vA); }");return new fs(i,r)}function mA(){let t=[];for(let r=0;r<1100;r++)t.push(de(-30,30),de(0,30),de(-66,0));let e=new kt;e.setAttribute("position",new vt(t,3));let i=O_(`void main(){ vec3 p = position; float ph = position.x * 1.7 + position.z * 0.9;
        p.y = mod(p.y - uTime * 3.0, 30.0) - 4.0; p.x += sin(uTime * 1.2 + ph) * 0.9; p.z = mod(p.z + uTime * 12.0, 66.0) - 60.0; p += uCam;
        vA = step(fract(position.x * 5.31 + position.z * 2.7), uAmt);
        vec4 mv = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = clamp(110.0 / -mv.z, 1.5, 7.0); }`,`void main(){ if (vA < 0.5) discard; vec2 q = gl_PointCoord - 0.5; float a = smoothstep(0.25, 0.08, dot(q, q));
        if (a < 0.01) discard; gl_FragColor = vec4(1.0, 1.0, 1.0, 0.9 * a); }`);return new ds(e,i)}var gA=["#ff3b30","#ff9500","#ffcc00","#34c759","#32ade6","#5856d6","#af52de"];function xA(){let n=Ht(8,64,o=>{let a=o.createLinearGradient(0,0,0,64),l=o.createLinearGradient(0,0,0,64);gA.forEach((c,u)=>a.addColorStop(.15+u*.7/6,c));for(let[c,u]of[[0,0],[.2,1],[.8,1],[1,0]])l.addColorStop(c,`rgba(0,0,0,${u})`);o.fillStyle=a,o.fillRect(0,0,8,64),o.globalCompositeOperation="destination-in",o.fillStyle=l,o.fillRect(0,0,8,64)}),t=380,e=new er(t,t+60,64,1,0,Math.PI),{uv:i,position:r}=e.attributes;for(let o=0;o<r.count;o++)i.setXY(o,.5,(Math.hypot(r.getX(o),r.getY(o))-t)/60);let s=new bn({map:n,transparent:!0,opacity:0,depthWrite:!1,fog:!1,blending:vs,side:ye});return new oe(e,s)}function F_(n){let t={...Oo.clear},e=pA(),i=mA(),r=xA(),s=Oo.clear,o=0;e.frustumCulled=i.frustumCulled=!1;for(let h of[e,i,r])h.visible=!1,n.add(h);function a(h){Oo[h]!==s&&(s===Oo.rain&&h==="clear"&&(o=U_),s=Oo[h])}function l(h,d,f,p){let x=h.material.uniforms;x.uTime.value=f,x.uCam.value.copy(p.position),x.uAmt.value=d,h.visible=d>.02}function c(h,d,f){let p=1-Math.exp(-h*.5);for(let m of dA)t[m]+=(s[m]-t[m])*p;l(e,t.rain,d,f),l(i,t.snow,d,f),o=Math.max(0,o-h);let x=Math.min(1,o/4,(U_-o)/4)*.55*(1-t.grey);r.material.opacity+=(x-r.material.opacity)*Math.min(1,h*2),r.visible=r.material.opacity>.01,r.position.set(f.position.x*.8+120,-40,f.position.z-700)}function u(h,d,f,p,x){let{a:m,b:g,c:_}=h.material.uniforms;m.value.lerp(Mh,t.grey*.75),g.value.lerp(Mh,t.grey*.5),_.value.lerp(Mh,t.grey*.65),m.value.multiplyScalar(1-t.dark*.5),_.value.multiplyScalar(1-t.dark*.35),d.color.lerp(Mh,t.grey*.55).multiplyScalar(1-t.dark*.35),d.near*=t.fogNear,d.far*=t.fogFar,f.intensity*=1-t.dark,p.intensity*=1-t.dark*.45;for(let M of x.children)M.material.color.setScalar(1-t.grey*.45-t.dark*.25)}return{update:c,apply:u,set:a,cur:t}}var qr=F_(be),G_=D_(be,{landAt:n=>[n+5,n,n-5].every(t=>Ux(t)===$d)&&!Ox(n,16)&&!Fx(n),worldAt:n=>Po(n)?.type==="farm@field"?"farm@field":oh(n).env}),_A=Array.from({length:4},()=>{let n=mh(be,1.2),t=new A(de(-30,30),de(12,30),de(-120,-60));return{gull:n,off:t,ph:ae()*6}});function B_(n,t){for(let{gull:e,off:i,ph:r}of _A){e.position.set(t.x+i.x+Math.sin(n*.3+r)*8,i.y+Math.sin(n*.7+r)*2,t.z+i.z);for(let[s,o]of e.userData.wings)s.rotation.z=o*Math.sin(n*5+r)*.5}}var Eh=Math.PI,_r=fr+.13,Fo=-10.8,Ml=.6,k_=Ml-Fo,pp=2.6,{side:H_,top:yA}=nh();function vA(n){let t=new me,e=K(4866104),i=K(4016692);for(let r of[-1,0,1])U($e(k_-1.3,.2,.12),e,(Fo+Ml-1.3)/2,_r-.15,r,t);for(let r=Fo+.2;r<=Ml+.01;r+=2.24){U($e(.16,.22,pp+.5),e,Math.min(r,Ml-1.2),_r-.36,0,t);for(let s of[-1.42,1.42]){let o=s>0&&Math.abs(r+3.6)<.8,a=o?_r-.12:_r+.22,l=-1.4;U(new Yt(.19,.2,a-l,14),H_,r,(l+a)/2,s,t),U(new Yt(.19,.19,.012,14),yA,r,a+.004,s,t),U(new Yt(.205,.205,.5,10),i,r,.05,s,t),_n(r,s,.32,n)}}n.add(zu(t))}function SA(n){let e=(2.575-_r)/5,i=pp-.3;for(let r=1;r<=4;r++){let s=.45*(5-r),o=e*r,a=Fo+s/2,l=_r+(o-.05)/2,c=Io(s,i,{seed:4+r,joists:[-.8,.8]});c.position.set(a,_r+o,0);let u=Io(o-.05,i,{seed:6+r,joists:[]});u.rotation.z=-Eh/2,u.position.set(Fo+s,l,0),n.add(c,u),U($e(s-.06,o-.05,i-.06),K(6183506),a-.03,l,0,n)}}function MA(n){let t=st(-3.2,fr,1.2,n);t.rotation.y=Eh,U(new Yt(.1,.11,fr+3.25,10),H_,0,(.45-fr)/2,0,t),U(new on(.42,.12,6,14),K(15217451),0,1.1,.12,t);for(let e=0;e<4;e++){let i=U(new on(.42,.125,10,3,.4),K(16053492),0,1.1,.12,t);i.rotation.z=e*Eh/2+.2}}function EA(){let n=new me,t=Io(k_,pp,{seed:3,joists:[-1,0,1]});return t.position.set((Fo+Ml)/2,_r,0),n.add(t),vA(n),SA(n),MA(n),Mi(n),be.add(n),n}var bA=()=>Ht(32,32,n=>{n.fillStyle="#e0a85a",n.fillRect(0,0,32,32),n.strokeStyle="rgba(140,82,30,.85)",n.lineWidth=2;for(let t=-32;t<64;t+=8)n.beginPath(),n.moveTo(t,0),n.lineTo(t+32,32),n.stroke(),n.beginPath(),n.moveTo(t,32),n.lineTo(t+32,0),n.stroke()});function TA(n){let t=st(Un.x+.03,_r,-.85,n),e=K(16748480,{emissive:3805216}),i=K(8014380,{emissive:1970184});t.scale.setScalar(1.05),U(new Yt(.17,.17,.012,14),e,.03,.006,.01,t).scale.z=.75,U(new Yt(.08,.08,.012,10),i,-.09,.008,-.07,t).scale.z=.8,U(new jt(.095,12,8),e,0,.055,0,t).scale.set(1.18,.62,1.18),U(new jt(.088,12,8),i,-.01,.15,0,t);let r=st(-.012,.19,-.012,t);return r.rotation.set(-.45,0,.12),U(new tn(.078,.25,12),At(bA()),0,.125,0,r),U(new on(.076,.016,5,14),K(13142592),0,.004,0,r).rotation.x=Eh/2,Mi(t),t}var Go=EA(),z_=TA(Go);var wA=matchMedia("(prefers-reduced-motion: reduce)"),bh=()=>wA.matches;var mp=16.666666666666668,AA=1e3/30;function V_({levels:n,start:t,onChange:e}){let i=new Float32Array(45),r=new Float32Array(n).fill(3),s=t,o=n-1,a=0,l=0,c=0,u=0,h=1,d=0,f=mp,p=1/0,x=0,m=0;function g(){i.fill(0),a=l=c=u=d=0,h=1}function _(v){s=v,e(s),g()}function M(v){if(p=Math.min(p,v),++x<90)return!1;let w=p>25?AA:mp;return p=1/0,x=0,w===f?!1:(f=w,!0)}return{get level(){return s},exclude(v){m=v},frame(v){if(!(v>0)||v>500||M(v))return g();let w=f/mp,S=Math.min(Math.max(1,v-m),34*w),y=i[a];if(h-=Math.max(1,v-m)/1e3,m=0,c+=S-y,u+=(S>25*w)-(y>25*w),i[a]=S,a=(a+1)%45,l<45&&l++,l<45||h>0)return;let E=c/45;if(E>17.5*w)return s===0?void 0:(r[s]=Math.min(60,r[s]*2),_(s-1));d=E<17*w&&u===0?d+S/1e3:0,s<o&&d>r[s+1]&&_(s+1)},limit(v){o=Math.min(v,n-1),s>o&&_(o)}}}var W_={minFilter:gn,magFilter:gn},RA="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",CA=new De(2,2),IA=new xs;function gp(n,t,e){let i=new xn({uniforms:n,vertexShader:RA,fragmentShader:t,depthTest:!1,depthWrite:!1,...e}),r=new os;return r.add(new oe(CA,i)),s=>{wn.setRenderTarget(s),wn.render(r,IA)}}var Os=new En(Be.w,Be.h,{...W_,samples:2}),xp=new En(Be.w>>1,Be.h>>1,{...W_,depthBuffer:!1}),X_=new En(1,1,{depthBuffer:!1}),Th={value:Os.texture},wh={value:Be.aspect},_p={value:new rt(.5,2)},Yr={flash:{value:0},warm:{value:1},glow:{value:1},gold:{value:0},rays:{value:0},sunOn:{value:0},sunUv:_p},PA=gp({t:Th,asp:wh,sunUv:_p,rays:Yr.rays},`uniform sampler2D t; uniform float asp, rays; uniform vec2 sunUv; varying vec2 vUv;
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
  }`),LA=gp({t:Th,sunUv:_p,asp:wh},`uniform sampler2D t; uniform vec2 sunUv; uniform float asp; varying vec2 vUv;
  void main(){
    float v = 0.0;
    for (int i = 0; i < 9; i++) {
      float a = float(i) * 0.698; vec2 o = i == 8 ? vec2(0.0) : vec2(cos(a) / asp, sin(a)) * 0.035;
      v += smoothstep(0.35, 0.8, dot(texture2D(t, clamp(sunUv + o, vec2(0.02), vec2(0.98))).rgb, vec3(0.299, 0.587, 0.114)));
    }
    gl_FragColor = vec4(vec3(v / 9.0), 0.08);
  }`,{transparent:!0}),NA={value:0},DA=gp({t:Th,g:{value:xp.texture},vt:{value:X_.texture},asp:wh,bgOn:NA,bgCol:{value:new A(169/255,219/255,251/255)},...Yr},`uniform sampler2D t, g, vt; uniform float flash, warm, glow, gold, sunOn, asp, bgOn; uniform vec3 bgCol; uniform vec2 sunUv; varying vec2 vUv;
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
  }`);function UA(n){Th.value=n,Yr.sunOn.value>.001&&(wn.autoClear=!1,LA(X_),wn.autoClear=!0),PA(xp),DA(null)}function q_(n,t){wn.setRenderTarget(Os),wn.render(n,t),UA(Os.texture)}var OA=null;function Y_(n,t){let e=s=>Math.max(2,Math.round(s*n/2)*2),i=e(Be.w),r=e(Be.h);Os.samples!==t&&(Os.samples=t,Os.dispose()),Os.setSize(i,r),xp.setSize(Math.max(1,i>>1),Math.max(1,r>>1))}ku(()=>{wh.value=Be.aspect,OA?.setSize(Be.w,Be.h)});var K_=(n,t,e)=>(1-e)*n+e*t;var Z_=()=>Math.max(0,ke.startZ-re.z),FA=()=>Math.min(1,Z_()/hr.rampLen),GA=()=>Math.max(0,Z_()-hr.rampLen);var Ah=()=>ke.phase==="title"?0:ke.phase==="takeoff"?hr.speedMin*Math.min(1,ke.takeT/Xu):Math.min(hr.speedCap,K_(hr.speedMin,hr.speedMax,FA())+GA()/1e3);var BA={sv:"SVENSKA",en:"ENGLISH",es:"ESPA\xD1OL",fr:"FRAN\xC7AIS",no:"NORSK",da:"DANSK",fi:"SUOMI"},J_=n=>Object.hasOwn(BA,n);function kA(){let n=Ku("masen.lang");if(J_(n))return n;for(let t of window.__deviceLanguages||navigator.languages){let e=String(t).toLowerCase().slice(0,2);if(e==="nb"||e==="nn")return"no";if(J_(e))return e}return"en"}var x4=kA();var $_={hair:["none","quiff","long"],color:["blond","brown","black","ginger","pink","clown"],glasses:["none","round","hearts","stars","shades"],neck:["none","redtie","bowtie","stripetie","pearls","scarf"],suit:["none","disco"]},yp=[{slot:"hair",id:"quiff",at:100},{slot:"neck",id:"redtie",at:250},{slot:"glasses",id:"hearts",at:500},{slot:"color",id:"brown",at:800},{slot:"neck",id:"bowtie",at:1200},{slot:"color",id:"black",at:1800},{slot:"glasses",id:"stars",at:2500},{slot:"neck",id:"stripetie",at:3500},{slot:"hair",id:"long",at:4500},{slot:"color",id:"ginger",at:6e3},{slot:"neck",id:"pearls",at:8e3},{slot:"glasses",id:"shades",at:1e4},{slot:"neck",id:"scarf",at:12500},{slot:"color",id:"pink",at:16e3},{slot:"color",id:"clown",at:2e4},{slot:"suit",id:"disco",at:3e4}],j_=(n,t)=>n==="color"&&t==="blond"?j_("hair","quiff"):yp.find(e=>e.slot===n&&e.id===t)?.at??0,HA={hair:"none",color:"blond",glasses:"none",neck:"none",suit:"none"};function Q_(n,t=1/0){let e={...HA};if(n&&typeof n=="object")for(let i of Object.keys($_))$_[i].includes(n[i])&&j_(i,n[i])<=t&&(e[i]=n[i]);return e}var t1=n=>{let t=Ju(n);return Array.isArray(t)?t:[]},T4=new Set(t1("masen.seen").filter(n=>Object.hasOwn(Ld,n)));var vp=Zu("masen.flaps");var zA=({slot:n,id:t})=>`${n}:${t}`,w4=new Set(t1("masen.fresh").filter(n=>yp.some(t=>zA(t)===n&&t.at<=vp)));var e1=Q_(Ju("masen.look"),vp),VA=[],n1=n=>VA.push(n);var i1=new A(0,-1,0),Sp=new Mn,Mp=new Mn,r1=new A,s1=new A,Fn=new A,El=n=>({swing:null,back:-1,dir:n.rest.clone(),vel:new A,...n});function Rh(n,t,e,i,r){n.pivot.getWorldQuaternion(Sp).invert(),r1.copy(i1).applyQuaternion(Sp),s1.copy(i).applyQuaternion(Sp);let s=1+.35*Math.sin(e*19+n.phase)*Math.min(1,i.length());Fn.copy(n.rest).addScaledVector(r1,n.weight).addScaledVector(s1,n.drag*s),Fn.y=Math.min(Fn.y,-.15),Fn.normalize(),n.back>-1&&WA(n,r),n.vel.addScaledVector(Fn.sub(n.dir),n.stiff*t).multiplyScalar(Math.exp(-n.damp*t)),n.dir.addScaledVector(n.vel,t).normalize(),n.swing.quaternion.setFromUnitVectors(i1,n.dir)}function WA({pivot:n,back:t},e){if(Mp.multiplyQuaternions(e.quaternion,n.quaternion),Fn.applyQuaternion(Mp),Fn.y<t){Fn.x*=.35;let i=Math.sqrt((1-t*t)/Math.max(1e-6,Fn.x*Fn.x+Fn.z*Fn.z));Fn.set(Fn.x*i,t,Fn.z*i)}Fn.applyQuaternion(Mp.invert())}var we=(n,t,e,i=0,r=0,s=0)=>U(t,e,i,r,s,n);function Kr(n,t,e=28,i=12){let r=new li(n.map(h=>new A(...h))),{normals:s,binormals:o}=r.computeFrenetFrames(e,!1),a=[],l=[],c=[],u=new A;for(let h=0;h<=e;h++){let d=h/e,f=t(d),p=s[h],x=o[h];r.getPointAt(d,u);for(let m=0;m<=i;m++){let g=m/i*Math.PI*2,_=Math.cos(g)*f,M=Math.sin(g)*f;a.push(u.x+_*p.x+M*x.x,u.y+_*p.y+M*x.y,u.z+_*p.z+M*x.z),l.push(m/i,d)}}for(let h=0;h<e;h++)for(let d=0;d<i;d++){let f=h*(i+1)+d,p=f+i+1;c.push(f,f+1,p,p,f+1,p+1)}for(let h of[0,1]){let d=a.length/3,f=h*e*(i+1);r.getPointAt(h,u),a.push(u.x,u.y,u.z),l.push(.5,h);for(let p=0;p<i;p++)c.push(f+p+(1-h),f+p+h,d)}return Ch(a,l,c)}function Ch(n,t,e){let i=new kt;return i.setIndex(e),i.setAttribute("position",new vt(n,3)),i.setAttribute("uv",new vt(t,2)),i.computeVertexNormals(),i}function Bo(n,t,e=.006){let i=new tr(n,{depth:t,bevelEnabled:!0,bevelThickness:e,bevelSize:e,bevelSegments:2,curveSegments:16});return i.translate(0,0,-t/2),i}var Gi=(n,t,e,i)=>Bo(ja(n,t),e,i);function Ep(n){let t=new zn,e=n/2;return t.moveTo(0,-.9*e),t.bezierCurveTo(-.35*e,-.55*e,-1.05*e,-.2*e,-.95*e,.32*e),t.bezierCurveTo(-.85*e,.82*e,-.2*e,.9*e,0,.45*e),t.bezierCurveTo(.2*e,.9*e,.85*e,.82*e,.95*e,.32*e),t.bezierCurveTo(1.05*e,-.2*e,.35*e,-.55*e,0,-.9*e),t}function bp(n){let t=new zn,e=n/2,i=e*.48;for(let r=0;r<10;r++){let s=Math.PI/2+r*Math.PI/5,o=r%2?i:e;t[r?"lineTo":"moveTo"](Math.cos(s)*o,Math.sin(s)*o-e*.08)}return t.closePath(),t}var hn=[.236,.115,-.27],Tp=.35,o1=(n,t)=>new bn({color:n,transparent:!0,opacity:t,depthWrite:!1,side:ye}),XA=o1(13627135,.3),qA=o1(16777215,.85);function Ih(n,t,e,i){for(let c of[-1,1]){let u=st(c*(hn[0]+.012),hn[1],hn[2],n);u.rotation.y=c*(Math.PI/2+Tp),i(u,c)}let r=(c,u)=>[c*(hn[0]+.012+u*Math.sin(Tp)*.074),hn[1]+.01,hn[2]+u*Math.cos(Tp)*.074],s=r(-1,-1),o=r(1,-1),a=()=>e,l=[s,[s[0]*.5,hn[1]+.06,-.42],[0,hn[1]+.075,-.445],[o[0]*.5,hn[1]+.06,-.42],o];we(n,Kr(l,a,20,8),t);for(let c of[-1,1]){let u=[r(c,1),[c*.25,hn[1]+.02,-.1],[c*.21,hn[1]-.01,.02]];we(n,Kr(u,a,12,8),t)}}function Ph(n,t,e,i,r,s,o){we(n,new De(t,e),qA,i,r,s).rotation.z=o}var YA={round(n){let t=K(14264368,{emissive:4862464});Ih(n,t,.009,e=>{we(e,new on(.074,.011,8,28),t),we(e,new Ci(.07,28),XA,0,0,-.002),Ph(e,.012,.07,-.02,.012,-.004,-.7)})},hearts(n){let t=K(16727435,{emissive:5900842}),e=K(9047877,{emissive:3801112}),i=Bo(Ep(.19),.018,.005),r=Bo(Ep(.15),.012,.003);Ih(n,t,.01,s=>{we(s,i,t,0,.005,.004),we(s,r,e,0,.007,-.008),Ph(s,.014,.05,-.03,.03,-.016,-.6)})},stars(n){let t=K(16765471,{emissive:5915136}),e=K(3811978,{emissive:1707850}),i=Bo(bp(.2),.018,.005),r=Bo(bp(.15),.012,.003);Ih(n,t,.01,(s,o)=>{s.rotation.z=o*.15,we(s,i,t,0,.005,.004),we(s,r,e,0,.007,-.008),Ph(s,.012,.045,-.02,.025,-.016,-.6)})},shades(n){let t=K(1842210,{emissive:657932}),e=K(1382174,{emissive:329226}),i=[[-.085,.05],[.085,.05],[.08,-.01],[.04,-.065],[-.04,-.065],[-.08,-.01]],r=i.map(([a,l])=>[a*.84,l*.8]),s=Gi(i,.3,.016,.005),o=Gi(r,.3,.012,.003);Ih(n,t,.011,a=>{we(a,s,t,0,0,.004),we(a,o,e,0,0,-.008),Ph(a,.012,.06,-.03,.01,-.016,-.7)})}};function a1(n){let t=st(0,hn[1],hn[2],n),e={};for(let[i,r]of Object.entries(YA))e[i]=st(0,-hn[1],-hn[2],t),r(e[i]);return{mount:t,items:e}}var{lerp:bl,smoothstep:Ap}=Oe,Zr=[0,.04,-.14],Fs=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)};function c1(n,{width:t,wave:e,turns:i,phase:r,light:s,flat:o=.45,segments:a=24,dark:l=.62}){let c=[];for(let p=0;p<=14;p++){let x=p/14,m=n(x),g=e*Ap(x,.05,.5),_=r+x*i*Math.PI*2;c.push([m[0]+Math.sin(_)*g,m[1],(m[2]+Math.cos(_)*g*.55)/o])}let u=p=>t*Math.min(1,.55+p*2.2)*(1-p*p)**.7+.003,h=Kr(c,u,a,8);h.scale(1,1,o),h.computeVertexNormals();let{uv:d}=h.attributes,f=new Float32Array(d.count*3);for(let p=0;p<d.count;p++){let x=bl(l,1.15+s,Ap(d.getY(p),0,.8));f.set([x,x*(1+s*.4),x*(1+s*.8)],p*3)}return h.setAttribute("color",new Te(f,3)),h}function l1(n,t,e){we(n,pr(t,!1),e);for(let i of t)i.dispose()}function KA(n,t){let e=t/6,i=-.34+e*.4,r=-.09+e*.4;return c1(o=>{let a=-.06+o*(1.85-e*.95),l=bl(i,r,Math.sin(o*Math.PI/2)),c=(l-Zr[2])/.36,u=Math.sqrt(Math.max(.2,1-c*c*(c<0?1:.35)));return[n*Math.sin(a)*.235*u,Zr[1]+Math.cos(a)*.246*u-Math.max(0,l-.05)*.55,l]},{width:.05,wave:.016,turns:1.1,phase:t*1.3+n,light:.3*Fs(t,n+3),flat:.8,segments:18,dark:.66})}function ZA(n,t,e){let i=n*3+t,r=(.92-e*.2)*(.78+.3*Fs(i,1)),s=(t-1)*.034,o=(t-1)*.055+(Fs(i,2)-.5)*.07,a=[0,.028,.008][t];return c1(c=>[s+(o-s)*c,.03-(r+.03)*c,-.02+a+.075*Math.sin(c*Math.PI*.6)],{width:t===1?.076:.066,wave:.036+.014*Fs(i,3),turns:1.7+.6*Fs(i,4),phase:n*.55+t*1.9+Fs(i,5)*1.2,light:i%5===1?.8:.3*Fs(i,6)})}var wp=17;function u1(n,t){let e=[-1,1].flatMap(i=>[0,1,2,3,4,5,6].map(r=>KA(i,r)));return l1(n,e,t),Array.from({length:wp},(i,r)=>{let s=(r/(wp-1)-.5)*3.1,o=Math.abs(Math.sin(s)),a=r%2?.96:1,l=st(Zr[0]+Math.sin(s)*.205*a,Zr[1]+.1-o*.02,Zr[2]+Math.cos(s)*.25*a,n),c=st(0,0,0,l);return l.rotation.y=s,l1(c,[0,1,2].map(u=>ZA(r,u,o)),t),El({pivot:l,swing:c,rest:new A(0,bl(-.3,-1,o),bl(1,.35,o)).normalize(),stiff:40,damp:6,weight:.45,drag:1.1,phase:r*1.7*(9/wp),back:bl(-.2,-1,Ap(o,.35,.85))})})}var h1={blond:15910748,brown:9062946,black:2827555,ginger:14243870,pink:16744383},f1=[16726832,16749824,16766474,3458905,689407,12540658,16734900],p1=({hair:n,color:t})=>t==="clown"?"afro":n,JA=()=>$t("look.hair",()=>Ht(32,32,n=>{n.fillStyle="#fff",n.fillRect(0,0,32,32);for(let t=0;t<32;t++){let e=[.1,.22,.05,.16,.28,.08,.18,.12][t%8];n.fillStyle=`rgba(40,25,10,${e})`,n.fillRect(t,0,1,32)}})),Tl=(n,t)=>At(JA(),{color:h1[n]??h1.blond,emissive:n==="black"?1446416:1972756,...t&&{vertexColors:!0}});function $A(n,t){let e=r=>r<.72?(.075+.06*Math.sin(r/.72*Math.PI/2))*(.12+.88*Math.sqrt(Math.min(1,r/.22))):.135*(1-(r-.72)/.28)**.75+.012;we(n,Kr([[0,.185,.09],[0,.225,-.02],[0,.28,-.12],[0,.32,-.26],[0,.3,-.37],[0,.24,-.41],[0,.19,-.36]],e),t);for(let r of[-1,1]){let s=[[r*.085,.165,.06],[r*.1,.19,-.04],[r*.115,.23,-.13],[r*.1,.26,-.25],[r*.08,.23,-.33],[r*.06,.19,-.33]];we(n,Kr(s,o=>e(o)*.75),t)}}function jA(n){let t=[],e=new It,i=(s,o,a,l,c,u,h)=>{if(Math.hypot(Math.abs(s)-hn[0],o-hn[1],a-hn[2])<l+.07)return;let d=new jt(l,c,u),f=new Float32Array(d.attributes.position.count*3);d.translate(s,o,a),e.setHex(f1[h%f1.length]);for(let p=0;p<f.length;p+=3)e.toArray(f,p);d.setAttribute("color",new Te(f,3)),t.push(d)},r=(s,o,a)=>{for(let l=0;l<s;l++){let c=1-(l+.5)/s*2,u=Math.sqrt(1-c*c),h=l*2.39996+o;a(l,Math.cos(h)*u,c,Math.sin(h)*u)}};r(150,0,(s,o,a,l)=>{if(l<-.25&&a<.35||a<-.55)return;let c=1-s%5*.03;i(o*.36*c,.17+a*.3*c,-.06+l*.37*c,.07+s%4*.008,12,9,s*3)}),r(90,1.2,(s,o,a,l)=>{l<-.3&&a<.3||a<-.6||i(o*.29,.15+a*.24,-.06+l*.3,.085,10,8,s*5)}),n.add(new oe(pr(t,!1),K(16777215,{vertexColors:!0,emissive:1973790})));for(let s of t)s.dispose()}function QA(n){let{position:t,skinIndex:e,skinWeight:i}=n.geometry.attributes,r=new A,s=new A;return[-1,1].map(o=>{r.set(o*.214,.02,-.11);let a=0,l=1/0;for(let f=0;f<t.count;f++){let p=s.fromBufferAttribute(t,f).distanceToSquared(r);p<l&&(l=p,a=f)}let c=new jt(1,14,10);c.scale(.03,.085,.05),c.translate(r.x,r.y,r.z);let u=c.attributes.position.count*4,h=new Uint16Array(u),d=new Float32Array(u);for(let f=0;f<u;f++)h[f]=e.getComponent(a,f%4),d[f]=i.getComponent(a,f%4);return c.setAttribute("skinIndex",new Te(h,4)),c.setAttribute("skinWeight",new Te(d,4)),c})}function d1(n,t,e){let i=n.geometry.clone(),{position:r,normal:s,uv:o}=i.attributes,a=25,l=r.count/a-1,c=[];for(let f=0;f<r.count;f++){let p=.66*(r.getY(f)-Zr[1])/.236+.75*(r.getZ(f)-Zr[2])/.312;e||(p=Math.min(p,(Math.floor(f/a)/l-.5-.06*(r.getX(f)/.22)**2)*4)),c.push(p<=-.14);let x=Oe.lerp(-.03,.02,Oe.smoothstep(p,-.14,.14));r.setXYZ(f,r.getX(f)+s.getX(f)*x,r.getY(f)+s.getY(f)*x,r.getZ(f)+s.getZ(f)*x),o.setXY(f,f%a/(a-1)*5,0)}let u=i.index.array,h=[];for(let f=0;f<u.length;f+=3){let p=u.slice(f,f+3);p.every(x=>c[x])||h.push(...p)}if(i.setIndex(h),e)i.setAttribute("color",new Te(new Float32Array(r.count*3).fill(.66),3));else{let f=[i,...QA(n)];i=pr(f,!1);for(let p of f)p.dispose()}let d=new us(i,t);return d.position.copy(n.position),d.frustumCulled=!1,d.visible=!1,n.parent.add(d),d.bind(n.skeleton,n.bindMatrix),d}function m1(n,t){let e=st(0,.12,-.1,n),i=()=>st(0,-.12,.1,e),r={quiff:i(),long:i(),afro:i()},s={quiff:d1(t,Tl("blond",!1),!1),long:d1(t,Tl("blond",!0),!0)};$A(r.quiff,Tl("blond",!1));let o=u1(r.long,Tl("blond",!0));return jA(r.afro),{mount:e,items:r,locks:o,dye(a){for(let[l,c]of Object.entries(s)){let u=Tl(a,l==="long");c.material=u,r[l].traverse(h=>{h.isMesh&&(h.material=u)})}},showScalp(){for(let[a,l]of Object.entries(s))l.visible=r[a].visible&&r[a].scale.x>.85}}}var g1=(n,t)=>$t(`look.knit${n}${t}`,()=>{let e=Ht(64,64,i=>{t&&(i.translate(64,0),i.rotate(Math.PI/2)),i.fillStyle="#ff8a1e",i.fillRect(0,0,64,64);for(let r=0;r<64;r+=8)for(let s=0;s<64;s+=8){i.fillStyle="rgba(120,40,0,.45)",i.fillRect(s+3.5,r,1,8),i.fillStyle="rgba(255,200,120,.4)";for(let o of[-1,1])i.save(),i.translate(s+4+o*1.8,r+4),i.rotate(o*.5),i.beginPath(),i.ellipse(0,0,1.3,3.2,0,0,Math.PI*2),i.fill(),i.restore();i.fillStyle="rgba(0,0,0,.18)",i.fillRect(s,r+7,8,1)}});return e.wrapS=e.wrapT=Yn,e.repeat.set(...n),e});function tR(n,t,e){let i=new li(n.map(([h,d])=>new A(0,h,d))),r=24,s=i.getSpacedPoints(r),o=i.getLength(),a=[],l=[],c=[];for(let h=0;h<=r;h++){let d=s[h],f=i.getTangentAt(h/r),p=new A(0,-f.z,f.y),x=t(h/r),m=-(h/r)*o;for(let[g,_]of[[-1,-1],[1,-1],[1,1],[-1,1]])a.push(g*x,d.y+p.y*_*e*.5,d.z+p.z*_*e*.5),l.push(g*x,m)}for(let h=0;h<r;h++)for(let d=0;d<4;d++){let f=h*4+d,p=h*4+(d+1)%4;c.push(f,p,p+4,f,p+4,f+4)}let u=r*4;return c.push(0,2,1,0,3,2,u,u+1,u+2,u,u+2,u+3),Ch(a,l,c)}function x1(n,t,e,i,r){let o=[],a=[],l=[],c=0,u=null;for(let h=0;h<=64;h++){let d=h/64*Math.PI*2,f=n+.008*Math.sin(d*3+r)+.005*Math.sin(d*5+r*2),p=i+.01*Math.sin(d*2+r),x=Math.cos(d),m=Math.sin(d);u&&(c+=Math.hypot(x*f-u[0],m*f-u[1])),u=[x*f,m*f];for(let[g,_]of[[-e/2,-t/2],[e/2,-t/2],[e/2,t/2],[-e/2,t/2]])o.push(x*(f+g),m*(f+g),p+_),a.push(c,_)}for(let h=0;h<64;h++)for(let d=0;d<4;d++){let f=h*4+d,p=h*4+(d+1)%4;l.push(f,f+4,p,p,f+4,p+4)}return Ch(o,a,l)}function _1(n,t,e,i,r,s){let o=[[.075,0],[.075,-.05],[.035,-.085],[-.02,-.095],[-.08,-.085],[-e,-.07]];we(n,tR(o,a=>i*(.85+.2*a),.022),r,t).rotation.y=t*1.5;for(let a=0;a<5;a++){let l=t-i+(a+.5)*(2*i/5),c=.05+a%2*.012,u=new Yt(.006,.004,c,4);we(n,u,s,l*1.02,-e-c/2+.005,-.07).rotation.z=(a-2)*.08}}function y1(n){let t={emissive:1710618},e=At(g1([3.2,12],!0),t),i=At(g1([12,3.2],!1),t),r=st(0,.1,-.64,n);r.rotation.x=.28,we(r,x1(.27,.11,.026,.045,.4),e),we(r,x1(.285,.11,.026,-.05,2.1),e);let s=st(.08,-.15,-.73,n),o=st(0,0,0,s),a=K(16747038,t);return _1(o,-.04,.36,.05,i,a),_1(o,.045,.29,.046,i,a),{pivot:s,swing:o}}var wl=[0,.17,-.6],Gs=.248,Cp=Math.PI/4,ko=[0,wl[1]-Gs*Math.sin(Cp),wl[2]-Gs*Math.cos(Cp)];function Lh(n,t){let e=st(wl[0]-ko[0],wl[1]-ko[1],wl[2]-ko[2],n),i=.075,r=Gs-.02;e.rotation.x=Cp,e.scale.x=.95;let s=new Yt(Gs,Gs,i,64,1,!0),{uv:o}=s.attributes;for(let a=0;a<o.count;a++)o.setXY(a,o.getX(a)*Math.PI*2*Gs,o.getY(a)*i);s.rotateX(Math.PI/2),we(e,s,t);for(let a of[-1,1]){let l=new er(r,Gs,64);a<0&&l.rotateY(Math.PI),we(e,l,t,0,0,a*i/2)}}function Ip(n,t,{corners:e,depth:i,knot:r,knotDepth:s}){for(let a of[-1,1]){let l=e.map(([c,u])=>[a*c,u]);we(n,Gi(l,.3,i,.008),t,0,0,-.015)}let o=[[-r,r],[r,r],[r,-r],[-r,-r]];we(n,Gi(o,.35,s,.008),t,0,0,-.025)}var eR=()=>$t("look.dots",()=>{let n=Ht(32,32,t=>{t.fillStyle="#d8261e",t.fillRect(0,0,32,32),t.fillStyle="#fff";for(let[e,i,r]of[[8,8,2.6],[24,24,2.6],[24,8,3.2],[8,24,3.2]])t.beginPath(),t.arc(e,i,r,0,Math.PI*2),t.fill()});return n.repeat.set(5,5),n});function nR(n){let t=At(eR(),{emissive:1710618});Ip(n,t,{corners:[[.025,.025],[.15,.075],[.16,-.075],[.025,-.025]],depth:.04,knot:.035,knotDepth:.06}),Lh(n,t)}var v1=(n,t,e)=>$t("look.tie"+n+t,()=>{let i=Ht(32,32,r=>{r.fillStyle=n,r.fillRect(0,0,32,32),r.fillStyle=t;for(let s=-32;s<64;s+=16)r.beginPath(),r.moveTo(s,0),r.lineTo(s+e,0),r.lineTo(s+e+32,32),r.lineTo(s+32,32),r.closePath(),r.fill()});return i.repeat.set(7,7),i});function S1(n,t){let e=st(0,0,0,n),i=At(t,{emissive:1710618}),r=[[-.036,-.045],[.036,-.045],[.078,-.4],[0,-.5],[-.078,-.4]],s=[[-.045,.012],[.045,.012],[.032,-.058],[-.032,-.058]];return we(e,Gi(r,.18,.022),i,0,0,-.012),we(e,Gi(s,.2,.045),i,0,0,-.02),Lh(n,i),e}var iR=new nr({color:16511722,specular:16777215,shininess:90,emissive:3814190});function rR(n){let i=[];for(let s=0;s<24;s++){let o=s/24*Math.PI*2,a=Math.cos(o),l=Math.max(0,-a)**2,c=new jt(.03+.012*l*l,14,10);i.push(we(n,c,iR,Math.sin(o)*.278,.125+a*.262-l*.05,-.67+a*.075-l*.03))}let r=-1;return{putOn(s){r=s?0:-1;for(let o of i)o.scale.setScalar(s?.001:1)},update(s){r<0||(r+=s,i.forEach((o,a)=>{let l=Oe.clamp((r-a*.035)/.12,0,1);o.scale.setScalar(Math.max(.001,l<1?l*1.3:1))}),r>24*.035+.15&&(r=-1))}}}var Rp=[0,.11,-.65],sR=[0,.2,-.67],M1=.5;function E1(n){let t=st(...sR,n),e=st(-Rp[0],-Rp[1],-Rp[2],t),i=st(...ko,n),r={redtie:st(0,0,0,i),stripetie:st(0,0,0,i),bowtie:st(0,0,0,i),pearls:st(0,0,0,e),scarf:st(0,0,0,e)};t.rotation.x=M1;let s={redtie:S1(r.redtie,v1("#d8261e","#a8160f",5)),stripetie:S1(r.stripetie,v1("#1d3f8f","#ffcf1f",6))};nR(r.bowtie);let o=rR(r.pearls),{pivot:a,swing:l}=y1(r.scarf);a.rotation.x=-M1;let c=El({pivot:i,rest:new A(0,-1,-.18).normalize(),stiff:55,damp:7,weight:1,drag:1.6,phase:.4}),u=El({pivot:a,swing:l,rest:new A(.15,-1,.1).normalize(),dir:new A(0,-1,0),stiff:45,damp:6,weight:1,drag:1.9,phase:1.3});return{items:r,ties:s,pearls:o,tie:c,scarf:u}}var oR=()=>$t("look.sequins",()=>{let n=Ht(64,64,t=>{t.fillStyle="#5a1a8a",t.fillRect(0,0,64,64);let e=["#ffd84a","#f4f4ff","#ff5ad8","#7ae8ff","#c08aff"];for(let i=0,r=0;i<64;i+=5,r++)for(let s=r%2*2.5;s<64;s+=5)t.fillStyle=e[Math.floor((s*7+i*3+r)%e.length)],t.beginPath(),t.arc(s,i,2.1,0,Math.PI*2),t.fill()});return n.wrapS=n.wrapT=Yn,n.repeat.set(5,3),n}),Nh=[.78,.68,1.6],Pp=.62,Dh=-.32,aR=.45,Lp=-.52,Np=n=>Pp*Math.min(1,Math.max(0,(n-Dh)/(aR-Dh)));function lR(){let n=new jt(.5,72,48),{position:t,uv:e}=n.attributes,i=n.index.array,r=[];for(let a=0;a<t.count;a++){let l=Math.atan2(t.getY(a),t.getX(a))/(Math.PI*2)+.5;e.setXY(a,l,(t.getZ(a)/.5+1)*.5)}let s=new A,o=new A;for(let a=0;a<i.length;a+=3){s.set(0,0,0);for(let d=0;d<3;d++)s.add(o.fromBufferAttribute(t,i[a+d]));let{x:l,y:c,z:u}=s.divideScalar(s.length()||1);u<Lp&&Math.abs(l)<Np(c)||r.push(i[a],i[a+1],i[a+2])}return n.setIndex(r),n}function cR(){let t=Math.sqrt(1-Lp*Lp),e=Math.sqrt(t*t-Pp*Pp),i=[],r=(a,l)=>{let c=-Math.sqrt(Math.max(0,1-a*a-l*l)),u=new A(a*.5*Nh[0],l*.5*Nh[1]+.005,c*.5*Nh[2]);i.push(u.multiplyScalar(1.012))},s=a=>Dh+(e-Dh)*(a/14);for(let a=0;a<=14;a++)r(-Np(s(a)),s(a));let o=Math.asin(e/t);for(let a=1;a<12;a++){let l=Math.PI-o-(Math.PI-2*o)*(a/12);r(Math.cos(l)*t,Math.sin(l)*t)}for(let a=14;a>=0;a--)r(Np(s(a)),s(a));return new Pa(new li(i),160,.026,10,!1)}function b1(n){let t=st(0,0,0,n),e=l=>new nr(l),i=e({map:oR(),specular:16777215,shininess:110,emissive:2755136}),r=e({color:1315864,specular:9079456,shininess:70,side:ye}),s=e({color:16762938,specular:16777215,shininess:120,emissive:3810304});we(t,lR(),i,0,.005,0).scale.set(...Nh),we(t,cR(),r);for(let l of[-1,1]){let c=st(l*.13,-.1,.55,t),u=[[-.11,0],[.11,0],[.07,-.62],[0,-.68],[-.06,-.6]];c.rotation.set(-1.25,0,l*.12),we(c,Gi(u,.2,.02,.006),i)}let o=st(...ko,t),a=[[.025,.025],[.14,.07],[.15,-.07],[.025,-.025]];return Lh(o,s),Ip(o,s,{corners:a,depth:.035,knot:.03,knotDepth:.05}),{items:{disco:t},bow:o}}var uR=new A,hR=1/30;function fR(){let n=new Map;return{show(t,e,i){n.delete(t),i&&(e||t.visible)?(n.set(t,{t:0,on:e}),t.visible=!0,e&&t.scale.setScalar(.001)):(t.visible=e,t.scale.setScalar(1))},update(t){for(let[e,i]of n){i.t+=t;let r=Math.min(1,i.t/(i.on?.42:.16)),s=1+Math.sin(r*Math.PI*1.5)*(1-r)*.55-(1-r)**3;r<1?e.scale.setScalar(Math.max(.001,i.on?s:1-r)):(e.scale.setScalar(1),e.visible=i.on,n.delete(e))}}}}var T1=(n,t)=>({x:0,v:0,step(e){this.v+=(-n*this.x-t*this.v)*e,this.x+=this.v*e}});function w1(n){let{body:t,head:e,headSkin:i}=n.userData,r=m1(e,i),s=a1(e),o=E1(t),a=b1(t),l={hair:r,glasses:s,neck:o,suit:a};for(let{items:S}of Object.values(l))for(let y of Object.values(S))y.visible=!1;n.traverse(S=>{S.isMesh&&(S.castShadow=!0)});let{locks:c}=r,{tie:u,scarf:h,pearls:d}=o,f=fR(),p=T1(160,9),x=T1(120,8),m=new A,g={},_=0;function M(S,y=!1){let E={...S,hair:p1(S)};r.dye(S.color);for(let[C,{items:R}]of Object.entries(l)){let P=R[g[C]],D=R[E[C]];P!==D&&(P&&f.show(P,!1,y),D&&f.show(D,!0,y&&E[C]!=="pearls"),E[C]==="pearls"&&d.putOn(y),o.ties[E[C]]&&(u.swing=o.ties[E[C]],u.dir.copy(u.rest),u.vel.set(0,0,0)))}r.showScalp(),a.bow.visible=S.neck==="none",g=E}function v(S,y=uR){if(!(S<=0)){if(S=Math.min(S,hR),_+=S,f.update(S),r.showScalp(),d.update(S),p.step(S),x.step(S),r.mount.scale.set(1-p.x*.45,1+p.x,1-p.x*.45),r.mount.rotation.x=x.x,g.hair==="long")for(let E of c)Rh(E,S,_,y,e);o.ties[g.neck]&&Rh(u,S,_,y,e),g.neck==="scarf"&&Rh(h,S,_,y,e)}}return{apply:M,update:v,poke:{stroke(S){p.v-=3.2*S,x.v+=2.4*S;for(let y of c)y.vel.add(m.set(0,.2,1.6*S))},boing(S){p.v+=6*S},shake(S){x.v+=3*S;for(let y of c)y.vel.add(m.set((Math.random()-.5)*3*S,.4,0));u.vel.x+=2*S},adjust(S){for(let y of[u,h])y.vel.x+=2.5*S,y.vel.z-=S}},glasses:s.mount}}var{lerp:Ho,clamp:A1,smoothstep:R1}=Oe,bi=t_();bi.scale.setScalar(.52);be.add(bi);var Dp={x:re.x,y:re.y,z:re.z},Jr={x:re.x,y:re.y,z:re.z,vx:0,vy:0};function P1(){Dp.x=Jr.x=re.x,Dp.y=Jr.y=re.y,Dp.z=Jr.z=re.z}var Op=w1(bi);Op.apply(e1);n1(n=>Op.apply(n));var Uh={yaw:0,pitch:0,hit:0};function dR(n){let t=n%4.6,e=(t-2.7)/.62,i=0;if(e>=0&&e<3){let r=e%1;i=r<.22?R1(r,0,.22):r<.36?1:1-R1(r,.36,.75)}return Uh.yaw=t>2.2?.04:Math.sin(n*.55)*.45+Math.sin(n*1.9)*.08,Uh.pitch=.16+Math.sin(n*1.6)*.03*(1-i)-.625*i,Uh.hit=i>.97?1:0,Uh}var Up=n=>n*n*(3-2*n),C1=(n,t,e,i)=>n<.3?Ho(t,e,Up(n/.3)):n<.72?Ho(e,i,Up((n-.3)/.42)):Ho(i,t,Up((n-.72)/.28)),I1=new A;function L1(n,t){let{wings:e,body:i,legs:r}=bi.userData,{phase:s,caught:o}=ke;re.flapT=Math.min(1,re.flapT+n/.34);let a=.16+Math.sin(t*2.6)*.05,l=-.1+Math.sin(t*2.6-.6)*.04;re.flapT<1&&(a=C1(re.flapT,a,.95,-.65),l=C1(re.flapT,l,-.5,.45)),s==="dead"&&(a=re.onGround?.9:.6+Math.sin(t*(o?40:30))*(o?.7:.4),l=re.onGround?.3:-.6);let c=s==="title"?1:s==="takeoff"?Math.max(0,1-ke.takeT/.22):0;for(let m of e)m.shoulder.rotation.set(-.3*c,-1.45*c,a*(1-c)+.04*c),m.shoulder.scale.x=1-.56*c,m.hand.rotation.z=l*(1-c);r.visible=c>.4;let u=s==="title"?dR(t):null,h=u?u.pitch:A1(re.vy*.035,-.55,.4),d=A1(-re.vx*.07,-.7,.7);i.rotation.y=Ho(i.rotation.y,u?u.yaw:0,Math.min(1,n*5)),i.rotation.x=u?h:Ho(i.rotation.x,o?-.9:h,Math.min(1,n*12)),r.rotation.x=-i.rotation.x,i.rotation.z=s==="dead"&&!o?i.rotation.z+re.spin*n:Ho(i.rotation.z,d,Math.min(1,n*8));let f=u?u.hit:0,p=z_.scale,x=Math.min(1,n*20);p.set(p.x+(1.05*(1+.05*f)-p.x)*x,p.y+(1.05*(1-.08*f)-p.y)*x,p.x),bi.position.set(Jr.x,Jr.y,Jr.z),I1.set(-re.vx*.04,-re.vy*.04,Ah()*.055),bi.updateMatrixWorld(!0),Op.update(n,I1)}var{clamp:Oh,lerp:pR,smoothstep:mR}=Oe,$r=new A(0,9,5),pi=new A,N1=new A,D1=new A,Bi=new A,Fp=(n,t)=>n.ceil?n.ceil(t.x,t.z):n.y1;function gR(n,t){let{z:e}=Go.position;N1.set(Un.x+6.2+Math.sin(n*.25)*.15,fr+1.5+Math.sin(n*.33)*.05,e-.2),D1.set(Un.x-2,fr+1.15,e-.28);let i=ke.phase==="title"?0:mR(ke.takeT/Xu,0,1);return $r.lerpVectors(N1,pi,i),Bi.lerpVectors(D1,Bi,i),pR(52,t,i)}function xR(n){for(let t of ah)pi.z>=t.z0+12||pi.z<=t.z1-3||(pi.y=Oh(pi.y,t.y0+.8,Fp(t,pi)-.7),Bi.y=Oh(Bi.y,t.y0+.3,Fp(t,Bi)-.3));$r.lerp(pi,Math.min(1,n*(ke.phase==="dead"?2:7)));for(let t of ah)$r.z<t.z0+1.5&&$r.z>t.z1-1&&($r.y=Oh($r.y,t.y0+.6,Fp(t,$r)-.5))}function U1(n,t){let{x:e,y:i,z:r,vx:s}=Jr,{phase:o,caught:a}=ke,l=Math.max(0,Ah()-hr.speedMin);pi.set(e*.8,Math.max(2.45,i+1.55+l*.025),r+3.35+l*.06),o==="dead"&&(pi.y=Math.max(pi.y,3.2)),Bi.set(e*.9,Math.max(1.55,i+.08),r-15),a&&(pi.y=i+2.5,pi.z=r+6,Bi.z=r,Bi.copy(a.look.lerp(Bi,1-Math.exp(-5*n))));let c=66+l*.6;if(o==="title"||o==="takeoff"?c=gR(t,c):xR(n),Xe.position.copy($r),ke.shake>0){let u=ke.shake*.6*(bh()?.15:1);Xe.position.x+=de(-1,1)*u,Xe.position.y+=de(-1,1)*u,ke.shake=Math.max(0,ke.shake-n*1.4)}Xe.lookAt(Bi),Xe.rotation.z+=Oh(-s*.018,-.18,.18),Xe.fov!==c&&(Xe.fov=c,Xe.updateProjectionMatrix())}var zo={deep:1007498,light:4174543},Fh={sea:{top:4165606,hor:15135999,mid:10472949,fog:14282492,near:50,far:280,hemi:1.25,sun:2.4,sunC:16773590,isl:1,mnt:1,...zo},forest:{top:3831469,hor:14215888,mid:9420718,fog:10929828,near:22,far:175,hemi:.95,sun:2,sunC:16773312,isl:0,mnt:0,...zo},desert:{top:3837664,hor:16773330,mid:15914660,fog:15916212,near:55,far:290,hemi:1.2,sun:2.8,sunC:16773320,isl:0,mnt:0,...zo},rainforest:{top:4097712,hor:13954248,mid:9356448,fog:9747608,near:18,far:150,hemi:1,sun:1.9,sunC:16773832,isl:0,mnt:0,...zo},farm:{top:4883140,hor:16180420,mid:13029296,fog:15259836,near:45,far:250,hemi:1.15,sun:2.4,sunC:16769712,isl:0,mnt:0,...zo},fell:{top:6262480,hor:15922943,mid:12900078,fog:15002872,near:35,far:230,hemi:1.35,sun:2.3,sunC:16774890,isl:0,mnt:1,deep:1722986,light:6986424},cave:{top:658966,hor:1317928,mid:922654,fog:659480,near:12,far:105,hemi:.62,sun:.35,sunC:10139864,isl:0,mnt:0,...zo}},Gh={day:{k:0,top:4165606,hor:15135999,mid:10472949,fog:14282492,sunC:16773590,sun:1,hemi:1,night:0,dir:new A(-.7,.85,-.3)},harbor:{k:.9,top:3828928,hor:16374976,mid:14212578,fog:15131100,sunC:16769730,sun:.92,hemi:.95,night:0,dir:new A(-.13,.37,-.92)},blue:{k:.82,top:1846378,hor:15771840,mid:6977720,fog:10134736,sunC:16763096,sun:.62,hemi:.82,night:.75,dir:new A(-.7,.35,-.8)},morning:{k:.6,top:5932744,hor:16771010,mid:13162736,fog:15656148,sunC:16771010,sun:.95,hemi:.95,night:0,dir:new A(.75,.6,.25)},cave:{k:0,top:658966,hor:1317928,mid:922654,fog:659480,sunC:10139864,sun:1,hemi:1,night:0,dir:new A(-.3,1,-.2)}};var{smoothstep:O1}=Oe,_R=520,ki=1,ni=1,Gp=1,Hh=["top","hor","mid","fog","sunC"],yR=["near","far","hemi","sun","isl","mnt"],F1=["k","sun","hemi","night"],Bp=n=>Object.fromEntries(Hh.map(t=>[t,new It(n[t])])),Rn={...Fh.sea,...Bp(Fh.sea)},kh=Gh[Jn[0].tod],yn={...kh,...Bp(kh),dir:kh.dir.clone()},Bh={...Bp(kh),dir:new A},$n=new It,Bs=null,G1=null,B1=0;function vR(n,t,e){for(let i of Hh)Bh[i].set(t[i]).lerp($n.set(n[i]),e);for(let i of F1)Bh[i]=t[i]+(n[i]-t[i])*e;return Bh.dir.copy(t.dir).lerp(n.dir,e),Bh}function k1(n,t){t!==Bs&&(G1=Bs,Bs=t,B1=Xe.position.z);let e=1-Math.exp(-n*1.3);SR(Fh[t.env],e);let i=MR(n);ER(i,e),qr.apply(Di,be.fog,an,lr,To),bR()}function SR(n,t){for(let s of Hh)Rn[s].lerp($n.setHex(n[s]),t);for(let s of yR)Rn[s]+=(n[s]-Rn[s])*t;let{uDeep:e,uLight:i}=As.userData.uniforms;e.value.lerp($n.setHex(n.deep),t),i.value.lerp($n.setHex(n.light),t);let r=Di.material.uniforms;r.a.value.copy(Rn.top),r.b.value.copy(Rn.hor),r.c.value.copy(Rn.mid),be.fog.color.copy(Rn.fog),be.fog.near=Rn.near,be.fog.far=Rn.far,lr.intensity=Rn.hemi,an.intensity=Rn.sun,an.color.copy(Rn.sunC),ur.position.y=-(1-Rn.isl)*90,ur.visible=Rn.isl>.02}function MR(n){let t=Bs.id==="harbor",e=G1?.id==="harbor"?B1-Xe.position.z:1/0,i=t?1:1-O1(e,40,_R);Gp=t?1:1-O1(e,0,90);let r=Gh[Bs.tod],s=1-Math.exp(-n*.5);i>.001&&!t&&(r=vR(Gh.harbor,r,i),s=1-Math.exp(-n*2.5));for(let l of Hh)yn[l].lerp($n.set(r[l]),s);for(let l of F1)yn[l]+=(r[l]-yn[l])*s;yn.dir.lerp(r.dir,s);let o=Di.material.uniforms,a=yn.k;return o.a.value.lerp(yn.top,a),o.b.value.lerp(yn.hor,a),o.c.value.lerp(yn.mid,a),be.fog.color.lerp(yn.fog,a),an.color.lerp(yn.sunC,a),an.intensity*=yn.sun,lr.intensity*=yn.hemi,cr.copy(yn.dir).normalize(),i}function ER(n,t){let e=Bs.env==="cave"?0:Bs.season==="winter"?.35:1,{grey:i}=qr.cur,r=e*(1-yn.night)*(1-i*.7)*(1-.3*n);ni+=(r-ni)*t,ki+=(.32*n*(1-i*.6)-ki)*t,Yr.gold.value=ki,an.color.lerp($n.set(16761466),.32*ni),an.intensity*=1+.1*ni,lr.color.copy(Lg).lerp($n.set(16771532),.45*ni),lr.groundColor.copy(Ng).lerp($n.set(6969924),.5*ni);let s=Di.material.uniforms;s.b.value.lerp($n.set(16767398),.26*ni),s.c.value.lerp($n.set(16770756),.1*ni),be.fog.color.lerp($n.set(16769725),.16*ni);let{uniforms:o,mat:a}=As.userData;ki>.001&&(o.uLight.value.lerp($n.set(4094096),.8*ki),o.uDeep.value.lerp($n.set(930918),.5*ki)),a.specular.setScalar(1-ki*1.1)}function bR(){let n=Di.material.uniforms;sp.color.copy(be.fog.color).lerp(n.a.value,.35).multiplyScalar(.82).lerp(n.b.value,1-Rn.mnt),op.color.copy(be.fog.color).lerp($n.set(16777215),.55).lerp(n.b.value,1-Rn.mnt),Us.visible=Rn.mnt>.03;let t=yn.night*(1-qr.cur.grey*.8);xl.material.opacity=t,xl.visible=_l.visible=t>.02,_l.material.opacity=Math.min(1,t*1.2)}var TR=new A(0,1,0),Vo=new A,zh=new A,kp=new A,Hp=new A,wR=new A;function AR(){Vo.set(re.x,0,re.z-Qa.ahead),zh.crossVectors(TR,cr).normalize(),kp.crossVectors(cr,zh);let n=2*Qa.half/an.shadow.mapSize.x,t=Vo.dot(zh),e=Vo.dot(kp);Vo.addScaledVector(zh,Math.round(t/n)*n-t).addScaledVector(kp,Math.round(e/n)*n-e),an.target.position.copy(Vo),an.position.copy(Vo).addScaledVector(cr,110)}var H1=()=>(1-yn.night)*(1-qr.cur.grey)*(ke.region.env==="cave"?0:1);function RR(n,t){Di.position.copy(n),ur.position.x=n.x,ur.position.z=n.z,To.position.set(n.x,0,n.z),Us.position.set(n.x*.9,0,n.z),xl.position.copy(n),_l.position.copy(n).add($x);let{cell:e,uniforms:i}=As.userData;As.position.set(Math.round(n.x/e)*e,0,Math.round(n.z/e)*e),i.uTime.value=t}function CR(){let{sd:n,sc:t,sz:e,sg:i}=Di.material.uniforms;n.value.copy(cr),t.value.copy(an.color),e.value=ki,i.value=(.35+.65*ni)*H1()}function IR(n){let{sunUv:t,sunOn:e,rays:i}=Yr;Hp.copy(n).addScaledVector(cr,400).project(Xe),t.value.set(Hp.x*.5+.5,Hp.y*.5+.5),Yr.warm.value=ni,e.value=cr.dot(Xe.getWorldDirection(wR))>.05?(.4+.6*ni)*H1():0,i.value=Gp*ki*e.value*Oe.smoothstep(1.25-t.value.y,0,.3)}function zp(n,t){let e=Xe.position;CR(),RR(e,t),AR(),B_(t,e),ke.region=oh(e.z-25),qr.update(n,t,Xe),Jx.update(n,t,e),k1(n,ke.region),IR(e),Go.visible=Math.abs(Go.position.z-re.z)<260,G_.update(n,t,{cam:e,region:ke.region,grey:qr.cur.grey,night:yn.night,playing:ke.phase!=="title"})}var Al=wn.domElement,Vp=[.4,.5,.6,.7,.85,1],V1=Vp.length-1,W1=bh(),X1=Jd("harbor");X1.position.z=40;be.add(X1);an.shadow.mapSize.set(2048,2048);var q1=n=>Y_(Vp[n],4),Y1=V_({levels:Vp.length,start:V1-1,onChange:q1});function PR(){let{clientWidth:n,clientHeight:t}=Al,e=t+parseFloat(getComputedStyle(Al.parentElement).top);Xe.setViewOffset(n,e,0,0,n,t)}var LR=24,NR=8,DR=2.6,K1=1.5,UR=.4,jr="perched",ks=0;function OR(){return jr==="perched"?scrollY>LR&&"leaving":jr==="leaving"?ks>DR&&"gone":jr==="gone"?scrollY<NR&&"landing":ks>K1&&"perched"}function FR(){let n=.6+1.6*Math.min(1.8,Xe.aspect);if(jr==="leaving"){let e=ks;return re.x=Un.x-1.5*e*e,re.y=Un.y+1.5*e+1.25*e*e,re.z=-n*(.45*e+.4*e*e),re.vy=1.5+2.5*e,bi.rotation.y=Math.min(1.1,.75*e),e}let t=Math.max(0,1-ks/K1);return re.x=Un.x-.8*t*t,re.y=Un.y+.5*t+2.4*t*t,re.z=n*(.7*t+2.4*t*t),re.vy=-2*t,bi.rotation.y=0,t}function GR(n){ks+=n;let t=OR();t&&(jr=t,ks=0,re.flapT=0),bi.visible=jr!=="gone";let e=jr==="leaving"||jr==="landing";e&&(ke.takeT=FR(),ke.phase="takeoff",re.flapT>=1&&ks%UR<n&&(re.flapT=0)),P1(),L1(n,Vh),ke.phase="title",re.x=Un.x,re.y=Un.y,re.z=re.vy=0,e||(bi.rotation.y=0)}var Vh=0;function Z1(n){Vh+=n,GR(n),U1(n,Vh),zp(n,Vh),wn.shadowMap.needsUpdate=!0,q_(be,Xe)}function J1(){q1(W1?V1:Y1.level),PR(),Z1(0)}ku(J1);for(let n=0;n<60;n++)zp(.25,0);J1();Al.classList.add("ready");Al.addEventListener("webglcontextlost",()=>Al.classList.remove("ready"));var z1=performance.now();function $1(n){requestAnimationFrame($1);let t=n-z1;z1=n,Y1.frame(t),Z1(Math.min(1/30,t/1e3))}W1||requestAnimationFrame($1);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
