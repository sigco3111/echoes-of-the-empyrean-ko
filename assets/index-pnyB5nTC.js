const q0="attached",Gf="detached";const ln="srgb",hr="srgb-linear",oc="linear",Ae="srgb";const X0="300 es";class yr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,a=s.length;o<a;o++)s[o].call(this,t);t.target=null}}}const yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let $0=1234567;const Vr=Math.PI/180,Kr=180/Math.PI;function Xi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[e&63|128]+yn[e>>8&255]+"-"+yn[e>>16&255]+yn[e>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function l0(i,t){return(i%t+t)%t}function Vf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Hf(i,t,e){return i!==t?(e-i)/(t-i):0}function Hr(i,t,e){return(1-e)*i+e*t}function Wf(i,t,e,n){return Hr(i,t,1-Math.exp(-e*n))}function qf(i,t=1){return t-Math.abs(l0(i,t*2)-t)}function Xf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function $f(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function jf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Yf(i,t){return i+Math.random()*(t-i)}function Zf(i){return i*(.5-Math.random())}function Kf(i){i!==void 0&&($0=i);let t=$0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Jf(i){return i*Vr}function Qf(i){return i*Kr}function tp(i){return(i&i-1)===0&&i!==0}function ep(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function np(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ip(i,t,e,n,s){const o=Math.cos,a=Math.sin,r=o(e/2),c=a(e/2),l=o((t+n)/2),h=a((t+n)/2),d=o((t-n)/2),f=a((t-n)/2),u=o((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(r*h,c*d,c*f,r*l);break;case"YZY":i.set(c*f,r*h,c*d,r*l);break;case"ZXZ":i.set(c*d,c*f,r*h,r*l);break;case"XZX":i.set(r*h,c*m,c*u,r*l);break;case"YXY":i.set(c*u,r*h,c*m,r*l);break;case"ZYZ":i.set(c*m,c*u,r*h,r*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Pi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Se(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Li={DEG2RAD:Vr,RAD2DEG:Kr,generateUUID:Xi,clamp:se,euclideanModulo:l0,mapLinear:Vf,inverseLerp:Hf,lerp:Hr,damp:Wf,pingpong:qf,smoothstep:Xf,smootherstep:$f,randInt:jf,randFloat:Yf,randFloatSpread:Zf,seededRandom:Kf,degToRad:Jf,radToDeg:Qf,isPowerOfTwo:tp,ceilPowerOfTwo:ep,floorPowerOfTwo:np,setQuaternionFromProperEuler:ip,normalize:Se,denormalize:Pi};class Bt{constructor(t=0,e=0){Bt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,a=this.y-t.y;return this.x=o*n-a*s+t.x,this.y=o*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class bi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,a,r){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3];const f=o[a+0],u=o[a+1],m=o[a+2],g=o[a+3];if(r===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(r===1){t[e+0]=f,t[e+1]=u,t[e+2]=m,t[e+3]=g;return}if(d!==g||c!==f||l!==u||h!==m){let v=1-r;const p=c*f+l*u+h*m+d*g,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const w=Math.sqrt(_),S=Math.atan2(w,p*y);v=Math.sin(v*S)/w,r=Math.sin(r*S)/w}const x=r*y;if(c=c*v+f*x,l=l*v+u*x,h=h*v+m*x,d=d*v+g*x,v===1-r){const w=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=w,l*=w,h*=w,d*=w}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,o,a){const r=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=o[a],f=o[a+1],u=o[a+2],m=o[a+3];return t[e]=r*m+h*d+c*u-l*f,t[e+1]=c*m+h*f+l*d-r*u,t[e+2]=l*m+h*u+r*f-c*d,t[e+3]=h*m-r*d-c*f-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,a=t._order,r=Math.cos,c=Math.sin,l=r(n/2),h=r(s/2),d=r(o/2),f=c(n/2),u=c(s/2),m=c(o/2);switch(a){case"XYZ":this._x=f*h*d+l*u*m,this._y=l*u*d-f*h*m,this._z=l*h*m+f*u*d,this._w=l*h*d-f*u*m;break;case"YXZ":this._x=f*h*d+l*u*m,this._y=l*u*d-f*h*m,this._z=l*h*m-f*u*d,this._w=l*h*d+f*u*m;break;case"ZXY":this._x=f*h*d-l*u*m,this._y=l*u*d+f*h*m,this._z=l*h*m+f*u*d,this._w=l*h*d-f*u*m;break;case"ZYX":this._x=f*h*d-l*u*m,this._y=l*u*d+f*h*m,this._z=l*h*m-f*u*d,this._w=l*h*d+f*u*m;break;case"YZX":this._x=f*h*d+l*u*m,this._y=l*u*d+f*h*m,this._z=l*h*m-f*u*d,this._w=l*h*d-f*u*m;break;case"XZY":this._x=f*h*d-l*u*m,this._y=l*u*d-f*h*m,this._z=l*h*m+f*u*d,this._w=l*h*d+f*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],a=e[1],r=e[5],c=e[9],l=e[2],h=e[6],d=e[10],f=n+r+d;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-c)*u,this._y=(o-l)*u,this._z=(a-s)*u}else if(n>r&&n>d){const u=2*Math.sqrt(1+n-r-d);this._w=(h-c)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(o+l)/u}else if(r>d){const u=2*Math.sqrt(1+r-n-d);this._w=(o-l)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(c+h)/u}else{const u=2*Math.sqrt(1+d-n-r);this._w=(a-s)/u,this._x=(o+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,a=t._w,r=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*r+s*l-o*c,this._y=s*h+a*c+o*r-n*l,this._z=o*h+a*l+n*c-s*r,this._w=a*h-n*r-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,a=this._w;let r=a*t._w+n*t._x+s*t._y+o*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=a,this._x=n,this._y=s,this._z=o,this;const c=1-r*r;if(c<=Number.EPSILON){const u=1-e;return this._w=u*a+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,r),d=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=o*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(j0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(j0.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,a=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*a,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*a,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,a=t.y,r=t.z,c=t.w,l=2*(a*s-r*n),h=2*(r*e-o*s),d=2*(o*n-a*e);return this.x=e+c*l+a*d-r*h,this.y=n+c*h+r*l-o*d,this.z=s+c*d+o*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,a=e.x,r=e.y,c=e.z;return this.x=s*c-o*r,this.y=o*a-n*c,this.z=n*r-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Lc.copy(this).projectOnVector(t),this.sub(Lc)}reflect(t){return this.sub(Lc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Lc=new I,j0=new bi;class ee{constructor(t,e,n,s,o,a,r,c,l){ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,a,r,c,l)}set(t,e,n,s,o,a,r,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=r,h[3]=e,h[4]=o,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,a=n[0],r=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],u=n[5],m=n[8],g=s[0],v=s[3],p=s[6],y=s[1],_=s[4],x=s[7],w=s[2],S=s[5],A=s[8];return o[0]=a*g+r*y+c*w,o[3]=a*v+r*_+c*S,o[6]=a*p+r*x+c*A,o[1]=l*g+h*y+d*w,o[4]=l*v+h*_+d*S,o[7]=l*p+h*x+d*A,o[2]=f*g+u*y+m*w,o[5]=f*v+u*_+m*S,o[8]=f*p+u*x+m*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],a=t[4],r=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*r*l-n*o*h+n*r*c+s*o*l-s*a*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],a=t[4],r=t[5],c=t[6],l=t[7],h=t[8],d=h*a-r*l,f=r*c-h*o,u=l*o-a*c,m=e*d+n*f+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/m;return t[0]=d*g,t[1]=(s*l-h*n)*g,t[2]=(r*n-s*a)*g,t[3]=f*g,t[4]=(h*e-s*c)*g,t[5]=(s*o-r*e)*g,t[6]=u*g,t[7]=(n*c-l*e)*g,t[8]=(a*e-n*o)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,a,r){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*a+l*r)+a+t,-s*l,s*c,-s*(-l*a+c*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(Dc.makeScale(t,e)),this}rotate(t){return this.premultiply(Dc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Dc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Dc=new ee;function uu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sp(){const i=Jr("canvas");return i.style.display="block",i}const Y0={};function Qr(i){i in Y0||(Y0[i]=!0,console.warn(i))}function op(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}const Z0=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),K0=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rp(){const i={enabled:!0,workingColorSpace:hr,spaces:{},convert:function(s,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===Ae&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ae&&(s.r=ar(s.r),s.g=ar(s.g),s.b=ar(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===""?oc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,a){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return Qr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return Qr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,o)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[hr]:{primaries:t,whitePoint:n,transfer:oc,toXYZ:Z0,fromXYZ:K0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:n,transfer:Ae,toXYZ:Z0,fromXYZ:K0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}const me=rp();function ys(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Lo;class ap{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Lo===void 0&&(Lo=Jr("canvas")),Lo.width=t.width,Lo.height=t.height;const s=Lo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Lo}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Jr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let a=0;a<o.length;a++)o[a]=ys(o[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ys(e[n]/255)*255):e[n]=ys(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let cp=0;class h0{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=Xi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let a=0,r=s.length;a<r;a++)s[a].isDataTexture?o.push(Ic(s[a].image)):o.push(Ic(s[a]))}else o=Ic(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Ic(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ap.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let lp=0;const Uc=new I;class vn extends yr{constructor(t=vn.DEFAULT_IMAGE,e=vn.DEFAULT_MAPPING,n=1001,s=1001,o=1006,a=1008,r=1023,c=1009,l=vn.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Xi(),this.name="",this.source=new h0(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=a,this.anisotropy=l,this.format=r,this.internalFormat=null,this.type=c,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Uc).x}get height(){return this.source.getSize(Uc).y}get depth(){return this.source.getSize(Uc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=300;vn.DEFAULT_ANISOTROPY=1;class Ue{constructor(t=0,e=0,n=0,s=1){Ue.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*o,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*o,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*o,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],h=c[4],d=c[8],f=c[1],u=c[5],m=c[9],g=c[2],v=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-g)<.01&&Math.abs(m-v)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+g)<.1&&Math.abs(m+v)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(l+1)/2,x=(u+1)/2,w=(p+1)/2,S=(h+f)/4,A=(d+g)/4,T=(m+v)/4;return _>x&&_>w?_<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(_),s=S/n,o=A/n):x>w?x<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(x),n=S/s,o=T/s):w<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(w),n=A/o,s=T/o),this.set(n,s,o,e),this}let y=Math.sqrt((v-m)*(v-m)+(d-g)*(d-g)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(v-m)/y,this.y=(d-g)/y,this.z=(f-h)/y,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class hp extends yr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e);const s={width:t,height:e,depth:n.depth},o=new vn(s);this.textures=[];const a=n.count;for(let r=0;r<a;r++)this.textures[r]=o.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new h0(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _s extends hp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class fu extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class dp extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bs{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=wi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let a=0,r=o.count;a<r;a++)t.isMesh===!0?t.getVertexPosition(a,wi):wi.fromBufferAttribute(o,a),wi.applyMatrix4(t.matrixWorld),this.expandByPoint(wi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pa.copy(n.boundingBox)),pa.applyMatrix4(t.matrixWorld),this.union(pa)}const s=t.children;for(let o=0,a=s.length;o<a;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wi),wi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ar),ma.subVectors(this.max,Ar),Do.subVectors(t.a,Ar),Io.subVectors(t.b,Ar),Uo.subVectors(t.c,Ar),Ss.subVectors(Io,Do),Es.subVectors(Uo,Io),$s.subVectors(Do,Uo);let e=[0,-Ss.z,Ss.y,0,-Es.z,Es.y,0,-$s.z,$s.y,Ss.z,0,-Ss.x,Es.z,0,-Es.x,$s.z,0,-$s.x,-Ss.y,Ss.x,0,-Es.y,Es.x,0,-$s.y,$s.x,0];return!Fc(e,Do,Io,Uo,ma)||(e=[1,0,0,0,1,0,0,0,1],!Fc(e,Do,Io,Uo,ma))?!1:(ga.crossVectors(Ss,Es),e=[ga.x,ga.y,ga.z],Fc(e,Do,Io,Uo,ma))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ns),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ns=[new I,new I,new I,new I,new I,new I,new I,new I],wi=new I,pa=new bs,Do=new I,Io=new I,Uo=new I,Ss=new I,Es=new I,$s=new I,Ar=new I,ma=new I,ga=new I,js=new I;function Fc(i,t,e,n,s){for(let o=0,a=i.length-3;o<=a;o+=3){js.fromArray(i,o);const r=s.x*Math.abs(js.x)+s.y*Math.abs(js.y)+s.z*Math.abs(js.z),c=t.dot(js),l=e.dot(js),h=n.dot(js);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>r)return!1}return!0}const up=new bs,Rr=new I,kc=new I;class Ni{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):up.setFromPoints(t).getCenter(n);let s=0;for(let o=0,a=t.length;o<a;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rr.subVectors(t,this.center);const e=Rr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Rr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(kc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rr.copy(t.center).add(kc)),this.expandByPoint(Rr.copy(t.center).sub(kc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const is=new I,Nc=new I,va=new I,Ts=new I,Bc=new I,ya=new I,zc=new I;class bc{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,is)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=is.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(is.copy(this.origin).addScaledVector(this.direction,e),is.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Nc.copy(t).add(e).multiplyScalar(.5),va.copy(e).sub(t).normalize(),Ts.copy(this.origin).sub(Nc);const o=t.distanceTo(e)*.5,a=-this.direction.dot(va),r=Ts.dot(this.direction),c=-Ts.dot(va),l=Ts.lengthSq(),h=Math.abs(1-a*a);let d,f,u,m;if(h>0)if(d=a*c-r,f=a*r-c,m=o*h,d>=0)if(f>=-m)if(f<=m){const g=1/h;d*=g,f*=g,u=d*(d+a*f+2*r)+f*(a*d+f+2*c)+l}else f=o,d=Math.max(0,-(a*f+r)),u=-d*d+f*(f+2*c)+l;else f=-o,d=Math.max(0,-(a*f+r)),u=-d*d+f*(f+2*c)+l;else f<=-m?(d=Math.max(0,-(-a*o+r)),f=d>0?-o:Math.min(Math.max(-o,-c),o),u=-d*d+f*(f+2*c)+l):f<=m?(d=0,f=Math.min(Math.max(-o,-c),o),u=f*(f+2*c)+l):(d=Math.max(0,-(a*o+r)),f=d>0?o:Math.min(Math.max(-o,-c),o),u=-d*d+f*(f+2*c)+l);else f=a>0?-o:o,d=Math.max(0,-(a*f+r)),u=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Nc).addScaledVector(va,f),u}intersectSphere(t,e){is.subVectors(t.center,this.origin);const n=is.dot(this.direction),s=is.dot(is)-n*n,o=t.radius*t.radius;if(s>o)return null;const a=Math.sqrt(o-s),r=n-a,c=n+a;return c<0?null:r<0?this.at(c,e):this.at(r,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,a,r,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(o=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(o=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||o>s||((o>n||isNaN(n))&&(n=o),(a<s||isNaN(s))&&(s=a),d>=0?(r=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(r=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||r>s)||((r>n||n!==n)&&(n=r),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,is)!==null}intersectTriangle(t,e,n,s,o){Bc.subVectors(e,t),ya.subVectors(n,t),zc.crossVectors(Bc,ya);let a=this.direction.dot(zc),r;if(a>0){if(s)return null;r=1}else if(a<0)r=-1,a=-a;else return null;Ts.subVectors(this.origin,t);const c=r*this.direction.dot(ya.crossVectors(Ts,ya));if(c<0)return null;const l=r*this.direction.dot(Bc.cross(Ts));if(l<0||c+l>a)return null;const h=-r*Ts.dot(zc);return h<0?null:this.at(h/a,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class jt{constructor(t,e,n,s,o,a,r,c,l,h,d,f,u,m,g,v){jt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,a,r,c,l,h,d,f,u,m,g,v)}set(t,e,n,s,o,a,r,c,l,h,d,f,u,m,g,v){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=o,p[5]=a,p[9]=r,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=m,p[11]=g,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Fo.setFromMatrixColumn(t,0).length(),o=1/Fo.setFromMatrixColumn(t,1).length(),a=1/Fo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,a=Math.cos(n),r=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(o),d=Math.sin(o);if(t.order==="XYZ"){const f=a*h,u=a*d,m=r*h,g=r*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=u+m*l,e[5]=f-g*l,e[9]=-r*c,e[2]=g-f*l,e[6]=m+u*l,e[10]=a*c}else if(t.order==="YXZ"){const f=c*h,u=c*d,m=l*h,g=l*d;e[0]=f+g*r,e[4]=m*r-u,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-r,e[2]=u*r-m,e[6]=g+f*r,e[10]=a*c}else if(t.order==="ZXY"){const f=c*h,u=c*d,m=l*h,g=l*d;e[0]=f-g*r,e[4]=-a*d,e[8]=m+u*r,e[1]=u+m*r,e[5]=a*h,e[9]=g-f*r,e[2]=-a*l,e[6]=r,e[10]=a*c}else if(t.order==="ZYX"){const f=a*h,u=a*d,m=r*h,g=r*d;e[0]=c*h,e[4]=m*l-u,e[8]=f*l+g,e[1]=c*d,e[5]=g*l+f,e[9]=u*l-m,e[2]=-l,e[6]=r*c,e[10]=a*c}else if(t.order==="YZX"){const f=a*c,u=a*l,m=r*c,g=r*l;e[0]=c*h,e[4]=g-f*d,e[8]=m*d+u,e[1]=d,e[5]=a*h,e[9]=-r*h,e[2]=-l*h,e[6]=u*d+m,e[10]=f-g*d}else if(t.order==="XZY"){const f=a*c,u=a*l,m=r*c,g=r*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=f*d+g,e[5]=a*h,e[9]=u*d-m,e[2]=m*d-u,e[6]=r*h,e[10]=g*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fp,t,pp)}lookAt(t,e,n){const s=this.elements;return Qn.subVectors(t,e),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),As.crossVectors(n,Qn),As.lengthSq()===0&&(Math.abs(n.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),As.crossVectors(n,Qn)),As.normalize(),xa.crossVectors(Qn,As),s[0]=As.x,s[4]=xa.x,s[8]=Qn.x,s[1]=As.y,s[5]=xa.y,s[9]=Qn.y,s[2]=As.z,s[6]=xa.z,s[10]=Qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,a=n[0],r=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],u=n[13],m=n[2],g=n[6],v=n[10],p=n[14],y=n[3],_=n[7],x=n[11],w=n[15],S=s[0],A=s[4],T=s[8],b=s[12],M=s[1],E=s[5],R=s[9],L=s[13],D=s[2],N=s[6],B=s[10],G=s[14],k=s[3],j=s[7],Y=s[11],q=s[15];return o[0]=a*S+r*M+c*D+l*k,o[4]=a*A+r*E+c*N+l*j,o[8]=a*T+r*R+c*B+l*Y,o[12]=a*b+r*L+c*G+l*q,o[1]=h*S+d*M+f*D+u*k,o[5]=h*A+d*E+f*N+u*j,o[9]=h*T+d*R+f*B+u*Y,o[13]=h*b+d*L+f*G+u*q,o[2]=m*S+g*M+v*D+p*k,o[6]=m*A+g*E+v*N+p*j,o[10]=m*T+g*R+v*B+p*Y,o[14]=m*b+g*L+v*G+p*q,o[3]=y*S+_*M+x*D+w*k,o[7]=y*A+_*E+x*N+w*j,o[11]=y*T+_*R+x*B+w*Y,o[15]=y*b+_*L+x*G+w*q,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],a=t[1],r=t[5],c=t[9],l=t[13],h=t[2],d=t[6],f=t[10],u=t[14],m=t[3],g=t[7],v=t[11],p=t[15];return m*(+o*c*d-s*l*d-o*r*f+n*l*f+s*r*u-n*c*u)+g*(+e*c*u-e*l*f+o*a*f-s*a*u+s*l*h-o*c*h)+v*(+e*l*d-e*r*u-o*a*d+n*a*u+o*r*h-n*l*h)+p*(-s*r*h-e*c*d+e*r*f+s*a*d-n*a*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],a=t[4],r=t[5],c=t[6],l=t[7],h=t[8],d=t[9],f=t[10],u=t[11],m=t[12],g=t[13],v=t[14],p=t[15],y=d*v*l-g*f*l+g*c*u-r*v*u-d*c*p+r*f*p,_=m*f*l-h*v*l-m*c*u+a*v*u+h*c*p-a*f*p,x=h*g*l-m*d*l+m*r*u-a*g*u-h*r*p+a*d*p,w=m*d*c-h*g*c-m*r*f+a*g*f+h*r*v-a*d*v,S=e*y+n*_+s*x+o*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/S;return t[0]=y*A,t[1]=(g*f*o-d*v*o-g*s*u+n*v*u+d*s*p-n*f*p)*A,t[2]=(r*v*o-g*c*o+g*s*l-n*v*l-r*s*p+n*c*p)*A,t[3]=(d*c*o-r*f*o-d*s*l+n*f*l+r*s*u-n*c*u)*A,t[4]=_*A,t[5]=(h*v*o-m*f*o+m*s*u-e*v*u-h*s*p+e*f*p)*A,t[6]=(m*c*o-a*v*o-m*s*l+e*v*l+a*s*p-e*c*p)*A,t[7]=(a*f*o-h*c*o+h*s*l-e*f*l-a*s*u+e*c*u)*A,t[8]=x*A,t[9]=(m*d*o-h*g*o-m*n*u+e*g*u+h*n*p-e*d*p)*A,t[10]=(a*g*o-m*r*o+m*n*l-e*g*l-a*n*p+e*r*p)*A,t[11]=(h*r*o-a*d*o-h*n*l+e*d*l+a*n*u-e*r*u)*A,t[12]=w*A,t[13]=(h*g*s-m*d*s+m*n*f-e*g*f-h*n*v+e*d*v)*A,t[14]=(m*r*s-a*g*s-m*n*c+e*g*c+a*n*v-e*r*v)*A,t[15]=(a*d*s-h*r*s+h*n*c-e*d*c-a*n*f+e*r*f)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,a=t.x,r=t.y,c=t.z,l=o*a,h=o*r;return this.set(l*a+n,l*r-s*c,l*c+s*r,0,l*r+s*c,h*r+n,h*c-s*a,0,l*c-s*r,h*c+s*a,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,a){return this.set(1,n,o,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,a=e._y,r=e._z,c=e._w,l=o+o,h=a+a,d=r+r,f=o*l,u=o*h,m=o*d,g=a*h,v=a*d,p=r*d,y=c*l,_=c*h,x=c*d,w=n.x,S=n.y,A=n.z;return s[0]=(1-(g+p))*w,s[1]=(u+x)*w,s[2]=(m-_)*w,s[3]=0,s[4]=(u-x)*S,s[5]=(1-(f+p))*S,s[6]=(v+y)*S,s[7]=0,s[8]=(m+_)*A,s[9]=(v-y)*A,s[10]=(1-(f+g))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=Fo.set(s[0],s[1],s[2]).length();const a=Fo.set(s[4],s[5],s[6]).length(),r=Fo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Si.copy(this);const l=1/o,h=1/a,d=1/r;return Si.elements[0]*=l,Si.elements[1]*=l,Si.elements[2]*=l,Si.elements[4]*=h,Si.elements[5]*=h,Si.elements[6]*=h,Si.elements[8]*=d,Si.elements[9]*=d,Si.elements[10]*=d,e.setFromRotationMatrix(Si),n.x=o,n.y=a,n.z=r,this}makePerspective(t,e,n,s,o,a,r=2e3,c=!1){const l=this.elements,h=2*o/(e-t),d=2*o/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s);let m,g;if(c)m=o/(a-o),g=a*o/(a-o);else if(r===2e3)m=-(a+o)/(a-o),g=-2*a*o/(a-o);else if(r===2001)m=-a/(a-o),g=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,o,a,r=2e3,c=!1){const l=this.elements,h=2/(e-t),d=2/(n-s),f=-(e+t)/(e-t),u=-(n+s)/(n-s);let m,g;if(c)m=1/(a-o),g=a/(a-o);else if(r===2e3)m=-2/(a-o),g=-(a+o)/(a-o);else if(r===2001)m=-1/(a-o),g=-o/(a-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Fo=new I,Si=new jt,fp=new I(0,0,0),pp=new I(1,1,1),As=new I,xa=new I,Qn=new I,J0=new jt,Q0=new bi;class di{constructor(t=0,e=0,n=0,s=di.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],a=s[4],r=s[8],c=s[1],l=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(se(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(r,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-se(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(r,u));break;case"XZY":this._z=Math.asin(-se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(r,o)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return J0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(J0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Q0.setFromEuler(this),this.setFromQuaternion(Q0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}di.DEFAULT_ORDER="XYZ";class pu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let mp=0;const th=new I,ko=new bi,ss=new jt,_a=new I,Cr=new I,gp=new I,vp=new bi,eh=new I(1,0,0),nh=new I(0,1,0),ih=new I(0,0,1),sh={type:"added"},yp={type:"removed"},No={type:"childadded",child:null},Oc={type:"childremoved",child:null};class Ye extends yr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ye.DEFAULT_UP.clone();const t=new I,e=new di,n=new bi,s=new I(1,1,1);function o(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new ee}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=Ye.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ko.setFromAxisAngle(t,e),this.quaternion.multiply(ko),this}rotateOnWorldAxis(t,e){return ko.setFromAxisAngle(t,e),this.quaternion.premultiply(ko),this}rotateX(t){return this.rotateOnAxis(eh,t)}rotateY(t){return this.rotateOnAxis(nh,t)}rotateZ(t){return this.rotateOnAxis(ih,t)}translateOnAxis(t,e){return th.copy(t).applyQuaternion(this.quaternion),this.position.add(th.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(eh,t)}translateY(t){return this.translateOnAxis(nh,t)}translateZ(t){return this.translateOnAxis(ih,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ss.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?_a.copy(t):_a.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ss.lookAt(Cr,_a,this.up):ss.lookAt(_a,Cr,this.up),this.quaternion.setFromRotationMatrix(ss),s&&(ss.extractRotation(s.matrixWorld),ko.setFromRotationMatrix(ss),this.quaternion.premultiply(ko.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sh),No.child=t,this.dispatchEvent(No),No.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yp),Oc.child=t,this.dispatchEvent(Oc),Oc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ss.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ss.multiply(t.parent.matrixWorld)),t.applyMatrix4(ss),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sh),No.child=t,this.dispatchEvent(No),No.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,t,gp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,vp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(r=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(r=>({...r})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(r,c){return r[c.uuid]===void 0&&(r[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const c=r.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];o(t.shapes,d)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let c=0,l=this.material.length;c<l;c++)r.push(o(t.materials,this.material[c]));s.material=r}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){const c=this.animations[r];s.animations.push(o(t.animations,c))}}if(e){const r=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),u=a(t.animations),m=a(t.nodes);r.length>0&&(n.geometries=r),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(r){const c=[];for(const l in r){const h=r[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ye.DEFAULT_UP=new I(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ei=new I,os=new I,Gc=new I,rs=new I,Bo=new I,zo=new I,oh=new I,Vc=new I,Hc=new I,Wc=new I,qc=new Ue,Xc=new Ue,$c=new Ue;class Di{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ei.subVectors(t,e),s.cross(Ei);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Ei.subVectors(s,e),os.subVectors(n,e),Gc.subVectors(t,e);const a=Ei.dot(Ei),r=Ei.dot(os),c=Ei.dot(Gc),l=os.dot(os),h=os.dot(Gc),d=a*l-r*r;if(d===0)return o.set(0,0,0),null;const f=1/d,u=(l*c-r*h)*f,m=(a*h-r*c)*f;return o.set(1-u-m,m,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(t,e,n,s,o,a,r,c){return this.getBarycoord(t,e,n,s,rs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,rs.x),c.addScaledVector(a,rs.y),c.addScaledVector(r,rs.z),c)}static getInterpolatedAttribute(t,e,n,s,o,a){return qc.setScalar(0),Xc.setScalar(0),$c.setScalar(0),qc.fromBufferAttribute(t,e),Xc.fromBufferAttribute(t,n),$c.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(qc,o.x),a.addScaledVector(Xc,o.y),a.addScaledVector($c,o.z),a}static isFrontFacing(t,e,n,s){return Ei.subVectors(n,e),os.subVectors(t,e),Ei.cross(os).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ei.subVectors(this.c,this.b),os.subVectors(this.a,this.b),Ei.cross(os).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Di.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Di.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return Di.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return Di.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Di.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let a,r;Bo.subVectors(s,n),zo.subVectors(o,n),Vc.subVectors(t,n);const c=Bo.dot(Vc),l=zo.dot(Vc);if(c<=0&&l<=0)return e.copy(n);Hc.subVectors(t,s);const h=Bo.dot(Hc),d=zo.dot(Hc);if(h>=0&&d<=h)return e.copy(s);const f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Bo,a);Wc.subVectors(t,o);const u=Bo.dot(Wc),m=zo.dot(Wc);if(m>=0&&u<=m)return e.copy(o);const g=u*l-c*m;if(g<=0&&l>=0&&m<=0)return r=l/(l-m),e.copy(n).addScaledVector(zo,r);const v=h*m-u*d;if(v<=0&&d-h>=0&&u-m>=0)return oh.subVectors(o,s),r=(d-h)/(d-h+(u-m)),e.copy(s).addScaledVector(oh,r);const p=1/(v+g+f);return a=g*p,r=f*p,e.copy(n).addScaledVector(Bo,a).addScaledVector(zo,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rs={h:0,s:0,l:0},Ma={h:0,s:0,l:0};function jc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ht{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=l0(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,a=2*n-o;this.r=jc(a,o,t+1/3),this.g=jc(a,o,t),this.b=jc(a,o,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=ln){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const a=s[1],r=s[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){const n=mu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}copyLinearToSRGB(t){return this.r=ar(t.r),this.g=ar(t.g),this.b=ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return me.workingToColorSpace(xn.copy(this),t),Math.round(se(xn.r*255,0,255))*65536+Math.round(se(xn.g*255,0,255))*256+Math.round(se(xn.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(xn.copy(this),e);const n=xn.r,s=xn.g,o=xn.b,a=Math.max(n,s,o),r=Math.min(n,s,o);let c,l;const h=(r+a)/2;if(r===a)c=0,l=0;else{const d=a-r;switch(l=h<=.5?d/(a+r):d/(2-a-r),a){case n:c=(s-o)/d+(s<o?6:0);break;case s:c=(o-n)/d+2;break;case o:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=ln){me.workingToColorSpace(xn.copy(this),t);const e=xn.r,n=xn.g,s=xn.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Rs),this.setHSL(Rs.h+t,Rs.s+e,Rs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Rs),t.getHSL(Ma);const n=Hr(Rs.h,Ma.h,e),s=Hr(Rs.s,Ma.s,e),o=Hr(Rs.l,Ma.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const xn=new Ht;Ht.NAMES=mu;let xp=0;class Hs extends yr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=Xi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const a=[];for(const r in o){const c=o[r];delete c.metadata,a.push(c)}return a}if(e){const o=s(t.textures),a=s(t.images);o.length>0&&(n.textures=o),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ms extends Hs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const tn=new I,ba=new Bt;let _p=0;class xe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_p++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ba.fromBufferAttribute(this,e),ba.applyMatrix3(t),this.setXY(e,ba.x,ba.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Pi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Se(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Pi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Pi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Pi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Pi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),n=Se(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),n=Se(n,this.array),s=Se(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),n=Se(n,this.array),s=Se(s,this.array),o=Se(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==35044&&(t.usage=this.usage),t}}class d0 extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class gu extends xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Kt extends xe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Mp=0;const pi=new jt,Yc=new Ye,Oo=new I,ti=new bs,Pr=new bs,cn=new I;class Me extends yr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uu(t)?gu:d0)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new ee().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pi.makeRotationFromQuaternion(t),this.applyMatrix4(pi),this}rotateX(t){return pi.makeRotationX(t),this.applyMatrix4(pi),this}rotateY(t){return pi.makeRotationY(t),this.applyMatrix4(pi),this}rotateZ(t){return pi.makeRotationZ(t),this.applyMatrix4(pi),this}translate(t,e,n){return pi.makeTranslation(t,e,n),this.applyMatrix4(pi),this}scale(t,e,n){return pi.makeScale(t,e,n),this.applyMatrix4(pi),this}lookAt(t){return Yc.lookAt(t),Yc.updateMatrix(),this.applyMatrix4(Yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oo).negate(),this.translate(Oo.x,Oo.y,Oo.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];ti.setFromBufferAttribute(o),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(ti.setFromBufferAttribute(t),e)for(let o=0,a=e.length;o<a;o++){const r=e[o];Pr.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(ti.min,Pr.min),ti.expandByPoint(cn),cn.addVectors(ti.max,Pr.max),ti.expandByPoint(cn)):(ti.expandByPoint(Pr.min),ti.expandByPoint(Pr.max))}ti.getCenter(n);let s=0;for(let o=0,a=t.count;o<a;o++)cn.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(cn));if(e)for(let o=0,a=e.length;o<a;o++){const r=e[o],c=this.morphTargetsRelative;for(let l=0,h=r.count;l<h;l++)cn.fromBufferAttribute(r,l),c&&(Oo.fromBufferAttribute(t,l),cn.add(Oo)),s=Math.max(s,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xe(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),r=[],c=[];for(let T=0;T<n.count;T++)r[T]=new I,c[T]=new I;const l=new I,h=new I,d=new I,f=new Bt,u=new Bt,m=new Bt,g=new I,v=new I;function p(T,b,M){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,b),d.fromBufferAttribute(n,M),f.fromBufferAttribute(o,T),u.fromBufferAttribute(o,b),m.fromBufferAttribute(o,M),h.sub(l),d.sub(l),u.sub(f),m.sub(f);const E=1/(u.x*m.y-m.x*u.y);isFinite(E)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(d,-u.y).multiplyScalar(E),v.copy(d).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(E),r[T].add(g),r[b].add(g),r[M].add(g),c[T].add(v),c[b].add(v),c[M].add(v))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let T=0,b=y.length;T<b;++T){const M=y[T],E=M.start,R=M.count;for(let L=E,D=E+R;L<D;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const _=new I,x=new I,w=new I,S=new I;function A(T){w.fromBufferAttribute(s,T),S.copy(w);const b=r[T];_.copy(b),_.sub(w.multiplyScalar(w.dot(b))).normalize(),x.crossVectors(S,b);const E=x.dot(c[T])<0?-1:1;a.setXYZW(T,_.x,_.y,_.z,E)}for(let T=0,b=y.length;T<b;++T){const M=y[T],E=M.start,R=M.count;for(let L=E,D=E+R;L<D;L+=3)A(t.getX(L+0)),A(t.getX(L+1)),A(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);const s=new I,o=new I,a=new I,r=new I,c=new I,l=new I,h=new I,d=new I;if(t)for(let f=0,u=t.count;f<u;f+=3){const m=t.getX(f+0),g=t.getX(f+1),v=t.getX(f+2);s.fromBufferAttribute(e,m),o.fromBufferAttribute(e,g),a.fromBufferAttribute(e,v),h.subVectors(a,o),d.subVectors(s,o),h.cross(d),r.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),r.add(h),c.add(h),l.add(h),n.setXYZ(m,r.x,r.y,r.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(v,l.x,l.y,l.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),o.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,o),d.subVectors(s,o),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)cn.fromBufferAttribute(t,e),cn.normalize(),t.setXYZ(e,cn.x,cn.y,cn.z)}toNonIndexed(){function t(r,c){const l=r.array,h=r.itemSize,d=r.normalized,f=new l.constructor(c.length*h);let u=0,m=0;for(let g=0,v=c.length;g<v;g++){r.isInterleavedBufferAttribute?u=c[g]*r.data.stride+r.offset:u=c[g]*h;for(let p=0;p<h;p++)f[m++]=l[u++]}return new xe(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Me,n=this.index.array,s=this.attributes;for(const r in s){const c=s[r],l=t(c,n);e.setAttribute(r,l)}const o=this.morphAttributes;for(const r in o){const c=[],l=o[r];for(let h=0,d=l.length;h<d;h++){const f=l[h],u=t(f,n);c.push(u)}e.morphAttributes[r]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let r=0,c=a.length;r<c;r++){const l=a[r];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){const u=l[d];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere=r.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const o=t.morphAttributes;for(const l in o){const h=[],d=o[l];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const rh=new jt,Ys=new bc,wa=new Ni,ah=new I,Sa=new I,Ea=new I,Ta=new I,Zc=new I,Aa=new I,ch=new I,Ra=new I;class ae extends Ye{constructor(t=new Me,e=new Ms){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const r=this.morphTargetInfluences;if(o&&r){Aa.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const h=r[c],d=o[c];h!==0&&(Zc.fromBufferAttribute(d,t),a?Aa.addScaledVector(Zc,h):Aa.addScaledVector(Zc.sub(e),h))}e.add(Aa)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(o),Ys.copy(t.ray).recast(t.near),!(wa.containsPoint(Ys.origin)===!1&&(Ys.intersectSphere(wa,ah)===null||Ys.origin.distanceToSquared(ah)>(t.far-t.near)**2))&&(rh.copy(o).invert(),Ys.copy(t.ray).applyMatrix4(rh),!(n.boundingBox!==null&&Ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ys)))}_computeIntersections(t,e,n){let s;const o=this.geometry,a=this.material,r=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,d=o.attributes.normal,f=o.groups,u=o.drawRange;if(r!==null)if(Array.isArray(a))for(let m=0,g=f.length;m<g;m++){const v=f[m],p=a[v.materialIndex],y=Math.max(v.start,u.start),_=Math.min(r.count,Math.min(v.start+v.count,u.start+u.count));for(let x=y,w=_;x<w;x+=3){const S=r.getX(x),A=r.getX(x+1),T=r.getX(x+2);s=Ca(this,p,t,n,l,h,d,S,A,T),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{const m=Math.max(0,u.start),g=Math.min(r.count,u.start+u.count);for(let v=m,p=g;v<p;v+=3){const y=r.getX(v),_=r.getX(v+1),x=r.getX(v+2);s=Ca(this,a,t,n,l,h,d,y,_,x),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,g=f.length;m<g;m++){const v=f[m],p=a[v.materialIndex],y=Math.max(v.start,u.start),_=Math.min(c.count,Math.min(v.start+v.count,u.start+u.count));for(let x=y,w=_;x<w;x+=3){const S=x,A=x+1,T=x+2;s=Ca(this,p,t,n,l,h,d,S,A,T),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{const m=Math.max(0,u.start),g=Math.min(c.count,u.start+u.count);for(let v=m,p=g;v<p;v+=3){const y=v,_=v+1,x=v+2;s=Ca(this,a,t,n,l,h,d,y,_,x),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}}}function bp(i,t,e,n,s,o,a,r){let c;if(t.side===1?c=n.intersectTriangle(a,o,s,!0,r):c=n.intersectTriangle(s,o,a,t.side===0,r),c===null)return null;Ra.copy(r),Ra.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Ra);return l<e.near||l>e.far?null:{distance:l,point:Ra.clone(),object:i}}function Ca(i,t,e,n,s,o,a,r,c,l){i.getVertexPosition(r,Sa),i.getVertexPosition(c,Ea),i.getVertexPosition(l,Ta);const h=bp(i,t,e,n,Sa,Ea,Ta,ch);if(h){const d=new I;Di.getBarycoord(ch,Sa,Ea,Ta,d),s&&(h.uv=Di.getInterpolatedAttribute(s,r,c,l,d,new Bt)),o&&(h.uv1=Di.getInterpolatedAttribute(o,r,c,l,d,new Bt)),a&&(h.normal=Di.getInterpolatedAttribute(a,r,c,l,d,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:r,b:c,c:l,normal:new I,materialIndex:0};Di.getNormal(Sa,Ea,Ta,f.normal),h.face=f,h.barycoord=d}return h}class xr extends Me{constructor(t=1,e=1,n=1,s=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:a};const r=this;s=Math.floor(s),o=Math.floor(o),a=Math.floor(a);const c=[],l=[],h=[],d=[];let f=0,u=0;m("z","y","x",-1,-1,n,e,t,a,o,0),m("z","y","x",1,-1,n,e,-t,a,o,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,o,4),m("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(d,2));function m(g,v,p,y,_,x,w,S,A,T,b){const M=x/A,E=w/T,R=x/2,L=w/2,D=S/2,N=A+1,B=T+1;let G=0,k=0;const j=new I;for(let Y=0;Y<B;Y++){const q=Y*E-L;for(let it=0;it<N;it++){const st=it*M-R;j[g]=st*y,j[v]=q*_,j[p]=D,l.push(j.x,j.y,j.z),j[g]=0,j[v]=0,j[p]=S>0?1:-1,h.push(j.x,j.y,j.z),d.push(it/A),d.push(1-Y/T),G+=1}}for(let Y=0;Y<T;Y++)for(let q=0;q<A;q++){const it=f+q+N*Y,st=f+q+N*(Y+1),pt=f+(q+1)+N*(Y+1),lt=f+(q+1)+N*Y;c.push(it,st,lt),c.push(st,pt,lt),k+=6}r.addGroup(u,k,b),u+=k,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function dr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ln(i){const t={};for(let e=0;e<i.length;e++){const n=dr(i[e]);for(const s in n)t[s]=n[s]}return t}function wp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function vu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}const Sp={clone:dr,merge:Ln};var Ep=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class un extends Hs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ep,this.fragmentShader=Tp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=dr(t.uniforms),this.uniformsGroups=wp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class yu extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Cs=new I,lh=new Bt,hh=new Bt;class vi extends yu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Kr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Vr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Kr*2*Math.atan(Math.tan(Vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z)}getViewSize(t,e){return this.getViewBounds(t,lh,hh),e.subVectors(hh,lh)}setViewOffset(t,e,n,s,o,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Vr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;o+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const r=this.filmOffset;r!==0&&(o+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Go=-90,Vo=1;class Ap extends Ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new vi(Go,Vo,t,e);s.layers=this.layers,this.add(s);const o=new vi(Go,Vo,t,e);o.layers=this.layers,this.add(o);const a=new vi(Go,Vo,t,e);a.layers=this.layers,this.add(a);const r=new vi(Go,Vo,t,e);r.layers=this.layers,this.add(r);const c=new vi(Go,Vo,t,e);c.layers=this.layers,this.add(c);const l=new vi(Go,Vo,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,a,r,c]=e;for(const l of e)this.remove(l);if(t===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,a,r,c,l,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,r),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class xu extends vn{constructor(t=[],e=301,n,s,o,a,r,c,l,h){super(t,e,n,s,o,a,r,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Rp extends _s{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new xu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xr(5,5,5),o=new un({name:"CubemapFromEquirect",uniforms:dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});o.uniforms.tEquirect.value=e;const a=new ae(s,o),r=e.minFilter;return e.minFilter===1008&&(e.minFilter=1006),new Ap(1,10,this).update(t,a),e.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const o=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(o)}}class re extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Cp={type:"move"};class Kc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,a=null;const r=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const g of t.hand.values()){const v=e.getJointPose(g,n),p=this._getHandJoint(l,g);v!==null&&(p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius),p.visible=v!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,m=.005;l.inputState.pinching&&f>u+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=u-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));r!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(Cp)))}return r!==null&&(r.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new re;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class u0{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ht(t),this.density=e}clone(){return new u0(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class _u extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Mu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Xi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Tn=new I;class Vi{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix4(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyNormalMatrix(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.transformDirection(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Pi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Se(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Pi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Pi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Pi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Pi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Se(e,this.array),n=Se(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Se(e,this.array),n=Se(n,this.array),s=Se(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Se(e,this.array),n=Se(n,this.array),s=Se(s,this.array),o=Se(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Vi(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const dh=new I,uh=new Ue,fh=new Ue,Pp=new I,ph=new jt,Pa=new I,Jc=new Ni,mh=new jt,Qc=new bc;class f0 extends ae{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=q0,this.bindMatrix=new jt,this.bindMatrixInverse=new jt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new bs),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Pa),this.boundingBox.expandByPoint(Pa)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ni),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Pa),this.boundingSphere.expandByPoint(Pa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jc.copy(this.boundingSphere),Jc.applyMatrix4(s),t.ray.intersectsSphere(Jc)!==!1&&(mh.copy(s).invert(),Qc.copy(t.ray).applyMatrix4(mh),!(this.boundingBox!==null&&Qc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Qc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Ue,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);const o=1/t.manhattanLength();o!==1/0?t.multiplyScalar(o):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===q0?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Gf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,s=this.geometry;uh.fromBufferAttribute(s.attributes.skinIndex,t),fh.fromBufferAttribute(s.attributes.skinWeight,t),dh.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let o=0;o<4;o++){const a=fh.getComponent(o);if(a!==0){const r=uh.getComponent(o);ph.multiplyMatrices(n.bones[r].matrixWorld,n.boneInverses[r]),e.addScaledVector(Pp.copy(dh).applyMatrix4(ph),a)}}return e.applyMatrix4(this.bindMatrixInverse)}}class p0 extends Ye{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ws extends vn{constructor(t=null,e=1,n=1,s,o,a,r,c,l=1003,h=1003,d,f){super(null,a,r,c,l,h,s,o,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const gh=new jt,Lp=new jt;class sa{constructor(t=[],e=[]){this.uuid=Xi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new jt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new jt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let o=0,a=t.length;o<a;o++){const r=t[o]?t[o].matrixWorld:Lp;gh.multiplyMatrices(r,e[o]),gh.toArray(n,o*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new sa(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Ws(e,t,t,1023,1015);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){const o=t.bones[n];let a=e[o];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",o),a=new p0),this.bones.push(a),this.boneInverses.push(new jt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let s=0,o=e.length;s<o;s++){const a=e[s];t.bones.push(a.uuid);const r=n[s];t.boneInverses.push(r.toArray())}return t}}class rc extends xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ho=new jt,vh=new jt,La=[],yh=new bs,Dp=new jt,Lr=new ae,Dr=new Ni;class wc extends ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new rc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Dp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ho),yh.copy(t.boundingBox).applyMatrix4(Ho),this.boundingBox.union(yh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ho),Dr.copy(t.boundingSphere).applyMatrix4(Ho),this.boundingSphere.union(Dr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,a=t*o+1;for(let r=0;r<n.length;r++)n[r]=s[a+r]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Lr.geometry=this.geometry,Lr.material=this.material,Lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dr.copy(this.boundingSphere),Dr.applyMatrix4(n),t.ray.intersectsSphere(Dr)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Ho),vh.multiplyMatrices(n,Ho),Lr.matrixWorld=vh,Lr.raycast(t,La);for(let a=0,r=La.length;a<r;a++){const c=La[a];c.instanceId=o,c.object=this,e.push(c)}La.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new rc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ws(new Float32Array(s*this.count),s,this.count,1028,1015));const o=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const r=this.geometry.morphTargetsRelative?1:1-a,c=s*t;o[c]=r,o.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const tl=new I,Ip=new I,Up=new ee;class ro{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=tl.subVectors(n,e).cross(Ip.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(tl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Up.getNormalMatrix(t),s=this.coplanarPoint(tl).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Zs=new Ni,Fp=new Bt(.5,.5),Da=new I;class Sc{constructor(t=new ro,e=new ro,n=new ro,s=new ro,o=new ro,a=new ro){this.planes=[t,e,n,s,o,a]}set(t,e,n,s,o,a){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(s),r[4].copy(o),r[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3,n=!1){const s=this.planes,o=t.elements,a=o[0],r=o[1],c=o[2],l=o[3],h=o[4],d=o[5],f=o[6],u=o[7],m=o[8],g=o[9],v=o[10],p=o[11],y=o[12],_=o[13],x=o[14],w=o[15];if(s[0].setComponents(l-a,u-h,p-m,w-y).normalize(),s[1].setComponents(l+a,u+h,p+m,w+y).normalize(),s[2].setComponents(l+r,u+d,p+g,w+_).normalize(),s[3].setComponents(l-r,u-d,p-g,w-_).normalize(),n)s[4].setComponents(c,f,v,x).normalize(),s[5].setComponents(l-c,u-f,p-v,w-x).normalize();else if(s[4].setComponents(l-c,u-f,p-v,w-x).normalize(),e===2e3)s[5].setComponents(l+c,u+f,p+v,w+x).normalize();else if(e===2001)s[5].setComponents(c,f,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(t){Zs.center.set(0,0,0);const e=Fp.distanceTo(t.center);return Zs.radius=.7071067811865476+e,Zs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Da.x=s.normal.x>0?t.max.x:t.min.x,Da.y=s.normal.y>0?t.max.y:t.min.y,Da.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Da)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class bu extends Hs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ac=new I,cc=new I,xh=new jt,Ir=new bc,Ia=new Ni,el=new I,_h=new I;class kp extends Ye{constructor(t=new Me,e=new bu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,o=e.count;s<o;s++)ac.fromBufferAttribute(e,s-1),cc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ac.distanceTo(cc);t.setAttribute("lineDistance",new Kt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(s),Ia.radius+=o,t.ray.intersectsSphere(Ia)===!1)return;xh.copy(s).invert(),Ir.copy(t.ray).applyMatrix4(xh);const r=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=r*r,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const u=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let g=u,v=m-1;g<v;g+=l){const p=h.getX(g),y=h.getX(g+1),_=Ua(this,t,Ir,c,p,y,g);_&&e.push(_)}if(this.isLineLoop){const g=h.getX(m-1),v=h.getX(u),p=Ua(this,t,Ir,c,g,v,m-1);p&&e.push(p)}}else{const u=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let g=u,v=m-1;g<v;g+=l){const p=Ua(this,t,Ir,c,g,g+1,g);p&&e.push(p)}if(this.isLineLoop){const g=Ua(this,t,Ir,c,m-1,u,m-1);g&&e.push(g)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}}function Ua(i,t,e,n,s,o,a){const r=i.geometry.attributes.position;if(ac.fromBufferAttribute(r,s),cc.fromBufferAttribute(r,o),e.distanceSqToSegment(ac,cc,el,_h)>n)return;el.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(el);if(!(l<t.near||l>t.far))return{distance:l,point:_h.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Mh=new I,bh=new I;class wu extends kp{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,o=e.count;s<o;s+=2)Mh.fromBufferAttribute(e,s),bh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Mh.distanceTo(bh);t.setAttribute("lineDistance",new Kt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Np extends Hs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const wh=new jt,$l=new bc,Fa=new Ni,ka=new I;class m0 extends Ye{constructor(t=new Me,e=new Np){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(s),Fa.radius+=o,t.ray.intersectsSphere(Fa)===!1)return;wh.copy(s).invert(),$l.copy(t.ray).applyMatrix4(wh);const r=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=r*r,l=n.index,d=n.attributes.position;if(l!==null){const f=Math.max(0,a.start),u=Math.min(l.count,a.start+a.count);for(let m=f,g=u;m<g;m++){const v=l.getX(m);ka.fromBufferAttribute(d,v),Sh(ka,v,c,s,t,e,this)}}else{const f=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let m=f,g=u;m<g;m++)ka.fromBufferAttribute(d,m),Sh(ka,m,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}}function Sh(i,t,e,n,s,o,a){const r=$l.distanceSqToPoint(i);if(r<e){const c=new I;$l.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;o.push({distance:l,distanceToRay:Math.sqrt(r),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class oa extends vn{constructor(t,e,n,s,o,a,r,c,l){super(t,e,n,s,o,a,r,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class g0 extends vn{constructor(t,e,n=1014,s,o,a,r=1003,c=1003,l,h=1026,d=1){if(h!==1026&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:d};super(f,s,o,a,r,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new h0(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Su extends vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class v0 extends Me{constructor(t=1,e=1,n=1,s=32,o=1,a=!1,r=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:a,thetaStart:r,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const h=[],d=[],f=[],u=[];let m=0;const g=[],v=n/2;let p=0;y(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(u,2));function y(){const x=new I,w=new I;let S=0;const A=(e-t)/n;for(let T=0;T<=o;T++){const b=[],M=T/o,E=M*(e-t)+t;for(let R=0;R<=s;R++){const L=R/s,D=L*c+r,N=Math.sin(D),B=Math.cos(D);w.x=E*N,w.y=-M*n+v,w.z=E*B,d.push(w.x,w.y,w.z),x.set(N,A,B).normalize(),f.push(x.x,x.y,x.z),u.push(L,1-M),b.push(m++)}g.push(b)}for(let T=0;T<s;T++)for(let b=0;b<o;b++){const M=g[b][T],E=g[b+1][T],R=g[b+1][T+1],L=g[b][T+1];(t>0||b!==0)&&(h.push(M,E,L),S+=3),(e>0||b!==o-1)&&(h.push(E,R,L),S+=3)}l.addGroup(p,S,0),p+=S}function _(x){const w=m,S=new Bt,A=new I;let T=0;const b=x===!0?t:e,M=x===!0?1:-1;for(let R=1;R<=s;R++)d.push(0,v*M,0),f.push(0,M,0),u.push(.5,.5),m++;const E=m;for(let R=0;R<=s;R++){const D=R/s*c+r,N=Math.cos(D),B=Math.sin(D);A.x=b*B,A.y=v*M,A.z=b*N,d.push(A.x,A.y,A.z),f.push(0,M,0),S.x=N*.5+.5,S.y=B*.5*M+.5,u.push(S.x,S.y),m++}for(let R=0;R<s;R++){const L=w+R,D=E+R;x===!0?h.push(D,D+1,L):h.push(D+1,D,L),T+=3}l.addGroup(p,T,x===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new v0(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class y0 extends Me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],a=[];r(s),l(n),h(),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(o.slice(),3)),this.setAttribute("uv",new Kt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function r(y){const _=new I,x=new I,w=new I;for(let S=0;S<e.length;S+=3)u(e[S+0],_),u(e[S+1],x),u(e[S+2],w),c(_,x,w,y)}function c(y,_,x,w){const S=w+1,A=[];for(let T=0;T<=S;T++){A[T]=[];const b=y.clone().lerp(x,T/S),M=_.clone().lerp(x,T/S),E=S-T;for(let R=0;R<=E;R++)R===0&&T===S?A[T][R]=b:A[T][R]=b.clone().lerp(M,R/E)}for(let T=0;T<S;T++)for(let b=0;b<2*(S-T)-1;b++){const M=Math.floor(b/2);b%2===0?(f(A[T][M+1]),f(A[T+1][M]),f(A[T][M])):(f(A[T][M+1]),f(A[T+1][M+1]),f(A[T+1][M]))}}function l(y){const _=new I;for(let x=0;x<o.length;x+=3)_.x=o[x+0],_.y=o[x+1],_.z=o[x+2],_.normalize().multiplyScalar(y),o[x+0]=_.x,o[x+1]=_.y,o[x+2]=_.z}function h(){const y=new I;for(let _=0;_<o.length;_+=3){y.x=o[_+0],y.y=o[_+1],y.z=o[_+2];const x=v(y)/2/Math.PI+.5,w=p(y)/Math.PI+.5;a.push(x,1-w)}m(),d()}function d(){for(let y=0;y<a.length;y+=6){const _=a[y+0],x=a[y+2],w=a[y+4],S=Math.max(_,x,w),A=Math.min(_,x,w);S>.9&&A<.1&&(_<.2&&(a[y+0]+=1),x<.2&&(a[y+2]+=1),w<.2&&(a[y+4]+=1))}}function f(y){o.push(y.x,y.y,y.z)}function u(y,_){const x=y*3;_.x=t[x+0],_.y=t[x+1],_.z=t[x+2]}function m(){const y=new I,_=new I,x=new I,w=new I,S=new Bt,A=new Bt,T=new Bt;for(let b=0,M=0;b<o.length;b+=9,M+=6){y.set(o[b+0],o[b+1],o[b+2]),_.set(o[b+3],o[b+4],o[b+5]),x.set(o[b+6],o[b+7],o[b+8]),S.set(a[M+0],a[M+1]),A.set(a[M+2],a[M+3]),T.set(a[M+4],a[M+5]),w.copy(y).add(_).add(x).divideScalar(3);const E=v(w);g(S,M+0,y,E),g(A,M+2,_,E),g(T,M+4,x,E)}}function g(y,_,x,w){w<0&&y.x===1&&(a[_]=y.x-1),x.x===0&&x.z===0&&(a[_]=w/2/Math.PI+.5)}function v(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new y0(t.vertices,t.indices,t.radius,t.details)}}class Bp{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const o=n.length;let a;e?a=e:a=t*n[o-1];let r=0,c=o-1,l;for(;r<=c;)if(s=Math.floor(r+(c-r)/2),l=n[s]-a,l<0)r=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(o-1);const h=n[s],f=n[s+1]-h,u=(a-h)/f;return(s+u)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const a=this.getPoint(s),r=this.getPoint(o),c=e||(a.isVector2?new Bt:new I);return c.copy(r).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new I,s=[],o=[],a=[],r=new I,c=new jt;for(let u=0;u<=t;u++){const m=u/t;s[u]=this.getTangentAt(m,new I)}o[0]=new I,a[0]=new I;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),f<=l&&n.set(0,0,1),r.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],r),a[0].crossVectors(s[0],o[0]);for(let u=1;u<=t;u++){if(o[u]=o[u-1].clone(),a[u]=a[u-1].clone(),r.crossVectors(s[u-1],s[u]),r.length()>Number.EPSILON){r.normalize();const m=Math.acos(se(s[u-1].dot(s[u]),-1,1));o[u].applyMatrix4(c.makeRotationAxis(r,m))}a[u].crossVectors(s[u],o[u])}if(e===!0){let u=Math.acos(se(o[0].dot(o[t]),-1,1));u/=t,s[0].dot(r.crossVectors(o[0],o[t]))>0&&(u=-u);for(let m=1;m<=t;m++)o[m].applyMatrix4(c.makeRotationAxis(s[m],u*m)),a[m].crossVectors(s[m],o[m])}return{tangents:s,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function x0(){let i=0,t=0,e=0,n=0;function s(o,a,r,c){i=o,t=r,e=-3*o+3*a-2*r-c,n=2*o-2*a+r+c}return{initCatmullRom:function(o,a,r,c,l){s(a,r,l*(r-o),l*(c-a))},initNonuniformCatmullRom:function(o,a,r,c,l,h,d){let f=(a-o)/l-(r-o)/(l+h)+(r-a)/h,u=(r-a)/h-(c-a)/(h+d)+(c-r)/d;f*=h,u*=h,s(a,r,f,u)},calc:function(o){const a=o*o,r=a*o;return i+t*o+e*a+n*r}}}const Na=new I,nl=new x0,il=new x0,sl=new x0;class Eu extends Bp{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){const n=e,s=this.points,o=s.length,a=(o-(this.closed?0:1))*t;let r=Math.floor(a),c=a-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/o)+1)*o:c===0&&r===o-1&&(r=o-2,c=1);let l,h;this.closed||r>0?l=s[(r-1)%o]:(Na.subVectors(s[0],s[1]).add(s[0]),l=Na);const d=s[r%o],f=s[(r+1)%o];if(this.closed||r+2<o?h=s[(r+2)%o]:(Na.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=Na),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(f),u),v=Math.pow(f.distanceToSquared(h),u);g<1e-4&&(g=1),m<1e-4&&(m=g),v<1e-4&&(v=g),nl.initNonuniformCatmullRom(l.x,d.x,f.x,h.x,m,g,v),il.initNonuniformCatmullRom(l.y,d.y,f.y,h.y,m,g,v),sl.initNonuniformCatmullRom(l.z,d.z,f.z,h.z,m,g,v)}else this.curveType==="catmullrom"&&(nl.initCatmullRom(l.x,d.x,f.x,h.x,this.tension),il.initCatmullRom(l.y,d.y,f.y,h.y,this.tension),sl.initCatmullRom(l.z,d.z,f.z,h.z,this.tension));return n.set(nl.calc(c),il.calc(c),sl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class _0 extends Me{constructor(t=[new Bt(0,-.5),new Bt(.5,0),new Bt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=se(s,0,Math.PI*2);const o=[],a=[],r=[],c=[],l=[],h=1/e,d=new I,f=new Bt,u=new I,m=new I,g=new I;let v=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:v=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,u.x=p*1,u.y=-v,u.z=p*0,g.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(g.x,g.y,g.z);break;default:v=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,u.x=p*1,u.y=-v,u.z=p*0,m.copy(u),u.x+=g.x,u.y+=g.y,u.z+=g.z,u.normalize(),c.push(u.x,u.y,u.z),g.copy(m)}for(let y=0;y<=e;y++){const _=n+y*h*s,x=Math.sin(_),w=Math.cos(_);for(let S=0;S<=t.length-1;S++){d.x=t[S].x*x,d.y=t[S].y,d.z=t[S].x*w,a.push(d.x,d.y,d.z),f.x=y/e,f.y=S/(t.length-1),r.push(f.x,f.y);const A=c[3*S+0]*x,T=c[3*S+1],b=c[3*S+0]*w;l.push(A,T,b)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){const x=_+y*t.length,w=x,S=x+t.length,A=x+t.length+1,T=x+1;o.push(w,S,T),o.push(A,T,S)}this.setIndex(o),this.setAttribute("position",new Kt(a,3)),this.setAttribute("uv",new Kt(r,2)),this.setAttribute("normal",new Kt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _0(t.points,t.segments,t.phiStart,t.phiLength)}}class ta extends y0{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ta(t.radius,t.detail)}}class Ro extends Me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,a=e/2,r=Math.floor(n),c=Math.floor(s),l=r+1,h=c+1,d=t/r,f=e/c,u=[],m=[],g=[],v=[];for(let p=0;p<h;p++){const y=p*f-a;for(let _=0;_<l;_++){const x=_*d-o;m.push(x,-y,0),g.push(0,0,1),v.push(_/r),v.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<r;y++){const _=y+l*p,x=y+l*(p+1),w=y+1+l*(p+1),S=y+1+l*p;u.push(_,x,S),u.push(x,w,S)}this.setIndex(u),this.setAttribute("position",new Kt(m,3)),this.setAttribute("normal",new Kt(g,3)),this.setAttribute("uv",new Kt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ro(t.width,t.height,t.widthSegments,t.heightSegments)}}class M0 extends Me{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:a,thetaLength:r},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+r,Math.PI);let l=0;const h=[],d=new I,f=new I,u=[],m=[],g=[],v=[];for(let p=0;p<=n;p++){const y=[],_=p/n;let x=0;p===0&&a===0?x=.5/e:p===n&&c===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){const S=w/e;d.x=-t*Math.cos(s+S*o)*Math.sin(a+_*r),d.y=t*Math.cos(a+_*r),d.z=t*Math.sin(s+S*o)*Math.sin(a+_*r),m.push(d.x,d.y,d.z),f.copy(d).normalize(),g.push(f.x,f.y,f.z),v.push(S+x,1-_),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const _=h[p][y+1],x=h[p][y],w=h[p+1][y],S=h[p+1][y+1];(p!==0||a>0)&&u.push(_,x,S),(p!==n-1||c<Math.PI)&&u.push(x,w,S)}this.setIndex(u),this.setAttribute("position",new Kt(m,3)),this.setAttribute("normal",new Kt(g,3)),this.setAttribute("uv",new Kt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new M0(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class b0 extends Me{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const a=[],r=[],c=[],l=[],h=new I,d=new I,f=new I;for(let u=0;u<=n;u++)for(let m=0;m<=s;m++){const g=m/s*o,v=u/n*Math.PI*2;d.x=(t+e*Math.cos(v))*Math.cos(g),d.y=(t+e*Math.cos(v))*Math.sin(g),d.z=e*Math.sin(v),r.push(d.x,d.y,d.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),f.subVectors(d,h).normalize(),c.push(f.x,f.y,f.z),l.push(m/s),l.push(u/n)}for(let u=1;u<=n;u++)for(let m=1;m<=s;m++){const g=(s+1)*u+m-1,v=(s+1)*(u-1)+m-1,p=(s+1)*(u-1)+m,y=(s+1)*u+m;a.push(g,v,y),a.push(v,p,y)}this.setIndex(a),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new b0(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ts extends Hs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ra extends ts{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Bt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return se(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class lc extends Hs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Tu extends Hs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class zp extends Hs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const ol={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Op{constructor(t,e,n){const s=this;let o=!1,a=0,r=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){r++,o===!1&&s.onStart!==void 0&&s.onStart(h,a,r),o=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,r),a===r&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){const d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){const u=l[d],m=l[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Gp=new Op;class w0{constructor(t){this.manager=t!==void 0?t:Gp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}w0.DEFAULT_MATERIAL_NAME="__DEFAULT";const Wo=new WeakMap;class Vp extends w0{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,a=ol.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)o.manager.itemStart(t),setTimeout(function(){e&&e(a),o.manager.itemEnd(t)},0);else{let d=Wo.get(a);d===void 0&&(d=[],Wo.set(a,d)),d.push({onLoad:e,onError:s})}return a}const r=Jr("img");function c(){h(),e&&e(this);const d=Wo.get(this)||[];for(let f=0;f<d.length;f++){const u=d[f];u.onLoad&&u.onLoad(this)}Wo.delete(this),o.manager.itemEnd(t)}function l(d){h(),s&&s(d),ol.remove(`image:${t}`);const f=Wo.get(this)||[];for(let u=0;u<f.length;u++){const m=f[u];m.onError&&m.onError(d)}Wo.delete(this),o.manager.itemError(t),o.manager.itemEnd(t)}function h(){r.removeEventListener("load",c,!1),r.removeEventListener("error",l,!1)}return r.addEventListener("load",c,!1),r.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(r.crossOrigin=this.crossOrigin),ol.add(`image:${t}`,r),o.manager.itemStart(t),r.src=t,r}}class S0 extends w0{constructor(t){super(t)}load(t,e,n,s){const o=new vn,a=new Vp(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(r){o.image=r,o.needsUpdate=!0,e!==void 0&&e(o)},n,s),o}}class Au extends Ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Hp extends Au{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const rl=new jt,Eh=new I,Th=new I;class Wp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sc,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Eh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Eh),Th.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Th),e.updateMatrixWorld(),rl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(rl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class E0 extends yu{constructor(t=-1,e=1,n=1,s=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,a=n+t,r=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,a=o+l*this.view.width,r-=h*this.view.offsetY,c=r-h*this.view.height}this.projectionMatrix.makeOrthographic(o,a,r,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class qp extends Wp{constructor(){super(new E0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class al extends Au{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new qp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Xp extends Me{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class $p extends vi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Ah(i,t,e,n){const s=jp(n);switch(e){case 1021:return i*t;case 1028:return i*t/s.components*s.byteLength;case 1029:return i*t/s.components*s.byteLength;case 1030:return i*t*2/s.components*s.byteLength;case 1031:return i*t*2/s.components*s.byteLength;case 1022:return i*t*3/s.components*s.byteLength;case 1023:return i*t*4/s.components*s.byteLength;case 1033:return i*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 37496:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jp(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Ru(){let i=null,t=!1,e=null,n=null;function s(o,a){e(o,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function Yp(i){const t=new WeakMap;function e(r,c){const l=r.array,h=r.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),r.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=i.HALF_FLOAT;else if(l instanceof Uint16Array)r.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:r.version,size:d}}function n(r,c,l){const h=c.array,d=c.updateRanges;if(i.bindBuffer(l,r),d.length===0)i.bufferSubData(l,0,h);else{d.sort((u,m)=>u.start-m.start);let f=0;for(let u=1;u<d.length;u++){const m=d[f],g=d[u];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++f,d[f]=g)}d.length=f+1;for(let u=0,m=d.length;u<m;u++){const g=d[u];i.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function o(r){r.isInterleavedBufferAttribute&&(r=r.data);const c=t.get(r);c&&(i.deleteBuffer(c.buffer),t.delete(r))}function a(r,c){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const h=t.get(r);(!h||h.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const l=t.get(r);if(l===void 0)t.set(r,e(r,c));else if(l.version<r.version){if(l.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,r,c),l.version=r.version}}return{get:s,remove:o,update:a}}var Zp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kp=`#ifdef USE_ALPHAHASH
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
#endif`,Jp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,e1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,n1=`#ifdef USE_AOMAP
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
#endif`,i1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,s1=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,o1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,r1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,c1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,l1=`#ifdef USE_IRIDESCENCE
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
#endif`,h1=`#ifdef USE_BUMPMAP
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
#endif`,d1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,u1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,f1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,p1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,m1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,g1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,v1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,y1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,x1=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,_1=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,M1=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,b1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,w1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,S1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,E1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,T1="gl_FragColor = linearToOutputTexel( gl_FragColor );",A1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,R1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,C1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,P1=`#ifdef USE_ENVMAP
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
#endif`,L1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,D1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,I1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,U1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,k1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,N1=`#ifdef USE_GRADIENTMAP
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
}`,B1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,O1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,G1=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,V1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,H1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,W1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,q1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,X1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,j1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Y1=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Z1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,K1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,J1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Q1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,em=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,im=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,om=`#if defined( USE_POINTS_UV )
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
#endif`,rm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,am=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dm=`#ifdef USE_MORPHTARGETS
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
#endif`,um=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,pm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ym=`#ifdef USE_NORMALMAP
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
#endif`,xm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_m=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Em=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Am=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Dm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Im=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Um=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Fm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,km=`#ifdef USE_SKINNING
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
#endif`,Nm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bm=`#ifdef USE_SKINNING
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
#endif`,zm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Om=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hm=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Wm=`#ifdef USE_TRANSMISSION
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
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ym=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zm=`uniform sampler2D t2D;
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
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e2=`#include <common>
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
}`,n2=`#if DEPTH_PACKING == 3200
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
}`,i2=`#define DISTANCE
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
}`,s2=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,o2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,r2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a2=`uniform float scale;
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
}`,c2=`uniform vec3 diffuse;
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
}`,l2=`#include <common>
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
}`,h2=`uniform vec3 diffuse;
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
}`,d2=`#define LAMBERT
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
}`,u2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,f2=`#define MATCAP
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
}`,p2=`#define MATCAP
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
}`,m2=`#define NORMAL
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
}`,g2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,v2=`#define PHONG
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
}`,y2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,x2=`#define STANDARD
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
}`,_2=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,M2=`#define TOON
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
}`,b2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,w2=`uniform float size;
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
}`,S2=`uniform vec3 diffuse;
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
}`,E2=`#include <common>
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
}`,T2=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,A2=`uniform float rotation;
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
}`,R2=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:Zp,alphahash_pars_fragment:Kp,alphamap_fragment:Jp,alphamap_pars_fragment:Qp,alphatest_fragment:t1,alphatest_pars_fragment:e1,aomap_fragment:n1,aomap_pars_fragment:i1,batching_pars_vertex:s1,batching_vertex:o1,begin_vertex:r1,beginnormal_vertex:a1,bsdfs:c1,iridescence_fragment:l1,bumpmap_pars_fragment:h1,clipping_planes_fragment:d1,clipping_planes_pars_fragment:u1,clipping_planes_pars_vertex:f1,clipping_planes_vertex:p1,color_fragment:m1,color_pars_fragment:g1,color_pars_vertex:v1,color_vertex:y1,common:x1,cube_uv_reflection_fragment:_1,defaultnormal_vertex:M1,displacementmap_pars_vertex:b1,displacementmap_vertex:w1,emissivemap_fragment:S1,emissivemap_pars_fragment:E1,colorspace_fragment:T1,colorspace_pars_fragment:A1,envmap_fragment:R1,envmap_common_pars_fragment:C1,envmap_pars_fragment:P1,envmap_pars_vertex:L1,envmap_physical_pars_fragment:V1,envmap_vertex:D1,fog_vertex:I1,fog_pars_vertex:U1,fog_fragment:F1,fog_pars_fragment:k1,gradientmap_pars_fragment:N1,lightmap_pars_fragment:B1,lights_lambert_fragment:z1,lights_lambert_pars_fragment:O1,lights_pars_begin:G1,lights_toon_fragment:H1,lights_toon_pars_fragment:W1,lights_phong_fragment:q1,lights_phong_pars_fragment:X1,lights_physical_fragment:$1,lights_physical_pars_fragment:j1,lights_fragment_begin:Y1,lights_fragment_maps:Z1,lights_fragment_end:K1,logdepthbuf_fragment:J1,logdepthbuf_pars_fragment:Q1,logdepthbuf_pars_vertex:tm,logdepthbuf_vertex:em,map_fragment:nm,map_pars_fragment:im,map_particle_fragment:sm,map_particle_pars_fragment:om,metalnessmap_fragment:rm,metalnessmap_pars_fragment:am,morphinstance_vertex:cm,morphcolor_vertex:lm,morphnormal_vertex:hm,morphtarget_pars_vertex:dm,morphtarget_vertex:um,normal_fragment_begin:fm,normal_fragment_maps:pm,normal_pars_fragment:mm,normal_pars_vertex:gm,normal_vertex:vm,normalmap_pars_fragment:ym,clearcoat_normal_fragment_begin:xm,clearcoat_normal_fragment_maps:_m,clearcoat_pars_fragment:Mm,iridescence_pars_fragment:bm,opaque_fragment:wm,packing:Sm,premultiplied_alpha_fragment:Em,project_vertex:Tm,dithering_fragment:Am,dithering_pars_fragment:Rm,roughnessmap_fragment:Cm,roughnessmap_pars_fragment:Pm,shadowmap_pars_fragment:Lm,shadowmap_pars_vertex:Dm,shadowmap_vertex:Im,shadowmask_pars_fragment:Um,skinbase_vertex:Fm,skinning_pars_vertex:km,skinning_vertex:Nm,skinnormal_vertex:Bm,specularmap_fragment:zm,specularmap_pars_fragment:Om,tonemapping_fragment:Gm,tonemapping_pars_fragment:Vm,transmission_fragment:Hm,transmission_pars_fragment:Wm,uv_pars_fragment:qm,uv_pars_vertex:Xm,uv_vertex:$m,worldpos_vertex:jm,background_vert:Ym,background_frag:Zm,backgroundCube_vert:Km,backgroundCube_frag:Jm,cube_vert:Qm,cube_frag:t2,depth_vert:e2,depth_frag:n2,distanceRGBA_vert:i2,distanceRGBA_frag:s2,equirect_vert:o2,equirect_frag:r2,linedashed_vert:a2,linedashed_frag:c2,meshbasic_vert:l2,meshbasic_frag:h2,meshlambert_vert:d2,meshlambert_frag:u2,meshmatcap_vert:f2,meshmatcap_frag:p2,meshnormal_vert:m2,meshnormal_frag:g2,meshphong_vert:v2,meshphong_frag:y2,meshphysical_vert:x2,meshphysical_frag:_2,meshtoon_vert:M2,meshtoon_frag:b2,points_vert:w2,points_frag:S2,shadow_vert:E2,shadow_frag:T2,sprite_vert:A2,sprite_frag:R2},vt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Oi={basic:{uniforms:Ln([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Ln([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Ln([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Ln([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Ln([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Ln([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Ln([vt.points,vt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Ln([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Ln([vt.common,vt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Ln([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Ln([vt.sprite,vt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:Ln([vt.common,vt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:Ln([vt.lights,vt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Oi.physical={uniforms:Ln([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const Ba={r:0,b:0,g:0},Ks=new di,C2=new jt;function P2(i,t,e,n,s,o,a){const r=new Ht(0);let c=o===!0?0:1,l,h,d=null,f=0,u=null;function m(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?e:t).get(x)),x}function g(_){let x=!1;const w=m(_);w===null?p(r,c):w&&w.isColor&&(p(w,1),x=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(_,x){const w=m(x);w&&(w.isCubeTexture||w.mapping===306)?(h===void 0&&(h=new ae(new xr(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:dr(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ks.copy(x.backgroundRotation),Ks.x*=-1,Ks.y*=-1,Ks.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ks.y*=-1,Ks.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(C2.makeRotationFromEuler(Ks)),h.material.toneMapped=me.getTransfer(w.colorSpace)!==Ae,(d!==w||f!==w.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,d=w,f=w.version,u=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new ae(new Ro(2,2),new un({name:"BackgroundMaterial",uniforms:dr(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=me.getTransfer(w.colorSpace)!==Ae,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(d!==w||f!==w.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=w,f=w.version,u=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,x){_.getRGB(Ba,vu(i)),n.buffers.color.setClear(Ba.r,Ba.g,Ba.b,x,a)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(_,x=1){r.set(_),c=x,p(r,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(r,c)},render:g,addToRenderList:v,dispose:y}}function L2(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let o=s,a=!1;function r(M,E,R,L,D){let N=!1;const B=d(L,R,E);o!==B&&(o=B,l(o.object)),N=u(M,L,R,D),N&&m(M,L,R,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,x(M,E,R,L),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function d(M,E,R){const L=R.wireframe===!0;let D=n[M.id];D===void 0&&(D={},n[M.id]=D);let N=D[E.id];N===void 0&&(N={},D[E.id]=N);let B=N[L];return B===void 0&&(B=f(c()),N[L]=B),B}function f(M){const E=[],R=[],L=[];for(let D=0;D<e;D++)E[D]=0,R[D]=0,L[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:R,attributeDivisors:L,object:M,attributes:{},index:null}}function u(M,E,R,L){const D=o.attributes,N=E.attributes;let B=0;const G=R.getAttributes();for(const k in G)if(G[k].location>=0){const Y=D[k];let q=N[k];if(q===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(q=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(q=M.instanceColor)),Y===void 0||Y.attribute!==q||q&&Y.data!==q.data)return!0;B++}return o.attributesNum!==B||o.index!==L}function m(M,E,R,L){const D={},N=E.attributes;let B=0;const G=R.getAttributes();for(const k in G)if(G[k].location>=0){let Y=N[k];Y===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(Y=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(Y=M.instanceColor));const q={};q.attribute=Y,Y&&Y.data&&(q.data=Y.data),D[k]=q,B++}o.attributes=D,o.attributesNum=B,o.index=L}function g(){const M=o.newAttributes;for(let E=0,R=M.length;E<R;E++)M[E]=0}function v(M){p(M,0)}function p(M,E){const R=o.newAttributes,L=o.enabledAttributes,D=o.attributeDivisors;R[M]=1,L[M]===0&&(i.enableVertexAttribArray(M),L[M]=1),D[M]!==E&&(i.vertexAttribDivisor(M,E),D[M]=E)}function y(){const M=o.newAttributes,E=o.enabledAttributes;for(let R=0,L=E.length;R<L;R++)E[R]!==M[R]&&(i.disableVertexAttribArray(R),E[R]=0)}function _(M,E,R,L,D,N,B){B===!0?i.vertexAttribIPointer(M,E,R,D,N):i.vertexAttribPointer(M,E,R,L,D,N)}function x(M,E,R,L){g();const D=L.attributes,N=R.getAttributes(),B=E.defaultAttributeValues;for(const G in N){const k=N[G];if(k.location>=0){let j=D[G];if(j===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(j=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(j=M.instanceColor)),j!==void 0){const Y=j.normalized,q=j.itemSize,it=t.get(j);if(it===void 0)continue;const st=it.buffer,pt=it.type,lt=it.bytesPerElement,$=pt===i.INT||pt===i.UNSIGNED_INT||j.gpuType===1013;if(j.isInterleavedBufferAttribute){const Q=j.data,gt=Q.stride,Ct=j.offset;if(Q.isInstancedInterleavedBuffer){for(let bt=0;bt<k.locationSize;bt++)p(k.location+bt,Q.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let bt=0;bt<k.locationSize;bt++)v(k.location+bt);i.bindBuffer(i.ARRAY_BUFFER,st);for(let bt=0;bt<k.locationSize;bt++)_(k.location+bt,q/k.locationSize,pt,Y,gt*lt,(Ct+q/k.locationSize*bt)*lt,$)}else{if(j.isInstancedBufferAttribute){for(let Q=0;Q<k.locationSize;Q++)p(k.location+Q,j.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Q=0;Q<k.locationSize;Q++)v(k.location+Q);i.bindBuffer(i.ARRAY_BUFFER,st);for(let Q=0;Q<k.locationSize;Q++)_(k.location+Q,q/k.locationSize,pt,Y,q*lt,q/k.locationSize*Q*lt,$)}}else if(B!==void 0){const Y=B[G];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(k.location,Y);break;case 3:i.vertexAttrib3fv(k.location,Y);break;case 4:i.vertexAttrib4fv(k.location,Y);break;default:i.vertexAttrib1fv(k.location,Y)}}}}y()}function w(){T();for(const M in n){const E=n[M];for(const R in E){const L=E[R];for(const D in L)h(L[D].object),delete L[D];delete E[R]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;const E=n[M.id];for(const R in E){const L=E[R];for(const D in L)h(L[D].object),delete L[D];delete E[R]}delete n[M.id]}function A(M){for(const E in n){const R=n[E];if(R[M.id]===void 0)continue;const L=R[M.id];for(const D in L)h(L[D].object),delete L[D];delete R[M.id]}}function T(){b(),a=!0,o!==s&&(o=s,l(o.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:T,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:v,disableUnusedAttributes:y}}function D2(i,t,e){let n;function s(l){n=l}function o(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function r(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let u=0;for(let m=0;m<d;m++)u+=h[m];e.update(u,n,1)}function c(l,h,d,f){if(d===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<l.length;m++)a(l[m],h[m],f[m]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,d);let m=0;for(let g=0;g<d;g++)m+=h[g]*f[g];e.update(m,n,1)}}this.setMode=s,this.render=o,this.renderInstances=a,this.renderMultiDraw=r,this.renderMultiDrawInstances=c}function I2(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==1023&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(A){const T=A===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==1009&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==1015&&!T)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:r,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:v,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:w,maxSamples:S}}function U2(i){const t=this;let e=null,n=0,s=!1,o=!1;const a=new ro,r=new ee,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){const m=d.clippingPlanes,g=d.clipIntersection,v=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||o&&!v)o?h(null):l();else{const y=o?0:n,_=y*4;let x=p.clippingState||null;c.value=x,x=h(m,f,_,u);for(let w=0;w!==_;++w)x[w]=e[w];p.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,m){const g=d!==null?d.length:0;let v=null;if(g!==0){if(v=c.value,m!==!0||v===null){const p=u+g*4,y=f.matrixWorldInverse;r.getNormalMatrix(y),(v===null||v.length<p)&&(v=new Float32Array(p));for(let _=0,x=u;_!==g;++_,x+=4)a.copy(d[_]).applyMatrix4(y,r),a.normal.toArray(v,x),v[x+3]=a.constant}c.value=v,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,v}}function F2(i){let t=new WeakMap;function e(a,r){return r===303?a.mapping=301:r===304&&(a.mapping=302),a}function n(a){if(a&&a.isTexture){const r=a.mapping;if(r===303||r===304)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Rp(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){const r=a.target;r.removeEventListener("dispose",s);const c=t.get(r);c!==void 0&&(t.delete(r),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const nr=4,Rh=[.125,.215,.35,.446,.526,.582],uo=20,cl=new E0,Ch=new Ht;let ll=null,hl=0,dl=0,ul=!1;const ao=(1+Math.sqrt(5))/2,qo=1/ao,Ph=[new I(-ao,qo,0),new I(ao,qo,0),new I(-qo,0,ao),new I(qo,0,ao),new I(0,ao,-qo),new I(0,ao,qo),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],k2=new I;class Lh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,o={}){const{size:a=256,position:r=k2}=o;ll=this._renderer.getRenderTarget(),hl=this._renderer.getActiveCubeFace(),dl=this._renderer.getActiveMipmapLevel(),ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,r),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ih(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ll,hl,dl),this._renderer.xr.enabled=ul,t.scissorTest=!1,za(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===301||t.mapping===302?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ll=this._renderer.getRenderTarget(),hl=this._renderer.getActiveCubeFace(),dl=this._renderer.getActiveMipmapLevel(),ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:hr,depthBuffer:!1},s=Dh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dh(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=N2(o)),this._blurMaterial=B2(o,t,e)}return s}_compileMaterial(t){const e=new ae(this._lodPlanes[0],t);this._renderer.compile(e,cl)}_sceneToCubeUV(t,e,n,s,o){const c=new vi(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,u=d.toneMapping;d.getClearColor(Ch),d.toneMapping=0,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));const g=new Ms({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),v=new ae(new xr,g);let p=!1;const y=t.background;y?y.isColor&&(g.color.copy(y),t.background=null,p=!0):(g.color.copy(Ch),p=!0);for(let _=0;_<6;_++){const x=_%3;x===0?(c.up.set(0,l[_],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x+h[_],o.y,o.z)):x===1?(c.up.set(0,0,l[_]),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y+h[_],o.z)):(c.up.set(0,l[_],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y,o.z+h[_]));const w=this._cubeSize;za(s,x*w,_>2?w:0,w,w),d.setRenderTarget(s),p&&d.render(v,c),d.render(t,c)}v.geometry.dispose(),v.material.dispose(),d.toneMapping=u,d.autoClear=f,t.background=y}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===301||t.mapping===302;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ih());const o=s?this._cubemapMaterial:this._equirectMaterial,a=new ae(this._lodPlanes[0],o),r=o.uniforms;r.envMap.value=t;const c=this._cubeSize;za(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,cl)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),r=Ph[(s-o-1)%Ph.length];this._blur(t,o-1,o,a,r)}e.autoClear=n}_blur(t,e,n,s,o){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",o),this._halfBlur(a,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,a,r){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new ae(this._lodPlanes[s],l),f=l.uniforms,u=this._sizeLods[n]-1,m=isFinite(o)?Math.PI/(2*u):2*Math.PI/(2*uo-1),g=o/m,v=isFinite(o)?1+Math.floor(h*g):uo;v>uo&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${uo}`);const p=[];let y=0;for(let A=0;A<uo;++A){const T=A/g,b=Math.exp(-T*T/2);p.push(b),A===0?y+=b:A<v&&(y+=2*b)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;f.envMap.value=t.texture,f.samples.value=v,f.weights.value=p,f.latitudinal.value=a==="latitudinal",r&&(f.poleAxis.value=r);const{_lodMax:_}=this;f.dTheta.value=m,f.mipInt.value=_-n;const x=this._sizeLods[s],w=3*x*(s>_-nr?s-_+nr:0),S=4*(this._cubeSize-x);za(e,w,S,3*x,2*x),c.setRenderTarget(e),c.render(d,cl)}}function N2(i){const t=[],e=[],n=[];let s=i;const o=i-nr+1+Rh.length;for(let a=0;a<o;a++){const r=Math.pow(2,s);e.push(r);let c=1/r;a>i-nr?c=Rh[a-i+nr-1]:a===0&&(c=0),n.push(c);const l=1/(r-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,m=6,g=3,v=2,p=1,y=new Float32Array(g*m*u),_=new Float32Array(v*m*u),x=new Float32Array(p*m*u);for(let S=0;S<u;S++){const A=S%3*2/3-1,T=S>2?0:-1,b=[A,T,0,A+2/3,T,0,A+2/3,T+1,0,A,T,0,A+2/3,T+1,0,A,T+1,0];y.set(b,g*m*S),_.set(f,v*m*S);const M=[S,S,S,S,S,S];x.set(M,p*m*S)}const w=new Me;w.setAttribute("position",new xe(y,g)),w.setAttribute("uv",new xe(_,v)),w.setAttribute("faceIndex",new xe(x,p)),t.push(w),s>nr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Dh(i,t,e){const n=new _s(i,t,e);return n.texture.mapping=306,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function za(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function B2(i,t,e){const n=new Float32Array(uo),s=new I(0,1,0);return new un({name:"SphericalGaussianBlur",defines:{n:uo,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:T0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ih(){return new un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:T0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Uh(){return new un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:T0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function T0(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function z2(i){let t=new WeakMap,e=null;function n(r){if(r&&r.isTexture){const c=r.mapping,l=c===303||c===304,h=c===301||c===302;if(l||h){let d=t.get(r);const f=d!==void 0?d.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==f)return e===null&&(e=new Lh(i)),d=l?e.fromEquirectangular(r,d):e.fromCubemap(r,d),d.texture.pmremVersion=r.pmremVersion,t.set(r,d),d.texture;if(d!==void 0)return d.texture;{const u=r.image;return l&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new Lh(i)),d=l?e.fromEquirectangular(r):e.fromCubemap(r),d.texture.pmremVersion=r.pmremVersion,t.set(r,d),r.addEventListener("dispose",o),d.texture):null}}}return r}function s(r){let c=0;const l=6;for(let h=0;h<l;h++)r[h]!==void 0&&c++;return c===l}function o(r){const c=r.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function O2(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Qr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function G2(i,t,e,n){const s={},o=new WeakMap;function a(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete s[f.id];const u=o.get(f);u&&(t.remove(u),o.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function r(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(d){const f=d.attributes;for(const u in f)t.update(f[u],i.ARRAY_BUFFER)}function l(d){const f=[],u=d.index,m=d.attributes.position;let g=0;if(u!==null){const y=u.array;g=u.version;for(let _=0,x=y.length;_<x;_+=3){const w=y[_+0],S=y[_+1],A=y[_+2];f.push(w,S,S,A,A,w)}}else if(m!==void 0){const y=m.array;g=m.version;for(let _=0,x=y.length/3-1;_<x;_+=3){const w=_+0,S=_+1,A=_+2;f.push(w,S,S,A,A,w)}}else return;const v=new(uu(f)?gu:d0)(f,1);v.version=g;const p=o.get(d);p&&t.remove(p),o.set(d,v)}function h(d){const f=o.get(d);if(f){const u=d.index;u!==null&&f.version<u.version&&l(d)}else l(d);return o.get(d)}return{get:r,update:c,getWireframeAttribute:h}}function V2(i,t,e){let n;function s(f){n=f}let o,a;function r(f){o=f.type,a=f.bytesPerElement}function c(f,u){i.drawElements(n,u,o,f*a),e.update(u,n,1)}function l(f,u,m){m!==0&&(i.drawElementsInstanced(n,u,o,f*a,m),e.update(u,n,m))}function h(f,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,o,f,0,m);let v=0;for(let p=0;p<m;p++)v+=u[p];e.update(v,n,1)}function d(f,u,m,g){if(m===0)return;const v=t.get("WEBGL_multi_draw");if(v===null)for(let p=0;p<f.length;p++)l(f[p]/a,u[p],g[p]);else{v.multiDrawElementsInstancedWEBGL(n,u,0,o,f,0,g,0,m);let p=0;for(let y=0;y<m;y++)p+=u[y]*g[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=r,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function H2(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,a,r){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=r*(o/3);break;case i.LINES:e.lines+=r*(o/2);break;case i.LINE_STRIP:e.lines+=r*(o-1);break;case i.LINE_LOOP:e.lines+=r*o;break;case i.POINTS:e.points+=r*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function W2(i,t,e){const n=new WeakMap,s=new Ue;function o(a,r,c){const l=a.morphTargetInfluences,h=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(r);if(f===void 0||f.count!==d){let b=function(){A.dispose(),n.delete(r),r.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();const u=r.morphAttributes.position!==void 0,m=r.morphAttributes.normal!==void 0,g=r.morphAttributes.color!==void 0,v=r.morphAttributes.position||[],p=r.morphAttributes.normal||[],y=r.morphAttributes.color||[];let _=0;u===!0&&(_=1),m===!0&&(_=2),g===!0&&(_=3);let x=r.attributes.position.count*_,w=1;x>t.maxTextureSize&&(w=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const S=new Float32Array(x*w*4*d),A=new fu(S,x,w,d);A.type=1015,A.needsUpdate=!0;const T=_*4;for(let M=0;M<d;M++){const E=v[M],R=p[M],L=y[M],D=x*w*4*M;for(let N=0;N<E.count;N++){const B=N*T;u===!0&&(s.fromBufferAttribute(E,N),S[D+B+0]=s.x,S[D+B+1]=s.y,S[D+B+2]=s.z,S[D+B+3]=0),m===!0&&(s.fromBufferAttribute(R,N),S[D+B+4]=s.x,S[D+B+5]=s.y,S[D+B+6]=s.z,S[D+B+7]=0),g===!0&&(s.fromBufferAttribute(L,N),S[D+B+8]=s.x,S[D+B+9]=s.y,S[D+B+10]=s.z,S[D+B+11]=L.itemSize===4?s.w:1)}}f={count:d,texture:A,size:new Bt(x,w)},n.set(r,f),r.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let g=0;g<l.length;g++)u+=l[g];const m=r.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:o}}function q2(i,t,e,n){let s=new WeakMap;function o(c){const l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",r)===!1&&c.addEventListener("dispose",r),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function a(){s=new WeakMap}function r(c){const l=c.target;l.removeEventListener("dispose",r),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:a}}const Cu=new vn,Fh=new g0(1,1),Pu=new fu,Lu=new dp,Du=new xu,kh=[],Nh=[],Bh=new Float32Array(16),zh=new Float32Array(9),Oh=new Float32Array(4);function _r(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=kh[s];if(o===void 0&&(o=new Float32Array(s),kh[s]=o),t!==0){n.toArray(o,0);for(let a=1,r=0;a!==t;++a)r+=e,i[a].toArray(o,r)}return o}function on(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ec(i,t){let e=Nh[t];e===void 0&&(e=new Int32Array(t),Nh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function X2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function $2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2fv(this.addr,t),rn(e,t)}}function j2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;i.uniform3fv(this.addr,t),rn(e,t)}}function Y2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4fv(this.addr,t),rn(e,t)}}function Z2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(on(e,n))return;Oh.set(n),i.uniformMatrix2fv(this.addr,!1,Oh),rn(e,n)}}function K2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(on(e,n))return;zh.set(n),i.uniformMatrix3fv(this.addr,!1,zh),rn(e,n)}}function J2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(on(e,n))return;Bh.set(n),i.uniformMatrix4fv(this.addr,!1,Bh),rn(e,n)}}function Q2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2iv(this.addr,t),rn(e,t)}}function eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3iv(this.addr,t),rn(e,t)}}function ng(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4iv(this.addr,t),rn(e,t)}}function ig(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function sg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2uiv(this.addr,t),rn(e,t)}}function og(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3uiv(this.addr,t),rn(e,t)}}function rg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4uiv(this.addr,t),rn(e,t)}}function ag(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Fh.compareFunction=515,o=Fh):o=Cu,e.setTexture2D(t||o,s)}function cg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Lu,s)}function lg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Du,s)}function hg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Pu,s)}function dg(i){switch(i){case 5126:return X2;case 35664:return $2;case 35665:return j2;case 35666:return Y2;case 35674:return Z2;case 35675:return K2;case 35676:return J2;case 5124:case 35670:return Q2;case 35667:case 35671:return tg;case 35668:case 35672:return eg;case 35669:case 35673:return ng;case 5125:return ig;case 36294:return sg;case 36295:return og;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return cg;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return hg}}function ug(i,t){i.uniform1fv(this.addr,t)}function fg(i,t){const e=_r(t,this.size,2);i.uniform2fv(this.addr,e)}function pg(i,t){const e=_r(t,this.size,3);i.uniform3fv(this.addr,e)}function mg(i,t){const e=_r(t,this.size,4);i.uniform4fv(this.addr,e)}function gg(i,t){const e=_r(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function vg(i,t){const e=_r(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function yg(i,t){const e=_r(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function xg(i,t){i.uniform1iv(this.addr,t)}function _g(i,t){i.uniform2iv(this.addr,t)}function Mg(i,t){i.uniform3iv(this.addr,t)}function bg(i,t){i.uniform4iv(this.addr,t)}function wg(i,t){i.uniform1uiv(this.addr,t)}function Sg(i,t){i.uniform2uiv(this.addr,t)}function Eg(i,t){i.uniform3uiv(this.addr,t)}function Tg(i,t){i.uniform4uiv(this.addr,t)}function Ag(i,t,e){const n=this.cache,s=t.length,o=Ec(e,s);on(n,o)||(i.uniform1iv(this.addr,o),rn(n,o));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Cu,o[a])}function Rg(i,t,e){const n=this.cache,s=t.length,o=Ec(e,s);on(n,o)||(i.uniform1iv(this.addr,o),rn(n,o));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Lu,o[a])}function Cg(i,t,e){const n=this.cache,s=t.length,o=Ec(e,s);on(n,o)||(i.uniform1iv(this.addr,o),rn(n,o));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Du,o[a])}function Pg(i,t,e){const n=this.cache,s=t.length,o=Ec(e,s);on(n,o)||(i.uniform1iv(this.addr,o),rn(n,o));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Pu,o[a])}function Lg(i){switch(i){case 5126:return ug;case 35664:return fg;case 35665:return pg;case 35666:return mg;case 35674:return gg;case 35675:return vg;case 35676:return yg;case 5124:case 35670:return xg;case 35667:case 35671:return _g;case 35668:case 35672:return Mg;case 35669:case 35673:return bg;case 5125:return wg;case 36294:return Sg;case 36295:return Eg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ag;case 35679:case 36299:case 36307:return Rg;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return Pg}}class Dg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=dg(e.type)}}class Ig{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Lg(e.type)}}class Ug{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,a=s.length;o!==a;++o){const r=s[o];r.setValue(t,e[r.id],n)}}}const fl=/(\w+)(\])?(\[|\.)?/g;function Gh(i,t){i.seq.push(t),i.map[t.id]=t}function Fg(i,t,e){const n=i.name,s=n.length;for(fl.lastIndex=0;;){const o=fl.exec(n),a=fl.lastIndex;let r=o[1];const c=o[2]==="]",l=o[3];if(c&&(r=r|0),l===void 0||l==="["&&a+2===s){Gh(e,l===void 0?new Dg(r,i,t):new Ig(r,i,t));break}else{let d=e.map[r];d===void 0&&(d=new Ug(r),Gh(e,d)),e=d}}}class ja{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),a=t.getUniformLocation(e,o.name);Fg(o,a,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,a=e.length;o!==a;++o){const r=e[o],c=n[r.id];c.needsUpdate!==!1&&r.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Vh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const kg=37297;let Ng=0;function Bg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let a=s;a<o;a++){const r=a+1;n.push(`${r===t?">":" "} ${r}: ${e[a]}`)}return n.join(`
`)}const Hh=new ee;function zg(i){me._getMatrix(Hh,me.workingColorSpace,i);const t=`mat3( ${Hh.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case oc:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Wh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),o=(i.getShaderInfoLog(t)||"").trim();if(n&&o==="")return"";const a=/ERROR: 0:(\d+)/.exec(o);if(a){const r=parseInt(a[1]);return e.toUpperCase()+`

`+o+`

`+Bg(i.getShaderSource(t),r)}else return o}function Og(i,t){const e=zg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Gg(i,t){let e;switch(t){case 1:e="Linear";break;case 2:e="Reinhard";break;case 3:e="Cineon";break;case 4:e="ACESFilmic";break;case 6:e="AgX";break;case 7:e="Neutral";break;case 5:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Oa=new I;function Vg(){me.getLuminanceCoefficients(Oa);const i=Oa.x.toFixed(4),t=Oa.y.toFixed(4),e=Oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Or).join(`
`)}function Wg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function qg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),a=o.name;let r=1;o.type===i.FLOAT_MAT2&&(r=2),o.type===i.FLOAT_MAT3&&(r=3),o.type===i.FLOAT_MAT4&&(r=4),e[a]={type:o.type,location:i.getAttribLocation(t,a),locationSize:r}}return e}function Or(i){return i!==""}function qh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Xh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Xg=/^[ \t]*#include +<([\w\d./]+)>/gm;function jl(i){return i.replace(Xg,jg)}const $g=new Map;function jg(i,t){let e=te[t];if(e===void 0){const n=$g.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return jl(e)}const Yg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $h(i){return i.replace(Yg,Zg)}function Zg(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function jh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Kg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===1?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===2?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===3&&(t="SHADOWMAP_TYPE_VSM"),t}function Jg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case 301:case 302:t="ENVMAP_TYPE_CUBE";break;case 306:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Qg(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===302&&(t="ENVMAP_MODE_REFRACTION"),t}function t3(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case 0:t="ENVMAP_BLENDING_MULTIPLY";break;case 1:t="ENVMAP_BLENDING_MIX";break;case 2:t="ENVMAP_BLENDING_ADD";break}return t}function e3(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function n3(i,t,e,n){const s=i.getContext(),o=e.defines;let a=e.vertexShader,r=e.fragmentShader;const c=Kg(e),l=Jg(e),h=Qg(e),d=t3(e),f=e3(e),u=Hg(e),m=Wg(o),g=s.createProgram();let v,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Or).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Or).join(`
`),p.length>0&&(p+=`
`)):(v=[jh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Or).join(`
`),p=[jh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==0?"#define TONE_MAPPING":"",e.toneMapping!==0?te.tonemapping_pars_fragment:"",e.toneMapping!==0?Gg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,Og("linearToOutputTexel",e.outputColorSpace),Vg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Or).join(`
`)),a=jl(a),a=qh(a,e),a=Xh(a,e),r=jl(r),r=qh(r,e),r=Xh(r,e),a=$h(a),r=$h(r),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===X0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===X0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=y+v+a,x=y+p+r,w=Vh(s,s.VERTEX_SHADER,_),S=Vh(s,s.FRAGMENT_SHADER,x);s.attachShader(g,w),s.attachShader(g,S),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(E){if(i.debug.checkShaderErrors){const R=s.getProgramInfoLog(g)||"",L=s.getShaderInfoLog(w)||"",D=s.getShaderInfoLog(S)||"",N=R.trim(),B=L.trim(),G=D.trim();let k=!0,j=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,w,S);else{const Y=Wh(s,w,"vertex"),q=Wh(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+N+`
`+Y+`
`+q)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(B===""||G==="")&&(j=!1);j&&(E.diagnostics={runnable:k,programLog:N,vertexShader:{log:B,prefix:v},fragmentShader:{log:G,prefix:p}})}s.deleteShader(w),s.deleteShader(S),T=new ja(s,g),b=qg(s,g)}let T;this.getUniforms=function(){return T===void 0&&A(this),T};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(g,kg)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ng++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=S,this}let i3=0;class s3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new o3(t),e.set(t,n)),n}}class o3{constructor(t){this.id=i3++,this.code=t,this.usedTimes=0}}function r3(i,t,e,n,s,o,a){const r=new pu,c=new s3,l=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let u=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return l.add(b),b===0?"uv":`uv${b}`}function v(b,M,E,R,L){const D=R.fog,N=L.geometry,B=b.isMeshStandardMaterial?R.environment:null,G=(b.isMeshStandardMaterial?e:t).get(b.envMap||B),k=G&&G.mapping===306?G.image.height:null,j=m[b.type];b.precision!==null&&(u=s.getMaxPrecision(b.precision),u!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",u,"instead."));const Y=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,q=Y!==void 0?Y.length:0;let it=0;N.morphAttributes.position!==void 0&&(it=1),N.morphAttributes.normal!==void 0&&(it=2),N.morphAttributes.color!==void 0&&(it=3);let st,pt,lt,$;if(j){const be=Oi[j];st=be.vertexShader,pt=be.fragmentShader}else st=b.vertexShader,pt=b.fragmentShader,c.update(b),lt=c.getVertexShaderID(b),$=c.getFragmentShaderID(b);const Q=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),Ct=L.isInstancedMesh===!0,bt=L.isBatchedMesh===!0,Ft=!!b.map,ge=!!b.matcap,F=!!G,Le=!!b.aoMap,Zt=!!b.lightMap,Xt=!!b.bumpMap,At=!!b.normalMap,Ge=!!b.displacementMap,Rt=!!b.emissiveMap,ne=!!b.metalnessMap,an=!!b.roughnessMap,Ze=b.anisotropy>0,U=b.clearcoat>0,C=b.dispersion>0,X=b.iridescence>0,tt=b.sheen>0,ot=b.transmission>0,J=Ze&&!!b.anisotropyMap,Ut=U&&!!b.clearcoatMap,ft=U&&!!b.clearcoatNormalMap,Pt=U&&!!b.clearcoatRoughnessMap,Dt=X&&!!b.iridescenceMap,ht=X&&!!b.iridescenceThicknessMap,Mt=tt&&!!b.sheenColorMap,qt=tt&&!!b.sheenRoughnessMap,It=!!b.specularMap,yt=!!b.specularColorMap,Qt=!!b.specularIntensityMap,z=ot&&!!b.transmissionMap,dt=ot&&!!b.thicknessMap,mt=!!b.gradientMap,St=!!b.alphaMap,at=b.alphaTest>0,et=!!b.alphaHash,Tt=!!b.extensions;let Jt=0;b.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Jt=i.toneMapping);const De={shaderID:j,shaderType:b.type,shaderName:b.name,vertexShader:st,fragmentShader:pt,defines:b.defines,customVertexShaderID:lt,customFragmentShaderID:$,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:u,batching:bt,batchingColor:bt&&L._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&L.instanceColor!==null,instancingMorph:Ct&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:hr,alphaToCoverage:!!b.alphaToCoverage,map:Ft,matcap:ge,envMap:F,envMapMode:F&&G.mapping,envMapCubeUVHeight:k,aoMap:Le,lightMap:Zt,bumpMap:Xt,normalMap:At,displacementMap:f&&Ge,emissiveMap:Rt,normalMapObjectSpace:At&&b.normalMapType===1,normalMapTangentSpace:At&&b.normalMapType===0,metalnessMap:ne,roughnessMap:an,anisotropy:Ze,anisotropyMap:J,clearcoat:U,clearcoatMap:Ut,clearcoatNormalMap:ft,clearcoatRoughnessMap:Pt,dispersion:C,iridescence:X,iridescenceMap:Dt,iridescenceThicknessMap:ht,sheen:tt,sheenColorMap:Mt,sheenRoughnessMap:qt,specularMap:It,specularColorMap:yt,specularIntensityMap:Qt,transmission:ot,transmissionMap:z,thicknessMap:dt,gradientMap:mt,opaque:b.transparent===!1&&b.blending===1&&b.alphaToCoverage===!1,alphaMap:St,alphaTest:at,alphaHash:et,combine:b.combine,mapUv:Ft&&g(b.map.channel),aoMapUv:Le&&g(b.aoMap.channel),lightMapUv:Zt&&g(b.lightMap.channel),bumpMapUv:Xt&&g(b.bumpMap.channel),normalMapUv:At&&g(b.normalMap.channel),displacementMapUv:Ge&&g(b.displacementMap.channel),emissiveMapUv:Rt&&g(b.emissiveMap.channel),metalnessMapUv:ne&&g(b.metalnessMap.channel),roughnessMapUv:an&&g(b.roughnessMap.channel),anisotropyMapUv:J&&g(b.anisotropyMap.channel),clearcoatMapUv:Ut&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:ft&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pt&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:qt&&g(b.sheenRoughnessMap.channel),specularMapUv:It&&g(b.specularMap.channel),specularColorMapUv:yt&&g(b.specularColorMap.channel),specularIntensityMapUv:Qt&&g(b.specularIntensityMap.channel),transmissionMapUv:z&&g(b.transmissionMap.channel),thicknessMapUv:dt&&g(b.thicknessMap.channel),alphaMapUv:St&&g(b.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(At||Ze),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!N.attributes.uv&&(Ft||St),fog:!!D,useFog:b.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:gt,skinning:L.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:it,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:Jt,decodeVideoTexture:Ft&&b.map.isVideoTexture===!0&&me.getTransfer(b.map.colorSpace)===Ae,decodeVideoTextureEmissive:Rt&&b.emissiveMap.isVideoTexture===!0&&me.getTransfer(b.emissiveMap.colorSpace)===Ae,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===2,flipSided:b.side===1,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Tt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&b.extensions.multiDraw===!0||bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function p(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const E in b.defines)M.push(E),M.push(b.defines[E]);return b.isRawShaderMaterial===!1&&(y(M,b),_(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function y(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function _(b,M){r.disableAll(),M.supportsVertexTextures&&r.enable(0),M.instancing&&r.enable(1),M.instancingColor&&r.enable(2),M.instancingMorph&&r.enable(3),M.matcap&&r.enable(4),M.envMap&&r.enable(5),M.normalMapObjectSpace&&r.enable(6),M.normalMapTangentSpace&&r.enable(7),M.clearcoat&&r.enable(8),M.iridescence&&r.enable(9),M.alphaTest&&r.enable(10),M.vertexColors&&r.enable(11),M.vertexAlphas&&r.enable(12),M.vertexUv1s&&r.enable(13),M.vertexUv2s&&r.enable(14),M.vertexUv3s&&r.enable(15),M.vertexTangents&&r.enable(16),M.anisotropy&&r.enable(17),M.alphaHash&&r.enable(18),M.batching&&r.enable(19),M.dispersion&&r.enable(20),M.batchingColor&&r.enable(21),M.gradientMap&&r.enable(22),b.push(r.mask),r.disableAll(),M.fog&&r.enable(0),M.useFog&&r.enable(1),M.flatShading&&r.enable(2),M.logarithmicDepthBuffer&&r.enable(3),M.reversedDepthBuffer&&r.enable(4),M.skinning&&r.enable(5),M.morphTargets&&r.enable(6),M.morphNormals&&r.enable(7),M.morphColors&&r.enable(8),M.premultipliedAlpha&&r.enable(9),M.shadowMapEnabled&&r.enable(10),M.doubleSided&&r.enable(11),M.flipSided&&r.enable(12),M.useDepthPacking&&r.enable(13),M.dithering&&r.enable(14),M.transmission&&r.enable(15),M.sheen&&r.enable(16),M.opaque&&r.enable(17),M.pointsUvs&&r.enable(18),M.decodeVideoTexture&&r.enable(19),M.decodeVideoTextureEmissive&&r.enable(20),M.alphaToCoverage&&r.enable(21),b.push(r.mask)}function x(b){const M=m[b.type];let E;if(M){const R=Oi[M];E=Sp.clone(R.uniforms)}else E=b.uniforms;return E}function w(b,M){let E;for(let R=0,L=h.length;R<L;R++){const D=h[R];if(D.cacheKey===M){E=D,++E.usedTimes;break}}return E===void 0&&(E=new n3(i,M,b,o),h.push(E)),E}function S(b){if(--b.usedTimes===0){const M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function A(b){c.remove(b)}function T(){c.dispose()}return{getParameters:v,getProgramCacheKey:p,getUniforms:x,acquireProgram:w,releaseProgram:S,releaseShaderCache:A,programs:h,dispose:T}}function a3(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let r=i.get(a);return r===void 0&&(r={},i.set(a,r)),r}function n(a){i.delete(a)}function s(a,r,c){i.get(a)[r]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function c3(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Yh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Zh(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function a(d,f,u,m,g,v){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:u,groupOrder:m,renderOrder:d.renderOrder,z:g,group:v},i[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=u,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=g,p.group=v),t++,p}function r(d,f,u,m,g,v){const p=a(d,f,u,m,g,v);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):e.push(p)}function c(d,f,u,m,g,v){const p=a(d,f,u,m,g,v);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function l(d,f){e.length>1&&e.sort(d||c3),n.length>1&&n.sort(f||Yh),s.length>1&&s.sort(f||Yh)}function h(){for(let d=t,f=i.length;d<f;d++){const u=i[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:r,unshift:c,finish:h,sort:l}}function l3(){let i=new WeakMap;function t(n,s){const o=i.get(n);let a;return o===void 0?(a=new Zh,i.set(n,[a])):s>=o.length?(a=new Zh,o.push(a)):a=o[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function h3(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Ht};break;case"SpotLight":e={position:new I,direction:new I,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function d3(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let u3=0;function f3(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function p3(i){const t=new h3,e=d3(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);const s=new I,o=new jt,a=new jt;function r(l){let h=0,d=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let u=0,m=0,g=0,v=0,p=0,y=0,_=0,x=0,w=0,S=0,A=0;l.sort(f3);for(let b=0,M=l.length;b<M;b++){const E=l[b],R=E.color,L=E.intensity,D=E.distance,N=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=R.r*L,d+=R.g*L,f+=R.b*L;else if(E.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(E.sh.coefficients[B],L);A++}else if(E.isDirectionalLight){const B=t.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const G=E.shadow,k=e.get(E);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,n.directionalShadow[u]=k,n.directionalShadowMap[u]=N,n.directionalShadowMatrix[u]=E.shadow.matrix,y++}n.directional[u]=B,u++}else if(E.isSpotLight){const B=t.get(E);B.position.setFromMatrixPosition(E.matrixWorld),B.color.copy(R).multiplyScalar(L),B.distance=D,B.coneCos=Math.cos(E.angle),B.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),B.decay=E.decay,n.spot[g]=B;const G=E.shadow;if(E.map&&(n.spotLightMap[w]=E.map,w++,G.updateMatrices(E),E.castShadow&&S++),n.spotLightMatrix[g]=G.matrix,E.castShadow){const k=e.get(E);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,n.spotShadow[g]=k,n.spotShadowMap[g]=N,x++}g++}else if(E.isRectAreaLight){const B=t.get(E);B.color.copy(R).multiplyScalar(L),B.halfWidth.set(E.width*.5,0,0),B.halfHeight.set(0,E.height*.5,0),n.rectArea[v]=B,v++}else if(E.isPointLight){const B=t.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),B.distance=E.distance,B.decay=E.decay,E.castShadow){const G=E.shadow,k=e.get(E);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,k.shadowCameraNear=G.camera.near,k.shadowCameraFar=G.camera.far,n.pointShadow[m]=k,n.pointShadowMap[m]=N,n.pointShadowMatrix[m]=E.shadow.matrix,_++}n.point[m]=B,m++}else if(E.isHemisphereLight){const B=t.get(E);B.skyColor.copy(E.color).multiplyScalar(L),B.groundColor.copy(E.groundColor).multiplyScalar(L),n.hemi[p]=B,p++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const T=n.hash;(T.directionalLength!==u||T.pointLength!==m||T.spotLength!==g||T.rectAreaLength!==v||T.hemiLength!==p||T.numDirectionalShadows!==y||T.numPointShadows!==_||T.numSpotShadows!==x||T.numSpotMaps!==w||T.numLightProbes!==A)&&(n.directional.length=u,n.spot.length=g,n.rectArea.length=v,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+w-S,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,T.directionalLength=u,T.pointLength=m,T.spotLength=g,T.rectAreaLength=v,T.hemiLength=p,T.numDirectionalShadows=y,T.numPointShadows=_,T.numSpotShadows=x,T.numSpotMaps=w,T.numLightProbes=A,n.version=u3++)}function c(l,h){let d=0,f=0,u=0,m=0,g=0;const v=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const _=l[p];if(_.isDirectionalLight){const x=n.directional[d];x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(v),d++}else if(_.isSpotLight){const x=n.spot[u];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(v),x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(v),u++}else if(_.isRectAreaLight){const x=n.rectArea[m];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(v),a.identity(),o.copy(_.matrixWorld),o.premultiply(v),a.extractRotation(o),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),m++}else if(_.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(v),f++}else if(_.isHemisphereLight){const x=n.hemi[g];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(v),g++}}}return{setup:r,setupView:c,state:n}}function Kh(i){const t=new p3(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function a(h){n.push(h)}function r(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:r,setupLightsView:c,pushLight:o,pushShadow:a}}function m3(i){let t=new WeakMap;function e(s,o=0){const a=t.get(s);let r;return a===void 0?(r=new Kh(i),t.set(s,[r])):o>=a.length?(r=new Kh(i),a.push(r)):r=a[o],r}function n(){t=new WeakMap}return{get:e,dispose:n}}const g3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v3=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function y3(i,t,e){let n=new Sc;const s=new Bt,o=new Bt,a=new Ue,r=new Tu({depthPacking:3201}),c=new zp,l={},h=e.maxTextureSize,d={0:1,1:0,2:2},f=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:g3,fragmentShader:v3}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const m=new Me;m.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new ae(m,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let p=this.type;this.render=function(S,A,T){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||S.length===0)return;const b=i.getRenderTarget(),M=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),R=i.state;R.setBlending(0),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const L=p!==3&&this.type===3,D=p===3&&this.type!==3;for(let N=0,B=S.length;N<B;N++){const G=S[N],k=G.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const j=k.getFrameExtents();if(s.multiply(j),o.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/j.x),s.x=o.x*j.x,k.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/j.y),s.y=o.y*j.y,k.mapSize.y=o.y)),k.map===null||L===!0||D===!0){const q=this.type!==3?{minFilter:1003,magFilter:1003}:{};k.map!==null&&k.map.dispose(),k.map=new _s(s.x,s.y,q),k.map.texture.name=G.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const Y=k.getViewportCount();for(let q=0;q<Y;q++){const it=k.getViewport(q);a.set(o.x*it.x,o.y*it.y,o.x*it.z,o.y*it.w),R.viewport(a),k.updateMatrices(G,q),n=k.getFrustum(),x(A,T,k.camera,G,this.type)}k.isPointLightShadow!==!0&&this.type===3&&y(k,T),k.needsUpdate=!1}p=this.type,v.needsUpdate=!1,i.setRenderTarget(b,M,E)};function y(S,A){const T=t.update(g);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,u.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new _s(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(A,null,T,f,g,null),u.uniforms.shadow_pass.value=S.mapPass.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(A,null,T,u,g,null)}function _(S,A,T,b){let M=null;const E=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(E!==void 0)M=E;else if(M=T.isPointLight===!0?c:r,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const R=M.uuid,L=A.uuid;let D=l[R];D===void 0&&(D={},l[R]=D);let N=D[L];N===void 0&&(N=M.clone(),D[L]=N,A.addEventListener("dispose",w)),M=N}if(M.visible=A.visible,M.wireframe=A.wireframe,b===3?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:d[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,T.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const R=i.properties.get(M);R.light=T}return M}function x(S,A,T,b,M){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===3)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);const L=t.update(S),D=S.material;if(Array.isArray(D)){const N=L.groups;for(let B=0,G=N.length;B<G;B++){const k=N[B],j=D[k.materialIndex];if(j&&j.visible){const Y=_(S,j,b,M);S.onBeforeShadow(i,S,A,T,L,Y,k),i.renderBufferDirect(T,null,L,Y,S,k),S.onAfterShadow(i,S,A,T,L,Y,k)}}}else if(D.visible){const N=_(S,D,b,M);S.onBeforeShadow(i,S,A,T,L,N,null),i.renderBufferDirect(T,null,L,N,S,null),S.onAfterShadow(i,S,A,T,L,N,null)}}const R=S.children;for(let L=0,D=R.length;L<D;L++)x(R[L],A,T,b,M)}function w(S){S.target.removeEventListener("dispose",w);for(const T in l){const b=l[T],M=S.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const x3={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function _3(i,t){function e(){let z=!1;const dt=new Ue;let mt=null;const St=new Ue(0,0,0,0);return{setMask:function(at){mt!==at&&!z&&(i.colorMask(at,at,at,at),mt=at)},setLocked:function(at){z=at},setClear:function(at,et,Tt,Jt,De){De===!0&&(at*=Jt,et*=Jt,Tt*=Jt),dt.set(at,et,Tt,Jt),St.equals(dt)===!1&&(i.clearColor(at,et,Tt,Jt),St.copy(dt))},reset:function(){z=!1,mt=null,St.set(-1,0,0,0)}}}function n(){let z=!1,dt=!1,mt=null,St=null,at=null;return{setReversed:function(et){if(dt!==et){const Tt=t.get("EXT_clip_control");et?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT),dt=et;const Jt=at;at=null,this.setClear(Jt)}},getReversed:function(){return dt},setTest:function(et){et?Q(i.DEPTH_TEST):gt(i.DEPTH_TEST)},setMask:function(et){mt!==et&&!z&&(i.depthMask(et),mt=et)},setFunc:function(et){if(dt&&(et=x3[et]),St!==et){switch(et){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}St=et}},setLocked:function(et){z=et},setClear:function(et){at!==et&&(dt&&(et=1-et),i.clearDepth(et),at=et)},reset:function(){z=!1,mt=null,St=null,at=null,dt=!1}}}function s(){let z=!1,dt=null,mt=null,St=null,at=null,et=null,Tt=null,Jt=null,De=null;return{setTest:function(be){z||(be?Q(i.STENCIL_TEST):gt(i.STENCIL_TEST))},setMask:function(be){dt!==be&&!z&&(i.stencilMask(be),dt=be)},setFunc:function(be,es,Bi){(mt!==be||St!==es||at!==Bi)&&(i.stencilFunc(be,es,Bi),mt=be,St=es,at=Bi)},setOp:function(be,es,Bi){(et!==be||Tt!==es||Jt!==Bi)&&(i.stencilOp(be,es,Bi),et=be,Tt=es,Jt=Bi)},setLocked:function(be){z=be},setClear:function(be){De!==be&&(i.clearStencil(be),De=be)},reset:function(){z=!1,dt=null,mt=null,St=null,at=null,et=null,Tt=null,Jt=null,De=null}}}const o=new e,a=new n,r=new s,c=new WeakMap,l=new WeakMap;let h={},d={},f=new WeakMap,u=[],m=null,g=!1,v=null,p=null,y=null,_=null,x=null,w=null,S=null,A=new Ht(0,0,0),T=0,b=!1,M=null,E=null,R=null,L=null,D=null;const N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,G=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(k)[1]),B=G>=1):k.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),B=G>=2);let j=null,Y={};const q=i.getParameter(i.SCISSOR_BOX),it=i.getParameter(i.VIEWPORT),st=new Ue().fromArray(q),pt=new Ue().fromArray(it);function lt(z,dt,mt,St){const at=new Uint8Array(4),et=i.createTexture();i.bindTexture(z,et),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Tt=0;Tt<mt;Tt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,at):i.texImage2D(dt+Tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,at);return et}const $={};$[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),r.setClear(0),Q(i.DEPTH_TEST),a.setFunc(3),Xt(!1),At(1),Q(i.CULL_FACE),Le(0);function Q(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function gt(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Ct(z,dt){return d[z]!==dt?(i.bindFramebuffer(z,dt),d[z]=dt,z===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=dt),z===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=dt),!0):!1}function bt(z,dt){let mt=u,St=!1;if(z){mt=f.get(dt),mt===void 0&&(mt=[],f.set(dt,mt));const at=z.textures;if(mt.length!==at.length||mt[0]!==i.COLOR_ATTACHMENT0){for(let et=0,Tt=at.length;et<Tt;et++)mt[et]=i.COLOR_ATTACHMENT0+et;mt.length=at.length,St=!0}}else mt[0]!==i.BACK&&(mt[0]=i.BACK,St=!0);St&&i.drawBuffers(mt)}function Ft(z){return m!==z?(i.useProgram(z),m=z,!0):!1}const ge={100:i.FUNC_ADD,101:i.FUNC_SUBTRACT,102:i.FUNC_REVERSE_SUBTRACT};ge[103]=i.MIN,ge[104]=i.MAX;const F={200:i.ZERO,201:i.ONE,202:i.SRC_COLOR,204:i.SRC_ALPHA,210:i.SRC_ALPHA_SATURATE,208:i.DST_COLOR,206:i.DST_ALPHA,203:i.ONE_MINUS_SRC_COLOR,205:i.ONE_MINUS_SRC_ALPHA,209:i.ONE_MINUS_DST_COLOR,207:i.ONE_MINUS_DST_ALPHA,211:i.CONSTANT_COLOR,212:i.ONE_MINUS_CONSTANT_COLOR,213:i.CONSTANT_ALPHA,214:i.ONE_MINUS_CONSTANT_ALPHA};function Le(z,dt,mt,St,at,et,Tt,Jt,De,be){if(z===0){g===!0&&(gt(i.BLEND),g=!1);return}if(g===!1&&(Q(i.BLEND),g=!0),z!==5){if(z!==v||be!==b){if((p!==100||x!==100)&&(i.blendEquation(i.FUNC_ADD),p=100,x=100),be)switch(z){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case 3:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}y=null,_=null,w=null,S=null,A.set(0,0,0),T=0,v=z,b=be}return}at=at||dt,et=et||mt,Tt=Tt||St,(dt!==p||at!==x)&&(i.blendEquationSeparate(ge[dt],ge[at]),p=dt,x=at),(mt!==y||St!==_||et!==w||Tt!==S)&&(i.blendFuncSeparate(F[mt],F[St],F[et],F[Tt]),y=mt,_=St,w=et,S=Tt),(Jt.equals(A)===!1||De!==T)&&(i.blendColor(Jt.r,Jt.g,Jt.b,De),A.copy(Jt),T=De),v=z,b=!1}function Zt(z,dt){z.side===2?gt(i.CULL_FACE):Q(i.CULL_FACE);let mt=z.side===1;dt&&(mt=!mt),Xt(mt),z.blending===1&&z.transparent===!1?Le(0):Le(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),o.setMask(z.colorWrite);const St=z.stencilWrite;r.setTest(St),St&&(r.setMask(z.stencilWriteMask),r.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),r.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Rt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(z){M!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),M=z)}function At(z){z!==0?(Q(i.CULL_FACE),z!==E&&(z===1?i.cullFace(i.BACK):z===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):gt(i.CULL_FACE),E=z}function Ge(z){z!==R&&(B&&i.lineWidth(z),R=z)}function Rt(z,dt,mt){z?(Q(i.POLYGON_OFFSET_FILL),(L!==dt||D!==mt)&&(i.polygonOffset(dt,mt),L=dt,D=mt)):gt(i.POLYGON_OFFSET_FILL)}function ne(z){z?Q(i.SCISSOR_TEST):gt(i.SCISSOR_TEST)}function an(z){z===void 0&&(z=i.TEXTURE0+N-1),j!==z&&(i.activeTexture(z),j=z)}function Ze(z,dt,mt){mt===void 0&&(j===null?mt=i.TEXTURE0+N-1:mt=j);let St=Y[mt];St===void 0&&(St={type:void 0,texture:void 0},Y[mt]=St),(St.type!==z||St.texture!==dt)&&(j!==mt&&(i.activeTexture(mt),j=mt),i.bindTexture(z,dt||$[z]),St.type=z,St.texture=dt)}function U(){const z=Y[j];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function C(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function X(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function tt(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ot(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ut(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ft(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pt(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Dt(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ht(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Mt(z){st.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),st.copy(z))}function qt(z){pt.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),pt.copy(z))}function It(z,dt){let mt=l.get(dt);mt===void 0&&(mt=new WeakMap,l.set(dt,mt));let St=mt.get(z);St===void 0&&(St=i.getUniformBlockIndex(dt,z.name),mt.set(z,St))}function yt(z,dt){const St=l.get(dt).get(z);c.get(dt)!==St&&(i.uniformBlockBinding(dt,St,z.__bindingPointIndex),c.set(dt,St))}function Qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},j=null,Y={},d={},f=new WeakMap,u=[],m=null,g=!1,v=null,p=null,y=null,_=null,x=null,w=null,S=null,A=new Ht(0,0,0),T=0,b=!1,M=null,E=null,R=null,L=null,D=null,st.set(0,0,i.canvas.width,i.canvas.height),pt.set(0,0,i.canvas.width,i.canvas.height),o.reset(),a.reset(),r.reset()}return{buffers:{color:o,depth:a,stencil:r},enable:Q,disable:gt,bindFramebuffer:Ct,drawBuffers:bt,useProgram:Ft,setBlending:Le,setMaterial:Zt,setFlipSided:Xt,setCullFace:At,setLineWidth:Ge,setPolygonOffset:Rt,setScissorTest:ne,activeTexture:an,bindTexture:Ze,unbindTexture:U,compressedTexImage2D:C,compressedTexImage3D:X,texImage2D:Dt,texImage3D:ht,updateUBOMapping:It,uniformBlockBinding:yt,texStorage2D:ft,texStorage3D:Pt,texSubImage2D:tt,texSubImage3D:ot,compressedTexSubImage2D:J,compressedTexSubImage3D:Ut,scissor:Mt,viewport:qt,reset:Qt}}function M3(i,t,e,n,s,o,a){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Bt,h=new WeakMap;let d;const f=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(U,C){return u?new OffscreenCanvas(U,C):Jr("canvas")}function g(U,C,X){let tt=1;const ot=Ze(U);if((ot.width>X||ot.height>X)&&(tt=X/Math.max(ot.width,ot.height)),tt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const J=Math.floor(tt*ot.width),Ut=Math.floor(tt*ot.height);d===void 0&&(d=m(J,Ut));const ft=C?m(J,Ut):d;return ft.width=J,ft.height=Ut,ft.getContext("2d").drawImage(U,0,0,J,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+J+"x"+Ut+")."),ft}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),U;return U}function v(U){return U.generateMipmaps}function p(U){i.generateMipmap(U)}function y(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(U,C,X,tt,ot=!1){if(U!==null){if(i[U]!==void 0)return i[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let J=C;if(C===i.RED&&(X===i.FLOAT&&(J=i.R32F),X===i.HALF_FLOAT&&(J=i.R16F),X===i.UNSIGNED_BYTE&&(J=i.R8)),C===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(J=i.R8UI),X===i.UNSIGNED_SHORT&&(J=i.R16UI),X===i.UNSIGNED_INT&&(J=i.R32UI),X===i.BYTE&&(J=i.R8I),X===i.SHORT&&(J=i.R16I),X===i.INT&&(J=i.R32I)),C===i.RG&&(X===i.FLOAT&&(J=i.RG32F),X===i.HALF_FLOAT&&(J=i.RG16F),X===i.UNSIGNED_BYTE&&(J=i.RG8)),C===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(J=i.RG8UI),X===i.UNSIGNED_SHORT&&(J=i.RG16UI),X===i.UNSIGNED_INT&&(J=i.RG32UI),X===i.BYTE&&(J=i.RG8I),X===i.SHORT&&(J=i.RG16I),X===i.INT&&(J=i.RG32I)),C===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(J=i.RGB8UI),X===i.UNSIGNED_SHORT&&(J=i.RGB16UI),X===i.UNSIGNED_INT&&(J=i.RGB32UI),X===i.BYTE&&(J=i.RGB8I),X===i.SHORT&&(J=i.RGB16I),X===i.INT&&(J=i.RGB32I)),C===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),X===i.UNSIGNED_INT&&(J=i.RGBA32UI),X===i.BYTE&&(J=i.RGBA8I),X===i.SHORT&&(J=i.RGBA16I),X===i.INT&&(J=i.RGBA32I)),C===i.RGB&&(X===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),C===i.RGBA){const Ut=ot?oc:me.getTransfer(tt);X===i.FLOAT&&(J=i.RGBA32F),X===i.HALF_FLOAT&&(J=i.RGBA16F),X===i.UNSIGNED_BYTE&&(J=Ut===Ae?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(U,C){let X;return U?C===null||C===1014||C===1020?X=i.DEPTH24_STENCIL8:C===1015?X=i.DEPTH32F_STENCIL8:C===1012&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===1014||C===1020?X=i.DEPTH_COMPONENT24:C===1015?X=i.DEPTH_COMPONENT32F:C===1012&&(X=i.DEPTH_COMPONENT16),X}function w(U,C){return v(U)===!0||U.isFramebufferTexture&&U.minFilter!==1003&&U.minFilter!==1006?Math.log2(Math.max(C.width,C.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?C.mipmaps.length:1}function S(U){const C=U.target;C.removeEventListener("dispose",S),T(C),C.isVideoTexture&&h.delete(C)}function A(U){const C=U.target;C.removeEventListener("dispose",A),M(C)}function T(U){const C=n.get(U);if(C.__webglInit===void 0)return;const X=U.source,tt=f.get(X);if(tt){const ot=tt[C.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&b(U),Object.keys(tt).length===0&&f.delete(X)}n.remove(U)}function b(U){const C=n.get(U);i.deleteTexture(C.__webglTexture);const X=U.source,tt=f.get(X);delete tt[C.__cacheKey],a.memory.textures--}function M(U){const C=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(C.__webglFramebuffer[tt]))for(let ot=0;ot<C.__webglFramebuffer[tt].length;ot++)i.deleteFramebuffer(C.__webglFramebuffer[tt][ot]);else i.deleteFramebuffer(C.__webglFramebuffer[tt]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[tt])}else{if(Array.isArray(C.__webglFramebuffer))for(let tt=0;tt<C.__webglFramebuffer.length;tt++)i.deleteFramebuffer(C.__webglFramebuffer[tt]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let tt=0;tt<C.__webglColorRenderbuffer.length;tt++)C.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[tt]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const X=U.textures;for(let tt=0,ot=X.length;tt<ot;tt++){const J=n.get(X[tt]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(X[tt])}n.remove(U)}let E=0;function R(){E=0}function L(){const U=E;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),E+=1,U}function D(U){const C=[];return C.push(U.wrapS),C.push(U.wrapT),C.push(U.wrapR||0),C.push(U.magFilter),C.push(U.minFilter),C.push(U.anisotropy),C.push(U.internalFormat),C.push(U.format),C.push(U.type),C.push(U.generateMipmaps),C.push(U.premultiplyAlpha),C.push(U.flipY),C.push(U.unpackAlignment),C.push(U.colorSpace),C.join()}function N(U,C){const X=n.get(U);if(U.isVideoTexture&&ne(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&X.__version!==U.version){const tt=U.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(X,U,C);return}}else U.isExternalTexture&&(X.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+C)}function B(U,C){const X=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&X.__version!==U.version){$(X,U,C);return}e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+C)}function G(U,C){const X=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&X.__version!==U.version){$(X,U,C);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+C)}function k(U,C){const X=n.get(U);if(U.version>0&&X.__version!==U.version){Q(X,U,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+C)}const j={1e3:i.REPEAT,1001:i.CLAMP_TO_EDGE,1002:i.MIRRORED_REPEAT},Y={1003:i.NEAREST,1004:i.NEAREST_MIPMAP_NEAREST,1005:i.NEAREST_MIPMAP_LINEAR,1006:i.LINEAR,1007:i.LINEAR_MIPMAP_NEAREST,1008:i.LINEAR_MIPMAP_LINEAR},q={512:i.NEVER,519:i.ALWAYS,513:i.LESS,515:i.LEQUAL,514:i.EQUAL,518:i.GEQUAL,516:i.GREATER,517:i.NOTEQUAL};function it(U,C){if(C.type===1015&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===1006||C.magFilter===1007||C.magFilter===1005||C.magFilter===1008||C.minFilter===1006||C.minFilter===1007||C.minFilter===1005||C.minFilter===1008)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,j[C.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,j[C.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,j[C.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,Y[C.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,Y[C.minFilter]),C.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,q[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===1003||C.minFilter!==1005&&C.minFilter!==1008||C.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(U,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function st(U,C){let X=!1;U.__webglInit===void 0&&(U.__webglInit=!0,C.addEventListener("dispose",S));const tt=C.source;let ot=f.get(tt);ot===void 0&&(ot={},f.set(tt,ot));const J=D(C);if(J!==U.__cacheKey){ot[J]===void 0&&(ot[J]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ot[J].usedTimes++;const Ut=ot[U.__cacheKey];Ut!==void 0&&(ot[U.__cacheKey].usedTimes--,Ut.usedTimes===0&&b(C)),U.__cacheKey=J,U.__webglTexture=ot[J].texture}return X}function pt(U,C,X){return Math.floor(Math.floor(U/X)/C)}function lt(U,C,X,tt){const J=U.updateRanges;if(J.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,X,tt,C.data);else{J.sort((ht,Mt)=>ht.start-Mt.start);let Ut=0;for(let ht=1;ht<J.length;ht++){const Mt=J[Ut],qt=J[ht],It=Mt.start+Mt.count,yt=pt(qt.start,C.width,4),Qt=pt(Mt.start,C.width,4);qt.start<=It+1&&yt===Qt&&pt(qt.start+qt.count-1,C.width,4)===yt?Mt.count=Math.max(Mt.count,qt.start+qt.count-Mt.start):(++Ut,J[Ut]=qt)}J.length=Ut+1;const ft=i.getParameter(i.UNPACK_ROW_LENGTH),Pt=i.getParameter(i.UNPACK_SKIP_PIXELS),Dt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let ht=0,Mt=J.length;ht<Mt;ht++){const qt=J[ht],It=Math.floor(qt.start/4),yt=Math.ceil(qt.count/4),Qt=It%C.width,z=Math.floor(It/C.width),dt=yt,mt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Qt),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),e.texSubImage2D(i.TEXTURE_2D,0,Qt,z,dt,mt,X,tt,C.data)}U.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ft),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Pt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Dt)}}function $(U,C,X){let tt=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(tt=i.TEXTURE_3D);const ot=st(U,C),J=C.source;e.bindTexture(tt,U.__webglTexture,i.TEXTURE0+X);const Ut=n.get(J);if(J.version!==Ut.__version||ot===!0){e.activeTexture(i.TEXTURE0+X);const ft=me.getPrimaries(me.workingColorSpace),Pt=C.colorSpace===""?null:me.getPrimaries(C.colorSpace),Dt=C.colorSpace===""||ft===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let ht=g(C.image,!1,s.maxTextureSize);ht=an(C,ht);const Mt=o.convert(C.format,C.colorSpace),qt=o.convert(C.type);let It=_(C.internalFormat,Mt,qt,C.colorSpace,C.isVideoTexture);it(tt,C);let yt;const Qt=C.mipmaps,z=C.isVideoTexture!==!0,dt=Ut.__version===void 0||ot===!0,mt=J.dataReady,St=w(C,ht);if(C.isDepthTexture)It=x(C.format===1027,C.type),dt&&(z?e.texStorage2D(i.TEXTURE_2D,1,It,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,It,ht.width,ht.height,0,Mt,qt,null));else if(C.isDataTexture)if(Qt.length>0){z&&dt&&e.texStorage2D(i.TEXTURE_2D,St,It,Qt[0].width,Qt[0].height);for(let at=0,et=Qt.length;at<et;at++)yt=Qt[at],z?mt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,yt.width,yt.height,Mt,qt,yt.data):e.texImage2D(i.TEXTURE_2D,at,It,yt.width,yt.height,0,Mt,qt,yt.data);C.generateMipmaps=!1}else z?(dt&&e.texStorage2D(i.TEXTURE_2D,St,It,ht.width,ht.height),mt&&lt(C,ht,Mt,qt)):e.texImage2D(i.TEXTURE_2D,0,It,ht.width,ht.height,0,Mt,qt,ht.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){z&&dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,It,Qt[0].width,Qt[0].height,ht.depth);for(let at=0,et=Qt.length;at<et;at++)if(yt=Qt[at],C.format!==1023)if(Mt!==null)if(z){if(mt)if(C.layerUpdates.size>0){const Tt=Ah(yt.width,yt.height,C.format,C.type);for(const Jt of C.layerUpdates){const De=yt.data.subarray(Jt*Tt/yt.data.BYTES_PER_ELEMENT,(Jt+1)*Tt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,Jt,yt.width,yt.height,1,Mt,De)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,yt.width,yt.height,ht.depth,Mt,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,It,yt.width,yt.height,ht.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,yt.width,yt.height,ht.depth,Mt,qt,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,It,yt.width,yt.height,ht.depth,0,Mt,qt,yt.data)}else{z&&dt&&e.texStorage2D(i.TEXTURE_2D,St,It,Qt[0].width,Qt[0].height);for(let at=0,et=Qt.length;at<et;at++)yt=Qt[at],C.format!==1023?Mt!==null?z?mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,yt.width,yt.height,Mt,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,at,It,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?mt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,yt.width,yt.height,Mt,qt,yt.data):e.texImage2D(i.TEXTURE_2D,at,It,yt.width,yt.height,0,Mt,qt,yt.data)}else if(C.isDataArrayTexture)if(z){if(dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,It,ht.width,ht.height,ht.depth),mt)if(C.layerUpdates.size>0){const at=Ah(ht.width,ht.height,C.format,C.type);for(const et of C.layerUpdates){const Tt=ht.data.subarray(et*at/ht.data.BYTES_PER_ELEMENT,(et+1)*at/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,ht.width,ht.height,1,Mt,qt,Tt)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Mt,qt,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,It,ht.width,ht.height,ht.depth,0,Mt,qt,ht.data);else if(C.isData3DTexture)z?(dt&&e.texStorage3D(i.TEXTURE_3D,St,It,ht.width,ht.height,ht.depth),mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Mt,qt,ht.data)):e.texImage3D(i.TEXTURE_3D,0,It,ht.width,ht.height,ht.depth,0,Mt,qt,ht.data);else if(C.isFramebufferTexture){if(dt)if(z)e.texStorage2D(i.TEXTURE_2D,St,It,ht.width,ht.height);else{let at=ht.width,et=ht.height;for(let Tt=0;Tt<St;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,It,at,et,0,Mt,qt,null),at>>=1,et>>=1}}else if(Qt.length>0){if(z&&dt){const at=Ze(Qt[0]);e.texStorage2D(i.TEXTURE_2D,St,It,at.width,at.height)}for(let at=0,et=Qt.length;at<et;at++)yt=Qt[at],z?mt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,Mt,qt,yt):e.texImage2D(i.TEXTURE_2D,at,It,Mt,qt,yt);C.generateMipmaps=!1}else if(z){if(dt){const at=Ze(ht);e.texStorage2D(i.TEXTURE_2D,St,It,at.width,at.height)}mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,qt,ht)}else e.texImage2D(i.TEXTURE_2D,0,It,Mt,qt,ht);v(C)&&p(tt),Ut.__version=J.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function Q(U,C,X){if(C.image.length!==6)return;const tt=st(U,C),ot=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+X);const J=n.get(ot);if(ot.version!==J.__version||tt===!0){e.activeTexture(i.TEXTURE0+X);const Ut=me.getPrimaries(me.workingColorSpace),ft=C.colorSpace===""?null:me.getPrimaries(C.colorSpace),Pt=C.colorSpace===""||Ut===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const Dt=C.isCompressedTexture||C.image[0].isCompressedTexture,ht=C.image[0]&&C.image[0].isDataTexture,Mt=[];for(let et=0;et<6;et++)!Dt&&!ht?Mt[et]=g(C.image[et],!0,s.maxCubemapSize):Mt[et]=ht?C.image[et].image:C.image[et],Mt[et]=an(C,Mt[et]);const qt=Mt[0],It=o.convert(C.format,C.colorSpace),yt=o.convert(C.type),Qt=_(C.internalFormat,It,yt,C.colorSpace),z=C.isVideoTexture!==!0,dt=J.__version===void 0||tt===!0,mt=ot.dataReady;let St=w(C,qt);it(i.TEXTURE_CUBE_MAP,C);let at;if(Dt){z&&dt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,St,Qt,qt.width,qt.height);for(let et=0;et<6;et++){at=Mt[et].mipmaps;for(let Tt=0;Tt<at.length;Tt++){const Jt=at[Tt];C.format!==1023?It!==null?z?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Tt,0,0,Jt.width,Jt.height,It,Jt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Tt,Qt,Jt.width,Jt.height,0,Jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Tt,0,0,Jt.width,Jt.height,It,yt,Jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Tt,Qt,Jt.width,Jt.height,0,It,yt,Jt.data)}}}else{if(at=C.mipmaps,z&&dt){at.length>0&&St++;const et=Ze(Mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,St,Qt,et.width,et.height)}for(let et=0;et<6;et++)if(ht){z?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Mt[et].width,Mt[et].height,It,yt,Mt[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Qt,Mt[et].width,Mt[et].height,0,It,yt,Mt[et].data);for(let Tt=0;Tt<at.length;Tt++){const De=at[Tt].image[et].image;z?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Tt+1,0,0,De.width,De.height,It,yt,De.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Tt+1,Qt,De.width,De.height,0,It,yt,De.data)}}else{z?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,It,yt,Mt[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Qt,It,yt,Mt[et]);for(let Tt=0;Tt<at.length;Tt++){const Jt=at[Tt];z?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Tt+1,0,0,It,yt,Jt.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Tt+1,Qt,It,yt,Jt.image[et])}}}v(C)&&p(i.TEXTURE_CUBE_MAP),J.__version=ot.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function gt(U,C,X,tt,ot,J){const Ut=o.convert(X.format,X.colorSpace),ft=o.convert(X.type),Pt=_(X.internalFormat,Ut,ft,X.colorSpace),Dt=n.get(C),ht=n.get(X);if(ht.__renderTarget=C,!Dt.__hasExternalTextures){const Mt=Math.max(1,C.width>>J),qt=Math.max(1,C.height>>J);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,J,Pt,Mt,qt,C.depth,0,Ut,ft,null):e.texImage2D(ot,J,Pt,Mt,qt,0,Ut,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,U),Rt(C)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,ot,ht.__webglTexture,0,Ge(C)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,ot,ht.__webglTexture,J),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(U,C,X){if(i.bindRenderbuffer(i.RENDERBUFFER,U),C.depthBuffer){const tt=C.depthTexture,ot=tt&&tt.isDepthTexture?tt.type:null,J=x(C.stencilBuffer,ot),Ut=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=Ge(C);Rt(C)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,J,C.width,C.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,J,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,J,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,U)}else{const tt=C.textures;for(let ot=0;ot<tt.length;ot++){const J=tt[ot],Ut=o.convert(J.format,J.colorSpace),ft=o.convert(J.type),Pt=_(J.internalFormat,Ut,ft,J.colorSpace),Dt=Ge(C);X&&Rt(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,Pt,C.width,C.height):Rt(C)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt,Pt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function bt(U,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,U),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=n.get(C.depthTexture);tt.__renderTarget=C,(!tt.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),N(C.depthTexture,0);const ot=tt.__webglTexture,J=Ge(C);if(C.depthTexture.format===1026)Rt(C)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0);else if(C.depthTexture.format===1027)Rt(C)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function Ft(U){const C=n.get(U),X=U.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==U.depthTexture){const tt=U.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),tt){const ot=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,tt.removeEventListener("dispose",ot)};tt.addEventListener("dispose",ot),C.__depthDisposeCallback=ot}C.__boundDepthTexture=tt}if(U.depthTexture&&!C.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");const tt=U.texture.mipmaps;tt&&tt.length>0?bt(C.__webglFramebuffer[0],U):bt(C.__webglFramebuffer,U)}else if(X){C.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[tt]),C.__webglDepthbuffer[tt]===void 0)C.__webglDepthbuffer[tt]=i.createRenderbuffer(),Ct(C.__webglDepthbuffer[tt],U,!1);else{const ot=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=C.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,J)}}else{const tt=U.texture.mipmaps;if(tt&&tt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),Ct(C.__webglDepthbuffer,U,!1);else{const ot=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,J)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(U,C,X){const tt=n.get(U);C!==void 0&&gt(tt.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Ft(U)}function F(U){const C=U.texture,X=n.get(U),tt=n.get(C);U.addEventListener("dispose",A);const ot=U.textures,J=U.isWebGLCubeRenderTarget===!0,Ut=ot.length>1;if(Ut||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=C.version,a.memory.textures++),J){X.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(C.mipmaps&&C.mipmaps.length>0){X.__webglFramebuffer[ft]=[];for(let Pt=0;Pt<C.mipmaps.length;Pt++)X.__webglFramebuffer[ft][Pt]=i.createFramebuffer()}else X.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){X.__webglFramebuffer=[];for(let ft=0;ft<C.mipmaps.length;ft++)X.__webglFramebuffer[ft]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let ft=0,Pt=ot.length;ft<Pt;ft++){const Dt=n.get(ot[ft]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=i.createTexture(),a.memory.textures++)}if(U.samples>0&&Rt(U)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ft=0;ft<ot.length;ft++){const Pt=ot[ft];X.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[ft]);const Dt=o.convert(Pt.format,Pt.colorSpace),ht=o.convert(Pt.type),Mt=_(Pt.internalFormat,Dt,ht,Pt.colorSpace,U.isXRRenderTarget===!0),qt=Ge(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,Mt,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,X.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Ct(X.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),it(i.TEXTURE_CUBE_MAP,C);for(let ft=0;ft<6;ft++)if(C.mipmaps&&C.mipmaps.length>0)for(let Pt=0;Pt<C.mipmaps.length;Pt++)gt(X.__webglFramebuffer[ft][Pt],U,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Pt);else gt(X.__webglFramebuffer[ft],U,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);v(C)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let ft=0,Pt=ot.length;ft<Pt;ft++){const Dt=ot[ft],ht=n.get(Dt);let Mt=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Mt=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,ht.__webglTexture),it(Mt,Dt),gt(X.__webglFramebuffer,U,Dt,i.COLOR_ATTACHMENT0+ft,Mt,0),v(Dt)&&p(Mt)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ft=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,tt.__webglTexture),it(ft,C),C.mipmaps&&C.mipmaps.length>0)for(let Pt=0;Pt<C.mipmaps.length;Pt++)gt(X.__webglFramebuffer[Pt],U,C,i.COLOR_ATTACHMENT0,ft,Pt);else gt(X.__webglFramebuffer,U,C,i.COLOR_ATTACHMENT0,ft,0);v(C)&&p(ft),e.unbindTexture()}U.depthBuffer&&Ft(U)}function Le(U){const C=U.textures;for(let X=0,tt=C.length;X<tt;X++){const ot=C[X];if(v(ot)){const J=y(U),Ut=n.get(ot).__webglTexture;e.bindTexture(J,Ut),p(J),e.unbindTexture()}}}const Zt=[],Xt=[];function At(U){if(U.samples>0){if(Rt(U)===!1){const C=U.textures,X=U.width,tt=U.height;let ot=i.COLOR_BUFFER_BIT;const J=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(U),ft=C.length>1;if(ft)for(let Dt=0;Dt<C.length;Dt++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer);const Pt=U.texture.mipmaps;Pt&&Pt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Dt=0;Dt<C.length;Dt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Dt]);const ht=n.get(C[Dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ht,0)}i.blitFramebuffer(0,0,X,tt,0,0,X,tt,ot,i.NEAREST),c===!0&&(Zt.length=0,Xt.length=0,Zt.push(i.COLOR_ATTACHMENT0+Dt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Zt.push(J),Xt.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Xt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Zt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let Dt=0;Dt<C.length;Dt++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Dt]);const ht=n.get(C[Dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,ht,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){const C=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Ge(U){return Math.min(s.maxSamples,U.samples)}function Rt(U){const C=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ne(U){const C=a.render.frame;h.get(U)!==C&&(h.set(U,C),U.update())}function an(U,C){const X=U.colorSpace,tt=U.format,ot=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||X!==hr&&X!==""&&(me.getTransfer(X)===Ae?(tt!==1023||ot!==1009)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),C}function Ze(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=R,this.setTexture2D=N,this.setTexture2DArray=B,this.setTexture3D=G,this.setTextureCube=k,this.rebindTextures=ge,this.setupRenderTarget=F,this.updateRenderTargetMipmap=Le,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Rt}function b3(i,t){function e(n,s=""){let o;const a=me.getTransfer(s);if(n===1009)return i.UNSIGNED_BYTE;if(n===1017)return i.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return i.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return i.BYTE;if(n===1011)return i.SHORT;if(n===1012)return i.UNSIGNED_SHORT;if(n===1013)return i.INT;if(n===1014)return i.UNSIGNED_INT;if(n===1015)return i.FLOAT;if(n===1016)return i.HALF_FLOAT;if(n===1021)return i.ALPHA;if(n===1022)return i.RGB;if(n===1023)return i.RGBA;if(n===1026)return i.DEPTH_COMPONENT;if(n===1027)return i.DEPTH_STENCIL;if(n===1028)return i.RED;if(n===1029)return i.RED_INTEGER;if(n===1030)return i.RG;if(n===1031)return i.RG_INTEGER;if(n===1033)return i.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a===Ae)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===33776)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===33776)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===35840)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===36196||n===37492)return a===Ae?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===37496)return a===Ae?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===37808)return a===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===36492)return a===Ae?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===36283)return o.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const w3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S3=`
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

}`;class E3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Su(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new un({vertexShader:w3,fragmentShader:S3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new Ro(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class T3 extends yr{constructor(t,e){super();const n=this;let s=null,o=1,a=null,r="local-floor",c=1,l=null,h=null,d=null,f=null,u=null,m=null;const g=typeof XRWebGLBinding<"u",v=new E3,p={},y=e.getContextAttributes();let _=null,x=null;const w=[],S=[],A=new Bt;let T=null;const b=new vi;b.viewport=new Ue;const M=new vi;M.viewport=new Ue;const E=[b,M],R=new $p;let L=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Q=w[$];return Q===void 0&&(Q=new Kc,w[$]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function($){let Q=w[$];return Q===void 0&&(Q=new Kc,w[$]=Q),Q.getGripSpace()},this.getHand=function($){let Q=w[$];return Q===void 0&&(Q=new Kc,w[$]=Q),Q.getHandSpace()};function N($){const Q=S.indexOf($.inputSource);if(Q===-1)return;const gt=w[Q];gt!==void 0&&(gt.update($.inputSource,$.frame,l||a),gt.dispatchEvent({type:$.type,data:$.inputSource}))}function B(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",G);for(let $=0;$<w.length;$++){const Q=S[$];Q!==null&&(S[$]=null,w[$].disconnect(Q))}L=null,D=null,v.reset();for(const $ in p)delete p[$];t.setRenderTarget(_),u=null,f=null,d=null,s=null,x=null,lt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",B),s.addEventListener("inputsourceschange",G),y.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(A),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,Ct=null,bt=null;y.depth&&(bt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=y.stencil?1027:1026,Ct=y.stencil?1020:1014);const Ft={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:o};d=this.getBinding(),f=d.createProjectionLayer(Ft),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new _s(f.textureWidth,f.textureHeight,{format:1023,type:1009,depthTexture:new g0(f.textureWidth,f.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const gt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:o};u=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new _s(u.framebufferWidth,u.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(r),lt.setContext(s),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function G($){for(let Q=0;Q<$.removed.length;Q++){const gt=$.removed[Q],Ct=S.indexOf(gt);Ct>=0&&(S[Ct]=null,w[Ct].disconnect(gt))}for(let Q=0;Q<$.added.length;Q++){const gt=$.added[Q];let Ct=S.indexOf(gt);if(Ct===-1){for(let Ft=0;Ft<w.length;Ft++)if(Ft>=S.length){S.push(gt),Ct=Ft;break}else if(S[Ft]===null){S[Ft]=gt,Ct=Ft;break}if(Ct===-1)break}const bt=w[Ct];bt&&bt.connect(gt)}}const k=new I,j=new I;function Y($,Q,gt){k.setFromMatrixPosition(Q.matrixWorld),j.setFromMatrixPosition(gt.matrixWorld);const Ct=k.distanceTo(j),bt=Q.projectionMatrix.elements,Ft=gt.projectionMatrix.elements,ge=bt[14]/(bt[10]-1),F=bt[14]/(bt[10]+1),Le=(bt[9]+1)/bt[5],Zt=(bt[9]-1)/bt[5],Xt=(bt[8]-1)/bt[0],At=(Ft[8]+1)/Ft[0],Ge=ge*Xt,Rt=ge*At,ne=Ct/(-Xt+At),an=ne*-Xt;if(Q.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(an),$.translateZ(ne),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),bt[10]===-1)$.projectionMatrix.copy(Q.projectionMatrix),$.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const Ze=ge+ne,U=F+ne,C=Ge-an,X=Rt+(Ct-an),tt=Le*F/U*Ze,ot=Zt*F/U*Ze;$.projectionMatrix.makePerspective(C,X,tt,ot,Ze,U),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function q($,Q){Q===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Q.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let Q=$.near,gt=$.far;v.texture!==null&&(v.depthNear>0&&(Q=v.depthNear),v.depthFar>0&&(gt=v.depthFar)),R.near=M.near=b.near=Q,R.far=M.far=b.far=gt,(L!==R.near||D!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),L=R.near,D=R.far),R.layers.mask=$.layers.mask|6,b.layers.mask=R.layers.mask&3,M.layers.mask=R.layers.mask&5;const Ct=$.parent,bt=R.cameras;q(R,Ct);for(let Ft=0;Ft<bt.length;Ft++)q(bt[Ft],Ct);bt.length===2?Y(R,b,M):R.projectionMatrix.copy(b.projectionMatrix),it($,R,Ct)};function it($,Q,gt){gt===null?$.matrix.copy(Q.matrixWorld):($.matrix.copy(gt.matrixWorld),$.matrix.invert(),$.matrix.multiply(Q.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Q.projectionMatrix),$.projectionMatrixInverse.copy(Q.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Kr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&u===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(R)},this.getCameraTexture=function($){return p[$]};let st=null;function pt($,Q){if(h=Q.getViewerPose(l||a),m=Q,h!==null){const gt=h.views;u!==null&&(t.setRenderTargetFramebuffer(x,u.framebuffer),t.setRenderTarget(x));let Ct=!1;gt.length!==R.cameras.length&&(R.cameras.length=0,Ct=!0);for(let F=0;F<gt.length;F++){const Le=gt[F];let Zt=null;if(u!==null)Zt=u.getViewport(Le);else{const At=d.getViewSubImage(f,Le);Zt=At.viewport,F===0&&(t.setRenderTargetTextures(x,At.colorTexture,At.depthStencilTexture),t.setRenderTarget(x))}let Xt=E[F];Xt===void 0&&(Xt=new vi,Xt.layers.enable(F),Xt.viewport=new Ue,E[F]=Xt),Xt.matrix.fromArray(Le.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(Le.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),F===0&&(R.matrix.copy(Xt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Ct===!0&&R.cameras.push(Xt)}const bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){d=n.getBinding();const F=d.getDepthInformation(gt[0]);F&&F.isValid&&F.texture&&v.init(F,s.renderState)}if(bt&&bt.includes("camera-access")&&g){t.state.unbindTexture(),d=n.getBinding();for(let F=0;F<gt.length;F++){const Le=gt[F].camera;if(Le){let Zt=p[Le];Zt||(Zt=new Su,p[Le]=Zt);const Xt=d.getCameraImage(Le);Zt.sourceTexture=Xt}}}}for(let gt=0;gt<w.length;gt++){const Ct=S[gt],bt=w[gt];Ct!==null&&bt!==void 0&&bt.update(Ct,Q,l||a)}st&&st($,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),m=null}const lt=new Ru;lt.setAnimationLoop(pt),this.setAnimationLoop=function($){st=$},this.dispose=function(){}}}const Js=new di,A3=new jt;function R3(i,t){function e(v,p){v.matrixAutoUpdate===!0&&v.updateMatrix(),p.value.copy(v.matrix)}function n(v,p){p.color.getRGB(v.fogColor.value,vu(i)),p.isFog?(v.fogNear.value=p.near,v.fogFar.value=p.far):p.isFogExp2&&(v.fogDensity.value=p.density)}function s(v,p,y,_,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(v,p):p.isMeshToonMaterial?(o(v,p),d(v,p)):p.isMeshPhongMaterial?(o(v,p),h(v,p)):p.isMeshStandardMaterial?(o(v,p),f(v,p),p.isMeshPhysicalMaterial&&u(v,p,x)):p.isMeshMatcapMaterial?(o(v,p),m(v,p)):p.isMeshDepthMaterial?o(v,p):p.isMeshDistanceMaterial?(o(v,p),g(v,p)):p.isMeshNormalMaterial?o(v,p):p.isLineBasicMaterial?(a(v,p),p.isLineDashedMaterial&&r(v,p)):p.isPointsMaterial?c(v,p,y,_):p.isSpriteMaterial?l(v,p):p.isShadowMaterial?(v.color.value.copy(p.color),v.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(v,p){v.opacity.value=p.opacity,p.color&&v.diffuse.value.copy(p.color),p.emissive&&v.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(v.map.value=p.map,e(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,e(p.alphaMap,v.alphaMapTransform)),p.bumpMap&&(v.bumpMap.value=p.bumpMap,e(p.bumpMap,v.bumpMapTransform),v.bumpScale.value=p.bumpScale,p.side===1&&(v.bumpScale.value*=-1)),p.normalMap&&(v.normalMap.value=p.normalMap,e(p.normalMap,v.normalMapTransform),v.normalScale.value.copy(p.normalScale),p.side===1&&v.normalScale.value.negate()),p.displacementMap&&(v.displacementMap.value=p.displacementMap,e(p.displacementMap,v.displacementMapTransform),v.displacementScale.value=p.displacementScale,v.displacementBias.value=p.displacementBias),p.emissiveMap&&(v.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,v.emissiveMapTransform)),p.specularMap&&(v.specularMap.value=p.specularMap,e(p.specularMap,v.specularMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest);const y=t.get(p),_=y.envMap,x=y.envMapRotation;_&&(v.envMap.value=_,Js.copy(x),Js.x*=-1,Js.y*=-1,Js.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Js.y*=-1,Js.z*=-1),v.envMapRotation.value.setFromMatrix4(A3.makeRotationFromEuler(Js)),v.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=p.reflectivity,v.ior.value=p.ior,v.refractionRatio.value=p.refractionRatio),p.lightMap&&(v.lightMap.value=p.lightMap,v.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,v.lightMapTransform)),p.aoMap&&(v.aoMap.value=p.aoMap,v.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,v.aoMapTransform))}function a(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,p.map&&(v.map.value=p.map,e(p.map,v.mapTransform))}function r(v,p){v.dashSize.value=p.dashSize,v.totalSize.value=p.dashSize+p.gapSize,v.scale.value=p.scale}function c(v,p,y,_){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.size.value=p.size*y,v.scale.value=_*.5,p.map&&(v.map.value=p.map,e(p.map,v.uvTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,e(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function l(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.rotation.value=p.rotation,p.map&&(v.map.value=p.map,e(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,e(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function h(v,p){v.specular.value.copy(p.specular),v.shininess.value=Math.max(p.shininess,1e-4)}function d(v,p){p.gradientMap&&(v.gradientMap.value=p.gradientMap)}function f(v,p){v.metalness.value=p.metalness,p.metalnessMap&&(v.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,v.metalnessMapTransform)),v.roughness.value=p.roughness,p.roughnessMap&&(v.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,v.roughnessMapTransform)),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)}function u(v,p,y){v.ior.value=p.ior,p.sheen>0&&(v.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),v.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(v.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,v.sheenColorMapTransform)),p.sheenRoughnessMap&&(v.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,v.sheenRoughnessMapTransform))),p.clearcoat>0&&(v.clearcoat.value=p.clearcoat,v.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(v.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,v.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(v.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===1&&v.clearcoatNormalScale.value.negate())),p.dispersion>0&&(v.dispersion.value=p.dispersion),p.iridescence>0&&(v.iridescence.value=p.iridescence,v.iridescenceIOR.value=p.iridescenceIOR,v.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(v.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,v.iridescenceMapTransform)),p.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),p.transmission>0&&(v.transmission.value=p.transmission,v.transmissionSamplerMap.value=y.texture,v.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(v.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,v.transmissionMapTransform)),v.thickness.value=p.thickness,p.thicknessMap&&(v.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=p.attenuationDistance,v.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(v.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(v.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=p.specularIntensity,v.specularColor.value.copy(p.specularColor),p.specularColorMap&&(v.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,v.specularColorMapTransform)),p.specularIntensityMap&&(v.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,p){p.matcap&&(v.matcap.value=p.matcap)}function g(v,p){const y=t.get(p).light;v.referencePosition.value.setFromMatrixPosition(y.matrixWorld),v.nearDistance.value=y.shadow.camera.near,v.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function C3(i,t,e,n){let s={},o={},a=[];const r=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,_){const x=_.program;n.uniformBlockBinding(y,x)}function l(y,_){let x=s[y.id];x===void 0&&(m(y),x=h(y),s[y.id]=x,y.addEventListener("dispose",v));const w=_.program;n.updateUBOMapping(y,w);const S=t.render.frame;o[y.id]!==S&&(f(y),o[y.id]=S)}function h(y){const _=d();y.__bindingPointIndex=_;const x=i.createBuffer(),w=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,w,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function d(){for(let y=0;y<r;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const _=s[y.id],x=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let S=0,A=x.length;S<A;S++){const T=Array.isArray(x[S])?x[S]:[x[S]];for(let b=0,M=T.length;b<M;b++){const E=T[b];if(u(E,S,b,w)===!0){const R=E.__offset,L=Array.isArray(E.value)?E.value:[E.value];let D=0;for(let N=0;N<L.length;N++){const B=L[N],G=g(B);typeof B=="number"||typeof B=="boolean"?(E.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,R+D,E.__data)):B.isMatrix3?(E.__data[0]=B.elements[0],E.__data[1]=B.elements[1],E.__data[2]=B.elements[2],E.__data[3]=0,E.__data[4]=B.elements[3],E.__data[5]=B.elements[4],E.__data[6]=B.elements[5],E.__data[7]=0,E.__data[8]=B.elements[6],E.__data[9]=B.elements[7],E.__data[10]=B.elements[8],E.__data[11]=0):(B.toArray(E.__data,D),D+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,_,x,w){const S=y.value,A=_+"_"+x;if(w[A]===void 0)return typeof S=="number"||typeof S=="boolean"?w[A]=S:w[A]=S.clone(),!0;{const T=w[A];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return w[A]=S,!0}else if(T.equals(S)===!1)return T.copy(S),!0}return!1}function m(y){const _=y.uniforms;let x=0;const w=16;for(let A=0,T=_.length;A<T;A++){const b=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,E=b.length;M<E;M++){const R=b[M],L=Array.isArray(R.value)?R.value:[R.value];for(let D=0,N=L.length;D<N;D++){const B=L[D],G=g(B),k=x%w,j=k%G.boundary,Y=k+j;x+=j,Y!==0&&w-Y<G.storage&&(x+=w-Y),R.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=x,x+=G.storage}}}const S=x%w;return S>0&&(x+=w-S),y.__size=x,y.__cache={},this}function g(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function v(y){const _=y.target;_.removeEventListener("dispose",v);const x=a.indexOf(_.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete o[_.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);a=[],s={},o={}}return{bind:c,update:l,dispose:p}}class P3{constructor(t={}){const{canvas:e=sp(),context:n=null,depth:s=!0,stencil:o=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;const m=new Uint32Array(4),g=new Int32Array(4);let v=null,p=null;const y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let w=!1;this._outputColorSpace=ln;let S=0,A=0,T=null,b=-1,M=null;const E=new Ue,R=new Ue;let L=null;const D=new Ht(0);let N=0,B=e.width,G=e.height,k=1,j=null,Y=null;const q=new Ue(0,0,B,G),it=new Ue(0,0,B,G);let st=!1;const pt=new Sc;let lt=!1,$=!1;const Q=new jt,gt=new I,Ct=new Ue,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ft=!1;function ge(){return T===null?k:1}let F=n;function Le(P,V){return e.getContext(P,V)}try{const P={alpha:!0,depth:s,stencil:o,antialias:r,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r180"),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",at,!1),F===null){const V="webgl2";if(F=Le(V,P),F===null)throw Le(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Zt,Xt,At,Ge,Rt,ne,an,Ze,U,C,X,tt,ot,J,Ut,ft,Pt,Dt,ht,Mt,qt,It,yt,Qt;function z(){Zt=new O2(F),Zt.init(),It=new b3(F,Zt),Xt=new I2(F,Zt,t,It),At=new _3(F,Zt),Xt.reversedDepthBuffer&&f&&At.buffers.depth.setReversed(!0),Ge=new H2(F),Rt=new a3,ne=new M3(F,Zt,At,Rt,Xt,It,Ge),an=new F2(x),Ze=new z2(x),U=new Yp(F),yt=new L2(F,U),C=new G2(F,U,Ge,yt),X=new q2(F,C,U,Ge),ht=new W2(F,Xt,ne),ft=new U2(Rt),tt=new r3(x,an,Ze,Zt,Xt,yt,ft),ot=new R3(x,Rt),J=new l3,Ut=new m3(Zt),Dt=new P2(x,an,Ze,At,X,u,c),Pt=new y3(x,X,Xt),Qt=new C3(F,Ge,Xt,At),Mt=new D2(F,Zt,Ge),qt=new V2(F,Zt,Ge),Ge.programs=tt.programs,x.capabilities=Xt,x.extensions=Zt,x.properties=Rt,x.renderLists=J,x.shadowMap=Pt,x.state=At,x.info=Ge}z();const dt=new T3(x,F);this.xr=dt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const P=Zt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Zt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(P){P!==void 0&&(k=P,this.setSize(B,G,!1))},this.getSize=function(P){return P.set(B,G)},this.setSize=function(P,V,Z=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=P,G=V,e.width=Math.floor(P*k),e.height=Math.floor(V*k),Z===!0&&(e.style.width=P+"px",e.style.height=V+"px"),this.setViewport(0,0,P,V)},this.getDrawingBufferSize=function(P){return P.set(B*k,G*k).floor()},this.setDrawingBufferSize=function(P,V,Z){B=P,G=V,k=Z,e.width=Math.floor(P*Z),e.height=Math.floor(V*Z),this.setViewport(0,0,P,V)},this.getCurrentViewport=function(P){return P.copy(E)},this.getViewport=function(P){return P.copy(q)},this.setViewport=function(P,V,Z,K){P.isVector4?q.set(P.x,P.y,P.z,P.w):q.set(P,V,Z,K),At.viewport(E.copy(q).multiplyScalar(k).round())},this.getScissor=function(P){return P.copy(it)},this.setScissor=function(P,V,Z,K){P.isVector4?it.set(P.x,P.y,P.z,P.w):it.set(P,V,Z,K),At.scissor(R.copy(it).multiplyScalar(k).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(P){At.setScissorTest(st=P)},this.setOpaqueSort=function(P){j=P},this.setTransparentSort=function(P){Y=P},this.getClearColor=function(P){return P.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(P=!0,V=!0,Z=!0){let K=0;if(P){let W=!1;if(T!==null){const ct=T.texture.format;W=ct===1033||ct===1031||ct===1029}if(W){const ct=T.texture.type,xt=ct===1009||ct===1014||ct===1012||ct===1020||ct===1017||ct===1018,Et=Dt.getClearColor(),wt=Dt.getClearAlpha(),Wt=Et.r,$t=Et.g,zt=Et.b;xt?(m[0]=Wt,m[1]=$t,m[2]=zt,m[3]=wt,F.clearBufferuiv(F.COLOR,0,m)):(g[0]=Wt,g[1]=$t,g[2]=zt,g[3]=wt,F.clearBufferiv(F.COLOR,0,g))}else K|=F.COLOR_BUFFER_BIT}V&&(K|=F.DEPTH_BUFFER_BIT),Z&&(K|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",at,!1),Dt.dispose(),J.dispose(),Ut.dispose(),Rt.dispose(),an.dispose(),Ze.dispose(),X.dispose(),yt.dispose(),Qt.dispose(),tt.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Bi),dt.removeEventListener("sessionend",z0),qs.stop()};function mt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const P=Ge.autoReset,V=Pt.enabled,Z=Pt.autoUpdate,K=Pt.needsUpdate,W=Pt.type;z(),Ge.autoReset=P,Pt.enabled=V,Pt.autoUpdate=Z,Pt.needsUpdate=K,Pt.type=W}function at(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function et(P){const V=P.target;V.removeEventListener("dispose",et),Tt(V)}function Tt(P){Jt(P),Rt.remove(P)}function Jt(P){const V=Rt.get(P).programs;V!==void 0&&(V.forEach(function(Z){tt.releaseProgram(Z)}),P.isShaderMaterial&&tt.releaseShaderCache(P))}this.renderBufferDirect=function(P,V,Z,K,W,ct){V===null&&(V=bt);const xt=W.isMesh&&W.matrixWorld.determinant()<0,Et=Ff(P,V,Z,K,W);At.setMaterial(K,xt);let wt=Z.index,Wt=1;if(K.wireframe===!0){if(wt=C.getWireframeAttribute(Z),wt===void 0)return;Wt=2}const $t=Z.drawRange,zt=Z.attributes.position;let ce=$t.start*Wt,Te=($t.start+$t.count)*Wt;ct!==null&&(ce=Math.max(ce,ct.start*Wt),Te=Math.min(Te,(ct.start+ct.count)*Wt)),wt!==null?(ce=Math.max(ce,0),Te=Math.min(Te,wt.count)):zt!=null&&(ce=Math.max(ce,0),Te=Math.min(Te,zt.count));const Xe=Te-ce;if(Xe<0||Xe===1/0)return;yt.setup(W,K,Et,Z,wt);let ke,Pe=Mt;if(wt!==null&&(ke=U.get(wt),Pe=qt,Pe.setIndex(ke)),W.isMesh)K.wireframe===!0?(At.setLineWidth(K.wireframeLinewidth*ge()),Pe.setMode(F.LINES)):Pe.setMode(F.TRIANGLES);else if(W.isLine){let Gt=K.linewidth;Gt===void 0&&(Gt=1),At.setLineWidth(Gt*ge()),W.isLineSegments?Pe.setMode(F.LINES):W.isLineLoop?Pe.setMode(F.LINE_LOOP):Pe.setMode(F.LINE_STRIP)}else W.isPoints?Pe.setMode(F.POINTS):W.isSprite&&Pe.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Qr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Pe.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Zt.get("WEBGL_multi_draw"))Pe.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Gt=W._multiDrawStarts,He=W._multiDrawCounts,fe=W._multiDrawCount,Kn=wt?U.get(wt).bytesPerElement:1,Po=Rt.get(K).currentProgram.getUniforms();for(let Jn=0;Jn<fe;Jn++)Po.setValue(F,"_gl_DrawID",Jn),Pe.render(Gt[Jn]/Kn,He[Jn])}else if(W.isInstancedMesh)Pe.renderInstances(ce,Xe,W.count);else if(Z.isInstancedBufferGeometry){const Gt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,He=Math.min(Z.instanceCount,Gt);Pe.renderInstances(ce,Xe,He)}else Pe.render(ce,Xe)};function De(P,V,Z){P.transparent===!0&&P.side===2&&P.forceSinglePass===!1?(P.side=1,P.needsUpdate=!0,fa(P,V,Z),P.side=0,P.needsUpdate=!0,fa(P,V,Z),P.side=2):fa(P,V,Z)}this.compile=function(P,V,Z=null){Z===null&&(Z=P),p=Ut.get(Z),p.init(V),_.push(p),Z.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),P!==Z&&P.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();const K=new Set;return P.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const ct=W.material;if(ct)if(Array.isArray(ct))for(let xt=0;xt<ct.length;xt++){const Et=ct[xt];De(Et,Z,W),K.add(Et)}else De(ct,Z,W),K.add(ct)}),p=_.pop(),K},this.compileAsync=function(P,V,Z=null){const K=this.compile(P,V,Z);return new Promise(W=>{function ct(){if(K.forEach(function(xt){Rt.get(xt).currentProgram.isReady()&&K.delete(xt)}),K.size===0){W(P);return}setTimeout(ct,10)}Zt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let be=null;function es(P){be&&be(P)}function Bi(){qs.stop()}function z0(){qs.start()}const qs=new Ru;qs.setAnimationLoop(es),typeof self<"u"&&qs.setContext(self),this.setAnimationLoop=function(P){be=P,dt.setAnimationLoop(P),P===null?qs.stop():qs.start()},dt.addEventListener("sessionstart",Bi),dt.addEventListener("sessionend",z0),this.render=function(P,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(V),V=dt.getCamera()),P.isScene===!0&&P.onBeforeRender(x,P,V,T),p=Ut.get(P,_.length),p.init(V),_.push(p),Q.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),pt.setFromProjectionMatrix(Q,2e3,V.reversedDepth),$=this.localClippingEnabled,lt=ft.init(this.clippingPlanes,$),v=J.get(P,y.length),v.init(),y.push(v),dt.enabled===!0&&dt.isPresenting===!0){const ct=x.xr.getDepthSensingMesh();ct!==null&&Cc(ct,V,-1/0,x.sortObjects)}Cc(P,V,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(j,Y),Ft=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,Ft&&Dt.addToRenderList(v,P),this.info.render.frame++,lt===!0&&ft.beginShadows();const Z=p.state.shadowsArray;Pt.render(Z,P,V),lt===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=v.opaque,W=v.transmissive;if(p.setupLights(),V.isArrayCamera){const ct=V.cameras;if(W.length>0)for(let xt=0,Et=ct.length;xt<Et;xt++){const wt=ct[xt];G0(K,W,P,wt)}Ft&&Dt.render(P);for(let xt=0,Et=ct.length;xt<Et;xt++){const wt=ct[xt];O0(v,P,wt,wt.viewport)}}else W.length>0&&G0(K,W,P,V),Ft&&Dt.render(P),O0(v,P,V);T!==null&&A===0&&(ne.updateMultisampleRenderTarget(T),ne.updateRenderTargetMipmap(T)),P.isScene===!0&&P.onAfterRender(x,P,V),yt.resetDefaultState(),b=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],lt===!0&&ft.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?v=y[y.length-1]:v=null};function Cc(P,V,Z,K){if(P.visible===!1)return;if(P.layers.test(V.layers)){if(P.isGroup)Z=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(V);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||pt.intersectsSprite(P)){K&&Ct.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Q);const xt=X.update(P),Et=P.material;Et.visible&&v.push(P,xt,Et,Z,Ct.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||pt.intersectsObject(P))){const xt=X.update(P),Et=P.material;if(K&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ct.copy(P.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Ct.copy(xt.boundingSphere.center)),Ct.applyMatrix4(P.matrixWorld).applyMatrix4(Q)),Array.isArray(Et)){const wt=xt.groups;for(let Wt=0,$t=wt.length;Wt<$t;Wt++){const zt=wt[Wt],ce=Et[zt.materialIndex];ce&&ce.visible&&v.push(P,xt,ce,Z,Ct.z,zt)}}else Et.visible&&v.push(P,xt,Et,Z,Ct.z,null)}}const ct=P.children;for(let xt=0,Et=ct.length;xt<Et;xt++)Cc(ct[xt],V,Z,K)}function O0(P,V,Z,K){const W=P.opaque,ct=P.transmissive,xt=P.transparent;p.setupLightsView(Z),lt===!0&&ft.setGlobalState(x.clippingPlanes,Z),K&&At.viewport(E.copy(K)),W.length>0&&ua(W,V,Z),ct.length>0&&ua(ct,V,Z),xt.length>0&&ua(xt,V,Z),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function G0(P,V,Z,K){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new _s(1,1,{generateMipmaps:!0,type:Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:me.workingColorSpace}));const ct=p.state.transmissionRenderTarget[K.id],xt=K.viewport||E;ct.setSize(xt.z*x.transmissionResolutionScale,xt.w*x.transmissionResolutionScale);const Et=x.getRenderTarget(),wt=x.getActiveCubeFace(),Wt=x.getActiveMipmapLevel();x.setRenderTarget(ct),x.getClearColor(D),N=x.getClearAlpha(),N<1&&x.setClearColor(16777215,.5),x.clear(),Ft&&Dt.render(Z);const $t=x.toneMapping;x.toneMapping=0;const zt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),lt===!0&&ft.setGlobalState(x.clippingPlanes,K),ua(P,Z,K),ne.updateMultisampleRenderTarget(ct),ne.updateRenderTargetMipmap(ct),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let Te=0,Xe=V.length;Te<Xe;Te++){const ke=V[Te],Pe=ke.object,Gt=ke.geometry,He=ke.material,fe=ke.group;if(He.side===2&&Pe.layers.test(K.layers)){const Kn=He.side;He.side=1,He.needsUpdate=!0,V0(Pe,Z,K,Gt,He,fe),He.side=Kn,He.needsUpdate=!0,ce=!0}}ce===!0&&(ne.updateMultisampleRenderTarget(ct),ne.updateRenderTargetMipmap(ct))}x.setRenderTarget(Et,wt,Wt),x.setClearColor(D,N),zt!==void 0&&(K.viewport=zt),x.toneMapping=$t}function ua(P,V,Z){const K=V.isScene===!0?V.overrideMaterial:null;for(let W=0,ct=P.length;W<ct;W++){const xt=P[W],Et=xt.object,wt=xt.geometry,Wt=xt.group;let $t=xt.material;$t.allowOverride===!0&&K!==null&&($t=K),Et.layers.test(Z.layers)&&V0(Et,V,Z,wt,$t,Wt)}}function V0(P,V,Z,K,W,ct){P.onBeforeRender(x,V,Z,K,W,ct),P.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),W.onBeforeRender(x,V,Z,K,P,ct),W.transparent===!0&&W.side===2&&W.forceSinglePass===!1?(W.side=1,W.needsUpdate=!0,x.renderBufferDirect(Z,V,K,W,P,ct),W.side=0,W.needsUpdate=!0,x.renderBufferDirect(Z,V,K,W,P,ct),W.side=2):x.renderBufferDirect(Z,V,K,W,P,ct),P.onAfterRender(x,V,Z,K,W,ct)}function fa(P,V,Z){V.isScene!==!0&&(V=bt);const K=Rt.get(P),W=p.state.lights,ct=p.state.shadowsArray,xt=W.state.version,Et=tt.getParameters(P,W.state,ct,V,Z),wt=tt.getProgramCacheKey(Et);let Wt=K.programs;K.environment=P.isMeshStandardMaterial?V.environment:null,K.fog=V.fog,K.envMap=(P.isMeshStandardMaterial?Ze:an).get(P.envMap||K.environment),K.envMapRotation=K.environment!==null&&P.envMap===null?V.environmentRotation:P.envMapRotation,Wt===void 0&&(P.addEventListener("dispose",et),Wt=new Map,K.programs=Wt);let $t=Wt.get(wt);if($t!==void 0){if(K.currentProgram===$t&&K.lightsStateVersion===xt)return W0(P,Et),$t}else Et.uniforms=tt.getUniforms(P),P.onBeforeCompile(Et,x),$t=tt.acquireProgram(Et,wt),Wt.set(wt,$t),K.uniforms=Et.uniforms;const zt=K.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(zt.clippingPlanes=ft.uniform),W0(P,Et),K.needsLights=Nf(P),K.lightsStateVersion=xt,K.needsLights&&(zt.ambientLightColor.value=W.state.ambient,zt.lightProbe.value=W.state.probe,zt.directionalLights.value=W.state.directional,zt.directionalLightShadows.value=W.state.directionalShadow,zt.spotLights.value=W.state.spot,zt.spotLightShadows.value=W.state.spotShadow,zt.rectAreaLights.value=W.state.rectArea,zt.ltc_1.value=W.state.rectAreaLTC1,zt.ltc_2.value=W.state.rectAreaLTC2,zt.pointLights.value=W.state.point,zt.pointLightShadows.value=W.state.pointShadow,zt.hemisphereLights.value=W.state.hemi,zt.directionalShadowMap.value=W.state.directionalShadowMap,zt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,zt.spotShadowMap.value=W.state.spotShadowMap,zt.spotLightMatrix.value=W.state.spotLightMatrix,zt.spotLightMap.value=W.state.spotLightMap,zt.pointShadowMap.value=W.state.pointShadowMap,zt.pointShadowMatrix.value=W.state.pointShadowMatrix),K.currentProgram=$t,K.uniformsList=null,$t}function H0(P){if(P.uniformsList===null){const V=P.currentProgram.getUniforms();P.uniformsList=ja.seqWithValue(V.seq,P.uniforms)}return P.uniformsList}function W0(P,V){const Z=Rt.get(P);Z.outputColorSpace=V.outputColorSpace,Z.batching=V.batching,Z.batchingColor=V.batchingColor,Z.instancing=V.instancing,Z.instancingColor=V.instancingColor,Z.instancingMorph=V.instancingMorph,Z.skinning=V.skinning,Z.morphTargets=V.morphTargets,Z.morphNormals=V.morphNormals,Z.morphColors=V.morphColors,Z.morphTargetsCount=V.morphTargetsCount,Z.numClippingPlanes=V.numClippingPlanes,Z.numIntersection=V.numClipIntersection,Z.vertexAlphas=V.vertexAlphas,Z.vertexTangents=V.vertexTangents,Z.toneMapping=V.toneMapping}function Ff(P,V,Z,K,W){V.isScene!==!0&&(V=bt),ne.resetTextureUnits();const ct=V.fog,xt=K.isMeshStandardMaterial?V.environment:null,Et=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:hr,wt=(K.isMeshStandardMaterial?Ze:an).get(K.envMap||xt),Wt=K.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,$t=!!Z.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),zt=!!Z.morphAttributes.position,ce=!!Z.morphAttributes.normal,Te=!!Z.morphAttributes.color;let Xe=0;K.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Xe=x.toneMapping);const ke=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Pe=ke!==void 0?ke.length:0,Gt=Rt.get(K),He=p.state.lights;if(lt===!0&&($===!0||P!==M)){const En=P===M&&K.id===b;ft.setState(K,P,En)}let fe=!1;K.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==He.state.version||Gt.outputColorSpace!==Et||W.isBatchedMesh&&Gt.batching===!1||!W.isBatchedMesh&&Gt.batching===!0||W.isBatchedMesh&&Gt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Gt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Gt.instancing===!1||!W.isInstancedMesh&&Gt.instancing===!0||W.isSkinnedMesh&&Gt.skinning===!1||!W.isSkinnedMesh&&Gt.skinning===!0||W.isInstancedMesh&&Gt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Gt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Gt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Gt.instancingMorph===!1&&W.morphTexture!==null||Gt.envMap!==wt||K.fog===!0&&Gt.fog!==ct||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==ft.numPlanes||Gt.numIntersection!==ft.numIntersection)||Gt.vertexAlphas!==Wt||Gt.vertexTangents!==$t||Gt.morphTargets!==zt||Gt.morphNormals!==ce||Gt.morphColors!==Te||Gt.toneMapping!==Xe||Gt.morphTargetsCount!==Pe)&&(fe=!0):(fe=!0,Gt.__version=K.version);let Kn=Gt.currentProgram;fe===!0&&(Kn=fa(K,V,W));let Po=!1,Jn=!1,Tr=!1;const We=Kn.getUniforms(),ui=Gt.uniforms;if(At.useProgram(Kn.program)&&(Po=!0,Jn=!0,Tr=!0),K.id!==b&&(b=K.id,Jn=!0),Po||M!==P){At.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),We.setValue(F,"projectionMatrix",P.projectionMatrix),We.setValue(F,"viewMatrix",P.matrixWorldInverse);const Nn=We.map.cameraPosition;Nn!==void 0&&Nn.setValue(F,gt.setFromMatrixPosition(P.matrixWorld)),Xt.logarithmicDepthBuffer&&We.setValue(F,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&We.setValue(F,"isOrthographic",P.isOrthographicCamera===!0),M!==P&&(M=P,Jn=!0,Tr=!0)}if(W.isSkinnedMesh){We.setOptional(F,W,"bindMatrix"),We.setOptional(F,W,"bindMatrixInverse");const En=W.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),We.setValue(F,"boneTexture",En.boneTexture,ne))}W.isBatchedMesh&&(We.setOptional(F,W,"batchingTexture"),We.setValue(F,"batchingTexture",W._matricesTexture,ne),We.setOptional(F,W,"batchingIdTexture"),We.setValue(F,"batchingIdTexture",W._indirectTexture,ne),We.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&We.setValue(F,"batchingColorTexture",W._colorsTexture,ne));const fi=Z.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&ht.update(W,Z,Kn),(Jn||Gt.receiveShadow!==W.receiveShadow)&&(Gt.receiveShadow=W.receiveShadow,We.setValue(F,"receiveShadow",W.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(ui.envMap.value=wt,ui.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&V.environment!==null&&(ui.envMapIntensity.value=V.environmentIntensity),Jn&&(We.setValue(F,"toneMappingExposure",x.toneMappingExposure),Gt.needsLights&&kf(ui,Tr),ct&&K.fog===!0&&ot.refreshFogUniforms(ui,ct),ot.refreshMaterialUniforms(ui,K,k,G,p.state.transmissionRenderTarget[P.id]),ja.upload(F,H0(Gt),ui,ne)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ja.upload(F,H0(Gt),ui,ne),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&We.setValue(F,"center",W.center),We.setValue(F,"modelViewMatrix",W.modelViewMatrix),We.setValue(F,"normalMatrix",W.normalMatrix),We.setValue(F,"modelMatrix",W.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const En=K.uniformsGroups;for(let Nn=0,Pc=En.length;Nn<Pc;Nn++){const Xs=En[Nn];Qt.update(Xs,Kn),Qt.bind(Xs,Kn)}}return Kn}function kf(P,V){P.ambientLightColor.needsUpdate=V,P.lightProbe.needsUpdate=V,P.directionalLights.needsUpdate=V,P.directionalLightShadows.needsUpdate=V,P.pointLights.needsUpdate=V,P.pointLightShadows.needsUpdate=V,P.spotLights.needsUpdate=V,P.spotLightShadows.needsUpdate=V,P.rectAreaLights.needsUpdate=V,P.hemisphereLights.needsUpdate=V}function Nf(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(P,V,Z){const K=Rt.get(P);K.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Rt.get(P.texture).__webglTexture=V,Rt.get(P.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:Z,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,V){const Z=Rt.get(P);Z.__webglFramebuffer=V,Z.__useDefaultFramebuffer=V===void 0};const Bf=F.createFramebuffer();this.setRenderTarget=function(P,V=0,Z=0){T=P,S=V,A=Z;let K=!0,W=null,ct=!1,xt=!1;if(P){const wt=Rt.get(P);if(wt.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(F.FRAMEBUFFER,null),K=!1;else if(wt.__webglFramebuffer===void 0)ne.setupRenderTarget(P);else if(wt.__hasExternalTextures)ne.rebindTextures(P,Rt.get(P.texture).__webglTexture,Rt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const zt=P.depthTexture;if(wt.__boundDepthTexture!==zt){if(zt!==null&&Rt.has(zt)&&(P.width!==zt.image.width||P.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(P)}}const Wt=P.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(xt=!0);const $t=Rt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray($t[V])?W=$t[V][Z]:W=$t[V],ct=!0):P.samples>0&&ne.useMultisampledRTT(P)===!1?W=Rt.get(P).__webglMultisampledFramebuffer:Array.isArray($t)?W=$t[Z]:W=$t,E.copy(P.viewport),R.copy(P.scissor),L=P.scissorTest}else E.copy(q).multiplyScalar(k).floor(),R.copy(it).multiplyScalar(k).floor(),L=st;if(Z!==0&&(W=Bf),At.bindFramebuffer(F.FRAMEBUFFER,W)&&K&&At.drawBuffers(P,W),At.viewport(E),At.scissor(R),At.setScissorTest(L),ct){const wt=Rt.get(P.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+V,wt.__webglTexture,Z)}else if(xt){const wt=V;for(let Wt=0;Wt<P.textures.length;Wt++){const $t=Rt.get(P.textures[Wt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Wt,$t.__webglTexture,Z,wt)}}else if(P!==null&&Z!==0){const wt=Rt.get(P.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,wt.__webglTexture,Z)}b=-1},this.readRenderTargetPixels=function(P,V,Z,K,W,ct,xt,Et=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Rt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&xt!==void 0&&(wt=wt[xt]),wt){At.bindFramebuffer(F.FRAMEBUFFER,wt);try{const Wt=P.textures[Et],$t=Wt.format,zt=Wt.type;if(!Xt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xt.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=P.width-K&&Z>=0&&Z<=P.height-W&&(P.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Et),F.readPixels(V,Z,K,W,It.convert($t),It.convert(zt),ct))}finally{const Wt=T!==null?Rt.get(T).__webglFramebuffer:null;At.bindFramebuffer(F.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(P,V,Z,K,W,ct,xt,Et=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Rt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&xt!==void 0&&(wt=wt[xt]),wt)if(V>=0&&V<=P.width-K&&Z>=0&&Z<=P.height-W){At.bindFramebuffer(F.FRAMEBUFFER,wt);const Wt=P.textures[Et],$t=Wt.format,zt=Wt.type;if(!Xt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xt.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ce=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ce),F.bufferData(F.PIXEL_PACK_BUFFER,ct.byteLength,F.STREAM_READ),P.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Et),F.readPixels(V,Z,K,W,It.convert($t),It.convert(zt),0);const Te=T!==null?Rt.get(T).__webglFramebuffer:null;At.bindFramebuffer(F.FRAMEBUFFER,Te);const Xe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await op(F,Xe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ce),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ct),F.deleteBuffer(ce),F.deleteSync(Xe),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,V=null,Z=0){const K=Math.pow(2,-Z),W=Math.floor(P.image.width*K),ct=Math.floor(P.image.height*K),xt=V!==null?V.x:0,Et=V!==null?V.y:0;ne.setTexture2D(P,0),F.copyTexSubImage2D(F.TEXTURE_2D,Z,0,0,xt,Et,W,ct),At.unbindTexture()};const zf=F.createFramebuffer(),Of=F.createFramebuffer();this.copyTextureToTexture=function(P,V,Z=null,K=null,W=0,ct=null){ct===null&&(W!==0?(Qr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ct=W,W=0):ct=0);let xt,Et,wt,Wt,$t,zt,ce,Te,Xe;const ke=P.isCompressedTexture?P.mipmaps[ct]:P.image;if(Z!==null)xt=Z.max.x-Z.min.x,Et=Z.max.y-Z.min.y,wt=Z.isBox3?Z.max.z-Z.min.z:1,Wt=Z.min.x,$t=Z.min.y,zt=Z.isBox3?Z.min.z:0;else{const fi=Math.pow(2,-W);xt=Math.floor(ke.width*fi),Et=Math.floor(ke.height*fi),P.isDataArrayTexture?wt=ke.depth:P.isData3DTexture?wt=Math.floor(ke.depth*fi):wt=1,Wt=0,$t=0,zt=0}K!==null?(ce=K.x,Te=K.y,Xe=K.z):(ce=0,Te=0,Xe=0);const Pe=It.convert(V.format),Gt=It.convert(V.type);let He;V.isData3DTexture?(ne.setTexture3D(V,0),He=F.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(ne.setTexture2DArray(V,0),He=F.TEXTURE_2D_ARRAY):(ne.setTexture2D(V,0),He=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,V.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,V.unpackAlignment);const fe=F.getParameter(F.UNPACK_ROW_LENGTH),Kn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Po=F.getParameter(F.UNPACK_SKIP_PIXELS),Jn=F.getParameter(F.UNPACK_SKIP_ROWS),Tr=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,ke.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ke.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Wt),F.pixelStorei(F.UNPACK_SKIP_ROWS,$t),F.pixelStorei(F.UNPACK_SKIP_IMAGES,zt);const We=P.isDataArrayTexture||P.isData3DTexture,ui=V.isDataArrayTexture||V.isData3DTexture;if(P.isDepthTexture){const fi=Rt.get(P),En=Rt.get(V),Nn=Rt.get(fi.__renderTarget),Pc=Rt.get(En.__renderTarget);At.bindFramebuffer(F.READ_FRAMEBUFFER,Nn.__webglFramebuffer),At.bindFramebuffer(F.DRAW_FRAMEBUFFER,Pc.__webglFramebuffer);for(let Xs=0;Xs<wt;Xs++)We&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rt.get(P).__webglTexture,W,zt+Xs),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rt.get(V).__webglTexture,ct,Xe+Xs)),F.blitFramebuffer(Wt,$t,xt,Et,ce,Te,xt,Et,F.DEPTH_BUFFER_BIT,F.NEAREST);At.bindFramebuffer(F.READ_FRAMEBUFFER,null),At.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||P.isRenderTargetTexture||Rt.has(P)){const fi=Rt.get(P),En=Rt.get(V);At.bindFramebuffer(F.READ_FRAMEBUFFER,zf),At.bindFramebuffer(F.DRAW_FRAMEBUFFER,Of);for(let Nn=0;Nn<wt;Nn++)We?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,fi.__webglTexture,W,zt+Nn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,fi.__webglTexture,W),ui?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,En.__webglTexture,ct,Xe+Nn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,En.__webglTexture,ct),W!==0?F.blitFramebuffer(Wt,$t,xt,Et,ce,Te,xt,Et,F.COLOR_BUFFER_BIT,F.NEAREST):ui?F.copyTexSubImage3D(He,ct,ce,Te,Xe+Nn,Wt,$t,xt,Et):F.copyTexSubImage2D(He,ct,ce,Te,Wt,$t,xt,Et);At.bindFramebuffer(F.READ_FRAMEBUFFER,null),At.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ui?P.isDataTexture||P.isData3DTexture?F.texSubImage3D(He,ct,ce,Te,Xe,xt,Et,wt,Pe,Gt,ke.data):V.isCompressedArrayTexture?F.compressedTexSubImage3D(He,ct,ce,Te,Xe,xt,Et,wt,Pe,ke.data):F.texSubImage3D(He,ct,ce,Te,Xe,xt,Et,wt,Pe,Gt,ke):P.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ct,ce,Te,xt,Et,Pe,Gt,ke.data):P.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ct,ce,Te,ke.width,ke.height,Pe,ke.data):F.texSubImage2D(F.TEXTURE_2D,ct,ce,Te,xt,Et,Pe,Gt,ke);F.pixelStorei(F.UNPACK_ROW_LENGTH,fe),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Kn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Po),F.pixelStorei(F.UNPACK_SKIP_ROWS,Jn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Tr),ct===0&&V.generateMipmaps&&F.generateMipmap(He),At.unbindTexture()},this.initRenderTarget=function(P){Rt.get(P).__webglFramebuffer===void 0&&ne.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?ne.setTextureCube(P,0):P.isData3DTexture?ne.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?ne.setTexture2DArray(P,0):ne.setTexture2D(P,0),At.unbindTexture()},this.resetState=function(){S=0,A=0,T=null,At.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}}var xi=Uint8Array,ir=Uint16Array,L3=Int32Array,Iu=new xi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Uu=new xi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),D3=new xi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Fu=function(i,t){for(var e=new ir(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new L3(e[30]),n=1;n<30;++n)for(var o=e[n];o<e[n+1];++o)s[o]=o-e[n]<<5|n;return{b:e,r:s}},ku=Fu(Iu,2),Nu=ku.b,I3=ku.r;Nu[28]=258,I3[258]=28;var U3=Fu(Uu,0),F3=U3.b,Yl=new ir(32768);for(var ze=0;ze<32768;++ze){var Ps=(ze&43690)>>1|(ze&21845)<<1;Ps=(Ps&52428)>>2|(Ps&13107)<<2,Ps=(Ps&61680)>>4|(Ps&3855)<<4,Yl[ze]=((Ps&65280)>>8|(Ps&255)<<8)>>1}var Wr=(function(i,t,e){for(var n=i.length,s=0,o=new ir(t);s<n;++s)i[s]&&++o[i[s]-1];var a=new ir(t);for(s=1;s<t;++s)a[s]=a[s-1]+o[s-1]<<1;var r;if(e){r=new ir(1<<t);var c=15-t;for(s=0;s<n;++s)if(i[s])for(var l=s<<4|i[s],h=t-i[s],d=a[i[s]-1]++<<h,f=d|(1<<h)-1;d<=f;++d)r[Yl[d]>>c]=l}else for(r=new ir(n),s=0;s<n;++s)i[s]&&(r[s]=Yl[a[i[s]-1]++]>>15-i[s]);return r}),aa=new xi(288);for(var ze=0;ze<144;++ze)aa[ze]=8;for(var ze=144;ze<256;++ze)aa[ze]=9;for(var ze=256;ze<280;++ze)aa[ze]=7;for(var ze=280;ze<288;++ze)aa[ze]=8;var Bu=new xi(32);for(var ze=0;ze<32;++ze)Bu[ze]=5;var k3=Wr(aa,9,1),N3=Wr(Bu,5,1),pl=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},Ti=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},ml=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},B3=function(i){return(i+7)/8|0},z3=function(i,t,e){return(e==null||e>i.length)&&(e=i.length),new xi(i.subarray(t,e))},O3=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],hs=function(i,t,e){var n=new Error(t||O3[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,hs),!e)throw n;return n},G3=function(i,t,e,n){var s=i.length,o=0;if(!s||t.f&&!t.l)return e||new xi(0);var a=!e,r=a||t.i!=2,c=t.i;a&&(e=new xi(s*3));var l=function(Ft){var ge=e.length;if(Ft>ge){var F=new xi(Math.max(ge*2,Ft));F.set(e),e=F}},h=t.f||0,d=t.p||0,f=t.b||0,u=t.l,m=t.d,g=t.m,v=t.n,p=s*8;do{if(!u){h=Ti(i,d,1);var y=Ti(i,d+1,3);if(d+=3,y)if(y==1)u=k3,m=N3,g=9,v=5;else if(y==2){var S=Ti(i,d,31)+257,A=Ti(i,d+10,15)+4,T=S+Ti(i,d+5,31)+1;d+=14;for(var b=new xi(T),M=new xi(19),E=0;E<A;++E)M[D3[E]]=Ti(i,d+E*3,7);d+=A*3;for(var R=pl(M),L=(1<<R)-1,D=Wr(M,R,1),E=0;E<T;){var N=D[Ti(i,d,L)];d+=N&15;var _=N>>4;if(_<16)b[E++]=_;else{var B=0,G=0;for(_==16?(G=3+Ti(i,d,3),d+=2,B=b[E-1]):_==17?(G=3+Ti(i,d,7),d+=3):_==18&&(G=11+Ti(i,d,127),d+=7);G--;)b[E++]=B}}var k=b.subarray(0,S),j=b.subarray(S);g=pl(k),v=pl(j),u=Wr(k,g,1),m=Wr(j,v,1)}else hs(1);else{var _=B3(d)+4,x=i[_-4]|i[_-3]<<8,w=_+x;if(w>s){c&&hs(0);break}r&&l(f+x),e.set(i.subarray(_,w),f),t.b=f+=x,t.p=d=w*8,t.f=h;continue}if(d>p){c&&hs(0);break}}r&&l(f+131072);for(var Y=(1<<g)-1,q=(1<<v)-1,it=d;;it=d){var B=u[ml(i,d)&Y],st=B>>4;if(d+=B&15,d>p){c&&hs(0);break}if(B||hs(2),st<256)e[f++]=st;else if(st==256){it=d,u=null;break}else{var pt=st-254;if(st>264){var E=st-257,lt=Iu[E];pt=Ti(i,d,(1<<lt)-1)+Nu[E],d+=lt}var $=m[ml(i,d)&q],Q=$>>4;$||hs(3),d+=$&15;var j=F3[Q];if(Q>3){var lt=Uu[Q];j+=ml(i,d)&(1<<lt)-1,d+=lt}if(d>p){c&&hs(0);break}r&&l(f+131072);var gt=f+pt;if(f<j){var Ct=o-j,bt=Math.min(j,gt);for(Ct+f<0&&hs(3);f<bt;++f)e[f]=n[Ct+f]}for(;f<gt;++f)e[f]=e[f-j]}}t.l=u,t.p=it,t.b=f,t.f=h,u&&(h=1,t.m=g,t.d=m,t.n=v)}while(!h);return f!=e.length&&a?z3(e,0,f):e.subarray(0,f)},V3=new xi(0);function H3(i,t){return G3(i,{i:2},t,t)}var W3=typeof TextDecoder<"u"&&new TextDecoder,q3=0;try{W3.decode(V3,{stream:!0}),q3=1}catch{}const X3=""+new URL("bodyMesh-CEumjrIG.bin",import.meta.url).href,Yt=(i=0,t=0,e=0)=>new I(i,t,e),Ii=2*Math.PI,{sin:Lt,cos:Re,abs:ps,sqrt:Zl,pow:Tc,PI:gn,atan2:Jh,exp:$3,max:Ne,min:Os}=Math,Ls=(i,t,e)=>i+(t-i)*e,ci=i=>Os(1,Ne(0,i)),Ot=(i,t,e)=>{const n=ci((e-i)/(t-i));return n*n*(3-2*n)},zu=(i,t,e)=>$3(-((i-t)*(i-t))/(e*e)),Ya=(i,t)=>Array.from({length:i},(e,n)=>t(n)),Qo=(i,t=0,e=1)=>Ya(i+1,n=>Ls(t,e,n/i)),Qh=i=>Array.isArray(i)?i:Qo(i);function j3(i){const t=i.length-1,e=i[0].length-1,n=i.slice(1).map((o,a)=>Ya(e,r=>(o[r+1]-i[a][r+1])/(o[0]-i[a][0]))),s=i.map((o,a)=>Ya(e,r=>{if(a===0)return n[0][r];if(a===t)return n[t-1][r];const c=n[a-1][r],l=n[a][r];return c*l>0?2*c*l/(c+l):0}));return o=>{let a=0;for(;a<t-1&&o>i[a+1][0];)a++;const r=i[a],c=i[a+1],l=c[0]-r[0],h=ci((o-r[0])/l),d=h*h;return Ya(e,f=>r[f+1]+(c[f+1]-r[f+1])*d*(3-2*h)+l*h*(1-h)*((1-h)*s[a][f]-h*s[a+1][f]))}}class Ou extends p0{origin;rest;index;constructor(t,e,n,s){super(),this.name=t,this.origin=e,this.rest=e.clone().sub(n?n.origin:Yt()),this.position.copy(this.rest),this.index=s,this.rotation.order="YXZ",n&&n.add(this)}socket(t,e){const n=new re;return n.position.copy(t).sub(this.origin),n.name=e,this.add(n),n}}const ii=(i,t,e)=>e<=1e-5?i:e>=.99999?t:[i,t,e],Y3=["cloth","satin","leather","steel","pearl","gold","enamel","skin","glow","wing","light"];class Z3{p=[];c=[];uv=[];bi=[];bw=[];tri=[];far=[];seams=[];color=new Ht;vertex(t,e,n,s,o,a=e,r=n){this.p.push(t.x,t.y,t.z),this.uv.push(a,r);const c=typeof o=="function"?o(e,n,t):o;typeof c=="number"?this.color.setHex(c):this.color.copy(c),this.c.push(this.color.r,this.color.g,this.color.b);const l=typeof s=="function"?s(t,e,n):s;if(l instanceof Ou)this.bi.push(l.index,0,0,0),this.bw.push(1,0,0,0);else{const h=l[2],d=l[4]??0,f=l[6]??0;this.bi.push(l[0].index,l[1].index,l[3]?.index??0,l[5]?.index??0),this.bw.push(1-h-d-f,h,d,f)}}quad(t,e,n,s,o=!1,a=this.tri){o?a.push(t,n,e,t,s,n):a.push(t,e,n,t,n,s)}coarse(t,e,n,s=!1,o=!1){const a=n>4?Math.ceil(n*.56):n,r=e>5?Math.ceil(e*.52):e,c=o?e:e+1;for(let l=1;l<=a;l++){const h=t+Math.round(n*(l-1)/a)*c,d=t+Math.round(n*l/a)*c;for(let f=1;f<=r;f++){const u=Math.round(e*(f-1)/r),m=o&&f===r?0:Math.round(e*f/r);this.quad(h+u,h+m,d+m,d+u,s,this.far)}}}finish(){const t=new Me;t.setAttribute("position",new Kt(this.p,3)),t.setAttribute("uv",new Kt(this.uv,2)),t.setAttribute("color",new Kt(this.c,3)),t.setAttribute("skinIndex",new d0(this.bi,4)),t.setAttribute("skinWeight",new Kt(this.bw,4)),t.setIndex(this.tri),t.computeVertexNormals();const e=Yt(),n=Yt(),s=t.getAttribute("normal");for(let o=0;o<this.seams.length;o+=2){const a=this.seams[o],r=this.seams[o+1];e.fromBufferAttribute(s,a).add(n.fromBufferAttribute(s,r)).normalize(),s.setXYZ(a,e.x,e.y,e.z),s.setXYZ(r,e.x,e.y,e.z)}return t}}class K3{bolts=new Map;bones=[];cloth;get(t){let e=this.bolts.get(t);return e||this.bolts.set(t,e=new Z3),e}joint(t,e,n){const s=new Ou(t,e,n,this.bones.length);return this.bones.push(s),s}grid(t,e,n,s,o,a,r={}){const c=this.get(t),l=Qh(s),h=Qh(o),d=l.length,f=c.p.length/3;for(let u=0;u<h.length;u++){const m=h[u];for(let g=0;g<d;g++){const v=l[g],p=a(v,m),y=r.uv?.(v,m,p);if(c.vertex(p,v,m,e,n,y?y[0]:g/(d-1)*(r.width??1),y?y[1]:u/(h.length-1)*(r.length??1)),g&&u){const _=f+u*d+g;c.quad(_-d-1,_-d,_,_-1,r.flip)}}r.wrap&&c.seams.push(f+u*d,f+(u+1)*d-1)}c.coarse(f,d-1,h.length-1,r.flip)}coat(t,e,n,s,o,a,r,c,l=1,h=.55){this.grid(t,e,n,Qo(r,-gn,gn),typeof c=="number"?Qo(c,o,a):c,s,{wrap:!0,flip:l<0,uv:(d,f)=>[d/Ii*h,f]})}cord(t,e,n,s,o,a=20,r=6,c=!1,l=1,h){const d=this.get(t),f=Qo(a).map(s);let u=h?.clone()??Yt(0,0,1),m=0;const g=d.p.length/3;for(let p=0;p<f.length;p++){const y=p/a,_=f[p],x=typeof o=="number"?o:o(y),w=f[p+1]??(c?f[1]:_),S=f[p-1]??(c?f[f.length-2]:_),A=w.clone().sub(S).normalize();ps(u.dot(A))>.9995&&(u=ps(A.x)<.9?Yt(1):Yt(0,1));const T=A.clone().cross(u).normalize();u=T.clone().cross(A).normalize(),p&&(m+=_.distanceTo(S));for(let b=0;b<r;b++){const M=b*Ii/r,E=_.clone().addScaledVector(u,x*Re(M)*l).addScaledVector(T,x*Lt(M));if(d.vertex(E,y,M,e,n,m,M*x),p){const R=g+p*r,L=R+b,D=R+(b+1)%r;d.quad(L-r,D-r,D,L)}}}if(c)for(let p=0;p<r;p++)d.seams.push(g+p,g+a*r+p);((typeof o=="number"?o:Ne(o(.27),o(.53),o(.73)))>=.00147||t==="light")&&d.coarse(g,r,a,!1,!0)}bead(t,e,n,s,o,a=10,r=6,c){const l=this.get(t).far,h=l.length;this.grid(t,e,n,Qo(a,0,Ii),Qo(r,-gn*.5+.008,gn*.5-.008),(d,f)=>{const u=Yt(Lt(d)*Re(f),Lt(f),Re(d)*Re(f)).multiply(o);return c&&u.applyQuaternion(c),u.add(s)},{wrap:!0,width:Ii*o.x,length:gn*o.y}),Ne(o.x,o.y,o.z)<.0031&&(l.length=h)}face(t,e,n,s,o=!1){const a=this.get(t),r=a.p.length/3;for(let c=0;c<s.length;c++){const l=s[c];if(a.vertex(l,c,0,e,n,l.x,l.y),c>=2)for(const h of[a.tri,a.far])o?h.push(r,r+c,r+c-1):h.push(r,r+c-1,r+c)}}sew(t,e,n=!0,s){const o=this.bones[0];s||(t.add(o),o.updateWorldMatrix(!0,!0));const a=s??new sa(this.bones),r=new Map,c=[];for(const[l,h]of this.bolts){const d=h.finish(),f=new f0(d,e[l]),u=new Me;for(const m of Object.keys(d.attributes))u.setAttribute(m,d.getAttribute(m));u.setIndex(h.far),c.push({mesh:f,near:d,far:u}),f.name="Lyra • "+l,f.bind(a,new jt),f.frustumCulled=!1,f.castShadow=n&&!["enamel","glow","wing","light"].includes(l),f.receiveShadow=l!=="wing"&&l!=="glow",t.add(f),r.set(l,f)}return this.bolts.clear(),{skeleton:a,clothes:r,topology:c}}}let gl,Kl;async function J3(){gl||(gl=fetch(X3).then(async i=>{if(!i.ok)throw Error("Character mesh "+i.status);return new Uint8Array(await i.arrayBuffer())})),Kl=await gl}function Q3(i,t,e){if(!Kl)throw Error("Character mesh has not been prepared");const n=H3(Kl);let s=n.byteOffset;const o=u=>{const m=s;return s+=u+3&-4,m},a=u=>new Uint32Array(n.buffer,o(u*4),u),r=u=>new Int16Array(n.buffer,o(u*2),u),c=u=>new Uint16Array(n.buffer,o(u*2),u),l=u=>new Uint8Array(n.buffer,o(u),u),[h,d]=a(2);if(h!==827147084||d!==e.bones.length)throw Error("Lucia mesh and rig do not match.");const f=[];for(let u=0;u<i.length;u++){const m=a(1)[0];for(let g=0;g<m;g++){const[v,p,y,_]=a(4),x=Y3[v],w=new Float32Array(n.buffer,o(40),10),S=new Float32Array(p*3),A=new Float32Array(p*2),T=new Float32Array(p*3),b=new Float32Array(p*3),M=new Uint8Array(p*4),E=new Float32Array(p*4);for(let q=0;q<5;q++){const it=c(p),st=w[q],pt=w[5+q];if(q<3)for(let lt=0;lt<p;lt++)S[lt*3+q]=st+pt*it[lt];else for(let lt=0;lt<p;lt++)A[lt*2+q-3]=st+pt*it[lt]}const R=r(p),L=r(p);for(let q=0;q<p;q++){let it=R[q]/4095,st=L[q]/4095;const pt=1-Math.abs(it)-Math.abs(st),lt=Math.max(0,-pt);it+=it<0?lt:-lt,st+=st<0?lt:-lt;const $=1/Math.sqrt(it*it+st*st+pt*pt);T[q*3]=it*$,T[q*3+1]=st*$,T[q*3+2]=pt*$}for(let q=0;q<3;q++){const it=l(p);for(let st=0;st<p;st++){const pt=it[st]/157;b[st*3+q]=pt*pt*pt}}for(let q=0;q<4;q++){const it=l(p);for(let st=0;st<p;st++)M[st*4+q]=it[st]}const D=c(p),N=c(p),B=c(p);for(let q=0;q<p;q++)E[q*4]=(65535-D[q]-N[q]-B[q])/65535,E[q*4+1]=D[q]/65535,E[q*4+2]=N[q]/65535,E[q*4+3]=B[q]/65535;const G=q=>{const it=r(q),st=p>65535?new Uint32Array(q):new Uint16Array(q);let pt=0;for(let lt=0;lt<q;lt++)st[lt]=pt+=it[lt];return new xe(st,1)},k=new Me,j=new Me;k.setAttribute("position",new xe(S,3)),k.setAttribute("uv",new xe(A,2)),k.setAttribute("normal",new xe(T,3)),k.setAttribute("color",new xe(b,3)),k.setAttribute("skinIndex",new xe(M,4)),k.setAttribute("skinWeight",new xe(E,4));for(const q in k.attributes)j.setAttribute(q,k.getAttribute(q));k.setIndex(G(y)),j.setIndex(G(_));const Y=new f0(k,t[x]);Y.name="Lucia • "+x,Y.bind(e,new jt),Y.frustumCulled=!1,Y.castShadow=u===0&&x!=="enamel"&&x!=="glow",Y.receiveShadow=x!=="wing"&&x!=="glow",i[u].add(Y),f.push({mesh:Y,near:k,far:j})}}if(s!==n.byteOffset+n.byteLength)throw Error("Incomplete character model.");return f}function Gu(i,t,e=!1){const n=.2126*t.r+.7152*t.g+.0722*t.b,s=1-Li.smoothstep(n,.07,.29);i.specularIntensity=(e?.364:.36)+.4*s,i.envMapIntensity=(e?.59:.58)+.16*s,i.sheen=(e?.047:.045)+.055*s}const tv=["fore","heart","ring","little","thumb"];function td(i,t,e,n){const s=t<0?"R":"L",o=(b,M,E,R,L)=>i.joint(b+"."+s,Yt(t*M,E,R),L),a=o("thigh",.085,.94,.004,e),r=o("shin",.101,.538,.026,a),c=o("foot",.106,.1,-.006,r),l=o("toe",.106,.042,.094,c),h=o("clavicle",.057,1.428,-.004,n),d=o("brachium",.181,1.435,0,h),f=o("forearm",.225,1.125,-.034,d),u=o("palm",.249,.873,.01,f),m=tv.map((b,M)=>{const E=M===4,R=[.795,.79,.792,.8,.846][M],L=[.047,.028,.009,-.009,.045][M],D=[.248,.251,.251,.249,.229][M],N=[.076,.085,.079,.06,.062][M],B=o(b,D,R,L,u),G=o(b+"Tip",D-(E?.014:.001),R-N*.519,L+(E?.017:(1-M)*.001),B);return{first:B,second:G,length:N}}),g=o("trains",.115,.968,-.082,e),v=o("trainsMid",.171,.706,-.163,g),p=o("trainsEnds",.212,.415,-.212,v),y=o("wing",.082,1.355,-.127,n),_=o("wingJoint",.63,1.568,-.27,y),x=o("wingTip",1.21,1.826,-.375,_),w=o("wingFan",1.53,1.87,-.418,x);return{s:t,thigh:a,shin:r,foot:c,toe:l,clavicle:h,arm:d,forearm:f,hand:u,fingers:m,tail:g,middle:v,ends:p,plume:y,pinion:_,quill:x,fan:w,armBind:b=>{const M=b.y;return M>1.26?ii(h,d,Ot(1.475,1.385,M)):M>.96?ii(d,f,Ot(1.175,1.069,M)):ii(f,u,Ot(.91,.836,M))},legBind:b=>{const M=b.y;return M>.747?ii(e,a,Ot(.986,.857,M)):M>.35?ii(a,r,Ot(.615,.462,M)):M>.092?ii(r,c,Ot(.175,.088,M)):ii(c,l,Ot(.076,.126,b.z))},trainBind:b=>{const M=b.y;return M>.803?ii(e,g,Ot(1.016,.91,M)):M>.527?ii(g,v,Ot(.794,.591,M)):ii(v,p,Ot(.51,.335,M))}}}function ev(i){const t=i.joint("hips",Yt(0,.94,0),null),e=i.joint("spine",Yt(0,1.069,0),t),n=i.joint("sternum",Yt(0,1.228,.001),e),s=i.joint("neck",Yt(0,1.467,.002),n),o=i.joint("head",Yt(0,1.58,.006),s),a=n.socket(Yt(0,1.42,0),"shoulders"),r=o.socket(Yt(0,1.64,.012),"face"),c=td(i,-1,t,n),l=td(i,1,t,n),h=i.joint("tasset",Yt(0,1.013,.127),t),d=i.joint("pendant",Yt(0,1.045,.142),t),f=i.joint("chime",Yt(-.216,.789,.023),c.hand),u=i.joint("chimeLight",Yt(-.216,.789,.14),f);return{pelvis:t,spine:e,chest:n,neck:s,cranium:o,head:r,shoulders:a,left:l,right:c,sides:[c,l],mantle:h,pendant:d,grip:f,bloom:u,bodyBind:g=>{if(g.y<1.154)return ii(t,e,Ot(1.002,1.145,g.y));if(g.y<1.352)return ii(e,n,Ot(1.159,1.302,g.y));const v=g.x<0?c.clavicle:l.clavicle,p=Ot(1.36,1.427,g.y)*Ot(.086,.17,Math.abs(g.x));return ii(n,v,p)}}}function vl(i){const e=new Uint8Array(65536),n=new Float32Array(16384);let s=11987;const o=()=>(s=Math.imul(s,16807)+31>>>0,s/4294967296);for(let c=0;c<128;c++)for(let l=0;l<128;l++){const h=Ii*l/128,d=Ii*c/128;n[l+128*c]=i==="silk"?.16*(Lt(h*18)*Re(d*18)+.44*Re((h+d)*18))+.048*o():i==="metal"?.07*(o()+Lt(h*3+.6*Lt(d)+d*20)*.37+Lt(h*8+3*d)):.28*(o()+.4*Re(Lt(h*5-d*8)*3+.6+d*5)+.4*Lt(d*14-8*h))}const a=(c,l)=>n[(c+128)%128+128*((l+128)%128)];for(let c=0;c<128;c++)for(let l=0;l<128;l++){const h=4*(l+c*128),d=a(l-1,c)-a(l+1,c),f=a(l,c-1)-a(l,c+1),u=126/Math.hypot(d,f,1);e[h]=128+d*u,e[h+1]=128+f*u,e[h+2]=128+u,e[h+3]=255}const r=new Ws(e,128,128);return r.name="Relief "+i,r.wrapS=r.wrapT=1e3,r.generateMipmaps=!0,r.magFilter=1006,r.minFilter=1008,r.repeat.setScalar(i==="silk"?15:i==="hide"?9:5),r.anisotropy=4,r.needsUpdate=!0,r}function nv(){const i=document.createElement("canvas");i.width=512,i.height=512;const t=i.getContext("2d");t.fillStyle="#b8b8bd",t.fillRect(0,0,512,512);for(let n=0;n<512;n++)t.fillStyle="rgba(255,255,255,"+(.18+.08*Re(n*gn*.5))+")",t.fillRect(n,0,1,512);for(let n=-1;n<=3;n++)for(let s=-1;s<=2;s++){t.save(),t.translate(s*256+n%2*128,n*256),t.scale(.8,1.08);for(let o=0;o<2;o++){t.scale(-1,1),t.fillStyle="#eeeeee";const a=new Path2D("M0 -164 C80 -67 92 -18 50 48 C74 -34 43 -83 0 -120 M0 -112 C67 -53 51 16 13 38 C42 -30 19 -74 0 -75 M4 82 C86 28 35 -39 112 -61 C73 -28 123 29 4 82 M16 -18 C18 20 8 56 0 61 L0 -59 Z");t.fill(a),t.strokeStyle="#f2f2f2",t.lineWidth=3,t.stroke(new Path2D("M0 52 C90 -8 99 -62 80 -83 C65 -95 63 -67 89 -73 C146 -87 129 50 61 60 C33 61 16 89 7 111")),t.fillStyle="#fafafa",t.fill(new Path2D("M0 54 Q12 90 28 97 Q10 110 0 162 M98 76 Q105 96 115 97 Q104 102 98 127 Q90 100 76 96 Q91 91 98 76"))}t.restore()}const e=new oa(i);return e.name="Silverwing jacquard",e.wrapS=e.wrapT=1e3,e.repeat.set(5.5,4.5),e.anisotropy=4,e}function ed(i,t){return i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`
      float velvet = 1.0 - max(dot(normal, normalize(vViewPosition)),0.0);
      outgoingLight += vec3(0.61,0.78,1.0) * velvet*velvet*velvet * ${t.toFixed(4)} * (0.45 + sqrt(max(diffuseColor.rgb,vec3(0.0))));
      #include <opaque_fragment>
    `)},i.customProgramCacheKey=()=>"silk"+t,i}function nd(i){i.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 viewGem=normalize(vViewPosition);
      vec3 rayGem=refract(-viewGem,normal,0.61);
      vec3 catchGem=reflect(rayGem,normal);
      float rimGem=1.0-clamp(dot(viewGem,normal),0.0,1.0);
      float fireGem=pow(abs(dot(catchGem,vec3(-.4364,.8729,.2182))),8.0);
      float facetGem=sin(29.*catchGem.y+11.*catchGem.x)*sin(22.*rayGem.x+3.1);
      vec3 innerGem=vec3(.12,.68,.673)*(.084+.91*fireGem)*(.879+.57*facetGem);
      outgoingLight=outgoingLight*(.62+.284*rimGem+.124*facetGem)+innerGem;
      outgoingLight+=vec3(.729,.991,1.04)*(rimGem*rimGem*.485+1.89*smoothstep(.954,.997,dot(catchGem,vec3(.174,.696,.696))));
      #include <opaque_fragment>
    `)},i.customProgramCacheKey=()=>"lucia.crystal.v1"}function iv(i){i.onBeforeCompile=t=>{t.vertexShader=`varying vec2 plumeUV;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 plumeUV=uv;`),t.fragmentShader=`varying vec2 plumeUV;
`+t.fragmentShader.replace("#include <opaque_fragment>",`
      float rib=abs(plumeUV.x-.5)*2.;
      float vane=plumeUV.y;
      float w=(vane-.149*pow(max(.001,rib),1.21)+.036*sin(8.*vane)*rib)*86.;
      float visibility=1.-smoothstep(.126,.64,fwidth(w));
      float barbs=(.047*cos(w*6.283)+.019*sin(w*12.07))*visibility;
      float rim=1.-max(0.,dot(normal,normalize(vViewPosition)));
      float shaft=1.-smoothstep(.004,.041+fwidth(rib),rib);
      outgoingLight=outgoingLight*(.955+barbs)+vec3(.376,.749,.95)*(.17*shaft+.085*rim+.063*pow(vane,3.));
      #include <opaque_fragment>
    `)},i.customProgramCacheKey=()=>"lucia.feathers.v1"}function sv(){const i=vl("silk"),t=vl("hide"),e=vl("metal"),n=nv(),s=(u,m,g,v,p=.5,y)=>new ts({name:u,roughness:m,metalness:g,vertexColors:!0,side:2,normalMap:v??null,normalScale:new Bt(p,p),map:y??null,envMapIntensity:g>.55?1.15:.78}),o=s("Electrum",.265,.83,e,.42),a=s("Blued steel",.28,.75,e,.55),r=s("Moonstone enamel",.255,.42,e,.46),c=s("Chrysocolla",.108,.47);c.emissive.set(32149),c.emissiveIntensity=.27,c.envMapIntensity=1.93,nd(c);const l=s("Aether",.13,.34);l.emissive.set(3134719),l.emissiveIntensity=.36,nd(l);const h=s("Alicorn",.285,.36,i,.24);h.emissive.set(8305609),h.emissiveIntensity=.18,iv(h);const d=new ra({name:"Throat",roughness:.577,metalness:0,specularIntensity:.364,envMapIntensity:.59,sheen:.047,sheenColor:15252128,sheenRoughness:.84,vertexColors:!0,normalMap:t,normalScale:new Bt(.082,.082),side:2}),f=new Ms({name:"Halo",vertexColors:!0,blending:2,transparent:!0,opacity:.72,depthWrite:!1,side:2});return f.forceSinglePass=!0,{cloth:ed(s("Astral brocade",.58,.12,i,.51,n),.085),satin:ed(s("Pearlescent lamé",.44,.15,i,.39,n),.125),leather:s("Kidskin",.445,.08,t,.78),skin:d,gold:o,steel:a,pearl:r,enamel:c,glow:l,wing:h,light:f}}function ov(i){const t=new Set;Object.values(i).forEach(e=>{e instanceof ts&&(e.map&&t.add(e.map),e.normalMap&&t.add(e.normalMap)),e.dispose()}),t.forEach(e=>e.dispose())}const id={wake:{glow:9625599,edge:14810111,hilt:14478079,width:.81,gain:.52},dawn:{glow:16760137,edge:16772262,hilt:16766360,width:1.04,gain:.85},heart:{glow:4972465,edge:13369283,hilt:16768948,width:1.22,gain:.59},mirror:{glow:4755191,edge:11073279,hilt:13691647,width:.74,gain:.79},polaris:{glow:13014015,edge:16571647,hilt:16767716,width:1.13,gain:.96},bell:{glow:6351359,edge:16776410,hilt:16775127,width:1.25,gain:1.18}},rv=["wake","dawn","mirror","bell"];class av{glow;enamel;gold;light;current;constructor(t,e){this.glow=t.glow.clone(),this.enamel=t.enamel.clone(),this.gold=t.gold.clone(),this.light=t.light.clone(),this.light.vertexColors=!1,this.light.forceSinglePass=!0;for(const n of[this.glow,this.enamel,this.gold])n.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <color_fragment>",`
          #ifdef USE_COLOR
            float refractionBand=dot(vColor.rgb,vec3(.193,.695,.112));
            diffuseColor.rgb*=.14+refractionBand;
          #endif
        `)},n.customProgramCacheKey=()=>"lucia.chime.v1";for(const n of e.children)if(n instanceof ae)for(const s of["glow","enamel","gold","light"])n.material===t[s]&&(n.material=this[s])}update(t,e,n){const s=t.blade&&Object.hasOwn(id,t.blade)?t.blade:rv[t.tier]??"wake",o=id[s];this.current!==s&&(this.current=s,this.gold.color.set(o.hilt),this.glow.color.set(o.glow),this.glow.emissive.set(o.glow),this.enamel.color.set(o.glow),this.enamel.emissive.set(o.glow),this.enamel.emissiveIntensity=.137,this.light.color.set(o.edge));const a=Math.sin(e*2.736);this.glow.emissiveIntensity=o.gain*(1+.089*a),this.light.opacity=.817+.169*a,n.scale.y=o.width}dispose(){this.gold.dispose(),this.glow.dispose(),this.enamel.dispose(),this.light.dispose()}}const Eo=1.8,Za=5.6,Vu=8.1,Hu=2.1,hc=i=>Math.min(1,Math.max(0,i)),sd=i=>i*i*(3-2*i);function Wu(i,t){return t?Math.min(i,Math.max(Eo,i-(Hu-Eo))):i}function qu(i,t){return(1-sd(hc((i-Eo)/(3.7-Eo))))*sd(hc((t-.02)/.98))}function Xu(i,t){const e=hc((i-Eo)/(Za-Eo)),n=hc((i-Za)/(Vu-Za));return 1.5+1.7*e+1.1*n-.614*t}class od{foot=Yt();toe=Yt();hand=Yt();palm=Yt();clavicle=Yt();controls=Yt();vectors=[this.foot,this.toe,this.hand,this.palm,this.clavicle,this.controls];s;constructor(t){this.s=t}}class Ka{root=Yt();hips=Yt();spine=Yt();chest=Yt();neck=Yt();head=Yt();prop=Yt();props=Yt();extra=Yt();right=new od(-1);left=new od(1);limbs=[this.right,this.left];vectors=[this.root,this.hips,this.spine,this.chest,this.neck,this.head,this.prop,this.props,this.extra,...this.right.vectors,...this.left.vectors];copy(t){for(let e=0;e<this.vectors.length;e++)this.vectors[e].copy(t.vectors[e])}mix(t,e){for(let n=0;n<this.vectors.length;n++)this.vectors[n].lerp(t.vectors[n],e)}}function $u(i){const t=Re(i),e=Lt(i),n=-.235*Ot(.143,.628,i),s=.058*t+.1*e;return Ne(.099*t-.048*e,.1*t+.103*e,s+.037*Re(i+n)+.088*Lt(i+n),s+.04*Re(i+n)+.05*Lt(i+n))+.0023}function fn(i,t,e,n=0,s=0,o=0){const a=Re(s),c=(.099*Lt(s)+(1-a)*(s>0?.167:-.048))*(1-Ot(.142,.258,o));i.foot.set(t+Lt(n)*c,$u(s)+o,e+Re(n)*c),i.toe.set(s,n,0)}function jn(i,t,e,n){i.neck.set(e*.35,t*.43,n*.48),i.head.set(e*.65,t*.57,n*.52)}function Zi(i,t,e){i.prop.set(Lt(t)*Re(e),Lt(e),Re(t)*Re(e))}function cv(i,t,e){const n=e.viewer||!e.combat,s=Lt(t*1.522-.37)*.86+Lt(t*.788+.94)*.14,o=Lt(t*.973),a=n?1:0;i.root.set(-.024*a+.006*o,.912+.019*a+.0028*s,.006),i.hips.set(.006,-.14*a-.041,-.041*a-.011*o),i.spine.set(-.019-.017*s,.059*a+.041*o,.093*a+.012*o),i.chest.set(-.018-.019*s,.145*a-.064,-.057*a+.019*o),i.props.set(n?0:1,0,0),fn(i.right,-.093-(1-a)*.108,.033+.121*(1-a),-.096),fn(i.left,.142+(1-a)*.065,-.09-.093*(1-a),.267);for(const r of i.limbs){const c=r.s;r.hand.set(c*(.273+.007*o),.903+.012*s+.004*c,.051+c*.033+.01*o),r.palm.set(-.093+.031*o,c*.132,-.054*c),r.clavicle.set(.018,0,c*(-.008+.013*s)),r.controls.set(.16+.031*o,.305,0)}i.extra.set(0,0,0),Zi(i,-1.928,-.624),n||(i.chest.y=-.245,i.right.hand.set(-.375,.97,.157),i.right.controls.x=1,i.left.hand.set(.289,1.09,.268),i.left.palm.x=-.347,i.left.controls.x=.36,i.spine.x=.034),e.viewer&&(i.left.hand.set(.17+.004*o,1.035+.008*s,.141),i.left.controls.y=.902,i.left.palm.set(.13,-.035,-.279),i.left.controls.x=.139,i.right.hand.set(-.293,.916+.01*s,.03+.007*o),i.chest.y=.176),jn(i,.27*e.lookX+.036*Lt(t*.839)-.7*(i.chest.y+i.spine.y+i.hips.y),-.139*e.lookY+.012*o-.82*(i.spine.x+i.chest.x)+.012,.023*Lt(t*.692)-.012)}const ju=i=>i.action==="guard"&&i.speed>.16&&!i.airborne&&ps(i.vy)<.05;function rd(i,t){const e=t.action==="guard",n=Wu(t.speed,e),s=t.phase,o=ci((n-1.8)/3.8),a=ci((n-5.6)/2.5),r=t.moveAngle??0,c=Lt(r),l=Re(r),h=Ii*s,d=Re((s-.318)*Ii*2),f=Math.max(-1,Math.min(1,t.turn*.205)),u=(.068+.157*o+.139*a)*(.39+.61*l),m=Re(h+.349),g=ps(c),v=Ls(.485,.245,o)-.051*a,p=Ne(0,-l),y=(1-Ot(1.8,3.6,n))*Ot(.02,.543,Math.max(g,p)),_=qu(n,g),x=Xu(n,_),w=Ot(.041,.437,p)*Ot(.26,.615,g),S=Ls(v,(.361+.034*o)/x,g)*(1-.14*p),A=.425+.25*(1-g)+.1*(1-g)**2,T=Ls(S,Os(.49,A/x),y),b=.107*Ot(.22,.69,p)*Ot(.16,.39,g),M=ci(n/1.8),E=m*(.129+.142*o+.064*a);e?(i.root.set(-.025*Lt(h+.218)*M,.844+.012*d,.034),i.hips.set(.061,-.127+.19*c+.096*m*l,-.04*Lt(h)),i.spine.y-=.14*c+.073*m*l):(i.root.set(-.031*Lt(h+.218)*M*(1-o*.6),.914-.015*o-.008*a+(.015+.019*o+.006*a)*d,0),i.hips.set(u*.186,m*.141*l+.318*c,-.054*Lt(h)*M-.02*f),i.spine.set(u*.473,-E*.687*l-.215*c,-.031*f-.031*c-.018*Lt(h)),i.chest.set(u*.382,-E*.745*l-.104*c,-.039*f-.06*c+.039*Lt(h)),jn(i,-(i.hips.y+i.spine.y+i.chest.y)*.749+.14*f+t.lookX*.085,-.947*u+.022*d-.087*t.lookY,.046*c+.011*Lt(h)));for(const R of i.limbs){const L=R.s,D=(s+(L>0?.5:0))%1,N=ci((D-T)/(1-T)),B=(.389+.111*Os(1,g+p))*T*x,G=B-T*x;let k=B-x*D;if(D>T){const Le=N*N*(3-2*N),Zt=x*(1-T)*Math.exp(-16*N*(1-N));k=Ls(G,B,Le)-Zt*N*(1-N)*(1-2*N)}const j=Ne(0,Lt(gn*N)),q=j*(.084+.271*o+.113*a)*(.773+.327*Re(gn*N))+y*j*(.034-.02*Re(gn*N)),it=.387+.363*o+.135*a,st=Ls(-.095,it,Ot(.045,T,D)),pt=D<=T?st:Ls(it,-.095,Ot(.297,1,N))+.261*o*Lt(Ii*N)*j,lt=.107+g*.074+(.029*g-.014)*Lt(gn*N),$=w*(.03+.058*j)+_*(.048+.025*w),Q=L*(lt+$)+c*k,gt=l*k-(.093+.019*_)*L*c,Ct=pt*(l<0?.38*l:l)+g*(.021+.097*Lt(gn*N));if(fn(R,Q,gt,c*(.437-.026*_)+L*.074,Ct,q*(1-.33*g)),R.controls.z=c*.542+L*b,e)continue;const bt=Re(D*Ii+.467),Ft=Ls(Ot(-1,.92,-bt),Tc(Ot(-.412,.975,-bt),1.24),o),ge=.196+.104*o+.058*a,F=L*(.274+.008*o-(.031+.069*o+.025*a)*Ft)+.012*c;R.hand.set(F,.919+.064*o+.032*a+Ft*(.063+.258*o+.064*a)+.023*o*Lt(D*Ii+.467),.064+.073*o+.059*a-ge*bt),R.controls.x=.234+.468*o+.187*a,R.controls.y=.214+.048*o,R.palm.set(-.075-.29*Ft,.194*L,-.045*L),R.clavicle.set(.012,L*.049*bt,L*(.018*Ft-.018)),t.combat&&L<0&&(R.hand.set(-.357-.021*Ft,.963+.06*o+.024*bt,-.084-.11*bt),R.controls.x=1,Zi(i,-2.527+.148*bt,-.373-.073*bt))}i.extra.x=.027+.12*o+.169*a,e||(i.extra.z=.429+.571*o)}function Yu(i,t){const e=Lt(t*1.711);i.root.set(.026,.884+.006*e,.047),i.hips.set(.072,.245,.009),i.spine.set(.028,.18,.034),i.chest.set(.007-.017*e,.124,-.063),jn(i,-.485,.002,.036),fn(i.right,-.171,.288,-.138),fn(i.left,.174,-.243,.338,.113),i.props.x=1,i.right.hand.set(-.31,1.099+.014*e,.469),i.right.controls.set(1,.348,0),i.left.hand.set(.416,1.006,-.115),i.left.palm.set(-.235,-.244,.126),Zi(i,-.594,.789+.041*e)}function lv(i,t){Yu(i,t),i.root.y=.804,i.root.z=.047,i.hips.y=-.181,i.spine.set(.151,-.167,.062),i.chest.set(.098,-.052,-.021),i.right.hand.set(-.189,1.073,.427),i.left.hand.set(.113,1.163,.437),i.left.controls.x=.592,i.left.palm.set(-.845,-.16,-.47),Zi(i,.931,1.091),jn(i,.351,-.214,-.046)}function ad(i,t,e){const n=e.viewer,s=e.action==="glide",o=n?0:ci(e.speed/11.5),a=n?0:(s?.683:.153+.559*o)-e.vy*.016,r=n?0:ci(.5+.086*e.turn+.276*Lt(e.moveAngle??0))-.5,c=Lt(t*(s?2.41:4.79));i.props.set(0,1,r),i.hips.set(a*.541,.071,-r*.23),i.spine.set(a*.308-.038,-.072,-r*.27),i.chest.set(a*.16-.019-.018*c,.012,-r*.063),jn(i,.128*r-e.lookX*.126,-Os(.561,.81*a)-.071-.084*e.lookY,.273*r);for(const l of i.limbs){const h=l.s,d=n?.479:s?.696:.496+.066*o,f=n?1.088+.024*c:(s?1.376:1.229)+.073*c-.157*r*h;if(l.hand.set(h*d,f,n?.123:s?.004:-.19-.122*o),l.clavicle.z=h*(.073+.04*c),l.controls.set(.079,.36,0),l.palm.set(-.374,.617*h,.191*h),!n){const u=.209+.362*o+.119*h+.057*c,m=.18+.183*o+(h>0?.139:0)+.052*c;l.foot.set(h*(.142+.047*o),m,-u),l.toe.set(.79+.21*h+.088*c,.139*h,-.11*h)}}n||i.root.set(0,1.014+.028*c,0),i.extra.x=n?.036:.274}function hv(i,t){const e=t.phase,n=Lt(e*gn),s=1-Ot(.12,.833,e);i.root.set(.024,.94+.071*n,.032),i.hips.set(.156*s,.178+.068*s,-.081),i.spine.set(.121*s+.056,-.189,.024),i.chest.set(.057*s,-.247*s,.073),jn(i,.153*s,-.279*s+.087*(1-s),-.09),i.right.foot.set(-.154,.155+.308*n,.127+.087*n),i.right.toe.set(.417+.325*n,-.081,0),i.left.foot.set(.124,.147+.264*n,-.165-.32*n),i.left.toe.set(.322+.712*n,.111,0),i.right.hand.set(-.38-.163*n,1.004+.224*n,-.147-.119*n),i.left.hand.set(.374+.184*n,1.222+.337*s,.186+.177*s),i.left.palm.x=-.382,i.left.clavicle.z=.128,Zi(i,-2.48,-.435),i.extra.x=.184+.117*n}function dv(i,t){const e=t.phase,n=Tc(Ne(0,Lt(gn*e)),.612),s=Ot(.02,.652,e);i.root.set(.039*n,.846-.218*n,.031+.04*n),i.hips.set(.237*n,-.29+.635*s,-.084*n),i.spine.set(.357*n,-.24+.31*s,.148*n),i.chest.set(.269*n,-.16+.21*s,.132*n),jn(i,-(i.hips.y+i.spine.y+i.chest.y)*.73,-.53*n,-.111*n),fn(i.right,-.185,.239+.222*n,-.13,.159,.167*n*(1-s)),fn(i.left,.231,-.183-.278*n,.338,.537,.121*n),i.right.hand.set(-.426,.871-.182*n,-.18),i.left.hand.set(.211+.13*s,1.084-.28*n,.529),i.left.controls.y+=.49*s,i.left.palm.x=-.623,Zi(i,-2.39,-.217),i.extra.x=.419*n}function uv(i,t){const e=Lt(gn*Tc(t.phase,.722));i.root.set(-.02,.907-.177*e,.051*e),i.hips.set(.11*e,.051,.02),i.spine.set(.27*e,.09,-.033),i.chest.set(.136*e,-.087,.083);for(const n of i.limbs)fn(n,n.s*.147,-n.s*.149,n.s*.133),n.hand.set(.343*n.s,.932-.146*e,-.092*e);jn(i,-.041,-.367*e,-.064),i.extra.x=.163*e}function fv(i,t){const e=t.action==="q",n=t.action==="attack2",s=t.phase,o=e?.45:n?.46:.42,a=e?.317:.242,r=Ot(o-a,o+a,s),c=Ot(.736,1,s),l=Ot(.18,o+.031,s)*(1-.42*c),h=Ot(.722,1,s),d=(n?1-2*r:2*r-1)*(1-h*(n?.13:e?.502:.274)),f=Lt(r*gn),u=e?1.24:n?1.362:1.458,m=e?-.569+1.579*r:n?.084-.188*r:.813-1.418*r,g=(e?.423:n?.174:.269)+f*(n?.152:.236);i.root.set(d*.059,.879-(n?.042:.086)*l-(e?.081:0)+.053*c,.122*l),i.hips.set(g*.212,.288*d+.219,-.059*f),i.spine.set(g*.469,.369*d+.069,-.087*d),i.chest.set(g*.319,.321*d+.043,-.084*d),jn(i,-(i.hips.y+i.spine.y+i.chest.y)*.613,-.751*g,.11*d);const v=(e?.124:.051)*l;fn(i.right,-.213,.197+.141*l+v,-.144,.014,.039*zu(s,.258,.109)),fn(i.left,.235,-.226-v,.356,.214+.317*l);const p=d*u,y=e?.823+1.016*r:n?1.13+.144*r:1.624-.821*r;i.right.hand.set(-.104+.416*Lt(p),y+.051*c+(e?-.346:n?0:.133)*h,.239+.421*Re(p)),i.left.hand.set(.445-.092*d,1.17-.245*l+(n?.161:0)*f,-.146-.159*d),i.right.controls.set(1,.439,0),i.left.controls.set(.236,.395,0),i.right.clavicle.set(-.08,-.106*d,-.107*Ne(0,m)),i.left.palm.x=-.217,i.right.palm.y=-.127*d,i.props.x=1,Zi(i,p,m+.163*c),i.extra.x=.135+.174*l}const pv=j3([[0,-.432,1.138,.364,.282,.231,.866],[.239,-.276,1.81,.044,1.724,-.112,.937],[.39,-.189,1.882,.226,1.494,-.137,.927],[.47,-.122,1.661,.469,.998,.133,.856],[.56,-.083,1.209,.672,-.036,.589,.764],[.687,-.101,.688,.641,-.501,.888,.636],[.779,-.143,.701,.61,-.496,.841,.667],[1,-.357,.988,.229,-.371,.33,.837]]);function mv(i,t){const e=t.phase,[n,s,o,a,r,c]=pv(e),l=Ot(.318,.613,e);i.root.set(-.029,c,.141*l),i.hips.set(r*.32,.168*l-.035,-.066*l),i.spine.set(r*.416,.189*l,.059*l),i.chest.set(r*.264,.14*l-.122,.052),fn(i.right,-.152,.179+.257*l,-.076,0,.137*zu(e,.409,.147)),fn(i.left,.194,-.194-.171*l,.172,.494*l),i.right.hand.set(n,s,o),i.left.hand.set(.384-l*.068,1.41-.566*l,.113-.191*l),i.right.controls.x=1,i.right.clavicle.z=-.244*Ot(1.341,1.795,s),i.left.palm.z=-.392,i.props.x=1,i.extra.x=.319*l,Zi(i,-.044-.429*Ot(.822,1,e),a),jn(i,.086-.36*l,-.462*r,.115)}function gv(i,t){const e=t.phase,n=t.action==="r",s=Ot(.016,n?.476:.366,e),o=Ot(n?.561:.424,n?.693:.628,e),a=s*(1-Ot(.731,1,e)),r=s*(1-Ot(.847,1,e)),c=Lt(o*gn);i.props.x=n||t.combat?1:0,i.root.set(.021*a,.887+.048*a-.056*c,.031*a),i.hips.set(.018,-.176*a,-.036*r),i.spine.set(-.078*a+.149*c,-.154*a,.107*a),i.chest.set(-.062*r,.123*r,-.02*a),fn(i.right,-.148,-.126,-.282,.084),fn(i.left,.147,.153,.157),n?(i.right.hand.set(-.341+.111*r,1.018+.921*r,.119+.057*r),i.right.clavicle.z=-.192*r,i.left.hand.set(.183+.369*a,1.026+.193*r,.123+.084*a),i.right.controls.x=1,Zi(i,-.58,1.516*r+.046)):(i.right.hand.set(-.304-.225*a,1.036+.157*r,.077-.116*r),i.left.hand.set(.193-.122*r+.163*o,1.113+.24*r,.24+.31*o),i.left.palm.set(-1.175*r,.61*r,-.313*r),i.left.controls.x=.049,Zi(i,-1.88,-.314)),jn(i,.226*a,(n?-.247:.151)*a,.014*r)}function cd(i,t,e){const n=e.viewer?1:e.phase,s=Ot(.065,.392,n),o=Ot(.32,.704,n),a=.015*Lt(t*1.71);i.root.set(-.023,.91+.026*s,.049),i.hips.set(.041,-.149,-.055),i.spine.set(.077*s-.139*o,.127,.111),i.chest.set(-.036,.231,-.081),fn(i.right,-.126,.067,-.106),fn(i.left,.141,-.086,.281),i.right.hand.set(-.266+.191*s,1.028+.271*s+a,.241+.041*s),i.right.controls.set(.37,.872,0),i.right.palm.set(-.892,-.132,.977),i.left.hand.set(.267+.162*o,.995+.343*o+a,.185+.152*o),i.left.palm.set(-.582,-.693,.273),i.left.controls.x=.055,e.viewer&&(i.left.hand.set(.32+.023*o,1.031+.023*o+.005*Lt(t*1.38),.138+.025*o),i.left.palm.set(-.175,-.112,.111),i.left.controls.set(.147,.493,0)),jn(i,.212*o-.119,.294*s-(e.viewer?.34:.423)*o,.042),i.props.set(0,e.viewer?0:Ot(.31,.7,n),0)}function vv(i,t){const e=t.action==="death",n=t.phase;if(e){const s=Ot(.091,.557,n),o=Ot(.386,.835,n);i.root.set(-.046,.886-.394*s-.087*o,-.05*s),i.hips.set(.123*s,.034,.068*s),i.spine.set(.267*s+.311*o,.106,.248*o),i.chest.set(.149*s+.171*o,.096,.102),fn(i.right,-.212,-.45,-.215,1.031*s),i.right.controls.z=.31*s,fn(i.left,.197,.331,.164,.042),i.right.hand.set(-.334,.978-.866*o,.386+.029*o),i.left.hand.set(.297,1.073-.452*s,.31-.088*o),i.props.x=1-Ot(.077,.366,n),jn(i,-.174,.489*o,-.081)}else{const s=Lt(gn*Tc(n,.658));i.root.z-=.125*s,i.root.y-=.113*s,i.hips.x-=.103*s,i.spine.x-=.169*s,i.chest.x-=.127*s,i.chest.y+=.317*s,i.right.hand.set(-.433,1.019+.117*s,.138),i.left.hand.set(.153,1.086+.196*s,.24),jn(i,-.113*s,.113*s,-.174*s)}}function Zu(i,t,e){if(cv(i,t,e),e.viewer)e.pose===1&&Yu(i,t),e.pose===2&&ad(i,t,e),e.pose===3&&cd(i,t,e);else switch(e.action){case"walk":case"run":case"sprint":rd(i,e);break;case"jump":hv(i,e);break;case"land":uv(i,e);break;case"glide":case"flight":ad(i,t,e);break;case"dodge":dv(i,e);break;case"attack1":case"attack2":case"q":fv(i,e);break;case"attack3":mv(i,e);break;case"guard":lv(i,t),ju(e)&&rd(i,e);break;case"e":case"r":gv(i,e);break;case"victory":cd(i,t,e);break;case"hit":case"death":vv(i,e);break}if(!e.viewer&&e.airborne&&e.action!=="glide"&&e.action!=="flight"&&e.action!=="death"&&e.action!=="victory"){const n=Lt(t*4.79),s=ci(e.speed/11.5);i.props.y=1,i.props.z=ci(.5+.086*e.turn+.276*Lt(e.moveAngle??0))-.5,i.root.y+=.063+.021*n;for(const o of i.limbs)o.foot.set(o.s*(.134+.063*s),Ne(.201,i.root.y-.672+.069*o.s+.097*s+.047*n),-.188-.302*s-.197*o.s+.069*n),o.toe.set(.82+.169*o.s+.068*n,.179*o.s,-.112*o.s);i.extra.x=Ne(.241,i.extra.x)}i.props.x>.12&&(i.right.controls.x=1)}const Fs=()=>new bi,Ja=(i,t,e)=>Os(e,Ne(t,i)),dc=(i,t)=>i<=-t?0:i>=t?i:(t+i)*(t+i)/(4*t);class yo{p=Yt();q=Fs();set(t,e){this.p.copy(t.position),this.q.copy(t.quaternion),e&&(this.p.applyQuaternion(e.q).add(e.p),this.q.premultiply(e.q))}}class ld{upper=new yo;lower=new yo;tip=new yo;knee=Yt();axis=Yt();pole=Yt();bind=Yt();scratch=Yt();inv=Fs();align(t,e,n,s,o){this.inv.copy(s.q).invert(),this.bind.copy(e.rest).normalize(),this.scratch.copy(o).applyQuaternion(this.inv).normalize(),t.quaternion.setFromUnitVectors(this.bind,this.scratch),n.set(t,s)}solve(t,e,n,s,o,a=!1){const r=n.rest.length(),c=s.rest.length();this.upper.set(e,t);const l=this.axis.copy(o).sub(this.upper.p),h=l.length(),d=r+c-.0034,f=Ja(a?h-dc(h-d,.034):h,ps(r-c)+.001,r+c-36e-5);l.normalize();const u=this.pole.addScaledVector(l,-this.pole.dot(l)).normalize(),m=(r*r-c*c+f*f)/(2*f),g=Zl(Ne(1e-5,r*r-m*m)),v=this.knee.copy(l).multiplyScalar(m).addScaledVector(u,g);this.align(e,n,this.upper,t,v),this.align(n,s,this.lower,this.upper,l.multiplyScalar(f).sub(v)),this.tip.set(s,this.lower)}}class Gi{x=0;v=0;follow(t,e,n,s=.78){if(n>=.28)return this.x=t,this.v=0,this.x;const o=Ne(1,Math.ceil(n*85)),a=n/o;for(let r=0;r<o;r++)this.v+=((t-this.x)*e*e-2*e*s*this.v)*a,this.x+=this.v*a;return this.x}min(t){this.x<t&&(this.x=t,this.v=Ne(0,this.v))}}function yl(i,t,e){const n=i.angleTo(t);n<1e-5||n<=.68*e?i.copy(t):e>0&&i.slerp(t,1-dc(n-e,.32*e)/n)}class yv{constructor(t){this.limb=t}limb;upper=Fs();lower=Fs();arm=new ld;leg=new ld;clavicle=new yo;train=new Gi;middle=new Gi;hem=new Gi;twist=new Gi;wave=new Gi}class xv{r;last=new Ka;source=new Ka;target=new Ka;previous="";phase=0;elapsed=0;blend=.12;hip=new yo;spine=new yo;chest=new yo;halves;front=new Gi;waist=new Gi;visibility=new Gi;fan=new Gi;rotation=Fs();wrist=Fs();held=Fs();axis=Yt(1,0,0);secondary=Fs();v=Yt();euler=new di(0,0,0,"YXZ");aim=Yt();up=Yt();cross=Yt();basis=new jt;ready=!1;bank=new Gi;flapPhase=0;propScale=0;wingScale=0;constructor(t){this.r=t,this.halves=t.sides.map(e=>new yv(e))}choose(t,e,n){Zu(this.target,e,n);const s=n.action==="walk"||n.action==="run"||n.action==="sprint",o=s?"gait":ju(n)?"guardWalk":n.action,a=n.combat&&!n.action.startsWith("attack")&&n.action!=="q"&&n.action!=="r",r=n.viewer?"pose"+n.pose:o+(a?"ready":"")+(n.airborne?"air":""),c=(n.action.startsWith("attack")||n.action==="hit")&&n.phase+.25<this.phase;if((r!==this.previous||c)&&(this.blend=n.viewer?.292:n.action==="death"?.117:n.action==="flight"?.186:n.action==="land"?.072:n.action==="hit"?.066:n.action==="idle"?.159:s?.149:n.action==="dodge"?.139:n.action.startsWith("attack")||n.action==="q"?.146:.094,this.elapsed=this.ready?0:this.blend,this.source.copy(this.last),this.previous=r),this.elapsed+=t,this.last.copy(this.target),this.elapsed<this.blend){const l=1-Ot(0,this.blend,this.elapsed);this.last.mix(this.source,l);for(let h=0;h<2;h++){const d=this.last.limbs[h],f=this.target.limbs[h].hand.distanceTo(this.source.limbs[h].hand),u=4*l*(1-l)*Ot(.355,.759,f);d.foot.y=Ne(d.foot.y,$u(d.toe.x)),d.hand.x+=d.s*.104*u,d.hand.z+=.254*u}}return this.phase=n.phase,this.last}ground(t){const e=this.r,n=e.pelvis;n.rotation.set(t.hips.x,t.hips.y,t.hips.z),n.position.copy(t.root),this.hip.set(n);for(let s=0;s<2;s++){const o=this.halves[s],{thigh:a,shin:r,foot:c}=o.limb,l=t.limbs[s].foot,h=this.v.copy(a.rest).applyQuaternion(this.hip.q).add(n.position),d=r.rest.length()+c.rest.length()-.0023,f=(h.x-l.x)**2+(h.z-l.z)**2,u=l.y+Zl(Ne(.01,d*d-f));n.position.y-=dc(h.y-u,.019)}this.hip.set(n),e.spine.rotation.set(t.spine.x,t.spine.y,t.spine.z),this.spine.set(e.spine,this.hip),e.chest.rotation.set(t.chest.x,t.chest.y,t.chest.z),this.chest.set(e.chest,this.spine),e.neck.rotation.set(t.neck.x,t.neck.y,t.neck.z),e.cranium.rotation.set(t.head.x,t.head.y,t.head.z);for(let s=0;s<2;s++){const{leg:o,limb:a}=this.halves[s],{thigh:r,shin:c,foot:l}=a,h=t.limbs[s];o.pole.set(.129*a.s+h.controls.z,.139,1),o.solve(this.hip,r,c,l,h.foot);const d=h.toe;this.rotation.setFromEuler(this.euler.set(d.x,d.y,d.z)),l.quaternion.copy(o.lower.q).invert().multiply(this.rotation),a.toe.rotation.x=-.235*Ot(.143,.628,d.x)*Ot(.301,.192,h.foot.y)}}arms(t,e,n){const s=n.action==="q"||n.action.startsWith("attack")?Ot(.19,.35,n.phase)*(1-Ot(.6,.762,n.phase)):0;for(let o=0;o<2;o++){const{arm:a,limb:r,clavicle:c}=this.halves[o],l=t.limbs[o];r.clavicle.rotation.set(l.clavicle.x,l.clavicle.y,l.clavicle.z),c.set(r.clavicle,this.chest);const h=l.controls.y;if(a.pole.set(r.s*h,-.419,-.854+.318*h).applyQuaternion(this.chest.q),t.extra.z>1e-4){const g=this.v.copy(r.arm.rest).applyQuaternion(c.q).add(c.p).sub(l.hand).normalize();this.up.set(r.s*(.169+.162*ps(g.x)),g.z,-g.y).normalize(),a.pole.lerp(this.up,t.extra.z)}a.solve(c,r.arm,r.forearm,r.hand,l.hand,!0);const d=this.halves[o];yl(d.upper,a.upper.q,e*(20+18*s)),yl(d.lower,a.lower.q,e*(26+19*s));const f=this.up.copy(r.forearm.rest).normalize().applyQuaternion(d.upper),u=this.v.copy(r.hand.rest).normalize().applyQuaternion(d.lower);if(f.dot(u)<-.77){const g=dc(f.angleTo(u)-2.56,.125);if(g>0){const v=this.cross.crossVectors(u,f).normalize();v.lengthSq()>.5&&d.lower.premultiply(this.rotation.setFromAxisAngle(v,g))}}r.arm.quaternion.copy(c.q).invert().multiply(d.upper),a.upper.set(r.arm,c),r.forearm.quaternion.copy(a.upper.q).invert().multiply(d.lower),a.lower.set(r.forearm,a.upper);const m=l.controls.x;if(r.hand.rotation.set(l.palm.x,l.palm.y,l.palm.z),r.s<0&&t.props.x>.002){const g=this.aim.copy(t.prop).normalize(),v=this.v.copy(g).applyQuaternion(this.rotation.copy(a.lower.q).invert()),p=-.984*v.y,y=Jh(v.x,Ne(.339,v.z));this.secondary.setFromEuler(this.euler.set(p,y,-.133*v.x)),r.hand.quaternion.slerp(this.secondary,Os(.938,t.props.x))}if(r.s<0&&(this.ready?(this.wrist.rotateTowards(r.hand.quaternion,e*17.2),r.hand.quaternion.copy(this.wrist)):this.wrist.copy(r.hand.quaternion)),r.s<0&&t.props.x>.002){a.tip.set(r.hand,a.lower);const g=this.aim,v=this.cross.set(1,0,0).applyQuaternion(a.tip.q);v.addScaledVector(g,-v.dot(g));const p=Ot(.019,.31,v.lengthSq());v.normalize();const y=this.axis;(!this.ready||this.propScale<.11)&&y.copy(v),y.addScaledVector(g,-y.dot(g)),y.lengthSq()<1e-4&&y.set(ps(g.x)<.74?1:0,ps(g.x)<.74?0:1,0).addScaledVector(g,-y.dot(g)),y.normalize(),v.dot(y)<0&&v.negate(),y.lerp(v,p*(1-Math.exp(-e*21))).normalize(),this.up.crossVectors(g,y).normalize(),this.basis.makeBasis(y,this.up,g),this.rotation.setFromRotationMatrix(this.basis).normalize(),!this.ready||this.propScale<.11?this.held.copy(this.rotation):yl(this.held,this.rotation,e*(34+10*s)),this.r.grip.quaternion.copy(a.tip.q).invert().multiply(this.held)}for(let g=0;g<5;g++){const v=r.fingers[g],p=m;if(g===4)v.first.rotation.set(-.13+.33*p,.19*r.s,-.091*r.s+.14*r.s*p),v.second.rotation.set(.129+.631*p,0,.028*r.s);else{const y=m*(1+.029*g);v.first.rotation.set((g-1.421)*(.072-.055*p),.031*r.s,-r.s*(.065+1.217*y)),v.second.rotation.set(.024,0,-r.s*(.074+1.497*y))}}}}secondaryMotion(t,e,n,s){const o=this.r,a=this.hip.p.y,r=Ja(n.turn,-5,5),c=s.hips.y+s.chest.y+s.spine.y,l=this.wingScale;let h=0;const d=ci(n.speed/8.1),f=(n.action==="flight"||!!(n.airborne&&n.action!=="glide"))&&!n.viewer,u=n.action==="glide"&&!n.viewer,m=f?4.79:u?2.41:1.427;this.flapPhase+=m*Os(.25,t);const g=this.bank.follow(r*.047+s.props.z*.541,8,t);for(const _ of this.halves){const{leg:x,limb:w}=_,S=w.s,A=this.v.copy(x.lower.p).sub(x.upper.p).applyQuaternion(this.rotation.copy(this.hip.q).invert()).normalize(),T=Jh(A.z,-A.y);h=Ne(h,T);const b=Ne(0,-T),M=Zl(Ne(0,.856-a)*1.88),E=Ja(.036+s.extra.x+d*.138+.6*b,0,1.316),R=.049*Lt(e*2.423+S)+.021*Re(e*3.117),L=Ja(Ne(M,b-.198),0,1.39);_.train.follow(Ne(L,E)+R*.34,17,t),_.train.min(L*.855);const D=_.middle.follow(.082+.63*E+R-.351*_.train.x,11.3,t,.693),N=_.hem.follow(.31*E+.127*Lt(e*2.85-1+S*.457)-.343*D,8.7,t,.63),B=_.twist.follow(.032*r+.082*c-.05*Lt(e*1.718),8.7,t),G=_.wave.follow(.036*d+.042*ps(r)/5+.022*Re(e*2.189+S),10,t);w.tail.rotation.set(_.train.x,B*.38,S*G),w.middle.rotation.set(D,B*.62,S*G*.469),w.ends.rotation.set(N,B*.71,S*.061*Lt(e*2.34-.836*S));const k=this.flapPhase,j=f?.413:u?.157:.096,Y=Lt(k)*j,q=1-l,it=f&&n.speed>1?.42:u?.51:.021,st=.077+.069*Re(k)-.131*d;w.plume.scale.setScalar(Ne(1e-4,l)),w.plume.rotation.set(-it*.755,S*(.113+.179*d+q*.625),S*(Y+q*.839)-g*.32),w.pinion.rotation.set(.117*st,S*(.043+.061*d),S*(-.043+Lt(k-.72)*j*.485-q*.516)),w.quill.rotation.set(.084*Re(k-.64),S*st,S*(.037+Lt(k-1.143)*j*.488)),w.fan.rotation.set(.041*Re(k-1),S*d*.09,S*.122*Lt(k-1.384))}const v=Os(1.454,Ne(0,h-.066));this.front.follow(v+.037*Lt(e*2.141),21,t),this.front.min(v-.046);const p=this.waist.follow(.019*r+.027*c+.023*Lt(e*1.74),12.4,t);o.mantle.rotation.set(-this.front.x,p,.117*p),o.pendant.rotation.set(-.152*this.front.x,0,p*1.83),o.grip.scale.setScalar(Ne(1e-4,this.propScale));const y=Ot(.027,.952,this.propScale);o.bloom.scale.set(1,1,.091+.909*y)}update(t,e,n){const s=this.choose(t,e,n),o=this.ready?t:.32;this.wingScale=ci(this.fan.follow(s.props.y,18,o,.752)),this.propScale=ci(this.visibility.follow(s.props.x,51,o,.841)),this.ground(s),this.arms(s,o,n),this.secondaryMotion(o,e,n,s),this.ready=!0}}class _v extends re{rig;updateMatrixWorld(t){super.updateMatrixWorld(t),this.rig?.update()}}class Mv{root=new _v;head;shoulders;rig;palette=sv();skeleton;topology=[];close=!0;anim;aura;prop=new re;plumes=new re;constructor(t){const e=new K3,n=ev(e);this.rig=n,this.head=n.head,this.shoulders=n.shoulders,this.root.add(n.pelvis,this.prop,this.plumes),n.pelvis.updateWorldMatrix(!0,!0),this.skeleton=new sa(e.bones),this.root.rig=this.skeleton,this.topology=Q3([this.root,this.prop,this.plumes],this.palette,this.skeleton),this.aura=new av(this.palette,this.prop),this.prop.visible=this.plumes.visible=!1,this.anim=new xv(n),this.setLook(t)}get throat(){return this.palette.skin}setDetail(t){if(this.close!==t){this.close=t;for(const{mesh:e,near:n,far:s}of this.topology)e.geometry=t?n:s}}setLook(t){const e=this.palette.cloth,n=this.throat;e.color.set(t.cloth),e.color.r*=1.19,e.color.g*=1.08,e.color.b*=.94,n.color.set(t.skin),Gu(n,n.color,!0),n.color.r*=.792,n.color.g*=.814,n.color.b*=.805}update(t,e,n){this.anim.update(t,e,n),this.aura.update(n,e,this.rig.bloom),this.prop.visible=this.anim.propScale>.026,this.plumes.visible=this.anim.wingScale>.042}dispose(){for(const{near:t,far:e}of this.topology)t.dispose(),e.dispose();this.root.rig=void 0,this.skeleton.dispose(),this.aura.dispose(),ov(this.palette),this.root.removeFromParent()}}const hd=.148,bv=627,wv=455,_i=17,Wn=47.25,dn=(i,t,e)=>i+(t-i)*e,uc=i=>Math.min(1,Math.max(0,i)),Oe=(i,t,e)=>{const n=uc((e-i)/(t-i));return n*n*(3-2*n)},Ci=(i,t)=>Math.exp(-i*i/(t*t)),ve=(i,t,e,n)=>Math.exp(-i*i/(e*e)-t*t/(n*n));function Mr(i,t=1){const e=i.length-1,n=i.map((a,r)=>r===e?0:i[r+1][0]-a[0]),s=i.map((a,r)=>r===e?0:(i[r+1][t]-a[t])/n[r]),o=s.map((a,r)=>{if(!r)return a;const c=s[r-1];if(r===e)return c;if(a*c<=0)return 0;const l=2*n[r]+n[r-1],h=n[r]+2*n[r-1];return(l+h)/(l/c+h/a)});return a=>{if(a<=i[0][0])return i[0][t];if(a>=i[e][0])return i[e][t];let r=0,c=e;for(;r+1<c;){const f=r+c>>1;a<i[f][0]?c=f:r=f}const l=n[r],h=(a-i[r][0])/l,d=1-h;return dn(i[r][t],i[c][t],h*h*(3-2*h))+h*d*l*(o[r]*d-o[c]*h)}}const Sv=[[-115,.08,71,71.1,70.9],[-114.97,1.2,70.975,72.25,69.1],[-114.8,3.19,70.83,74.14,65.89],[-114,7.1,70.1,77.65,59.8],[-112,12.4,70,81.2,54],[-108,20.1,67,84.4,36],[-103,27.1,62,86.2,22],[-97,34.85,55,86.7,8],[-91,40.4,46,86.2,-2],[-86,45,37,85.4,-9],[-80,49.8,24,86.4,-14],[-76,52.6,16,87.8,-21],[-72,55,9.5,88.8,-30],[-65,58.3,4,90,-45],[-56,61.9,1,91,-64],[-46,65.5,0,91.1,-82],[-35,68.7,0,90,-94],[-24,71.8,0,87.4,-101],[-12,74.4,0,83.5,-104],[0,75.6,-.6,81.7,-105],[13,75.1,-1.4,85.3,-106],[25,75.6,-2.2,86.1,-106],[41,76,-3.7,85.9,-104],[56,74,-5.9,83.6,-99],[69,70,-8.5,78.7,-94],[82,62,-10.1,69.1,-86],[93,53,-12.7,55.5,-75],[102,42,-14.4,37.5,-61],[109,28,-15.6,18.8,-46],[112,15,-16,1,-33],[113,.02,-16,-15.98,-16.02]],[A0,Ev,Tv,Av]=[1,2,3,4].map(i=>Mr(Sv,i)),Ku=[[-59,0,8],[-55,1.4,6.6],[-52,4.9,5.6],[-50,8.6,6],[-48,12,7.16],[-46,14.7,8.24],[-43,16.1,9.28],[-40,16.3,9.6],[-36,14.6,9.25],[-28,11.3,8.9],[-19,9.2,9.2],[-9,6.7,10.2],[1,4.9,11.3],[9,2.6,11.8],[23,0,14]],Rv=Mr(Ku),Cv=Mr(Ku,2),Pv=Mr([[0,-72.25],[2,-72.33],[6.5,-71.98],[12,-71.9],[18,-72.06],[22,-71.5],[24.3,-71.05],[27,-71.4]]);function Lv(i,t,e){const n=A0(t),s=i/n,o=e<0?e:Math.pow(Math.max(0,1-Math.pow(Math.min(1,s),2.38)),.5),a=Ev(t),r=e<0?a+(a-Av(t))*o:a+(Tv(t)-a)*o;if(e<=0)return r;let c=r;if(c+=2.05*ve(i-23,t-15,20,10)-3.4*ve(i-55,t-5,14,22)-6.85*ve(i-29,t+.7,20,11)+.86*ve(i-10,t-9,9,9)+2.92*ve(i-36,t+22,19,14)-2.4*ve(i-44,t+53,20,18)+1*ve(i,t+96,17,11)-3.6*ve(i-32,t+79,15,23)-1.3*ve(i-40,t+87,18,14)-1.9*ve(i-17,t+99,17,14),i<34&&t>-65&&t<26){const l=-48.4-.08*(i-9)+.18*(i-8.35)**2;c+=Rv(t)*Ci(i,Cv(t))+8.1*ve(i-11.4,t+44.2,5.1,6.45)+1.6*ve(i-9,t+37,6.2,8)-1.5*ve(i-16.2,t+45.6,2.2,5.55)-.9*ve(i-13,t+50,3.7,1.85)-4.55*ve(i-8,t-l,3,2.2)+.98*ve(i-6.1,t+43,5.6,4.3)+.42*ve(i,t+46,2.4,4)}if(t<-47&&t>-108&&i<49){const l=t-Pv(i),h=Ci(i-6,4),d=1-Oe(13,25,i),f=6.7*d+.9*h,u=d*(4.6*Ci(l-3,4.8)+4.95*Ci(l+5.6,4.45)-2.14*Ci(l,.94)+.98*Ci(l-f,1.65));c+=u*(1-.23*Oe(5,19,i))+.56*ve(i,l-1.5,4.5,1.8)-2.5*ve(i-23.8,t+71.4,4.4,3.75)-1.45*ve(i,t+84.7,15,4.8)+.81*ve(i-3.9,t+60,2.1,6.8)-.54*ve(i,t+59.7,2.9,6.25)-1.55*ve(i-20,t+65.7,10,16)-1.2*ve(i-29,t+72.2,10,7)}return dn(r,c,Oe(0,.41,e))}const Ju=[[0,-5.4,-5.4],[.06,-4.2,-5.3],[.14,-2,-5.38],[.21,-.59,-5.86],[.34,1.36,-6.24],[.49,2.06,-6.13],[.63,2.05,-5.7],[.76,1.4,-4.88],[.87,.19,-3.75],[.94,-.86,-2.82],[1,-1.8,-1.8]],dd=Mr(Ju),ud=Mr(Ju,2);function ea(i,t,e=0){const n=t?dd(i):ud(i);return dn(n,ud(i)*.81+dd(i)*.19-.52*Math.sin(i*Math.PI),e)}const Dv=32.06,Iv=-.63;function fc(i,t){const e=i-Dv;return 68.42+9.33*Math.sqrt(Math.max(.03,1-(e/17.68)**2-((t+2.34)/15.4)**2))-.245*e+1.03*ve(e,t-Iv,5.55,5.55)}function xl(i,t,e=0){const n=dn(_i,Wn,i),s=ea(i,t,e);return[n,s,fc(n,s)+.26]}function Uv(i,t,e,n,s){const o=uc((i-_i)/(Wn-_i)),a=Math.max(_i-i,0,i-Wn),r=ea(o,n,s),c=Math.abs(r-t),l=uc(Math.sin(Math.PI*o));if(c>18||a>12)return e;const h=n?11:9.5,d=(1-Oe(0,10,a))*(1-Oe(.15,h+3*l,c)),f=fc(dn(_i,Wn,o),r),u=Math.max(f-2.5,fc(dn(_i,Wn,o),t)),m=n?1.25*Ci(c-1.4,2.5)-1.07*Ci(c-(4.1+3*s),.74)*(1-.85*s)+.52*Ci(c-6.5,1.9):.77*Ci(c-1.5,1.6)-.55*Ci(c-4.85,1.26),g=.28+Oe(0,.82,c)*(.26+m*(.32+.68*l));return dn(e,u+g,d)}function Qu(i,t,e,n){const s=ve(i-32,t+2,29,15)*Oe(0,14,i)*Oe(45,66,e);return[n*(i-32)*s*.105,(t+2)*s*.207,.33*s]}function Fv(i,t,e,n){const s=ve(i-37,t+78,26,23)*Oe(0,26,i),o=ve(i,t+36,11,21)*Oe(59,83,e);return[[n*4.4*s,-.9*s,1.8*s],Qu(i,t,e,n),[n*i*o*.175,1.6*o,3.5*o]]}class R0{points=[];tex=[];indices=[];adjusts=[[],[],[],[],[]];node(t,e,n,s,o=1){const a=this.points.length/3,[r,c,l]=e;this.points.push(r*t,c,l),this.tex.push(s[0],s[1]),this.adjusts[0].push((n[0]-r)*t,n[1]-c,n[2]-l);const h=Fv(r,c,l,t);for(let d=0;d<3;d++){const[f,u,m]=h[d];this.adjusts[d+1].push(f*o,u*o,m*o)}if(e===n)this.adjusts[4].push(0,0,0);else{const d=Qu(...n,t);for(let f=0;f<3;f++)this.adjusts[4].push((d[f]-h[1][f])*o)}return a}quad(t,e,n,s,o){o?this.indices.push(t,n,e,e,n,s):this.indices.push(t,e,n,e,s,n)}finish(){const t=new Me;return t.setAttribute("position",new Kt(this.points,3)),t.setAttribute("uv",new Kt(this.tex,2)),t.setIndex(this.indices),t.computeVertexNormals(),t.morphTargetsRelative=!0,t.morphAttributes.position=this.adjusts.map((e,n)=>{const s=new Kt(e,3);return s.name=["blink","jaw","eyes","nose","blinkEyes"][n],s}),t}}const fo=[...Array.from({length:22},(i,t)=>t*_i/22),...Array.from({length:41},(i,t)=>dn(_i,Wn,t/40)),...Array.from({length:24},(i,t)=>75.6*Math.sin(dn(Math.asin(Wn/75.6),Math.PI*.5,(t+1)/24))),...Array.from({length:20},(i,t)=>75.6*Math.sin(dn(Math.PI*.5,Math.PI,(t+1)/20)))],Qa=62,Jl=86;function kv(i,t){const e=A0(t),n=fo[i]/75.6;if(i>Jl)return n*e;const s=1-Oe(13,36,Math.abs(t));return dn(n*e,i<=Qa?fo[i]:Wn+(fo[i]-Wn)*(e-Wn)/(75.6-Wn),s)}function fd(i=!1){const t=new R0,e=new Map,n=(x,w)=>[(bv+x/hd)/1254,1-(wv-w/hd)/1254];for(const x of[1,-1])for(const w of[!0,!1]){const S=w?[...Array.from({length:22},(T,b)=>b/22),...Array.from({length:28},(T,b)=>1+b*2.5),76,84,91,97,102,106,109,111,112,112.6,113]:[...Array.from({length:22},(T,b)=>b/22),...Array.from({length:19},(T,b)=>1+1.9*b),...Array.from({length:78},(T,b)=>36.6+b*.65),88.35,89.5,...i?[91,93,95,97]:[90,90.6,91.2,91.8,92.4,93,93.6,94.2,94.8,95.4,95.94,96.31,96.63,96.82,96.94,96.99,97]];let A=[];for(let T=0;T<S.length;T++){const b=S[T]>=(w?96:97);if(i&&!b&&T%4&&T!==22&&T!==14&&T!==10&&T!==1)continue;const M=[];for(let E=0;E<fo.length;E++){let R=function(pt){const lt=ea(D,w,pt)*G,$=S[T]<1?dn(lt,w?18:-19,S[T]):w?Math.min(113,17+S[T]):-Math.min(115,18+S[T]),Q=kv(E,$),gt=Math.sqrt(Math.max(0,1-(Q/A0($))**2))*(B?1:-1),Ct=Lv(Q,$,gt),bt=B&&Math.abs($)<26?Uv(Q,$,Ct,w,pt):Ct;return[Q,$,bt]};if(i&&E%4&&(E<22||E>Qa)&&E!==22&&E!==Qa&&E!==Jl&&E!==fo.length-1)continue;const L=fo[E],D=uc((L-_i)/(Wn-_i)),N=Math.max(0,_i-L,L-Wn),B=E<=Jl,G=B?1-Oe(0,14,N):0,k=R(0),j=S[T]<1?R(1):k,Y=n(k[0]*x,k[1]),it=T===0&&(E<=22||E>=Qa)||E===0||E===fo.length-1?k.map((pt,lt)=>Math.round(pt*(lt===0?x:1)*1e4)).join("/"):null;let st=it==null?void 0:e.get(it);if(st==null&&(st=t.node(x,k,j,Y),it!=null&&e.set(it,st)),M.push(st),E&&T){const pt=M.length-1;t.quad(A[pt-1],A[pt],M[pt-1],st,w===x<0)}}if(A=M,S[T]>=(w?96:97))break}}const s=t.finish(),o=s.getAttribute("normal").array,a=o.slice(),r=s.getAttribute("position"),c=r.array.slice(),l=new Float32Array(c.length);for(let x=0;x<c.length;x+=3){const w=c[x],S=Math.abs(w),A=c[x+1],T=c[x+2],b=Oe(37,62,T)*Oe(-107,-88,A)*(1-Oe(-27,-14,A));if(!b)continue;const M=ve(S-22.9,A+72.8,12.4,13.7),E=ve(S-35,A+40,20,18),R=ve(S,A+73,24,13);l[x]=Math.sign(w)*b*Oe(0,17,S)*(M*1.75+.74*E),l[x+1]=b*(2.87*M+E*1.46-.21*R),l[x+2]=b*(-1.035*M+E*1.09+.37*R)}const h=new xe(l,3);h.name="relief";const d=s.morphAttributes.position;d.splice(4,0,h);const f=d.slice(0,-1).map(x=>{const w=x.array;for(let S=0;S<w.length;S++)r.array[S]=c[S]+w[S];return s.computeVertexNormals(),new xe(Float32Array.from(o,(S,A)=>S-a[A]),3)}),u=d[0].array,m=d[2].array,g=d[5].array;function v(x){for(let w=0;w<c.length;w++)r.array[w]=c[w]+u[w]+x*(m[w]+g[w]);return s.computeVertexNormals(),o.slice()}const p=v(1),y=v(-1),_=new Float32Array(p.length);for(let x=0;x<p.length;x+=3)if(!(!u[x]&&!u[x+1]&&!u[x+2]))for(let w=x;w<x+3;w++)_[w]=(p[w]-y[w])*.5-f[2].array[w];return f.push(new xe(_,3)),s.morphAttributes.normal=f,r.array.set(c),o.set(a),s}function Nv(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},a={},r=i[0].morphTargetsRelative,c=new Me;let l=0;for(let h=0;h<i.length;++h){const d=i[h];let f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in d.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;o[u]===void 0&&(o[u]=[]),o[u].push(d.attributes[u]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(r!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in d.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[u]===void 0&&(a[u]=[]),a[u].push(d.morphAttributes[u])}if(t){let u;if(e)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(e){let h=0;const d=[];for(let f=0;f<i.length;++f){const u=i[f].index;for(let m=0;m<u.count;++m)d.push(u.getX(m)+h);h+=i[f].attributes.position.count}c.setIndex(d)}for(const h in o){const d=pd(o[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(const h in a){const d=a[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<d;++f){const u=[];for(let g=0;g<a[h].length;++g)u.push(a[h][g][f]);const m=pd(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function pd(i){let t,e,n,s=-1,o=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*e}const a=new t(o),r=new xe(a,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const d=c/e;for(let f=0,u=h.count;f<u;f++)for(let m=0;m<e;m++){const g=h.getComponent(f,m);r.setComponent(f+d,m,g)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(r.gpuType=s),r}function Bv(){const i=new R0;for(const t of[1,-1])for(let e=0;e<=14;e++){const n=e/14;for(let s=0;s<=40;s++){const o=s/40,a=dn(_i,Wn,o),r=l=>{const h=dn(ea(o,!1,l),ea(o,!0,l),n);return[a,h,fc(a,h)+.24-.24*Oe(0,.2,Math.min(n,1-n,o,1-o))]},c=i.node(t,r(0),r(1),[o,n]);s&&e&&i.quad(c-42,c-41,c-1,c,t===-1)}}return i.finish()}function zv(){const i=new R0;let t=931;const e=()=>(t=t*1664525+1013904223>>>0,t/4294967296);for(const n of[1,-1])for(const s of[!0,!1]){const o=s?57:34;for(let a=0;a<o;a++){const r=.135+.843*(a+e())/o,c=Math.sin((a+2)*.98),l=(s?6.36:2.46)*(.56+e()*.46)*(.25+Math.sin(r*Math.PI*.83))*(s?1.08:1),h=s?(r-.13)*1.012+c*.155+e()*.12:(r-.34)*.86+c*.171+e()*.095,d=.84+e()*.58,f=e()*(s?.46:.25);for(let u=0;u<=6;u++){let m=function(y,_){const[x,w,S]=xl(r,s,y),A=h*l*g,T=s?1:-1;return s?[x+A+_*v*(1+g),w+T*(.4+f+g*l*(g*d*.66-.195)-y*g*l*.8*(s?1:-.22))-_*v*h,S+l*g*(1.1-g*.5)-.24*A+.63+T*_*v*.18]:[x+A+_*v*(1+g),w-(.65+f+g*l*(.38+g*d*.38))-_*v*h,S+l*g*(.82-g*.25)-.24*A+.81]};const g=u/6,v=(s?.036:.028)+Math.pow(1-g,1.25)*((s?.132:.081)+(s?.15:.018)*e()),p=i.node(n,m(0,-1),m(1,-1),[r,s?g:-.04-g]);i.node(n,m(0,1),m(1,1),[r,s?g:-.04-g]),u&&i.quad(p-2,p-1,p,p+1,!1)}}if(s)for(let a=0;a<=40;a++){const r=a/40,c=xl(r,!0),l=xl(r,!0,1),h=(.15+Math.sin(Math.PI*r*.8))*Oe(0,.22,r),d=i.node(n,[c[0],c[1]-.22*h,c[2]+.16],[l[0],l[1]-.24*h,l[2]+.16],[r,0]);i.node(n,[c[0],c[1]+.6*h,c[2]+1.28*h],[l[0],l[1]+.69*h,l[2]+1.49*h],[r,0]),a&&i.quad(d-2,d-1,d,d+1,!0)}}return i.finish()}function Ov(){const i=[],t=[],e=[];for(const a of[1,-1]){const r=i.length/3;for(let c=0;c<=36;c++)for(let l=0;l<72;l++){const h=l/72*Math.PI*2,d=c/36,f=Math.cos(h)*d,u=Math.sin(h)*d,m=(G,k,j,Y)=>Math.exp(-((f-G)**2/j**2+(u-k)**2/Y**2)),g=Math.exp(-((d-.884)**2)/.009)*(.55+.45*Oe(-.75,-.36,u)),v=m(-.215,-.14,.17,.15),p=m(-.06,-.077,.349,.294),y=m(-.035,-.743,.298,.256),_=m(.319-.146*u-.66*u*u,.085,.134,.476),x=m(.104-.94*u,.322,.147,.279),w=m(-.37,.108+.18*f,.312,.081),S=Math.exp(-((d-.706)**2)/.012)*Oe(-.62,-.17,u),A=m(-.53,-.151,.188,.19),T=m(-.297,-.392,.206,.126),b=m(.023,-.421,.243,.099),M=g*2.83+_*2.66+x*1.58+w*1.83+b*1.87-2.91*p-1.49*v+1.98*y+2.51*A-1.33*S,E=f*(13.4+u*3.9),R=Oe(-1,-.56,f),L=dn(71.85,80.2+E*.368+u*2.63,R)+.88*M-1.5*T,D=u*28.5-15.9,N=-.57-E*1.137+M*.23+.82*A+1.16*T;i.push(L*a,D,N);const B=1-.263*p-.263*v+.089*g-.127*(1-d)-.196*S-.16*T+.062*_;if(e.push(B,B*(.627+.324*d-.075*S),B*(.669+.253*d)),c){const G=r+(c-1)*72+l,k=r+(c-1)*72+(l+1)%72;a>0?t.push(G,G+72,k,k,G+72,k+72):t.push(G,k,G+72,k,k+72,G+72)}}for(let c=1;c<=6;c++)for(let l=0;l<72;l++){const h=r+2592+l,d=r+(36+c-1)*72+l,f=d+(l===71?-71:1),u=.5+.5*Math.cos(Math.PI*c/6);i.push((dn(73,i[h*3]*a,u)-Math.sin(Math.PI*c/6)*4.4)*a,dn(-14,i[h*3+1],u),dn(-11,i[h*3+2],u)-2.3*Math.sin(Math.PI*c/6)),e.push(.84,.72,.7),a>0?t.push(d,d+72,f,f,d+72,f+72):t.push(d,f,d+72,f,f+72,d+72)}}const o=new Me;return o.setAttribute("position",new Kt(i,3)),o.setAttribute("color",new Kt(e,3)),o.setIndex(t),o.computeVertexNormals(),o}function Gv(){const i=new ts({color:16763507,metalness:.86,roughness:.245,envMapIntensity:1.48}),t=new ra({color:1146013,metalness:.42,roughness:.13,envMapIntensity:2,clearcoat:1,flatShading:!0,emissive:224124,emissiveIntensity:.32}),e=[];for(const n of[-1,1]){let s=function(h,d,f,u){r.push(new M0(u,10,7).translate(h,d,f))},o=function(h,d){const f=h.map(m=>m.index?m.toNonIndexed():m),u=Nv(f);for(const m of new Set([...f,...h]))m.dispose();a.add(new ae(u,d))};const a=new re;a.position.set(n*79.94,-37.4,1.34);const r=[],c=[];s(0,0,0,1.92),r.push(new b0(2.35,.56,6,14).rotateY(n*.46).translate(0,-3.6,0));const l=(h,d,f=.42)=>{const u=new I(...h),m=new I(...d),g=u.clone().lerp(m,.5),v=new v0(f*.8,f,u.distanceTo(m),6);v.applyQuaternion(new bi().setFromUnitVectors(new I(0,1,0),m.sub(u).normalize())),r.push(v.translate(g.x,g.y,g.z))};for(const h of[-1,1])l([0,-5.8,0],[4.65*h,-13,.22]),l([4.65*h,-13,.22],[0,-22,0]),l([0,-14,.22],[5.7*h,-13,.22],.34),s(5.7*h,-13,.22,.68),l([1.8*h,-24,0],[0,-35.5,.8],.28);l([0,-5,0],[0,-25,0],.36),s(0,-22,0,.84),s(0,-36,0,.82),c.push(new ta(1).scale(2.6,5.2,2.2).translate(0,-13.3,1.1)),c.push(new ta(1).scale(1.82,4.98,1.7).translate(0,-27.35,.2)),o(r,i),o(c,t),e.push(a)}return e}const Vv=""+new URL("lucia-xZfhNiX9.png",import.meta.url).href,ca={hairStyle:0,hair:"#f5e5d6",eyes:"#3898ac",skin:"#ffdcc8",cloth:"#172856",jaw:0,eyeSize:0,nose:0};let Us;async function Hv(){return Us||(Us=await new S0().loadAsync(Vv),Us.colorSpace=ln,Us.anisotropy=4,Us.name="Lucia • complexion"),Us}function Wv(){const t=new Uint8Array(262144);let e=51;const n=()=>(e=e*1664525+1013904223>>>0,e/4294967296),s=Float32Array.from({length:256*256},()=>n()*.13),o=(r,c)=>(r&255)+(c&255)*256;for(let r=0;r<3400;r++){const c=n()*256,l=n()*256,h=.6+n()*2,d=.1+n()*.65;for(let f=Math.floor(l-4);f<l+4;f++)for(let u=Math.floor(c-4);u<c+4;u++){const m=((c-u)**2+(l-f)**2)/(h*h);s[o(u,f)]+=d*(-Math.exp(-m*1.8)+.25*Math.exp(-m*.6))}}for(let r=0;r<256*256;r++){const c=r%256,l=r>>8,h=(d,f)=>s[o(c+d,l+f)];t[r*4]=Li.clamp(128+155*(h(1,0)-h(-1,0)),0,255),t[r*4+1]=Li.clamp(128+155*(h(0,1)-h(0,-1)),0,255),t[r*4+2]=Li.clamp(125+s[r]*128+n()*20,0,255),t[r*4+3]=n()*255}const a=new Ws(t,256,256);return a.wrapS=a.wrapT=1e3,a.minFilter=1008,a.magFilter=1006,a.generateMipmaps=!0,a.needsUpdate=!0,a}const md=Wv();let gd=0;const tf=te.lights_physical_pars_fragment.replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );",`// Vary the angular spread per colour channel. Red diffuses farthest.
    float nlSkin = dot(geometryNormal, directLight.direction);
    vec3 scatter = saturate((vec3(nlSkin)+vec3(.39,.195,.115))/vec3(1.39,1.195,1.115));
    vec3 warm = mix(vec3(dotNL),scatter,.74)*directLight.color;
    reflectedLight.directDiffuse += warm * BRDF_Lambert( material.diffuseColor );`);function qv(i){const t={value:new Ht(i.skin)},e={value:i.hairStyle},n=new ra({map:Us,roughness:.54,metalness:0,specularIntensity:.36,envMapIntensity:.58,sheen:.045,sheenColor:15252128,sheenRoughness:.84});n.name="Lucia • skin diffusion",++gd;const s=()=>{n.removeEventListener("dispose",s),--gd===0&&(Us?.dispose(),md.dispose())};n.addEventListener("dispose",s),n.onBeforeCompile=a=>{a.uniforms.uTone=t,a.uniforms.uStyle=e,a.uniforms.uPores={value:md},a.vertexShader=`varying vec3 vRest;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vRest=position;`),a.fragmentShader=`varying vec3 vRest; uniform float uStyle; uniform vec3 uTone; uniform sampler2D uPores;
`+a.fragmentShader,a.fragmentShader=a.fragmentShader.replace("#include <lights_physical_pars_fragment>",tf).replace("#include <map_fragment>",`
        vec2 loc=vec2(abs(vRest.x),vRest.y);
        vec4 grain=texture2D(uPores, vMapUv*8.);
        // The hairline, rear vault and underside of the jaw are continuously
        // shaded. The albedo contributes only within the facial features.
        float temple=1.-smoothstep(55.,70.,loc.x+max(0.,loc.y-18.)*.44);
        float border=(1.-smoothstep(53.,65.,loc.y))*smoothstep(-114.7,-106.,loc.y);
        float jawLine=(1.-smoothstep(51.,62.,loc.x+max(0.,-loc.y-66.)*.72));
        float faceWeight=temple*border*smoothstep(16.,55.,vRest.z)*mix(1.,jawLine,smoothstep(53.,76.,-loc.y));
        vec2 coord=clamp(vMapUv,vec2(.04,.01),vec2(.96,.985));
        vec3 lifted=texture2D(map,coord).rgb;
        vec3 corrected=pow(max(lifted,vec3(.00001)),vec3(1.03,1.04,1.03))*vec3(1.04,1.055,1.085);
        float mandible=smoothstep(-115.,-47.,loc.y);
        vec3 base=vec3(.836,.805,.792)*(.91+.09*mandible);
        float subaural=1.-smoothstep(5.,38.,length(vec2((vRest.z-3.)*.94,loc.y+34.)));
        base*=mix(vec3(1.),vec3(.874,.796,.822),subaural*smoothstep(40.,61.,loc.x));
        float xH=vRest.x;
        float heightAO=63.-.0106*xH*xH;
        if(uStyle<.5)heightAO=min(heightAO,55.-.75*xH+.002*xH*xH);
        if(uStyle>1.5)heightAO=min(heightAO,59.-abs(xH)*.71);
        float tempBlur=smoothstep(heightAO-28.,heightAO+7.,loc.y);
        float templeAO=.48*smoothstep(26.,78.,loc.y+.56*loc.x)+.63*smoothstep(38.,73.,loc.x)*smoothstep(-64.,30.,loc.y)+tempBlur*.76;
        // Soft hairline occlusion, chin bounce and pigment below the brow.
        float under=smoothstep(68.,112.,-loc.y)*(1.-smoothstep(28.,69.,vRest.z));
        vec3 hue=corrected/vec3(1.,.716,.578);
        vec3 albedo=mix(base,hue,faceWeight)*uTone;
        // Blood-rich tissue at the lips and cheeks.
        vec2 lips=(loc-vec2(0.,-72.7))/vec2(24.,10.5);
        float lip=(1.-smoothstep(.72,1.10,length(lips)))*smoothstep(.09,.25,lifted.r-lifted.g);
        vec2 blush=(loc-vec2(37.,-24.))/vec2(19.,13.);
        albedo*=mix(vec3(1.),vec3(1.04,.895,.92),exp(-dot(blush,blush)));
        albedo*=mix(vec3(1.),vec3(.98,.78,.83),lip);
        float brow=exp(-pow(abs(loc.y-14.)/6.6,2.))*smoothstep(6.,20.,loc.x)*(1.-smoothstep(50.,65.,loc.x));
        albedo*=mix(vec3(1.),vec3(.79,.75,.72),brow*smoothstep(21.,63.,vRest.z));
        albedo*=1.-min(.45,templeAO*.33+under*.26);
        albedo*=1.-.077*(1.-smoothstep(0.,3.6,abs(loc.y+72.23)))*(1.-smoothstep(12.,25.,loc.x));
        diffuseColor.rgb=albedo*(.719+.045*grain.a);
      `).replace("#include <roughnessmap_fragment>",`
        float roughnessFactor=mix(.584,.345,lip)+(grain.b-.52)*.18;
        roughnessFactor-=.082*exp(-loc.x*loc.x*.0045)*smoothstep(-56.,-40.,loc.y);
      `).replace("#include <normal_fragment_maps>",`
        // Microscopic slopes are resolved on the continuously moving surface.
        vec3 N0=normal;
        vec3 tx=normalize(cross(vec3(0.,1.,.001),N0));
        normal=normalize(N0+(tx*(grain.x-.5)+cross(N0,tx)*(grain.y-.5))*(.135+.075*faceWeight));
      `).replace("#include <opaque_fragment>",`
        float peach=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
        outgoingLight += diffuseColor.rgb*vec3(.11,.053,.032)*peach;
        #include <opaque_fragment>
      `)},n.customProgramCacheKey=()=>"lucia.skin.v1";function o(a){t.value.set(a.skin),e.value=a.hairStyle,Gu(n,t.value)}return o(i),{mat:n,update:o}}function Xv(i){const t={value:new Ht(i.eyes)},e={value:new Bt},n={value:.337},s=new ra({roughness:.32,specularIntensity:.21,envMapIntensity:.36,clearcoat:.3,clearcoatRoughness:.126});return s.name="Lucia • cornea and iris",s.onBeforeCompile=o=>{Object.assign(o.uniforms,{uIris:t,uGaze:e,uPupil:n}),o.vertexShader=`varying vec3 vOrb;varying vec2 vLocalView;varying vec2 vLids;
`+o.vertexShader,o.vertexShader=o.vertexShader.replace("#include <project_vertex>",`
      #include <project_vertex>
      vOrb=transformed;
      vec3 ray=normalize(-mvPosition.xyz);
      vLocalView=vec2(dot(ray,normalize(normalMatrix[0])),dot(ray,normalize(normalMatrix[1])));
      vLids=uv;
    `),o.fragmentShader=`
      varying vec3 vOrb;
      varying vec2 vLocalView;
      varying vec2 vLids;
      uniform vec3 uIris;
      uniform vec2 uGaze;
      uniform float uPupil;
      float randomValue(float u){return fract(sin(u)*43758.5453);}
      // Integer periods keep the angular seam closed at both sides of atan.
      float fiber(float phi,float cycles,float drift){
        float v=(phi*.15915494309+.5)*cycles+drift;
        float i=floor(v);
        return mix(randomValue(mod(i,cycles)),randomValue(mod(i+1.,cycles)),smoothstep(0.,1.,fract(v)));
      }
      float dotGlint(vec2 pos,vec2 origin, float s){vec2 p=(pos-origin)*s;return exp(-dot(p,p));}
    `+o.fragmentShader,o.fragmentShader=o.fragmentShader.replace("#include <color_fragment>",`
      float side=sign(vOrb.x);
      vec2 surface=vec2(vOrb.x-side*32.06, vOrb.y+.63);
      // Offset the recessed iris by the refracted view through the curved cornea.
      vec2 local=(surface-uGaze)/6.64;
      vec2 recessed=local-vLocalView*.16*(1.-.46*min(length(local),1.));
      float r=length(recessed);
      float phi=atan(recessed.y,recessed.x);
      float e=smoothstep(.925,1.008,r);
      float penumbra=mix(.185,.894,smoothstep(.0,.785,1.-vLids.y));
      float caruncle=1.-smoothstep(.05,.145,vLids.x);
      float colliculus=mix(.29,.94,smoothstep(0.,.28,1.-vLids.x));
      vec3 sclera=mix(vec3(.242,.147,.156),vec3(.393,.39,.402),smoothstep(0.,.38,vLids.x));
      sclera=mix(sclera,vec3(.28,.085,.096),caruncle*.83);
      float cushion=smoothstep(.025,.22,1.-vLids.x)*smoothstep(.055,.30,vLids.x);
      sclera*=mix(vec3(.84,.66,.65),vec3(1.),cushion);
      // Soft occlusion of the wet globe under both lids. A few fine vessels
      // converge near the canthus and fade out well before the limbus.
      float scleraD=abs(vLids.y-.46);
      float depth=1.-.195*smoothstep(.07,.49,scleraD);
      float vessel=abs(sin(vLids.x*18.+sin(17.*vLids.y)+vLids.y*24.));
      float vein=(1.-smoothstep(.0,.17,vessel))*(1.-cushion)*smoothstep(.11,.31,vLids.y);
      sclera*=depth*mix(vec3(1.),vec3(1.,.89,.87),vein*.66);
      float offset=sin(phi*17.+r*6.);
      float fibres=fiber(phi,331.,offset*.64);
      float fine=fiber(phi,523.,offset*.49+sin(r*21.)*.82);
      float radial=fiber(phi,96.,offset*.59+.68*sin(11.*r));
      float inner=fiber(phi,44.,.5*offset);
      float striation=.275+.45*fibres+.375*radial+.139*fine;
      float arc=pow(max(0.,-recessed.y),1.25);
      vec3 stroma=uIris*(.394+.85*arc)*striation;
      float corona=uPupil+.155+.054*inner+.034*radial;
      float rim=(1.-smoothstep(.012,.115,abs(r-corona)));
      stroma+=vec3(.98,.632,.285)*(.163+.073*rim)*(1.-smoothstep(.30,.68,r))*(.31+inner);
      stroma+=vec3(.16,.392,.46)*(.118+.083*rim)*arc;
      stroma=mix(stroma,vec3(.018,.031,.046),smoothstep(.69,.994,r+striation*.035));
      stroma=mix(vec3(.003,.006,.013),stroma,smoothstep(uPupil,uPupil+.121,r+striation*.046));
      vec3 irisColour=mix(stroma,sclera*colliculus,e);
      irisColour*=.69+.31*smoothstep(0.,.145,vLids.y);
      float lowerLine=1.-smoothstep(.0,.049,vLids.y);
      float bead=smoothstep(.017,.029,vLids.y)*(1.-smoothstep(.03,.067,vLids.y));
      float glimmer=pow(.5+.5*cos(19.*vLids.x-4.*vLocalView.x+.5),4.);
      float crescent=exp(-dot(local-vec2(-.245,.332),local-vec2(-.245,.332))*6.5);
      totalEmissiveRadiance+=vec3(.21,.198,.171)*bead*(.29+.71*glimmer)*(.4+.6*cushion)
        + vec3(.040,.061,.092)*crescent*smoothstep(.0,.18,1.-vLids.y);
      irisColour=mix(irisColour,vec3(.53,.29,.26),.28*lowerLine);
      diffuseColor.rgb=irisColour*penumbra;
      // The bright reflection follows the camera at the air/cornea boundary.
      vec2 reflected=local-.41*vLocalView;
      float reflection=dotGlint(reflected,vec2(-.31,.285),11.)*1.84
                      + dotGlint(reflected,vec2(-.20,.34),15.)*.84
                      + dotGlint(reflected,vec2(.42,.125),19.)*.92
                      + dotGlint(reflected,vec2(.28,-.60),19.)*.13;
      totalEmissiveRadiance+=vec3(.91,.98,1.)*reflection*smoothstep(.0,.18,1.-vLids.y)
          +lowerLine*vec3(.13,.07,.07)+.095*stroma*(1.-e);
    `)},s.customProgramCacheKey=()=>"lucia.ocular.v2",{mat:s,gaze:e.value,pupil:n,update:o=>t.value.set(o.eyes)}}ca.skin;function $v(i,t,e){const n={value:new jt};for(const s of[t,e]){const o=s.onBeforeCompile,a=s===e;s.customProgramCacheKey=()=>a?"lucia.throat.v2":"lucia.skin.v2",s.onBeforeRender=()=>{n.value.copy(i.matrixWorld).invert()},s.onBeforeCompile=(r,c)=>{o.call(s,r,c),r.uniforms.throatFromWorld=n,r.vertexShader=`uniform mat4 throatFromWorld; varying vec3 vThroat;
`+r.vertexShader.replace("#include <project_vertex>",`
          #include <project_vertex>
          vThroat=(throatFromWorld * modelMatrix * vec4(transformed,1.)).xyz * 1000.;
        `),r.fragmentShader=`uniform mat4 throatFromWorld; varying vec3 vThroat;
`+r.fragmentShader.replace("#include <lights_physical_pars_fragment>",tf).replace("#include <alphamap_fragment>",`
          #include <alphamap_fragment>
          vec3 q=vThroat;
          float throatRadius=length(vec2(q.x,q.z+12.));
          float edgeY=-96.+.47*(10.-q.z)+.0048*q.x*q.x;
          float collar=(1.-smoothstep(43.,62.,throatRadius))*(1.-smoothstep(5.,26.,abs(q.y-edgeY)));
          collar*=1.-smoothstep(6.,32.,q.z);
          vec3 transitionSkin=${a?"diffuse / vec3(.792,.814,.805)":"uTone"}*vec3(.464,.418,.393);
          diffuseColor.rgb=mix(diffuseColor.rgb,transitionSkin,collar);
        `).replace("#include <clearcoat_normal_fragment_begin>",`
          vec3 along=normalize(mat3(viewMatrix)*transpose(mat3(throatFromWorld))*vec3(q.x,-16.,q.z+12.));
          normal=normalize(mix(normal,along,.95*collar));
          #include <clearcoat_normal_fragment_begin>
        `)}}}class jv{root=new re;complexion;eye;earMat=new ts({vertexColors:!0,roughness:.64,side:2});shapes=[];pendants=Gv();fine=fd();far=fd(!0);constructor(t,e){this.root.scale.setScalar(.001),t.add(this.root),this.root.name="Lucia • portrait",this.complexion=qv(e),this.eye=Xv(e);const n=new ae(this.fine,this.complexion.mat);n.name="Lucia • head",n.castShadow=!0,n.receiveShadow=!0;const s=new ae(Bv(),this.eye.mat);s.name="Lucia • eyes";const o=new ae(zv(),new Ms({color:2232334,transparent:!0,opacity:.544,depthWrite:!1,side:2,forceSinglePass:!0}));o.material.onBeforeCompile=a=>{a.vertexShader=`varying float density;
`+a.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          density=uv.y<0.? .52*(1.-.64*smoothstep(.37,1.04,-uv.y)) : 1.-.58*smoothstep(.66,1.,uv.y);
        `),a.fragmentShader=`varying float density;
`+a.fragmentShader.replace("#include <color_fragment>",`
          #include <color_fragment>
          diffuseColor.a*=density;
        `)},o.renderOrder=1,o.name="Lucia • eyelashes",this.shapes=[n,s,o],this.root.add(...this.shapes,new ae(Ov(),this.earMat),...this.pendants),this.setLook(e)}setDetail(t){this.shapes[0].geometry=t?this.fine:this.far,this.shapes[2].visible=t;for(const e of this.pendants)e.visible=t}setLook(t){for(const e of this.shapes){const n=e.morphTargetInfluences;n[1]=t.jaw,n[2]=t.eyeSize,n[3]=t.nose,n[e.morphTargetDictionary.blinkEyes]=n[0]*n[2]}this.complexion.update(t),this.earMat.color.set(t.skin).multiplyScalar(.647),this.eye.update(t)}update(t,e,n){const s=e%15.2,o=d=>Oe(0,.074,d)*(1-Oe(.086,.198,d)),a=n.action==="death"?Oe(0,.45,n.phase):Math.max(o(s-3.5),o(s-7.29),o(s-7.61)*.72,o(s-13.1)),r=n.viewer&&n.pose===3?.86+.09*Math.sin(e*1.43):n.action==="victory"?.84*Oe(.27,.82,n.phase):0,c=this.shapes[0].morphTargetInfluences;c[4]=Li.damp(c[4],r,r>0?4.8:9,t);const l=n.speed*.07,h=n.combat?.16:1;this.eye.pupil.value=.336+.011*Math.sin(e*1.45)+.005*Math.sin(3.2*e)-.021*(n.combat?1:0),this.eye.gaze.set(n.lookX*1.34+(.37*Math.tanh(6*Math.sin(e*1.31))+.16*Math.sin(e*.6))*h,n.lookY*1.2+.17*Math.tanh(4*Math.sin(e*1.54))-.79*a);for(const d of this.shapes){const f=d.morphTargetInfluences;f[0]=a,f[d.morphTargetDictionary.blinkEyes]=a*f[2]}for(let d=0;d<this.pendants.length;d++){const f=this.pendants[d],u=d?1:-1;f.rotation.z=u*(.095+Math.sin(e*2.2+d)*.04)+Math.sin(e*8)*l*.18+n.turn*.054,f.rotation.x=(.16+Math.sin(e*2.73+d)*.09)*Math.min(1,l)-.025,f.rotation.y=.44*u+Math.sin(e*1.54)*.14}}dispose(){this.root.traverse(t=>{t instanceof ae&&(t.geometry.dispose(),t.material.dispose())}),this.fine.dispose(),this.far.dispose(),this.root.removeFromParent()}}const Vt=(i=0,t=0,e=0)=>new I(i,t,e),ms=i=>Math.min(1,Math.max(0,i)),pe=i=>(i=ms(i),i*i*(3-2*i)),je=(i,t,e)=>i*(1-e)+t*e,Ee=Math.PI;function ef(i){return(t=0,e=1)=>(i=Math.imul(i,1664525)+1013904223>>>0,je(t,e,i/4294967296))}function Yv(i,t,e,n,s){return t+.5*s*(e-i+s*(2*i-5*t+4*e-n+s*(-i+3*t-3*e+n)))}function cr(i,t){const e=i.length-1,n=t*e,s=Math.max(0,Math.min(e-1,Math.floor(n))),o=i[s],a=i[s+1],r=i[s-1]||o,c=i[s+2]||a;return o.map((l,h)=>Yv(r[h],l,a[h],c[h],n-s))}class vd{p=[];n=[];flow=[];dye=[];uv=[];tris=[];far=[];pack(){const t=new Me;t.setIndex(this.tris);for(const[e,n,s]of[["position",this.p,3],["normal",this.n,3],["flow",this.flow,4],["dye",this.dye,4],["uv",this.uv,2]])t.setAttribute(e,new Kt(n,s));return t.computeBoundingSphere(),t.boundingSphere&&(t.boundingSphere.radius+=.4),t}}class C0{constructor(t,e=new vd,n=new vd){this.opaque=e,this.wisps=n,this.rand=ef(t)}opaque;wisps;rand;branch(t){return new C0(t,this.opaque,this.wisps)}strip(t,e={}){const{fine:n=!1,density:s=1,tone:o=1,highlight:a=1,phase:r=this.rand(0,Ee*2),edge:c=!0,fade:l=.14,emerge:h=.03,polish:d=.26,cuts:f=4}=e,u=n?this.wisps:this.opaque,m=u.p.length/3,g=t.length-1,v=f+1,p=f<3?f:Math.ceil(f*.5),y=e.portraitRate||1,_=Math.max(4,Math.round(g/y*.46)),x=(L,D)=>m+v*y*Math.round(D*g/_/y)+Math.round(L*f/p);if(!n||f>1)for(let L=0;L<_;L++)for(let D=0;D<p;D++){const N=x(D,L),B=x(D+1,L),G=x(D,L+1),k=x(D+1,L+1);u.far.push(N,B,G,G,B,k)}const w=L=>2*L/f-1,S=t.map(L=>Array.from({length:v},(D,N)=>L.position(w(N)))),A=e.gauge??Math.max(...S.map(L=>L[0].distanceTo(L[f]))),T=this.rand(),b=this.rand(),M=A*.0051;let E=0;const R=Math.round(f/2);for(let L=0;L<=g;L++){const D=t[L],N=S[L],B=S[Math.min(g,L+1)],G=S[Math.max(0,L-1)];L>0&&(E+=G[R].distanceTo(N[R]));const k=L/g,j=(l?pe((1-k)/l):1)*(h?pe(k/h):1);for(let Y=0;Y<=f;Y++){const q=w(Y),it=N[Y],st=B[Y].clone().sub(G[Y]).normalize(),lt=N[Math.min(f,Y+1)].clone().sub(N[Math.max(0,Y-1)]).cross(st).normalize();if(D.normal){const $=D.normal(q).normalize();lt.dot($)<0&&lt.negate(),lt.lerp($,d).normalize()}if(lt.lengthSq()<.1&&lt.copy(D.normal?.(q)||Vt(0,1,0)),u.p.push(it.x*.001,it.y*.001,it.z*.001),u.n.push(lt.x,lt.y,lt.z),u.flow.push(st.x,st.y,st.z,r+(D.sway||0)),u.dye.push(c?q:0,j*s*(D.density??1),o*(D.tone??1),a*(D.highlight??1)),u.uv.push(T+q*M,b+E*.0022),Y<f&&L<g){const $=m+L*v+Y,Q=$+v;u.tris.push($,$+1,Q,Q,$+1,Q+1)}}}}lock(t,e={}){const{angle:n=0,lift:s=.31,twist:o=0,steps:a=Math.max(12,(t.length-1)*4),shaded:r=.15,raised:c=0}=e,l=t[0][1]>35&&t[0][2]>-90?2:1,h=a*l,d=Array.from({length:h+1},(g,v)=>cr(t,v/h)),f=d.map(g=>Vt(g[0],g[1],g[2]));let u;const m=d.map((g,v)=>{const p=v/h,y=n+o*p,_=f[v],x=Math.max(.04,g[3]),w=f[Math.min(h,v+1)].clone().sub(f[Math.max(0,v-1)]).normalize(),S=g.length>=7?Vt(g[4],g[5],g[6]):Vt(Math.sin(y),0,Math.cos(y));let A=w.clone().cross(S);A.lengthSq()<.008&&A.copy(u||Vt(1,0,0)),A.normalize(),u&&u.dot(A)<0&&A.negate(),u=A;const T=A.clone().cross(w).normalize(),b=M=>(1-M*M)*x*s+c;return{position:M=>_.clone().addScaledVector(A,M*x).addScaledVector(T,b(M)),normal:()=>T.clone(),tone:1-r*(1-pe(p*3.8)),highlight:1-r*(1-pe(p*3.8))}});this.strip(m,{...e,portraitRate:l})}fly(t,e={}){this.lock(t,{cuts:1,lift:0,density:.75,emerge:.13,fade:.29,fine:!0,shaded:.08,...e})}}const Zv=[[[0,66,81],[0,99,63],[0,117,23],[0,122,-8],[0,116,-45],[0,104,-72],[0,94,-84]],[[18,75,83],[24,102,61],[28,117,26],[28,122,-10],[24,119,-48],[16,105,-79],[0,89,-94]],[[42,76,78],[51,97,60],[54,109,25],[55,112,-14],[48,106,-55],[31,91,-90],[0,76,-108]],[[61,58,63],[72,73,48],[77,82,14],[75,84,-26],[65,79,-66],[42,65,-102],[0,54,-119]],[[77,32,44],[87,39,30],[89,46,-3],[88,46,-39],[75,40,-83],[46,32,-117],[0,25,-128]],[[82,18,17],[89,14,-2],[94,10,-31],[90,4,-66],[73,-2,-104],[44,-7,-124],[0,-10,-132]],[[72,0,-13],[87,-6,-37],[96,-23,-62],[91,-37,-93],[74,-47,-117],[45,-58,-132],[0,-62,-134]],[[69,-32,-37],[83,-46,-57],[93,-66,-86],[96,-85,-116],[77,-104,-138],[48,-111,-151],[0,-116,-154]],[[72,-85,-53],[94,-102,-82],[101,-120,-112],[102,-134,-142],[82,-146,-160],[49,-150,-170],[0,-153,-175]],[[75,-144,-97],[103,-161,-129],[119,-172,-154],[111,-187,-172],[89,-193,-187],[58,-198,-196],[0,-196,-198]]],Kv=[[[0,57,81],[38,50,71],[63,31,56],[76,6,24],[73,-2,-11],[64,-45,-22],[46,-71,-35],[0,-83,-51]],[[0,94,66],[42,82,63],[72,56,41],[85,23,11],[85,6,-34],[75,-26,-64],[52,-54,-71],[0,-64,-87]],[[0,117,31],[44,106,35],[74,72,13],[90,40,-24],[85,10,-63],[75,-14,-85],[49,-35,-102],[0,-40,-115]],[[0,120,-7],[41,115,-6],[72,79,-30],[85,49,-56],[79,22,-91],[66,2,-108],[40,-19,-120],[0,-25,-128]],[[0,116,-51],[37,109,-47],[63,84,-68],[74,58,-86],[66,38,-107],[52,23,-117],[29,12,-128],[0,8,-130]],[[0,101,-86],[26,97,-88],[43,83,-94],[50,68,-104],[48,53,-115],[37,44,-122],[21,35,-128],[0,32,-129]],[[0,88,-112],[14,86,-112],[23,80,-115],[28,70,-118],[26,62,-121],[21,57,-122],[12,51,-124],[0,50,-125]],[[0,85,-136],[9,83,-136],[15,78,-136],[20,72,-136],[19,65,-136],[16,61,-136],[9,57,-136],[0,56,-136]]];function Jv(i,t,e){const n=i.rand,s=e===1,o=(s?Kv:Zv).map((d,f)=>d.map(([u,m,g],v)=>{const p=v/(d.length-1),y=s?0:Math.pow(1-p,1.25)*(e===2?6:-15)*Math.max(0,1-.2*f);return[u*t+y,m,g]}));if(!s){const d=o[o.length-1];for(let f=1;f<=9;f++){const u=f/9;o.push(d.map(([m,g,v],p)=>{const y=t*(1-p/6),_=pe(u*3.27),x=y*1.88+u*6.1,w=_*(22*Math.sin(x+.48)+9*Math.sin(u*8.26+y*4)),S=_*(25*Math.cos(1.28*x+.81)+10*Math.sin(y*3.31+u*6.7)),A=-640+165*y*y+54*Math.sin(y*6);return[m*(1+.03*Math.sin(u*7))+w,je(g,A,u),v+S-_*12-19*Math.sin(u*5.1)]}))}}const a=new Map,r=s?7:18;function c(d,f,u){return Array.from({length:d+1},(m,g)=>{const v=g/d,p=v*f*(s?1:je(.32,1,pe(v*f/2.61)));let y=a.get(p);return y||(y=o[0].map((x,w)=>cr(o.map(S=>S[w]),p/r)),a.set(p,y)),u(v,p,x=>{const w=cr(y,ms(x)),S=Vt(w[0],w[1],w[2]);if(x!==ms(x)){const A=cr(y,x<0?.04:.96);S.addScaledVector(S.clone().sub(Vt(A[0],A[1],A[2])),Math.abs(x-ms(x))/.04)}return S})})}function l(d,f){const u=Vt(d.x*1.5,d.y,d.z+13);return s||(u.y*=1-pe((f-3)/3.1)),s&&(u.y-=pe(f/7)*56),u.normalize()}const h=c(s?48:56,s?7:9,(d,f,u)=>({position:m=>{const g=u(.5+m*.501);return g.addScaledVector(l(g,f),s?-.6:je(.82,-1.58,pe((m+1)*2.1)))},normal:m=>l(u(.5+m*.5),f),tone:je(s?.67:.54,.68,pe(f/1.2)),highlight:.46}));i.strip(h,{portraitRate:2,cuts:21,edge:!1,density:2.05,emerge:s?.037:0,fade:s?0:.19,polish:.58});for(let d=0;d<4;d++){const f=[9,12,14,16][d],u=d>1;for(let m=0;m<f;m++){const g=(m+n(.19,.81))/f,v=g+n(-.061,.082),p=n(-.053,.061),y=n(.18,.34),_=n(.92,1.18)*[1.26,.82,.57,.17][d]/f,x=n(.88,1.14)*[2.8,4.7,6.3,8.1][d],w=n(.83,1.05)*[.86,.99,1.03,1.06][d],S=n(-Ee,Ee),A=s?0:n(0,.24),T=s?7:n(15.2,18.25)-(u?n(0,1.6):0),b=n(0,Ee*2),M=c(s?u?48:56:u?78:100,T,(E,R,L)=>{const D=p*Math.sin(.46*R)+.012*Math.sin(.83*R+S),N=je(g,v,pe(R/8))+D,B=pe((R-A)*.82)*(s?1-pe((R-4.5)*.47):1),G=_*(s?1:je(.016,1,pe((1-E)/y))),k=Ft=>{const ge=.02+.078*B,F=N+G*Ft;return F<0?F*ge/(ge-F):F>1?1+(F-1)*ge/(ge+F-1):F},j=pe((R-5.5)/5.3),Y=s?0:pe((R-2.21)/1.64),q=[0,1.31,1.29,1.26][d],it=(m%2?-.73:.73)*(d===0?.53:1),st=x+Y*(q+it),pt=je(.61,d===0?.51:.37,Y),lt=Ft=>st*B*(1-pt*Ft*Ft+.082*Math.sin(1.47*R+S))*(1+j*1.53),$=Ft=>L(k(Ft)),Q=pe((R-7.86)/4.59),gt=Q*je(.36,1,pe((R-10.41)/4.72)),Ct=je(Q,gt,.72)*(11*Math.sin(R*.81+S)+21*E*E*Math.cos(S)),bt=gt*(7*Math.sin(R*.87+S)+8*E*E*Math.sin(S));return{position:Ft=>{const ge=$(Ft);return ge.x+=Ct,ge.z+=bt,ge.addScaledVector(l(ge,R),lt(Ft))},normal:Ft=>l($(Ft),R),tone:w*je(.61,1,pe((R-A)*.92)),highlight:je(.56,1,pe(.82*R)),density:je(.72,1,pe(R))}});if(i.strip(M,{fine:u,portraitRate:2,cuts:[5,4,2,1][d],polish:.61,phase:b,density:[1.43,1.04,.82,.71][d],fade:s?.04:.17,emerge:s?.024:.005}),!u&&!s){const E=M.slice(-23).filter((j,Y)=>Y%2===0);i.strip(E,{fine:!0,cuts:2,phase:b,density:.88,tone:1.07,fade:.52,emerge:.22,polish:.46});const R=n(-.67,.67),L=n(-17,19),D=n(-.6,.6),N=E.map((j,Y)=>{const q=j.position(R),it=Y/(E.length-1);return[q.x+L*it*it,q.y,q.z-3*it,1.66-.94*it]}),[B,G,k]=N[N.length-1];N.push([B+L*.56,G-n(12,27),k+3,.18]),i.fly(N,{angle:Ee+D,steps:16,phase:b+.13,density:n(.47,.82),tone:1.15,fade:.23})}}}if(!s){const d=i.branch(351207+t*11+e*569),f=d.rand;for(let u=0;u<68;u++){const m=(u+f(.21,.79))/68,g=f(.003,.015),v=f(1.68,3.42),p=f(3.9,9.5),y=f(-.097,.094),_=f(-1.2,.51),x=c(28,v,(w,S,A)=>{const T=b=>A(m+y*pe(w)+g*b);return{position:b=>{const M=T(b),E=p*pe(w*3.78)*(.97-.21*b*b)+.6;return M.x+=t*_*(1-w),M.addScaledVector(l(M,S),E)},normal:b=>l(T(b),S),tone:je(.52,1,pe(w*1.92)),highlight:je(.56,1,pe(w*2))}});d.strip(x,{fine:!0,cuts:1,density:f(.59,.94),tone:f(.83,1.16),fade:.43,emerge:.15,polish:.79})}}if(s){const d=i.branch(23825+t*27);for(let f=0;f<19;f++){const u=(f+.5)/19,m=d.rand(-4,4),g=d.rand(-.1,1),v=d.rand(.17,.72),p=d.rand(-2,2),y=[[(61-21*u)*t,-36-24*u,-19-17*u,v*.39],[(69-21*u+g)*t,-44-30*u+m,-26-15*u,v*.59],[(74-23*u+p)*t,-41-32*u+m,-43-15*u,v*.81],[(79-22*u)*t,-24-38*u+m,-66-12*u,v],[(76-20*u+p)*t,-5-43*u,-87-10*u,v*.81],[(66-18*u)*t,15-41*u,-102-9*u,v*.36]];d.fly(y,{angle:t*2.4,steps:21,density:d.rand(.47,.84),tone:d.rand(.62,.96),highlight:.51})}}}function Qv(i,t,e){const{rand:n}=i,s=e===1,o=e===2,a=i.branch(9031+e*37+t),r=s?-9:o?6:-15,c=t*(o?-1:1)<0;function l(u,m={},g=3){const v=u.map(([S,A,T,b,...M])=>[S*t,A,T,b,...M.length?[M[0]*t,M[1],M[2]]:[]]),[,p,y,_]=v[v.length-1],x=p<-61&&y>50&&_<1&&!m.fine;if(i.lock(v,{cuts:5,emerge:.115,lift:.31,fade:x?.204:.14,...m}),x){const S=v.slice(-5),A=S[4],T=S[3],b=[A[0]+(A[0]-T[0])*.29,A[1]-8,A[2]+(A[2]-T[2])*.16,.14,...A.slice(4)],M=S.map(([E,R,L,D,...N])=>[E,R,L,D*.89,...N]);M.push(b),a.fly(M,{cuts:3,steps:21,lift:.27,density:1.02,tone:m.tone??1,fade:.44,emerge:.26})}const w=m.fine?3:6;for(let S=0;S<w;S++){const A=a.rand(-.87,.87),T=a.rand(.1,.57),b=a.rand(-1,1)*.51,M=a.rand(-.21,.44),E=a.rand(.125,.34),R=a.rand(0,2*Ee),L=a.rand(.42,.74),D=v.map(([N,B,G,k,...j],Y)=>{const q=Y/(v.length-1),it=Math.sin(q*Ee),pt=(A+Math.sin(R+q*5.4)*b)*(.88*k+.7)*t,lt=(1.2+(T+.06)*k)*Math.min(1,q*5)*(.56+.62*it),[$=0,Q=0,gt=1]=j;return[N+$*lt+pt*(1-.82*Math.abs($)),B+Q*lt+pt*(.46-.57*pe(q*2.21))+Math.sin(R+q*7)*.43,G+gt*lt-pt*$+.39*k*M,E*(1-.66*q*q),...j]});a.fly(D,{density:L,tone:a.rand(.75,1.29),highlight:a.rand(.76,1.47),angle:m.angle??0,steps:Math.max(20,u.length*3),emerge:.18,fade:.27})}for(let S=0;S<g;S++){const A=(S%2===0?1:-1)*n(.52,1.27),T=n(.35,.89),b=n(.3,1.14),M=n(-7,6),E=n(-4,3),R=n(-12,8),L=v.map(([D,N,B,G,...k],j)=>{const Y=j/(u.length-1),q=Math.sin(Ee*Y),it=A*(G*.82+2.9*q)*t,st=pe((Y-.58)*2.48),pt=Math.cos(Ee*Y*1.52+b),lt=q*(2.8+pt*2.3),$=k[0]??0,Q=k[1]??0,gt=k[2]??1;return[D+it*(1-Math.abs($)*.62)+$*lt+M*st,N+Q*lt+R*st+1.1*pt,B+gt*lt-it*$*.8+E*st+.127*G,(T+.123*G)*(1.02-.94*st),...k]});i.fly(L,{cuts:S===0?2:1,density:n(.39,.76),tone:n(.79,1.07),angle:m.angle??0,lift:.16,steps:Math.max(16,u.length*3)})}}s||(l([[t*r,64,75,1,.05,.5,.8],[c?29:9,86,84,12,.15,.68,.55],[47,81,79,22,.28,.7,.63],[69,61,62,22,.55,.5,.6],[81,34,46,17,.88,.21,.47],[89,20,22,13,.97,.1,.27],[92,6,-21,8,.97,.16,-.1],[85,-11,-55,1,.85,.1,-.4]],{shaded:.28,tone:.84,cuts:6},4),l([[t*r,65,77,2,.05,.46,.85],[c?25:9,83,93,8,.12,.58,.75],[c?53:43,73,91,13,.27,.45,.84],[72,42,74,14,.63,.24,.73],[82,-14,50,14,.91,0,.44],[86,-56,45,13,.8,0,.6],[86,-91,54,14,.59,0,.75],[c?80:96,-126,81,12,.36,0,.94],[c?92:106,-169,128,12,.28,0,.91],[c?108:111,-212,161,10,.15,.25,.94],[c?104:101,-247,182,7,.33,.2,.85],[c?95:80,-281,199,4,.3,.1,.96],[c?88:73,c?-351:-312,210,.2,.11,.17,.9]],{tone:1.03,lift:.29,emerge:.345,density:1.12,fine:!0},4),l([[t*r,70,79,2,.12,.61,.69],[c?37:27,88,91,9,.22,.64,.72],[67,55,76,15,.58,.41,.75],[84,-16,44,16,.88,.09,.53],[93,-66,43,12,.79,.05,.54],[93,-97,57,12,.74,.03,.64],[93,-136,90,13,.65,.12,.8],[111,-171,130,12,.48,.18,.88],[121,-208,155,10,.4,.06,.86],[115,-248,174,8,.36,0,.92],[97,-283,197,8,.19,0,.98],[90,-312,214,5,.16,0,.98],[99,-341,211,3,.21,0,.98],[c?128:111,c?-394:-341,207,.25,.32,.12,.96]],{tone:.92,emerge:.203,lift:.3},4)),s||l([[t*r,63,74,2,.05,.61,.74],[c?30:14,72,84,8,.19,.51,.77],[44,68,82,14,.41,.49,.73],[62,52,72,18,.57,.34,.69],[77,29,54,14,.78,.17,.55],[84,1,39,12,.93,.05,.35],[83,-33,36,10,.89,.01,.41],[82,-64,44,6,.83,0,.49],[77,-97,55,.45,.63,0,.75]],{tone:.66,highlight:.74,lift:.18,shaded:.39},2),l([[42,48,53,1,.62,.2,.68],[65,42,53,13,.69,.26,.66],[78,19,34,17,.89,.12,.38],[81,2,23,12,.96,.06,.28],[77,-26,24,7,.95,0,.24],[79,-47,42,4,.79,0,.59],[77,-72,46,2,.72,0,.73],[72,-93,56,.25,.63,0,.74]],{tone:.56,highlight:.6,lift:.16,shaded:.41},3),!s&&!c&&l([[t*r,61,78,.8,.1,.41,.86],[t*r+6,67,92,2.5,.1,.36,.93],[2,63,100,2.65,.16,.15,.97],[23,50,103,3.06,.19,.11,.96],[40,33.5,95,2.86,.28,.14,.93],[52,21,82,2,.43,.1,.89],[64,4,62,.26,.49,.12,.85]],{tone:.97,shaded:.27,lift:.23,fine:!0,density:1.09},4);const h=t*r,d=c?5:0,f=(o?-5:0)+d;if(l([[h,s?75:62,s?68:76,.8,.1,.4,.83],[s?c?23:11:c?28:1,s?78:79,s?92:94,s?6:8,.1,.51,.83],[s?41:35+f,s?63:64+d,s?92:96,s?8:14,.26,.27,.91],[55+f,s?39:37+d,s?83:88,s?7:13,.33,.13,.91],[70,17+d,65,10,.58,.05,.76],[77,-14,49,9,.72,0,.69],[c?76:81,-46,49,7.5,.76,0,.62],[c?81:80,-77,56,6,.66,0,.73],[c?82:77,-107,69,5,.42,0,.89],[c?72:68,-131,92,3,.26,0,.92],[c?66:59,-152,119,.34,.16,0,.98]],{shaded:.24,tone:1.04,cuts:5,steps:50},6),!s&&!o&&l([[h,63,76,1,.1,.55,.91],[c?24:-8,68,c?91:94,4,.1,.38,.9],[c?39:25,c?56:54,c?91:100,c?4.55:5.55,.18,.13,.97],[c?54:46,c?36:28,c?85:92,5.26,.31,.08,.94],[c?68:64,c?11:7,65,4,.43,0,.9],[72,-25,55,2.9,.61,0,.79],[69,-56,52,1.8,.56,0,.85],[65,-84,61,.28,.38,0,.93]],{shaded:.28,lift:.25,steps:37},4),o)for(let u=0;u<3;u++){const m=u*8;l([[h,63,76,.6,.1,.44,.9],[m,76,92,7,.1,.3,.9],[19+m,52+m*.5,98-m*.18,10,.2,.31,.93],[35+m,36+m*.48,94-m*.28,7,.21,.2,.85],[46+m,22+m*.5,89-m*.61,4,.38,.1,.89],[52+m*1.1,8+m*.8,84-m*.87,.26,.53,.1,.75]],{tone:je(.86,1,u/2),density:1.06},2)}if(s){if(t>0){for(let u=0;u<8;u++){const m=u/7,g=a.rand(-2.6,3.6),v=a.rand(-1.3,1.6);a.fly([[-77,41,43,1,-.69,.39,.49],[-55,78+g,69,1.2,-.45,.51,.71],[-31,89+g+m*6,80+v,2,-.35,.54,.78],[-11,87+g+m*8,87+v-3*m,2.6,-.13,.5,.86],[14,74+g+m*10,90+v-6*m,2.1,.13,.4,.9],[36,62+g+m*8,85+v-5*m,1.6,.35,.26,.88],[54,52+g+m*6,76+v-4*m,.86,.51,.21,.8],[72,36+g+m*4,52+v,.32,.79,.16,.54]],{steps:29,cuts:u===4?2:1,density:a.rand(.63,.94),tone:a.rand(.78,1.13)})}l([[-78,39,43,4,-.77,.36,.53],[-59,65,69,12,-.55,.43,.72],[-35,78,84,15,-.33,.45,.83],[-11,76,93,15,-.05,.32,.95],[11,64,94,13,.09,.18,.98],[34,55,90,10,.31,.16,.92],[53,47,80,8,.49,.18,.83],[71,33,58,6,.73,.16,.65],[83,11,36,1,.94,.15,.32]],{tone:.98,shaded:.2,steps:42,cuts:6,emerge:.23,lift:.27},5),l([[-43,66,70,2,-.39,.34,.82],[-26,73,91,5,-.19,.31,.94],[-9,62,98,4,0,.24,.96],[11,51,98,4,.14,.16,.96],[32,46,92,3,.29,.15,.88],[58,37,78,1,.58,.12,.73],[71,24,63,.25,.69,.1,.68]],{tone:1.04,steps:31,fine:!0,density:.97,lift:.17},3)}l([[t*r,79,67,3,.06,.6,.75],[c?28:11,80,82,10,.21,.59,.78],[45,70,81,18,.36,.44,.77],[65,48,65,15,.62,.31,.73],[78,31,46,13,.82,.21,.46],[86,23,19,9,.93,.16,.28],[87,21,-14,6,.97,.15,-.11],[86,23,-49,1,.97,.19,-.18]],{tone:.94,shaded:.26,steps:34,emerge:.246},4),l([[t*r,67,77,2,.1,.36,.9],[c?26:11,71,88,7,.12,.36,.88],[44,56,81,11,.33,.21,.87],[65,41,66,8,.67,.25,.64],[82,25,39,9,.88,.09,.43],[83,4,23,5,.97,0,.21],[78,-31,33,.5,.92,0,.41]],{tone:.83,shaded:.32,cuts:4},3),l([[t*r,69,75,1,.13,.41,.87],[c?24:8,82,91,6,.18,.44,.84],[42,68,91,9,.36,.32,.8],[65,46,76,9,.65,.21,.71],[78,22,58,8,.89,.11,.48],[82,-8,42,7,.97,0,.34],[83,-41,47,6,.86,0,.47],[86,-73,63,4,.88,0,.39],[82,-98,74,2,.56,0,.79],[73,-118,84,.3,.59,0,.84]],{tone:.9,emerge:.23},3)}for(let u=0;u<(s?12:16);u++){const m=u/16,g=n(0,37),v=s?n(.25,.64):n(.42,1.52),p=n(-3,4),y=h+n(-5,5),_=n(.71,1.17),x=s?[[g,62+p,68-g*.14],[g+2,65+p,78-g*.15],[g+9,71+p,81-g*.14],[g+15,83+p,76-g*.19],[g+18,101+p,54-g*.23],[g+19,112+p,27]]:[[y,60+p,77],[y+5,66+p,88+2*m],[y+16,65+p+9*m,96],[y+27,58+p+12*m,95],[c?52:28,47+p+15*m,91],[c?63:44,31+p+17*m,85]];i.fly(x.map(([w,S,A],T)=>[t*w,S+_*Math.sin(T*1.7),A+n(-1.6,1.5),v]),{angle:.22*t,steps:19,density:s?n(.41,.58):n(.47,.83),tone:n(.68,1),fade:.23})}for(let u=0;u<13;u++){const m=(s?9:c?10:-9)+n(-8,10),g=n(-6,8),v=n(.49,.88),p=[[h,64,75],[8+m,70+g,91],[25+m,49+g,99],[42+m,29+g*.8,94],[61+m*.5,12+g*.75,68],[71+m*.38,-22+g,56],[71+m*.43,-58+g,54],[64+m*.51,-87+g*.41,61]];i.fly(p.map(([y,_,x],w)=>[y*t,_,x+n(-1.5,1.5),v*(1-.61*w/p.length)]),{angle:.35*t,density:n(.37,.65),tone:n(.79,1.13),steps:29})}for(let u=0;u<11;u++){const m=n(-19,32),g=n(1,11),v=n(.19,.54),p=n(-3,7),y=[[8,110,28-m*.5],[36,117+g,23-m],[70+p,96+g,17-m],[93+p,63,11-m],[95+p*.62,22,-4-m],[92,-12,-26-m],[86,-53,-51-m]];i.fly(y.map(([_,x,w],S)=>[_*t,x,w+n(-1,1),v*(1-.71*S/y.length)]),{angle:.82*t,density:n(.39,.69),tone:n(.87,1.19),steps:29})}}function t4(i,t){const e=t===1,n=t===2,s=i.rand;for(let o=0;o<(e?3:1);o++){const a=(e?[5,7,8]:[7,10,12])[o];for(let r=0;r<a;r++){const c=(r+s(.31,.69))/a*2-1,l=Math.abs(c),h=c<0?-1:1,d=Ee-c*.79+s(-.18,.18),u=(e?69:130)/a*s(1.57,2.12),m=(e?640:503)-(e?58:133)*l*l+s(-53,61)-(o===2?75:0),g=s(-1.53,1.53)+c*2.2,v=s(.84,1.2),p=s(.77,1.29),y=s(-7,4),_=s(-11,10),x=s(-.85,.85),w=[];if(e){const M=o/2;w.push([c*14,67,-128,11],[c*24,78+27*M,-151,19],[c*34,64+32*M,-177,21],[c*42,36+27*M,-195,21],[c*46,-23,-188-26*M,23])}else{const M=l*l,E=s(-8,10);w.push([c*74,-29+E,-79+28*M,9],[c*88,-56+E,-98+31*M,17],[c*90,-81+E,-110+26*M,21])}for(let M=0;M<=9;M++){const E=M/9,R=pe(E*1.87),L=pe(E),D=n?9:8.1,N=p*(Math.sin(g+E*D)*19+Math.cos(c*2.3+E*(D-1.13))*14),B=p*Math.cos(g*.47+E*D)*19+Math.cos(c*3.8+E*8.5)*10,G=(e?54:111)+Math.sin(E*4.45)*12,k=R*(N+_)+(e?-25+21*Math.cos(E*6.1-.33):8*Math.sin(E*7))+Math.sin(E*6)*7,j=c*G*je(1,v,L)+k+h*E*25,Y=je(-107,-m,E),q=1-Math.pow(E,2.7),it=e?-186:-127+27*l*l,st=e?-227:-168+16*l*l,pt=o*(e?13:12),lt=je(it,st,pe(E*3.31))+R*(B+y)*(e?1:.51)-pt+L*18,$=u*q*je(.84,1,R)+.31;w.push([j,Y,lt,$])}if(e){const M=Math.sin(d),E=Math.cos(d);for(let R=0;R<w.length;R++){const L=[1.1,1,.68,.34,.04][R]??0;w[R].push(M*.72,L,je(E,.12,L))}}const S=s(0,2*Ee),A=s(.94,1.12)*[.68,.92,1][o],T=o===2;if(i.lock(w,{angle:d,twist:x,cuts:T?3:5,steps:40,lift:s(.21,.43),phase:S,fine:T,tone:A,highlight:[.58,.93,1.03][o],density:T?.93:1.16,shaded:.36,fade:.13,emerge:.13}),o===0){const M=w.map(([E,R,L,D,...N])=>[E,R,L+6,D*.93,...N.map(B=>-B)]);i.lock(M,{angle:d+Ee-c*.95,twist:x*.65,lift:.37,tone:.58,phase:S,cuts:4,steps:29,density:1.32,highlight:.48})}const b=T?1:o===0?0:2;for(let M=0;M<b;M++){const E=s(-.46,.51)*u,R=s(12,37)*h,L=s(-41,39),D=w.map(([N,B,G,k,...j],Y)=>{const q=Y/(w.length-1),it=Math.sin(Ee*q),st=pe(q*1.9),pt=N+E+it*11*Math.sin(9*q+g)+R*q*q,lt=B+q*q*L,$=G-(e?16:11)*it+st*11*Math.sin(q*8+g*.8);return[pt,lt,$,(.45+k*.12)*(1-.7*q*q),...j]});i.fly(D,{angle:d,twist:x,lift:.2,steps:34,tone:s(.82,1.08),density:s(.61,.94)})}}}if(!e)for(const o of[-1,1]){const a=i.branch(77251+o);for(let r=0;r<4;r++){const c=r/3,l=d=>o*(d+c*24),h=[[l(54),7,-26-13*c,8],[l(53),-32,-37-17*c,14],[l(53),-75,-49-18*c,18],[l(59),-118,-77-18*c,21],[l(67),-157,-108-17*c,19],[l(76),-202,-135-15*c,17],[l(86),-242,-146-14*c,16],[l(93),-284,-161-10*c,10],[l(87),-326,-170-15*c,.3]];a.lock(h,{angle:o*(-.41+.52*c),cuts:4,steps:28,lift:.27,density:1.43,tone:.47+.1*c,highlight:.39,shaded:.21})}for(let r=0;r<5;r++){const c=r/4,l=s(-8,6),h=s(-5,5),d=[[(66+3*c)*o,49,-5-34*c,6],[(85+3*c)*o,22,-14-45*c,11],[(83+8*c)*o,-8,-23-47*c,15],[(79+15*c)*o,-50,-31-55*c,16],[(75+30*c)*o,-84,-43-63*c,18],[(74+42*c)*o,-121,-76-55*c,20],[(83+39*c)*o,-170,-116-48*c,19],[(103+28*c)*o,-213,-144-38*c,18],[(122+19*c+l)*o,-248,-157-37*c+h,14],[(118+25*c+l)*o,-285,-158-43*c+h,12],[(95+23*c+l)*o,-343,-164-51*c,7],[(94+36*c+l)*o,-398-c*68,-155-55*c,.2]],f=o*(1.07+c*.87);i.lock(d,{angle:f,cuts:4,lift:.27,twist:o*.31,steps:34,tone:.63+c*.27,shaded:.32});const u=d.map(([m,g,v,p],y)=>[m+o*12*Math.sin(y*.37),g-2,v+4,p*.18]);i.fly(u,{angle:f,cuts:1,steps:29,tone:.82})}}}function e4(i,t){const e=[[56,85,57,1.25,.59,.41,.58],[78,65,39,7.5,.74,.36,.46],[90,48,19,12,.94,.29,.25],[98,35,-5,13,.99,.27,.07],[98,24,-34,13,.97,.15,-.18],[91,13,-64,14,.92,.18,-.39],[80,1,-93,14,.81,.21,-.58],[62,-8,-119,14,.68,.19,-.79],[34,-18,-137,12,.29,.15,-.92],[0,-24,-145,10,0,.19,-.96]],n=a=>a.map(([r,c,l,h,d,f,u])=>[r*t,c,l,h,d*t,f,u]);i.lock(n(e),{cuts:5,steps:34,tone:.59,lift:.39,highlight:.51,density:1.47});const s=[[54,92,57,.55,.58,.62,.54],[66,85,57,3.7,.66,.56,.46],[78,74,47,5.8,.71,.53,.43],[85,66,39,7.3,.79,.42,.38],[91,56,31,6.4,.89,.29,.32],[95,48,20,4,.94,.21,.25],[98,42,11,.42,.98,.18,.22]];i.branch(4921+t).fly(n(s),{cuts:3,steps:24,tone:.95,density:1.13,lift:.31,emerge:.27,fade:.24});for(let a=0;a<3;a++){const r=[];for(let c=0;c<=75;c++){const l=c/75*9,[h,d,f,u,m,g,v]=cr(e,l/9),p=l*1.75+a*2*Ee/3,y=pe((l-.16)/1.45),_=u*(.38+.33*Math.sin(2*p))*y,x=u*.61*Math.cos(p);r.push([h+m*_,d+g*_+x,f+v*_,u*.68,m,g,v])}i.lock(n(r),{cuts:4,steps:73,lift:.54,density:1.11,tone:.86+.07*a,raised:1.73,fade:.035})}}const qn=16772538,Hi=15975782,qr=12153127,yd=[694446,1329027,1429722,1149899,1339806,3666414,813201,1030869];let xd=class{positions=[];colors=[];cuts=[];indices=[];far=[];palette=new Map;vertex(t,e){let n=this.palette.get(e);return n||(n=new Ht(e),this.palette.set(e,n)),this.positions.push(t.x*.001,t.y*.001,t.z*.001),this.colors.push(n.r,n.g,n.b),this.positions.length/3-1}face(t,e,n,s,o){const a=this.vertex(e,t),r=this.vertex(n,t),c=this.vertex(s,t);if(this.indices.push(a,r,c),this.far.push(a,r,c),o){const l=this.vertex(o,t);this.indices.push(c,l,a),this.far.push(c,l,a)}}surface(t,e,n){const o=Math.ceil(e*.43),a=this.positions.length/3,r=(c,l)=>a+Math.round(l*e/o)*(t+1)+Math.round(c*t/3);for(let c=0;c<o;c++)for(let l=0;l<3;l++){const h=r(l,c),d=r(l+1,c),f=r(l,c+1),u=r(l+1,c+1);this.far.push(h,d,u,u,f,h)}for(let c=0;c<=e;c++)for(let l=0;l<=t;l++){const h=this.vertex(...n(l/t,c/e));l&&c&&this.indices.push(h-t-2,h-t-1,h,h,h-1,h-t-2)}}wire(t,e,n,s=20,o=Hi){this.surface(4,s,(a,r)=>{const c=t(Math.min(1,r+.002)).sub(t(Math.max(0,r-.002))).normalize(),l=c.clone().cross(n).normalize(),h=l.clone().cross(c).normalize();return[t(r).addScaledVector(l,e*Math.sin(2*Ee*a)).addScaledVector(h,e*Math.cos(2*Ee*a)),a===.5?qr:o]})}fine(t,e,n=Hi){const s=t.clone().add(Vt(0,e,0)),o=t.clone().add(Vt(0,-e,0)),a=r=>t.clone().add(Vt(e*Math.sin(r*Ee*.5),0,e*Math.cos(r*Ee*.5)));for(let r=0;r<4;r++)this.face(n,s,a(r),a(r+1)),this.face(n,o,a(r+1),a(r))}make(){const t=new Me;return t.setAttribute("position",new Kt(this.positions,3)),t.setAttribute("color",new Kt(this.colors,3)),this.cuts.length&&t.setAttribute("jewelCoord",new Kt(this.cuts,2)),t.setIndex(this.indices),t.computeVertexNormals(),t}};function Fi(i,t,e,n){return(s,o,a)=>i.clone().addScaledVector(t,s).addScaledVector(e,o).addScaledVector(n,a)}function Ql(i){return t=>{const e=cr(i,t);return Vt(e[0],e[1],e[2])}}function P0(i,t,e,n,s=!1){const o=(l,h)=>{const d=Math.sin(Ee*h),f=Math.cos(10*Ee*h+.4),u=1-.29*Math.min(1,h*1.77)*Math.max(0,f)**6,m=n*Math.pow(Math.max(1e-4,d),.69)*(1.23-.41*h),g=-6*d+4*h*h,v=1.75*(1-Math.abs(l))*d;return t(e*h,g+l*m*(l<0?u:1),v+.6*d-4*h*h+.51*l)},a=[-1,-.82,-.07,.05,.88,1],r=[qr,qn,Hi,qr,qn,qr];if(i.surface(5,19,(l,h)=>[o(a[Math.round(l*5)],h),r[Math.round(l*5)]]),!s)return;const c=t(0,0,1).sub(t(0,0,0));i.wire(l=>o(1.34,l),.43,c,13,qn);for(let l=0;l<5;l++)i.fine(o(.44,.24+l*.11),.57,qn)}function To(i,t,e,n,s,o){const a=e(0,0,1).sub(e(0,0,0)).normalize(),r=[[0,1],[.21,.22],[1,0],[.22,-.14],[0,-1.18],[-.22,-.14],[-1,0],[-.21,.22]];for(let h=0;h<8;h++){const d=(f,u,m)=>e(r[f%8][0]*n*u,r[f%8][1]*s*u,m);i.face(h%2?Hi:qr,d(h,1,-.52),d(h+1,1,-.52),d(h+1,.86,.35),d(h,.86,.35)),i.face(h%2?qn:Hi,d(h,.86,.35),d(h+1,.86,.35),e(0,0,1.8))}for(const h of[-1,1])i.wire(d=>e(h*n*.74*Math.sin(.27+2.6*d),s*(.51*Math.cos(.27+2.6*d)-.06),.47),Math.min(.84,n*.054),a,12,Hi),i.fine(e(n*.61*h,s*.22,.42),Math.max(.55,n*.072),qn);function c(h,d,f){const u=h*Ee/4;return e(o*Math.sin(u)*d,o*Math.cos(u)*d*1.43,f)}const l=(h,d)=>t.cuts.push(d*Math.sin(h*Ee/4),d*Math.cos(h*Ee/4));for(let h=0;h<8;h++)i.face(h%2?qn:Hi,c(h,1.26,.88),c(h+1,1.26,.88),c(h+1,1,1.6),c(h,1,1.6)),l(h,1),l(h+1,1),l(h+1,.59),l(h,.59),l(h,.59),l(h+1,.59),l(0,0),t.face(yd[h],c(h,1,1.6),c(h+1,1,1.6),c(h+1,.59,1.6+.39*o),c(h,.59,1.6+.39*o)),t.face(yd[(h*3+3)%8],c(h,.59,1.6+.39*o),c(h+1,.59,1.6+.39*o),e(0,0,1.6+.64*o))}function n4(i,t,e,n){const s=n===2,o=Vt(e*(s?114:n===1?91:97),s?27:22,s?-9:n===1?6:19),a=Vt(e*.8,.12,.61).normalize(),r=Vt(e*.61,0,-.8).normalize(),c=a.clone().cross(r).multiplyScalar(e).normalize(),l=Fi(o,r,c,a);for(let f=0;f<4;f++){const u=[1.28,.94,.62,.27][f]-(s?.13:0),m=l(f*2,2-f*.75,1.6-.45*f),g=r.clone().multiplyScalar(Math.cos(u)).addScaledVector(c,Math.sin(u)),v=r.clone().multiplyScalar(-Math.sin(u)).addScaledVector(c,Math.cos(u)),p=Fi(m,g,v,a);P0(i,p,[66,69,54,35][f]*(s?.66:1),[6.4,6.8,6.2,4.6][f]*(s?.78:1),f<2)}for(const f of[-1,1]){const u=m=>l(17*m-8,f*(4.5+9*m-3.9*Math.sin(Ee*m)),1.8);i.wire(u,.83,a,15),i.fine(u(1),1.14)}const h=l(-1,0,3);To(i,t,Fi(h,r,c,a),13,18,5.8);const d=a.clone().negate();To(i,t,Fi(l(7,7,.35),r,c,d),8.1,12,3.5)}function i4(i,t){for(const s of[-1,1]){const o=Ql([[-1,42,88.8],[-1+s*11,45,87.9],[-1+s*21,49,85.6],[-1+s*34,54,79],[s*50,58,66],[s*65,55,51]]);i.wire(o,.55,Vt(0,0,1),24,qn);for(let c=0;c<10;c++){const l=o(.087*c+.08);i.fine(l,c%3===0?1.18:.77,c%3===0?qn:Hi)}const a=Ql([[-1,42,88.8],[-1+s*13,42,88.2],[-1+s*27,45,84],[-1+s*35,53,79]]);i.wire(a,.31,Vt(0,0,1),22,qn);const r=Fi(Vt(-1+s*16.7,43,87.1),Vt(s*.98,.18,0),Vt(-s*.18,.98,0),Vt(0,0,1));To(i,t,r,3,4.2,1.03)}const n=Fi(Vt(-1,41,88.5),Vt(1,0,0),Vt(0,.99,-.08),Vt(0,.08,.99));To(i,t,n,9.1,12,3.23),i.fine(n(0,-14.6,.3),1.05,qn),i.wire(s=>n(-14*s,9+19*s,1+s),.51,Vt(0,0,1),8)}function s4(i,t,e){const n=e===2,s=n?-24:-15,o=n?-155:-141;for(const r of[-1,1]){const c=Ql(n?[[r*112,24,-9],[r*110,18,-33],[r*99,6,-84],[r*78,-3,-124],[r*51,s+7,-144],[r*25,s,-154],[0,s,o]]:[[r*97,20,19],[r*101,16,-33],[r*93,8,-78],[r*79,0,-111],[r*51,s+5,-131],[r*25,s,-138],[0,s,o]]),l=Vt(0,1,0);i.wire(c,1.25,l,35);for(let u=0;u<13;u++)i.fine(c((u+.5)/13),1.54,qn);const h=u=>{const m=Math.sin(Ee*u);return c(.41+.59*u).add(Vt(r*m*1.1,-18*m,-(n?2.6:5.9)*m))};i.wire(h,.59,l,23);for(let u=0;u<12;u++)i.fine(h((u+.5)/12),u%2===0?1.5:.92,u%2===0?qn:Hi);const d=Fi(h(.59),Vt(r*.93,0,-.21),Vt(0,1,.08),Vt(0,.08,-1));To(i,t,d,5.3,8.1,1.94);const f=Fi(Vt(0,s-1,o-1),Vt(r*.9,.35,.18),Vt(-r*.33,.92,0),Vt(0,.04,-1));P0(i,f,42,4.9,!1)}const a=Fi(Vt(0,s,o-2),Vt(1,0,0),Vt(0,.99,.11),Vt(0,.12,-.99));To(i,t,a,18,23,7.6)}function o4(i,t){const e=Vt(0,68,-136);for(let n=-1;n<=1;n++){const s=o=>e.clone().add(Vt(30*Math.sin(o*2*Ee),26*Math.cos(o*2*Ee),n*6));i.wire(s,n?1.72:3.2,Vt(0,0,-1),36,n?qn:Hi)}for(const n of[-1,1]){const s=Fi(Vt(n*30,68,-136),Vt(0,0,-1),Vt(0,1,0),Vt(n,0,0));To(i,t,s,14,19,5.4);const o=Fi(Vt(n*27,72,-134),Vt(.48*n,.81,.31),Vt(-.75*n,.58,.16),Vt(.2*n,.3,-.92));P0(i,o,56,7.5,!0)}}function r4(i){const t=new xd,e=new xd;for(const n of[-1,1])n4(t,e,n,i);return i===0&&i4(t,e),i===1?o4(t,e):s4(t,e,i),{gold:t.make(),gems:e.make(),far:t.far}}function a4(){const i=new ts({vertexColors:!0,metalness:.76,roughness:.232,envMapIntensity:1.45,side:2,name:"Lucia • gilded plumage"}),t=new ra({vertexColors:!0,metalness:.35,roughness:.115,flatShading:!0,envMapIntensity:1.63,clearcoat:.85,clearcoatRoughness:.12,emissive:222344,emissiveIntensity:.33,side:2,name:"Lucia • star sapphire"});return c4(t),{gold:i,gems:t}}function c4(i){i.customProgramCacheKey=()=>"lucia.sapphire.1",i.onBeforeCompile=t=>{t.vertexShader=`attribute vec2 jewelCoord; varying vec2 vJewel;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vJewel=jewelCoord;`),t.fragmentShader=`varying vec2 vJewel;
`+t.fragmentShader.replace("#include <opaque_fragment>",`
        vec2 da=dFdx(vJewel),db=dFdy(vJewel);
        vec3 dx=-dFdx(vViewPosition),dy=-dFdy(vViewPosition);
        float sense=sign(da.x*db.y-da.y*db.x);
        vec3 tx=(dx*db.y-dy*da.y)*sense;
        vec3 ty=(dy*da.x-dx*db.x)*sense;
        tx*=inversesqrt(max(1.e-24,dot(tx,tx)));
        ty*=inversesqrt(max(1.e-24,dot(ty,ty)));
        vec3 eyeDir=normalize(vViewPosition);
        vec3 ray=refract(-eyeDir,normal,.568);
        float radius=length(vJewel);
        vec2 slide=vec2(dot(tx,ray),dot(ty,ray));
        vec2 exitAt=vJewel+slide*vec2(.64,.45)*(1.29-.78*radius);
        float slice=floor(atan(exitAt.y,exitAt.x+.00001)*1.27323954+.5)*.78539816;
        vec2 plane=vec2(cos(slice),sin(slice));
        vec3 facet=normalize(normal*.72+(tx*plane.x+ty*plane.y)*.68);
        vec3 bounce=reflect(ray,facet);
        float dist=dot(exitAt,plane);
        float streak=1.-smoothstep(.01,.074,abs(dist-.694));
        float stripe=1.-smoothstep(.0,.044,abs(radius-.91));
        float blue=clamp(.48-.52*bounce.y+.32*bounce.z+.12*streak,0.,1.);
        vec3 deep=mix(vec3(.003,.016,.102),vec3(.008,.634,.825),blue*blue);
        vec3 fireDir=normalize(vec3(-.47,.71,.55));
        float fire=pow(max(0.,dot(bounce,fireDir)),14.);
        float iris=smoothstep(.32,.87,dist);
        vec3 body=mix(outgoingLight*.58+deep*.63,outgoingLight*.81+deep*.29,iris);
        body+=vec3(.54,.963,1.13)*(fire*.88+.14*streak+.24*stripe);
        float visible=1.-smoothstep(.094,.39,max(length(da),length(db)));
        outgoingLight=mix(outgoingLight,body,visible);
        #include <opaque_fragment>
      `)}}function l4(){const e=new Uint8Array(1048576),n=ef(3319541),s=p=>{const y=Float32Array.from({length:p},()=>n(-1,1));return _=>{const x=_*p/1024,w=Math.floor(x),S=x-w;return je(y[w&p-1],y[w+1&p-1],S*S*(3-2*S))}},o=s(32),a=s(512),r=s(1024),c=s(512),l=s(256),h=s(1024),d=s(8),f=(p,y,_)=>Float32Array.from({length:1024},(x,w)=>p*Math.sin(2*Ee*(w/1024*y+_))),u=f(5.2,6,0),m=f(2.15,14,.153),g=f(.84,39,.811);for(let p=0;p<256;p++){const y=p*2*Ee/256,_=Math.sin(y),x=Math.cos(y*2+.7),w=Math.sin(y*4-.312),S=Math.sin(y+.4);for(let A=0;A<1024;A++){const T=(A+p*1024)*4,b=A+_*u[A]+x*m[A]+w*g[A]+S*d(A)*6.3,M=o(b),E=l(b),R=a(b),L=r(b+.65*w);e[T]=ms(.5+.19*M+.245*E+.157*R+.233*L)*255,e[T+1]=ms(.5+.16*M+.23*E+.21*c(b)+.04*_)*255,e[T+2]=ms(.56+.42*h(b)+.22*E+.11*R)*255,e[T+3]=ms(.5+.22*R+.45*c(b+.11))*255}}const v=new Ws(e,1024,256,1023);return v.name="Silk • fibre tilt, pigment and density",v.generateMipmaps=!0,v.minFilter=1008,v.magFilter=1006,v.wrapS=v.wrapT=1e3,v.anisotropy=2,v.needsUpdate=!0,v}function h4(){return{atlas:{value:l4()},chestFromHead:{value:new jt},drift0:{value:new Bt},drift1:{value:new Bt},drift2:{value:new Bt},silkTime:{value:0},gust:{value:0},wingLift:{value:0}}}const d4=`
attribute vec4 flow;
attribute vec4 dye;
uniform mat4 chestFromHead;
uniform float silkTime;
uniform float gust;
uniform float wingLift;
uniform vec2 drift0;
uniform vec2 drift1;
uniform vec2 drift2;
varying vec4 vDye;
varying vec3 vFibre;
varying vec2 vSilk;
mat3 curl(float forward, float side){
  float f=cos(forward),g=sin(forward),h=cos(side),i=sin(side);
  return mat3(h,i,0.,-f*i,f*h,g,g*i,-g*h,f);
}
`,u4=`
// Blend into the moving shoulder frame below the nape. A short front
// drape is pinned to the outside of the cuirass, beyond its raised rim.
vec3 P = position;
float fall = smoothstep(0.025,0.185,-P.y);
float back = 1.-smoothstep(-.022,.05,P.z);
float t = clamp((-P.y-.071)*1.91,0.,1.);
vec2 swing = mix(mix(drift0,drift1,t),mix(drift1,drift2,t),t);
float phase = flow.w*mix(.19,1.,smoothstep(.087,.404,-P.y));
float wind = sin(2.05*silkTime-6.2*t+phase)*.008
           + sin(3.5*silkTime-5.1*t+phase*.34)*(.009+.014*gust);
float flutter = sin(2.6*silkTime-6.1*t+phase*1.3)*(.012+.013*gust);
float side = fall*(swing.x + wind) * mix(.29,1.,back);
float aft = fall*mix(-.014-.07*abs(swing.y)+.5*flutter,swing.y+flutter,back);
mat3 Q = curl(aft,side);
vec3 pivot = vec3(0.,-.075,mix(.116,-.161,back));
vec3 B = Q*(P-pivot) + pivot;
// The cuirass shields the locks that drape in front. Their free ends
// lift around the edge of its pauldron, with a gentler independent sway.
float veil = smoothstep(.026,.062,P.z)*smoothstep(.087,.395,-P.y);
float loosen = veil*gust;
B.x += sign(P.x)*loosen*(.084+.013*gust+.63*wind)+veil*.13*flutter;
B.y += loosen*(.033+.017*gust+.33*flutter);
B.z -= loosen*(.047+.28*wind);
// The shoulder feathers lift as they open. Keep the long lower layers
// behind their raised edge without moving the roots or the jewellery.
float mantle=wingLift*back*smoothstep(.047,.226,-P.y);
B.z -= mantle*(.024+.015*smoothstep(.047,.168,abs(P.x)));
B.x *= 1.-.052*mantle;
B.y += mantle*(.003+.006*abs(swing.y));
B.x += (1.-back)*smoothstep(.005,.088,-P.y)*(.064*wind);
mat3 rot = mat3(chestFromHead);
float attachment = smoothstep(.008,mix(.205,.344,back),-P.y);
vec3 carried=(chestFromHead*vec4(B,1.)).xyz;
// Counter the rise of the shoulder attachment. At the steepest bank
// a second correction keeps the moving shaft from folding over itself.
float rise=(chestFromHead*vec4(0.,-.07,-.146,1.)).y+.07;
float pull=back*max(0.,rise);
carried.y-=(.67+.74*wingLift)*pull;
carried.z-=.59*wingLift*pull;
P = mix(B,carried,attachment);
mat3 strandTransform = (mat3(1.)*(1.-attachment)+rot*attachment)*Q;
vFibre = normalMatrix * strandTransform * flow.xyz;
vDye = dye;
vSilk = uv;
`,f4=`
varying vec4 vDye;
varying vec3 vFibre;
varying vec2 vSilk;
uniform sampler2D atlas;
vec4 filament;
vec3 hairT;
`,p4=`
filament = texture2D(atlas,vSilk);
float d = abs(vDye.x);
float strandCoverage = 1.-smoothstep(.49,1.,d);
float alpha = vDye.y * strandCoverage * (.36+1.10*filament.b);
#ifdef TRANSLUCENT_SILK
  alpha = mix(vDye.y * strandCoverage,alpha,.56);
  if (alpha < .029) discard;
  diffuseColor.a = min(1.,alpha * (.13+.86*alpha));
#elif defined(ALPHA_TO_COVERAGE)
  // Vary the sample mask across a strand's boundary. Keep the same
  // threshold for the centre, and leave translucent flyaways independent.
  float halfEdge = clamp(.58*fwidth(alpha),.064,.353);
  diffuseColor.a = smoothstep(.405-halfEdge,.405+halfEdge,alpha);
  if (diffuseColor.a <= 0.) discard;
#else
  if (alpha < .405) discard;
#endif
float dyeLight = smoothstep(.04,.75,dot(diffuseColor.rgb,vec3(.299,.587,.114)));
float pigment = (.098+.96*filament.r+1.445*filament.r*filament.r) * (1.-.47*d*d);
vec3 pearl=mix(vec3(.83,.84,.85),vec3(.328,.363,.434),dyeLight);
vec3 root=mix(vec3(.71,.757,.90),vec3(1.),smoothstep(.37,.89,vDye.z));
diffuseColor.rgb *= pearl * root * max(.028,pow(vDye.z,1.59) * pigment);
hairT = normalize(vFibre);
`,m4=`
varying vec3 vViewPosition;

struct LambertMaterial {
  vec3 diffuseColor;
  float specularStrength;
};

void RE_Direct_Lambert(const in IncidentLight light, const in vec3 p,
                        const in vec3 N,const in vec3 view,const in vec3 Nc,
                        const in LambertMaterial material, inout ReflectedLight sum){
  vec3 L = light.direction;
  float nl = dot(N,L);
  float front = clamp(nl*.7+.30,.0,1.);
  float cylindrical = sqrt(max(0.,1.-pow2(dot(hairT,L))));
  float translucency = max(-nl,.0)*(.09+.23*abs(vDye.x));
  vec3 pigment = material.diffuseColor;
  sum.directDiffuse += light.color * (front*.84+.11+translucency)
                  * mix(.58,1.,cylindrical) * pigment * RECIPROCAL_PI;

  // Shifted, anisotropic reflection and through-fibre scattering lobes.
  // The surface normal steers the cuticle tilt. Individual fibres sample
  // different offsets so the highlight breaks into fine moving strands.
  vec3 H=normalize(view+L);
  float B=dot(hairT,H);
  float W=dot(N,H);
  float variation=(filament.g-.5)*.31;
  float primary = exp2(-158. * pow2(B + W*(variation+.074)));
  float secondary = exp2(-48. * pow2(B + W*(variation-.19)));
  float glint=clamp((filament.a-.5)*1.75+.91,.12,1.65);
  float response = (.16+.84*front) * glint * vDye.w * smoothstep(.0,.74,vDye.z);
  response *= mix(.74,1.42,smoothstep(.036,.46,dot(diffuse,vec3(.3,.5,.2))));
  vec3 lobe = vec3(.127,.133,.161)*primary
            + (vec3(.023,.020,.017)+pigment*.157)*secondary;
  sum.directSpecular += light.color * response * lobe;
}

void RE_IndirectDiffuse_Lambert(const in vec3 irradiance, const in vec3 p,
                                 const in vec3 N,const in vec3 view,const in vec3 Nc,
                                 const in LambertMaterial material, inout ReflectedLight sum){
  vec3 tint=vec3(.94,.972,1.085);
  sum.indirectDiffuse += irradiance * RECIPROCAL_PI * material.diffuseColor * .71 * tint;
  float fresnel = pow2(1.-abs(dot(N,view)));
  float film = exp2(-5.5*pow2(dot(hairT,view)+.16));
  sum.indirectSpecular += irradiance * tint * (.004+.027*fresnel) * film
                       * (.3+filament.a) * vDye.w;
}
#define RE_Direct RE_Direct_Lambert
#define RE_IndirectDiffuse RE_IndirectDiffuse_Lambert
`;function g4(i){function t(o,a){return o.customProgramCacheKey=()=>"silk-v3-"+a,o.onBeforeCompile=r=>{Object.assign(r.uniforms,i),r.vertexShader=d4+r.vertexShader.replace("#include <uv_vertex>",u4).replace("#include <beginnormal_vertex>","vec3 objectNormal = strandTransform * normal;").replace("#include <begin_vertex>","vec3 transformed=P;"),r.fragmentShader=(a==="fine"?`#define TRANSLUCENT_SILK
`:"")+f4+r.fragmentShader.replace("#include <map_fragment>",p4).replace("#include <lights_lambert_pars_fragment>",m4).replace("#include <normal_fragment_begin>",`
          vec3 normal=normalize(vNormal);
          normal *= dot(normal,vViewPosition)<.0 ? -1. : 1.;
        `).replace("#include <envmap_fragment>",`
          outgoingLight += reflectedLight.directSpecular + reflectedLight.indirectSpecular;
        `)},o}const e=t(new lc({side:2}),"colour"),n=t(new lc({side:2,transparent:!0,depthWrite:!1}),"fine");n.forceSinglePass=!0;const s=t(new Tu({depthPacking:3201,side:2}),"shadow");return e.name="Moonlit silk • strands",n.name="Moonlit silk • filaments",{core:e,fine:n,shadow:s}}class _l{constructor(t,e){this.rate=t,this.damp=e}rate;damp;x=0;y=0;dx=0;dy=0;to(t,e,n){const s=this.rate*this.rate,o=1/(1+this.rate*this.damp*n);this.dx=(this.dx+s*(t-this.x)*n)*o,this.dy=(this.dy+s*(e-this.y)*n)*o,this.x+=this.dx*n,this.y+=this.dy*n}}class v4{constructor(t,e,n){this.head=t,this.shoulders=e,this.root.name="Lucia • moonlit silk",this.head.add(this.root),this.setLook(n)}head;shoulders;root=new re;style=-1;close=!0;levels=[];styles=new Map;links=h4();materials={...g4(this.links),...a4()};shoulderOffset=new jt().makeTranslation(0,.22,.012);relative=new bi;previous=new bi;change=new bi;cold=!0;a=new _l(16,1.68);b=new _l(13,1.54);c=new _l(11,1.33);clear(){for(const t of this.styles.values())for(const{near:e,far:n}of t)e.dispose(),e!==n&&n.dispose();this.styles.clear(),this.levels=[],this.root.clear()}attach(t,e){const n=t.geometry;let s=n;if(e){s=new Me;for(const o in n.attributes)s.setAttribute(o,n.attributes[o]);s.setIndex(e),s.boundingSphere=n.boundingSphere,this.close||(t.geometry=s)}this.levels.push({mesh:t,near:n,far:s}),this.root.add(t)}setDetail(t){if(this.close!==t){this.close=t;for(const{mesh:e,near:n,far:s}of this.levels)e.geometry=t?n:s}}sampleMask(t){const e=this.materials.core;e.alphaToCoverage!==t&&(e.alphaToCoverage=t,e.needsUpdate=!0)}setLook(t){const{core:e,fine:n,shadow:s}=this.materials;e.color.set(t.hair),n.color.copy(e.color);const o=t.hairStyle===1||t.hairStyle===2?t.hairStyle:0;if(o===this.style)return;this.style=o,this.root.clear();const a=this.styles.get(o);if(a){this.levels=a;for(const{mesh:u,near:m,far:g}of a)u.geometry=this.close?m:g,this.root.add(u);return}this.levels=[],this.styles.set(o,this.levels);const r=new C0(11530924+o);for(const u of[-1,1])Jv(r,u,o),Qv(r,u,o),o===2&&e4(r,u);t4(r,o);const c=new ae(r.opaque.pack(),e);c.name="Lucia • combed strands",c.castShadow=c.receiveShadow=!0,c.customDepthMaterial=s;const l=new ae(r.wisps.pack(),n);l.name="Lucia • flyaways",l.receiveShadow=!0;const h=r4(o),d=new ae(h.gold,this.materials.gold),f=new ae(h.gems,this.materials.gems);d.name="Lucia • wing combs",f.name="Lucia • diadem",this.attach(c,r.opaque.far),this.attach(l,r.wisps.far),this.attach(d,h.far),this.attach(f)}update(t,e,n){const s=this.links;this.head.updateWorldMatrix(!0,!1),this.shoulders.updateWorldMatrix(!0,!1);const o=s.chestFromHead.value.copy(this.head.matrixWorld).invert().multiply(this.shoulders.matrixWorld).multiply(this.shoulderOffset);this.relative.setFromRotationMatrix(o).normalize(),this.cold&&this.previous.copy(this.relative),this.cold=!1,this.change.copy(this.previous).invert().multiply(this.relative),this.previous.copy(this.relative);const a=2/Math.max(.01,t),r=Li.clamp(this.change.y*a,-4,4),c=Li.clamp(this.change.x*a,-4,4),l=n.action==="flight"||n.action==="glide",h=l?.695:.523,d=this.shoulders.matrixWorld.elements,f=Li.clamp(Math.atan2(-d[9],d[5]),0,.94),u=ms(Math.abs(n.speed)/8),m=u*(.47+.53*Math.max(0,Math.cos(n.moveAngle??0))),g=Li.clamp(n.turn*.053,-.35,.35),v=Math.sin(e*1.34)*.045+Math.sin(e*2.02+.98)*.023,p=g-.063*r+v-.19*u*Math.sin(n.moveAngle||0),y=Li.clamp(.026+.033*Math.sin(e*1.67+.21)+.032*c+h*m+(l?.129:0)-n.vy*.024-.86*f,-.024,.65);let _=Math.min(.16,t);for(;_>0;){const w=Math.min(.011111111111111112,_);this.a.to(.65*p,.7*y,w),this.b.to(this.a.x*1.28+.21*p,this.a.y*1.21+.13*y,w),this.c.to(this.b.x*1.24,this.b.y*1.1,w),_-=w}s.drift0.value.set(this.a.x,Math.max(-.02,this.a.y)),s.drift1.value.set(this.b.x,Math.max(-.05,this.b.y)),s.drift2.value.set(this.c.x,Math.max(-.09,this.c.y)),s.silkTime.value=e;const x=l||n.airborne||n.viewer&&n.pose===2?1:0;s.wingLift.value+=(x-s.wingLift.value)*(1-Math.exp(-Math.min(t,.16)*12)),s.gust.value+=(m-s.gust.value)*(1-Math.exp(-Math.min(t,.16)*6.1))}dispose(){this.clear(),this.links.atlas.value.dispose(),Object.values(this.materials).forEach(t=>t.dispose()),this.root.removeFromParent()}}async function y4(){await Promise.all([J3(),Hv()])}const Ml={viewer:!0,airborne:!1,pose:0,speed:0,vy:0,phase:0,action:"idle",combat:!1,tier:0,blade:void 0,lookX:0,lookY:0,turn:0,moveAngle:0};class x4{body;root;head;hair;constructor(t){this.body=new Mv(t),this.root=this.body.root,this.root.name="성기사 리시아",this.head=new jv(this.body.head,t),$v(this.body.head,this.head.shapes[0].material,this.body.throat),this.hair=new v4(this.body.head,this.body.shoulders,t)}close=!0;setDetail(t){if(t!==this.close){this.close=t,this.head.setDetail(t);for(const e of[this.hair,this.body])e.setDetail?.(t)}}setLook(t){this.body.setLook(t),this.head.setLook(t),this.hair.setLook(t)}update(t,e,n){this.body.update(t,e,n),this.head.update(t,e,n),this.hair.update(t,e,n)}dispose(){this.hair.dispose(),this.head.dispose(),this.body.dispose()}}const Nt=[{id:"dawn",name:"여명의 노대",x:0,y:0,z:6,r:14},{id:"gate",name:"백환의 참배길",x:0,y:0,z:-38,r:20},{id:"bloom",name:"화관의 성수",x:-56,y:9,z:-67,r:19},{id:"falls",name:"벽류의 정원",x:54,y:-4,z:-79,r:20},{id:"spire",name:"천문의 누각",x:-29,y:19,z:-119,r:16},{id:"bell",name:"천궁의 종루",x:0,y:11,z:-186,r:29}],bl={x:0,y:0,z:11},nf=[{x:0,y:0,z:-8.5,w:7,d:7},{x:0,y:0,z:-17.6,w:7,d:6}],Zn=[{pillars:[[-4.4,-4.5,.72,6.3,1],[4.4,-4.5,.72,6.3,1],[-9.3,-2,.58,6.3,1],[9.3,-2,.58,6.3,1],[-10.4,4,.56,2.3,0],[10.4,4,.56,6.3,1],[6.3,7.8,.58,3.9,0],[-5.4,10,.55,6.1,2],[-5.3,-10.2,.4,1.8,0],[5.3,-10.2,.4,3.8,2]],arches:[[0,1,4.9,2],[0,2,3],[1,3,3],[3,5,3]],trees:[[-6.85,3.9,.75],[8.5,-7.2,.48]],beds:[[-6.85,3.9,4.22],[-7.9,-3,3.25],[8,3.6,4.2],[8.5,-7.2,2.55],[5.8,9.8,2.1],[-5.8,9.8,2.1]],pools:[]},{pillars:[[-12.8,10,.64,8,1],[-12.8,2,.64,8,1],[-12.8,-6,.64,8,1],[12.8,10,.64,8,1],[12.8,2,.64,8,1],[12.8,-6,.64,3,0],[-5.8,-16,.88,9,3],[5.8,-16,.88,9,3],[-15.2,-9,.5,3,0],[15.2,-9,.5,5.3,2],[-6.8,16.6,.51,4.8,2],[6.8,16.6,.51,4.8,2]],arches:[[0,1,4,1],[1,2,4],[3,4,4,1],[6,7,6.75,3]],trees:[[15,7,.65],[-15,-4,.58]],beds:[[-12.8,9,4.05],[-15,-4.3,4.3],[14,6.5,4.5],[12,-10.5,3.7],[-7.2,-14.6,3.5],[6.8,-14.6,3.6]],pools:[]},{pillars:[[13,6,.64,5.7,1],[13,-2,.64,5.7,1],[12,-9,.5,2,0],[-13,7,.62,1.4,0],[5,-15.7,.54,5.6,2],[-3,15,.56,4.1,2]],arches:[[0,1,3.8,1]],trees:[[-8,-8,2.2],[6,-13.2,.58]],beds:[[-8,-8,7.65],[-13,2.5,5.45],[10.5,-10,4.4],[12.6,5,4.8],[-6,13,4.25],[3,-14,4.25]],pools:[[-11,7,4.1]]},{pillars:[[-12,-9,.59,7.5,1],[-15.8,-2,.59,7.5,1],[-14,6.5,.61,7.5,1],[3,-16.7,.73,8.3,3],[14.5,-9.2,.73,8.3,3],[11.2,11.4,.52,2.2,0],[-8.5,13,.56,5.2,2]],arches:[[0,1,3.8],[1,2,4.25,1],[3,4,7]],trees:[[-9.6,11.8,.76],[9.3,-14.3,.47]],beds:[[-8.9,11.6,4.6],[-14,.35,5.2],[9.3,-14.3,2.8],[6,14.4,3.8],[-5,-14.1,4.05]],pools:[[6.4,-9,6.15],[12.6,-4.5,6.2],[15.7,2.1,5.25],[-10,-9.1,4.3]]},{pillars:[[-10,-8,.76,12,3],[-12.6,.5,.5,7.4,2],[-10,8,.54,8,2],[10,-8,.76,12,3],[12.6,.5,.5,7.4,2],[10,8,.54,8,2]],arches:[[0,3,12,3]],trees:[[-7.7,10,.44]],beds:[[-7.7,10.2,3],[-11.4,-5.5,3],[11.2,6.5,2.6]],pools:[]},{pillars:[[-10,-20,.98,14,3],[10,-20,.98,14,3],[-17,-16,.77,11.5,1],[17,-16,.77,11.5,1],[-22,-9,.75,11.5,1],[22,-9,.75,11.5,1],[-24,0,.75,11.5,1],[24,0,.75,11.5,1],[-22,9,.75,5.3,0],[22,9,.75,11.5,1],[-15,19,.73,10,2],[15,19,.73,10,2],[-7.5,24,.6,5.4,2],[7.5,24,.6,5.4,2]],arches:[[0,1,12,3],[2,4,4.8,1],[3,5,4.8,1],[4,6,4.8],[5,7,4.8],[7,9,4.8,1]],trees:[[-20.3,11,.8],[18.2,-15.6,.71]],beds:[[-20,10.2,5.2],[18,-15,5.2],[21,8,5.8],[-17.1,-16,4.7]],pools:[]}],Ac=Nt.flatMap(({x:i,y:t,z:e},n)=>{const{pillars:s,trees:o}=Zn[n];return[...s.map(([a,r,c,l,h])=>({x:i+a,y:t,z:e+r,r:c,h:l*(h===3?1.5:h===2?1.15:1)})),...o.map(([a,r,c])=>({x:i+a,y:t,z:e+r,r:c,h:c*8}))]});function _d(i,t){for(let e=0;e<Nt.length;e++){const n=Nt[e],s=i-n.x,o=t-n.z;if(s*s+o*o>n.r*n.r)continue;const{pools:a,beds:r}=Zn[e];for(const[c,l,h]of a)if((s-c)**2+(o-l)**2<h*h)return 2;for(const[c,l,h]of r)if((s-c)**2+(o-l)**2<h*h)return 1;break}return 0}const tc=[{x:27,y:-19,z:-222,r:9,h:93},{x:-27,y:-19,z:-222,r:9,h:93},{x:40,y:-19,z:-103,r:7,h:50},{x:-56,y:-19,z:-129,r:7,h:69}];Ac.push(...tc,{x:0,y:19.6,z:-206,r:3.35,h:10.8},{x:-29,y:28.7,z:-127,r:1.46,h:6.19});const de=(i,t,e)=>Math.max(t,Math.min(e,i)),Ve=(i,t,e,n)=>t+(i-t)*Math.exp(-e*n),Xn=i=>Math.atan2(Math.sin(i),Math.cos(i)),ks=(i,t,e,n)=>Xn(t+Xn(i-t)*Math.exp(-e*n)),Gn=(i,t)=>Math.atan2(t.x-i.x,t.z-i.z),nn=(i,t)=>Math.hypot(t.x-i.x,t.z-i.z),fs=(i,t,e=1)=>i.set(Math.sin(t)*e,0,Math.cos(t)*e);function _4(i,t){const e=t.held,n=+e.has("KeyD")-+e.has("KeyA"),s=+e.has("KeyW")-+e.has("KeyS"),o=Math.sin(t.yaw),a=Math.cos(t.yaw);return i.set(s*o-n*a,0,s*a+n*o).normalize()}function sf(i,t=0){for(let e=0;e<Nt.length;e++){const n=Nt[e];if((i.x-n.x)**2+(i.z-n.z)**2<=(n.r+t)**2)return e}return-1}function Xr(i,t=.12){const e=sf(i,t);if(e>=0)return Nt[e].y;for(const n of nf)if(Math.abs(i.x-n.x)<=n.w*.5+t&&Math.abs(i.z-n.z)<=n.d*.5+t)return n.y;return-1/0}function po(i,t,e){const n=i.x-t.x,s=i.z-t.z,o=n*n+s*s;if(o>=e*e)return!1;if(o<1e-10)i.z+=e;else{const a=e/Math.sqrt(o)-1;i.x+=n*a,i.z+=s*a}return!0}function of(i,t,e){for(const n of Ac)i.y+e>n.y&&i.y<n.y+n.h&&po(i,n,t+n.r)}function wl(i,t,e){const n=nn(i,t);if(n>e){const s=e/n;i.x=t.x+(i.x-t.x)*s,i.z=t.z+(i.z-t.z)*s}}function M4(i,t){for(const e of Nt)Math.max(t,i.y)<e.y-.14&&po(i,e,e.r+.32);i.x=de(i.x,-115,115),i.z=de(i.z,-243,58)}function Md(i,t,e=0){const n=i.x-t.pos.x,s=i.z-t.pos.z;if(t.shape==="beam"){const a=Math.sin(t.yaw),r=Math.cos(t.yaw),c=n*a+s*r;return c>=-e&&c<=t.radius+e&&Math.abs(n*r-s*a)<=t.width*.5+e}const o=Math.hypot(n,s);return o>t.radius+e?!1:t.shape==="ring"?o+e>=t.radius-t.width:t.shape==="cone"?o<=e||Math.abs(Xn(Math.atan2(n,s)-t.yaw))<=t.angle*.5+e/Math.max(.1,o):!0}function b4(i,t,e){if(!Number.isFinite(i))return t;if(e<=0)return i;const n=Xn(t-i),s=19.8*e,o=Math.abs(n);if(o<=.65*s)return t;const a=Math.min(1,(1.35*s-o)/(.7*s)),r=s*(1-.35*Math.max(a,0)**2);return Xn(i+Math.sign(n)*r)}const H=(i=0,t=0,e=0)=>new I(i,t,e),In=H(0,1,0),na=H(1,0,0),br=H(0,0,1),{PI:hn,cos:ue,sin:kt,abs:rf,hypot:$i,min:Ki,max:oi}=Math,rt=hn*2,ai=(i,t=1,e=0)=>H(kt(i)*t,e,ue(i)*t),le=(i,t=0,e=0,n=0)=>H(i.x+t,i.y+e,i.z+n),ut=(i,t,e,n=0)=>le(i,kt(t)*e,n,ue(t)*e),pc=(i,t,e=.5)=>i.clone().lerp(t,e),L0=(i,t,e)=>i.clone().addScaledVector(t,e),af=(i,t=0,e=1)=>Ki(e,oi(t,i));function Qe(i){return(t=0,e=1)=>(i=Math.imul(i,1664525)+1013904223>>>0,t+(e-t)*i/4294967296)}const bd=new Map;function mc(i){if(typeof i!="number")return i;let t=bd.get(i);return t||bd.set(i,t=new Ht(i)),t}const kn=(i,t)=>mc(i).clone().multiplyScalar(t),ji=(i,t,e=.5)=>mc(i).clone().lerp(mc(t),e);class Ce{constructor(t,e=na,n=In,s=br){this.o=t,this.x=e,this.y=n,this.z=s}o;x;y;z;p(t,e,n=0){return this.o.clone().addScaledVector(this.x,t).addScaledVector(this.y,e).addScaledVector(this.z,n)}n(t,e,n=0){return H().addScaledVector(this.x,t).addScaledVector(this.y,e).addScaledVector(this.z,n)}shift(t,e,n=0){return new Ce(this.p(t,e,n),this.x,this.y,this.z)}}function Fe(i,t=0){return new Ce(i,ai(t+hn*.5),In,ai(t))}function D0(i,t){const e=t.clone().sub(i).normalize();return new Ce(pc(i,t),e,In,H().crossVectors(e,In).normalize())}function w4(i,t){const e=H().crossVectors(t,rf(t.z)>.98?na:br).normalize();return new Ce(i,e,t,H().crossVectors(e,t))}const S4=H(),E4=H(),wd=(i,t,e)=>S4.subVectors(t,i).cross(E4.subVectors(e,i)).normalize();class Rc{stream=new Float32Array(1056);indices=new Uint16Array(192);size=0;used=0;get count(){return this.size}add(t,e,n,s=0,o=0,a=1){const r=this.size++,c=mc(n),l=r*11;if(l>=this.stream.length){const d=new Float32Array(this.stream.length*2);d.set(this.stream),this.stream=d}const h=this.stream;return h[l]=t.x,h[l+1]=t.y,h[l+2]=t.z,h[l+3]=e.x,h[l+4]=e.y,h[l+5]=e.z,h[l+6]=c.r*a,h[l+7]=c.g*a,h[l+8]=c.b*a,h[l+9]=s,h[l+10]=o,r}illuminate(t,e){const n=this.stream,s=new Ht;for(let o=t*11;o<this.size*11;o+=11)e(n[o],n[o+1],n[o+2],s),n[o+6]*=s.r,n[o+7]*=s.g,n[o+8]*=s.b}join(t,e,n,s){const o=this.size>=65535||Math.max(t,e,n,s??0)>=65535;if(this.used+6>this.indices.length||o&&this.indices instanceof Uint16Array){const c=o?Uint32Array:Uint16Array,l=new c(this.indices.length*2);l.set(this.indices),this.indices=l}const a=this.indices;let r=this.used;a[r++]=t,a[r++]=e,a[r++]=n,s!==void 0&&(a[r++]=n,a[r++]=s,a[r++]=t),this.used=r}tri(t,e,n,s,o=1){const a=wd(t,e,n);if(a.lengthSq()<.5)return;const r=this.add(t,a,s,0,0,o);this.add(e,a,s,e.distanceTo(t)*.4,0,o),this.add(n,a,s,0,n.distanceTo(t)*.4,o),this.join(r,r+1,r+2)}quad(t,e,n,s,o,a=1,r,c){if(t.equals(e)||e.equals(n))return this.tri(t,n,s,o,a);if(n.equals(s)||s.equals(t))return this.tri(t,e,n,o,a);const l=wd(t,e,s);r??=e.distanceTo(t)*.4,c??=s.distanceTo(t)*.4;const h=this.add(t,l,o,0,0,a);this.add(e,l,o,r,0,a),this.add(n,l,o,r,c,a),this.add(s,l,o,0,c,a),this.join(h,h+1,h+2,h+3)}build(){const t=new Me,e=new Mu(this.stream.slice(0,this.size*11),11);return t.setAttribute("position",new Vi(e,3,0)),t.setAttribute("normal",new Vi(e,3,3)),t.setAttribute("color",new Vi(e,3,6)),t.setAttribute("uv",new Vi(e,2,9)),t.setIndex(new xe(this.indices.slice(0,this.used),1)),t.computeBoundingSphere(),this.size=this.used=0,t}}class On{constructor(t=!1){this.simplified=t}simplified;clay=new Map;at(t){let e=this.clay.get(t);return e||this.clay.set(t,e=new Rc),e}get stone(){return this.at("stone")}get gold(){return this.at("gold")}get gem(){return this.at("gem")}get far(){return this.at("far")}get grove(){return this.at("grove")}mount(t,e,n=!0){for(const[s,o]of this.clay){if(!o.count)continue;const a=new ae(o.build(),e.material[s]);a.name=s,a.castShadow=n&&["stone","basalt","bark","gem","grove","cloth"].includes(s),a.receiveShadow=n&&!["water","fall","glow","shade","far","grove","cloth"].includes(s),a.matrixAutoUpdate=!1,a.updateMatrix(),s==="dial"&&(a.renderOrder=-3),s==="shade"&&(a.renderOrder=-2),t.add(a)}this.clay.clear()}}function nt(i,t,e,n,s=16,o=0,a=rt,r=!1,c=.42){const l=t instanceof Ce?t:new Ce(t),h=e.length-1,d=Array.from({length:s+1},(m,g)=>{const v=o+a*g/s;return l.n(kt(v),0,ue(v))});let f=0;const u=H();for(let m=0;m<h;m++){const[g,v,p=1]=e[m],[y,_,x=1]=e[m+1],w=_-v,S=y-g,A=$i(w,S);if(A<1e-7||!v&&!_)continue;const T=oi(v,_)*a*c/s,b=l.p(0,g),M=l.p(0,y),E=(R,L)=>{i.add(u.copy(b).addScaledVector(d[R],v),L,n,R*T,f,p),i.add(u.copy(M).addScaledVector(d[R],_),L,n,R*T,f+A*c,x)};for(let R=0;R<=s&&!(r&&R===s);R++){const L=r?pc(d[R],d[R+1]).normalize():d[R].clone();L.multiplyScalar(S/A).addScaledVector(l.y,-w/A);const D=i.count;E(R,L),r&&E(R+1,L),R<s&&(v?_?i.join(D,D+2,D+3,D+1):i.join(D,D+2,D+3):i.join(D,D+3,D+1))}f+=A*c}}function Vn(i,t,e,n,s,o,a=!1){const r=e*.5,c=n*.5,l=s*.5,h=t.p(-r,-c,l),d=t.p(r,-c,l),f=t.p(r,c,l),u=t.p(-r,c,l),m=t.p(-r,-c,-l),g=t.p(r,-c,-l),v=t.p(r,c,-l),p=t.p(-r,c,-l);i.quad(h,d,f,u,o),i.quad(g,m,p,v,o),i.quad(d,g,v,f,o),i.quad(m,h,u,p,o),i.quad(u,f,v,p,o),a||i.quad(m,g,d,h,o,.81)}function qe(i,t,e,n,s=6,o=.5,a,r=0){let c,l=0;const h=rt*(typeof e=="number"?e:e[0])*o;for(let d=0;d<t.length;d++){const f=t[d],u=t[Ki(t.length-1,d+1)].clone().sub(t[oi(0,d-1)]).normalize();d&&(l+=t[d-1].distanceTo(f)),c||(c=w4(f,u).x);const m=H().crossVectors(c,u).normalize();c=H().crossVectors(u,m);const g=typeof e=="number"?e:e[d],v=1;for(let p=0;p<=s;p++){const y=rt*p/s,_=H().addScaledVector(m,ue(y)).addScaledVector(c,kt(y)),x=1+r*kt(5*y+.6*d),w=i.add(L0(f,_,g*x),_,n,h*p/s,l*o,v*(1+(x-1)*.7));d&&p&&(g?typeof e!="number"&&!e[d-1]?i.join(w-s-2,w,w-1):i.join(w-s-2,w-s-1,w,w-1):i.join(w-s-2,w-s-1,w))}}}function Ns(i,t){return new Eu(i).getPoints(t)}function ia(i,t,e,n,s,o,a=36,r=0,c=rt){const l=e+s*.5,h=e-s*.5;nt(i,t,[[-n*.5,h],[-n*.5,l],[n*.5,l],[n*.5,h],[-n*.5,h]],o,a,r,c)}function Un(i,t,e,n,s,o,a=.185){const r=t.p(0,0,s),c=t.p(0,0,-s),l=[t.p(e,0),t.p(e*a,n*a),t.p(0,n),t.p(-e*a,n*a),t.p(-e,0),t.p(-e*a,-n*a),t.p(0,-n),t.p(e*a,-n*a)];for(let h=0;h<8;h++){const d=l[h],f=l[(h+1)%8];i.tri(r,d,f,o,h%2?.92:1.1),i.tri(c,f,d,o)}}const _e=16052711,xs=16378838,ur=11845833,Ao=4544624,wr=1326172,_t=16503170,Yn=12880455,$n=16770468,Sr=5433343;function Bs(i,t,e,n,s,o){const a=t.o,r=t.p(0,n,s*.3),c=t.p(-e,n*.29,s*.27),l=t.p(e,n*.29,s*.27),h=t.p(0,n*.31,s);i.tri(a,h,c,o,1.08),i.tri(c,h,r,o,1.1),i.tri(a,l,h,o,.78),i.tri(h,l,r,o,.83)}function xo(i,t,e,n,s=Sr){nt(i.gem,t,[[-e*.38,0,.55],[-e*.136,n,.82],[e*.16,n,1.2],[e*.62,0,1.8]],s,6,.28,rt,!0)}function ec(i,t,e,n=5106426){const s=i.at("glow");for(let o=0;o<2;o++){const a=Fe(t,hn*o/2);s.quad(a.p(-e,-e),a.p(e,-e),a.p(e,e),a.p(-e,e),n,.41,1,1)}}function Sd(i,t,e,n){const s=i.at("cloth"),o=i.gold,a=6,r=12;Vn(o,t,e*1.24,.046*e,.069*e,_t);for(const c of[-1,1])Un(o,t.shift(c*e*.614,0),e*.097,e*.14,e*.044,$n);for(let c=0;c<=r;c++){const l=c/r;for(let h=0;h<=a;h++){const d=h/a,f=(d-.5)*e,u=d*rt*1.2+l*1.86,m=(.038*ue(2*u)+.093*kt(u)*l+.097*l*l)*e,g=t.n(.095*kt(u*2)-.127*ue(u)*l,.014,1).normalize(),v=t.p(f+.08*e*l*l,-n*l,m),p=s.add(v,g,16777215,d,1-l,.72+l*.32+.1*kt(u*2));c&&h&&s.join(p-1,p,p-a-1,p-a-2)}}}function T4(i,t,e,n,s){for(let o=0;o<12;o++){const a=o*rt/12,r=Fe(t,a),c=e*.59,l=e*.498,h=e*.068,d=i.stone,f=r.p(-h,n,c),u=r.p(0,n+e*.1,c+e*.044),m=r.p(h,n,c),g=r.p(-h*.8,s,l),v=r.p(0,s-e*.1,l+e*.044),p=r.p(h*.8,s,l);d.quad(f,u,v,g,xs,.9),d.quad(u,m,p,v,_e,.86)}}function A4(i,t,e,n,s){const o=(a,r,c=1)=>[a*s,r*n,c];nt(i.stone,e,[o(0,.81),o(.17,.72),o(.22,.85),o(.26,.86),o(.32,.65)],_e,8,.3927,rt,!0),nt(i.at("enamel"),e,[o(.22,.6,.6),o(.3,1.09,.83),o(.33,1.14),o(.39,.81),o(.55,.45),o(.712,.23),o(.84,.08)],wr,8,.3927,rt,!0),nt(i.gold,e,[o(.297,1.12),o(.322,1.17),o(.343,1.06)],_t,8,.3927,rt,!0),nt(i.gold,e,[o(.68,.253),o(.729,.272),o(.763,.135),o(.82,.18),o(1,0)],_t,8);for(let a=0;a<8;a++){const r=rt*a/8+.3927,c=[[1.3,.367],[1.12,.332],[.807,.394],[.448,.556],[.23,.72]].map(([l,h])=>ut(e,r,n*l,s*h));qe(t.gold,c,[0,n*.064,n*.047,n*.044,.023*n],_t,4)}}function R4(i,t,e,n,s,o,a){const r=e,c=12,l=(u,m,g=1)=>[u*n,m*n,g],h=(u,m,g=1)=>[s+u*n,m*n,g];nt(i.stone,r,[l(-.04,1.11,.53),l(.21,1.11,.78),l(.3,1.02),l(.4,.927,.84),l(.62,.927),l(.68,1),l(.8,.97),l(.93,.76,.75),l(1.2,.732),l(1.29,.82),l(1.4,.707)],_e,8,.3927,rt,!0),nt(t.gold,r,[l(.23,1.1),l(.34,1.07),l(.372,.94)],Yn,8,.3927,rt,!0),nt(t.gold,r,[l(.704,1.025),l(.79,1.016),l(.84,.93)],_t,8,.3927,rt,!0),nt(i.gold,r,[l(1.205,.797),l(1.258,.9),l(1.332,.866),l(1.406,.748)],_t,c);const d=s-1.86*n,f=o===0?oi(n*1.57,s-n*.4):oi(n*1.57,d);if(nt(i.stone,r,[l(1.356,.724,.83),l(1.61,.731),l(1.812,.609),[f,n*.51,.89]],_e,c),f>n*1.94&&T4(t,r,n,n*1.807,f),o===0){const u=Array.from({length:c},(g,v)=>ut(r,v*rt/c,n*a(.42,.53),s+n*a(-.31,.69))),m=le(r,0,s-.23*n);for(let g=0;g<c;g++){const v=g*rt/c,p=(g+1)*rt/c,y=u[g],_=u[(g+1)%c];i.stone.quad(ut(r,v,n*.503,f-.16),ut(r,p,n*.503,f-.16),_,y,ur,a(.82,1.12)),i.stone.tri(y,_,m,ur,.84)}nt(t.gold,r,[l(1.495,.76),l(1.586,.76),l(1.621,.72)],_t,12);return}nt(i.stone,r,[h(-1.94,.525),h(-1.76,.63),h(-1.57,.63),h(-1.51,.535,.73),h(-.83,.794),h(-.548,.871),h(-.508,1.02),h(-.28,1.04),h(-.09,1.171),h(0,1.171),h(0,0)],_e,c),nt(i.gold,r,[h(-1.78,.643),h(-1.696,.728),h(-1.573,.714),h(-1.53,.62)],_t,c),nt(t.gold,r,[h(-.78,.847),h(-.565,.915),h(-.525,.821)],Yn,c),nt(t.gold,r,[h(-.21,1.12),h(-.119,1.192),h(-.04,1.192)],_t,c);for(let u=0;u<8;u++){const m=u*rt/8,g=Fe(r,m),v=g.shift(0,s-n*1.54,n*.599),p=.36;Bs(t.gold,new Ce(v.o,g.x,g.n(0,ue(p),kt(p)),g.n(0,-kt(p),ue(p))),n*.208,n*1.11,n*.253,_t);const y=new Ce(g.p(0,s-n*1.707,n*.545),g.x.clone().negate(),In.clone().negate(),g.z);Bs(t.gold,y,n*.117,n*(u%2?.72:1.42),n*.102,_t),u%2===0&&(Bs(t.at("enamel"),g.shift(0,1.66*n,.644*n),n*.219,n*1.8,n*.096,wr),Bs(t.gold,g.shift(0,1.696*n,.703*n),n*.145,n*1.54,n*.113,_t),Un(t.gem,g.shift(0,2.04*n,.808*n),n*.082,n*.24,n*.042,Sr))}o===1?(nt(i.stone,le(r,0,s),[[0,.73*n],[n*.55,.56*n],[n*.61,0]],_e,8),xo(i,le(r,0,s+n*1.08),n*1.6,n*.39),nt(t.gold,r,[h(.41,.69),h(.62,.672),h(.69,.4)],_t,8)):A4(i,t,le(r,0,s),n*1.43,o===3?s*.77:s*.38)}function C4(i,t,e,n,s,o,a){const r=n*.5,c=o*.67,l=(f,u,m)=>{const g=hn*f,v=kt(g),p=ue(g),y=r*p,_=s*(.8*v+.2*(1.007-Math.sqrt(p*p+.0144))),x=-r*v,w=s*(.8*p+.2*p*v/Math.sqrt(p*p+.0144)),S=1/$i(x,w);return e.p(y+w*u*S,_-x*u*S,m)};function h(f,u,m,g,v,p,y=24){for(let _=0;_<y;_++){const x=(_+(p?.018:0))/y,w=(_+1-(p?.018:0))/y,S=l(x,u,g),A=l(x,m,g),T=l(w,m,g),b=l(w,u,g),M=l(x,u,-g),E=l(x,m,-g),R=l(w,m,-g),L=l(w,u,-g),D=p?[.9,1,.936,1][_%4]:1;f.quad(S,A,T,b,v,D),f.quad(L,R,E,M,v,D),f.quad(S,b,L,M,v,.74*D),f.quad(A,E,R,T,v,D),p&&(f.quad(M,E,A,S,v,.54),f.quad(b,T,R,L,v,.54))}}h(i.stone,-.33*o,.6*o,c,_e,!0,24),h(i.gold,-.424*o,-.292*o,c*1.04,_t,!1,24),h(i.stone,.52*o,.83*o,c*1.18,xs,!1),h(t.gold,.486*o,.59*o,c*1.24,_t,!1),h(t.gold,.83*o,.892*o,c*1.31,Yn,!1);for(const f of[-1,1]){const u=f*c*1.04;qe(t.gold,Array.from({length:25},(m,g)=>l(g/24,-.17*o,u)),.027*o,_t,4);for(let m=0;m<12;m++){const g=(m+.5)/12,v=l(g,.49*o,0).sub(l(g,0,0)).normalize(),p=e.z.clone().multiplyScalar(f),y=l(g,.171*o,u),_=new Ce(y,H().crossVectors(v,p),v,p);Un(t.gold,_,o*.176,o*.274,o*.061,_t)}}const d=e.shift(0,s,0);nt(i.gold,d.o,[[-.56*o,.206*o],[0,.681*o],[o*.85,.722*o],[o*1.17,.46*o],[o*1.23,0]],_t,8);for(const f of[-1,1]){const u=d.shift(0,o*.23,o*.73*f);Un(i.gold,u,o*.792,o*1.41,o*.177,$n),Un(t.gem,u.shift(0,0,o*.185*f),o*.31,o*.69,o*.144,Sr)}xo(i,le(d.o,0,1.71*o),o*1.59,o*.35);for(const f of[-1,1]){const u=(x,w)=>e.p(x*f*r,s*w),m=u(.613,.542),g=u(.035,.903),v=Ns([g,u(.29,.793),u(.49,.734),m],12),p=Ns([m,u(.752,.565),u(.89,.466),u(.97,.265)],10);qe(t.gold,v,o*.057,_t,5),qe(t.gold,p,o*.062,_t,5);const y=e.p(.613*r*f,s*.542),_=s*.14;if(xo(i,le(y,0,-_*.34),_,o*.148),nt(t.gold,y,[[-o*.14,o*.089],[o*.01,o*.223],[o*.14,o*.135]],Yn,6),qe(t.gold,[m,u(.613,.722)],o*.024,_t,4),a){const x=Ki(1.28*o,r*.324),w=Ki(a===1?s*.87:s*1.11,r*1.15),S=e.shift(r*f,a===1?-.13*o:-.42*o,o*1.18);Sd(i,S,x,w),a===3&&Sd(i,e.shift(r*f,-.37*o,-o*1.13),x,w*.914)}}}function P4(i,t,e){const n=Zn[i],s=Qe(4132+i);for(const[o,a,r,c,l]of n.pillars)R4(t,e,H(o,0,a),r,c,l,s);for(const[o,a,r,c]of n.arches){const[l,h,d,f]=n.pillars[o],[u,m,g,v]=n.pillars[a],p=H(l,f,h),y=H(u,v,m);C4(t,e,D0(p,y),p.distanceTo(y),r,(d+g)*.634,c??0)}}const Ed=new Ce(H(),na,br,H(0,-1));function Sl(i,t,e,n,s=!0){const o=t*.017,a=i.gold;ia(a,Ed,t,o,o,e,64),s&&ia(a,Ed,t*.951,o*.4,o*.35,Yn,64);for(let r=0;r<n;r++){const c=r*rt/n,l=r%4===0?t*.096:t*.04,h=H(kt(c),ue(c)),d=new Ce(h.clone().multiplyScalar(t),H(ue(c),-kt(c)),h,br);r%4===0?Un(a,d,l*.47,l,l*.26,$n):Vn(a,d.shift(0,l*.24),o*.71,l,o*.83,e),r%8===0&&Un(i.gem,d.shift(0,0,l*.27),l*.27,l*.51,l*.12,Sr)}}function L4(i){const t=i.at("enamel"),e=i.gold,n=H(),s=1918552;nt(t,n,[[-3.14,3.36],[-2.91,3.29],[-2.47,2.87],[-2.13,2.68],[-1.76,2.47],[-.78,2.18],[.31,2.016],[1.51,1.88],[1.88,1.79],[2.17,1.67],[2.49,1.37],[2.7,.74],[2.74,0]],s,40),nt(t,n,[[2.29,0,.44],[2.1,1.19,.37],[1.18,1.61,.41],[-1.29,1.95,.58],[-2.39,2.47,.7],[-3.2,2.93,.8]],s,40),nt(e,n,[[-3.15,2.92,.61],[-3.3,2.99],[-3.32,3.39],[-3.19,3.54],[-3.03,3.51],[-2.91,3.3],[-2.87,3.1]],_t,40),nt(e,n,[[1.58,1.84],[1.61,1.99],[1.81,1.95],[1.94,1.79],[2.28,1.59],[2.55,1.38],[2.76,.8],[2.86,0]],Yn,36);for(const[o,a,r]of[[-2.86,3.27,.073],[-2.48,2.94,.061],[-2.18,2.74,.126],[-1.87,2.56,.069],[1.38,1.937,.078],[1.78,1.93,.084],[2.14,1.71,.121],[2.41,1.52,.074]])nt(e,n,[[o-r*.56,a-.067],[o-r*.5,a+.047],[o+r*.5,a+.018],[o+r*.68,a-.1]],_t,32);for(let o=0;o<12;o++){const a=o*rt/12,r=Fe(n,a),c=r.shift(0,-.136,2.198),l=new Ce(c.o,r.x,r.n(0,.989,-.15),r.n(0,.15,.989));Un(e,l,.473,1.283,.134,$n,.262),Un(i.gem,l.shift(0,0,.13),.238,.6,.073,Sr);const h=a+hn/12,d=[[3.29,-2.93],[2.77,-2.15],[2.51,-1.76],[2.19,-.78],[2.047,.35],[1.93,1.39],[1.93,1.81]].map(([g,v])=>ai(h,g,v));qe(e,d,[.143,.109,.086,.056,.061,.09,.116],_t,5);const f=r.shift(0,-2.62,3.118);Un(e,f,.35,.189,.12,$n);const u=new Ce(r.p(0,-3.2,3.51),r.x,r.n(0,.92,-.39),r.n(0,.39,.92));Bs(e,u,.256,.89,.066,_t);const m=Fe(ai(a,1.694,2.294),a);if(Bs(i.at("enamel"),new Ce(m.o,r.x,r.n(0,.5,-.87),r.n(0,.87,.5)),.33,.89,.17,s),o%3===0){const g=Ns([r.p(0,2.36,1.28),r.p(0,3.03,1.25),r.p(0,3.6,.78),r.p(0,3.65,0)],14);qe(e,g,.185,_t,8)}}nt(e,n,[[2.67,.76],[3.02,.476],[3.16,.62],[3.47,.317],[4.27,.24]],_t,12)}function D4(i){const t=H(0,4.18,0);nt(i.gold,t,[[-.16,.314],[.41,.469],[.59,.281],[3.04,.18],[3.17,.54],[3.4,.54],[3.89,.34],[8.24,.36],[8.47,1.27],[8.81,1.41],[9.04,.83]],_t,12),nt(i.at("enamel"),t,[[5.36,.35],[5.47,.68],[6.82,.51],[6.97,.36]],wr,12);for(const e of[-1,1]){const n=Ns([H(0,4.46),H(e*3.46,5.46),H(e*5.58,7.81),H(e*6.7,9.22)],15);qe(i.gold,n,[.37,.27,.24,.21,.191,.16,.15,.134,.119,.108,.101,.098,.094,.087,.084,.077],_t,6)}}class I4{constructor(t,e,n){this.belfry=n,t.add(this.root),this.root.add(this.wheel,this.equator,this.axis,this.halo);const s=new On,o=new On,a=new On,r=new On,c=n?6.71:7.36;if(Sl(s,c,_t,48),Sl(o,c*1.076,_t,24,!1),n){this.axis.position.y=4.1;const l=new re;l.position.y=-4.1,this.axis.add(l,this.clapper),L4(a),a.mount(l,e),this.clapper.position.y=-2.05;const h=new On;nt(h.gold,H(),[[-5.81,0],[-5.47,.417],[-5.18,.55],[-4.83,.46],[-4.45,.122],[0,.104]],Yn,12),xo(h,H(0,-5.75),.97,.265),h.mount(this.clapper,e);const d=new On;D4(d),d.mount(this.root,e);for(let f=0;f<3;f++){const u=f*rt/3,m=H(kt(u)*c,ue(u)*c,.072),g=new On,v=new re;xo(g,H(),1.54,.39,$n),ec(g,H(),1.71,16761960),g.mount(v,e,!1),this.wheel.add(v),v.position.copy(m),this.wards.push(v)}}else Sl(a,4.35,$n,24,!1),ia(a.gold,new Ce(H()),5.13,.112,.097,_t,48),xo(a,H(),5.94,1.17),ec(a,H(),3.12),a.mount(this.axis,e,!1);ec(r,H(0,0,-1),c*1.86,16757616);for(let l=0;l<24;l++){const h=l*rt/24,d=H(kt(h)*c,ue(h)*c,0),f=new Ce(d,H(ue(h),-kt(h)),d.clone().normalize(),br);Un(r.gold,f,.092,l%3===0?2.16:.65,.046,16761957)}r.mount(this.halo,e,!1),this.halo.visible=!1,s.mount(this.wheel,e,!1),o.mount(this.equator,e,!1)}belfry;root=new re;wheel=new re;equator=new re;axis=new re;clapper=new re;halo=new re;wards=[];update(t,e,n){this.wheel.rotation.z=t*(this.belfry?.027:.125),this.equator.rotation.z=-t*.077,this.equator.rotation.y=this.belfry?.456+.24*kt(t*.148):t*.142,this.equator.rotation.x=this.belfry?.38:.916,this.halo.rotation.z=t*.186,this.halo.visible=e,this.halo.scale.setScalar(1.06+.046*kt(t*2)),this.belfry?(this.axis.rotation.z=kt(t*(e?1.53:.58))*(e?.29:.024),this.clapper.rotation.z=e?kt(t*1.53+.65)*.37:0,this.wards.forEach((s,o)=>{s.visible=o<n})):(this.axis.rotation.y=t*.28,this.axis.rotation.z=.42)}}function tr(i,t,e,n,s=n,o=0,a=.014){const r=Fe(H(t,a,e),o);i.at("shade").quad(r.p(-n,0,s),r.p(n,0,s),r.p(n,0,-s),r.p(-n,0,-s),16777215,1,1,1)}function fr(i,t,e,n,s,o,a=6,r=.54){const c=o(-.47,.47),l=o(0,rt),h=[];for(let u=0;u<a;u++){const m=l+rt*u/a,g=e*o(.78,1.24);h.push([ut(t,m,g*o(.47,.8),n*o(.07,.28)),ut(t,m,g,n*o(-.17,.035)),ut(le(t,e*c*.69),m,g*o(.47,.89),n*o(-.69,-.35))])}const d=le(t,e*c,-n*.81,e*.3),f=le(t,e*.25,n*.29);for(let u=0;u<a;u++){const[m,g,v]=h[u],[p,y,_]=h[(u+1)%a],x=o(.8,1.12);i.tri(m,p,f,s,x*1.07),i.quad(g,y,p,m,s,x),i.quad(v,_,y,g,s,x*.79),i.tri(d,_,v,s,x*r)}}function I0(i,t,e,n,s,o=!0,a=7571110){const r=i.at("basalt"),c=o?60:23,l=s(0,rt),h=s(0,rt),d=o?[[.009,.99,.8],[.093,1,.98],[.21,.958,.91],[.28,.9,.8],[.44,.85,.84],[.56,.73,.7],[.62,.69,.79],[.7,.61,.7],[.81,.48,.6],[.91,.25,.56],[1,0,.54]]:[[0,.98,.93],[.14,1,.9],[.57,.76,.74],[.83,.44,.59],[1,0,.54]],f=[],u=[];for(let p=0;p<c;p++){const y=p*rt/c;f.push(.09*kt(y*3+l)+.068*ue(y*7+h)+.041*kt(y*11+l)+s(-.054,.076)),u.push(.067*kt(y*5+l)+.048*kt(y*2+h)+s(-.009,.009))}const m=o||a===7571110?ji(a,7121774,.41):a,g=d.map(([p,y,_],x)=>f.map((w,S)=>{const A=S*rt/c,T=x===0?.16:x===d.length-1?0:1,b=x===0?0:u[S]*kt(p*hn)+s(-.021,.021)*y,M=e*(y+(w+s(-.036,.036))*T*(o?1:.92)),E=le(t,n*p*.118,-n*(p+b),n*p*.067);return{q:ut(E,A,M),a:A,l:_*(1+w*1.22+s(-.057,.057)),color:x<2?m:a}}));for(let p=0;p<g.length-1;p++)for(let y=0;y<c;y++){const _=(y+1)%c,x=g[p+1][y],w=g[p+1][_],S=g[p][_],A=g[p][y],T=H().crossVectors(S.q.clone().sub(x.q),A.q.clone().sub(w.q)).normalize(),b=y*rt*e/c*.137,M=(y+1)*rt*e/c*.137;let E=r.count;for(const[R,L]of[[x,b],[w,M],[S,M],[A,b]]){const D=T.clone().lerp(ai(R.a),.1).normalize();r.add(R.q,D,R.color,L,(R.q.y-t.y)*.132,R.l)}p===g.length-2?r.join(E,E+2,E+3):r.join(E,E+1,E+2,E+3)}for(let p=0;p<c;p++)r.tri(g[0][p].q,g[0][(p+1)%c].q,t,m);const v=o?22:5;for(let p=0;p<v;p++){const y=(p+s())*rt/v,_=s(.06,.42),x=ut(t,y,e*(.87-_*.21),-oi(.21,_)*n);fr(r,x,e*s(.07,.2),n*s(.25,.55),kn(a,s(.8,1.21)),s,o?6:4)}if(o)for(let p=0;p<20;p++){const y=ut(t,s(0,rt),e*s(.73,1.54),-n*s(.32,1.16)),_=e*s(.01,.066);fr(r,y,_,_*s(1,3.2),kn(a,s(.7,1.26)),s,4)}}function U4(i,t,e,n){const s=Zn[e],o=i.at("soil"),a=Nt[e].r;s.beds.forEach(([r,c,l],h)=>{const f=ji(11849658,13621945,n(.14,.86)),u=(v,p,y)=>{const _=kn(f,p);return _.r=y,o.add(v,In,_,v.x*.21,v.z*.21)},m=.018+h*.0011,g=u(H(r,m,c),1,0);for(let v=0;v<42;v++){const p=v*rt/42,y=ut(H(r,m,c),p,l*(1.101+.024*kt(p*8)+n(-.032,.031)));$i(y.x,y.z)>a-.12&&(y.y=0,y.setLength(a-.12),y.y=m);const _=u(y,n(.73,.94),1);o.join(g,_,g+1+(v+1)%42)}for(let v=0;v<9;v++){const p=ut(H(r,0,c),v*2.41,l*n(.05,.64));tr(t,p.x,p.z,l*n(.23,.64),l*.25,v,.034)}});for(const[r,c,l]of s.pillars)tr(i,r,c,l*3.15,l*3.15,0,.025),tr(t,r,c,l*1.92,l*1.92,0,.032);for(const[r,c,l]of s.trees)tr(i,r,c,l*5.2,l*4.65,1,.045),tr(t,r,c,l*2.5,l*2.5,1,.051)}function F4(i,t,e){const n=Zn[e].pools;if(!n.length)return;const s=i.at("water"),o=Nt[e].r,a=h=>{const d=[],f=Math.sqrt(oi(0,o*o-h*h));for(const[u,m,g]of n){const v=Math.sqrt(oi(0,g*g-(m-h)**2));v>0&&d.push([oi(-f,u-v),Ki(f,u+v)])}d.sort((u,m)=>u[0]-m[0]);for(let u=d.length-1;u>0;u--)d[u-1][1]>=d[u][0]&&(d[u-1][1]=oi(d[u-1][1],d[u][1]),d.splice(u,1));return d},r=.036,c=(h,d)=>{let f=0;for(const[u,m,g]of n)f=oi(f,g-$i(h-u,d-m));return s.add(H(h,r,d),In,16777215,f,0)},l=.144;for(let h=-o;h<o;h+=l){const d=a(h),f=a(h+l);(f.length===d.length?d:a(h+l*.5)).forEach(([m,g],v)=>{const[p,y]=f.length===d.length?f[v]:[m,g],_=Math.max(1,Math.ceil(oi(g-m,y-p)/.78));for(let x=0;x<=_;x++){const w=x/_,S=c(p+(y-p)*w,h+l);c(m+(g-m)*w,h),x&&s.join(S-2,S,S+1,S-1)}})}n.forEach(([h,d,f],u)=>{const g=H(h,6e-4*u,d);for(let v=0;v<60;v++){const p=rt*v/60,y=p+hn/60,_=h+kt(y)*f,x=d+ue(y)*f;if($i(_,x)>o-.28||n.some(([S,A,T],b)=>u!==b&&(S-_)**2+(A-x)**2<T*T))continue;const w=v%2===0?11385530:13816503;nt(i.far,g,[[.009,f+.266],[.065,f+.218],[.066,f-.109],[.004,f-.175]],w,1,p,rt/60),nt(t.gold,g,[[.069,f+.203],[.069,f+.167]],Yn,1,p,rt/60),nt(t.gold,g,[[.069,f+.036],[.069,f-.101]],Ao,1,p,rt/60),nt(t.gold,g,[[.071,f-.01],[.071,f-.038]],_t,1,p,rt/60)}})}function $r(i,t,e,n,s,o){const a=i.at("fall"),r=Fe(t,s),c=Qe(o),l=i.simplified?4:af(Math.floor(e*2.5),8,21),h=[[0,-.44],[.008,0],[.16,.23],[.5,.34],[1.1,.49],[2.1,.6],[n*.3,.77],[n*.68,1.05],[n,1.33]],d=Array.from({length:l+1},()=>c(-.1,.1));for(let f=0;f<h.length;f++){const[u,m]=h[f],g=u/n;for(let v=0;v<=l;v++){const p=v/l,y=(p-.5)*e*(1-g*.22),_=r.p(y,.065-u*(1+d[v]*.08),m+d[v]*Ki(2,1+g)+.19*g*kt(p*12+g*4)),x=a.add(_,r.z,16777215,p,1-g);f&&v&&a.join(x-1,x,x-l-1,x-l-2)}}}function k4(i,t,e){const{r:n}=Nt[i],s=Qe(12360+i);I0(t,H(0,-.58,0),n*.986,n*1.36,s),lf(i,t);const o=t.at("paver"),a=H(),r=o.add(H(),In,_e,0,0,1),c=120;for(let f=0;f<c;f++){const u=ai(rt*f/c,n),m=o.add(u,In,_e,u.x/7.2,-u.z/7.2,.868);o.join(r,m,r+1+(f+1)%c)}const l=i===0?3.52:i===5?15.25:n*.466,h=t.at("dial"),d=le(a,0,.006);h.quad(le(d,-l,0,l),le(d,l,0,l),le(d,l,0,-l),le(d,-l,0,-l),16777215,1,1,1);for(const[f,u,m]of[[.22,.1,_t],[.34,.18,Ao],[.62,.037,Yn],[1.18,.046,Yn]])nt(e.gold,H(),[[.007,n-f],[.007,n-f-u]],m,120);for(let f=0;f<48;f++){const u=f*rt/48,m=u+rt/48,g=ai(u+.001,n-.66,.006),v=ai(m-.001,n-.66,.006),p=ai(m-.001,n-1.136,.006),y=ai(u+.001,n-1.136,.006);e.stone.quad(g,v,p,y,f%2===0?13090473:10201012)}if(i<=1){const f=i===0?-n+1.3:l+.3,u=i===0?a.z-l-.18:n-1.36;for(const m of[-1,1])cf(e,m,.01,f,u)}U4(t,e,i,s),F4(t,e,i),i===3&&$r(t,H(19.9,0,1.35),5.56,32,hn*.48,1907)}function cf(i,t,e,n,s,o=0){for(const[a,r,c]of[[2.239,2.277,Yn],[2.277,2.35,_t],[2.35,2.59,Ao],[2.59,2.663,_t]]){const l=o+(t<0?-r:a),h=o+(t<0?-a:r);i.gold.quad(H(l,e,s),H(h,e,s),H(h,e,n),H(l,e,n),c)}}function N4(i,t,e){const n=Fe(H(t,0,e)),s=(r,c,l,h)=>{i.gold.quad(n.p(-r,l),n.p(0,l,c),n.p(r,l),n.p(0,l,-c),h)};s(.379,.74,.019,_t),s(.319,.618,.021,Ao);const o=n.p(0,.026,0),a=[n.p(-.255,.023,0),n.p(-.069,.023,.118),n.p(0,.023,.501),n.p(.069,.023,.118),n.p(.255,.023,0),n.p(.069,.023,-.118),n.p(0,.023,-.501),n.p(-.069,.023,-.118)];for(let r=0;r<8;r++)i.gold.tri(o,a[r],a[(r+1)%8],_t,r%2?1:.72)}function B4(i,t,e,n){const s=t.gold,o=i.gem,a=rt/8;nt(s,e,[[n+.146,.13,.62],[n+.175,.185],[n+.202,.177],[n+.23,.083,.74]],_t,8,0,rt,!0),nt(s,e,[[n+.196,.182],[n+.222,.17]],Ao,8,0,rt,!0);const r=le(e,0,n+.709),c=le(e,0,n+.17);for(let l=0;l<8;l++){const h=l*a,d=ut(e,h,.173,n+.333),f=ut(e,h+a,.173,n+.333),u=ut(e,h+a/2,.135,n+.496),m=ut(e,h-a/2,.135,n+.496);if(o.tri(f,d,c,22400,l%2?.48:1),o.tri(d,f,u,l%2?1344701:46820),o.tri(d,u,m,l%2?Sr:2654381),o.tri(m,u,r,l%2?11597567:1550040),l%2)continue;const g=Fe(e,h),v=g.p(-.074,n+.212,.131),p=g.p(.074,n+.212,.131),y=g.p(0,n+.349,.216),_=g.p(0,n+.506,.183),x=g.p(-.035,n+.33,.168),w=g.p(.035,n+.33,.168);s.tri(v,p,y,Yn),s.tri(v,y,x,_t,.87),s.tri(p,w,y,_t),s.tri(x,y,_,_t),s.tri(y,w,_,16771771);const S=Fe(e,h+a/2),A=(n+.14)/2,T=.36*(n-.31);s.quad(S.p(-.087,A,.228),S.p(0,A-T,.244),S.p(.087,A,.228),S.p(0,A+T,.215),Ao),Un(s,S.shift(0,A,.234),.064,T*.9,.032,_t,.25)}}function z4(i,t,e,n,s,o,a,r){const c=Qe(r),l=g=>{const v=t+g*s,p=o+c(-.097,.027),y=c(-.024,.004);return[H(v,.003,e),H(v,y,e+n*(p-.072)),H(v+c(-.013,.013),c(-.108,-.046),e+n*p),H(v+c(-.034,.034),c(-.42,-.19),e+n*(p+c(-.091,.048))),H(v+c(-.083,.083),c(-.77,-.43),e+n*c(.11,.32)),H(v,-.816,e)]},h=[-.5,c(-.31,-.02),c(.07,.34),.5].map(l),d=(g,v,p,y)=>n<0?i.tri(g,v,p,a,y):i.tri(v,g,p,a,y),f=[1,.83,.62,.31,.14];for(let g=0;g<h.length-1;g++){const v=h[g],p=h[g+1];for(let y=0;y<f.length;y++){const _=v[y],x=p[y],w=p[y+1],S=v[y+1],A=f[y];d(_,x,w,A*c(.82,1.03)),d(_,w,S,A*c(.75,1.04))}}const u=h[0],m=h[h.length-1];for(let g=1;g<f.length;g++)d(u[0],u[g],u[g+1],.31),d(m[0],m[g+1],m[g],.31)}function O4(i,t){const e=Qe(45);nf.forEach(({x:n,z:s,w:o,d:a},r)=>{const c=r===0?-1:1,l=s+c*a*.5,h=s-c*a*.5,d=l-c*.52;Vn(i.stone,Fe(H(n,-.413,(d+h)*.5)),o,.786,a-.52,kn(ur,.41));const f=Qe(7481+r),u=Ki(d,h),m=oi(d,h);i.at("paver").quad(H(n-o*.5,.005,m),H(n+o*.5,.005,m),H(n+o*.5,.005,u),H(n-o*.5,.005,u),_e,1,o/7.2,(m-u)/7.2);for(let g=0;g<9;g++){const v=o/9-.01,p=n-o*.5+(g+.5)*o/9,y=e(.31,.51),_=H(p+f(-.107,.107),f(-.815,-.636),d-c*f(.03,.47)),x=f(.6,1.27);z4(i.stone,p,d,c,v,y,kn(_e,e(.86,1)),20373+r*73+g),fr(i.at("basalt"),_,.394*x,x*e(.59,1.61),10065825,e,5)}for(const g of[-1,1]){const v=n+g*o*.5;Vn(i.gold,Fe(H(v,-.29,s)),.051,.095,a-.33,_t),Vn(i.stone,Fe(H(v,-.96,s-c*.58)),.25,.25,a-.55,13420989),Vn(i.gold,Fe(H(v,-.77,s-c*.58)),.12,.092,a-.55,Yn),Vn(i.stone,Fe(H(v,.085,s-c*.26)),.34,.21,a-.82,_e),cf(t,g,.016,s-a*.45,s+a*.45,n),N4(t,n+g*2.47,l-c*.99);for(const[p,y]of[[l-c*.82,.63],[h+c*1.71,1.08]]){const _=H(v,0,p);nt(i.stone,_,[[0,.38],[.16,.36],[.22,.26],[y,.22],[y+.055,.32],[y+.14,.32],[y+.19,0]],_e,8),nt(t.gold,_,[[y-.08,.26],[y,.26],[y+.01,.19]],_t,8),B4(i,t,_,y)}for(let p=0;p<5;p++){const y=H(v+g*e(.2,1.2),e(-4,-.9),l+e(-1.6,1.6));fr(i.at("basalt"),y,e(.11,.39),e(.38,1.3),9737379,e,4)}}})}function lf(i,t){const{r:e}=Nt[i],n=t.far,s=[8,10,7,9,8,14][i],o=i*.82,a=Qe(703+i),r=[.46,.58,.26,.41,.88,.66][i]*e;for(let c=0;c<s;c++){const l=rt*c/s+o,h=ai(l,e-.47,-.81),d=Fe(h,l),f=e*(c%2===0?.16:.117),u=r*a(.81,1.19),m=(p,y,_)=>[d.p(0,-p*u,y),_*f],g=[m(0,.041,1),m(.079,.057,1.04),m(.17,0,.73),m(.56,-.159,.57),m(.6,-.166,.621),m(.91,-.204,.26),m(1.09,-.25,0)];if(t.simplified){nt(n,h,[[-1.09*u,0],[-.6*u,.596*f]],_t,5,l),nt(n,h,[[-.601*u,.592*f],[-.165*u,.741*f],[-.088*u,f],[0,f]],ur,5,l),nt(n,h,[[-.169*u,.783*f],[-.079*u,1.027*f]],_t,5,l);continue}for(let p=0;p<g.length-1;p++){const[y,_]=g[p],[x,w]=g[p+1],S=p===1||p===4||p===5?_t:p===3?Ao:ur;for(let A=0;A<6;A++){const T=l+(A+.5)*rt/6,b=T+rt/6;n.quad(ut(x,T,w),ut(x,b,w),ut(y,b,_),ut(y,T,_),S,(.94-p*.075)*(A===2?.69:1))}}const v=d.shift(0,-u*.402,f*.62);if(Un(n,v,f*.216,u*.2,f*.118,_t),c%2===0){const p=d.p(0,-u*1.08,-.25);nt(n,p,[[-f,0],[-f*.28,f*.198],[0,0]],5357265,5,0,rt,!0)}}if(t.simplified){nt(n,H(),[[-2,e*.96,.62],[-.86,e-.29],[-.626,e],[0,e]],_e,39),nt(n,H(),[[-.25,e+.103],[-.107,e+.103]],_t,39);return}nt(n,H(),[[-2.26,e-.72,.49],[-1.65,e-.225,.56],[-1.47,e-.225,.89],[-1.27,e-.54,.55],[-.9,e-.54,.49],[-.65,e-.096,.87],[-.54,e-.096],[-.44,e+.07],[-.059,e+.07],[0,e]],_e,72),nt(n,H(),[[-1.57,e-.19],[-1.44,e-.19],[-1.39,e-.33]],_t,72),nt(n,H(),[[-.24,e+.094],[-.114,e+.094]],_t,72)}function sr(i,t,e,n,s,o=.94,a=1,r=_e){for(let c=0;c<s;c++){const l=c*rt/s,h=(c+1)*rt/s;i.quad(ut(t,l,e),ut(t,h,e),ut(t,h,e*o,n),ut(t,l,e*o,n),r,1,a,1)}}function zs(i,t,e,n,s,o=!1){const a=i.far,r=o?.68:.53,c=o?1.2:1.087,l=r*n;if(i.simplified){if(e<.96)return;nt(a,t,[[0,e,.64],[l*.468,e*.87]],14736338,5),sr(i.at("window"),le(t,0,l*.456),e*.869,l*.548,5,.94),nt(a,t,[[l,.82*e],[l+.04*n,e*c]],xs,5),nt(a,t,[[l+.037*n,e*c],[(r+.139)*n,.61*e],[n*.943,.074*e]],s,5),nt(a,t,[[n*.91,.125*e],[n,0]],_t,4);return}nt(a,t,[[0,e,.47],[l*.36,.861*e,.74],[l*.42,.959*e,.91],[l*.46,.956*e,.87],[l*.49,.875*e,.68]],15327180,6,0,rt,!0),sr(i.at("window"),le(t,0,l*.484),e*.88,l*.533,6,.942,1,14671586),nt(a,t,[[l,.82*e,.62],[n*(r+.02),e*c,.81],[n*(r+.058),e*c]],15327180,6,0,rt,!0),nt(a,t,[[n*(r+.056),e*c,.81],[n*(r+.138),e*.61],[n*.88,e*.12]],s,6,0,rt,!0),nt(a,t,[[n*.85,e*.19],[n,0]],_t,6,0,rt,!0)}function G4(i,t,e,n,s,o,a=!1){const r=i.far,c=s?i.gold:r,l=s?12:8,h=(f,u)=>[n*f,e*u],d=a?[h(0,1.08),h(.077,1.21),h(.18,.841),h(.32,.587),h(.54,.33),h(.84,.133),h(.96,.02)]:[h(0,.974),h(.114,1.03),h(.34,.924),h(.51,.71),h(.634,.389),h(.684,.22),h(.78,.128)];if(nt(r,t,d,o,l,0,rt,!0),nt(c,t,[h(.012,1.16),h(.061,1.177),h(.101,.998)],_t,l),nt(c,t,[h(.688,.21),h(.714,.26),h(.77,.15),h(.867,.139),h(1,0)],$n,8),s)for(let f=0;f<l;f++){const u=f*rt/l,m=d.map(([g,v])=>ut(t,u,v*1.022,g));if(qe(c,m,e*.027,_t,4),f%2===1){const g=Fe(ut(t,u,e*1.17,n*.068),u);Bs(c,new Ce(g.o,g.x,g.n(0,.74,.67),g.n(0,-.67,.74)),.104*e,.475*e,.094*e,$n)}}}function ds(i,t,e,n,s=!1,o=2182259,a=!0){if(i.simplified){nt(i.far,t,[[0,e*1.086,.72],[n*.163,e*.93]],_e,7),sr(i.at("window"),le(t,0,n*.161),e*.935,n*.23,7,.91,s?2:1),nt(i.far,t,[[n*.375,e*.86],[n*.416,e],[n*.445,e*.83]],xs,7),nt(i.far,t,[[n*.391,e*.965],[n*.42,e*1.04]],_t,7),sr(i.at("window"),le(t,0,n*.442),e*.842,n*.158,7,.92),nt(i.far,t,[[n*.588,e*.78],[n*.64,e*.976]],_e,7);const f=a?[[n*.641,e*1.056],[n*.71,e*.69],[n*.943,e*.1]]:[[n*.641,e*1.056],[n*.746,e*.91],[n*.834,e*.56],[n*.902,e*.086]];nt(i.far,t,f,o,8),nt(i.far,t,[[n*.9,e*.181],[n,0]],_t,5);return}const r=i.far,c=s?i.gold:r,l=s?12:8,h=(f,u,m=1)=>[n*f,e*u,m],d=f=>le(t,0,f*n);nt(r,t,[h(0,1.14,.64),h(.113,1.02),h(.136,1.12),h(.157,.914)],_e,l),sr(i.at("window"),d(.156),e*.94,n*.228,l,.9,s?2:1),nt(r,t,[h(.369,.85,.74),h(.396,1),h(.423,1),h(.449,.81)],xs,l),nt(c,t,[h(.373,.915),h(.392,1.02),h(.4,.973)],_t,l),sr(i.at("window"),d(.443),e*.841,n*.149,l,.91,1),nt(r,t,[h(.579,.76,.64),h(.61,.99),h(.64,.97)],_e,l),G4(i,d(.626),e*.92,n*.374,s,o,a);for(let f=0;f<l;f+=s?2:4){const u=f*rt/l,m=ut(t,u,e*.924);if(nt(r,m,[[0,e*.21],[n*.38,e*.138],[n*.435,e*.15],[n*.493,0]],_e,5),s){const g=ut(t,u,e*.891,n*.389);zs(i,g,e*.208,n*.298,o),nt(c,g,[[n*.172,e*.227],[n*.182,e*.227]],_t,5);const v=ut(t,u,e*1.03,n*.247),p=Fe(v,u);Bs(c,p,e*.129,n*.178,e*.116,_t)}}}function er(i,t,e,n,s,o){o=o&&!i.simplified,I0(i,le(t,0,-.41),e*.95,n,Qe(s()*4294967296),o,o?8557231:7833767),nt(i.far,t,[[-e*.288,.941*e,.41],[-e*.137,e*1.106,.74],[-e*.089,e*1.106],[-e*.072,1.04*e],[-e*.048,1.05*e,.72],[-e*.025,e*1.095],[0,e*1.076],[0,0]],14211280,o?20:11),nt(i.far,t,[[-e*.123,e*1.114],[-e*.112,e*1.114]],_t,o?20:11)}function as(i,t,e,n,s,o,a=2578291){er(i,t,e,e*s(.94,1.63),s,!1);for(let c=0;c<o;c++){const l=c*2.4,h=e*s(.5,.874),d=Ki(e*.196,s(.059,.17)*e),f=n*s(.25,.77),u=ut(t,l,h);if(zs(i,u,d,f,s()>.37?a:4810114,s()>.52),c%3===1){const m=ut(u,l,d*.95);zs(i,m,d*.293,f*.79,15847833)}}ds(i,t,e*.399,n,!1,a,s()>.4);const r=ut(t,1.71,e*.54);ds(i,r,e*.22,n*.73,!1,a,!0)}function Ur(i,t,e,n,s,o){const a=D0(t,e),r=t.distanceTo(e),c=r/s;if(i.simplified){Vn(i.far,a.shift(0,-o*.42),r,o*.91,o,_e);for(let l=1;l<s;l++)nt(i.far,a.p(l*c-r*.5,-n),[[0,.31*o],[n,.43*o]],_e,4);return}Vn(i.far,a.shift(0,-o*.18),r,o*.34,o,_e),Vn(i.far,a.shift(0,-o*.32),r,o*.057,o*1.073,14001745);for(let l=0;l<=s;l++){const h=l*c-r*.5,d=a.p(h,-n);if(nt(i.far,d,[[-o*.49,0],[0,o*.41],[n*.69,o*.31],[n*.79,o*.58],[n,o*.57]],_e,6,.52,rt,!0),l%2===1&&zs(i,a.p(h,0),o*.53,1.2*o,wr),l===s)break;const f=(u,m)=>{const g=hn*u/9;return a.p(h+c*.5*(1-ue(g)),-n*.51+kt(g)*n*.406,m)};for(let u=0;u<9;u++){const m=o*.293,g=f(u,m),v=f(u+1,m),p=f(u+1,-m),y=f(u,-m),_=-o*.116;i.far.quad(g,v,p,y,ur,.63),i.far.quad(g,v,H(v.x,t.y+_,v.z),H(g.x,t.y+_,g.z),_e),i.far.quad(p,y,H(y.x,t.y+_,y.z),H(p.x,t.y+_,p.z),_e)}}}function Ga(i,t,e,n){const s=Fe(t,n),o=new Ce(t,s.x,s.z,In.clone().negate()),a=i.far;if(i.simplified){nt(a,o,[[0,e+.023*e],[0,e-.023*e],[0,e+.023*e]],$n,40);return}ia(a,o,e,.045*e,.036*e,15188098,84),ia(a,o,e*1.09,.052*e,.019*e,_e,86,.4,rt*.74);for(let r=0;r<24;r++){const c=r*rt/24,l=s.n(ue(c),-kt(c)),h=s.n(kt(c),ue(c)),d=new Ce(L0(t,h,e),l,h,s.z);Un(a,d,.049*e,e*(r%6===0?.31:r%3===0?.15:.068),.032*e,$n)}}function Ai(i,t,e,n,s,o){const a=Fe(t,n);$r(i,a.p(0,0,e*1.132),e*.46,s,n,o);const r=a.shift(0,0,e*.89);Vn(i.far,r.shift(0,-e*.059),e*.46,e*.125,e*.518,_e),Vn(i.far,r.shift(0,e*.003),e*.452,e*.008,e*.51,4107464);for(const c of[-1,1]){const l=r.shift(c*e*.238,e*.03);Vn(i.far,l,e*.052,e*.17,e*.517,xs),Vn(i.far,l.shift(0,-e*.015),e*.057,e*.015,e*.53,_t)}i.simplified||($r(i,ut(t,n+.43,e*1.06),e*.12,s*.87,n+.43,o*54),$r(i,ut(t,n-.52,e*1.08),e*.198,s*.8,n-.52,o*65))}class V4{queue=[];sectors=[];constructor(t,e){const n=(s,o,a)=>this.queue.push(()=>{const r=new re,c=new re;for(const h of[r,c]){const d=new On(h===c);o(d,Qe(a)),d.mount(h,e,!1),h.name=s,t.add(h)}c.visible=!1;const l=new bs().setFromObject(r).getCenter(H());this.sectors.push({near:r,far:c,p:l})});n("Throne of the northern bells",(s,o)=>{const a=H(0,-3,-292);er(s,a,43,76,o,!1),ds(s,a,16,86,!0,1856112,!1),Ga(s,H(0,61,-309),47,0);for(const r of[-1,1]){ds(s,H(21*r,-3,-286),6.4,48,!0,3298932),ds(s,H(13*r,-3,-268),5.2,45,!1,1594229);for(let c=0;c<13;c++){const l=r*o(.28,1.4),h=o(24,39);zs(s,ut(a,l,h),o(2,4.6),o(21,37),3758466)}as(s,H(r*82,4,-294),29,o(48,67),o,13),Ur(s,H(r*29,14,-280),H(r*72,14,-292),20,5,3.4),Ai(s,H(82*r,4,-294),29,r*-.45,64,o())}Ai(s,a,43,.14,47,901)},1610),n("Twin lancets",(s,o)=>{for(const{x:a,z:r,r:c}of tc.slice(0,2)){const l=H(a,3,r);er(s,l,c,26,o,!0),ds(s,l,4.98,64,!0,1195363);for(let h=0;h<5;h++)zs(s,ut(l,h*rt/5,c*.718),1.51,o(19,37),2904946);Ai(s,l,c,a>0?-.73:.73,48,6+a)}},673),n("Moon observatory",(s,o)=>{const{x:a,z:r,r:c}=tc[3],l=H(a,10,r);er(s,l,c,22,o,!0),ds(s,l,4.6,38,!0,3234451,!1);for(let h=0;h<5;h++)zs(s,ut(l,h*rt/5,5.2),1.3,o(10,24),14860938);Ga(s,H(a,34,r),13,.98),Ai(s,l,c,1.17,41,935)},128),n("Source of the falls",(s,o)=>{const{x:a,z:r,r:c}=tc[2],l=H(a,11,r);er(s,l,c,19,o,!0),ds(s,l,3.37,19.42,!0,2524064,!1);for(let h=0;h<5;h++)zs(s,ut(l,h*rt/5,5.4),.98,o(6,14),1469329);Ai(s,l,c,.31,39,19)},494),n("Western aqueduct",(s,o)=>{as(s,H(-162,14,-91),28,62,o,15),as(s,H(-145,4,-24),18,39,o,9),Ur(s,H(-160,18,-88),H(-145,18,-27),31,6,4),Ai(s,H(-162,14,-91),28,1.17,49,22),Ai(s,H(-145,4,-24),18,1.73,46,215),as(s,H(-202,7,-181),42,83,o,21),Ur(s,H(-162,18,-91),H(-194,18,-177),37,8,4)},5),n("Eastern gate",(s,o)=>{as(s,H(162,-4,-81),29,55,o,14,3238278),as(s,H(169,2,-183),38,75,o,19,2974595),Ga(s,H(169,43,-179),48,-1.48),Ur(s,H(165,12,-97),H(165,12,-164),23,6,3.3),Ai(s,H(162,-4,-81),29,-1.48,35,7),Ai(s,H(169,2,-183),38,-1.31,53,920),ds(s,H(144,-6,-20),7.6,56,!1),er(s,H(144,-6,-20),14,38,o,!1)},11),n("Southern library",(s,o)=>{as(s,H(11,6,129),38,54,o,16),as(s,H(-67,-5,99),24,43,o,11),Ur(s,H(-66,7,99),H(3,7,129),22,9,3),Ga(s,H(-57,25,134),36,2.7),Ai(s,H(11,6,129),38,-2.95,53,91),as(s,H(74,22,103),11,31,o,6),Ai(s,H(74,22,103),11,-2.61,71,765)},12)}*parts(){for(const t of this.queue)t(),yield;this.queue.length=0}clear(){this.queue.length=this.sectors.length=0}update(t,e){const n=e==="low"?65:e==="medium"?146:270;for(const{p:s,near:o,far:a}of this.sectors){const r=t.position.distanceTo(s);o.visible=r<n,a.visible=!o.visible}}}function Td(i,t,e,n){const s=new Xp;return s.setAttribute("position",new Kt(i,3)),s.setIndex(t),s.setAttribute("where",new rc(Float32Array.from(e),3)),s.setAttribute("seed",new rc(Float32Array.from(n),4)),s.instanceCount=e.length/3,s}const H4=`
  attribute vec3 where;
  attribute vec4 seed;
  varying vec3 colorF;
  varying float pearly;
  varying float visibility;
  varying vec2 place;
  uniform float age;
  uniform float clearSky;
  mat2 roll(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
  void main(){
    float t=fract(seed.y+age*(.046+seed.x*.062));
    vec3 p=where;
    float theta=age*(.89+seed.x*.33)+seed.y*31.;
    p.x+=t*7.7+1.63*sin(.37*theta)-3.2+clearSky*t*4.;
    p.y+=seed.z*(1.-t)+.31*cos(1.07*theta);
    p.z+=1.56*sin(.67*theta);
    vec3 q=position;
    pearly=step(.5,seed.w);
    place=q.xy;
    q.y*=1.42;
    q.xz=roll(theta*1.72)*q.xz;
    q.xy=roll(theta*.86)*q.xy;
    float scale=.017+seed.x*.029;
    vec4 center=modelViewMatrix*vec4(p,1.);
    float d=-center.z;
    q*=scale;
    q=mix(q,(vec4(position.xy*scale*2.16,0.,0.)*viewMatrix).xyz,pearly);
    colorF=mix(vec3(1.2,.29,.38),vec3(1.37,.84,.69),seed.x)*(.963+q.y*3.);
    colorF=mix(colorF,mix(vec3(1.69,1.33,.42),vec3(1.63,2.04,2.35),seed.x)*(sin(theta)*.31+.78),pearly);
    visibility=smoothstep(.0,.16,t)*smoothstep(.0,.16,1.-t)*smoothstep(.63,1.88,d)*(1.-smoothstep(14.,32.,d));
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p+q,1.);
  }
`,W4=`
  varying vec3 colorF;
  varying float pearly,visibility;
  varying vec2 place;
  void main(){
    float weight=mix(.92,pow(max(0.,1.-dot(place,place)),3.),pearly);
    gl_FragColor=vec4(colorF,weight*visibility);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;class q4{uniforms={age:{value:0},clearSky:{value:0}};petals;cloud;count;constructor(t,e){const n=Qe(1265),s=[],o=[];for(let f=0;f<224;f++)Nt.forEach(({x:u,y:m,z:g,r:v},p)=>{const y=Zn[p].trees,[_,x,w]=y[f%y.length],S=n(0,rt),A=n()>.59,T=A||f%3===0,b=T?v*Math.sqrt(n()):n(0,w*8.3);s.push(u+(T?0:_)+kt(S)*b,m-.32,g+(T?0:x)+ue(S)*b),o.push(n(),n(),T?n(3.62,11.12):w*12,A?1:0)});const a=Td([0,-1,.08,-.76,-.28,.193,-.81,.31,.17,-.44,.76,.28,0,.54,.35,.27,.79,.3,.69,.36,.06,.71,-.17,-.05,0,0,-.09],[8,0,1,8,1,2,8,2,3,8,3,4,8,4,5,8,5,6,8,6,7,8,7,0],s,o);this.count=a.instanceCount;const r=new un({uniforms:this.uniforms,transparent:!0,depthWrite:!1,vertexShader:H4,fragmentShader:W4,side:2});r.forceSinglePass=!0,this.petals=new ae(a,r),this.petals.frustumCulled=!1,this.petals.name="Bellflower and motes",t.add(this.petals);const c=[],l=[];for(let f=0;f<38;f++){const u=n(-113,113),m=n(-234,13);c.push(u,n(-33,-16),m),l.push(n(19,48),n(5,12),n(),n())}const h=Td([-1,-1,0,1,-1,0,1,1,0,-1,1,0],[0,1,2,2,3,0],c,l),d=new un({uniforms:{...this.uniforms,noiseTexture:{value:e}},transparent:!0,depthWrite:!1,vertexShader:`
        attribute vec3 where;
        attribute vec4 seed;
        varying vec4 data;
        uniform float age;
        void main(){
          vec3 p=where+vec3(9.*sin(age*.021+seed.z*9.),2.2*sin(age*.048+seed.w*20.),0.);
          vec4 mv=modelViewMatrix*vec4(p,1.);
          data=vec4(position.xy,seed.z,smoothstep(12.,47.,-mv.z));
          mv.xy+=position.xy*seed.xy;
          gl_Position=projectionMatrix*mv;
        }
      `,fragmentShader:`
        varying vec4 data;
        uniform sampler2D noiseTexture;
        uniform float age,clearSky;
        void main(){
          vec2 uv=data.xy;
          float body=1.-dot(uv,uv);
          if(body<=0.)discard;
          vec2 drift=uv*vec2(.46,.24)+data.z;
          float flow=texture2D(noiseTexture,drift+vec2(-age*.0031,0.)).b;
          float froth=texture2D(noiseTexture,drift*2.1+vec2(-age*.0042,.2)).b;
          float opacity=smoothstep(.13,1.,body*(.17+flow+.39*froth));
          vec3 tint=mix(vec3(.51,.71,.97),vec3(1.13,.95,.81),.3+.37*data.y+.39*clearSky);
          gl_FragColor=vec4(tint,opacity*body*data.w*.61);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `});this.cloud=new ae(h,d),this.cloud.frustumCulled=!1,this.cloud.name="Valley cloud banks",this.cloud.renderOrder=-8,t.add(this.cloud)}update(t,e,n){this.uniforms.age.value=t,this.uniforms.clearSky.value=n?1:0,this.petals.geometry.instanceCount=Math.floor(this.count*(e==="low"?.28:e==="medium"?.67:1)),this.cloud.visible=e!=="low",this.cloud.geometry.instanceCount=e==="high"?38:21}dispose(){this.petals.material.dispose(),this.cloud.material.dispose()}}function X4(){const i=new Rc,t=15516278,e=6862030,n=2315125,s=16772555;nt(i,new Ce(H(),na,br,H(0,-1)),[[-2.94,.015],[-1.71,.066],[-.83,.177],[-.28,.29],[.33,.32],[.72,.289],[.97,.16],[1.06,0]],s,10);for(const o of[-1,1]){const c=(d,f)=>{const u=o*(.125+d*2.89),m=.84-.39*d-.25*kt(d*hn)+.12*kt(d*rt),g=-1.19+.421*kt(d*hn)+1.59*d*d*d,v=m+(g-m)*f,p=.034+.173*kt(f*hn)+.24*d*d+.078*ue(6.4*d+f);return H(u,p,v)};for(let d=0;d<=13;d++){const f=d/13;for(let u=0;u<=6;u++){const m=u/6,g=c(f,m),v=H(-o*f*.17,1,.17*ue(m*hn)).normalize(),p=ji(n,e,kt(f*hn)*.94);(u===0||u===6)&&p.setHex(t),d>11&&p.setHex(s);const y=i.add(g,v,p,0,0,u===2?1.4:1);d&&u&&(o===1?i.join(y-6-2,y-1,y,y-6-1):i.join(y-1,y-6-2,y-6-1,y))}}for(const d of[0,.32,.72]){const f=Array.from({length:11},(u,m)=>le(c(m/10,d),0,.028));qe(i,f,d===0?.024:.012,$n,4)}for(let d=0;d<3;d++){const f=.23+d*.17,u=c(f,1);qe(i,[u,le(u,.02*o,-.014,-.37),le(u,-.2*o,.05,-.96),le(u,-.22*o,.127,-1.23)],[.112,.06,.026,0],s,4)}const l=[H(.19*o,.04,.61),H(.27*o,.11,.86),H(.43*o,.18,1.09),H(.48*o,.25,1.33)];qe(i,l,[.096,.075,.044,0],t,5);const h=[H(.13*o,0,-1.19),H(.21*o,.034,-2.09),H(.18*o,.136,-3.01),H(.48*o,.096,-3.71)];qe(i,h,[.041,.026,.021,0],$n,4)}return Un(i,new Ce(H(0,.298,0),na,H(0,0,-1),In),.24,.71,.081,$n),i.build()}class $4{mesh;mat=new lc({vertexColors:!0,side:2,emissive:1188915});clock={value:0};routes=[[[-8,20,-57],[11,11,-66],[31,17,-53],[51,23,-32],[32,24,-19],[6,19,-37]],[[-61,20,-94],[-81,14,-65],[-58,22,-32],[-34,30,-53],[-42,32,-103]],[[18,42,-138],[31,33,-166],[70,27,-184],[86,32,-169],[61,43,-139],[38,38,-124]],[[-49,38,-163],[-39,34,-208],[-4,48,-231],[22,39,-201],[-13,43,-169]],[[64,17,6],[-5,16,37],[-43,19,9],[-44,31,-32],[-7,27,17]]].map(t=>new Eu(t.map(([e,n,s])=>H(e,n,s)),!0));place=new Ye;tangent=H();next=H();dir=H();school=[0,1,2,3,4,0,2,0,1,4];constructor(t){this.mat.onBeforeCompile=e=>{e.uniforms.flightTime=this.clock,e.vertexShader=`uniform float flightTime;
`+e.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float span=abs(position.x)/3.;
        float phase=1.67*flightTime+instanceMatrix[3].z*.14;
        float tr=clamp(-position.z-.61,0.,3.15);
        transformed.y+=.89*pow(span,1.65)*sin(phase-1.44*span)
          +.136*tr*sin(phase*1.3-.99*tr);
        transformed.x*=1.-.123*span*pow(abs(sin(phase-1.44*span)),2.);
        transformed.x+=.096*tr*sin(phase+.83*position.z);
      `),e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`
        if (!gl_FrontFacing) outgoingLight.rgb=mix(outgoingLight.rgb,vec3(.62,.77,.76),.57);
        #include <opaque_fragment>
      `)},this.mesh=new wc(X4(),this.mat,this.school.length),this.mesh.instanceMatrix.setUsage(35048),this.mesh.name="Sunward gliders",this.mesh.frustumCulled=!1,t.add(this.mesh)}update(t,e){this.clock.value=t,this.mesh.count=e==="low"?5:e==="medium"?8:10;for(let n=0;n<this.mesh.count;n++){const s=this.school[n],o=this.routes[s],a=n<5,r=a?0:n===7?.049:.026,c=(1.02+s*.139+t*[.021,.013,.012,.017,.009][s]-r)%1,l=this.place;o.getPoint(c,l.position),o.getPoint((c+.002)%1,this.next),this.dir.subVectors(this.next,l.position).normalize(),o.getPoint((c+.014)%1,this.tangent),this.tangent.sub(this.next).normalize();const h=af(this.dir.x*this.tangent.z-this.dir.z*this.tangent.x,-.23,.23);a||(l.position.x+=n===7?-2.8:1.91,l.position.y-=n===7?.49:1.62),l.rotation.set(-Math.asin(this.dir.y),Math.atan2(this.dir.x,this.dir.z),h*1.46+.092*kt(t*.79+n),"YXZ"),l.scale.setScalar(a?[1.31,1.67,2.2,1.51,1.8][s]:.59),l.updateMatrix(),this.mesh.setMatrixAt(n,l.matrix)}this.mesh.instanceMatrix.needsUpdate=!0}dispose(){this.mesh.dispose(),this.mat.dispose()}}class j4{mask;strength={value:.87};constructor(){const s=new Uint8Array(1990656).fill(255),o=Qe(2459),a=-43/69,r=35/69;Zn.forEach(({pillars:c,trees:l,beds:h,pools:d,arches:f},u)=>{const m=u%3,g=Math.floor(u/3),p=288/(Nt[u].r*2.12),y=(m+.5)*288,_=(g+.5)*288,x=m*288+2,w=x+288-4,S=g*288+2,A=S+288-4,T=(M,E,R,L,D=0)=>{M=y+M*p,E=_+E*p,R*=p;const N=Math.max(x,Math.floor(M-R)),B=Math.min(w,Math.ceil(M+R)),G=Math.max(S,Math.floor(E-R)),k=Math.min(A,Math.ceil(E+R)),j=1/(R*R);for(let Y=G;Y<k;Y++){const q=(Y+.5-E)**2;for(let it=N;it<B;it++){const st=1-j*((it+.5-M)**2+q);if(st>0){const pt=(864*Y+it)*4+D;s[pt]=Math.round(s[pt]*(1-L*st*st))}}}},b=(M,E,R,L,D,N)=>{M=y+M*p,E=_+E*p,R=y+R*p,L=_+L*p,D*=p;const B=R-M,G=L-E,k=1/(B*B+G*G+1e-4),j=Math.max(x,Math.floor(Math.min(M,R)-D-2)),Y=Math.min(w,Math.ceil(Math.max(M,R)+D+2)),q=Math.max(S,Math.floor(Math.min(E,L)-D-2)),it=Math.min(A,Math.ceil(Math.max(E,L)+D+2));for(let st=q;st<it;st++)for(let pt=j;pt<Y;pt++){const lt=pt+.5-M,$=st+.5-E,Q=Math.min(1,Math.max(0,(lt*B+$*G)*k)),gt=Math.sqrt((lt-Q*B)**2+($-Q*G)**2);if(gt<D+2){const Ct=(st*864+pt)*4+1;s[Ct]=Math.min(s[Ct],255*(1-N*Math.min(1,(D+2-gt)*.25)))}}};for(const[M,E,R]of h){T(M,E,R*1.46,.27);for(let L=0;L<16;L++){const D=rt*o(),N=R*o(.81,1.21),B=M+kt(D)*N,G=E+ue(D)*N;T(B,G,R*o(.19,.48),.19),T(B,G,R*o(.31,.54),.56,2)}}for(const[M,E,R]of d)T(M,E,R*1.34,.77,2),T(M,E,R*1.43,.43);for(const[M,E,R,L]of c)T(M,E,R*4.4,.72),T(M,E,R*1.71,.68),b(M,E,M+L*a,E+L*r,R*.65,.71),b(M,E,M+L*a,E+L*r,R*.94,.28);for(const[M,E,R]of f){const[L,D,N,B]=c[M],[G,k]=c[E],j=it=>{const st=(1-ue(hn*it))*.5,pt=B+kt(hn*it)*R;return[L+(G-L)*st+a*pt,D+(k-D)*st+r*pt]};let[Y,q]=j(0);for(let it=1;it<=26;it++){const[st,pt]=j(it/26);b(Y,q,st,pt,.78*N,.58),Y=st,q=pt}}for(const[M,E,R]of l){T(M,E,R*7.21,.49),T(M,E,R*2.85,.77),b(M,E,M-4*R,E+2.78*R,R*.73,.53);for(let L=0;L<74;L++){const D=o(0,rt),N=R*o(.76,7.31),B=M-5.28*R+N*kt(D),G=E+4.22*R+N*ue(D);T(B,G,R*o(.85,2.65),o(.29,.93),1)}}}),this.mask=new Ws(s,864,576),this.mask.minFilter=1008,this.mask.magFilter=1006,this.mask.generateMipmaps=!0,this.mask.needsUpdate=!0,this.mask.channel=1,this.mask.name="Footprints of the sanctuary"}paint(t,e=!1){return t.customProgramCacheKey=()=>e?"meadow":"patina",t.aoMap=this.mask,t.aoMapIntensity=.97,t.onBeforeCompile=n=>{n.uniforms.groundSun=this.strength,n.fragmentShader=`uniform float groundSun;
`+n.fragmentShader.replace("#include <color_fragment>",`
          ${e?`
            float variety=dot(diffuseColor.rgb,vec3(.42,.45,.13));
            float rim=1.-vColor.r;
            #ifdef ALPHA_TO_COVERAGE
              float moss=rim+.32*variety-.166;
              float edge=clamp(fwidth(moss)*.8,.029,.17);
              diffuseColor.a=smoothstep(-edge,edge,moss);
              if(diffuseColor.a<=0.)discard;
            #else
              if(rim<.166-.32*variety)discard;
            #endif
            diffuseColor.rgb*=vec3(.89*vColor.g,vColor.gb);
          `:"#include <color_fragment>"}
          vec3 sanctuary=texture2D(aoMap,vAoMapUv).rgb;
          float weathering=1.-sanctuary.b;
          diffuseColor.rgb*=mix(vec3(.78,.84,.89),vec3(1.),sanctuary.r);
          diffuseColor.rgb*=mix(vec3(1.),vec3(.52,.61,.47),weathering);
        `).replace("#include <aomap_fragment>",`
          #include <aomap_fragment>
          float projected=(1.-sanctuary.g)*groundSun;
          reflectedLight.directDiffuse*=1.-projected*.93;
          reflectedLight.indirectDiffuse*=1.-projected*vec3(.49,.39,.27);
        `)},t}bind(t,e){const n=e<0?0:1/(Nt[e].r*2.12);for(const s of t.children){if(!(s instanceof ae)||!["paver","soil","dial"].includes(s.name))continue;const o=s.geometry.attributes.position,a=new Float32Array(o.count*2);for(let r=0;r<o.count;r++)a[r*2]=e<0?0:(e%3+.5+n*o.getX(r))/3,a[r*2+1]=e<0?0:(Math.floor(e/3)+.5+n*o.getZ(r))/2;s.geometry.setAttribute("uv1",new xe(a,2))}}}const Y4=""+new URL("travertine-CSxHKF4U.webp",import.meta.url).href,Z4=""+new URL("travertine-n-Bg81s5aH.webp",import.meta.url).href,K4=""+new URL("flagstone-Dwza7xHy.webp",import.meta.url).href,J4=""+new URL("flagstone-n-CvI1M__Q.webp",import.meta.url).href,Q4=""+new URL("basalt-DcxHWkYD.webp",import.meta.url).href,ty=""+new URL("basalt-n-BcfmhmLE.webp",import.meta.url).href,ey=""+new URL("cedar-CLwgTC8t.webp",import.meta.url).href,ny=""+new URL("cedar-n-DBptOTtv.webp",import.meta.url).href,iy=""+new URL("meadow-DjtwgZh5.webp",import.meta.url).href,sy=""+new URL("leaves-B_FHlsiA.webp",import.meta.url).href,oy=""+new URL("pennant-BzPCWuAn.webp",import.meta.url).href,ry=""+new URL("spray-BxnqY-TL.webp",import.meta.url).href;function ay(){const i=document.createElement("canvas");i.width=i.height=2048;const t=i.getContext("2d");t.translate(1024,1024);const e="#d29b4e",n="#ffe19d",s="#395278",o="#725139",a="#153c51",r=Math.PI*2;function c(u,m,g=0){t.save(),t.rotate(g);for(let v=0;v<u;v++)m(v),t.rotate(r/u);t.restore()}function l(u,m,g){g&&(t.fillStyle=g,t.fill()),t.lineWidth=m,t.strokeStyle=u,t.stroke()}function h(u,m,g){t.beginPath(),t.arc(0,0,u,0,r),l(g,m)}function d(u,m,g,v){t.beginPath();for(let p=0;p<u.length;p+=2)t.lineTo(u[p],u[p+1]);v&&t.closePath(),l(m,g,v)}h(980,64,s),h(1008,16,o),h(1010,7,e),h(952,13,o),h(951,6,n),h(930,4,e),h(914,6,o),c(96,u=>{u%3===0?(d([0,1001,24,980,0,959,-24,980],n,3,e),d([0,991,13,980,0,969,-13,980],a,2,a)):(d([-26,973,0,989,26,973],e,5),d([0,910,0,900],o,4))}),h(709,8,e),h(689,4,s),c(16,u=>{const m=u%2===0;t.beginPath(),t.moveTo(-167,692),t.bezierCurveTo(-104,726,-28,764,0,894),t.bezierCurveTo(28,764,104,726,167,692),l(m?o:s,m?9:6),l(e,4),d([0,730,25,784,0,825,-25,784],o,4,e),d([0,748,12,782,0,800,-12,782],n,3,a)}),c(8,u=>{t.beginPath(),t.arc(0,380,304,0,r),l(s,5),l(e,2),u%2===0&&(d([0,666,-29,570,0,586,29,570],s,5,e),d([0,559,-15,510,0,518,15,510],o,5,n))}),h(370,32,a),h(351,13,e),h(389,12,o),h(390,4,e),c(72,u=>d([0,358,0,u%3?371:383],n,4)),c(4,()=>{d([0,466,-51,76,0,96,51,76],s,5,e),d([0,426,0,97,41,78],n,4,n)},Math.PI/4),c(4,()=>{d([0,554,-54,64,-118,0,118,0,54,64],o,10,a),d([0,525,0,106,31,92],e,6,e),d([0,490,-32,94],n,4)}),d([0,174,174,0,0,-174,-174,0],n,7,e),d([0,131,131,0,0,-131,-131,0],o,12,a),c(4,()=>d([0,106,-17,22,0,0,17,22],n,4,n));const f=new oa(i);return f.colorSpace=ln,f.anisotropy=8,f}function cy(){const i=document.createElement("canvas");i.width=256,i.height=1024;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,1024);e.addColorStop(0,"#938676"),e.addColorStop(.118,"#efe5d1"),e.addColorStop(.63,"#cfd2d3"),e.addColorStop(.97,"#94abc0"),e.addColorStop(1,"#b9bdc2"),t.fillStyle=e,t.fillRect(0,0,256,1024),t.lineJoin="round";function n(a,r,c,l,h,d){t.beginPath(),t.moveTo(a,r),t.lineTo(c,l),t.lineWidth=d,t.strokeStyle=h,t.stroke()}function s(a,r,c,l,h,d,f){t.beginPath(),t.moveTo(a-l,r+c),t.lineTo(a-l,r+c*.29),t.bezierCurveTo(a-l,r+c*.17,a-l*.36,r+c*.08,a,r),t.bezierCurveTo(a+l*.36,r+c*.08,a+l,r+c*.17,a+l,r+c*.29),t.lineTo(a+l,r+c),t.closePath(),t.fillStyle=h,t.fill(),t.strokeStyle=d,t.lineWidth=f,t.stroke()}s(128,92,783,103,"#8692a2","#fff2c4",14),s(128,116,744,85,"#c2cfd5","#614d40",8),s(128,153,689,73,"#1a4460","#d1a568",7);for(const a of[88,168]){s(a,306,521,33,"#255678","#a4aac1",5),s(a,342,466,25,"#477e9d","#123b54",4);for(let r=401;r<803;r+=70)t.fillStyle="#599eb2",t.fillRect(a-21,r,24,56),n(a-22,r,a+22,r,"#709fbd",4)}n(128,285,128,830,"#d5b272",8);for(let a=0;a<5;a++){const r=384+a*84;n(64,r,194,r,"#113449",6)}t.beginPath(),t.arc(128,268,39,0,Math.PI*2),t.fillStyle="#84ced6",t.fill(),t.strokeStyle="#f3ca74",t.lineWidth=8,t.stroke(),t.beginPath(),t.moveTo(128,192),t.lineTo(157,268),t.lineTo(128,344),t.lineTo(99,268),t.closePath(),t.fillStyle="#fff3bf",t.fill();for(const a of[12,244])n(a,0,a,1024,"#767879",24),n(a,0,a,1024,"#e4ddcd",17),n(a,0,a,1024,"#fff7d3",5);for(const a of[16,61,903,990])n(0,a,256,a,"#856953",13),n(0,a-4,256,a-4,"#ffdb8b",7);const o=new oa(i);return o.colorSpace=ln,o.wrapS=o.wrapT=1e3,o.anisotropy=2,o}function Ad(i,t,e){return i.customProgramCacheKey=()=>e,i.onBeforeCompile=n=>{n.uniforms.aerieTime=t;const s=e==="cloth"?`
      float hang = 1.-uv.y;
      float phase = 4.5 * position.y + 2.8 * uv.x + aerieTime*2.2;
      transformed.x += hang * (.24 + .14*sin(phase*.4));
      transformed.z += hang * (.17 + .093*cos(phase*.8 - 2.*uv.x));
    `:`
      float base = floor((1.-uv.y)*3.);
      float leaf = 1.-fract((1.-uv.y)*3.);
      float sway = (base<.5 ? .067 : base>1.5 && uv.x>.5 ? .064*(1.-leaf) : .092*leaf*leaf);
      float wind = (position.x*1.7 + position.y*.42 - position.z*.87);
      transformed.x += sway * (sin(aerieTime*1.7 - wind*.33)+.42*cos(wind*1.6 - 2.71*aerieTime));
      transformed.z += sway * (.41*sin(wind*.78 - 1.97*aerieTime));
    `;n.vertexShader=`uniform float aerieTime;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+s),n.fragmentShader=n.fragmentShader.replace("#include <alphatest_fragment>",`
      #ifdef ALPHA_TO_COVERAGE
        float hi=clamp(.56*fwidth(diffuseColor.a),.063,.37);
        diffuseColor.a=smoothstep(max(.01,alphaTest-hi),alphaTest+hi,diffuseColor.a);
        if(diffuseColor.a<=0.)discard;
      #else
        #include <alphatest_fragment>
      #endif
    `),e==="grove"&&(n.fragmentShader=n.fragmentShader.replace("#include <color_fragment>",`
        bool floret=(vMapUv.y>.333 && vMapUv.y<.667 && vMapUv.x>.5)
          || (vMapUv.y<.333 && vMapUv.x<.5);
        float stem=floret?smoothstep(.015,.11,diffuseColor.g-diffuseColor.r):0.;
        diffuseColor.rgb*=mix(vColor,vec3(.86,.95,.97),stem);
      `).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal *= faceDirection;`).replace("#include <opaque_fragment>",`outgoingLight += diffuseColor.rgb * vec3(.14,.14,.125);
#include <opaque_fragment>`))},i}function Rd(i,t,e){const n=new Ms({map:i,vertexColors:!0,transparent:!0,side:2,depthWrite:!1});return n.forceSinglePass=!0,n.customProgramCacheKey=()=>e?"waterfall":"pool",n.onBeforeCompile=s=>{s.uniforms.aerieTime=t,s.vertexShader=`varying vec3 stWP;
`+s.vertexShader.replace("#include <project_vertex>",`stWP = (modelMatrix*vec4(transformed,1.)).xyz;
#include <project_vertex>`),s.fragmentShader=`varying vec3 stWP;
uniform float aerieTime;
`+s.fragmentShader.replace("#include <map_fragment>",e?`
      vec2 q=vMapUv;
      vec2 thead=vec2(q.x,q.y*3.4+aerieTime*.77);
      float streams = texture2D(map,thead).r;
      float lace=texture2D(map, vec2(q.x*.55, q.y*1.54 + aerieTime*.42)).g;
      float mask=abs(2.*q.x-1.);
      float index=streams*.51+lace*.49;
      float d=1.-smoothstep(.84,1.08,mask-.23*(index-.44));
      float foam=smoothstep(.88,1.,q.y+index*.075);
      diffuseColor.rgb=mix(vec3(.07,.48,.66),vec3(.72,.98,1.35),smoothstep(.19,.88,index)+foam*.42);
      diffuseColor.a=d*(.27+.74*index)*smoothstep(.007,.48,q.y);
    `:`
      float depth=smoothstep(.03,3.8,vMapUv.x);
      vec2 a=stWP.xz*.077;
      vec3 vl=normalize(cameraPosition-stWP);
      vec3 p1=texture2D(map,a+vec2(aerieTime*.012,-aerieTime*.042)).rgb;
      vec3 p2=texture2D(map,a.yx*.85+vec2(aerieTime*.012,aerieTime*.038)).rgb;
      vec2 n=p1.rg+p2.gr-1.;
      vec3 nc=normalize(vec3(n.x*.27,1.,n.y*.27));
      vec3 refl=reflect(-vl,nc);
      float rim=pow(1.-clamp(dot(vl,nc),0.,1.),3.);
      float caustic=pow(1.-abs(p1.b+p2.b-1.),21.);
      float glint=pow(max(dot(refl,normalize(vec3(-46.,63.,-33.))),0.),1024.);
      float foam=1.-smoothstep(.1,.33,vMapUv.x-p2.b*.11+.068*p1.b);
      vec3 pool=mix(vec3(.011,.28,.313),vec3(.005,.109,.214),depth);
      vec3 reflection=mix(vec3(.06,.28,.39),vec3(.72,1.,1.34),smoothstep(-.27,.5,refl.y));
      reflection*=.71+.48*p2.b;
      diffuseColor.rgb=mix(pool,reflection,min(.87,.074+rim*.89))
        +vec3(.49,.92,.92)*((.17-.11*depth)*caustic+.29*foam)+glint*4.8;
      diffuseColor.a=.735+.14*rim+.097*p1.b+.064*depth;
    `)},n}function ly(i,t=!1){const e=i.onBeforeCompile,n=i.customProgramCacheKey();i.customProgramCacheKey=()=>n+"|aerieTint"+(t?"1":"0"),i.onBeforeCompile=(s,o)=>{e.call(i,s,o),s.vertexShader=`varying vec2 valley;
`+s.vertexShader.replace("#include <project_vertex>",`
      #include <project_vertex>
      vec3 loc=(modelMatrix*vec4(transformed,1.)).xyz;
      vec3 sight=loc-cameraPosition;
      float farField=smoothstep(8.,150.,length(sight));
      float low=1.-smoothstep(-31.,12.,loc.y);
      float sun=max(0.,dot(normalize(sight),vec3(-.819,.245,-.546)));
      valley=vec2(0.15*farField+low*(.13+.42*farField)+.16*(1.-smoothstep(-27.,-14.,loc.y)),
         farField*sun*sun*sun*sun*sun*sun);
    `),s.fragmentShader=`varying vec2 valley;
`+s.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      #ifdef USE_FOG
        vec3 haze=mix(fogColor*vec3(.91,.963,1.02),vec3(1.,.84,.68),valley.y*.64);
        gl_FragColor.rgb=mix(gl_FragColor.rgb,haze,min(.761,valley.x+valley.y*.15));
      #endif
    `)}}function hy(){const t=new Uint8Array(65536);for(let n=0;n<128;n++)for(let s=0;s<128;s++){const o=Math.hypot((s+.5)*2/128-1,(n+.5)*2/128-1),a=1-Math.min(1,o),r=(n*128+s)*4;t[r]=t[r+1]=t[r+2]=255,t[r+3]=Math.round(255*a*a*(3-2*a))}const e=new Ws(t,128,128);return e.magFilter=1006,e.minFilter=1006,e.needsUpdate=!0,e}class dy{material;clock={value:0};maps=[];ready;constructor(){const t=new S0,e=[],n=(m,g=!1,v=!0,p=2)=>{let y;e.push(new Promise(x=>{y=x}));const _=t.load(m,()=>y(),void 0,()=>y());return g||(_.colorSpace=ln),v&&(_.wrapT=_.wrapS=1e3),_.anisotropy=p,this.maps.push(_),_},s=hy(),o=n(Y4),a=n(Z4,!0),r=n(K4,!1,!0,8),c=n(J4,!0,!0,8),l=n(ry,!0),h=ay(),d=cy();this.maps.push(s,h,d);const f=m=>new ts({vertexColors:!0,...m}),u=m=>new lc({vertexColors:!0,...m});this.material={stone:f({map:o,normalMap:a,roughness:.66,metalness:.04}),paver:f({map:r,normalMap:c,normalScale:new Bt(.9,.9),roughness:.53,metalness:.055,color:15002091}),dial:f({map:h,transparent:!0,depthWrite:!1,alphaTest:.015,metalness:.61,roughness:.38,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),gold:f({metalness:.77,roughness:.285,envMapIntensity:1.2}),gem:f({metalness:.45,roughness:.11,emissive:1011345,envMapIntensity:1.6}),enamel:f({metalness:.37,roughness:.255,envMapIntensity:1.2}),bark:u({map:n(ey),normalMap:n(ny,!0)}),basalt:u({map:n(Q4),normalMap:n(ty,!0),normalScale:new Bt(.76,.76)}),soil:u({map:n(iy),polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),far:u({map:o}),window:u({map:d}),grove:Ad(u({map:n(sy,!1,!1),alphaTest:.285,side:2}),this.clock,"grove"),cloth:Ad(u({map:n(oy,!1,!1,4),alphaTest:.39,side:2}),this.clock,"cloth"),glow:new Ms({map:s,blending:2,vertexColors:!0,transparent:!0,depthWrite:!1,side:2}),shade:new Ms({map:s,color:2176084,opacity:.58,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-3}),water:Rd(l,this.clock,!1),fall:Rd(l,this.clock,!0)};for(const m of["stone","far","window","basalt","bark","grove","gold","gem","enamel","fall","cloth"])ly(this.material[m]);this.ready=Promise.all(e).then(()=>{})}sampleMask(t){if(this.material.grove.alphaToCoverage!==t)for(const e of["grove","cloth","soil"]){const n=this.material[e];n.alphaToCoverage=t,n.needsUpdate=!0}}dispose(){for(const t of Object.values(this.material))t.dispose();for(const t of this.maps)t.dispose()}}function gc(i,t,e,n,s,o,a,r=.69){const c=s%2*.5,l=1-Math.floor(s/2)/3,h=l-1/3+.001,d=l-.001,f=c+.001,u=c+.499,m=t.p(-e*.5,-n*.5),g=t.p(e*.5,-n*.5),v=t.p(e*.5,n*.5),p=t.p(-e*.5,n*.5),_=s<2?.37:.095,x=(S,A)=>a.clone().addScaledVector(t.x,S*_).addScaledVector(t.y,A*_).normalize(),w=i.add(m,x(-1,-1),o,f,h,r);i.add(g,x(1,-1),o,u,h,r),i.add(v,x(1,1),o,u,d),i.add(p,x(-1,1),o,f,d),i.join(w,w+1,w+2,w+3)}function Ui(i,t,e,n,s,o,a,r,c=1){const l=Fe(t,a),h=l.n(0,ue(r),kt(r)),d=l.n(0,-kt(r),ue(r)),f=L0(t,h,n*.5),u=new Ce(f,l.x,h,d);gc(i,u,e,n,s,o,H().addScaledVector(l.z,.27).addScaledVector(In,.86).normalize(),c*.46)}function Gr(i,t,e,n,s,o){const a=Fe(le(t,0,-n*.5),s);gc(i,a,e,n,5,o,a.n(0,.78,.62).normalize(),.83)}function uy(i,t,e,n){const{beds:s,pools:o}=Zn[e],a=[10341269,8305831,12248484,10933923,9419659],r=[16752312,16773075,16295038,16764556,16774124,7981567,12952575];for(const[l,h,d]of s){const f=H(l,.004,h),u=n(0,rt);for(let m=0;m<d*d*3.8;m++){const g=n(0,rt),v=d*Math.sqrt(n()),p=ut(f,g,v),y=n(.24,.68)*(.84+.33*ue(p.x)*kt(p.z)),_=kn(a[Math.floor(n(0,5))],n(.69,1.15)),x=n(0,rt);Ui(i.grove,p,n(.51,1.03),y,2,_,x,n(-.25,.25)),Ui(t.grove,p,n(.38,.81),y*n(.65,1.17),2,_,x+1.67,n(-.45,.56))}for(let m=0;m<d*d*1.94;m++){const g=n(0,rt),v=d*n(.4,1.03),p=(Math.floor((g+u)*1.38)+e*2)%r.length,y=ut(f,g,v),_=p>4?4:3,x=(_===4?.78:.56)*n(.53,1.08),w=kn(r[p],n(.83,1.22));for(let S=0;S<3;S++){const A=ut(y,S*rt/3,n(.035,.26)),T=S===0?i.grove:t.grove;Ui(T,A,x*n(.67,1.21),x*n(.69,1.18),_,w,g+S*2.09,n(-.23,.23))}}for(let m=0;m<d*3;m++){const g=m*2.4+u,v=d*n(.84,1.02),p=ut(f,g,v),y=n(.078,.376);fr(t.at("basalt"),p,y,y*n(.8,1.85),ji(14206888,9017225,n()),n,5),tr(t,p.x,p.z,y*2,y*1.63,g,.036)}}if(e===3){const l=Qe(118);for(let h=0;h<7;h++){const d=H(7.2+l(-.82,1.4),.055+l(0,.015),-3.91-l(.02,1.17));El(t.far,d,l(.18,.31),l,h===1||h===5)}}const c=Qe(128+e);o.forEach(([l,h,d],f)=>{const u=H(l,.046,h),m=rt/Math.ceil(d*3.41);for(let g=c()*m;g<rt;g+=m){const v=ut(u,g,d);if(!($i(v.x,v.z)>Nt[e].r-.72)&&!o.some(([p,y,_],x)=>f!==x&&$i(p-v.x,y-v.z)<_+.59)){if(c()<.45){const p=ut(v,g,-c(.54,1.07));El(t.far,p,c(.134,.26),c,!0);for(let y=0;y<c(2,5);y++){const _=ut(p,g+c(1.07,5.1),c(.26,.65),c(.002,.013));El(t.far,_,c(.116,.271),c,!1)}}else if(c()<.56){for(let y=0;y<5;y++){const _=ut(v,g+3,c(.032,.342)),x=ut(_,c()*rt,c(.06,.39)),w=g+c(-2.61,2.17);Ui(t.grove,x,c(.27,.41),c(.39,.87),2,8703915,w,c(-.23,.19)),y%3===1&&Ui(t.grove,x,.31,c(.42,.73),y%2?4:3,y%2?12511231:16769004,w+1.22,-.138)}const p=ut(v,g,-.16);fr(t.at("basalt"),p,.266,.367,11845802,c,6)}}}})}function El(i,t,e,n,s){const o=n(0,rt),a=ji(4752994,9220711,n()),r=Array.from({length:13},(h,d)=>{const f=o+rt*.94*d/12;return ut(t,f,e*(.96+.09*ue(2*f)),.013+.005*kt(3*f))});for(let h=0;h<12;h++)i.tri(t,r[h],r[h+1],a,.87+.11*kt(h*2.4));if(!s)return;const c=le(t,0,.018),l=ji(16738460,16760228,n());for(let h=0;h<14;h++){const d=Fe(c,o+2.4*h),f=e*(h<8?.78:.543),u=d.p(-f*.275,f*.229,f*.611),m=d.p(f*.275,f*.229,f*.611),g=d.p(0,f*.169,f*.68),v=d.p(0,f*(h<8?.49:1.029),f*.918),p=ji(l,16772567,h/16);i.tri(c,u,g,p,.88),i.tri(c,g,m,p,.93),i.tri(u,v,g,p,1.12),i.tri(g,v,m,p,1.19)}nt(i,c,[[.001,.198*e],[.211*e,.145*e],[.242*e,0]],16756776,7);for(let h=0;h<6;h++){const d=ut(c,h*rt/6,.106*e,.155*e);nt(i,d,[[0,.039*e],[.091*e,.035*e],[.134*e,0]],16767842,3)}}function Cd(i,t,e,n,s,o,a,r=!1){const c=s?0:1,l=a(0,rt);for(let m=0;m<11;m++){const g=m*2.39996+l,v=a(-.81,1),p=n*a(.44,.83)*Math.sqrt(1-v*v),y=ut(e,g,p,v*n*.51),_=v*.79+a(-.5,.5),x=g+a(-1.31,1.31),w=(.91+v*.22)*a(.76,1.15),S=n*a(1.07,1.69),A=S*a(.66,.96);if(r&&m>(n>2.5?3:2))continue;const T=Fe(y,x),b=ai(g,.53,.81+v*.42).normalize(),M=new Ce(y,T.x,T.n(0,ue(_),-kt(_)),T.n(0,kt(_),ue(_))),E=r?1.131:1;gc(m<8?i.grove:t.grove,M,S*E,A*E,c,kn(o,w),b,.61)}const h=Fe(e,l);if(r){gc(i.grove,new Ce(le(e,0,n*.28),h.x,h.z.clone().negate(),In),n*1.93,n*1.81,c,o,In,.96);return}const d=i.grove,f=.5*c+.25,u=d.add(h.p(.06*n,.706*n,-.12*n),In,o,f,5/6);for(let m=0;m<8;m++){const g=m*rt/8,v=ue(g),p=kt(g),y=n*(1.11+.053*kt(3*g+l)),_=n*(.047+.135*kt(2*g+.92*l)),x=m%2?.955:1;d.add(h.p(v*y,_,p*y*.923),h.n(v*.77,1,p*.77).normalize(),o,f+.248*v/x,5/6-.165*p/x,.86)}for(let m=0;m<8;m++)d.join(u,u+1+(m+1)%8,u+1+m)}function fy(i,t,e,n){const s=le(t,0,-n);qe(i.gold,[t,s],e*.035,Yn,4),xo(i,s,e*1.34,e*.29),ec(i,s,e*1.12),nt(i.gold,s,[[e*.18,.38*e],[e*.29,e*.36],[e*.42,0]],_t,6),nt(i.gold,s,[[-e*.41,.01],[-e*.29,e*.33],[-e*.19,e*.32]],_t,6)}const py=H(43,69*1.42,-35).normalize();function Pd(i,t,e){const n=py;i.illuminate(t,(s,o,a,r)=>{let c=0;for(const h of e){const d=h.x-s,f=(h.y-o)*1.42,u=h.z-a,m=d*n.x+f*n.y+u*n.z;if(m<-.82*h.r||m>5*h.r)continue;const g=1.15*h.r+.074*m,v=d*d+f*f+u*u-m*m;if(v>=g*g)continue;const p=1-v/(g*g);c+=p*p*Math.min(1,.48+.575*m/h.r)}const l=Math.exp(-.86*c);r.setRGB(.43+1.06*l,.57+.72*l,.755+.285*l)})}function my(i,t,e,n,s,o,a,r=!1){const c=Qe(s),l=[],h=i.grove.count,d=t.grove.count,f=o?ji(16747952,16768987,c(.21,.81)):ji(6667163,12113042,c(.15,.92)),u=r?a?9924231:8740178:a?13811152:11838109,m=r?i.far:i.at("bark"),g=r?i.far:t.at("bark");for(let x=0;x<11;x++){const w=(x+c(0,.57))*rt/11,S=w+c(-.81,.81),A=c(1.89,2.63),T=c(2.64,3.71);if(r)continue;const b=Ns([ut(e,w,n*.32,n*1.87),ut(e,w,n*.65,n*.51),ut(e,w,n*1.51,0),ut(e,S,n*A,-.072),ut(e,S+.35,n*T,-.134)],8);qe(g,b,[.21,.238,.29,.31,.223,.14,.108,.052,.024].map(M=>M*n),u,6,.73)}const v=Math.atan2(e.x,e.z)+c(-.77,.77),p=Ns([le(e,0,-.18),ut(e,v,.39*n,2.18*n),ut(e,v-.16,.52*n,3.31*n),ut(e,v+1.06,.41*n,4.72*n),ut(e,v+2.33,1.31*n,6.33*n),ut(e,v+1.51,.9*n,8.33*n),ut(e,v+1.29,1.48*n,10.21*n)],18),y=p.map((x,w)=>n*(w===0?1.31:w>14?.173-(w-15)*.035:.891-.046*w+.043*kt(w)));if(r){const x=[0,4,6,10,13,16,18];qe(m,x.map(w=>p[w]),x.map(w=>y[w]),u,7)}else qe(m,p,y,u,a?24:16,.49,void 0,.166);if(a&&!r)for(let x=0;x<2;x++){const w=Array.from({length:51},(S,A)=>{const T=1+A*.16,b=Math.floor(T),M=pc(p[b],p[b+1],T-b);return ut(M,A*.35+x*.49,y[b]*1.065)});qe(t.gold,w,.038,_t,5)}const _=a?14:9;for(let x=0;x<_;x++){const w=v+x*2.4+c(-.21,.24),S=1-x/_,A=(a?8.73:6.72)*n*(.43+.68*S)*c(.87,1.12),T=p[Math.round(5+x/_*9)],b=c(-.67,.67),M=Ns([T,ut(T,w+b*.68,A*.21,n*c(.76,1.43)),ut(T,w+b*.37,A*.54,n*c(1.13,2.67)),ut(T,w,A*.78,n*c(2.24,3.43)),ut(T,w+b*.27,A*.96,n*c(3.13,4.37))],9),E=n*(.149+.236*S);r?qe(m,[T,M[3],M[6],M[9]],[E,E*.75,E*.42,E*.09],u,4):qe(m,M,[1.04,.98,.84,.67,.54,.55,.41,.26,.16,.06].map(R=>R*E),u,7,.65);for(let R=0;R<4;R++){const L=M[2+2*R],D=R%2===0?-1:1,N=w+D*c(.51,1.28),B=c(1.1,2.61)*n,G=ut(L,N,B,c(1.4,2.86)*n),k=Ns([L,ut(L,N+.25*D,B*.43,n*.69),ut(L,N-.15*D,B*.82,n*1.06),G],5);r?qe(m,[L,G],[E*.43,E*.074],u,3):qe(m,k,[.45,.41,.32,.21,.12,.042].map(Y=>Y*E),u,5,.78);const j=n*c(1.47,2.4);if(l.push({x:G.x,y:G.y,z:G.z,r:j}),Cd(i,t,G,j,o,f,c,r),a||R===2){const Y=ut(k[2],N-.81*D,B*.74,c(.53,1.78)*n);r||qe(g,[k[2],pc(k[3],Y),Y],[.13,.09,.014].map(q=>q*E),u,5,.66),l.push({x:Y.x,y:Y.y,z:Y.z,r:j*.79}),Cd(i,t,Y,j*.79,o,kn(f,.87),c,r)}if(o&&R===3&&x%2===1){const Y=n*c(1.38,3.88);r||fy(t,L,a?.93:.46,Y)}if((a||!o)&&x%2===0&&R===2){const Y=n*c(3.69,5.91);r||Gr(t.grove,le(G,0,.38*n),n*2.2,Y,w,13033896)}}}Pd(i.grove,h,l),i!==t&&Pd(t.grove,d,l)}function hf(i,t,e,n=!1){const{r:s}=Nt[e],{pillars:o}=Zn[e],a=Qe(60498+e);for(let r=0;r<s*.95;r++){const c=r*rt/(s*.95)+a(-.07,.07);if(e<=1&&rf(kt(c))<.29)continue;const l=a(1.6,5.21),h=ai(c,s+.21,.051);Gr(i.grove,h,a(1.28,4.48),l,c,kn(12245678,a(.8,1.21)));const d=a(.81,2.6);n||Gr(t.grove,ut(h,c+1.59,.7,.014),d,l*.72,c,9617357);for(let f=0;f<4;f++){const u=a(.28,.69);n||Ui(t.grove,ut(h,c+1.56,f*.39-.75),.93,u,2,10674095,c,.24)}}n||o.forEach(([r,c,l,h,d],f)=>{const u=Math.atan2(-r,-c),m=H(r,h,c);if(d===0)for(let g=0;g<5;g++){const v=u+g*rt/5;Gr(i.grove,ut(m,v,l*.585,l*.184),l*1.24,h*a(.51,.91),v,11455655),Ui(t.grove,ut(m,v,l*.27),l*1.12,l*.73,2,13950366,v,.18)}d===1&&f%2===1&&Gr(t.grove,ut(m,u+.56,l*1.16,.062),l*1.83,h*.467,u+.56,10931646);for(let g=0;g<13;g++){const v=u+g*2.399,p=ut(H(r,.016,c),v,l*a(.96,1.36));Ui(t.grove,p,a(.35,.64),a(.16,.37),g%4===0?3:2,13952696,v,.22)}})}function df(i,t,e,n){Zn[i].trees.forEach(([s,o,a],r)=>{const c=i===0?r===0:i===1?r===1:i===2||i===3&&r===0||i===5&&r===0;my(t,e,H(s,0,o),a,9e3+i*21+r*1001,c,i===2&&r===0,n)})}function gy(i,t){const e=Qe(1418+i*321),n=Nt[i].r-.49,{beds:s,pools:o,trees:a}=Zn[i];for(const[r,c,l]of s){const h=H(r,.04,c);for(let d=0;d<l*12;d++){const f=d*2.4+e(-.24,.24),u=ut(h,f,l*e(.89,1.026),e(-.018,.001));if($i(u.x,u.z)>n)continue;const m=e(.122,.321),g=e(.27,.67),v=e(.34,1.176),p=kn(10207870,e(.71,1.12));Ui(t.grove,u,g,m,2,p,f+e(-.57,.57),v),d%3===1&&Ui(t.grove,u,e(.29,.46),m*1.17,3,16767666,f+.43,v*.47)}}for(const[r,c,l]of a)for(let h=0;h<48*l;h++){const d=ut(H(r,.021,c),e(0,rt),e(2.7,10.35)*l);for(let f=0;f<6;f++){const u=ut(d,e(0,rt),e(.16,1.32),e(-.003,.023));if($i(u.x,u.z)>n||o.some(([y,_,x])=>$i(u.x-y,u.z-_)<x))continue;const m=Fe(u,e(0,rt)),g=e(.025,.056),v=e(.011,.029),p=ji(16364997,16773865,e());t.far.quad(m.p(0,0,g),m.p(v,0,.29*g),m.p(0,.005,-g),m.p(-v,.008,.17*g),p)}}}function vy(i,t,e){const n=Qe(904+i*94481);uy(t,e,i,n),df(i,t,e,!1),gy(i,e),hf(t,e,i)}function yy(i,t){const e=Qe(9e3+i),n=[16756916,11656703,16764566,13343999,16511189];for(const[s,o,a]of Zn[i].beds)for(let r=0;r<a*6.31;r++){const c=r*2.4,l=a*e(.34,.97),h=ut(H(s,0,o),c,l),d=r%3===0?11190660:n[(i+r)%5];Ui(t.grove,h,e(.74,1.18),e(.36,.751),r%3===0?2:r%3===1?3:4,d,c,.09)}hf(t,t,i,!0),df(i,t,t,!0)}function xy(i,t){const{pillars:e,arches:n}=Zn[i],s=t.far;for(const[o,a,r,c,l]of e){const h=H(o,0,a);if(l===0){nt(s,h,[[0,r],[1.26*r,r*.789],[c,.52*r],[c,0]],_e,6);continue}if(nt(s,h,[[0,r],[1.12*r,r*.79],[r*1.8,r*.62],[c-1.77*r,r*.53],[c-.55*r,r],[c,r],[c,0]],_e,6),l>=2){const d=l===3?c*.76:c*.38;nt(s,h,[[c,.73*r],[c+d*.31,1.68*r],[c+d*.43,.91*r],[c+d*.82,.16*r]],wr,6),nt(s,h,[[c+d*.76,.32*r],[c+d,0]],_t,5)}l===1&&nt(s,h,[[c,.45*r],[c+1.79*r,0]],5555942,5)}for(const[o,a,r,c]of n){const[l,h,d,f]=e[o],[u,m,g,v]=e[a],p=H(l,f,h),y=H(u,v,m),_=D0(p,y),x=p.distanceTo(y)*.5,w=.634*(d+g),S=(T,b,M)=>{const E=hn*T/12;return _.p((x+b*w)*ue(E),(r+w*b)*(.8*kt(E)+.2*(1-Math.abs(ue(E)))),M*.705*w)};for(let T=0;T<12;T++){const b=S(T,-.41,1),M=S(T,.89,1),E=S(T+1,.89,1),R=S(T+1,-.41,1),L=S(T,-.41,-1),D=S(T,.89,-1),N=S(T+1,.89,-1),B=S(T+1,-.41,-1);s.quad(b,M,E,R,xs),s.quad(B,N,D,L,xs),s.quad(b,R,B,L,12619847),s.quad(M,D,N,E,xs)}const A=_.p(0,r);if(nt(s,A,[[-w*.41,w*.31],[w*.87,w*.694],[w*1.32,0]],_t,5),nt(s,A,[[w,0],[w*1.53,w*.31],[w*2.56,0]],7068409,5),c){const T=Ki(w*1.28,x*.324)*.5,b=Ki(c===1?r*.87:r*1.11,x*1.15);for(const M of[-x,x]){const E=_.shift(M,-.26*w,w*1.16);t.at("cloth").quad(E.p(-T,-b),E.p(T,-b),E.p(T,0),E.p(-T,0),16777215,1,1,1)}}}yy(i,t)}function _y(i,t){const{r:e}=Nt[i];I0(t,H(0,-.58,0),e*.986,e*1.36,Qe(12360+i),!1,7571110),lf(i,t);for(const[n,s,o]of Zn[i].pools)nt(t.far,H(n,0,s),[[.04,o],[.04,0]],7525337,12);i===3&&$r(t,H(19.9,0,1.35),5.56,32,hn*.48,1907)}function My(i,t){const e=new Ce(H(0,12.5,i===5?-20:-8),H(1),H(0,0,1),H(0,-1));nt(t.far,e,[[0,6.96],[0,6.68],[0,6.96]],_t,28);const n=e.o;i===5?(nt(t.far,n,[[-3,0],[-3,3.46],[-2.76,3.46]],_t,9),nt(t.far,n,[[-2.77,3.34],[-1,2.23],[1.83,1.78],[2.65,.42]],wr,9),nt(t.far,n,[[2.21,1.64],[3.01,.55],[12.4,.35]],_t,6)):(nt(t.far,n,[[-3.22,0],[-1.14,1.28],[1.33,1.24],[3.27,0]],kn(7855867,2.43),6),nt(t.far,e,[[0,4.42],[0,4.29],[0,4.42]],_t,22))}class by{root=new re;wheels=[];paint;ground;air;fauna;horizon;disposed=!1;assembled=!1;districts=[];ready;constructor(t,e=!1){this.ready=this.build(t,e)}async build(t,e){const n=()=>new Promise(s=>setTimeout(s,0));if(e&&await n(),!this.disposed){for(const s of this.parts())if(e&&await n(),this.disposed)return;e&&(await this.paint.ready,this.disposed)||(t.add(this.root),this.assembled=!0,e||await this.paint.ready)}}sampleMask(t){this.paint?.sampleMask(t)}*parts(){this.paint=new dy,yield,this.ground=new j4,this.paint.maps.push(this.ground.mask),yield,this.air=new q4(this.root,this.paint.material.fall.map),this.fauna=new $4(this.root);for(const t of["paver","soil","dial"])this.ground.paint(this.paint.material[t],t==="soil");this.horizon=new V4(this.root,this.paint),yield*this.horizon.parts();for(let t=0;t<Nt.length;t++){const{x:e,y:n,z:s,name:o}=Nt[t],a=new re,r=new re,c=new re,l=new re,h=new re,d=new re,f=new re;if(a.name=o,a.position.set(e,n,s),a.add(r,c,l,h,d,f),this.root.add(a),this.districts.push({p:a.position,basic:r,trim:c,far:l,coast:h,simple:d,floor:f}),t===4||t===5){const p=new I4(r,this.paint,t===5);p.root.position.set(0,t===5?12.5:12.7,t===5?-20:-8),this.wheels.push(p)}const u=new On,m=new On;if(k4(t,u,m),yield,P4(t,u,m),yield,vy(t,u,m),yield,!t){const p=new re;p.position.z=-s,a.add(p);const y=new On,_=new On;O4(y,_),y.mount(p,this.paint),_.mount(p,this.paint),this.ground.bind(p,-1)}const g=new On;xy(t,g),t>=4&&My(t,g),g.mount(l,this.paint,!1),l.visible=!1;const v=new On(!0);_y(t,v),v.mount(d,this.paint,!1),d.visible=!1,yield,u.mount(r,this.paint),this.ground.bind(r,t),m.mount(c,this.paint);for(const p of r.children.slice())["paver","soil","dial"].includes(p.name)?f.add(p):["basalt","fall","water","far"].includes(p.name)&&h.add(p);yield}}update(t,e,n,s,o,a){if(this.assembled){this.paint.clock.value=e,this.ground.strength.value=s==="low"?.93:.19,this.air.update(e,s,o),this.fauna.update(e,s),this.horizon.update(n,s);for(const r of this.wheels)r.update(e,o,a);this.districts.forEach(({p:r,trim:c,basic:l,far:h,coast:d,simple:f,floor:u},m)=>{const g=n.position.distanceTo(r)-Nt[m].r;c.visible=g<(s==="high"?35:s==="medium"?24:10),l.visible=g<(s==="high"?68:s==="medium"?49:23),h.visible=!l.visible,d.visible=g<(s==="high"?171:s==="medium"?104:47),f.visible=!d.visible,u.visible=n.position.y+.05>=r.y})}}dispose(){this.disposed||(this.disposed=!0,this.assembled=!1,this.root.removeFromParent(),this.root.traverse(t=>{t instanceof ae&&t.geometry.dispose()}),this.air?.dispose(),this.fauna?.dispose(),this.paint?.dispose(),this.root.clear(),this.wheels.length=this.districts.length=0,this.horizon?.clear())}}function wy(){const i=document.createElement("canvas");i.width=i.height=1024;const t=i.getContext("2d");t.translate(512,512),t.strokeStyle=t.fillStyle="#fff",t.lineJoin="round";const e=Math.PI*2,n=(r,c,l,h,d=0,f=e)=>{t.lineWidth=h,t.beginPath(),t.arc(r,c,l,d,f),t.stroke()},s=(r,c,l=!1)=>{t.lineWidth=c,t.beginPath();for(let h=0;h<r.length;h+=2)t.lineTo(r[h],r[h+1]);l?t.fill():t.stroke()},o=(r,c,l,h=.22)=>{s([0,r-l,c*h,r-c*h,c,r,c*h,r+c*h,0,r+l,-c*h,r+c*h,-c,r,-c*h,r-c*h],1,!0)};n(0,0,480,5),n(0,0,466,2.7),n(0,0,404,4),n(0,0,392,2.3),n(0,0,315,4),n(0,0,302,2),n(0,0,194,3.3);for(let r=0;r<4;r++)t.save(),t.rotate(r*e/4),n(0,-219,137,3.8,.32,Math.PI-.32),n(0,-216,126,2.25,.51,Math.PI-.51),s([0,-487,39,-405,0,-337,-39,-405,0,-487],5),s([0,-410,0,-154,68,-85,0,-108,-68,-85,0,-154],3.8),s([-263,-203,0,-346,263,-203],4),o(-409,29,55),o(-289,25,51),n(0,-381,82,2.5,.32,Math.PI-.32),t.rotate(e/8),s([0,-417,19,-369,0,-306,-19,-369,0,-417],3.4),o(-369,16,37),s([-86,-193,0,-326,86,-193,0,-249,-86,-193],4),n(0,-289,17,3),o(-289,12,19),n(0,-158,76,3.5,.66,Math.PI-.66),t.restore();for(let r=0;r<64;r++){if(t.save(),t.rotate(r*e/64),r%16!==0){const c=8+r*71%15,l=13+r%5;s([-10,-453,-10,-414,c-7,-424,c-7,-452,-10,-453],3.8),s([-10,-452,c-7,-424,-12,-424],2.5),r%4===0&&s([-l,-442,11,-446,19,-431],3.1),r%3===1&&n(0,-412,4,2.5)}t.rotate(e/128),s([0,-467,0,r%4?-458:-450],3.5),r%8!==0&&n(0,-332,r%2?2:4,2.5),t.restore()}o(0,104,163,.24),t.rotate(e/8),o(0,84,84,.13);const a=new oa(i);return a.name="Twelve lunar orbit · seal",a.anisotropy=4,a.minFilter=1008,a.magFilter=1006,a}const O={ice:[.043,.5,1.7],frost:[.19,1.04,1.88],white:[2.19,2.43,2.42],sapphire:[.012,.163,.93],gold:[1.72,.65,.118],honey:[2.47,1.54,.535],rose:[1.58,.134,.395],petal:[1.8,.317,.836],violet:[.553,.07,1.48],plum:[.179,.022,.52],lilac:[1.31,.49,1.98],jade:[.039,1.38,.73],spring:[.38,2.08,1.29],red:[1.6,.044,.034],fire:[2.15,.166,.032],cloud:[.66,.78,.89],shadow:[.016,.014,.037]},{sin:Qs,cos:to,min:Tl,max:Ld}=Math,Sy=new I(1,0,0),Ey=new I(0,1,0),Ri=13,Va=2304,Ty=`
  attribute vec4 fx;
  attribute vec4 tint;
  varying vec2 vUv;
  varying vec4 vData;
  varying vec4 vTint;
  void main(){
    vUv=uv;
    vData=fx;
    vTint=tint;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`,Ay=`
  varying vec2 vUv;
  varying vec4 vData;
  varying vec4 vTint;
  uniform sampler2D uSeal;
  float sat(float x){return clamp(x,0.,1.);}
  float fold(float x){return 1.-abs(fract(x)*2.-1.);}
  float line(float d,float r,float aa){return 1.-smoothstep(max(0.,r-aa),r+aa,abs(d));}
  void main(){
    vec2 p=vUv*2.-1.;
    float kind=vData.x;
    float u=vData.y;
    float l=vData.z;
    float w=vData.w;
    float r=length(p);
    vec3 rgb=vTint.rgb;
    float a=vTint.a;
    if(kind<.5){
      // Hovering contact shadow.
      float m=sat(1.-r*r);
      a*=m*m;
    } else if(kind<1.5){
      float ink=texture2D(uSeal,vUv).a;
      float aa=min(.02,fwidth(r));
      float rim=line(r-.938,.025,aa);
      float plate=(1.-smoothstep(.931,.969,r))*(.277+.266*smoothstep(.32,.78,r));
      float glyph=sat((ink-.05)*1.43);
      vec3 bed=vec3(.008,.012,.044)+rgb*.021;
      rgb=mix(bed,rgb*.94+vec3(.072,.052,.037),glyph);
      a*=sat(plate+ink*1.23+rim*.34);
    } else if(kind<2.5){
      // Shockfront, with a narrow bright lip and a long soft falloff.
      float d=r-.893;
      float aa=min(.04,fwidth(r));
      float core=line(d,l,aa);
      float haze=1.-smoothstep(.0,max(.002,w),abs(d));
      float lip=line(d,l*.51,aa);
      a*=sat(core*1.11+.57*haze*haze);
      rgb=mix(rgb*.068,rgb*.311,core);
      rgb+=lip*(rgb*3.12+vec3(.135,.113,.089));
    } else if(kind<3.5){
      // Soft flares with a colored rim. Stretched aspect ratios become streaks.
      float m=sat(1.-r);
      float bloom=m*m*(.22+m*.88);
      float core=1.-smoothstep(0.,l,r);
      a*=sat(bloom*.98+core*u);
      rgb=mix(rgb,rgb*1.38+vec3(.61,.53,.49),core*u);
    } else if(kind<4.5){
      vec2 q=abs(p);
      float k=q.x+q.y+q.x*q.y*l;
      float core=1.-smoothstep(.045,.94,k);
      float glow=1.-smoothstep(.04,.91,r);
      a*=sat(core*1.81+.29*glow*glow);
      rgb+=sat(1.-k*1.44)*vec3(.93,.86,.78);
    } else if(kind<5.5){
      // A light column is wide at its foot, tapering out of the scene.
      float core=1.-smoothstep(.0,l,abs(p.x));
      float width=1.-smoothstep(.0,1.,abs(p.x));
      float fall=pow(sat(1.-vUv.y),w);
      a*=sat(core*.88+width*width*.81)*fall;
      rgb=rgb*(.34+core*.88)+core*vec3(.41,.37,.36);
    } else if(kind<6.5){
      // Arc-length interpolated trail. The leading edge and outer hairline
      // are drawn on the same ribbon as the inner translucent wash.
      float blade=p.y-.28;
      float aa=min(.094,fwidth(blade));
      float core=line(blade,.052,aa);
      float haze=1.-smoothstep(.0,.717,abs(blade));
      float body=smoothstep(-1.,.19,p.y)*(1.-smoothstep(.42,.777,p.y));
      float fine=line(blade-.393,.014,aa);
      float fiber=pow(fold(11.*p.y+vUv.x*u),7.);
      float edge=smoothstep(.0,.18,vUv.x)*(1.-smoothstep(.894,1.,vUv.x));
      float flow=mix(1.,vUv.x,l);
      a*=edge*flow*sat(.547*body+core*.93+haze*haze*.62+fine*.91+.21*fiber*body);
      rgb=mix(rgb*.083,rgb*1.24+vec3(.81,.72,.57),sat(core+.37*haze*haze+fine*.62));
    } else if(kind<7.5){
      float q=abs(p.y);
      float core=1.-smoothstep(.0,.23,q);
      float fall=(1.-smoothstep(.0,1.,q));
      a*=sat(core*.74+fall*fall*.51)*smoothstep(.0,.139,vUv.x)*(1.-smoothstep(.784,1.,vUv.x));
      rgb+=core*vec3(.39,.37,.26);
    } else if(kind>13.5) {
      // Air currents turning inside the next hoop. Color and motion stay
      // readable against either the bright cloud layer or the shaded cliffs.
      float d=r*1.28;
      float angle=atan(p.x,p.y+1.e-7);
      float aa=clamp(fwidth(d),.001,.039);
      float pulse=sin(4.08*u)*.5+.5;
      float mist=1.-smoothstep(.0,.235,abs(d-.974));
      float crest=fract((angle+1.024*u)*.63661977+.592);
      float fall=smoothstep(.0,.13,crest)*(1.-smoothstep(.45,.93,crest));
      float stream=line(d-.977+.119*crest*crest,.008+.019*fall,aa)*fall;
      float sub=line(d-.932+.178*crest*crest,.009,aa)*fall;
      float rim=line(d-.987,.021,aa);
      float outside=line(d-1.131-.012*pulse,.009,aa);
      float spokes=smoothstep(.72,.978,fold(angle*1.27323954-u*.319));
      float ticks=line(d-1.143,.017,aa)*spokes;
      float gleam=sat(rim+stream+sub);
      rgb=mix(vec3(.002,.061,.226),vec3(.021,.574,1.57),mist);
      rgb+=gleam*vec3(.293,1.273,1.267)+vec3(2.74,1.606,.221)*(outside+ticks);
      a*=sat(.566*mist*mist+.97*gleam+.619*outside+.989*ticks);
    } else if(kind>12.5) {
      float angle=atan(p.x,p.y+1.e-7);
      float turn=angle+u;
      float aa=min(.031,fwidth(r));
      float blade=pow(.5+.5*cos(turn*4.),2.);
      float reach=.743+.145*blade;
      float body=1.-smoothstep(.01,.096,abs(r-reach));
      float scroll=pow(fold((turn-.13)*3.81971863),8.);
      float edge=line(r-reach,.005+blade*.009,aa);
      float trace=line(r-reach-.036,.005,aa)*blade;
      float crown=line(r-.84,.072,aa)*scroll*blade;
      float border=line(r-.922,.007,aa)*smoothstep(.07,.36,blade);
      float dash=smoothstep(.66,.81,fold((angle-.3*u)*11.4591559));
      float filigree=line(r-.937,.014,aa)*dash;
      float accent=sat(edge+trace+crown+border+filigree);
      rgb=mix(rgb*.27,rgb*1.28+vec3(.25,.12,.29),accent);
      a*=sat(.255*body+accent+.097*smoothstep(.45,.838,r)*(1.-smoothstep(.882,.926,r)));
    } else if(kind>11.5) {
      float arc=atan(p.x,-p.y)/6.2831853;
      float angle=fract(arc+1.);
      float aa=min(.031,fwidth(r));
      float band=line(r-.927,.028,aa);
      float glow=1.-smoothstep(.0,.068,abs(r-.927));
      float advance=step(angle,u);
      rgb=mix(rgb*.033,rgb*1.68+vec3(.227,.139,.046),advance);
      a*=sat(band+.36*glow)*(.79+.21*advance);
    } else {
      // Enemy glyphs use the same radius and aperture as the hit test. The
      // strip of light reaches the boundary exactly as the attack resolves.
      bool beam=kind>9.5 && kind<10.5;
      bool cone=kind>8.5 && kind<9.5;
      bool annulus=kind>10.5;
      float inner=annulus?l:0.;
      float angle=atan(p.x,p.y+1.e-6);
      float d=1.-r;
      float f=(r-inner)/max(.001,1.-inner);
      float ticks=angle*12.7323954;
      if (beam){
        d=min((1.-abs(p.x))*l,1.-abs(p.y));
        f=vUv.y;
        ticks=vUv.y*17.;
      } else if(cone){
        d=min(d,(l-abs(angle))*r);
      } else if(annulus){
        d=min(d,r-inner);
      }
      float aa=clamp(fwidth(d),.00038,.048);
      float frontDist=f-u;
      float band=line(d-w*.58,w*.42,aa);
      float guard=line(d-w*1.71,w*.11,aa);
      float extent=smoothstep(-aa,aa,d);
      float flash=smoothstep(.79,.999,u);
      float dial=line(d-2.91*w,1.06*w,aa)*smoothstep(.67,.92,fold(ticks));
      float front=line(frontDist,w*.65,aa);
      float filled=smoothstep(-.018,.013,-frontDist);
      float nearEdge=1.-smoothstep(.0,w*7.,d);
      float hatch=smoothstep(.82,.987,fold((p.x+p.y)*8.7))*.064;
      vec3 base=vec3(.217,.003,.012);
      vec3 warn=vec3(1.69,.018,.005);
      float intensity=band+.79*front+guard*.72+dial*.93;
      float rim=line(d-w*1.08,w*.15,aa);
      rgb=mix(base,warn,sat(.32*filled+.11*nearEdge+.64*intensity+.28*flash));
      rgb+=vec3(1.63,.457,.037)*sat(front*.57+guard*.91+rim*.96+dial*.82+flash*.44*intensity);
      a*=extent*sat(.431+.19*filled+.173*nearEdge+.86*intensity+flash*.19+hatch);
    }
    if(a<.003)discard;
    gl_FragColor=vec4(rgb,a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;class Ry{mesh;count=0;texture=wy();data=new Float32Array(Ri*4*Va);stream=new Mu(this.data,Ri).setUsage(35048);right=new I;up=new I;view=new I;a=new I;b=new I;c=new I;constructor(t){const e=new Me;e.setAttribute("position",new Vi(this.stream,3,0)),e.setAttribute("uv",new Vi(this.stream,2,3)),e.setAttribute("fx",new Vi(this.stream,4,5)),e.setAttribute("tint",new Vi(this.stream,4,9));const n=[];for(let s=0;s<Va;s++){const o=s*4;n.push(o,o+1,o+2,o+2,o+3,o)}e.setIndex(n),e.setDrawRange(0,0),this.mesh=new ae(e,new un({uniforms:{uSeal:{value:this.texture}},vertexShader:Ty,fragmentShader:Ay,transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0})),this.mesh.name="Starlight · ink",this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,t.add(this.mesh)}start(t){this.count=0,this.right.copy(Sy).applyQuaternion(t.quaternion),this.up.copy(Ey).applyQuaternion(t.quaternion),this.view.crossVectors(this.right,this.up)}point(t,e,n,s,o,a,r,c,l,h,d,f){let u=t;const m=this.data;m[u++]=e,m[u++]=n,m[u++]=s,m[u++]=o,m[u++]=a,m[u++]=r,m[u++]=c,m[u++]=l,m[u++]=h,m[u++]=d[0],m[u++]=d[1],m[u++]=d[2],m[u]=f}quad(t,e,n,s,o,a,r=0,c=0,l=0){if(this.count>=Va||a<.005)return;const h=this.count++*Ri*4;this.point(h,e.x-n.x-s.x,e.y-n.y-s.y,e.z-n.z-s.z,0,0,t,r,c,l,o,a),this.point(h+Ri,e.x+n.x-s.x,e.y+n.y-s.y,e.z+n.z-s.z,1,0,t,r,c,l,o,a),this.point(h+Ri*2,e.x+n.x+s.x,e.y+n.y+s.y,e.z+n.z+s.z,1,1,t,r,c,l,o,a),this.point(h+Ri*3,e.x-n.x+s.x,e.y-n.y+s.y,e.z-n.z+s.z,0,1,t,r,c,l,o,a)}finish(){this.mesh.visible=this.count>0,this.mesh.geometry.setDrawRange(0,this.count*6),this.stream.clearUpdateRanges(),this.count>0&&(this.stream.addUpdateRange(0,this.count*4*Ri),this.stream.needsUpdate=!0)}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.texture.dispose()}shadow(t,e,n){this.quad(0,t,this.a.set(e,0,0),this.b.set(0,0,e),O.shadow,n)}seal(t,e,n,s,o=0,a){const r=to(o)*e,c=Qs(o)*e;if(a===void 0)this.quad(1,t,this.a.set(r,0,-c),this.b.set(c,0,r),n,s);else{const l=to(a),h=-Qs(a);this.quad(1,t,this.a.set(r*l,c,r*h),this.b.set(-c*l,r,-c*h),n,s)}}wave(t,e,n,s,o=.035,a){if(e<=.001)return;const r=e/.893,c=a===void 0?this.a.set(r,0,0):this.a.set(to(a)*r,0,-Qs(a)*r),l=a===void 0?this.b.set(0,0,r):this.b.set(0,r,0);this.quad(2,t,c,l,n,s,0,Tl(.058,o/r),Tl(.145,o*5/r))}glow(t,e,n,s,o=.35,a=1){this.quad(3,t,this.a.copy(this.right).multiplyScalar(e*a),this.b.copy(this.up).multiplyScalar(e),n,s,o,.235)}spark(t,e,n,s,o=0,a=.67,r=9){const c=to(o)*e,l=Qs(o)*e,h=this.a.copy(this.right).multiplyScalar(c*a).addScaledVector(this.up,l*a),d=this.b.copy(this.right).multiplyScalar(-l).addScaledVector(this.up,c);this.quad(4,t,h,d,n,s,0,r)}pillar(t,e,n,s,o,a=.178,r=.8){const c=this.a.copy(this.right).multiplyScalar(e),l=this.b.set(0,n/2,0);this.quad(5,this.c.copy(t).add(l),c,l,s,o,0,a,r)}trace(t,e,n,s,o){if(o<.005||n<1e-4)return;const a=this.a.subVectors(e,t).multiplyScalar(.5),r=this.b.crossVectors(this.view,a).normalize().multiplyScalar(n);this.quad(7,this.c.copy(t).add(a),a,r,s,o)}segment(t,e,n,s,o,a,r,c,l=.58,h=0){if(this.count>=Va||c<.005)return;const d=this.count++*Ri*4;this.point(d,t.x,t.y,t.z,o,0,6,h,l,0,r,c),this.point(d+Ri,e.x,e.y,e.z,a,0,6,h,l,0,r,c),this.point(d+Ri*2,n.x,n.y,n.z,a,1,6,h,l,0,r,c),this.point(d+Ri*3,s.x,s.y,s.z,o,1,6,h,l,0,r,c)}ward(t,e,n,s,o,a){const r=this.a.set(to(o)*e,0,-Qs(o)*e);this.quad(13,t,r,this.b.set(0,e,0),n,s,a)}current(t,e,n,s){const o=e*1.28,a=this.a.set(to(n)*o,0,-Qs(n)*o);this.quad(14,t,a,this.b.set(0,o,0),O.frost,.989,s)}dial(t,e,n,s,o){this.quad(12,t,this.a.set(e,0,0),this.b.set(0,0,e),n,s,o)}warning(t){const{pos:e,yaw:n,radius:s,width:o,angle:a,shape:r,progress:c}=t,l=Qs(n),h=to(n),d=r==="beam",f=d?o/2:s,u=d?s/2:s,m=r==="circle"?8:r==="cone"?9:d?10:11,g=this.c.copy(e);g.y+=.065,d&&(g.x+=l*u,g.z+=h*u);const v=this.a.set(f*h,0,-l*f),p=this.b.set(u*l,0,u*h),y=d?f/u:r==="ring"?Ld(0,1-o/s):a/2;this.quad(m,g,v,p,O.fire,.994,c,y,Ld(.013,Tl(.062,.124/u)))}}function we(i,t,e,n=0){const s=new Ht(i);return[s.r,s.g,s.b,t,e,n]}const Ie={pearl:we(14078674,.37,.26),milk:we(16775403,.28,.2),pewter:we(8688045,.58,.3),tarnish:we(7948073,.78,.37),gold:we(14065748,.84,.26),gilt:we(16768920,.74,.22,.028),sable:we(1118247,.25,.46),indigo:we(2564170,.48,.31),steel:we(4800612,.67,.29),silk:we(3416674,.1,.62),night:we(1971003,.08,.65),ruby:we(12722792,.3,.23,.4),amethyst:we(3347600,.53,.19,.43),iris:we(8986601,.31,.16,1.15),soul:we(15426047,.28,.25,2.1),spark:we(16765695,.19,.22,3.7),ember:we(16755285,.34,.25,1.7),dawn:we(16773578,.32,.26,1.46),aqua:we(4450815,.18,.16,.86),azure:we(2192330,.32,.2,.5)},Je=Math.PI*2,{pearl:co,pewter:lo,gold:_n,gilt:mi,sable:zi,indigo:Ds,steel:Al,milk:t0,tarnish:An}=Ie,Dd={ivory:[[-1,-.27,An],[-.94,.11,mi],[-.81,.29,_n],[-.76,.19,An],[-.72,.34,co,.65],[-.16,.91,co],[0,1.1,t0],[.16,.91,co],[.72,.34,co,.68],[.76,.19,An],[.81,.29,_n],[.94,.11,mi],[1,-.27,An],[0,-.89,lo],[-1,-.27,An]],midnight:[[-1,-.18,An],[-.94,.13,mi],[-.8,.35,_n],[-.74,.23,zi],[-.26,.9,Ds],[0,1.15,Al],[.26,.9,Ds],[.74,.23,zi],[.8,.35,_n],[.94,.13,mi],[1,-.18,An],[0,-.89,zi],[-1,-.18,An]],plume:[[-1,-.1,An],[-.88,.21,mi],[-.78,.18,lo,.58],[-.28,.67,co],[-.12,.85,lo],[0,1.16,mi],[.061,.79,lo],[.174,.67,t0],[.86,.21,co],[1,-.1,lo],[0,-.55,lo],[-1,-.1,An]],quill:[[-1,0,_n],[-.77,.32,Ds],[-.08,.83,Al],[0,1.06,_n],[.078,.83,Ds],[.8,.21,Ds],[1,0,zi],[0,-.6,zi],[-1,0,_n]],jet:[[-1,0,zi],[-.15,.96,Ds],[0,1.12,Al],[.8,.42,Ds],[1,0,zi],[0,-.8,zi],[-1,0,zi]],gold:[[-1,0,An],[-.75,.39,_n],[-.05,1,mi],[.1,.92,_n],[1,0,An],[0,-.8,_n],[-1,0,An]],scroll:[[-1,0,An],[-.13,1,mi],[1,0,_n],[0,-.85,_n],[-1,0,An]],silk:[[-1,0,mi],[-.92,.12,_n],[-.88,.11,Ie.sable],[-.74,.44,Ie.silk],[-.48,-.8,Ie.night],[-.11,-.2,Ie.silk],[.17,.89,Ie.silk],[.55,.16,Ie.night],[.85,.87,Ie.silk],[.89,.8,zi],[.94,.74,_n],[1,.69,mi]],flare:[[-1,0,Ie.amethyst],[-.72,.43,Ie.iris],[-.15,.84,Ie.soul],[0,1,Ie.spark],[.26,.79,Ie.soul],[1,0,Ie.amethyst],[0,-.95,Ie.iris],[-1,0,Ie.amethyst]]},Cy=new Map([[co,we(4469359,.58,.29)],[t0,we(9799356,.49,.22)],[lo,we(2168385,.67,.32)],[_n,we(14192227,.72,.28)],[mi,we(16767645,.73,.26)],[Ds,we(3019582,.54,.36)],[Ie.amethyst,we(11736162,.42,.18,.62)],[Ie.iris,we(15411324,.27,.24,1.21)],[Ie.soul,we(16748187,.18,.18,2.09)]]),Fr=i=>new I(...i),Id=[0,0,1];function Py(i,t){const e=(i.length-1)*t,n=i.length-1,s=Math.min(n-1,Math.floor(e)),o=i[Math.max(0,s-1)],a=i[s],r=i[s+1],c=i[Math.min(n,s+2)],l=e-s,h=l*l,d=h*l,f=.5*(-l+2*h-d),u=.5*(2-5*h+3*d),m=.5*(l+4*h-3*d),g=.5*(-h+d),v=new I(o[0]*f+a[0]*u+r[0]*m+c[0]*g,o[1]*f+a[1]*u+r[1]*m+c[1]*g,o[2]*f+a[2]*u+r[2]*m+c[2]*g),p=Math.max(5e-4,o[3]*f+a[3]*u+r[3]*m+c[3]*g),y=Math.max(5e-4,o[4]*f+a[4]*u+r[4]*m+c[4]*g),_=(o[5]||0)*f+(a[5]||0)*u+(r[5]||0)*m+(c[5]||0)*g;return{p:v,width:p,depth:y,spin:_}}class uf{constructor(t=!0,e=!1){this.eclipse=e,this.detailed=t}eclipse;count=0;used=0;points=new Float32Array(3072*3);colors=new Float32Array(3072*3);finish=new Float32Array(3072*3);indices=new Uint16Array(3072*6);bones=new Uint8Array(3072*4);frame=new jt;joints=[{name:"root",parent:-1,pos:new I}];joint=0;detailed;grow(){const t=this.count*2,e=new Float32Array(t*3),n=new Float32Array(t*3),s=new Float32Array(t*3),o=new Uint8Array(t*4),a=t>65535?new Uint32Array(t*6):new Uint16Array(t*6);e.set(this.points),n.set(this.colors),s.set(this.finish),o.set(this.bones),a.set(this.indices),this.points=e,this.colors=n,this.finish=s,this.bones=o,this.indices=a}vert(t,e,n=1){this.points.length===this.count*3&&this.grow();const s=this.count++,o=s*3;return t.applyMatrix4(this.frame),this.points[o]=t.x,this.points[o+1]=t.y,this.points[o+2]=t.z,this.eclipse&&(e=Cy.get(e)??e),this.colors[o]=n*e[0],this.colors[o+1]=n*e[1],this.colors[o+2]=n*e[2],this.finish[o]=e[3],this.finish[o+1]=e[4],this.finish[o+2]=e[5],this.bones[s*4]=this.joint,s}triangle(t,e,n){this.indices[this.used++]=t,this.indices[this.used++]=e,this.indices[this.used++]=n}patch(t,e){for(let n=t+e;n<this.count;n+=e)for(let s=n+1;s<n+e;s++)this.triangle(s-e-1,s-e,s),this.triangle(s,s-1,s-e-1)}frameAt(t,e,n,s){const o=this.frame,a=typeof e=="number"?new I(e,e,e):Fr(e),r=new jt().makeRotationFromEuler(new di(...n,"ZYX")).scale(a).setPosition(...t);this.frame=new jt().multiplyMatrices(o,r),s(),this.frame=o}pair(t){for(const e of[-1,1])this.frameAt([0,0,0],[e,1,1],[0,0,0],()=>t(e))}part(t,e,n){const s=this.joint;this.joint=this.joints.length,this.joints.push({name:t,parent:s,pos:Fr(e).applyMatrix4(this.frame)}),n(),this.joint=s}stack(t,e=24,n,s=[0,Je]){const o=this.count,a=this.detailed?e:Math.max(6,Math.round(e*.58));for(let r=0;r<t.length;r++){const[c,l,h,d,f=0,u=0,m=1]=t[r];for(let g=0;g<=a;g++){const v=s[0]+g/a*(s[1]-s[0]),p=new I(u+l*Math.sin(v),c,f+h*Math.cos(v));n&&n(p,v,r),this.vert(p,d,m)}}this.patch(o,a+1)}blade(t,e,n=8,s=Id,o=.56,a=1.03){const r=this.detailed?n:Math.max(2,Math.round(n*.66)),c=typeof e=="string"?Dd[e]:e,l=Array.from({length:r+1},(f,u)=>Py(t,u/r)),h=this.count;let d;for(let f=0;f<=r;f++){const u=f/r,{p:m,width:g,depth:v,spin:p}=l[f],y=l[Math.min(r,f+1)].p.clone().sub(l[Math.max(0,f-1)].p).normalize(),_=y.clone().cross(Fr(s));_.lengthSq()<.002&&(d?_.copy(d):_.crossVectors(y,new I(0,1,0))),_.normalize(),d&&d.dot(_)<0&&_.negate(),d=_.clone();const x=_.clone().cross(y).normalize(),w=Math.cos(p),S=Math.sin(p);for(const[A,T,b,M=1]of c){const E=m.clone().addScaledVector(_,A*g*w-T*v*S).addScaledVector(x,T*v*w+A*g*S);this.vert(E,b,M*(o+(a-o)*(1-(1-u)*(1-u))))}}this.patch(h,c.length)}wire(t,e,n,s=8,o=1){const a=[[-1,0,n],[0,1,n],[1,0,n],[0,-1,n],[-1,0,n]];this.blade(t.map((r,c)=>{const l=e*(1+(o-1)*c/(t.length-1));return[...r,l,l]}),a,s,Id,.91,1.04)}arc(t,e,n,s,o,a=[0,Je],r="scroll",c=48){const l=typeof r=="string"?Dd[r]:r,h=this.detailed?c:Math.max(6,Math.round(c*.58)),d=this.count;for(let f=0;f<=h;f++){const u=a[0]+f/h*(a[1]-a[0]);for(const[m,g,v,p=1]of l){const y=new I(t[0]+(e+s*m)*Math.cos(u),t[1]+(n+s*m)*Math.sin(u),t[2]+o*g);this.vert(y,v,p)}}this.patch(d,l.length)}gem(t,e,n,s,o=[Ie.amethyst,Ie.iris,Ie.soul,Ie.spark],a=8,r=.26){const c=(m,g,v)=>{const p=Math.cos(m),y=Math.sin(m);return new I(t[0]+e*p*g*(1-r*Math.abs(y)),t[1]+n*y*g*(1-r*Math.abs(p)),t[2]+v*s)},l=(m,g,v,p,y=1)=>{const _=this.vert(m.clone(),p,y);this.vert(g.clone(),p,y*.72),this.vert(v.clone(),p,y*1.17),this.triangle(_,_+1,_+2)},[h,d,f,u]=o;for(let m=0;m<a;m++){const g=m*Je/a,v=(m+1)*Je/a,p=c(g,1,0),y=c(v,1,0),_=c(v,.63,.75),x=c(g,.63,.75),w=.84+.16*Math.cos(3*g+.2);l(p,y,_,m%2?d:h,w),l(_,x,p,m%3?h:f,w),l(x,_,c(0,0,1),m%4?f:u,w),l(y,p,c(0,0,-.68),m%2?h:d,.72)}}star(t,e,n,s,o=_n,a=mi,r=.22){for(let c=0;c<8;c++){const l=c*Math.PI/4,h=l+Math.PI/4,d=(g,v)=>new I(t[0]+e*Math.cos(g)*v,t[1]+n*Math.sin(g)*v,t[2]),f=d(l,c%2?r:1),u=d(h,c%2?1:r),m=this.vert(f.clone(),o,c%2?.68:1);this.vert(u.clone(),o,c%2?1:.68),this.vert(Fr(t).add(new I(0,0,s)),a,c%2?.84:1.18),this.vert(Fr(t).add(new I(0,0,-s)),o,.75),this.triangle(m,m+1,m+2),this.triangle(m+1,m,m+3)}}finishModel(){const t=new Me,e=this.count;if(t.setAttribute("position",new xe(this.points.slice(0,e*3),3)),t.setAttribute("color",new xe(this.colors.slice(0,e*3),3)),t.setAttribute("finish",new xe(this.finish.slice(0,e*3),3)),this.joints.length>1){const n=new Uint8Array(e*4);for(let s=0;s<n.length;s+=4)n[s]=1;t.setAttribute("skinIndex",new xe(this.bones.slice(0,e*4),4)),t.setAttribute("skinWeight",new xe(n,4))}return t.setIndex(new xe(this.indices.slice(0,this.used),1)),t.computeVertexNormals(),t.computeBoundingSphere(),{geometry:t,joints:this.joints}}}function ff(){const i=new ts({vertexColors:!0,side:2}),t=new Ue(1,0,0,0);return i.customProgramCacheKey=()=>"nocturne-enamel-01",i.onBeforeCompile=e=>{e.uniforms.uSentinel={value:t},e.vertexShader=`attribute vec3 finish; varying vec3 vFinish; varying vec3 vForge;
`+e.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
vFinish=finish;vForge=position;`),e.fragmentShader=`uniform vec4 uSentinel; varying vec3 vFinish; varying vec3 vForge;
`+e.fragmentShader.replace("#include <roughnessmap_fragment>",`
        float etch = dot(vForge,vec3(12.0,156.0,8.0));
        float brush = sin(etch)*sin(etch*0.43) * (1.-smoothstep(.4,3.,fwidth(etch)));
        float mark = dot(vForge,vec3(-7.7,4.54,8.869));
        float stain = .47+.22*sin(mark)*cos(etch*.089)+.21*sin(etch*.343)*cos(mark*2.);
        float detail = 1.-smoothstep(.2,1.9,fwidth(mark));
        diffuseColor.rgb *= 1.-(.135*stain+.078*brush)*detail;
        float roughnessFactor = vFinish.y + brush*.059 + stain*.051*detail;`).replace("#include <metalnessmap_fragment>","float metalnessFactor = vFinish.x;").replace("#include <emissivemap_fragment>",`
        vec3 lightHue = mix(diffuseColor.rgb, vec3(1.0,.062,.016)*max(.34,diffuseColor.b), uSentinel.y);
        float silkRim = pow(1.0-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
        totalEmissiveRadiance += vFinish.z * lightHue * uSentinel.x;
        totalEmissiveRadiance += silkRim*vec3(.066,.042,.145)*(1.-vFinish.x*.62);
        // Preserve dark enamel on hit. Concentrate the flash on the trim and grazing edges.
        totalEmissiveRadiance += uSentinel.z*(vec3(.62,.27,.13)*(.28+.62*vFinish.x)+silkRim*vec3(2.1,1.48,.71));
        if(uSentinel.w>0.){
          float cut = dot(vForge,vec3(.1,.31,-.14))+.07*sin(12.*vForge.x)*sin(vForge.z*8.);
          if(cut<uSentinel.w-.4) discard;
          totalEmissiveRadiance += vec3(1.65,.66,2.)*(1.-smoothstep(0.,.046,cut-uSentinel.w+.4));
        }`)},{material:i,pulse:t}}function Ud(i){const{material:t,pulse:e}=ff(),n=new f0(i.geometry,t),s={},o=[];for(const{name:r,pos:c,parent:l}of i.joints){const h=new p0;h.name=r,h.position.copy(c),l===-1?n.add(h):(h.position.sub(i.joints[l].pos),o[l].add(h)),o.push(h),s[r]=h}n.bind(new sa(o));const a=i.geometry.boundingSphere;return n.boundingSphere=new Ni(a.center.clone(),a.radius*1.38),n.castShadow=!0,n.receiveShadow=!0,{mesh:n,bones:s,pulse:e,dispose(){n.removeFromParent(),n.skeleton.dispose(),t.dispose()}}}const{gold:or,gilt:_o,tarnish:Ly,milk:Dy,sable:Fd,steel:Rl,indigo:Cl,iris:pf,soul:vc,spark:nc}=Ie,{sin:Gs,cos:jr,PI:mo}=Math;function Iy(i,t){i.frameAt([0,6.297,-1.237],t?1:.74,[0,0,0],()=>{i.part("orrery",[0,0,0],()=>{i.arc([0,0,0],2.238,2.238,.064,.053,void 0,"gold",64),i.arc([0,0,-.14],2.493,2.493,.021,.031,void 0,"scroll",64);for(let e=0;e<8;e++){const n=e*mo/4,s=e%2===0;i.frameAt([0,0,0],1,[0,0,n],()=>{if(i.arc([0,0,0],2.365,2.365,.048,.04,[mo/2-.286,mo/2+.286],"scroll",12),s&&i.blade([[0,1.909,.107,.009,.009],[0,2.339,.117,.153,.074],[0,2.575,.104,.094,.043],[0,2.993,.075,.003,.013]],"gold",5),i.star([0,2.372,.193],s?.226:.136,s?.366:.271,.068,or,_o),i.gem([0,2.363,.254],s?.091:.047,s?.178:.094,.052),i.detailed)for(let o=-2;o<=2;o++){if(o===0)continue;const a=o*.116;i.wire([[Gs(a)*2.371,jr(a)*2.371,.012],[Gs(a)*2.526,jr(a)*2.526,.012]],.017,_o,2,.57)}})}}),t&&i.part("eclipse",[0,0,0],()=>{i.arc([0,0,-.24],1.934,1.934,.022,.037,void 0,"scroll",56);for(let e=0;e<12;e++){const n=e*mo/6;i.frameAt([Gs(n)*1.935,jr(n)*1.935,-.243],1,[0,0,-n],()=>{i.star([0,0,0],.057,.116,.055,pf,vc)})}})})}function kd(i,t,e){i.part("wing"+t,[.852,5.338,-.631],()=>{i.blade([[.589,5.096,-.581,.27,.217],[1.318,5.716,-.799,.424,.367],[2.617,6.331,-1.271,.557,.429],[3.614,7.094,-1.042,.369,.431],[4.137,7.348,-1.003,.061,.086]],"midnight",8),i.blade([[.761,5.299,-.804,.081,.083],[1.804,6.156,-.813,.142,.152],[2.786,6.943,-1.066,.239,.226],[3.02,7.659,-1.354,.101,.098],[2.947,8.182,-1.641,.004,.007]],"gold",8),i.blade([[1.142,5.487,-.879,.119,.112],[1.928,6.176,-.851,.311,.245],[2.65,6.423,-.77,.228,.219],[3.441,7.112,-.731,.011,.021]],"plume",8);for(let n=0;n<(e?5:3);n++){const s=n/(e?4:2);i.blade([[1.134+s*1.44,5.446+s*.766,-1.008,.081,.108],[1.258+s*1.731,4.827+s*.842,-1.349,.361,.176],[1.481+s*2.221,3.506+s*.35,-1.635,.394,.218],[1.707+s*2.443,2.489+s*.29,-1.858,.293,.104],[1.863+s*2.202,1.831+s*.387,-2.207,.011,.012]],n%2?"quill":"plume",7)}i.part("fan"+t,[3.413,6.839,-1.087],()=>{const n=[[4.143,2.063,-2.633],[4.822,2.214,-2.472],[5.441,2.488,-2.394],[5.874,2.926,-2.551],[6.354,3.397,-2.778],[6.86,4.092,-2.852],[7.167,4.973,-2.638],[7.341,5.913,-2.351],[7.413,6.847,-2.258],[7.184,7.856,-2.329],[6.661,8.734,-2.521],[5.809,9.238,-2.608]];for(let s=0;s<n.length;s++){if(!e&&s%2===1&&s!==9)continue;const o=s/(n.length-1),[a,r,c]=n[s],l=Gs(o*mo*.95),h=2.172+o*1.783+.393*l,d=5.941+1.108*o,f=h+(a-h)*.46,u=d+(r-d)*.46,m=jr(o*mo),g=.05-.657*l,v=o*.487;i.blade([[h,d,-1.427,.184,.088],[f*.61+h*.39+.128*m,u*.58+d*.42+g*.51,-1.596-.097*o,.441,.172,v*.38],[f+.17*m,u+g,-1.713-.22*o,.458,.219,v*.62],[a*.61+.39*f+.22*m,r*.689+.311*u+g*.56,c*.73-.514,.229,.109,v],[a,r,c,.005,.012,v*1.5]],s%3===1?"quill":"plume",7),i.detailed&&e&&s%3!==1&&i.wire([[f+.13*m,u+g,-1.504-.196*o],[a*.61+.39*f+.23*m,r*.689+.311*u+g*.56,c*.73-.404],[a,r,c]],.032,_o,5,.18)}for(let s=0;s<(e?8:5);s++){const o=s/(e?7:4),a=3.49+2.395*Gs(o*2.49),r=3.532+4.069*o,c=2.474+1.222*o,l=6.14+.92*o,h=-.614*Gs(o*mo);i.blade([[c,l,-1.064,.115,.093],[c*.612+a*.388,l*.655+r*.345+h*.67,-1.153,.417,.19],[c*.32+a*.68,l*.338+r*.662+h,-1.27,.315,.117],[a,r,-1.768,.004,.007]],s%3===1?"plume":"quill",6)}i.blade([[2.496,6.341,-1.018,.153,.135],[3.091,6.683,-.689,.375,.291],[3.879,6.856,-.527,.397,.286],[4.445,7.128,-.78,.297,.208],[4.962,7.983,-1.132,.168,.133],[5.042,8.847,-1.475,.004,.006]],"ivory",10),i.blade([[2.232,6.281,-.909,.128,.105],[2.896,6.681,-.761,.181,.156],[3.464,7.166,-.561,.219,.223],[3.846,7.954,-.793,.156,.131],[3.722,8.434,-1.091,.003,.006]],"gold",7),i.blade([[2.429,6.579,-.767,.007,.006],[3.518,6.27,-.491,.226,.183],[4.488,6.25,-.816,.217,.166],[5.66,6.868,-1.22,.011,.019]],"gold",7),i.gem([3.677,6.782,-.171],.197,.381,.108),i.star([3.677,6.782,-.041],.131,.248,.034,vc,nc,.21),i.detailed&&(i.wire([[3.231,6.484,-.506],[3.389,6.908,-.301],[3.767,7.192,-.359],[4.246,7.16,-.469],[4.329,6.896,-.517],[4.038,6.872,-.406]],.061,_o,12,.452),i.wire([[3.353,6.59,-.445],[3.65,6.341,-.309],[4.055,6.397,-.417],[4.22,6.617,-.515]],.046,or,8,.3))})})}function Uy(i,t){i.pair(e=>{t?kd(i,e,!0):i.frameAt([.251,2.207,-.091],.692,[0,0,-.132],()=>kd(i,e,!1))})}function Fy(i){i.part("chest",[0,1.186,0],()=>{i.stack([[.734,.011,.013,Cl,-.049],[.949,.286,.338,Rl,-.018],[1.202,.424,.379,Cl,-.049],[1.423,.398,.402,Rl,-.079],[1.537,.322,.317,Fd,-.079],[1.582,.011,.013,Fd,-.049]],16),i.part("head",[0,1.414,.048],()=>{i.stack([[1.342,.026,.072,Ly,.081],[1.456,.232,.227,Cl,.089],[1.579,.231,.225,Rl,.081],[1.705,.165,.179,Dy,.038],[1.756,.011,.013,or,.018]],16),i.pair(()=>{i.blade([[.013,1.534,.331,.052,.049],[.137,1.621,.281,.084,.079],[.282,1.723,.116,.082,.077],[.398,1.911,-.126,.003,.004]],"plume",6),i.blade([[.026,1.491,.385,.009,.008],[.109,1.498,.361,.028,.021],[.211,1.56,.293,.019,.021],[.279,1.632,.224,.002,.003]],"flare",4),i.gem([.114,1.498,.385],.018,.029,.013,[pf,vc,nc,nc],6),i.blade([[.043,1.684,.13,.025,.027],[.18,1.817,.035,.065,.034],[.223,2.017,-.179,.013,.021],[.116,2.137,-.312,.001,.004]],"gold",6),i.blade([[.146,1.517,.181,.026,.019],[.219,1.483,.178,.042,.04],[.322,1.524,-.074,.008,.011]],"gold",4)}),i.blade([[0,1.373,.461,.003,.007],[0,1.513,.373,.066,.073],[0,1.593,.283,.078,.061],[0,1.694,.191,.044,.061],[0,1.841,.017,.004,.007]],"gold",6),i.gem([0,1.681,.297],.028,.056,.018)}),i.pair(t=>{i.blade([[.018,.673,.227,.004,.008],[.182,.883,.295,.091,.079],[.346,1.114,.294,.139,.103],[.398,1.38,.151,.098,.126],[.47,1.642,-.079,.005,.008]],"ivory",8),i.blade([[.131,.812,.216,.007,.011],[.267,.907,.269,.048,.047],[.464,1.152,.167,.079,.07],[.543,1.386,.009,.006,.004]],"gold",7),i.blade([[.019,1.345,.337,.013,.017],[.259,1.376,.284,.089,.058],[.413,1.505,.136,.065,.061],[.493,1.752,-.091,.006,.007]],"midnight",6),i.part("wing"+t,[.317,1.288,-.061],()=>{i.blade([[.227,1.231,-.071,.129,.107],[.501,1.542,-.068,.169,.119],[.697,1.688,-.027,.116,.088],[.981,1.633,-.096,.053,.065],[1.256,1.766,-.208,.005,.006]],"gold",8),i.part("fan"+t,[.728,1.618,-.039],()=>{const e=[[.817,.542,-.587],[1.056,.624,-.636],[1.301,.729,-.613],[1.489,.918,-.602],[1.653,1.158,-.547],[1.716,1.425,-.487],[1.728,1.708,-.432],[1.626,1.987,-.402],[1.382,2.129,-.385]];for(let n=0;n<e.length;n++){const s=n/(e.length-1),[o,a,r]=e[n],c=.411+.432*s,l=1.296+.236*s;i.blade([[c,l,-.128,.044,.049],[(c+o)*.5,(l+a)*.5-.124,-.26,.159,.071],[o*.82+c*.18,a*.8+l*.2-.081,r*.78,.083,.047],[o,a,r,.002,.006]],n%2?"quill":"plume",6)}for(let n=0;n<6;n++){const s=n/5,o=.747+.585*Gs(s*2.2),a=.971+.697*s;i.blade([[.448+.213*s,1.45,-.076,.063,.038],[(.447+o)*.57,(a+1.374)*.5-.054,-.081,.123,.065],[o,a,-.146,.003,.005]],n%2?"quill":"plume",5)}i.blade([[.382,1.281,-.028,.057,.064],[.626,1.549,.071,.151,.086],[.953,1.566,.07,.119,.096],[1.164,1.742,-.056,.058,.037],[1.229,1.938,-.209,.004,.006]],"ivory",7),i.blade([[.436,1.411,.046,.014,.013],[.741,1.365,.09,.057,.041],[1.153,1.498,.047,.003,.005]],"gold",5),i.gem([.762,1.524,.177],.044,.083,.032),i.detailed&&(i.wire([[.502,1.495,.135],[.728,1.645,.129],[.957,1.614,.171],[1.031,1.693,.125]],.014,_o,7,.4),i.wire([[.634,1.416,.138],[.822,1.406,.134],[.926,1.52,.178],[.839,1.575,.173]],.009,or,7,.33))})}),i.part("leg"+t,[.19,.959,-.017],()=>{i.blade([[.184,1.016,.038,.084,.088],[.27,.827,.035,.087,.081],[.212,.621,.133,.056,.061],[.207,.51,.216,.031,.037]],"midnight",6);for(let e=-1;e<=1;e++)i.blade([[.21,.563,.163,.022,.018],[.22+e*.054,.517,.247,.027,.029],[.243+e*.078,.529,.349,.014,.016],[.24+e*.083,.506,.371,.002,.002]],"gold",4)})}),i.arc([0,1.105,.364],.233,.287,.045,.05,void 0,"gold",18),i.gem([0,1.114,.37],.196,.279,.083),i.star([0,1.114,.462],.112,.174,.026,vc,nc,.18),i.pair(()=>{i.blade([[.016,.74,.324,.007,.004],[.241,.996,.371,.046,.042],[.31,1.22,.375,.028,.029],[.199,1.372,.309,.003,.005]],"gold",8),i.star([.263,1.146,.411],.054,.091,.027,or,_o)}),i.part("tail",[0,1.096,-.299],()=>{for(let t=-2;t<=2;t++)i.blade([[.041*t,1.201,-.286,.058,.059],[.093*t,.953,-.389,.128,.081],[.143*t,.518,-.676,.116,.078],[.205*t,.102+.116*Math.abs(t),-1.042,.004,.007]],t%2?"quill":"plume",6)}),i.part("orrery",[0,1.446,-.578],()=>{i.arc([0,1.446,-.578],.568,.568,.022,.019,void 0,"gold",36);for(let t=0;t<4;t++){const e=t*Je/4;i.star([Gs(e)*.568,1.446+jr(e)*.568,-.578],.049,.089,.022,or,_o)}})})}const{milk:ky,pearl:yc,pewter:pr,tarnish:Hn,gold:Be,gilt:ye,sable:Ke,steel:li,indigo:mn,night:Nd,amethyst:Ny,iris:By,soul:U0,spark:F0}=Ie,{sin:k0,cos:Yr,abs:ic,pow:e0}=Math;function zy(i,t){i.arc([0,0,-.13],.61,.83,.115,.13,void 0,"midnight",24),i.arc([0,0,-.03],.53,.686,.063,.09,void 0,"gold",20),i.pair(()=>{i.blade([[.02,-1.08,-.24,.004,.003],[.27,-.67,.014,.12,.092],[.588,-.16,.05,.115,.082],[.54,.46,.01,.067,.084],[.22,.88,-.05,.001,.001]],"gold",10),i.blade([[.42,-.5,.08,.003,.005],[.606,.084,.119,.06,.055],[.8,.43,-.03,.057,.053],[1.07,.61,-.22,.004,.004]],"scroll",6),t&&i.detailed&&(i.wire([[.78,.44,-.05],[.71,.695,-.085],[.42,.714,.02],[.41,.47,.14]],.033,ye,9,.35),i.star([.68,.05,.184],.087,.157,.035,Be,ye))}),i.gem([0,0,.022],.455,.765,.28,void 0,10,.67),i.star([0,0,.328],.308,.563,.043,U0,F0,.195),i.star([0,.735,.065],.145,.246,.071,Be,ye),i.star([0,-.769,.065],.128,.209,.071,Be,ye),t&&i.detailed&&i.gem([0,-1.002,.063],.07,.189,.052)}function Oy(i,t,e){i.stack([[-.73,.012,.008,Hn,.36],[-.54,.214,.22,mn,.26],[-.259,.369,.456,Ke,.071],[.048,.445,.545,mn],[.26,.48,.497,li],[.42,.395,.42,pr],[.55,.239,.32,Be],[.62,.008,.012,Hn]],18),i.star([0,-.11,.603],.244,.52,.069,Ny,By,.4),i.star([0,-.071,.658],.191,.321,.041,U0,F0,.21),i.pair(()=>{i.blade([[.018,-.67,.504,.012,.01],[.214,-.44,.502,.066,.063],[.359,-.149,.315,.123,.098],[.447,.24,.169,.145,.146],[.557,.54,-.126,.094,.1],[.554,.734,-.346,.004,.012]],"ivory"),i.blade([[.015,.048,.648,.014,.017],[.178,.156,.561,.112,.104],[.392,.214,.411,.127,.12],[.542,.249,.188,.079,.102],[.607,.372,-.148,.053,.07],[.57,.486,-.427,.003,.008]],"gold",8),i.blade([[.055,-.122,.587,.003,.002],[.227,-.051,.528,.047,.049],[.367,.033,.432,.038,.038],[.427,.176,.347,.001,.006]],"flare",4),i.blade([[.391,-.135,.213,.12,.125],[.554,.042,.127,.13,.1],[.739,.363,-.184,.085,.076],[.798,.471,-.457,.006,.006]],"plume",6),i.detailed&&(i.blade([[.45,-.143,-.08,.132,.09],[.551,-.14,-.411,.102,.054],[.549,-.29,-.651,.02,.021],[.41,-.611,-.795,.006,.005]],"scroll",5),i.blade([[.446,-.136,.208,.06,.057],[.451,-.422,.164,.044,.036],[.439,-.697,.081,.002,.002]],"gold",4),i.gem([.444,-.475,.21],.049,.112,.034)),t?(i.blade([[.345,.112,.234,.156,.151],[.63,.42,.14,.201,.136],[.905,.79,.011,.156,.141],[.976,1.209,-.118,.075,.058],[.845,1.579,-.232,.003,.002]],"gold",11),i.blade([[.378,.234,.344,.105,.115],[.565,.458,.306,.123,.115],[.714,.859,.213,.067,.058],[.676,1.305,-.041,.002,.004]],"plume",8),i.blade([[.543,.149,.224,.014,.032],[.892,.464,.103,.073,.059],[1.127,.791,-.065,.033,.051],[1.174,1.116,-.231,.005,.003]],"scroll",6),i.blade([[.266,.437,.143,.049,.06],[.378,.666,.014,.089,.114],[.463,1.035,-.185,.048,.061],[.372,1.423,-.247,.003,.005]],"flare",6),i.detailed&&(i.wire([[.497,.555,.323],[.727,.601,.303],[.815,.881,.189],[.681,1.092,.115]],.022,ye,8,.36),i.star([.769,.679,.276],.057,.137,.03,Be,ye))):(e&&(i.blade([[.198,.283,.412,.03,.062],[.454,.457,.335,.092,.084],[.875,.543,.21,.146,.147],[1.194,.332,.04,.054,.049],[1.345,-.012,-.113,.003,.006]],"gold",8),i.blade([[.444,.081,.295,.05,.054],[.719,.233,.121,.115,.069],[1.044,.143,-.066,.04,.033],[1.13,-.126,-.265,.002,.006]],"plume",6)),i.blade([[.28,.109,.405,.159,.127],[.514,.389,.29,.144,.174],[.694,.75,.053,.091,.102],[.785,1.07,-.208,.002,.005]],"gold"))}),i.blade([[0,.023,.647,.013,.022],[0,.318,.513,.39,.176],[0,.646,.309,.252,.164],[0,.994,.061,.113,.108],[0,e?1.556:1.09,-.093,.005,.006]],"ivory",9),i.blade([[0,.083,.696,.002,.005],[0,.367,.628,.112,.092],[0,.74,.433,.081,.064],[0,e?1.576:1.112,-.035,.005,.005]],"gold",7),i.gem([0,.411,.742],.072,.168,.043),i.blade([[0,.421,-.047,.266,.274],[0,.194,-.465,.374,.213],[0,-.137,-.589,.325,.166],[0,-.488,-.681,.18,.101],[0,-.824,-.796,.002,.007]],"midnight",7,[0,0,-1])}function Gy(i,t,e){i.stack([[3.22,.15,.16,Ke],[3.43,.63,.461,Nd],[3.94,.57,.426,mn],[4.44,.608,.513,Ke],[4.704,.795,.652,mn],[5.416,1.064,.73,li],[5.855,.915,.608,Ke],[6.119,.324,.284,li],[6.56,.24,.216,Ke]],20),i.stack([[5.747,.752,.594,pr],[5.83,.789,.632,ye],[5.867,.743,.582,Be],[5.963,.586,.48,mn],[6.157,.48,.412,li],[6.211,.525,.452,Be],[6.269,.541,.462,ye],[6.25,.375,.321,Hn]],22,(n,s,o)=>{n.y+=(-.234*Yr(s)+.155*ic(k0(s)))*Math.min(1,.18+.16*o)});for(let n=0;n<3;n++){const s=3.998+n*.285,o=.594+n*.088;i.stack([[s-.045,o*.85,o*.72,Ke],[s,o,o*.786,Be],[s+.052,o*1.05,o*.814,ye],[s+.092,o*1.035,o*.817,mn],[s+.237,o*1.072,o*.856,li],[s+.352,o*.94,o*.74,Ke]],18,(a,r)=>a.y-=.168*e0(ic(Yr(r)),4))}i.stack([[3.548,.592,.484,Nd],[3.655,.789,.572,Hn],[3.721,.808,.601,ye],[3.755,.797,.611,mn],[3.941,.78,.57,mn],[3.99,.749,.567,ye],[4.044,.677,.533,Be],[4.076,.603,.477,Ke]],20,(n,s)=>n.y-=.184*e0(ic(Yr(s)),6)),i.star([0,3.655,.653],.376,.449,.121,Be,ye,.391),i.gem([0,3.654,.777],.098,.165,.064),i.pair(()=>{if(i.blade([[.053,4.713,.621,.147,.107],[.541,5.032,.518,.336,.227],[.875,5.475,.365,.403,.296],[.995,5.783,.095,.329,.251],[.963,6.037,-.203,.054,.058]],"ivory",10),i.blade([[.133,5.689,.602,.064,.054],[.515,5.774,.582,.159,.093],[.902,6.081,.328,.144,.165],[1.17,6.41,.019,.005,.006]],"gold",7),i.blade([[.203,4.372,.588,.002,.004],[.565,4.709,.555,.111,.099],[.943,4.916,.394,.135,.156],[1.164,5.448,.114,.067,.08],[1.082,5.825,-.131,.004,.005]],"midnight",8),i.detailed){i.wire([[.278,4.58,.564],[.898,4.906,.524],[1.031,5.24,.511],[.87,5.465,.664],[.746,5.394,.711]],.03,ye,8,.45),i.wire([[.593,5.841,.606],[.887,5.983,.522],[1.043,6.19,.336]],.022,ye,4);for(let n=0;n<3;n++)i.star([.356+n*.13,3.735+n*.041,.555-n*.064],.056,.099,.027,Be,ye)}i.blade([[.114,4.235,-.424,.021,.012],[.534,4.872,-.583,.329,.211],[.793,5.642,-.47,.367,.236],[1.048,5.921,-.425,.015,.026]],"midnight",6,[0,0,-1])}),i.frameAt([0,5.232,.794],t?1:e?.947:.893,[0,0,0],()=>zy(i,e)),i.frameAt([0,5.185,-.681],.68,[0,Math.PI,0],()=>{i.arc([0,0,0],.547,.764,.114,.09,void 0,"gold",17),i.gem([0,0,0],.399,.656,.246),i.star([0,0,.276],.257,.446,.069,U0,F0,.214)})}function Vy(i,t,e){i.stack([[-.666,.354,.397,Ke],[-.536,.662,.578,Be],[-.491,.683,.627,ye],[-.434,.668,.619,Hn],[-.367,.699,.636,pr],[-.307,.706,.664,yc],[.139,.694,.671,ky],[.282,.563,.598,yc],[.402,.487,.504,Be],[.577,.264,.302,ye],[.604,.125,.152,mn],[.622,.028,.012,Ke]],21,(n,s,o)=>{n.y+=.235*k0(s)-.278*e0(ic(Yr(s)),5)*(1-o/12),n.x+=o*.043}),i.blade([[-.297,.043,.148,.12,.127],[.035,.294,.223,.263,.166],[.594,.612,.114,.389,.243],[1.107,.781,-.062,.235,.168],[1.616,.898,-.379,.119,.096],[1.854,1.135,-.588,.002,.011]],"midnight",10),i.blade([[-.215,-.017,.252,.004,.003],[.132,.232,.401,.124,.092],[.661,.4,.388,.168,.092],[1.216,.512,.202,.125,.121],[1.693,.715,-.211,.003,.008]],"ivory",7),i.blade([[-.012,.28,.229,.136,.131],[.232,.643,.139,.18,.126],[.56,.978,-.107,.091,.063],[.746,1.302,-.231,.005,.005]],"gold",7),e&&(i.blade([[.133,.108,-.091,.113,.167],[.386,.666,-.115,.18,.144],[.84,.992,-.286,.132,.119],[1.123,1.58,-.432,.007,.006]],"plume",7),i.blade([[.921,.12,.138,.028,.057],[1.228,.223,.139,.101,.081],[1.625,.391,-.082,.004,.009]],"scroll",5),t&&i.blade([[.194,.135,.39,.066,.043],[.556,.358,.481,.074,.084],[.978,.409,.389,.021,.053],[1.531,.637,.014,.003,.004]],"scroll",7)),i.blade([[.178,.274,.624,.075,.051],[.29,-.069,.663,.244,.126],[.207,-.486,.646,.181,.102],[.101,-.987,.469,.009,.014]],"gold",7),i.gem([.26,-.201,.785],.111,.257,.056),i.detailed&&(i.wire([[.291,.098,.666],[.522,.179,.623],[.743,.076,.558],[.721,-.116,.527],[.61,-.132,.588],[.589,-.051,.619]],.025,ye,10,.24),i.wire([[-.084,.074,.633],[-.123,-.257,.68],[.079,-.641,.653]],.028,Be,5,.5),i.star([.579,-.037,.638],.073,.119,.043,Hn,ye))}function Hy(i,t){i.stack([[.116,.249,.219,Be],[.039,.287,.244,ye],[-.11,.241,.226,mn],[-.354,.283,.258,li],[-.53,.241,.197,Ke],[-.595,.016,.018,Ke]],11),i.blade([[.199,.144,.101,.115,.093],[.28,-.161,.084,.194,.163],[.284,-.342,.111,.171,.119],[.216,-.612,.142,.006,.023]],"plume",4,[.71,0,.71]);for(let e=0;e<4;e++){const n=e/3-.5,s=1-Math.abs(n)*.21;i.frameAt([-.01+Yr(n*Math.PI)*.164,-.386,n*.427],s,[n*-.276,n*.83,n*.28],()=>{i.blade([[0,.051,0,.089,.087],[.012,-.109,.012,.111,.112],[-.03,-.31,.034,.079,.082],[-.142,-.502,.081,.066,.072],[-.284,-.638,.119,.011,.011]],"jet",5,[1,0,0]),i.blade([[-.033,-.239,.027,.083,.082],[-.108,-.433,.071,.077,.078],[-.253,-.61,.108,.038,.049],[-.363,-.649,.132,.002,.003]],"gold",4,[.73,0,.681]),t&&i.detailed&&i.wire([[.124,-.111,-.085],[.138,-.138,.036],[.103,-.12,.119]],.027,ye,3)})}i.blade([[-.047,-.173,.154,.116,.124],[-.162,-.256,.298,.133,.123],[-.312,-.468,.393,.102,.1],[-.421,-.61,.36,.019,.046]],"jet",5),i.blade([[-.254,-.342,.391,.038,.067],[-.353,-.468,.411,.064,.056],[-.511,-.693,.264,.003,.008]],"gold",4)}function Wy(i,t,e){i.pair(n=>{i.part("arm"+n,[1.257,5.528,.02],()=>{i.stack([[5.734,.262,.282,Ke,.02,1.272],[5.386,.407,.423,li,.011,1.441],[4.873,.372,.384,mn,.012,1.691],[4.843,.39,.403,Hn,.023,1.719],[4.812,.399,.427,Be,.025,1.727],[4.727,.406,.416,ye,.031,1.732],[4.699,.388,.393,Hn,.035,1.759],[4.677,.363,.359,mn,.05,1.804],[4.337,.301,.313,li,.063,1.927],[4.328,.014,.012,Ke,.063,1.927]],14),i.blade([[1.495,5.593,.13,.216,.209],[1.77,5.16,.186,.316,.206],[1.981,4.774,.169,.159,.167],[2.046,4.384,.132,.002,.003]],"midnight",5,[.8,0,.5]),i.part("elbow"+n,[1.934,4.343,.073],()=>{i.stack([[4.593,.212,.212,Ke,.041,1.836],[4.333,.327,.309,li,.084,1.921],[4.226,.394,.381,ye,.141,1.991],[4.16,.438,.421,Be,.189,2.016],[4.086,.408,.404,Hn,.211,2.063],[4.055,.417,.408,pr,.257,2.084],[3.907,.457,.428,yc,.332,2.144],[3.656,.424,.38,pr,.439,2.186],[3.601,.416,.379,ye,.462,2.199],[3.545,.402,.366,Hn,.479,2.215],[3.52,.379,.347,mn,.492,2.22],[3.181,.318,.311,mn,.655,2.263],[3.103,.333,.318,li,.672,2.273],[3.021,.355,.318,ye,.686,2.267],[2.967,.328,.306,Be,.69,2.268],[2.883,.286,.271,Ke,.722,2.28]],14,(s,o,a)=>{a>=2&&a<=9&&(s.y+=.15*k0(o))}),i.blade([[2.178,2.727,.967,.006,.007],[2.291,3.149,.903,.212,.117],[2.426,3.771,.713,.325,.161],[2.519,4.247,.332,.236,.23],[2.893,4.773,-.116,.01,.023]],"midnight",9,[.576,0,.81]),i.blade([[2.475,3.377,.647,.081,.057],[2.666,3.745,.434,.127,.129],[2.931,4.135,.122,.091,.092],[3.172,4.433,-.27,.007,.013]],"plume",6),i.blade([[2.201,3.087,1.019,.003,.015],[2.38,3.661,.911,.116,.086],[2.533,4.167,.596,.086,.075],[2.758,4.516,.217,.005,.006]],"gold",6),i.gem([2.411,3.751,.947],.093,.246,.072),i.blade([[2.173,3.079,.965,.018,.038],[2.05,3.376,.826,.102,.075],[1.908,3.833,.674,.146,.091],[1.766,4.119,.466,.077,.067],[1.673,4.284,.401,.006,.009]],"midnight",6,[-.4,0,.84]),i.detailed&&(i.wire([[1.941,3.485,.709],[1.879,3.814,.752],[1.861,3.953,.667],[1.782,4.066,.523]],.024,ye,5,.49),i.wire([[2.14,3.651,.851],[2.157,3.813,.792],[2.052,3.956,.711],[1.926,3.89,.773]],.028,Hn,7,.55),i.star([2.058,3.889,.759],.054,.102,.038,Be,ye)),e&&(i.blade([[2.314,3.408,.646,.032,.042],[2.638,3.404,.579,.075,.069],[2.919,3.596,.358,.008,.013]],"scroll",4),i.detailed&&i.wire([[2.412,3.233,.891],[2.624,3.587,.695],[2.525,3.843,.791],[2.453,3.783,.933]],.028,Be,6,.42)),i.part("palm"+n,[2.282,2.948,.721],()=>{i.frameAt([2.275,2.974,.718],t?1:.957,[-.24,-.02,.073],()=>Hy(i,t))})}),i.part("plate"+n,[1.316,5.644,.035],()=>{i.frameAt([1.316,5.644,.035],t?1:e?.958:.889,[.061,-.053,-.137],()=>Vy(i,t,e))})})})}function qy(i){i.pair(t=>{i.part("thigh"+t,[.459,3.584,.026],()=>{i.stack([[3.714,.321,.316,Ke,0,.477],[3.477,.406,.408,li,0,.476],[3.067,.424,.418,mn,.088,.538],[2.618,.369,.354,li,.209,.601],[2.573,.357,.341,Hn,.217,.602],[2.513,.366,.335,ye,.22,.602],[2.464,.356,.339,Be,.236,.605],[2.413,.334,.328,Ke,.256,.613],[2.182,.24,.28,Ke,.312,.621]],14),i.part("knee"+t,[.621,2.21,.309],()=>{i.stack([[2.415,.264,.302,Ke,.307,.621],[2.114,.283,.298,Be,.257,.621],[1.949,.361,.383,yc,.176,.632],[1.722,.352,.369,pr,.117,.637],[1.573,.324,.37,mn,.061,.651],[1.008,.214,.236,li,-.108,.669],[.994,.233,.235,Hn,-.111,.669],[.961,.244,.236,ye,-.123,.672],[.904,.227,.231,Be,-.123,.679],[.711,.203,.217,Ke,-.07,.671],[.519,.175,.202,mn,.096,.714],[.194,.009,.017,Hn,.367,.782]],14),i.blade([[.701,.729,.094,.013,.012],[.684,1.289,.278,.201,.131],[.677,1.783,.537,.287,.146],[.636,2.146,.644,.318,.19],[.603,2.467,.648,.164,.096],[.517,2.741,.57,.012,.014]],"ivory",8),i.star([.649,2.138,.854],.183,.389,.054,Be,ye,.356),i.gem([.649,2.138,.896],.07,.132,.049),i.blade([[.852,1.326,-.003,.04,.048],[.992,1.789,.034,.114,.117],[1.127,2.206,-.123,.003,.011]],"gold",5),i.blade([[.679,.846,.128,.083,.076],[.694,.651,.233,.174,.089],[.758,.256,.404,.09,.05],[.806,.073,.486,.002,.003]],"gold",5)})})})}function Xy(i,t,e){i.part("sash",[0,3.697,.498],()=>{i.blade([[0,3.782,.49,.214,.083],[0,3.041,.541,.42,.091],[0,2.544,.676,.336,.076],[0,1.826,.647,.276,.086],[0,1.218,.522,.009,.018]],"silk",9),i.blade([[0,2.721,.67,.005,.005],[0,2.14,.744,.122,.043],[0,1.675,.713,.076,.033],[0,1.249,.545,.004,.005]],"gold",6),i.star([0,2.479,.819],.159,.32,.039,Be,ye),i.gem([0,2.135,.786],.054,.143,.033)}),i.pair(n=>{i.part("tail"+n,[.545,3.732,-.279],()=>{i.blade([[.446,3.735,-.279,.377,.158],[.751,3.071,-.402,.653,.196],[.837,2.39,-.829,.664,.244],[.976,1.412,-.981,.79,.231],[1.635,.504,-1.188,.644,.199],[2.183,-.053,-1.756,.004,.007]],"silk",11),i.blade([[.46,3.484,-.476,.482,.162],[.344,2.586,-.637,.588,.196],[.412,1.666,-.843,.558,.183],[.603,.683,-1.225,.307,.16],[1.114,.074,-1.796,.011,.017]],"silk",9,[0,0,-1]),e&&(i.blade([[.494,3.77,-.342,.067,.091],[1.044,2.897,-.569,.266,.082],[1.6,2.054,-.852,.317,.099],[2.036,1.332,-1.129,.222,.102],[2.868,.777,-2.197,.012,.025]],"ivory",9),i.blade([[.649,3.356,-.396,.006,.026],[1.249,2.681,-.479,.147,.065],[1.841,1.683,-.886,.119,.044],[2.417,.99,-1.646,.003,.009]],"midnight",8))}),i.part("hip"+n,[.57,3.847,.01],()=>{i.blade([[.541,3.824,.117,.171,.163],[.781,3.412,.157,.388,.199],[.998,3.089,.11,.441,.172],[1.236,2.395,-.138,.361,.162],[1.656,1.582,-.468,.012,.011]],"midnight",8,[.61,0,.795]),i.blade([[.465,3.944,.222,.158,.144],[.76,3.609,.413,.319,.187],[.878,3.129,.492,.374,.163],[1.022,2.808,.483,.253,.149],[1.17,2.205,.178,.008,.012]],"ivory",8,[.58,0,.815]),i.blade([[.55,3.896,.338,.014,.024],[.724,3.559,.596,.125,.089],[.833,3.047,.673,.091,.069],[1.05,2.533,.464,.009,.007]],"gold",6),i.detailed&&i.gem([.805,3.269,.749],.082,.18,.046),t&&i.blade([[.636,3.589,.106,.073,.077],[1.123,3.367,.058,.174,.122],[1.448,2.859,-.189,.169,.127],[1.986,2.279,-.716,.006,.012]],"gold",7)})})}function $y(i,t=!0){const e=new uf(t,i==="herald");if(i==="watcher")Fy(e);else{const n=i==="boss",s=n||i==="herald";e.frameAt([0,n?.188:.114,0],n?1:s?.356:.296,[0,0,0],()=>{e.part("pelvis",[0,3.56,0],()=>{qy(e),Xy(e,n,s),e.part("chest",[0,3.87,0],()=>{Gy(e,n,s),e.part("head",[0,6.247,.053],()=>{e.frameAt([0,6.797,.082],n?1:1.07,[-.113,0,0],()=>Oy(e,n,s))}),Wy(e,n,s),s&&(Uy(e,n),n&&Iy(e,n))})})})}return e.finishModel()}const{sin:he,cos:Rn,max:jy,min:Yy,PI:Pl}=Math,mf=i=>Yy(1,jy(0,i));function ho(i){return i=mf(i),i*i*(3-2*i)}const Bd=new bi;function Zy(i,t){const e=t.state==="awaken"?.276:t.state==="death"?t.kind==="boss"?.32:.226:t.state==="hit"?.172:0;if(!e||t.phase*t.duration>=e)return;const n=i.mesh.skeleton.bones,s=new Float32Array(4*n.length);for(let r=0;r<n.length;r++)n[r].quaternion.toArray(s,4*r);const{position:o,scale:a}=i.bones.root;return{rotations:s,length:e,y:o.y,scale:a.y}}function Ky(i,t,e){const n=t.phase*t.duration/e.length;if(n>=1)return!1;const s=1-ho(n),{root:o}=i.bones;o.position.y+=s*(e.y-o.position.y),o.scale.setScalar(o.scale.y+s*(e.scale-o.scale.y));const a=i.mesh.skeleton.bones;for(let r=0;r<a.length;r++)Bd.fromArray(e.rotations,4*r).normalize(),a[r].quaternion.slerp(Bd,s);return!0}function Jy(i,t,e,n=t.state==="chase"?1:0){const{bones:s,pulse:o}=i,a=t.kind==="boss",r=t.kind==="watcher",c=a?1:t.kind==="herald"?.356:r?.32:.296,l=t.phase,h=e*(a?1.57:r?3.35:2.29)+t.id*2.779,d=t.state==="death"?ho(l):0,f=t.state==="spawn"?1-ho(l):0,u=t.state==="hit"?he(l*Pl):0,m=t.state==="awaken"?he(l*Pl):0,g=t.stage===2?1:0,v=t.attack==="dash",p=t.attack==="swing",y=t.attack==="meteor"||t.attack==="burst",_=t.state==="windup"?ho(l*1.39):t.state==="strike"?1-ho(l*3.74):0,x=t.state==="strike"?ho(l*3.74):t.state==="recover"?1-ho(l):0,w=t.state==="strike"?he(l*Pl):0,S=_*(y?-.25:.124)+.045*u-.302*m,A=.17*he(h)+.058*he(2.3*h+.46)+.368;s.root.position.set(0,c*(A-S+f*1.22+d*1.358),0),s.root.rotation.set(.025*Rn(h)+.18*n+.29*u-.54*d,.029*he(.83*h),.031*Rn(.67*h)+.176*u,"YXZ"),s.root.scale.setScalar(1-.07*f-.19*d);const T=(v?.564:y?.117:.22)*x-.205*_,b=p?-.67*_+.84*x:.053*he(h);s.chest.rotation.set(.037*Rn(h+.84)+T-.223*m,b,-.102*b-.119*u,"YXZ"),s.head.rotation.set(.084+.046*Rn(.741*h)-.13*n-.68*T-.285*m+.323*d,-.81*b+.057*he(.34*h),.058*he(.43*h),"YXZ");const M=e*(r?.577:a?.164:.242);s.orrery&&s.orrery.rotation.set(.038*Rn(.621*h),.071*he(.542*h),M+m*.4+d*1.1),s.eclipse&&(s.eclipse.rotation.z=-M*1.73),r?s.tail.rotation.set(.25+.32*n+.16*he(h-1.52)+.28*_,.11*he(.644*h),.126*Rn(.632*h)):(s.sash.rotation.set(-.115-.081*Rn(h)+.063*n-.14*_,.04*he(h),.076*he(.74*h)),s.pelvis.rotation.set(-.041+.052*he(h),-.18*b+.024*Rn(h),.021*Rn(h)));for(const E of[-1,1]){const R=h+E*1.57;if(r)s["leg"+E].rotation.set(.238+.114*he(R)+.475*n+.343*_,0,E*(.083+.112*x));else{s["thigh"+E].rotation.set((E===1?-.259:.058)+.143*n-.126*_+.068*he(R)-.24*x*E,.112*E,E*(.09+.04*Rn(h))),s["knee"+E].rotation.set((E===1?.45:.14)+.209*n+.157*_+.091*he(R-1.3)+.275*d,.069*E,.027*E),s["tail"+E].rotation.set(.133+.22*n+.14*(v?x:0)+.136*he(R-.817),E*(.082*he(.75*h)-.107),E*(.099+.058*Rn(R))),s["hip"+E].rotation.set((E===1?-.169:.052)+.063*n+.028*Rn(R)-.162*x*E,.01*E,E*(.102+.043*he(R-.553)+_*.038));const L=E===-1&&p,D=L?.411:y?-1.139:v?.572:-.324,N=L?-1.01:y?-.556:v?.889:-.295,B=L?.728:y?.483:.847,G=L?-.821:v?.552:1.179,k=_*B+x*G,j=.098+.097*he(h+.422)+.26*n+.829*m;s["arm"+E].rotation.set(.118+.094*he(R)+.19*n+D*_+N*x-.291*m,E*(-.063+.153*u+.092*_+(L?.627:-.141)*x),E*(j+k-.19*d),"YZX"),s["plate"+E].rotation.set(-.137*_+.221*x,-.169*_*E,-E*(.79*j+.67*k)),s["elbow"+E].rotation.set(-.235+.123*he(R-1.08)-.115*n-(y?.437:.318)*_+(L?.196:-.063)*x-.216*m,E*(-.036+.061*he(h)),E*(-.145-.088*Rn(R)-.187*_+.171*x)),s["palm"+E].rotation.set(.053+.147*Rn(R-1.244)+.347*_-.348*w,-.2*E,E*(-.074+.113*he(h)))}if(s["wing"+E]){const L=r?.413*he(2.11*h):.126*he(h+.45),D=r?.045:a?.193:-.157;s["wing"+E].rotation.set(.053*Rn(h)+.17*n,E*(.198+.082*he(h-.638)+.419*n+.173*d-.147*x),E*(D+L+.196*_-.335*x+.102*g+.43*m-.465*d),"YXZ"),s["fan"+E].rotation.set(.044*he(.763*h),E*(.043+.168*he(h-.592)+.224*n+.163*_),E*((r?-.134:a?.023:-.276)+(r?.327*he(2.11*h-1.02):.157*he(h-.776))-.25*_+.246*w-.438*d))}}o.set(.73+.16*he(h*1.1)+.75*_+.824*m+.483*d,.668*g+.31*_+.117*x,.457*mf(t.flash/.12)+.021*w+.067*m,d*(a?3.91:1.82))}const{sin:gi,cos:Is,PI:Ll,max:n0,min:i0,pow:Qy}=Math,Vs=i=>i0(1,n0(0,i));function Sn(i){return i=Vs(i),i*i*(3-2*i)}function Wi(i){return 1-(1-Vs(i))**3}function en(i){const t=gi(i*16.173)*21345.6159;return t-Math.floor(t)}function Mn(i,t,e,n,s,o){const a=Is(e),r=gi(e);return i.set(t.x+a*n+r*o,t.y+s,t.z+a*o-r*n)}class tx{constructor(t){this.ink=t}ink;a=new I;b=new I;c=new I;d=new I;v=new I;w=new I;density=1;arc(t,e,n,s,o,a,r,c,l,h,d=0,f=0,u=.63){if(h<.006||n<.005||Math.abs(r-a)<.015)return;const m=Math.max(8,Math.ceil(Math.abs(r-a)*(5+4*this.density))),g=Is(o),v=gi(o),{a:p,b:y,c:_,d:x}=this;for(let w=0;w<=m;w++){const S=w/m,A=a+(r-a)*S,T=gi(A),b=Is(A),M=c*(.11+.89*Qy(gi(S*Ll),.64)),E=n-M*.64,R=n+M*.36,L=s+f*(S-.5);Mn(y,t,e,g*T*E,L+v*T*E,b*E),Mn(_,t,e,g*T*R,L+v*T*R,b*R),w>0&&this.ink.segment(p,y,_,x,(w-1)/m,S,l,h,u,d),p.copy(y),x.copy(_)}}burst(t,e,n,s,o,a,r,c=O.white,l=.32,h=.72,d=.7){if(e<0||e>=1)return;const f=Math.ceil(n*this.density),u=this.v,m=this.w;for(let g=0;g<f;g++){const v=d+g*13.322,p=Je*en(v+1.3),y=.66+en(v+1.9)*.63,_=e*y;if(_>=1)continue;const x=(1-(1-_)*(1-_))*(.17+.84*en(v+.82)),w=gi(p)*s*x,S=Is(p)*s*x,A=o*(.21+.76*en(v+3.17)),T=_*A*1.64-o*h*_*_;u.set(t.x+w,t.y+T,t.z+S);const b=i0(1,(1-_)*2.1),M=(.54+.94*en(v+.214))*(1-.64*_)*a,E=g%3===1?c:r;if(g%7===1?this.ink.spark(u,M*2.26,E,b,p+_*2.18,.76,9):g%4===3?this.ink.glow(u,M*1.71,E,.76*b,.67):this.ink.spark(u,M,E,b,p+_*2.2,.57,1.26),_<.71&&l>0&&g%3!==1){const R=l*(1-_);m.set(u.x-w*R,u.y-(A*1.64-o*h*2*_)*.08,u.z-S*R),this.ink.trace(m,u,M*.48,E,b*.85)}}}whirl(t,e,n,s,o,a,r,c=1,l=1,h=1){if(c<.005)return;const d=this.v,f=this.w,u=Math.ceil(n*this.density);for(let m=0;m<u;m++){const g=e*(.62+en(m+.69)*.63)+m*.61803,v=g-Math.floor(g),p=v*Je*h*l+m*2.395,y=(.56+en(m*3.54)*.43)*s*(.48+.52*gi(Ll*v)),_=a*(.64+.78*en(m*2.33)),x=gi(v*Ll)*c;d.set(t.x+Is(p)*y,t.y+v*o,t.z+gi(p)*y),m%4===1?(f.set(t.x+Is(p-.11*l)*y,d.y-.078*o,t.z+gi(p-.11*l)*y),this.ink.trace(f,d,_*.61,r,x*.83)):m%7===0?this.ink.glow(d,_*1.51,r,.71*x,.36):this.ink.spark(d,_,r,x,p*.51,.53,m%3?2:9)}}flare(t,e,n,s=1,o=0){this.ink.glow(t,e*1.15,n,s*.76,.54),this.ink.spark(t,e,n,s,o,.64,14),this.ink.spark(t,e*.69,O.white,s,o+.92,.97,21),this.ink.glow(t,e*.171,n,s*.54,.86,6.36)}starfall(t,e,n){const s=5+Math.ceil(13*this.density),{ink:o,v:a,w:r}=this;for(let c=0;c<s;c++){const l=c*2.407+.73,h=.51+.42*en(c*8.6+4.28),d=c===0?0:h*n,f=t.x+Is(l)*d,u=t.z+gi(l)*d,m=c===0?0:.134+.639*c/(s-1),g=e-m;if(g<-.371||g>.226)continue;const v=Vs(-g/.359)*12.73,p=Vs((.219-g)/.438)*16.9,y=(1-Sn(g/.213))*Sn((g+.366)/.163),_=c%3===1?O.frost:O.honey,x=c===0?1.413:1;a.set(f+v*.247,t.y+v+.12,u-v*.175),r.set(f+p*.247,t.y+p+.12,u-p*.175),o.trace(a,r,.414*x,c%3===1?O.sapphire:O.gold,.66*y),o.trace(a,r,.147*x,_,.938*y),o.trace(a,r,.053*x,O.white,.974*y),o.glow(a,.807*x,_,.732*y,.47),o.spark(a,.647*x,O.white,y,.278,.571),g>=0&&(o.wave(a,Wi(g*5.3)*.973,_,y*.85,.057),this.a.set(f-.703,t.y+.173,u-.26),this.b.set(f+.68,t.y+.173,u+.256),o.trace(this.a,this.b,.147,_,y))}}rain(t,e,n,s,o,a,r=0){const c=Math.ceil(n*this.density);for(let l=0;l<c;l++){const h=e*1.61-en(l+r+.333)*.61;if(h<0||h>1)continue;const d=l*2.417,f=l===0?0:s*(.03+.92*en(l*2.43)),u=t.x+Is(d)*f,m=t.z+gi(d)*f,g=n0(0,1-h*1.38)*o,v=n0(0,1-h*1.03)*o;this.v.set(u+g*.22,t.y+g+.09,m-g*.13),this.w.set(u+v*.22,t.y+v+.09,m-v*.13);const p=i0(1,h*6,(1-h)*4);this.ink.trace(this.v,this.w,l===0?.33:.176,a,.93*p),this.ink.trace(this.v,this.w,l===0?.116:.042,O.white,.98*p),this.ink.spark(this.v,l===0?.63:.31,a,p,.26,.38),g<.1&&this.ink.wave(this.v,(h-.71)*3.15,a,p*.77,.038)}}}const Dl=new I;class ex{constructor(t){this.parent=t}parent;library=new Map;actors=new Map;waiting=new Map;p=new I;q=new I;closed=!1;template(t,e,n){let s=this.library.get(t);return s||(s=$y(e,n),this.library.set(t,s)),s}async prepare(){for(const t of["warden","watcher","herald","boss"])for(const e of[!1,!0]){if(await new Promise(o=>setTimeout(o,0)),this.closed)return;const n=t+(e?"":"-far");if(this.library.has(n))continue;const s=this.template(n,t,e);this.waiting.set(n,[Ud(s)])}}retire(t){const e=t.model;e.mesh.removeFromParent();let n=this.waiting.get(t.key);n||this.waiting.set(t.key,n=[]),n.length<3?n.push(e):e.dispose()}figure(t,e){let n=this.actors.get(t.id);const s=t.kind+(e?"":"-far");if(n?.key!==s){const o=n?.kind===t.kind?n:void 0,a=o?.walk??0;n&&this.retire(n);const r=this.waiting.get(s)?.pop()??Ud(this.template(s,t.kind,e));r.mesh.name=t.name,this.parent.add(r.mesh),n={model:r,walk:a,key:s,kind:t.kind,seen:!0,state:t.state,held:o?.held},this.actors.set(t.id,n)}return n}draw(t,e,n,s,o,a){for(const c of this.actors.values())c.seen=!1;const{ink:r}=e;for(const c of t){if(c.state==="death"&&c.phase>=1)continue;const l=c.kind==="boss",h=c.kind==="herald",d=c.kind==="watcher",f=n.distanceToSquared(c.pos),u=this.actors.get(c.id);u&&u.state!==c.state&&(u.held=Zy(u.model,c),u.state=c.state);const m=(l?37:21)+(u?.key===c.kind?3:0),g=f<m*m&&(a!=="low"||l&&f<168),v=this.figure(c,g),{mesh:p,bones:y}=v.model;v.seen=!0,v.walk+=((c.state==="chase"?1:0)-v.walk)*(1-Math.exp(-o*10)),p.position.copy(c.pos),p.rotation.y=c.yaw,p.castShadow=a!=="low"&&(c.state!=="death"||c.phase<.34),p.receiveShadow=a!=="low",Jy(v.model,c,s,v.walk),v.held&&!Ky(v.model,c,v.held)&&(v.held=void 0),p.updateMatrixWorld(!0);const _=l?1:d?.32:h?.356:.296,x=c.state==="death"?1-Sn(c.phase*1.4):1,w=h||c.stage===2?O.rose:O.violet,S=this.q.copy(c.pos);if(S.y+=.057,r.shadow(S,5.23*_,.36*x),r.shadow(S,2.41*_,.42*x),c.barrier&&c.barrier>0){const b=c.barrier;r.seal(S,1.61*c.radius,O.violet,.48+b*.19,s*.45),r.wave(S,1.65*c.radius,O.lilac,.86,.059),Dl.copy(c.pos),Dl.y+=c.height*.876,r.ward(Dl,c.height*1.105,O.violet,.59+.22*b,c.yaw+.14*Math.sin(s*1.33),s*.467);const M=c.height*.71;for(let E=0;E<2;E++){const R=s*(E?1.49:-1.213)+E*3.34;e.arc(c.pos,0,c.radius*(E?1.35:1.47),M*(E?.893:1.23),E?.34:-.42,R,R+4.82,l?.178:.083,O.violet,.632+.293*b,s*.63,0,.32)}e.whirl(S,s*.53,16,c.radius*1.72,c.height*1.49,.102,O.lilac,.53+b*.33,-1,.55)}if(c.state==="spawn"){const b=c.phase,M=c.radius*1.96;r.seal(S,M*(.73+.27*b),w,Math.sin(b*Math.PI)*.87,s*.55),r.wave(S,M*(1.38-b),O.lilac,.79*(1-b),.045),r.pillar(S,M*.7,c.height*2,w,.41*(1-b)),e.whirl(S,s*.69,17,M*.73,c.height*1.6,.12,w,1-b)}const A=d?this.p.set(0,-.071,.488):this.p.set(0,1.362*_,1.197*_);A.applyMatrix4(y.chest.matrixWorld);const T=c.state==="windup"?Sn(c.phase):c.state==="awaken"?1:0;r.glow(A,(1.41+T*.81)*_,w,(.32+.24*T)*x,.041),r.spark(A,(.74+T*.29)*_,O.lilac,(.64+.27*T)*x,s*.18,.74,19),T>.025?(r.glow(A,.58*_,O.fire,.71*T,.32),e.whirl(S,s*.61,14,c.radius*1.65,c.height*1.12,.103,O.rose,T*.87,1,.43)):l&&c.hp>0&&e.whirl(S,s*.374,22,3.86,6.8,.184,w,.77,1,.54)}for(const[c,l]of this.actors)l.seen||(this.retire(l),this.actors.delete(c))}clear(){for(const t of this.actors.values())this.retire(t);this.actors.clear()}dispose(){this.closed=!0,this.clear();for(const t of this.waiting.values())for(const e of t)e.dispose();this.waiting.clear();for(const t of this.library.values())t.geometry.dispose();this.library.clear()}}const{sin:ei,cos:eo,PI:xc}=Math,{sable:zd,indigo:nx,gold:wn,gilt:bn,tarnish:Mo,pewter:ix,pearl:sx,milk:gf,azure:s0,aqua:mr,ember:vf,soul:ox,ruby:rx,iris:ax,amethyst:cx,dawn:la}=Ie,lx={seal:O.jade,treasure:O.honey,shard:O.petal,potion:O.jade,resonance:O.frost,ring:O.frost},hx={seal:.53,treasure:.04,shard:1.16,potion:.83,resonance:1.51,ring:0},ha=[s0,mr,mr,gf],Zr=[Mo,wn,vf,la];function dx(i){i.stack([[0,.36,.274,Mo],[.061,.44,.337,bn],[.092,.439,.339,wn],[.108,.407,.318,nx],[.278,.438,.351,zd],[.304,.467,.366,wn],[.329,.469,.373,bn],[.36,.45,.355,zd],[.388,.466,.369,bn],[.417,.451,.367,wn],[.443,.427,.35,ix],[.502,.391,.309,sx],[.579,.291,.224,gf],[.612,.162,.135,bn],[.639,.121,.091,Mo],[.648,.006,.006,Mo]],12);for(let t=0;t<6;t++){const e=t*Je/6;i.frameAt([0,0,0],[1,1,.792],[0,e,0],()=>{i.blade([[0,.047,.413,.102,.047],[0,.172,.434,.056,.047],[0,.336,.451,.113,.062],[0,.518,.376,.084,.039],[0,.646,.109,.031,.025]],"gold",5),i.star([0,.334,.528],.111,.165,.054,wn,bn,.326),i.gem([0,.337,.574],.043,.077,.031,ha),i.blade([[.117,.332,.455,.009,.011],[.206,.215,.391,.062,.047],[.321,.332,.338,.006,.015]],"scroll",5)})}i.gem([0,.719,0],.093,.147,.091,Zr),i.star([0,.74,.102],.104,.146,.027,vf,la)}function ux(i){for(let t=0;t<6;t++)i.frameAt([0,0,0],1,[0,0,t*Je/6],()=>{i.blade([[0,.015,0,.03,.024],[0,.121,.027,.076,.069],[0,.236,.039,.096,.038],[0,.328,-.011,.039,.036],[0,.359,-.083,.004,.009]],[[-1,0,wn],[-.84,.19,bn],[-.76,.32,rx],[0,1,ox],[.75,.35,ax],[.85,.18,bn],[1,0,wn],[0,-.76,cx],[-1,0,wn]],5),i.blade([[.067,.116,-.057,.007,.016],[.119,.215,-.067,.052,.026],[.177,.292,-.145,.005,.011]],"gold",5)});i.arc([0,0,-.126],.303,.303,.012,.012,void 0,"scroll",32),i.star([0,0,.119],.157,.236,.043,wn,la),i.gem([0,0,.151],.067,.093,.048,Zr)}function fx(i){i.stack([[-.257,.012,.014,wn],[-.197,.11,.115,bn],[-.177,.119,.129,s0],[-.092,.163,.168,mr],[.012,.165,.167,mr],[.104,.122,.126,s0],[.14,.081,.081,wn],[.18,.082,.084,bn],[.19,.061,.06,Mo],[.231,.081,.081,wn],[.246,.083,.082,bn],[.262,.008,.009,Mo]],10);for(let t=0;t<6;t++)i.frameAt([0,0,0],1,[0,t*Je/6,0],()=>{i.blade([[0,-.214,.093,.039,.02],[0,-.052,.173,.024,.018],[0,.085,.138,.013,.014],[0,.146,.079,.035,.014]],"scroll",5),i.star([0,-.072,.179],.051,.077,.022,wn,bn)});i.gem([0,.286,0],.049,.099,.049,ha)}function px(i){i.arc([0,0,-.081],.529,.695,.031,.028,void 0,"gold",36),i.star([0,0,-.072],.664,1.166,.139,wn,bn),i.pair(()=>{i.blade([[.009,-1.188,-.058,.004,.006],[.21,-.731,.084,.083,.066],[.37,-.297,.115,.129,.079],[.419,.126,.057,.083,.071],[.314,.611,-.055,.028,.033],[.012,.875,-.138,.005,.008]],"ivory",10),i.blade([[.14,-.679,.179,.003,.008],[.376,-.313,.191,.067,.049],[.567,-.055,.109,.056,.063],[.772,.249,-.129,.005,.012]],"gold",8),i.blade([[.371,.024,.114,.004,.004],[.558,.124,.075,.032,.042],[.724,.488,-.027,.079,.061],[.683,.776,-.139,.005,.008]],"plume",7),i.gem([.529,.024,.141],.044,.093,.037,Zr)}),i.gem([0,.022,.106],.292,.709,.21,ha,10,.59),i.star([0,.023,.327],.209,.484,.069,mr,la,.196),i.gem([0,.823,.046],.067,.13,.048,Zr),i.gem([0,-.813,.046],.071,.131,.048,Zr)}function mx(i){i.arc([0,0,0],1.032,1.032,.021,.027,void 0,"gold",60),i.arc([0,0,0],1.086,1.086,.008,.01,void 0,"scroll",60);for(let t=0;t<8;t++)i.frameAt([0,0,0],1,[0,0,t*xc/4],()=>{const e=t%2===0;i.star([0,1.06,.029],e?.127:.072,e?.216:.11,.04,wn,bn,.296),i.gem([0,1.06,.058],e?.044:.027,e?.083:.044,.023,ha,6),e&&i.pair(()=>{i.blade([[.029,1.075,0,.018,.019],[.14,1.127,.019,.044,.034],[.242,1.129,.026,.021,.026],[.326,1.166,.012,.001,.003]],"plume",5),i.wire([[.118,1.031,0],[.253,1.028,.003],[.408,.954,.006]],.009,bn,4)})})}function gx(i){i.frameAt([0,0,0],1,[xc/2,0,0],()=>{i.star([0,0,0],.54,.54,.088,wn,bn,.304),i.arc([0,0,0],.324,.324,.026,.031,void 0,"gold",20);for(let t=0;t<4;t++)i.frameAt([0,0,0],1,[0,0,xc/2*t],()=>{i.star([0,.491,0],.081,.143,.062,Mo,bn,.372)})}),i.gem([0,.13,0],.176,.416,.181,ha),i.star([0,.134,.164],.089,.191,.038,mr,la)}const vx={seal:gx,treasure:dx,shard:ux,potion:fx,resonance:px,ring:mx},yx=new Ht(1,1,1),xx=new Ht(.383,.376,.489);class _x{constructor(t){this.parent=t}parent;piles=new Map;metal=ff();pivot=new Ye;clip=new jt;frustum=new Sc;bounds=new Ni;p=new I;q=new I;pile(t){let e=this.piles.get(t);if(!e){const n=new uf;vx[t](n);const s=n.finishModel().geometry;e=new wc(s,this.metal.material,24),e.name="Resonance · "+t,e.count=0,e.frustumCulled=!1,this.piles.set(t,e),this.parent.add(e)}return e}clear(){for(const t of this.piles.values())t.count=0}draw(t,e,n,s,o,a){this.clear(),this.metal.pulse.x=.84+.12*ei(e*3.04);const r=o==="low",c=s.position;this.clip.makeRotationFromQuaternion(s.quaternion).setPosition(c).invert().premultiply(s.projectionMatrix),this.frustum.setFromProjectionMatrix(this.clip);for(const l of t){const{kind:h,pos:d,radius:f,yaw:u,active:m,id:g}=l,v=h==="seal",p=h==="ring",y=h==="resonance",_=h==="treasure",x=d.distanceToSquared(c),w=v?72:p||y?r?62:95:r?37:59;if(x>w*w||(this.bounds.center.copy(d),p||(this.bounds.center.y+=y?2.49:1.11),this.bounds.radius=y?5.97:p?f*1.39:v?f+2.16:2.36,!this.frustum.intersectsSphere(this.bounds)))continue;const S=this.pile(h),A=S.count;if(A>=24)continue;const T=lx[h],b=e*2.29+g*.784,M=.5+.5*ei(b),E=this.pivot,R=E.position;R.copy(d),R.y+=hx[h]+(p||_?0:.107*ei(b)),E.scale.setScalar(p?f:_?1.28:1);const L=Math.atan2(c.x-d.x,c.z-d.z);if(v){const B=1-Sn((d.distanceTo(a)-.44)/1.051),G=Math.max(B,Sn((l.charge??0)/.338));E.scale.y=1-.93*G,R.y+=(d.y+.061-R.y)*G,E.rotation.set(.021,e*.69,0)}else p?E.rotation.set(0,u,e*.115,"YXZ"):_?E.rotation.set(0,g*2.426,0):y||h==="shard"?E.rotation.set(.06*eo(b),L+.49*ei(e*.997),.116*ei(e*1.146),"YXZ"):E.rotation.set(.09*eo(b),e*1.15,.12*ei(b),"YXZ");E.updateMatrix(),S.setMatrixAt(A,E.matrix),S.setColorAt(A,m?yx:xx),S.count++;const D=this.p,N=this.q;if(v){const B=l.charge??0;if(D.copy(d),D.y+=.064,n.shadow(D,f*1.08,.353),n.seal(D,f,m?O.ice:O.cloud,m?.968:.635,e*.21),n.dial(D,f,m?O.honey:O.cloud,m?.986:.611,B),m){n.wave(D,f,O.ice,.94,.043),n.wave(D,f*.672,T,.76,.018),n.pillar(D,.449+B*.489,2.9+B*1.6,T,.39+.093*M),n.spark(R,.449+.172*M,O.white,.91,e*.22),N.set(d.x+ei(Je*B)*f*.927,D.y+.08,d.z-eo(Je*B)*f*.927),n.glow(N,.39,O.gold,.76),n.spark(N,.27,O.honey,.91,e*.52);for(let G=0;G<12;G++){const k=e*.61+Je*G/12;N.set(d.x+eo(k)*f*.891,D.y+.194+.275*(1+ei(b+G)),d.z+ei(k)*f*.891),n.spark(N,.099+.085*B,G%3?T:O.honey,.78,k*.16,.45)}}}else if(p){if(!m){n.wave(R,f,O.ice,.32,.031,u);continue}n.current(R,f,u,e);const B=e*.71%1;n.wave(R,f*(1-B*.45),O.honey,.81*(1-B),.054,u);const G=r?8:12;for(let k=0;k<G;k++){const j=e*1.024+Je*k/G,Y=k%(G/4)===0,q=f*(Y?.923:1.129);D.set(eo(j)*q,ei(j)*q,0).applyAxisAngle(Mx,u).add(R),Y?(n.glow(D,.62,O.frost,.789,.44),n.spark(D,.617,O.white,.992,j*.32,.69,8)):n.spark(D,.31+.12*ei(b+k*4.17),O.honey,.93,j*.32)}}else{D.copy(d),D.y+=.056,n.shadow(D,_?1.02:y?1.44:.624,_?.47:.28),y&&(n.seal(D,2.141,O.ice,.928,e*.36),n.wave(D,2.171,O.honey,.77,.035),n.pillar(D,.878,6.52,T,.362)),N.copy(R),_&&(N.y+=.973),n.pillar(N,y?.394:_?.283:.219,y?5.4:_?2.015:1.438,_?O.gold:T,.69+.19*M);const B=(_?.53:y?.92:.45)*(.92+.21*M);if(n.glow(N,B,T,.66,.065),D.copy(N),D.y+=_?.031:y?1.157:.331,n.spark(D,y?.54:.24+.069*M,_?O.white:T,.91,e*.28),x<725)for(let G=0;G<(r?4:8);G++){const k=G*2.617+e*.843,j=(G*.618+e*.49)%1,Y=(y?.72:_?.51:.35)*(.727+.27*eo(k));D.set(eo(k)*Y,(y?2.05:1.173)*j-.29,ei(k)*Y).add(N),n.spark(D,.044+.08*j,G%2?T:O.white,.93*ei(j*xc),k,.51,4)}}}for(const l of this.piles.values())l.visible=l.count>0,l.visible&&(l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0))}dispose(){for(const t of this.piles.values())t.removeFromParent(),t.geometry.dispose(),t.dispose();this.piles.clear(),this.metal.material.dispose()}}const Mx=new I(0,1,0),rr=96,Od=new Map,{sin:bx,min:yf,max:_c,floor:wx,PI:Sx}=Math,Gd=new I,Il=new I,Ul=new I,Vd=new I,Hd=new I,Xo=new I,Ha=new I;function Ex(i){let t=Od.get(i);if(t)return t;t=new Float32Array((rr+1)*6);const e=new Ka,n={action:i,phase:0,speed:0,vy:0,turn:0,viewer:!1,pose:0,combat:!0,lookX:0,lookY:0};for(let s=0;s<=rr;s++){n.phase=s/rr,Zu(e,s/rr,n);const o=e.right.hand,a=e.prop;t[s*6]=o.x,t[s*6+1]=o.y-.023,t[s*6+2]=o.z,t[s*6+3]=a.x,t[s*6+4]=a.y,t[s*6+5]=a.z}return Od.set(i,t),t}function no(i,t,e,n,s,o){const a=n*rr,r=yf(rr-1,_c(0,wx(a))),c=r*6,l=Vs(a-r),h=1-l,d=e[c]*h+e[c+6]*l+s*(e[c+3]*h+e[c+9]*l),f=e[c+1]*h+e[c+7]*l+s*(e[c+4]*h+e[c+10]*l),u=e[c+2]*h+e[c+8]*l+s*(e[c+5]*h+e[c+11]*l);return Mn(i,t.pos,t.yaw,d,_c(.067,f+o),u)}function Tx(i,t,e){const{ink:n}=i,s=t.phase,o=e==="attack3",a=e==="q",c=o?.56:a?.45:e==="attack2"?.46:.42,l=c-(o?.159:.237),h=c+(o?.137:.232),d=_c(l,s-(o?.264:.372)),f=yf(h,s+.02);if(d>=f)return;const u=Sn((s-l)*7.36)*(1-Sn((s-c-.09)*3.041));if(u<.012)return;const m=Ex(e),g=o?O.gold:a?O.frost:O.ice,v=_c(8,Math.ceil((f-d)*77));for(let y=0;y<3;y++){const _=y===0?o?1.181:1.119:y===1?.243:.109,x=y===0?1.025:y===1?1.286:.748,w=y===0?0:y===1?.042:-.038,S=u*(y===0?1:.83);for(let A=0;A<=v;A++){const T=A/v,b=d+(f-d)*T,M=_*(.34+.66*bx(Sx*T)**.644);no(Il,t,m,b,x-.64*M,w),no(Ul,t,m,b,x+.36*M,w),A&&n.segment(Vd,Il,Ul,Hd,(A-1)/v,T,y===0?g:y===1?O.frost:O.honey,S,.32,s*4.68),Vd.copy(Il),Hd.copy(Ul)}}for(let y=0;y<6;y++){const _=d+(f-d)*(y/6),x=d+(f-d)*((y+1)/6);no(Xo,t,m,_,1.051,.007),no(Ha,t,m,x,1.051,.007),n.trace(Xo,Ha,.115,g,u*.78),n.glow(Xo,.232,g,u*.521,.16)}no(Gd,t,m,f,1.052,0),i.flare(Gd,o?.493:.397,o?O.honey:O.frost,u*.851,s*1.34);const p=Math.ceil(23*i.density);for(let y=0;y<p;y++){const _=d+(f-d)*en(y+.47),x=.375+en(y+.285),w=(f-_)*.69,S=(en(y+.08)-.41)*w*1.88;no(Xo,t,m,_,x,S),no(Ha,t,m,_,x-.205,S*.58);const A=y%3===0?O.honey:g;y%2&&n.trace(Ha,Xo,.041,A,u*.81),n.spark(Xo,.054+en(y+2.587)*.109,A,u,2*_,.718,3)}}const{sin:yi,cos:go,PI:ki,min:xf}=Math;function Ax(i,t,e){const{ink:n}=i,{action:s,phase:o,pos:a,yaw:r}=t,c=da,l=bo;if((s==="attack1"||s==="attack2"||s==="attack3"||s==="q")&&(Tx(i,t,s),s==="attack3"&&o>.548)){const h=Vs((o-.548)*2.61);c.copy(a),c.y+=.067,n.wave(c,Wi(h)*2.54,O.honey,.91*(1-h),.071),n.seal(c,.34+Wi(h)*1.72,O.gold,.536*(1-h),r+h*.9),Mn(c,a,r,0,.081,1.63),i.burst(c,h,13,1.14,.834,.085,O.honey,O.frost,.46,.981,.442)}if(s==="guard"&&(Mn(c,a,r,0,1.034,.623),n.seal(c,.992+.031*yi(e*3),O.honey,.78,e*.48,r),n.wave(c,.97,O.frost,.71,.029,r),n.wave(c,.731,O.honey,.526,.018,r),n.glow(c,.71,O.honey,.254,.17),i.whirl(a,e*.42,10,.671,1.74,.083,O.honey,.72)),t.perfect>0&&(i.whirl(a,e*.757,15,.69,1.86,.113,O.honey,.81),i.arc(a,r,.643,.949,.528,e*3,e*3+4.5,.079,O.honey,xf(1,t.perfect*1.44)*.86)),s==="e"||s==="r"){const h=s==="r",d=Vs(o/(h?.64:.55)),f=Sn(o*5)*(1-Sn((o-(h?.64:.55))*3.62));Mn(c,a,r,h?-.223:.23,h?1.25+1.48*Wi(d):1.42,h?.083:.469),i.flare(c,.291+.376*d,h?O.honey:O.spring,f,.27+e),l.copy(a),l.y+=.068,n.seal(l,(h?1.473:1.847)*(.66+.34*Wi(d)),h?O.honey:O.jade,.811*f,e*.552),i.whirl(a,e*.92,h?19:27,.896,h?2.86:1.85,.109,h?O.honey:O.spring,f)}if(t.gliding||t.flying){const h=Math.min(1,t.vel.length()/10),f=Math.hypot(t.vel.x,t.vel.z)>.2?Math.atan2(t.vel.x,t.vel.z):r;for(let u=0;u<Math.ceil(25*i.density);u++){const m=e*(1.45+en(u+.2))+u*.481,g=m-Math.floor(m),p=(u%2?1:-1)*(.64+en(u+1.7)*2.176),y=.07+2.061*en(u+.85),_=.4-g*(1.7+h*2.375);Mn(c,a,f,p,y,_),Mn(l,a,f,p*1.032,y-.051,_-.43-.87*h),n.trace(c,l,.017+u%3*.012,u%4?O.frost:O.white,yi(ki*g)*(.266+.45*h)),u%4===2&&n.spark(c,.106,O.honey,.76*yi(ki*g),m,.47,7)}}}function Rx(i,t,e){for(const n of t)if(i.ink.warning(n),n.attack==="meteor"||n.attack==="burst"){const o=n.progress,a=da.copy(n.pos);if(a.y+=.076,i.ink.seal(a,n.radius*.843,O.red,.46+.23*o,-e*.97),i.ink.pillar(a,n.radius*.343,4.47,O.fire,.22*o),i.whirl(a,e*.62,13,n.radius,2.957,.107,O.rose,.84*o,1,.271),o>.71){const r=(o-.71)/.29;a.y+=.13+(1-r)*8.6,bo.copy(a),bo.y+=3.54,i.ink.trace(a,bo,.297,O.fire,.85),i.flare(a,.79,O.fire,.976,-e)}}}const Cx={step:.618,jump:.49,land:.731,flight:.856,glide:.631,dodge:.424,perfect:.663,guard:.266,counter:.516,q:.533,e:.708,r:1.118,release:1.16,hurt:.367,hit:.366,heal:.936,die:1.233,death:1.71,enemyStrike:.69,boss:2.23,awaken:1.91,victory:5.21,pickup:.812,ring:.698,level:1.639,potion:.941,resonance:1.95,checkpoint:.91,respawn:1.306},da=new I,bo=new I;function Px(i,t,e){const{ink:n}=i,{shape:s,pos:o,radius:a,yaw:r,width:c,attack:l}=t,h=da.copy(o),d=bo;h.y+=.077;const f=Wi(e*1.65),u=1-Sn(e*.98),m=a>6?1.23:.811;if(s==="cone"){const g=t.angle*.5,v=-g+2*g*Wi(e*2.277+.131),p=-g+2*g*Sn((e-.138)*1.85);v>p&&(i.arc(o,r,a*.89,m+.06,-.184,p,v,1.312*m,O.rose,u*.91,e*4,.23,.42),i.arc(o,r,a*.935,m+.154,-.184,p,v,.294*m,O.fire,u*.93,e*4),i.arc(o,r,a*.769,m-.086,-.184,p,v,.428*m,O.violet,u*.824,e*6),i.arc(o,r,a*.942,.093,0,p,v,.387*m,O.fire,u*.76,e*8));for(let y=0;y<4;y++){const _=(y/3-.5)*t.angle;Mn(d,o,r,yi(_)*a*.823,.084,go(_)*a*.823),i.burst(d,e,7,.577,.846,.113,O.fire,O.rose,.35,.656,y+.72)}}else if(s==="beam")for(let g=-2;g<=2;g++){const v=g*c*.214;Mn(h,o,r,v,.39+g%2*.19,.061),Mn(d,o,r,v,.63+g%2*.28,a),n.trace(h,d,.241+m*.16,g%2?O.rose:O.fire,.86*u),Mn(h,o,r,v,.113,a*f),i.burst(h,e,9,1.127,1.158,.118,O.rose,O.honey,.42,.517,3*g+.24)}else if(s==="ring"){const g=a-c;n.wave(h,g+c*f,O.rose,.97*u,.181),n.wave(h,g+c*f*.907,O.fire,.84*u,.251),n.wave(h,g,O.violet,.72*u,.138);for(let v=0;v<7;v++)i.arc(o,0,g+c*f,.28+.185*yi(e*3+v),.008,v*Je/7-e*.57,v*Je/7+.86-e*.57,1.636,O.fire,u*.935,e,.169,.32)}else{const g=l==="meteor"||l==="burst";n.wave(h,a*f,O.fire,.916*u,.13),n.wave(h,a*(.89*f+.045),O.rose,.796*u,.07),n.seal(h,a*.891,O.violet,.611*u,-e*.56),g?(d.copy(h),d.y+=10.31,n.trace(h,d,.657*u,O.fire,.96*u),n.trace(h,d,.216*u,O.white,.93*u),n.pillar(h,1.17,6.29,O.rose,.641*u),d.copy(h),d.y+=.16,i.flare(d,1.223,O.honey,.87*u,-e)):i.arc(o,0,a*f,.567,.032,-ki+e,ki+e,1.27,O.rose,.926*u,e,.02,.17),i.burst(h,e,32,a,2.154,.16,O.rose,O.fire,.639,.638,.718)}}function Lx(i,t,e,n){const{ink:s}=i,o=da.copy(t.pos),a=bo;o.y+=.081;const r=Wi(n*1.81),c=1-Sn(n);if(t.variant===1){const l=1-Sn(n*1.61);s.seal(o,3.44*r,O.ice,.623*l,t.yaw+n),s.wave(o,3.6*r,O.frost,.94*l,.075);for(let h=0;h<2;h++){const d=t.yaw+h*ki+n*4.637;i.arc(t.pos,t.yaw,1.581+1.873*r,1.061+n*.15,.18*go(h*ki),d-4.281,d,.83,O.frost,.96*l,n*8),i.arc(t.pos,t.yaw,1.783+1.886*r,1.081,.16*go(h*ki),d-3.541,d,.197,O.white,.798*l,n*5)}i.burst(o,n*1.32,41,3.574,1.736,.13,O.frost,O.honey,.58,.591,.874)}else if(t.variant===2){s.seal(o,5.2*(.709+.291*r),O.jade,.82*c,e*.519),s.seal(o,2.43,O.honey,.631*c,-e*.872),s.wave(o,5.2*r,O.spring,.96*c,.101),s.wave(o,5.2*r*.814,O.frost,.756*c,.059),i.whirl(o,e*.68,55,5.2*.807,3.49,.129,O.spring,c,-1,.421),i.burst(o,n,28,5.2,2.126,.156,O.spring,O.white,.27,.391,.887);for(let h=0;h<8;h++){const d=Je*h/8+e*.352;Mn(a,o,d,0,.053,5.2*.781*r),s.pillar(a,.361,2.11+.49*yi(d),h%2?O.honey:O.spring,.442*c),s.spark(a,.41,O.white,.86*c,n*.922),i.arc(o,0,5.2*(.61+.29*r),.346+.529*n,.034,d-1.057,d,.465,O.jade,.784*c,n*3,.327,.24)}}else{s.seal(o,6.8,O.gold,.859*c,e*.19),s.seal(o,6.8*.681,O.frost,.692*c,-e*.491),s.wave(o,6.8*r,O.honey,.926*c,.128),s.wave(o,6.8*(.22+.78*r),O.frost,.84*c,.063),s.pillar(o,1.476*(1-n),12.15,O.honey,.78*c),i.starfall(o,n,6.8),i.burst(o,n,62,6.09,3.214,.159,O.honey,O.frost,.58,.617,7.319);for(let h=0;h<5;h++){const d=h*Je/5+e*.358;i.arc(o,0,6.8*(.57+.43*r),.214+.42*n,0,d-1.31,d,.871,O.gold,.95*c,-n*8,.302,.47)}}}function Dx(i,t,e,n,s,o){const{ink:a}=i,{event:r,seed:c}=t,{type:l,pos:h,yaw:d,variant:f}=r,u=1-Sn(n),m=Wi(n),g=da.copy(h),v=bo;switch(g.y+=.065,l){case"step":case"jump":case"land":{const p=l==="step";f===2?(a.wave(g,(p?.53:1.11)*m,O.frost,u*.81,.021),a.wave(g,(p?.35:.89)*m,O.white,u*.63,.012),i.burst(g,n,p?5:18,p?.24:.81,p?.226:.571,.063,O.frost,O.white,.12,1.18,c)):p?f===1&&i.burst(g,n,3,.241,.172,.044,O.spring,O.honey,0,.93,c):(i.burst(g,n,17,.846,.349,.067,O.cloud,O.honey,.31,.924,c),a.wave(g,1.091*m,O.cloud,.46*u,.049));break}case"flight":case"glide":case"perfect":case"counter":{const p=l==="perfect"||l==="counter",y=p?O.honey:O.frost;a.seal(g,1.33+m*.81,y,.67*u,d+.92*n),a.wave(g,2.44*m,y,.88*u,.061),g.y+=1.067,i.burst(g,n,28,1.84,.734,.093,y,O.white,.46,.24,c),p&&(i.flare(g,1.6,y,.91*u,d+n),i.arc(h,d,.933+1.27*m,1.026,.334,-ki+n*2,ki+n*2,.649,y,.914*u,n,.08,.14));break}case"dodge":case"q":{const p=l==="q",y=p?O.ice:O.frost,_=e.player.pos;for(let x=0;x<(p?9:5);x++){const w=Je*x/(p?9:5),S=p?.526:.354;Mn(g,h,d,S*go(w),.798+S*yi(w),-.28),Mn(v,_,d,S*go(w+.14),.918+S*yi(w+.18),.08),a.trace(g,v,p?.114:.053,x%4?y:O.white,(p?.884:.69)*u)}g.copy(h),g.y+=.084,a.wave(g,m*(p?1.371:.839),y,.77*u,.038),i.burst(g,n,p?21:12,.831,.606,.089,y,O.white,.414,.418,c);break}case"guard":Mn(g,h,d,0,1.054,.672),a.wave(g,m,O.honey,.93*u,.073,d);break;case"e":a.wave(g,2.236*(1-m)+.137,O.spring,.823*u,.059);break;case"r":if(r.target){g.copy(r.target),g.y+=.084;const p=Vs(s/.8);a.seal(g,6.4*(.56+.44*Wi(p)),O.sapphire,.691*u,o*.429),a.wave(g,(1-p)*6.812,O.honey,.867*u,.079),p>.29&&p<1&&i.rain(g,(p-.29)/.71,11,4.74,15.874,O.honey,1.26)}break;case"release":Lx(i,r,o,n);break;case"hurt":case"hit":{const p=l==="hurt",y=f===1,_=p?y?O.honey:O.fire:y?O.honey:O.frost;if(p)g.y+=.94;else{const x=e.enemies.find(S=>S.id===r.enemy),w=x?x.radius*.83:.48;g.x-=yi(d)*w,g.z-=go(d)*w}i.flare(g,(y?1.225:.88)*(1-.53*n),_,.94*u,c+.79*n),i.burst(g,n,y?28:19,y?1.49:.92,.673,.109,_,O.honey,.632,.79,c);break}case"enemyStrike":r.telegraph&&Px(i,r.telegraph,n);break;case"die":e.state!=="victory"&&(a.seal(g,1.552,O.violet,.524*u,n*.86),i.whirl(g,o*.72,19,.789,2.88,.137,O.lilac,u),g.y+=.78,i.burst(g,n,29,1.56,1.601,.113,O.lilac,O.honey,.489,.621,c));break;case"death":a.wave(g,1.424*m,O.plum,.712*u,.046),i.whirl(g,o*.381,14,.923,1.459,.105,O.violet,u);break;case"ring":a.wave(h,2.276+m*1.879,O.frost,.937*u,.114,d),i.burst(h,n,31,3.08,1.557,.148,O.honey,O.frost,.621,.41,c);break;case"pickup":case"level":case"resonance":case"checkpoint":case"respawn":case"potion":case"heal":{const p=l==="level"||l==="resonance",y=l==="heal"||l==="potion"?O.spring:l==="respawn"||l==="checkpoint"?O.frost:O.honey;(p||l==="respawn")&&(a.seal(g,2.224*m,y,.873*u,o*.71),a.pillar(g,.961,3.92,y,.429*u),i.whirl(g,o*.62,23,1.088,3.16,.116,y,u)),l!=="heal"&&a.wave(g,m*(p?2.532:1.139),y,.68*u,.061),i.burst(g,n,p?32:15,p?1.169:.643,p?2.517:1.932,.097,y,O.white,.192,.341,c);break}case"boss":case"awaken":case"victory":{const p=l==="victory",y=p?O.honey:l==="awaken"?O.rose:O.violet,_=p?xf(1,n*4)*(1-Sn((n-.56)*2.271)):yi(ki*n);if(a.seal(g,7.913,y,.79*_,-o*.228),a.wave(g,m*12.764,y,.976*u,.144),a.wave(g,5.618*(1-n),O.honey,.72*u,.079),a.pillar(g,2.67,17.71,y,.537*_),i.whirl(g,o*.391,p?87:49,6.639,12.458,.183,y,_,1,.634),i.burst(g,n,51,9.382,6.568,.191,y,p?O.frost:O.lilac,.414,.597,c),v.copy(g),v.y+=4.849,p)i.flare(v,4.81,O.honey,yi(ki*n)*.88,o*.39),i.rain(g,n,23,8.936,19.317,O.frost,10.12);else for(let x=0;x<3;x++){const w=o*.789+x*Je/3;i.arc(g,0,4.36+1.01*yi(o),4.113,go(w)*.612,w,w+3.91,.917,y,_*.826,o,.864,.82)}break}}}class Ix{active=[];clear(){this.active.length=0}draw(t,e,n,s){for(const a of e){const r=Cx[a.type];r&&(a.type==="respawn"&&this.clear(),this.active.length>=72&&this.active.shift(),this.active.push({event:a,start:s,length:r,seed:en(s+a.variant*.17+a.pos.x)*Je}))}Rx(n,t.telegraphs,s);let o=0;for(let a=0;a<this.active.length;a++){const r=this.active[a],c=s-r.start;c<0||c>=r.length||(this.active[o++]=r,Dx(n,r,t,c/r.length,c,s))}this.active.length=o,Ax(n,t.player,s)}}let Ux=class{ready;cast;relics;fields;magic=new Ix;previous=-1;constructor(t){this.cast=new ex(t),this.relics=new _x(t),this.fields=new tx(new Ry(t)),this.ready=this.cast.prepare()}update(t,e,n,s,o,a){const r=t.time;r<this.previous&&this.reset();const c=this.previous<0?n:r-this.previous;this.previous=r;const l=this.fields;l.density=a==="high"?1:a==="medium"?.76:.49,l.ink.start(o),this.cast.draw(t.enemies,l,o.position,r,c,a),this.relics.draw(t.pickups,r,l.ink,o,a,t.player.pos),this.magic.draw(t,e,l,r),l.ink.finish()}reset(){this.previous=-1,this.cast.clear(),this.relics.clear(),this.magic.clear(),this.fields.ink.mesh.visible=!1}dispose(){this.reset(),this.cast.dispose(),this.relics.dispose(),this.fields.ink.dispose()}};const Fx=""+new URL("sky-DxWyqlHW.png",import.meta.url).href,kx=""+new URL("sky-BsSN_ew6.pmrem",import.meta.url).href;async function Nx(){const i=await fetch(kx),t=new Uint8Array(await new Response(i.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),e=384*512,n=new Uint16Array(e*4);for(let o=0;o<e;o++){for(let a=0;a<3;a++)n[4*o+a]=t[a*e+o]<<8|t[(a+3)*e+o];n[4*o+3]=15360}const s=new Ws(n,384,512,1023,1016);return s.mapping=306,s.minFilter=s.magFilter=1006,s.name="Alabaster • prefiltered sky",s.needsUpdate=!0,s}async function Bx(){const i=await new S0().loadAsync(Fx);i.colorSpace=ln,i.anisotropy=4;const t={pano:{value:i},t:{value:0},daybreak:{value:0},dusk:{value:0},title:{value:0},height:{value:0}},e=new un({side:1,depthWrite:!1,depthTest:!0,uniforms:t,vertexShader:`
      varying vec3 vRay;
      void main(){
        vRay=position;
        vec4 clip=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position=clip.xyww;
      }
    `,fragmentShader:`
      varying vec3 vRay;
      uniform float t,daybreak,dusk,title,height;
      uniform sampler2D pano;
      float noise(vec2 p){
        vec3 q=fract(vec3(p.xyx)*.1371);
        q+=dot(q,q.yzx+19.19);
        return fract((q.x+q.y)*q.z);
      }
      vec3 sky(vec3 d){
        float angle=atan(d.x,-d.z);
        float x=fract(.248+angle*.15915494);
        float y=.511+asin(clamp(d.y,-1.,1.))*.382;
        x+=.00072*sin(t*.043+angle*2.+y*4.)*smoothstep(.47,.8,y);
        // Blend two continuations across the longitude seam. Keep a pole
        // gradient for looking straight up while airborne.
        float u=.032+.936*x;
        vec2 uv=vec2(u,y);
        vec3 c=textureLod(pano,uv,0.).rgb;
        if(x<.026)c=mix(textureLod(pano,vec2(u+.936,y),0.).rgb,c,.5+.5*smoothstep(.0,.026,x));
        if(x>.974)c=mix(textureLod(pano,vec2(u-.936,y),0.).rgb,c,.5+.5*(1.-smoothstep(.974,1.,x)));
        c=mix(c,vec3(.017,.088,.238),smoothstep(.837,1.,d.y));
        c=mix(c,vec3(.68,.792,.91),smoothstep(.795,1.,-d.y));
        return c;
      }
      void main(){
        vec3 d=normalize(vRay);
        vec3 c=sky(d);
        vec3 sunVec=normalize(vec3(.763,.344,-.636));
        float a=max(0.,dot(sunVec,d));
        float bloom=pow(a,25.)*.142+pow(a,580.)*.76;
        vec3 warm=vec3(1.,.69,.344);
        float rays=sin(atan(d.x-sunVec.x,d.y-sunVec.y)*47.+.07*t)*.5+.5;
        c=c*vec3(.765,.899,1.06)*.90+warm*(bloom+.037*rays*pow(a,6.));
        // The sea below the islands has a separate translation from the sky.
        float below=smoothstep(.025,.28,-d.y);
        if(below>.0){
          vec3 parallax=normalize(d*(99.+height)+vec3(sin(cameraPosition.x*.006)*32.,0.,sin(cameraPosition.z*.006)*32.));
          vec3 low=sky(normalize(parallax+vec3(sin(.0044*t),0.,sin(.00307*t))*.17));
          c=mix(c,low*vec3(.84,.93,1.03),.56*below);
        }
        vec3 amber=vec3(1.13,.63,.51)*pow(max(c,vec3(0.)),vec3(.89,.84,.70));
        c=mix(c,amber,daybreak*.55);
        // Moonlit viewing stage.
        c=mix(c,vec3(.015,.039,.087)+c*vec3(.048,.10,.245),dusk);
        c+=dusk*vec3(.47,.68,1.)*step(.9987,noise(floor(d.xy*447.+d.z*17.)));
        c+=.016*title;
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),n=new ae(new xr(3,3,3),e);return n.frustumCulled=!1,n.name="Above the cloud sea",n.renderOrder=3e3,{mesh:n,uniforms:t,dispose:()=>{n.removeFromParent(),n.geometry.dispose(),e.dispose(),i.dispose()}}}class zx{sky;env;key=new al;rim=new al;fill=new al;hemi=new Hp;fog=new u0(12771576,.0042);scene;renderer;offset=new I;centre=new I;radius=-1;lastQuality="";sun=new I(43,69,-35).normalize();rotation=new bi;frame=0;up=new I(0,1,0);ready;constructor(t,e){this.scene=t,this.renderer=e,t.fog=this.fog,t.background=new Ht(11854588),t.add(this.hemi,this.key,this.key.target,this.rim,this.fill),this.rim.target=this.fill.target=this.key.target,this.ready=Promise.all([Bx(),Nx()]).then(([n,s])=>{this.sky=n,this.env=s,t.add(n.mesh),t.environment=s}),e.shadowMap.type=2,e.shadowMap.autoUpdate=!1,this.key.shadow.intensity=.76,this.key.shadow.camera.near=.05,this.key.shadow.camera.far=165,this.key.shadow.bias=-32e-5,this.key.shadow.normalBias=.021}update(t,e,n,s,o,a){const{key:r,rim:c,hemi:l,fill:h,scene:d,sky:f,fog:u}=this,m=t==="field",g=t==="title",v=t==="moon",p=t==="sunset",y=t==="reunion",_=!m&&!g&&!y,x=f.uniforms;f.mesh.visible=!_,x.daybreak.value=a?1:0,x.title.value=g?1:0,x.t.value=o,x.height.value=s.position.y,u.color.set(a?16176323:12574192),u.density=y?.0081:g?.0061:_?.0021:.00357,l.color.set(v?13426175:14479103),l.groundColor.set(v?7505333:15191740),l.intensity=m?1.04:y?1.16:v?.89:1.31,d.environmentIntensity=m?.516:v?.38:.56;const w=this.centre.copy(n);m||(w.y+=1.38),r.target.position.copy(w),r.color.set(y?16767150:v?13361151:p?16764055:a&&m?16767664:16772058),r.intensity=y?2.44:m?3.18:v?1.57:g?2.33:2.08;const S=this.offset;m?S.copy(this.sun):(S.set(y?.91:p?.84:-.61,y?.572:v?.43:.72,v?.64:.94).normalize(),g&&S.applyQuaternion(s.quaternion)),r.position.copy(w).addScaledVector(S,58),m?(this.rotation.setFromAxisAngle(this.up,Math.atan2(s.position.x-w.x,s.position.z-w.z)),S.set(.64,.38,-.65).applyQuaternion(this.rotation)):(S.set(p||y?-1:1,.57,-.82),g&&S.applyQuaternion(s.quaternion)),c.position.copy(w).addScaledVector(S,12),c.color.set(y?16766360:v?7711231:p?16756579:g?16767890:11918335),c.intensity=y?4.1:m?.535:v?3.15:g?3.12:2.35,S.set(.6,.23,.96),(m||g)&&S.applyQuaternion(s.quaternion),h.position.copy(w).addScaledVector(S,26),h.color.set(v?14867455:16771302),h.intensity=m?.522:v?.91:.53;const A=e!=="low",T=r.shadow,b=T.camera;r.castShadow=A,this.renderer.shadowMap.enabled=A;const M=m?e==="high"?18:13:1.24,E=e==="high"?2048:1024,R=this.radius!==M||this.lastQuality!==e;if(R&&(this.lastQuality=e,this.radius=M,T.mapSize.x!==E&&(T.map?.dispose(),T.map=null,T.mapSize.set(E,E)),b.left=b.bottom=-M,b.right=b.top=M,b.near=m?5:54,b.far=m?125:62,b.updateProjectionMatrix(),T.normalBias=m?.012:.0019,T.bias=m?-21e-5:-1e-4,T.intensity=m?.975:.47),m&&A){b.position.copy(r.position),b.lookAt(w),b.updateMatrixWorld();const L=M*2/E;S.copy(w).applyQuaternion(this.rotation.copy(b.quaternion).invert()),S.set(Math.round(S.x/L)*L-S.x,Math.round(S.y/L)*L-S.y,0).applyQuaternion(b.quaternion),r.position.add(S),r.target.position.add(S)}this.renderer.shadowMap.needsUpdate=A&&(R||!m||e==="high"||!(this.frame++%2))}dispose(){this.key.shadow.dispose(),this.sky.dispose(),this.env.dispose(),this.scene.remove(this.hemi,this.key,this.key.target,this.fill,this.rim)}}const Bn=i=>{const t=de(i,0,1);return t*t*(3-2*t)},$o=()=>new I;class Ox{camera=new vi(44,1,.065,740);focus=$o();subject=$o();shot={focus:4.2,lens:2,blur:0,flash:0,night:0};pose={yaw:Math.PI,pitch:-.175,distance:4.28};viewer={yaw:-.29,pitch:.01,zoom:.68,pose:0,light:0};photo={yaw:0,pitch:0,distance:4.28,fov:43,height:1.17,aperture:1};title={yaw:-.48,distance:1.17,offset:.219,x:36,y:35,z:-48};yaw=Math.PI;pitch=-.175;offset=0;aim=$o();eye=$o();delta=$o();safe=$o();radius=4.28;obstruction=4.28;fov=45;portraitYaw=0;portraitPitch=0;portraitZoom=.74;recoil=0;cold=!0;lockAge=0;grace=0;kick=0;cut=!1;introTime=8;flashTime=0;currentScene="";centreShift=0;rise=0;wingFrame=0;standingFrame=0;roll=0;flyingBlend=0;crossing=0;open(t,e=!1){(this.currentScene!==t||e)&&(this.currentScene=t,this.cut=!0)}reset(t,e=Math.PI,n=!1){this.yaw=this.pose.yaw=e,this.pitch=this.pose.pitch=-.113,this.pose.distance=this.radius=4.28,this.obstruction=4.28,this.fov=45,this.cold=!0,this.lockAge=this.recoil=this.kick=this.roll=this.centreShift=0,this.flyingBlend=this.rise=this.crossing=0,this.introTime=n?0:8,this.focus.copy(t).y+=1.19,this.grace=0}aimAt(t,e=-.146){this.pose.yaw=this.yaw=t,this.pose.pitch=this.pitch=e,this.grace=0}frame(t){this.flashTime=Math.max(0,this.flashTime-t),this.shot.flash=this.flashTime*.95,this.shot.night=0,this.shot.blur=0,this.offset=0}event(t,e=1){(t==="r"||t==="perfect"||t==="victory"||t==="resonance")&&(this.flashTime=t==="victory"?.67:t==="r"?.14:.087),(t==="attack"||t==="hit"||t==="e"||t==="q")&&(this.kick=Math.min(1,this.kick+.29*e),this.recoil=Math.min(.27,this.recoil+.061*e)),t==="boss"&&(this.grace=0)}resize(t){this.camera.aspect=t,this.camera.updateProjectionMatrix()}compose(t,e,n,s=0,o=0,a=0){const r=this.camera;r.near=n<33?.017:.075,r.fov=n,r.position.copy(t),r.up.set(0,1,0),r.lookAt(e),r.rotateZ(o),r.updateProjectionMatrix(),this.offset=s,r.projectionMatrix.elements[8]-=s*2,r.projectionMatrix.elements[9]+=a*2,r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),r.updateMatrixWorld(!0),this.shot.focus=t.distanceTo(e),this.cut=!1}titlePose(t){const e=this.title,n=.107+.029*Math.sin(.19*t),s=this.subject.set(e.x,e.y,e.z);this.aim.copy(s),this.aim.y+=1.513+.008*Math.sin(t*.4);const o=e.distance+Math.cos(.24*t)*.044;return this.eye.set(Math.sin(n)*o,.048,Math.cos(n)*o).add(this.aim),this.compose(this.eye,this.aim,this.camera.aspect>=1.32?28:32,e.offset,.009*Math.sin(.12*t)),this.shot.lens=.31,this.shot.blur=8.2,e.yaw+.045*Math.sin(.37*t)}gallery(t,e,n){const s=this.viewer,o=n==="inventory",a=t*(this.cut?400:1);this.portraitYaw=ks(this.portraitYaw,s.yaw,19,a),this.portraitPitch=Ve(this.portraitPitch,s.pitch,20,a),this.portraitZoom=Ve(this.portraitZoom,o?0:s.zoom,15,a);const r=this.portraitZoom,c=this.wingFrame=Ve(this.wingFrame,s.pose===2&&!o?1:0,11,a),l=this.standingFrame=Ve(this.standingFrame,s.pose===1||o?1:0,11,a),h=n==="solo"?1:Math.max(1,1.68/this.camera.aspect),d=1.93*Math.pow(Math.max(0,-Math.cos(this.portraitYaw)),1.55),f=(5.7+((n==="solo"?3.4:5.79)+d)*c*h+(o?1.07:.97)*l*(1-r))*Math.pow(.137,r),u=.9+.724*(1-Math.pow(Math.max(0,1-r),2.15))+(.359*c+.096*l)*(1-r),m=Math.max(Math.asin(de((.11-u)/f,-1,1)),this.portraitPitch+.066*(1-r));this.subject.set(0,0,0);const g=(s.pose===0?-.0245:0)*r*r,v=-c*Math.sin(this.portraitYaw)*(.594+.657*Math.abs(Math.cos(this.portraitYaw)))*(1-Bn(r/.46));this.aim.set(v+g*Math.cos(this.portraitYaw),u,.012*Math.sin(this.portraitYaw)**2),this.eye.set(this.aim.x,u+f*Math.sin(m),this.aim.z+f*Math.cos(m));const p=n==="solo"?0:o?-.213:-.147;return this.compose(this.eye,this.aim,22.35,p),this.shot.blur=2.6-1.55*r,this.shot.lens=.24+(1-r)*.54,this.shot.night=1,{rotation:this.portraitYaw,lighting:["gallery","sunset","moon"][o?0:s.light]}}drag(t,e,n,s=1){n==="viewer"?(this.viewer.yaw+=t*.0098,this.viewer.pitch=de(this.viewer.pitch+e*.005,-.46,.52)):n==="photo"?(this.photo.yaw-=t*.005,this.photo.pitch=de(this.photo.pitch-e*.004,-1.42,.95)):(this.pose.yaw=Xn(this.pose.yaw-t*.0033*s),this.pose.pitch=de(this.pose.pitch-e*.00255*s,-1.14,.74),this.grace=2.1)}wheel(t,e){e==="viewer"?this.viewer.zoom=de(this.viewer.zoom-t*89e-5,0,1.1):e==="photo"?this.photo.distance=de(this.photo.distance*Math.exp(t*.00124),.37,16.5):this.pose.distance=de(this.pose.distance*Math.exp(t*.00102),2.08,8.36)}direction(t,e){const n=Math.cos(e);return this.delta.set(-Math.sin(t)*n,-Math.sin(e),-Math.cos(t)*n)}unblocked(t,e,n,s,o=.635){let a=n;for(const l of Ac){const h=t.x-l.x,d=t.z-l.z;if(Math.abs(h)>l.r+n+.32||Math.abs(d)>l.r+n+.32)continue;const f=e.x*e.x+e.z*e.z,u=e.x*h+e.z*d,m=h*h+d*d-(l.r+.225)**2,g=u*u-f*m;if(g<=0||f<1e-5)continue;const v=Math.max(.01,(-u-Math.sqrt(g))/f);if(v>=a||u>=0)continue;const p=t.y+e.y*v;p>l.y-.34&&p<l.y+l.h+.16&&(a=v)}const r=Math.max(.1,a/24);for(let l=r;l<a;l+=r){this.safe.copy(t).addScaledVector(e,l);const h=Xr(this.safe,.06);if(this.safe.y<=h+.18&&this.safe.y>h-30){a=l-r*.6;break}}const c=Math.max(o,a);return this.obstruction=c<this.obstruction||this.cold||this.cut?c:Ve(this.obstruction,c,9,s),this.obstruction}play(t,e,n,s=!1){const o=e.player,a=e.lock,r=this.pose,c=o.speed;(this.cold||this.focus.distanceToSquared(o.pos)>240)&&this.reset(o.pos,o.yaw,this.introTime===0),this.grace=Math.max(0,this.grace-t),this.introTime+=t;const l=this.flyingBlend=Ve(this.flyingBlend,o.flying||o.gliding?1:0,4,t),h=o.flying||o.gliding,d=e.combat,f=de((c-4)/4.5,0,1),u=!!e.boss,m=a??(u&&e.boss?.state==="awaken"?e.boss:null),g=Nt[5],v=!u&&!e.cleared&&e.objective.marker===g.name?1-Bn((Math.hypot(o.pos.x-g.x,o.pos.z-g.z)-4)/14):0,p=u&&m?.state==="spawn"?1-Bn(m.phase):0;let y=1.212+l*.03,_=-.048,x=0;if(m){this.lockAge+=t;const D=Math.hypot(o.pos.x-m.pos.x,o.pos.z-m.pos.z),N=Gn(o.pos,m.pos),B=m.pos.y+m.height-o.pos.y-y,G=de(Math.atan2(B,Math.max(3,D+3)),-.35,.3);x=u?1-Bn((D-2.65)/11.75):0;const k=(u?.65:.59)*de(1-(D-2.2)/12,.19,1);r.yaw=ks(r.yaw,N+.088+k,D<2?5.75:9.8,t),r.pitch=Ve(r.pitch,u?de(G*.59-.149+.04*x,-.326,.134):G-.248,7,t),_=u?-.078:-.087,y+=u?.265:.14}else this.lockAge=0,!this.grace&&o.speed>1.3&&Math.abs(Xn(o.yaw-r.yaw))<1.07&&(r.yaw=ks(r.yaw,o.yaw,h?.69:.36,t),Math.abs(r.pitch+.17)>.36&&(r.pitch=Ve(r.pitch,h?-.22:-.17,.45,t)));this.yaw=s?r.yaw:ks(this.yaw,r.yaw,24,t),this.pitch=s?r.pitch:Ve(this.pitch,r.pitch,19,t);const w=this.focus,S=this.cold?1e3:1,A=t*S;w.x=Ve(w.x,o.pos.x,14,A),w.z=Ve(w.z,o.pos.z,14,A),w.y=Ve(w.y,o.pos.y+y,(h?9:o.grounded?13:5.8)+7*v,A);const T=1-Bn(this.introTime/1.85);this.recoil=Ve(this.recoil,0,12,t),this.kick=Ve(this.kick,0,8,t),this.radius=Ve(this.radius,r.distance+(u?1.82+2.65*x+1.27*p:d?.55:3.34*v)+l*1.13+f*.32,6,A),this.fov=Ve(this.fov,45.4+l*8+f*3.82+(u?8.7+6.33*x+3.7*p:d?4.5:v*(14.2-6.2*l))-this.kick*2.1,6.5,A),this.centreShift=Ve(this.centreShift,_,5,t),this.rise=Ve(this.rise,.182*x+.038*p+.102*v,7.3,t),this.roll=Ve(this.roll,l*.023*Math.sin(o.yaw-this.yaw),4.6,t);const b=o.pos.z;let M=0;if(!e.wings&&!d&&b>-20&&b<3){const D=Bn((3-b)/9)*Bn((b+20)/9)*(1-Bn((Math.abs(o.pos.x)-2.5)/3)),N=Bn((-Math.cos(this.yaw)-.12)/.59),B=1-Bn((Math.abs(this.pitch+.16)-.16)/.54);M=.245*D*N*B}this.crossing=Ve(this.crossing,M,6.8,t);const E=this.direction(this.yaw+T*.094,this.pitch-this.crossing-.022*T),R=this.unblocked(w,E,this.radius+T*1.84-this.recoil,t);this.eye.copy(w).addScaledVector(E,R),this.aim.copy(w);const L=n?Math.min(.105,e.shake):0;return this.aim.x+=Math.sin(e.time*181.74)*L,this.aim.y+=Math.cos(e.time*145.46)*L*.83,this.compose(this.eye,this.aim,this.fov,this.centreShift,this.roll,this.rise),this.cold=!1,this.subject.copy(o.pos),o.yaw}freezePhoto(){Object.assign(this.photo,{yaw:this.yaw,pitch:this.pitch-this.crossing,distance:this.radius,fov:this.fov,height:1.11,aperture:1})}shoot(t,e){const n=this.photo;this.aim.copy(e),this.aim.y+=n.height;const s=this.direction(n.yaw,n.pitch);this.eye.copy(this.aim).addScaledVector(s,this.unblocked(this.aim,s,n.distance,t,.34)),this.compose(this.eye,this.aim,n.fov),this.shot.lens=.29+n.distance*.18,this.shot.blur=[0,4.2,11.8][n.aperture],this.subject.copy(e)}returnPose={x:4.45,z:-167.7,angle:.018,yaw:-.103,back:1.415,y:1.474,tilt:.027,fov:32.6,offset:-.216};reunion(t){const e=this.returnPose,n=e.yaw+.052*Math.cos(.199*t);this.subject.set(e.x,11,e.z),this.aim.copy(this.subject),this.aim.y+=e.y+.012*Math.sin(.37*t);const s=e.back+.077*Math.cos(.285*t);return this.eye.set(Math.sin(n)*s,-e.tilt*s,Math.cos(n)*s).add(this.aim),this.compose(this.eye,this.aim,e.fov,e.offset),this.shot.lens=.45,this.shot.blur=6.8,this.shot.flash=.34*(1-Bn(t/.7)),e.angle+.049*Math.sin(.31*t)}ending(t){const e=Bn(t/11),n=Bn((t-11)/21);this.eye.set(6-14*e+18*n,17+13*e+7*n,-183+24*e+32*n),this.aim.set(0,23.5-1.7*e,-205+e*6+n*12),this.subject.set(0,11,-185),this.compose(this.eye,this.aim,35+6*e),this.shot.lens=18,this.shot.blur=2.4,this.shot.flash=.78*(1-Bn(t/2))}}const Fl=`
varying vec2 vUv;
void main(){
 vUv=uv;
 gl_Position=vec4(position.xy,0.,1.);
}
`,Gx=`
uniform sampler2D picture;
uniform vec2 px;
uniform float flash;
uniform float strength;
uniform sampler2D depth;
varying vec2 vUv;
const vec3 luma=vec3(.2126,.7152,.0722);
void main(){
 vec3 nw=texture2D(picture,vUv-px*.5).rgb;
 vec3 se=texture2D(picture,vUv+px*.5).rgb;
 vec3 ne=texture2D(picture,vUv+px*vec2(.5,-.5)).rgb;
 vec3 sw=texture2D(picture,vUv+px*vec2(-.5,.5)).rgb;
 vec3 c=texture2D(picture,vUv).rgb;
 vec3 avg=(nw+ne+sw+se)*.25;
 vec2 gradient=vec2(dot(ne+se-sw-nw,luma), dot(sw+se-nw-ne,luma));
 float lum=dot(avg,luma);
 float contrast=smoothstep(.035,.39,(abs(dot(avg-c,luma))+.103*length(gradient))/(lum+.145));
 vec2 t=vec2(-gradient.y,gradient.x)*px*.776/max(.002,length(gradient));
 vec3 corrected=(texture2D(picture,vUv-t).rgb+texture2D(picture,vUv+t).rgb)*.5;
 c=mix(c,mix(avg,corrected,.64),contrast*.706);
 if(strength>1.92&&texture2D(depth,vUv).r>.994){
   vec3 b=c;
   float n=1.;
   for(int i=0;i<9;i++){
     float j=float(i);
     vec2 u=vUv+vec2(cos(j*2.39996),sin(j*2.39996))*px*sqrt(.115+.071*j)*strength;
     float w=smoothstep(.943,.994,texture2D(depth,u).r);
     b+=texture2D(picture,u).rgb*w;
     n+=w;
   }
   c=b/n;
 }
 c=mix(vec3(dot(c,luma)),c,1.045);
 vec2 vign=vUv-.5;
 c*=1.-.37*pow(dot(vign,vign)*1.6,2.);
 c+=vec3(1.,.896,.71)*flash;
 gl_FragColor=vec4(clamp(c,vec3(0.),vec3(32.)),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`,Vx=`
varying vec2 vUv;
uniform sampler2D picture;
uniform vec2 px;
void main(){
 vec3 c=vec3(0.);
 for(int j=0;j<3;j++)for(int i=0;i<3;i++){
  vec3 s=texture2D(picture,vUv+vec2(float(i-1),float(j-1))*px*1.68).rgb;
  float lum=dot(s,vec3(.22,.67,.11));
  c+=min(s,vec3(6.))*(1.-1.14/max(lum,1.14));
 }
 gl_FragColor=vec4(c/9.,1.);
}`,Hx=`
uniform sampler2D picture,glow,depth;
uniform vec2 px;
uniform vec2 shift;
uniform float lens,strength,focus,farZ,nearZ,tanFov,night,flash,grain;
uniform bool ambientOcclusion;
varying vec2 vUv;
const vec3 Y=vec3(.2126,.7152,.0722);
float distanceZ(vec2 p){
 float d=texture2D(depth,p).r;
 return (nearZ*farZ)/(farZ-d*(farZ-nearZ));
}
vec3 viewPos(vec2 uv,float z){
 return vec3((uv*2.-1.+shift)*tanFov*vec2(px.y/px.x,1.)*z,-z);
}
float occlusion(float z,vec3 N,vec3 P,float rotation){
 float ao=0.;
 float radius=clamp(z*.085,.038,1.12);
 float span=clamp(radius/(2.*tanFov*z),px.y*2.,.044);
 for(int j=0;j<9;j++){
  float i=float(j);
  float angle=2.39996*i+rotation;
  vec2 u=vUv+vec2(cos(angle)*px.x/px.y,sin(angle))*(.085+.10*i)*span;
  vec3 D=viewPos(u,distanceZ(u))-P;
  float l=length(D);
  ao+=max(dot(N,D)/max(.00014,l)-.12,0.)*(1.-smoothstep(.025*radius,1.05*radius,l));
 }
 return min(.34,ao*.119);
}
vec3 trail(vec2 uv){
 vec2 t=1./vec2(textureSize(glow,0));
 vec3 halo=texture2D(glow,uv).rgb*1.6;
 for(int j=0;j<10;j++){
  float i=float(j);
  vec2 d=vec2(cos(2.39996*i),sin(2.39996*i))*(1.4+.48*i)*t;
  halo+=texture2D(glow,uv+d).rgb;
 }
 return halo/11.6;
}
vec3 antiAlias(vec2 uv,vec3 c){
 vec3 e=texture2D(picture,uv+vec2(px.x,0.)).rgb;
 vec3 w=texture2D(picture,uv-vec2(px.x,0.)).rgb;
 vec3 s=texture2D(picture,uv-vec2(0.,px.y)).rgb;
 vec3 n=texture2D(picture,uv+vec2(0.,px.y)).rgb;
 float l=dot(c,Y);
 float m=dot((e+w+s+n)*.25,Y);
 float edge=smoothstep(.09,.62,abs(l-m)/(m+.2));
 vec2 d=vec2(dot(n-s,Y),-dot(e-w,Y));
 vec2 span=d/max(length(d),.0001)*px*.52;
 vec3 f=(texture2D(picture,uv+span).rgb+texture2D(picture,uv-span).rgb)*.5;
 return mix(c,f,.59*edge);
}
void main(){
 float z=distanceZ(vUv);
 vec3 P=viewPos(vUv,z);
 vec3 N=normalize(cross(dFdx(P),dFdy(P)));
 float r=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 float angle=r*6.283185;
 vec3 c=texture2D(picture,vUv).rgb;
 if(ambientOcclusion&&z<58.){
   float occ=occlusion(z,N,P,angle);
   c*=1.-occ*vec3(.93,1.,1.);
 }
 c=antiAlias(vUv,c);
 float blur=smoothstep(lens,lens+max(.22,focus*.48),abs(focus-z))*strength;
 if(blur>.22){
   float total=1.;
   for(int j=0;j<15;j++){
     float i=float(j);
     vec2 o=vec2(cos(angle+2.39996*i),sin(angle+2.39996*i))*px*blur*sqrt((1.+i)/15.);
     float bz=distanceZ(vUv+o);
     float weight=smoothstep(lens*.55,lens+.038,abs(focus-bz));
     vec3 s=texture2D(picture,vUv+o).rgb;
     weight*=1.+min(2.6,dot(s,Y)*.46);
     c+=s*weight;
     total+=weight;
   }
   c/=total;
 }
 c+=trail(vUv)*.124;
 c+=vec3(1.,.896,.71)*flash;
 float lum=dot(c,Y);
 c=mix(vec3(lum),c,1.062);
 c=clamp(c,vec3(0.),vec3(32.));
 vec2 vign=(vUv-.5)*1.56;
 c*=1.-pow(dot(vign,vign)*.71,1.75)*(.275+.15*night);
 c=mix(c,c*vec3(1.02,.968,.96)+vec3(.002,.002,.007),.52);
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 gl_FragColor.rgb+=vec3((r-.5)*.0039*grain);
 #include <colorspace_fragment>
}
`;class Wx{constructor(t){if(this.gl=t,this.supported=t.extensions.has("EXT_color_buffer_float"),this.supported){const e=t.getContext(),n=e.getInternalformatParameter(e.RENDERBUFFER,e.RGBA16F,e.SAMPLES);this.highSamples=n?.find(s=>s<=4&&s>=2)??0}this.quad=new ae(this.plane,this.extract),this.quad.frustumCulled=!1,this.scene.add(this.quad),t.toneMapping=4,t.toneMappingExposure=1.03,t.info.autoReset=!1}gl;scene=new _u;plane=new Ro(2,2);camera=new E0(-1,1,1,-1,0,1);quad;hdr=new _s(2,2,{type:1016,depthTexture:new g0(2,2,1014)});flare=new _s(1,1,{type:1016,depthBuffer:!1});uniforms={picture:{value:this.hdr.texture},glow:{value:this.flare.texture},depth:{value:this.hdr.depthTexture},px:{value:new Bt},shift:{value:new Bt},nearZ:{value:.025},farZ:{value:600},tanFov:{value:1},focus:{value:3},lens:{value:1},strength:{value:0},night:{value:0},ambientOcclusion:{value:!1},flash:{value:0},grain:{value:1}};extract=new un({vertexShader:Fl,fragmentShader:Vx,uniforms:{picture:this.uniforms.picture,px:this.uniforms.px},depthTest:!1,depthWrite:!1});speed=new un({vertexShader:Fl,fragmentShader:Gx,uniforms:this.uniforms,depthTest:!1,depthWrite:!1});resolve=new un({vertexShader:Fl,fragmentShader:Hx,uniforms:this.uniforms,depthTest:!1,depthWrite:!1});supported=!1;size=new Bt;samples=-1;highSamples=0;usesSampleMask(t){return t==="high"&&this.supported&&this.highSamples>1}draw(t,e,n,s={}){const{gl:o,hdr:a,flare:r,quad:c,uniforms:l}=this;if(o.info.reset(),!this.supported){o.setRenderTarget(null),o.render(t,e);return}const{x:h,y:d}=o.getDrawingBufferSize(this.size),f=n==="high"?this.highSamples:0;if(f!==this.samples&&(this.samples=f,a.dispose(),a.samples=f),a.setSize(h,d),r.setSize(Math.max(1,h>>2),Math.max(1,d>>2)),l.px.value.set(1/h,1/d),l.shift.value.set(e.projectionMatrix.elements[8],e.projectionMatrix.elements[9]),l.nearZ.value=e.near,l.farZ.value=e.far,l.tanFov.value=Math.tan(e.fov*Math.PI/360),l.ambientOcclusion.value=n==="high",l.flash.value=s.flash||0,l.lens.value=s.lens??1.5,l.focus.value=s.focus??4.8,l.night.value=s.night??0,l.strength.value=n==="low"&&s.night?0:(s.blur??0)*d/1080,o.setRenderTarget(a),o.render(t,e),n==="low"){c.material=this.speed,o.setRenderTarget(null),o.render(this.scene,this.camera);return}c.material=this.extract,o.setRenderTarget(r),o.render(this.scene,this.camera),c.material=this.resolve,o.setRenderTarget(null),o.render(this.scene,this.camera)}dispose(){this.hdr.dispose(),this.flare.dispose(),this.extract.dispose(),this.speed.dispose(),this.resolve.dispose(),this.plane.dispose()}}function qx(i){const t=(a,r)=>new Bt(a,r),e=[t(1e-4,-.225),t(2.135,-.225),t(2.159,-.217),t(2.223,-.158),t(2.247,-.154),t(2.25,-.147),t(2.234,-.14),t(2.239,-.133),t(2.27,-.101),t(2.283,-.096),t(2.287,-.09),t(2.276,-.084),t(2.279,-.079),t(2.382,-.06),t(2.392,-.054),t(2.397,-.046),t(2.397,-.034),t(2.391,-.028),t(2.365,-.021),t(2.36,-.014),t(2.353,-.008),t(2.342,-.004),t(2.323,-.002),t(2.291,-.002),t(2.277,-.004),t(2.254,-.004),t(2.246,-.002),t(2.223,-.002),t(2.21,-.004),t(.001,-.004)],n=new _0(e,160),s=new ts({metalness:.54,roughness:.375,envMapIntensity:.59});s.customProgramCacheKey=()=>"stardial-1",s.onBeforeCompile=a=>{a.uniforms.tempHue=i,a.vertexShader=`varying vec3 vDais;
`+a.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vDais=position;
    `),a.fragmentShader=`
      varying vec3 vDais;
      uniform float tempHue;
      float pinstripe(float dist,float width){
        float a=clamp(.6*fwidth(dist),.0002,.14);
        return 1.-smoothstep(width-a,width+a,abs(dist));
      }
      float speckle(vec2 u) {
        vec3 p=fract(vec3(u.xyx)*vec3(.1031,.1030,.0973));
        p+=dot(p,p.yzx+33.33);
        return fract((p.x+p.y)*p.z);
      }
      float stone(vec2 st){
        vec2 c=floor(st);vec2 s=fract(st);
        s=s*s*(3.-2.*s);
        return mix(mix(speckle(c),speckle(c+vec2(1.,0.)),s.x),mix(speckle(c+vec2(0.,1.)),speckle(c+1.),s.x),s.y);
      }
      `+a.fragmentShader.replace("#include <color_fragment>",`
        vec2 ledge=vDais.xz;
        float r=length(ledge);
        float face=atan(ledge.y,ledge.x)+3.14159265;
        
        float star=r*(1.+.391*abs(sin(face*4.)));
        float stratum=stone(ledge*vec2(1.1,2.08));
        float streak=stone(ledge*5.+stratum);
        float grain=stone(ledge*38.+streak);
        float lapis=stratum+.44*streak+.17*grain;
        float thin=1.-smoothstep(.006,.062,abs(lapis-.849));
        vec3 mineral=vec3(.008,.022,.074);
        if(tempHue>.5)mineral=vec3(.045,.022,.038);
        if(tempHue>1.5)mineral=vec3(.017,.011,.061);
        mineral*=.37+.28*grain+.76*lapis;
        mineral+=vec3(.002,.012,.022)*thin;
        mineral*=.80+.12*(1.-smoothstep(.18,.69,r))+.18*cos(r*6.)*cos(r*1.75);
        float arc=abs(sin(face*6.));
        float petal=abs(arc*.076-abs(r-2.017));
        float cuts=pinstripe(r-2.02,.006)+pinstripe(r-1.72,.006);
        float inlay=pinstripe(r-.748,.003)+pinstripe(r-.783,.007)+pinstripe(star-1.34,.004);
        inlay+=.34*pinstripe(star-1.25,.004)+pinstripe(r-1.124,.004);
        inlay+=.9*pinstripe(r-1.47,.006)+pinstripe(r-1.495,.002);
        inlay+=pinstripe(r-1.85,.014)+pinstripe(r-1.812,.004);
        inlay+=pinstripe(petal,.005)+.68*pinstripe(petal-.015,.003);
        inlay+=pinstripe(r-2.158,.004)+pinstripe(r-2.202,.008);
        inlay+=pinstripe(r-2.237,.008)+pinstripe(r-2.317,.015);
        float mosaic=(1.-smoothstep(.003,.024,abs(sin(face*12.))))*smoothstep(.89,1.71,r)*step(r,2.33);
        mineral*=1.-.53*min(1.,cuts+.49*mosaic);
        float rim=1.-smoothstep(-.031,-.006,vDais.y);
        float lamp=pinstripe(vDais.y+.093,.0033)+pinstripe(vDais.y+.049,.0044);
        float edge=pinstripe(vDais.y+.03,.007)+pinstripe(vDais.y+.15,.005)+pinstripe(vDais.y+.112,.004);
        float filigree=mix(min(1.,inlay),min(1.,edge+lamp),rim);
        vec3 gold=vec3(.578,.354,.122)*(.47+.33*grain+.23*streak);
        diffuseColor.rgb=mix(mineral,gold,filigree);
        float opal=pinstripe(arc,.13)*pinstripe(r-2.018,.032)+pinstripe(r-1.768,.009);
        opal*=1.-rim;
        diffuseColor.rgb+=opal*vec3(.007,.242,.45);
      `).replace("#include <metalnessmap_fragment>","float metalnessFactor=mix(.48,.91,filigree);").replace("#include <roughnessmap_fragment>","float roughnessFactor=.294+.135*grain-.074*filigree;").replace("#include <emissivemap_fragment>",`
        totalEmissiveRadiance+=opal*vec3(.014,.119,.16)+rim*lamp*vec3(.246,.142,.05);
        totalEmissiveRadiance+=min(1.,filigree)*gold*.27;
      `)};const o=new ae(n,s);return o.receiveShadow=!0,o}class Xx{root=new re;rings=new re;inner=new re;gems=new re;clock={value:0};hue={value:0};offset={value:0};aspect={value:1};haze;particles;constructor(){this.root.name="별옷의 방",this.root.add(this.rings,this.inner,this.gems),this.haze=new un({depthWrite:!1,depthTest:!1,uniforms:{time:this.clock,variation:this.hue,aspect:this.aspect,offsetX:this.offset},vertexShader:`
        varying vec2 vUv;
        void main(){vUv=uv;gl_Position=vec4(position.xy,1.,1.);}
      `,fragmentShader:`
        uniform float time,variation,aspect,offsetX;
        varying vec2 vUv;
        float hash(vec2 p){
          vec3 a=fract(vec3(p.xyx)*vec3(.1487,.2434,.5191));
          a+=dot(a,a.yzx+33.33);
          return fract((a.x+a.y)*a.z);
        }
        float noise(vec2 p){
          vec2 f=fract(p);vec2 i=floor(p);
          f=f*f*(3.-2.*f);
          return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
        }
        float star(vec2 p,float s){
          vec2 c=p*s;
          vec2 i=floor(c);
          float f=hash(i+65.);
          float d=length(fract(c)-vec2(hash(i*1.05),hash(i+1.92))*.8-.1);
          return smoothstep(.969,1.,f)*(1.-smoothstep(0.,.067,d))*(.62+.38*sin(40.*f+1.25*time));
        }
        void main(){
          vec2 p=(vUv-.5-vec2(offsetX,0.))*vec2(aspect,1.);
          float d=length(p-vec2(.01,.02));
          vec2 q=p*vec2(3.,1.8)+vec2(.026*time,-.019*time);
          float w=noise(q)+.50*noise(q*2.05+4.)+.25*noise(q*4.19)+.12*noise(q*9.1)+.06*noise(q*19.7);
          float beam=max(0.,sin((p.x+.275*p.y)*21.+.22*time));
          float dust=star(p,14.)+.46*star(p,27.)+.22*star(p,46.);
          float ray=exp(-2.92*d);
          float ground=.30*exp(-30.*abs(.08-vUv.y));
          float colour=ray*(.89+.25*w+.08*beam)+ground;
          vec3 top=vec3(.0025,.0075,.019);
          vec3 well=vec3(.062,.245,.358);
          if(variation>.5){top=vec3(.035,.014,.028);well=vec3(.428,.195,.071);}
          if(variation>1.5){top=vec3(.0022,.0023,.016);well=vec3(.065,.076,.302);}
          vec3 c=mix(top,well,colour)*(.506+.34*w);
          c+=vec3(.90,.8,.52)*dust*(.48+.49*ray);
          c+=.012*well*pow(max(0.,w),6.);
          c*=1.-.46*smoothstep(.5,1.3,d);
          gl_FragColor=vec4(c,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `});const t=new ae(new Ro(2,2),this.haze);t.frustumCulled=!1,t.renderOrder=-1e3,this.root.add(t);const e=qx(this.hue),n=kl(!0);n.scale.setScalar(1.31),n.rotation.x=-Math.PI/2,this.root.add(e,n),this.rings.add(kl()),this.inner.add(kl(!1,!0)),this.gems.add($x()),this.particles=jx(),this.root.add(this.particles)}update(t,e,n,s,o){this.clock.value=t,this.hue.value=n==="moon"?2:n==="sunset"?1:0,this.aspect.value=e.aspect,this.offset.value=o;const a=.54+.165*(s-.8);for(const r of[this.inner,this.rings,this.gems])r.position.set(0,1.56,-1.38),r.scale.setScalar(a);this.rings.rotation.z=t*.018,this.inner.rotation.z=-t*.035,this.gems.position.y+=Math.sin(t*.56)*.055,this.particles.rotation.y=-t*.02,this.particles.position.y=Math.sin(t*.34)*.064}dispose(){this.root.traverse(t=>{t instanceof wc&&t.dispose(),(t instanceof ae||t instanceof wu||t instanceof m0)&&(t.geometry.dispose(),t.material.dispose())}),this.root.removeFromParent()}}function kl(i=!1,t=!1){const e=[],n=[],s=(c,l)=>new I(Math.cos(c)*l,Math.sin(c)*l,0),o=(c,l,h)=>{e.push(c.x,c.y,0,l.x,l.y,0);for(let d=0;d<2;d++)n.push(.97*h,.71*h,.34*h)},a=(c,l,h=0,d=Math.PI*2)=>{const f=Math.ceil(60*(d-h));for(let u=0;u<f;u++)o(s(h+(d-h)*u/f,c),s(h+(d-h)*(u+1)/f,c),l)};if(t){for(let c=0;c<8;c++){const l=c*Math.PI/4;a(.841,.46,l+.07,l+.714),a(.852,.25,l+.156,l+.628),o(s(l,.764),s(l-.092,.843),.45),o(s(l,.764),s(l+.092,.843),.45),o(s(l,.764),s(l,.912),.84)}for(let c=0;c<12;c++){const l=c*Math.PI/6,h=(c+4)*Math.PI/6;o(s(l,.817),s(h,.817),.072)}}else{for(const[c,l]of[[.93,.228],[.94,.35],[.981,.58],[.985,.414],[1,.75],[1.037,.124],[1.32,.16]])a(c,l);for(let c=0;c<240;c++){const l=c*Math.PI/120,h=s(l,.99),d=s(l,c%10?c%2?.983:.969:.945);if(o(h,d,c%10?.36:.8),c%20===0)for(const f of[-1,1])o(s(l,1.14),s(l+.022*f,1.028),.8),o(s(l+.022*f,1.028),s(l,.977),.8),o(s(l,.919),s(l+f*.129,.983),.35)}}const r=new Me;return r.setAttribute("position",new Kt(e,3)),r.setAttribute("color",new Kt(n,3)),new wu(r,new bu({vertexColors:!0,transparent:!0,opacity:i?.43:.36,depthWrite:!1,blending:2}))}function $x(){const i=new ta(.018),t=new ts({color:4441838,metalness:.63,roughness:.22,emissive:2657473,emissiveIntensity:.43}),e=new wc(i,t,22);for(let n=0;n<22;n++){const s=1+n%11*.105;e.setMatrixAt(n,new jt().makeScale(.42,1+n%5*.44,.48).setPosition((n<11?1:-1)*s,Math.sin(n*37.2)*1.44,-.38))}return e}function jx(i=280){const t=new Me;let e=84673;const n=()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296),s=[],o=[];for(let r=0;r<i;r++){const c=n()*Math.PI*2,l=.62+n()*2.97;s.push(Math.sin(c)*l,n()*3.7-.33,Math.cos(c)*l),o.push(n(),n())}t.setAttribute("position",new Kt(s,3)),t.setAttribute("light",new Kt(o,2));const a=new un({blending:2,transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec2 light;varying vec2 f;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*p;
        gl_PointSize=clamp((2.+light.x*7.)/max(.1,-p.z),1.,19.);
        f=vec2(light.y,smoothstep(.18,.9,-p.z));
      }
    `,fragmentShader:`
      varying vec2 f;
      void main(){
        vec2 q=gl_PointCoord-.5;
        float glow=exp(-dot(q,q)*18.);
        gl_FragColor=vec4(mix(vec3(.8,.98,1.),vec3(2.,1.25,.45),f.x),glow*f.y*.72);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});return new m0(t,a)}class Yx{mesh;constructor(){const t=document.createElement("canvas");t.width=t.height=192;const e=t.getContext("2d"),n=e.createRadialGradient(96,96,0,96,96,95);for(const[o,a]of[[0,.84],[.15,.64],[.35,.28],[.59,.11],[1,0]])n.addColorStop(o,"rgba(5,12,38,"+a+")");e.fillStyle=n,e.fillRect(0,0,192,192);const s=new oa(t);s.colorSpace=ln,this.mesh=new ae(new Ro(1,1),new Ms({map:s,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),this.mesh.rotation.x=-Math.PI/2,this.mesh.renderOrder=-8}move(t,e){if(this.mesh.visible=isFinite(e)&&t.y-e<15,!this.mesh.visible)return;const n=Math.max(0,t.y-e),s=1.78+.13*n;this.mesh.position.set(t.x,e+.019,t.z),this.mesh.scale.set(s,s*.72,1),this.mesh.material.opacity=.89/(1+.44*n)}dispose(){this.mesh.material.map?.dispose(),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.removeFromParent()}}function Zx(){const i=new Rc,t=Qe(116);function e(c,l,h,d){const f=kn(13558768,t(.7,1.22)),u=t()>.4?3437987:5208990;nt(i,c,[[0,h*1.21,.4],[l*.22,h,.66],[l*.36,h*.87,.87],[l*.43,h],[l*.475,h*.72,.62],[l*.62,h*.67],[l*.66,h*1.03]],f,8),nt(i,c,[[l*.64,h*1.03],[l*.66,h*1.1]],16768151,8),d?nt(i,c,[[l*.66,h*1.07],[l*.72,h*.594],[l*.91,h*.081]],u,8,0,rt,!0):nt(i,c,[[l*.66,h],[l*.73,h*.94],[l*.77,h*.73],[l*.81,h*.34],[l*.85,h*.1]],u,10),nt(i,c,[[l*(d?.882:.828),h*.159],[l*.926,h*.062],[l,0]],16768414,6)}function n(c,l,h,d,f){const u=H(c,l,h);nt(i,u,[[-d*1.91,0,.3],[-d*.79,d*.63,.8],[-d*.16,d,.63],[0,d,1],[0,0]],8297154,12),nt(i,u,[[-.48,d*1.06],[-.35,d*1.09],[.05,d*1.01]],13687021,12);for(let m=0;m<17;m++){const g=ut(u,m*rt/17,t(.48,1)*d);e(g,t(.23,.68)*f,t(.08,.15)*d,m%5!==0)}for(let m=0;m<5;m++)e(ut(u,m*rt/5,d*.4),t(.51,.86)*f,d*.128,!0);e(le(u,0,.1),f,d*.28,!1)}n(-52,-15,-87,15,34),n(-28,-10,-74,9,21),n(-11,-9,-69,6.5,13),n(6.5,-10.4,-71,8,20.4),n(17,-8,-62,6,12),n(32,-23,-95,14,22),e(H(-10.3,-8.6,-32.9),15,.95,!0),e(H(-12.2,-8.6,-33.1),21,1.2,!0);const s=i.build(),o=s.attributes.normal,a=s.attributes.color,r=s.attributes.position;for(let c=0;c<a.count;c++){const l=o.getX(c)*.64+o.getY(c)*.738-o.getZ(c)*.19,d=.46+Math.max(0,l)*.81,f=Li.clamp((-r.getZ(c)-34)*.004+(-r.getY(c)+7)*.014,0,.64),u=d*(1-f);a.setXYZ(c,a.getX(c)*u+f*.55,a.getY(c)*u*1.05+f*.72,a.getZ(c)*u*1.17+f*.924)}return s}function Kx(){const i=new Rc,t=new Ce(H(),H(1,0,0),H(0,0,1),H(0,-1)),e=kn(16773323,1.12),n=kn(16764278,1.24);for(let s=0;s<4;s++){const o=rt*(s+.024)/4;nt(i,t,[[-.03,6.576],[.09,6.553],[.28,6.622],[.35,6.86],[.15,6.928],[0,6.79]],e,32,o,rt*.238),nt(i,t,[[.32,6.85],[.38,6.91],[.3,6.99]],n,36,o,rt*.238),nt(i,t,[[.18,6.24],[.16,6.13],[.22,6.147],[.28,6.26]],12970990,30,o,rt*.217);for(let a=0;a<3;a++){const r=s*rt/4+a*rt/12,c=new Ce(H(),H(Math.cos(r),Math.sin(r),0),H(-Math.sin(r),Math.cos(r),0),H(0,0,1));nt(i,c,[[5.866,0],[6.75,a?.16:.363],[a?7.2:8.1,0]],n,6),a||nt(i,c,[[6,0],[6.78,.323],[7.8,0]],7068380,5)}}return i.build()}function Jx(){const i=Qe(92411),t=new Me,e=[],n=[];for(let a=0;a<168;a++)e.push(i(-1.9,1.35),i(-1.23,1.34),i(-1.96,.44)),n.push(i(0,rt),i(0,1));t.setAttribute("position",new Kt(e,3)),t.setAttribute("seed",new Kt(n,2));const s=new un({uniforms:{time:{value:0},size:{value:1}},transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      attribute vec2 seed;
      uniform float time,size;
      varying vec3 drift;
      void main(){
        vec3 p=position;
        p.y=mod(p.y+(.036+seed.y*.11)*time+1.3,2.54)-1.27;
        p.x+=.17*sin(seed.x+time*.29);
        vec4 eye=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*eye;
        gl_PointSize=clamp(size*(.8+1.07*seed.y)/max(.1,-eye.z),1.,31.);
        drift=vec3(seed,.63+.37*sin(seed.x+time*1.77));
      }`,fragmentShader:`
      varying vec3 drift;
      void main(){
        vec2 p=gl_PointCoord-.5;
        vec3 gold=vec3(1.6,1.16,.58);
        float r=dot(p,p);
        float light=.28*exp(-14.*r)+.87*exp(-89.*r);
        gl_FragColor=vec4(mix(vec3(.73,.88,1.),gold,drift.y),drift.z*light*.872);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),o=new m0(t,s);return o.frustumCulled=!1,o}class Qx{root=new re;mat=new Ms({vertexColors:!0,side:2});city=new ae(Zx(),this.mat);dial=new ae(Kx(),this.mat);petals=Jx();constructor(){this.root.add(this.city,this.dial,this.petals),this.root.name="원도의 고리",this.dial.position.set(-4.53,3.84,-32),this.petals.position.set(-.17,1.55,0)}update(t,e,n){this.root.position.copy(t),this.dial.rotation.z=-.2+e*.013,this.petals.material.uniforms.time.value=e,this.petals.material.uniforms.size.value=10.2*n/810}dispose(){this.city.geometry.dispose(),this.dial.geometry.dispose(),this.mat.dispose(),this.petals.geometry.dispose(),this.petals.material.dispose(),this.root.removeFromParent()}}const kr=()=>new Promise(i=>setTimeout(i,0));class t_{constructor(t,e,n){this.outputSize=n,this.canvas=t,this.progress=e,this.gl=new P3({canvas:t,powerPreference:"high-performance",antialias:!1,alpha:!1,stencil:!1,preserveDrawingBuffer:!1});const s=this.gl.getContext(),o=s.getExtension("WEBGL_debug_renderer_info");this.identity=o?s.getParameter(o.UNMASKED_RENDERER_WEBGL):"",this.software=/swiftshader|llvmpipe|software raster|softpipe/i.test(this.identity),this.film=new Wx(this.gl),this.lights=new zx(this.scene,this.gl),this.scene.add(this.world,this.magic,this.portrait.root,this.vista.root,this.contact.mesh),this.world.name="운해의 성역",this.magic.name="수호자와 빛",this.gl.setClearColor(1188674)}outputSize;gl;scene=new _u;director=new Ox;lights;world=new re;magic=new re;film;portrait=new Xx;vista=new Qx;contact=new Yx;lastMode="title";animTime=0;elapsed=0;lastYaw=NaN;actor;aerie;effects;preparing;motion={...Ml};w=0;h=0;pixelRatio=1;load=1;frameSample=0;averaging=0;headroom=0;allowance=0;software;identity="";endClock=0;endStart=0;paused=!1;quality="high";rendered=!1;canvas;progress;get hardware(){return this.identity}get resolution(){return[this.canvas.width,this.canvas.height]}get camera(){return this.director.camera}get hero(){return this.actor}get capable(){return this.gl.capabilities.isWebGL2}get lensAvailable(){return this.gl.extensions.has("EXT_color_buffer_float")}async loadCharacter(t){this.progress(.15,"별빛을 모으고 있습니다"),await Promise.all([y4(),this.lights.ready]),this.progress(.46,"성기사의 복장을 갖추고 있습니다"),await kr(),this.actor=new x4(t),this.scene.add(this.actor.root),this.progress(.58,"별옷의 방을 열고 있습니다"),await kr()}async loadWorld(){return this.preparing?this.preparing:(this.preparing=(async()=>{this.progress(.64,"천공의 유적을 그리고 있습니다"),await kr(),this.aerie=new by(this.world,!0),this.progress(.78,"수호자를 깨우고 있습니다"),await kr(),this.effects=new Ux(this.magic),await Promise.all([this.aerie.ready,this.effects.ready]),this.progress(.91,"운해로 향하고 있습니다"),await kr()})(),this.preparing)}setLook(t){this.actor?.setLook(t)}resetEffect(){this.effects?.reset(),this.endClock=0,this.lastYaw=NaN}configure(t){this.quality=t.quality,this.load=1,this.headroom=0,this.averaging=0,this.frameSample=0,this.allowance=0,this.resize(!0)}resize(t=!1,e=0){const n=this.outputSize?.[0]??innerWidth,s=this.outputSize?.[1]??innerHeight,o=this.quality==="high"?1.75:this.quality==="medium"?1.33:1,a=this.outputSize?1:e||Math.min(window.devicePixelRatio||1,o,2560/n,1600/s)*(this.lastMode==="game"?this.load:1);!t&&this.w===n&&this.h===s&&Math.abs(a-this.pixelRatio)<.025||(this.w=n,this.h=s,this.pixelRatio=a,this.gl.setSize(Math.max(1,Math.round(n*a)),Math.max(1,Math.round(s*a)),!1),this.director.resize(n/s))}performance(t,e,n){if(!e.dynamic||n!=="game"||t<=0||t>.5||!this.rendered||this.paused||(this.frameSample+=1,this.averaging+=t,this.frameSample<(this.software?6:16)||this.averaging<.82))return;const s=this.frameSample/this.averaging;if(this.averaging=this.frameSample=0,s<43){this.headroom=0;const o=e.quality==="high"?2:e.quality==="medium"?1:0;if(this.allowance<o)this.allowance++;else{const a=this.quality==="low"?this.software&&this.w>1300?.52:.64:.7;this.load=Math.max(a,this.load-(s<20?.18:s<29?.12:.065))}}else if(s>56){if(++this.headroom<3)return;this.headroom=0,this.load<1?this.load=Math.min(this.load+.06,1):this.allowance=Math.max(this.allowance-1,0)}else this.headroom=0}grade(t,e){if(t!=="game"||!e.dynamic)return e.quality;const n=["high","medium","low"];return n[Math.min(2,n.indexOf(e.quality)+this.allowance)]}render(t,e,n,s,o,a=[],r=!1,c=!1,l=!1){const{director:h,actor:d,lights:f}=this,{camera:u}=h;if(!d)return;const m=t==="game",g=t==="photo",v=t==="ending",p=m||g||v,y=t==="title",_=!p&&!y;this.lastMode!==t&&(this.averaging=this.frameSample=0,this.lastMode=t,this.rendered=!1,v&&(this.endClock=0,this.endStart=performance.now())),h.open(t),this.paused=l,this.performance(s,n,t),this.resize();const x=this.grade(t,n),w=this.film.usesSampleMask(x);d.hair.sampleMask(w),p&&this.aerie?.sampleMask(w),this.world.visible=p,this.portrait.root.visible=_,this.magic.visible=m||g,this.vista.root.visible=y,this.contact.mesh.visible=!y&&!v;const S=l?0:Math.min(.15,s);h.frame(Math.max(1e-4,S));let A="field",T=0;const b=e.player,M=this.motion;if(p){const E=e.time,R=g||l?0:Math.min(.25,Math.max(0,E-this.elapsed));this.elapsed=E;for(const N of a)N.type==="respawn"&&(h.reset(b.pos,b.yaw),this.lastYaw=b.yaw,this.effects?.reset()),h.event(N.type,N.variant);v&&(this.endClock=Math.max(this.endClock+S,(performance.now()-this.endStart)*.001));const L=v&&this.endClock>=5;L?(T=h.reunion(this.endClock-5),A="reunion"):v?(h.ending(this.endClock),T=b.yaw):g?(h.shoot(S,b.pos),T=b.yaw):T=h.play(S,e,n.shake,c),v||(T=b4(this.lastYaw,T,R)),d.root.position.copy(L?h.subject:b.pos),d.root.rotation.y=T;const D=g||v||u.position.distanceTo(b.pos)<2.62;d.setDetail(D),v||this.contact.move(b.pos,Xr(b.pos,0)),Object.assign(M,{action:b.action,phase:b.phase,speed:b.speed,vy:b.vel.y,viewer:!1,pose:0,airborne:b.flying||b.gliding,combat:e.combat,lookX:0,lookY:0,blade:b.equipped.blade,tier:b.equipped.blade==="wake"?0:b.equipped.blade==="dawn"?1:b.equipped.blade==="bell"?3:2,moveAngle:b.speed>.02?Xn(Math.atan2(b.vel.x,b.vel.z)-T):0,turn:R>1e-4&&Number.isFinite(this.lastYaw)?de(Xn(T-this.lastYaw)/R,-6,6):0}),L&&Object.assign(M,Ml,{pose:3,lookX:-.36,lookY:-.28,tier:3}),this.lastYaw=T,this.animTime=E+(v?this.endClock:0),!g&&!l&&d.update(v?S:R,this.animTime,M),v||this.effects?.update(e,a,R,E,u,x)}else{if(d.setDetail(!0),Object.assign(M,Ml),y)T=h.titlePose(o),A="title",M.lookX=.53+.15*Math.sin(o*.42),M.lookY=-.12,this.vista.update(h.subject,o,this.canvas.height);else{const E=h.gallery(S,o,r?"solo":t);T=E.rotation,A=E.lighting,M.pose=t==="inventory"?1:h.viewer.pose,M.tier=t==="inventory"?e.stones:0,M.blade=t==="inventory"?b.equipped.blade:void 0,this.contact.move(h.subject,0),this.portrait.update(o,u,A,h.shot.focus,h.offset)}d.root.position.copy(h.subject),d.root.rotation.y=T,d.update(S,o,M)}p&&this.aerie?.update(S,this.animTime,u,A==="reunion"&&x==="high"?"medium":x,e.cleared,e.stones),f.update(A,x,h.subject,u,o,p&&e.cleared),this.film.draw(this.scene,u,g&&x==="low"&&h.shot.blur?"medium":x,h.shot),this.rendered=!0}photo(t){this.canvas.toBlob(e=>{if(!e)return;const n=document.createElement("a");n.download=t+".png";const s=URL.createObjectURL(e);n.href=s,n.click(),setTimeout(()=>URL.revokeObjectURL(s),3e4)},"image/png")}dispose(){this.actor?.dispose(),this.effects?.dispose(),this.aerie?.dispose(),this.lights.dispose(),this.contact.dispose(),this.portrait.dispose(),this.vista.dispose(),this.film.dispose(),this.gl.dispose()}}const qi={q:{name:"별건너기",cost:12,cooldown:5,description:"순식간에 간격을 좁혀 착지와 동시에 주위를 벤다. 이동 중 무적."},e:{name:"달의 물방울",cost:24,cooldown:16,description:"달빛을 펼쳐 주위의 적을 물리치고 최대 HP의 28%를 회복한다."},r:{name:"천성우",cost:36,cooldown:22,description:"표적의 머리 위에 별을 내려 넓은 범위에 큰 대미지를 준다."}},hi={wake:{id:"wake",slot:"blade",name:"새벽의 세검",description:"별을 품은 기사에게 대대로 전해져 온 은검.",attack:10,defense:0,hp:0},oath:{id:"oath",slot:"charm",name:"맹세의 문장",description:"잃어버린 종소리를 기억하는 작은 별 모양 문장.",attack:0,defense:0,hp:12},pearl:{id:"pearl",slot:"charm",name:"구름의 진주",description:"운해의 물결 사이에서 천 년을 보낸 진주.",attack:0,defense:4,hp:30},dawn:{id:"dawn",slot:"blade",name:"백환의 빛나는 칼날",description:"참배길을 지키는 기사가 내민 황금빛을 띤 검.",attack:17,defense:0,hp:0},plume:{id:"plume",slot:"charm",name:"바람가르기 깃털",description:"하늘을 날았던 새의 깃털. 비행 시 스태미나 소모가 절반으로 줄어든다.",attack:4,defense:0,hp:10},petal:{id:"petal",slot:"charm",name:"불후의 화환",description:"성수 꽃잎을 엮은 화환. 달의 물방울 회복량이 1.5배가 된다.",attack:2,defense:7,hp:42},heart:{id:"heart",slot:"blade",name:"수심의 검",description:"성수의 심을 봉한 수호의 검.",attack:20,defense:6,hp:25},tide:{id:"tide",slot:"charm",name:"파도 소리 귀걸이",description:"맑은 물소리가 마력을 채운다. 일반 공격의 MP 회복량이 2배가 된다.",attack:6,defense:4,hp:22},mirror:{id:"mirror",slot:"blade",name:"수경의 얇은 칼날",description:"수면처럼 흔들리는 칼날. 흘려보낸 일격을 더 강하게 되돌린다.",attack:22,defense:3,hp:10},polaris:{id:"polaris",slot:"blade",name:"성신의 성검",description:"별들의 궤도를 새긴 검. 별건너기 위력이 20% 상승한다.",attack:27,defense:2,hp:0},sundial:{id:"sundial",slot:"charm",name:"별을 읽는 자의 해시계",description:"별을 읽는 자가 남긴 해시계. 스킬 재사용 시간이 15% 단축된다.",attack:8,defense:0,hp:0},veil:{id:"veil",slot:"charm",name:"정적의 베일",description:"종지기가 남긴 비단 베일. 상처 입은 자를 부드럽게 감싼다.",attack:0,defense:12,hp:64},bell:{id:"bell",slot:"blade",name:"천궁의 잔향",description:"깨어난 종소리가 깃든 검. 귀를 기울이면 누군가의 귀환을 알리는 목소리가 들린다.",attack:32,defense:6,hp:32}},e_=8,Wa=[100,150,200,270,345,410,485,560,640],n_=["","","꽃의 향석","물의 향석","별의 향석"],_f=["","","petal","tide","polaris"],Mf=["","",'"봄이 올 때마다 이 나무 아래에서 그 아이의 귀환을 기다렸다."','"그 아이가 구름 바다로 사라진 날, 종은 세 번 울렸다."','"돌아가는 길을 잃으면 그 아이는 무엇을 의지할까."'],bf=["낡은 편지에는 내 이름이 어린 글씨로 적혀 있었다.",'"바람을 잡으려면 먼저 두 손을 펴는 거야."','"꽃이 져도 언젠가 같은 가지에 봄이 온다."','"비 오는 날에 귀를 기울이면 바다 건너의 목소리가 들려."','"길을 잃은 밤에는 가장 작은 별을 찾아봐."','"네가 돌아오는 날, 가장 먼저 알아채는 사람이 나였으면 해."'],oe=(i,t=0,e=0,n=0)=>{const s=Nt[i];return new I(s.x+t,s.y+n,s.z+e)},i_=[new I(bl.x,bl.y,bl.z),oe(1,0,13),oe(2,5,10),oe(3,0,12),oe(4,0,11),oe(5,0,20)],wf=[oe(0),oe(1),oe(2,-2,-2),oe(3,2,-3),oe(4)],wo=[{pos:oe(0,8.3,1.6),item:"pearl"},{pos:oe(1,-10,-10),item:"plume"},{pos:oe(2,-13,-4),item:"heart"},{pos:oe(3,10,-9),item:"mirror"},{pos:oe(4,-6,-10),item:"sundial"},{pos:oe(5,15,11),item:"veil"}],Sf=[oe(2,7,6),oe(2,-9,7),oe(2,-1,-12)],ri=[oe(3,-7,8,6.6),oe(3,6,2,9),oe(3,21,-4,11.8),oe(3,36,-12,17),oe(3,47,-24,22),oe(3,41,-40,18),oe(3,24,-45,14),oe(3,8,-38,19),oe(3,0,-24,22),oe(3,-3,-10,18)],Mi=[new I(2,17,-95),new I(-4,19,-110),new I(0,23,-125),new I(10,28,-139),new I(14,26,-152),new I(9,21,-165),new I(0,16,-177)],o0=[oe(4,-6,4),oe(4,0,-9),oe(4,6,4)],Wd=[oe(5,-12,8),oe(5,12,8),oe(5,0,-13)],s_=oe(0,0,-3.2),ni=(i,t,e,...n)=>n.map(([s,o,a],r)=>({id:i*100+t*10+r+1,kind:s,island:i,wave:t,pos:oe(i,o,a),level:e})),gr=[[],[ni(1,1,1,["warden",0,2]),ni(1,2,1,["warden",-4,-3],["watcher",5,-6]),ni(1,3,2,["herald",0,-6])],[ni(2,1,2,["warden",1,4],["watcher",-6,0]),ni(2,2,2,["warden",-4,-3],["warden",3,-5]),ni(2,3,3,["herald",3,1],["watcher",-4,6])],[ni(3,1,3,["watcher",-6,0],["watcher",6,0]),ni(3,2,3,["herald",-4,-5],["warden",5,4]),ni(3,3,4,["watcher",-6,3],["herald",6,-3])],[ni(4,1,4,["warden",-4,-4],["warden",4,-4]),ni(4,2,4,["herald",0,3],["watcher",3,-7]),ni(4,3,5,["herald",-4,-3],["herald",4,-3])],[ni(5,1,6,["boss",0,-6])]],Ef=gr.flat(2),sc={warden:{name:"백환의 수호자",radius:.64,height:1.4,hp:675,xp:48,speed:2.5},watcher:{name:"멀리 보는 영조",radius:.55,height:1.2,hp:490,xp:42,speed:3.15},herald:{name:"익관의 사도",radius:.83,height:1.85,hp:1190,xp:73,speed:2.96},boss:{name:"망각의 종지기 아스트레아",radius:2.05,height:5.4,hp:13500,xp:430,speed:3.65}},qd={warden:["swing","dash","swing","nova"],watcher:["burst","burst","meteor"],herald:["dash","swing","nova","meteor","swing"],boss:["swing","wave","dash","meteor","nova","swing"]},o_=["meteor","dash","swing","wave","nova","meteor","swing","dash"],r_={swing:1,dash:1.12,nova:1.32,burst:.91,meteor:1.16,wave:1.13},a_={swing:.94,dash:1.12,nova:1.45,burst:1.27,meteor:1.58,wave:1.5};class c_{id;kind;level;island;wave;name;pos;vel=new I;yaw;hp;maxHp;radius;height;attack="swing";state="spawn";phase=0;duration;stage=1;flash=0;barrier=0;cooldown;count=0;stagger=0;marks=[];previous=new I;direction=new I;dash=new I;side;constructor(t,e){this.id=t.id,this.kind=t.kind,this.pos=t.pos.clone(),this.level=t.level,this.island=t.island,this.wave=t.wave,this.side=t.id%2?1:-1,this.yaw=Gn(this.pos,e),this.cooldown=.15+(t.id%10-1)*.6;const n=sc[this.kind];this.name=n.name,this.height=n.height,this.radius=n.radius,this.maxHp=this.hp=Math.round(n.hp*(this.boss?1:1+.23*(t.level-1))),this.duration=this.boss?2.2:.7+.16*(t.id%10-1),this.attack=qd[this.kind][0],this.kind==="herald"&&(this.barrier=1),po(this.pos,e,this.radius+1.8),this.boundary()}get boss(){return this.kind==="boss"}start(t,e){this.state=t,this.phase=0,this.duration=e}cancel(t){this.marks.length=0;for(let e=t.telegraphs.length-1;e>=0;e--)t.telegraphs[e].owner===this.id&&t.telegraphs.splice(e,1)}damage(t,e,n,s){if(!this.hp||this.state==="spawn"&&this.phase<.32)return!1;if(this.barrier>0){if(this.boss)return t.notice("빛나는 별인에 서서 결계를 풀자"),!1;const a=e/t.player.attack*(s?.16:n?.079:.025);this.barrier=Math.max(0,this.barrier-a),this.barrier>0?e=Math.max(1,Math.round(e*.25)):(t.emit("toast",{text:"익관의 결계 파괴"}),t.player.perfect=1.85)}this.hp=Math.max(0,this.hp-e),this.flash=.12;const o=this.pos.clone();if(o.y+=this.height,t.emit("hit",{pos:o,amount:e,variant:s?1:0,enemy:this.id}),!this.hp)this.cancel(t),this.start("death",this.boss?3.2:1.16),t.emit("die",{pos:this.pos,enemy:this.id,yaw:this.yaw,amount:sc[this.kind].xp}),t.onKilled(this);else if(this.boss&&this.stage===1&&this.hp<=this.maxHp*.52){this.cancel(t),this.stage=2,this.barrier=1,this.count=0,this.start("awaken",1.92);const a=Nt[this.island];this.dash.set(a.x-this.pos.x,0,a.z-this.pos.z),this.cooldown=0,t.emit("awaken",{pos:this.pos,enemy:this.id,yaw:this.yaw}),t.beginWard()}else!this.boss&&this.stagger<=0&&n&&(this.state==="chase"||this.state==="recover"||this.state==="idle")&&(this.state==="recover"?this.cooldown=(1-this.phase)*this.duration+this.rest():this.cooldown=Math.max(this.cooldown,.27),this.start("hit",.31),this.stagger=2.9);return!0}choose(t,e){if(this.boss&&this.barrier>0)return this.count%2?"wave":"meteor";const n=this.stage===2?o_:qd[this.kind],s=n[this.count%n.length];return t.player.pos.y-this.pos.y>(this.boss?5:2.6)?this.boss?"meteor":"burst":this.kind==="watcher"?e<2.5&&this.count%2?"nova":s:e>(this.boss?15:12)?this.boss?"meteor":"dash":e>(this.boss?7.2:4.6)&&(s==="swing"||s==="nova")?"dash":s}swingRange(){return this.boss?8.6:this.kind==="herald"?4.6:3.9}rest(){return this.boss?.52:this.kind==="watcher"?1.42:1.13}prepare(t,e){this.attack=e,this.count++;const n=t.player.pos;this.yaw=Gn(this.pos,n),this.side=-this.side,this.start("windup",a_[e]*(this.boss?this.stage===1?1.22:1.05:1));const s=(o,a,r=this.pos,c=0,l=0)=>{const h={id:t.nextId(),owner:this.id,attack:e,yaw:this.yaw,shape:o,pos:r.clone(),radius:a,width:c,angle:l,progress:0,duration:this.duration};h.pos.y=this.pos.y,this.marks.push(h),t.telegraphs.push(h)};if(e==="swing")s("cone",this.swingRange(),this.pos,0,this.boss?2.75:2.36);else if(e==="dash"){const o=de(nn(n,this.pos)+2.1,5.6,this.boss?18.5:12.5);s("beam",o,this.pos,this.boss?4.8:2.75),fs(this.dash,this.yaw,o-this.radius);const a=Nt[this.island];this.dash.add(this.pos),wl(this.dash,a,a.r-this.radius-1.2),this.dash.sub(this.pos)}else if(e==="nova")s("circle",this.boss?this.stage===2?9.5:8.3:5.2);else if(e==="wave")s("ring",15,this.pos,10.6);else{const o=this.boss?3.65:e==="meteor"?2.7:2.25;if(s("circle",o,n),e==="meteor")for(const a of[-1,1]){const r=fs(new I,this.yaw+Math.PI/2,a*o*1.92),c=n.clone().add(r);nn(c,Nt[this.island])<Nt[this.island].r&&s("circle",o,c)}}t.lastWarning=t.time,t.emit("warn",{enemy:this.id,yaw:this.yaw,pos:this.pos,target:n.clone()})}fire(t){this.start("strike",this.boss?.65:.42);for(const n of this.marks)n.progress=1,t.emit("enemyStrike",{enemy:this.id,pos:this.pos,target:n.pos.clone(),yaw:this.yaw,telegraph:n});const e=this.boss?this.stage===1?40:48:19+this.level*3.3+(this.kind==="herald"?5:0);t.player.receive(t,this,this.marks,Math.round(e*r_[this.attack])),this.cancel(t)}boundary(){const t=Nt[this.island];wl(this.pos,t,t.r-this.radius-.8),of(this.pos,this.radius,this.height+1),wl(this.pos,t,t.r-this.radius-.3)}steer(t,e,n){const s=this.kind==="watcher",o=t.player.pos,a=Gn(this.pos,o);this.yaw=ks(this.yaw,a,8.5,e);const r=s?de((n-7.5)*.5,-.65,1):de((n-this.radius-1.53)*.6,0,1),c=(s?.47:.18)*de(1-r,0,1)*this.side,l=fs(this.direction,a,r);l.x+=Math.cos(a)*c,l.z-=Math.sin(a)*c;for(const d of Ac){const f=d.x-this.pos.x,u=d.z-this.pos.z;if(Math.abs(f)>6||Math.abs(u)>6||f*l.x+u*l.z<=0)continue;const m=Math.hypot(f,u);if(m>this.radius+d.r+1.4||m<.001)continue;const g=f*l.z-u*l.x>0?1:-1,v=de((this.radius+d.r+1.4-m)*.82,0,.95);l.x-=g*u/m*v,l.z+=g*f/m*v}l.clampLength(0,1);const h=sc[this.kind].speed*(this.stage===2?1.24:1);this.pos.addScaledVector(l,e*h);for(const d of t.enemies)d===this||d.hp<=0||po(this.pos,d.pos,this.radius+d.radius+.35);po(this.pos,o,this.radius+.65),this.boundary()}chase(t,e){const n=nn(this.pos,t.player.pos),s=this.choose(t,n),o=this.boss&&this.barrier>0?45:s==="swing"?this.swingRange()-.36:s==="nova"?this.boss?8:4.8:s==="wave"?14:s==="dash"?this.boss?18:12:30;this.cooldown<=0&&n<=o&&(this.boss||t.time-t.lastWarning>.88)?this.prepare(t,s):this.boss&&this.barrier>0?this.yaw=ks(this.yaw,Gn(this.pos,t.player.pos),6,e):this.steer(t,e,n)}tick(t,e){if(this.flash=Math.max(0,this.flash-e),this.stagger=Math.max(0,this.stagger-e),this.previous.copy(this.pos),this.state==="chase"||this.state==="idle")this.cooldown-=e,this.phase=(this.phase+e*.7)%1,this.chase(t,e);else{const n=this.phase;this.phase=Math.min(1,this.phase+e/this.duration);const s=this.phase>=1;if(this.state==="awaken"){const o=a=>a*a*(3-2*a);this.pos.addScaledVector(this.dash,o(this.phase)-o(n)),s&&this.start("chase",1)}else this.state==="windup"?(this.marks.forEach(o=>o.progress=this.phase),s&&this.fire(t)):this.state==="strike"?(this.attack==="dash"&&(this.pos.addScaledVector(this.dash,(1-n)**2-(1-this.phase)**2),po(this.pos,t.player.pos,this.radius+.53),this.boundary()),s&&this.start("recover",this.boss?this.stage===2?.72:1.05:1.02)):s&&this.state!=="death"&&(this.state==="recover"&&(this.cooldown=this.rest()),this.start("chase",1))}this.vel.subVectors(this.pos,this.previous).multiplyScalar(1/e)}}const Xd=[{action:"attack1",length:.47,impact:.42,arc:105,damage:1},{action:"attack2",length:.53,impact:.46,arc:140,damage:1.25},{action:"attack3",length:.72,impact:.56,arc:245,damage:1.95}],Nl={q:{length:.62,impact:.45,radius:3.6,damage:3.45,id:1},e:{length:.9,impact:.55,radius:5.2,damage:2.2,id:2},r:{length:1.25,impact:.64,radius:6.8,damage:7.9,id:3}},$d=.31,l_=["q","e","r"],h_=i=>i.held.has("Mouse0"),Cn=(i,t)=>Math.max(0,i-t);class Bl{pos=new I;vel=new I;yaw=Math.PI;speed=0;action="idle";phase=0;grounded=!0;flying=!1;gliding=!1;invulnerable=0;perfect=0;combo=0;hp=0;maxHp=0;mp=100;maxMp=100;stamina=100;maxStamina=100;level=1;xp=0;nextXp=100;attack=0;defense=0;cooldown={q:0,e:0,r:0};potions=3;potionCooldown=0;inventory=[];equipped={blade:"wake",charm:"oath"};axes=new I;previous=new I;motion=new I;origin=new I;target=new I;length=0;impact=0;dealt=!1;gait=0;coyote=.14;jumpBuffer=0;dodgeRecovery=0;guardTime=0;guardRecovery=0;parry=0;outOfReach=0;comboTime=0;hurtTime=0;staminaDelay=0;exhausted=!1;pending=null;commandTTL=0;burstLift=0;flightRequest=0;autoGlide=!1;constructor(t){this.pos.copy(i_[t.checkpoint]),this.refresh(t),this.hp=this.maxHp,this.potions=t.potions}refresh(t){const e=this.maxHp,n=t.growth();this.level=n.level,this.xp=n.xp,this.nextXp=n.nextXp,this.inventory=t.inventory(),this.equipped={...t.equipped};const s=hi[this.equipped.blade],o=hi[this.equipped.charm];this.attack=16+4*(this.level-1)+s.attack+o.attack,this.defense=2*(this.level-1)+s.defense+o.defense,this.maxHp=208+23*(this.level-1)+s.hp+o.hp,e&&this.hp>0&&(this.hp=Math.max(1,this.hp*this.maxHp/e))}restore(t,e){const n=Math.min(e,this.maxHp-this.hp);n<=0||!this.hp||(this.hp+=n,t.emit("heal",{amount:Math.round(n)}))}drink(t){return!this.hp||this.hp>=this.maxHp||this.potions<=0||this.potionCooldown>0?(t.notice(this.potions?this.potionCooldown>0?"별이슬은 아직 사용할 수 없다":"HP가 가득 찼습니다":"별이슬을 다 썼습니다"),!1):(this.potions--,this.potionCooldown=e_,this.restore(t,Math.ceil(this.maxHp*.48)),t.emit("potion"),!0)}spend(t){this.stamina=Math.max(0,this.stamina-t),this.stamina||(this.exhausted=!0),this.staminaDelay=.52}updateTimers(t,e){this.invulnerable=Cn(this.invulnerable,e),this.perfect=Cn(this.perfect,e),this.comboTime=Cn(this.comboTime,e),this.hurtTime=Cn(this.hurtTime,e),this.guardRecovery=Cn(this.guardRecovery,e),this.parry=Cn(this.parry,e),this.dodgeRecovery=Cn(this.dodgeRecovery,e),this.flightRequest=Cn(this.flightRequest,e),this.jumpBuffer=Cn(this.jumpBuffer,e),this.staminaDelay=Cn(this.staminaDelay,e),this.potionCooldown=Cn(this.potionCooldown,e),this.commandTTL=Cn(this.commandTTL,e),this.burstLift=Cn(this.burstLift,e),this.commandTTL||(this.pending=null),this.comboTime||(this.combo=0);for(const n of l_)this.cooldown[n]=Cn(this.cooldown[n],e);this.coyote=this.grounded?.14:Cn(this.coyote,e),this.mp=Math.min(this.maxMp,this.mp+e*(t.combat?1.8:8)),!t.combat&&this.hurtTime===0&&(this.hp=Math.min(this.maxHp,this.hp+e*this.maxHp*.035)),!this.staminaDelay&&this.grounded&&this.action!=="guard"&&(this.stamina=Math.min(this.maxStamina,this.stamina+e*22),this.stamina>=10&&(this.exhausted=!1))}readCommands(t,e){const n=e.pressed;n.has("Tab")&&(t.lock=t.lock?null:t.nearest(28,e.yaw),!t.lock&&!t.combat&&t.notice("근처에 록온할 수 있는 적이 없다")),n.has("KeyG")&&t.usePotion(),n.has("KeyF")&&(this.flightRequest=.92),this.flightRequest>0&&(t.wings?this.flying?(this.flying=!1,this.vel.y=Math.min(this.vel.y,0),this.burstLift=this.flightRequest=0):this.stamina<5?(this.flightRequest=0,t.notice("지상에서 스태미나를 회복하자")):(!this.length||this.action==="land"||this.dealt&&this.phase>.5)&&(this.flying=!0,this.gliding=this.autoGlide=!1,this.grounded=!1,this.jumpBuffer=this.coyote=this.flightRequest=0,this.pending==="attack"&&(this.pending=null),this.vel.y=Math.max(4,this.vel.y),this.burstLift=.28,this.length=0,this.action="flight",t.lock=null,t.emit("flight")):(this.flightRequest=0,t.notice("백환의 참배길에서 별의 날개를 되찾자"))),n.has("Space")&&!this.flying&&(this.jumpBuffer=.18);const s=n.has("ShiftLeft")||n.has("ShiftRight")?"dodge":n.has("KeyQ")?"q":n.has("KeyE")?"e":n.has("KeyR")?"r":n.has("Mouse2")?"guard":n.has("Mouse0")?"attack":null;s&&!(s==="attack"&&this.pending)&&(this.pending=s,this.commandTTL=s==="attack"?.36:s==="dodge"||s==="guard"?.29:.57)}setOneShot(t,e,n=0){this.action=t,this.length=e,this.phase=0,this.impact=n,this.dealt=n===0,this.motion.set(0,0,0),this.origin.copy(this.pos),this.target.copy(this.pos),this.guardTime=0,this.parry=0}beginDodge(t){return this.dodgeRecovery>0||this.stamina<17?!1:(this.setOneShot("dodge",.43),this.spend(17),this.dodgeRecovery=.49,this.invulnerable=.3,this.axes.lengthSq()>0?this.motion.copy(this.axes):fs(this.motion,this.yaw+(t.combat?Math.PI:0)),this.motion.multiplyScalar(this.flying?5.2:3.78),this.yaw=Gn({x:0,z:0},this.motion),t.emit("dodge"),!0)}aim(t,e){const n=this.axes.lengthSq()?Math.atan2(this.axes.x,this.axes.z):this.yaw,s=t.lock&&nn(this.pos,t.lock.pos)<=e+t.lock.radius?t.lock:t.nearest(e,n);return s?this.yaw=Gn(this.pos,s.pos):this.yaw=n,s}beginAttack(t){this.combo=this.combo%3+1;const e=Xd[this.combo-1];this.setOneShot(e.action,e.length,e.impact),this.comboTime=e.length+.68;const n=this.aim(t,4.45),s=n?de(nn(this.pos,n.pos)-n.radius-1.25,0,2.38):this.axes.lengthSq()?.92:.43;fs(this.motion,this.yaw,s),t.emit("attack",{variant:this.combo})}beginSkill(t,e){if(this.cooldown[e]>0){t.notice(qi[e].name+"은(는) 아직 사용할 수 없다");return}if(this.mp<qi[e].cost){t.notice("일반 공격을 적중해 MP를 회복하자");return}if(this.mp-=qi[e].cost,this.cooldown[e]=qi[e].cooldown*(this.equipped.charm==="sundial"?.85:1),this.comboTime=0,this.setOneShot(e,Nl[e].length,Nl[e].impact),e==="q"){const n=this.aim(t,11),s=n?de(nn(this.pos,n.pos)-n.radius-1.16,0,11):6.25;fs(this.motion,this.yaw,s),this.target.add(this.motion),this.invulnerable=.36}else if(e==="r"){const n=this.aim(t,17);n?this.target.copy(n.pos):this.target.add(fs(this.motion,this.yaw,6)),this.motion.set(0,0,0)}t.emit(e,{target:this.target.clone()})}handleAction(t,e,n){this.action==="guard"&&(this.guardTime+=n);const s=this.action==="land"||this.action.startsWith("attack")||this.dealt&&this.action!=="dodge"&&this.action!=="hit";if(this.pending==="dodge"&&(!this.length||s)&&(this.beginDodge(t)?this.pending=null:this.stamina<17&&(this.pending=null,t.notice("스태미나가 부족하다"))),this.pending==="guard"&&this.action.startsWith("attack")&&this.dealt&&this.stamina>=8&&(this.pending=null,this.beginGuard(t)),this.pending&&(this.pending==="q"||this.pending==="e"||this.pending==="r")&&this.action.startsWith("attack")&&this.dealt&&this.phase>.64&&(this.length=0),!(this.length&&this.action!=="land")){if(this.jumpBuffer&&this.coyote&&!this.flying&&(this.jumpBuffer=this.coyote=this.length=0,this.vel.y=7.8,this.grounded=!1,t.emit("jump")),this.pending&&this.pending!=="dodge"){const o=this.pending;this.pending=null,o==="attack"?this.beginAttack(t):o!=="guard"?this.beginSkill(t,o):this.stamina>=8&&this.beginGuard(t)}!this.length&&this.action!=="guard"&&e.held.has("Mouse2")&&this.stamina>=8&&this.beginGuard(t),this.action==="guard"&&(this.stamina<2||!e.held.has("Mouse2")&&this.guardTime>=.16)&&(this.action="idle",this.parry=this.guardTime=0),!this.length&&this.action!=="guard"&&h_(e)&&this.beginAttack(t)}}beginGuard(t){this.action="guard",this.length=0,this.guardTime=this.phase=0,this.guardRecovery<=0&&(this.parry=.25,this.guardRecovery=.62),this.aim(t,8),t.emit("guard")}deal(t){this.dealt=!0;const e=this.action;let n=this.pos,s=2.5,o=Math.PI,a=1,r=!1;const c=e==="q"||e==="e"||e==="r";if(c){const h=Nl[e];s=h.radius,a=h.damage,r=!0,e==="q"&&this.equipped.blade==="polaris"&&(a*=1.2),e==="r"&&(n=this.target),e==="e"&&this.restore(t,Math.ceil(this.maxHp*(this.equipped.charm==="petal"?.42:.28))),t.emit("release",{variant:h.id,pos:n,target:this.origin.clone()}),t.impact(0,e==="r"?.07:.025)}else{const h=Xd[Math.max(0,this.combo-1)];o=h.arc*Math.PI/360,a=h.damage,r=this.combo===3}let l=!1;for(const h of t.enemies){if(!h.hp||nn(h.pos,n)>s+h.radius||Math.abs(h.pos.y-n.y)>Math.max(2.6,h.height+.8)&&e!=="r"||Math.abs(Xn(Gn(n,h.pos)-this.yaw))>o)continue;const d=!!this.perfect||this.combo===3&&!c&&h.state==="recover",f=d?1.5:1;l=h.damage(t,Math.round(this.attack*a*f),r,d)||l}l&&!c&&(this.mp=Math.min(this.maxMp,this.mp+(this.combo===3?8:4)*(this.equipped.charm==="tide"?2:1))),l&&t.impact(r?.057:.028,r?.052:.019)}receive(t,e,n,s){if(this.hp<=0||t.state!=="playing")return;const o=this.pos.y-e.pos.y,a=e.attack==="meteor"||e.attack==="burst"?40:e.attack==="wave"?.88:e.kind==="boss"?5.5:2.8;if(o>a||o<-1)return;const r=n.some(h=>Md(this.pos,h));if(this.invulnerable>0){this.action==="dodge"&&this.phase<=.5&&(r||n.some(h=>Md(this.origin,h,.32)))&&(this.perfect=2.5,this.stamina=Math.min(this.maxStamina,this.stamina+17),this.mp=Math.min(this.maxMp,this.mp+14),t.emit("perfect"),t.impact(.095,.036));return}if(!r)return;const c=this.action==="guard"&&this.stamina>=8;if(c&&this.parry>0){this.setOneShot("attack3",.54),this.yaw=Gn(this.pos,e.pos),this.invulnerable=.48,this.perfect=2,this.mp=Math.min(this.maxMp,this.mp+16),t.emit("counter",{enemy:e.id,target:e.pos.clone()}),e.damage(t,Math.round(this.attack*(this.equipped.blade==="mirror"?5.4:3.6)),!0,!0),t.impact(.085,.065);return}const l=Math.max(1,Math.round(s*(1-this.defense/100)*(c?.22:1)));c&&this.spend(12),this.hp=Math.max(0,this.hp-l),this.hurtTime=4,this.invulnerable=.46,t.emit("hurt",{enemy:e.id,amount:l,variant:c?1:0}),t.impact(c?.018:.053,c?.02:.061),this.hp?!c&&this.action!=="q"&&this.action!=="e"&&this.action!=="r"&&(this.setOneShot("hit",.31),fs(this.motion,Gn(e.pos,this.pos),.52)):t.defeat()}displacement(t){const e=this.action;if(e==="dodge"||e==="hit")return 1-(1-t)**2.1;const n=de(t/Math.max(.01,this.impact),0,1);return n*n*(3-2*n)}flightLift(t,e){let n=e.held.has("Space")?8.5:e.held.has("KeyX")?-8.5:this.burstLift?6.7:0;if(this.axes.lengthSq()>.01)for(const a of Nt){const r=a.y+2.5-this.pos.y;if(r<=0)continue;const c=a.x-this.pos.x,l=a.z-this.pos.z,h=Math.hypot(c,l),d=h-a.r;d<-1||d>5+Math.max(24,r*2)||(c*this.axes.x+l*this.axes.z)/Math.max(h,.01)<.42||(n===0||d<1&&r>2.5)&&(n=de(r*3,0,9.8))}const o=t.activeRing;return o&&!e.held.has("Space")&&!e.held.has("KeyX")&&nn(this.pos,o)<24&&(n=de((o.y-this.pos.y-1)*3.8,-9.8,9.8)),n>0&&(n*=de((40-this.pos.y)/2,0,1)),n}advanceStride(t,e){const n=Math.atan2(this.vel.x,this.vel.z)-this.yaw,s=Math.abs(Math.sin(n)),o=Wu(this.speed,this.action==="guard"),a=Xu(o,qu(o,s)),r=this.gait+this.speed*e/a;Math.floor(r*2)!==Math.floor(this.gait*2)&&t.emit("step",{variant:_d(this.pos.x,this.pos.z)}),this.phase=this.gait=r%1}move(t,e,n){const s=e.held.has("ShiftLeft")||e.held.has("ShiftRight"),o=e.held.has("KeyZ"),a=this.axes.lengthSq()>.01;if(this.flying&&(this.spend(n*(s?5.8:2.8)*(this.equipped.charm==="plume"?.5:1)),this.stamina<=0&&(this.flying=!1,this.autoGlide=!0,t.notice("날개를 쉬게 하자 X로 하강"))),!this.flying&&!this.grounded){e.held.has("KeyX")&&(this.autoGlide=!1);const d=this.vel.y<=.15&&(e.held.has("Space")||this.autoGlide);d&&!this.gliding&&t.emit("glide"),this.gliding=d}const r=!this.length||this.action==="land",c=this.action==="guard",l=a&&s&&!o&&!c&&!this.exhausted;if(r){this.grounded&&l&&this.spend(n*5.6);const d=this.flying?s?15.8:11.5:this.gliding?8.5:c?Hu:o?Eo:l?Vu:Za;!a&&this.gliding&&fs(this.axes,this.yaw,.71);const f=this.flying?a?8.7:11:this.gliding?7.2:this.grounded?23:10;this.vel.x=Ve(this.vel.x,this.axes.x*d,f,n),this.vel.z=Ve(this.vel.z,this.axes.z*d,f,n),t.lock?this.yaw=ks(this.yaw,Gn(this.pos,t.lock.pos),22,n):a&&(this.yaw=ks(this.yaw,Math.atan2(this.axes.x,this.axes.z),this.flying?9:20,n)),this.pos.x+=this.vel.x*n,this.pos.z+=this.vel.z*n}if(this.length){const d=this.phase;if(this.phase=Math.min(1,d+n/this.length),!r){const f=this.displacement(this.phase)-this.displacement(d);this.pos.addScaledVector(this.motion,f),this.vel.x=this.motion.x*f/n,this.vel.z=this.motion.z*f/n}}this.flying?this.vel.y=Ve(this.vel.y,this.flightLift(t,e),10,n):this.gliding?this.vel.y=Ve(this.vel.y,-1.72,13,n):this.grounded||(this.vel.y=Math.max(-27,this.vel.y-20.6*n)),this.pos.y=Math.min(40,this.pos.y+this.vel.y*n),this.pos.y>=40&&(this.vel.y=Math.min(0,this.vel.y)),M4(this.pos,this.previous.y),of(this.pos,$d,1.72);for(const d of t.enemies)d.hp&&this.pos.y<d.pos.y+d.height+1&&po(this.pos,d.pos,d.radius+$d);let h=Xr(this.pos);if(this.grounded&&!r&&(t.combat||this.action!=="dodge")&&!isFinite(h)&&(this.pos.x=this.previous.x,this.pos.z=this.previous.z,h=Xr(this.pos)),this.previous.y>=h-.14&&this.pos.y<=h+.018&&this.vel.y<=.01){const d=!this.grounded;this.pos.y=h,this.grounded=!0,this.flying=this.gliding=this.autoGlide=!1,this.vel.y=this.burstLift=0,d&&(this.length||this.setOneShot("land",.2),t.emit("land",{variant:_d(this.pos.x,this.pos.z)}))}else this.grounded=!1;if(this.speed=nn(this.pos,this.previous)/n,this.pos.y<-25||!t.wings&&this.gliding&&this.pos.y<-6){t.rescue();return}this.length?(!this.dealt&&this.phase>=this.impact&&this.deal(t),this.phase>=1&&(this.length=0)):c?this.grounded&&this.speed>.16?this.advanceStride(t,n):this.phase=(this.phase+n*.5)%1:this.flying||this.gliding?(this.action=this.flying?"flight":"glide",this.phase=(this.phase+n*.5)%1):this.grounded?this.speed>.16?(this.action=this.speed>6.7?"sprint":this.speed>2.6?"run":"walk",this.advanceStride(t,n)):(this.action="idle",this.phase=(this.phase+n*.25)%1):(this.action="jump",this.phase=de((7.8-this.vel.y)/15.6,0,1))}tick(t,e,n){this.updateTimers(t,n),_4(this.axes,e),t.lock&&(this.outOfReach=nn(this.pos,t.lock.pos)>30?this.outOfReach+n:0,this.outOfReach>.4&&(t.lock=null)),this.readCommands(t,e),this.handleAction(t,e,n),this.previous.copy(this.pos),this.move(t,e,n)}endPose(t){this.setOneShot(t?"victory":"death",t?3:1.75),this.speed=0,this.vel.set(0,0,0),this.flying=this.gliding=!1}settle(t){this.phase=Math.min(1,this.phase+t/this.length);const e=Xr(this.pos);this.pos.y>e&&Number.isFinite(e)&&(this.pos.y=Math.max(e,this.pos.y-9*t),this.grounded=this.pos.y===e)}}const r0="echoes.empyrean.journey.v1",jd=new Set(Ef.map(i=>i.id)),Tf=(i,t,e)=>typeof i=="number"&&Number.isFinite(i)&&i>=t&&i<=e,cs=(i,t,e)=>Tf(i,t,e)&&Number.isInteger(i),Dn=(i,t)=>(i&1<<t)!==0,Yi=i=>{let t=0;for(;i;i&=i-1)t++;return t};class gs{checkpoint=0;elapsed=0;defeats=0;defeated=new Set;chests=0;petals=0;rings=0;road=0;stars=0;stones=0;potions=3;equipped={blade:"wake",charm:"oath"};get wings(){return this.won(1)}get cleared(){return this.won(5)}won(t){return t>0&&gr[t].every(e=>e.every(n=>this.defeated.has(n.id)))}nextGroup(t){return gr[t].find(e=>e.some(n=>!this.defeated.has(n.id)))}growth(){let t=75*Yi(this.stones);for(const n of Ef)this.defeated.has(n.id)&&(t+=sc[n.kind].xp);let e=1;for(;e<Wa.length&&t>=Wa[e-1];)t-=Wa[e-1],e++;return{level:e,xp:t,nextXp:Wa[e-1]}}inventory(){const t=["wake","oath"];this.wings&&t.push("dawn");for(let e=2;e<=4;e++)Dn(this.stones,e)&&t.push(_f[e]);for(let e=0;e<wo.length;e++)Dn(this.chests,e)&&t.push(wo[e].item);return this.cleared&&t.push("bell"),t}summary(){return{level:this.growth().level,checkpoint:Nt[this.checkpoint].name,stones:Yi(this.stones),wings:this.wings,elapsed:this.elapsed,cleared:this.cleared}}snapshot(t=this.potions){return{version:1,seconds:Math.round(this.elapsed*1e3)/1e3,checkpoint:this.checkpoint,defeats:this.defeats,defeated:[...this.defeated],chests:this.chests,petals:this.petals,rings:this.rings,stars:this.stars,road:this.road,stones:this.stones,potions:t,equipped:{...this.equipped}}}save(){try{return localStorage.setItem(r0,JSON.stringify(this.snapshot())),!0}catch{return!1}}static load(){try{return gs.parse(localStorage.getItem(r0))}catch{return null}}static parse(t){try{if(!t||t.length>4096)return null;const e=JSON.parse(t);if(!e||e.version!==1||!Tf(e.seconds,0,1e9)||!cs(e.checkpoint,0,Nt.length-1)||!cs(e.defeats,0,1e7)||!cs(e.potions,0,9)||!cs(e.chests,0,(1<<wo.length)-1)||!cs(e.petals,0,(1<<Sf.length)-1)||!cs(e.rings,0,ri.length)||!cs(e.stars,0,o0.length)||!cs(e.road,0,Mi.length)||!cs(e.stones,0,28)||e.stones&3||!Array.isArray(e.defeated)||e.defeated.length>jd.size||!e.defeated.every(s=>typeof s=="number"&&jd.has(s)))return null;const n=new gs;if(n.checkpoint=e.checkpoint,n.elapsed=e.seconds,n.defeats=e.defeats,n.defeated=new Set(e.defeated),n.chests=e.chests,n.petals=e.petals,n.rings=e.rings,n.road=e.road,n.stars=e.stars,n.stones=e.stones,n.potions=e.potions,!n.wings&&(n.checkpoint>1||n.stones||n.petals||n.rings||n.stars)||n.road&&Yi(n.stones)!==3||n.cleared&&n.road!==Mi.length)return null;for(let s=2;s<=4;s++)if(Dn(n.stones,s)&&!n.won(s))return null;for(const s of["blade","charm"]){const o=e.equipped?.[s];n.inventory().includes(o)&&hi[o].slot===s&&(n.equipped[s]=o)}return n}catch{return null}}}const jo=Nt.map((i,t)=>oe(t)),Yd=new I(0,0,-16.4),d_=new I(0,0,-27),zl="F 비행 Space 상승 X 하강 F로 날개 접기",u_="WASD 이동 마우스 시점 Shift 길게 눌러 질주",f_="F로 날아오르기 날개를 접고 Space 길게 눌러 활공",ls=["새벽의 부름","날개를 되찾다","꽃의 기억","물의 기억","별의 기억","마지막 종지기"];function Zd(i,t){let e,n=1/0;for(const s of i.pickups){if(s.kind!==t)continue;const o=nn(s.pos,i.player.pos);o<n&&(e=s,n=o)}return e}function p_(i){const t=i.player;if(t.flying)return"F로 날개를 접고 지상의 수호자에게 접근";if(t.gliding)return"Space를 놓아 지상으로";if(t.hp<t.maxHp*.55){if(t.potions>0&&!t.potionCooldown)return"G 별이슬 마시기 HP 회복";if(!t.cooldown.e&&t.mp>=24)return"E 달의 물방울 주위를 공격하고 HP 회복"}if(t.perfect>0)return"반격 기회 주는 대미지 상승 중";if(i.enemies.some(n=>n.hp&&n.barrier>0))return"연격의 마지막과 스킬로 보라 결계를 부수기";if(i.boss&&i.telegraphs[0]?.attack==="wave")return"충격파를 점프로 넘거나 고리 안쪽으로";if(!i.wings&&!i.journey.defeated.size){const n=["왼쪽 클릭 길게 눌러 연격 Tab 록온","붉은 예조가 차기 직전 Shift로 회피","오른쪽 클릭 방어 직전에 자세를 잡으면 반격","Q 별건너기　E 달의 물방울　R 천성우"];return n[Math.floor((i.time-i.waveStart)/4.8)%n.length]}if(t.mp<20)return"일반 공격을 적중하면 MP 회복";const e=["Q 별건너기 E 회복과 충격파 R 천성우","붉은 예조가 차기 직전 Shift로 회피","오른쪽 클릭 방어 직전에 자세를 잡으면 반격","Tab 록온 왼쪽 클릭 길게 눌러 연격"];return e[Math.floor((i.time-i.waveStart)/6)%e.length]}function m_(i){const t=i.player,e=i.journey,n=i.arena,s=(d,f,u,m,g)=>({title:d,text:f,hint:u,target:m,marker:g});if(t.hp<=0||i.state!=="playing")return s("","","",null,"");if(i.cleared){const d=Zd(i,"treasure");return d?s("종의 여운","남겨진 보물 찾기 "+Yi(e.chests)+"/6",t.flying?zl:"I 장비 확인 F 비행",d.pos,"보물"):s("종의 여운","깨어난 하늘을 자유롭게 누비기",t.flying?zl:"F 비행 공중에서 Space 길게 눌러 활공",null,"")}const o=i.seal;if(o&&o.charge!==void 0){const d=!!i.boss,f=d?Math.round(3-(i.boss?.barrier||0)*3):e.stars,u=d?"종지기의 결계":"별지도를 따라가기",m=o.charge>0?"공명 "+Math.floor(o.charge*10)*10+"％":"",g=(d?"결계 풀기 ":"별인 밝히기 ")+f+" / 3",v=t.flying?"F로 날개를 접고 빛나는 별인 위에 착지":m||(d?"빛나는 별인 위에 서서 종지기의 힘을 가라앉히기":"발밑의 빛이 찰 때까지 별인 위에 서기");return s(u,g,v,o.pos,"별인")}const a=i.lock||i.nearest(1/0,t.yaw);if(a){const d=ls[n],f=n===5?a.stage===1?"아스트레아 해방하기":"마지막 봉인 부수기":"수호자 쓰러뜨리기 "+a.wave+" / "+gr[n].length;return s(d,f,p_(i),a.pos,a.name)}if(!i.wings)return n===1?s(ls[1],"참배길의 수호자 쓰러뜨리기","Tab 록온 왼쪽 클릭 길게 눌러 연격",jo[1],"참배길 중앙"):t.pos.z>1.4?s(ls[0],"석교를 건너 백환의 참배길로",u_,Yd,"석교 건너편"):t.pos.z>-14.5?s(ls[0],"무너진 석교 뛰어넘기","달리며 Space로 점프 길게 눌러 활공",Yd,"건너편"):s(ls[1],"백환의 참배길 들어가기","Tab 록온 왼쪽 클릭 길게 눌러 연격",d_,"백환의 참배길");if((n===3||e.rings&&nn(t.pos,Nt[3])<76)&&e.rings<ri.length)return s(ls[3],"바람의 고리를 순서대로 통과 "+e.rings+" / "+ri.length,t.flying?"나아가면 고리 높이에 가까워짐 Space 상승 X 하강":"F로 비행 빛나는 고리를 향해",ri[e.rings],"바람의 고리");if(n>=2&&n<=4&&!Dn(e.stones,n)){const d=t.pos.y>Nt[n].y+2.5||t.flying;if(e.won(n))return s(ls[n],"향석에 다가가 기억을 깨우기",d?"X로 하강 F로 날개 접기":"빛 속으로 나아가면 향석 획득",wf[n],"향석");const f=Yi(e.petals);if(n===2&&f<3&&(e.nextGroup(n)?.[0].wave??4)>f){const m=Zd(i,"shard");return s(ls[2],"성수의 꽃잎 모으기 "+f+"/3",d?"X로 하강 F로 날개 접기":"빛나는 꽃잎에 다가가면 수호자가 깨어남",m?.pos??jo[2],"성수의 꽃잎")}const u=e.nextGroup(n)?.[0].wave??1;return s(ls[n],"수호자 쓰러뜨리기 "+u+" / "+gr[n].length,d?"F로 날개를 접고 섬에 착지":"수호자 출현에 대비",jo[n],"광장 중앙")}if(i.stones===3){if(e.road<Mi.length)return s("별의 귀환길","빛의 고리 통과 "+e.road+" / "+Mi.length,t.flying?"빛의 고리를 따라 종루의 봉인 풀기":"F로 비행 하늘에 이어진 빛의 고리 따라가기",Mi[e.road],"빛의 고리");const d=t.flying||n===5?"종루 중앙에 착지 X 하강 F 착지":"I 장비 확인 F 비행";return s("천궁의 종","천궁의 종루로 향하기",d,jo[5],"천궁의 종루")}const r=i.destination,c=r===3&&e.rings<ri.length?ri[e.rings]:jo[r],l=c===jo[r]&&nn(t.pos,c)<Nt[r].r-2,h=t.flying?l?"F로 날개를 접고 섬에 착지 X로 하강":zl:t.gliding?"Space 길게 눌러 활공 F로 비행 복귀":n===1&&!i.stones?"F 비행 I 장비 확인 섬은 어디서든 돌아볼 수 있음":f_;return s("세 개의 향석","부유도의 향석 모으기 "+i.stones+" / 3",h,c,r===3&&e.rings<ri.length?"바람의 고리":Nt[r].name)}const g_=new Set,Kd=1e3,v_=1100,Jd=1200,Qd=1300,y_=1400,x_=2e3,tu=2100,Ol=2200,Gl=2300;class __{journey=new gs;player=new Bl(this.journey);enemies=[];telegraphs=[];pickups=[];events=[];objective={title:"",text:"",hint:"",target:null,marker:""};lock=null;state="playing";time=0;hitstop=0;shake=0;arena=0;destination=2;waveStart=0;lastWarning=-10;transition=0;nextWave=0;id=1e4;queued=[];keys=new Set;ticking=!1;noticeAt=-10;drops=[];lesson=!0;wardSteps=0;charge=0;firstFlight=!1;intro=!1;skyHint=!1;constructor(){this.syncPickups(),this.updateGuide()}get elapsed(){return this.journey.elapsed}get checkpoint(){return Nt[this.journey.checkpoint].name}get wings(){return this.journey.wings}get stones(){return Yi(this.journey.stones)}get cleared(){return this.journey.cleared}get boss(){return this.enemies.find(t=>t.boss&&t.hp>0)||null}get combat(){return this.enemies.some(t=>t.hp>0)}get activeRing(){const t=this.journey;return this.stones===3?Mi[t.road]??null:this.wings?ri[t.rings]??null:null}get seal(){return this.pickups.find(t=>t.kind==="seal"&&t.active)}nextId(){return this.id++}emit(t,e={}){const n={variant:0,yaw:this.player.yaw,...e,pos:(e.pos??this.player.pos).clone(),type:t};(this.ticking?this.events:this.queued).push(n)}notice(t){this.time-this.noticeAt<1.2||(this.noticeAt=this.time,this.emit("toast",{text:t}))}impact(t,e){this.hitstop=Math.max(this.hitstop,t),this.shake=Math.max(this.shake,e)}save(){return this.journey.potions=this.player.potions,this.journey.save()}summary(){return gs.load()?.summary()??null}load(){const t=gs.load();return t?(this.begin(t),this.emit("respawn"),!0):!1}restart(){this.begin(new gs),this.save()}roam(){return this.cleared?(this.journey.potions=this.player.potions,this.begin(this.journey),this.emit("respawn"),!0):!1}retry(){const t=this.journey;t.cleared&&(t.defeated.delete(gr[5][0][0].id),t.equipped.blade==="bell"&&(t.equipped.blade="polaris"),t.checkpoint=5),t.potions=Math.max(3,this.player.potions),this.begin(t),this.emit("respawn"),this.save()}begin(t){this.journey=t,this.player=new Bl(t),this.events.length=this.queued.length=0,this.keys.clear(),this.clearArena(),this.state="playing",this.hitstop=this.shake=this.transition=this.time=0,this.waveStart=this.nextWave=0,this.lastWarning=this.noticeAt=-10,this.intro=t.elapsed>2||t.checkpoint!==0,this.firstFlight=t.wings,this.skyHint=!1,this.lesson=!t.checkpoint,this.arena=this.destination=t.checkpoint,this.syncPickups(),this.updateGuide()}equip(t){const e=hi[t];return!e||!this.player.inventory.includes(t)||!this.player.hp?!1:(this.journey.equipped[e.slot]=t,this.player.refresh(this.journey),this.save(),!0)}usePotion(){return this.state!=="playing"||!this.player.drink(this)?!1:(this.save(),!0)}nearest(t,e){let n=null,s=1/0;for(const o of this.enemies){if(o.hp<=0)continue;const a=nn(this.player.pos,o.pos)-o.radius;if(a>t)continue;const r=Math.abs(Xn(Gn(this.player.pos,o.pos)-e)),c=a+r*1.07;c<s&&(n=o,s=c)}return n}rewards(){const t=this.player,e=t.level;t.refresh(this.journey),t.level>e&&(t.hp=t.maxHp,t.mp=t.maxMp,this.emit("level",{amount:t.level,text:"레벨 "+t.level+" HP·MP 회복"}))}beginWard(){this.wardSteps=this.charge=0,this.lock=null,this.syncPickups(),this.emit("story",{text:'"버림받는 아픔을 네가 알기나 해?"'})}onKilled(t){const e=this.journey,n=this.player;if(!e.defeated.has(t.id)){if(e.defeated.add(t.id),this.lock===t&&(this.lock=this.nearest(22,n.yaw)),this.combat||(this.nextWave=this.time+2.25),t.boss){this.rewards(),this.state="victory",this.transition=0,this.lock=null,this.telegraphs.length=0,n.endPose(!0),this.emit("victory",{pos:t.pos}),this.impact(.13,.08),this.save();return}t.island===1&&e.wings?(e.equipped.blade="dawn",n.stamina=n.maxStamina,n.potions=Math.max(n.potions,3),this.emit("pickup",{variant:3,text:"별의 날개 해방 백환의 빛나는 칼날 장착"}),this.emit("story",{text:"꽃과 물과 별. 세 개의 향석에 마지막 종소리가 잠들어 있다."})):t.id%10===1&&n.potions<9&&this.drops.push({kind:"potion",id:y_+t.id,pos:t.pos.clone(),yaw:0,radius:2.3,active:!0}),this.rewards(),this.syncPickups(),this.save()}}defeat(){this.journey.defeats++,this.lock=null,this.transition=0,this.telegraphs.length=0,this.player.endPose(!1),this.emit("death"),this.save()}rescue(){const t=this.journey,e=this.player;t.potions=e.potions,this.clearArena();const n=this.player=new Bl(t);n.hp=Math.max(1,e.hp-Math.ceil(n.maxHp*.06)),n.invulnerable=2,!t.checkpoint&&e.pos.z<-4&&n.pos.set(0,0,-6.4),this.arena=t.checkpoint,this.nextWave=this.time+.85,this.emit("respawn"),this.emit("toast",{text:t.wings?"F로 날개를 펴고 Space로 상승":"석교 끝에서 Space 길게 누르기"}),this.syncPickups()}clearArena(){this.enemies.length=this.telegraphs.length=this.drops.length=0,this.lock=null,this.arena=-1,this.wardSteps=this.charge=0}enter(t){if(this.clearArena(),this.arena=t,this.nextWave=this.time+.5,this.syncPickups(),t===5&&this.journey.road<Mi.length){this.emit("story",{text:this.stones<3?"종루는 침묵하고 있다. 아직 향석이 부족하다.":"종루의 봉인이 풀리지 않는다. 하늘에 떠 있는 고리를 따라가자."});return}const e=this.journey;t>0&&t!==e.checkpoint&&!e.cleared&&(e.checkpoint=t,this.emit("checkpoint",{text:this.checkpoint}),this.save(),t===2&&!e.petals&&this.emit("story",{text:'"종이 울리면 이 나무 아래에서." 누구와의 약속일까.'}),t===3&&!e.rings&&this.emit("story",{text:"바람 밑에 아주 오래된 목소리가 가라앉아 있다."}),t===4&&!e.stars&&this.emit("story",{text:"별지도가 반짝였다. 세 개의 별을 순서대로 잇자."}))}encounter(){const t=this.player,e=this.journey;if(this.arena>=0){const a=Nt[this.arena];nn(a,t.pos)>a.r+11&&(this.clearArena(),this.syncPickups())}const n=sf(t.pos,-.4);n>=0&&n!==this.arena&&t.pos.y>=Nt[n].y-.05&&t.pos.y<=Nt[n].y+5&&(n<2||this.wings)&&this.enter(n);const s=this.arena;if(s<1||this.combat||!t.grounded||n!==s||this.time<this.nextWave)return;const o=e.nextGroup(s);if(o&&!(s===2&&o[0].wave>Yi(e.petals))&&!(s===3&&e.rings<ri.length)&&!(s===4&&o[0].wave>e.stars)&&!(s===5&&(e.road<Mi.length||nn(Nt[5],t.pos)>18.5))){this.waveStart=this.time;for(const a of o){if(e.defeated.has(a.id))continue;const r=s>=2&&s<=4?this.stones-(s-2):0;this.enemies.push(new c_({...a,level:a.level+r},t.pos))}if(s===5){const a=this.boss;this.emit("boss",{pos:a.pos,enemy:a.id}),this.emit("story",{text:'"이별을 알리는 그 소리를 두 번 다시 울리게 하지 않겠어."'})}else s===1&&o[0].wave===3&&this.emit("story",{text:"저 날개…… 익관의 사도가 내 힘을 봉하고 있어."})}}syncPickups(){const t=this.journey;if(this.pickups.length=0,this.lesson&&!t.wings&&this.arena===0&&this.pickups.push({id:Gl,kind:"seal",pos:s_,yaw:0,radius:2,active:!0}),wo.forEach((e,n)=>{Dn(t.chests,n)||n>1&&!t.wings||this.pickups.push({id:Kd+n,kind:"treasure",pos:e.pos,yaw:0,radius:1.86,active:!0})}),t.wings){Sf.forEach((o,a)=>{Dn(t.petals,a)||this.pickups.push({id:Jd+a,kind:"shard",pos:o,yaw:0,radius:1.98,active:!0})});const e=this.stones===3,n=e?Mi:ri,s=e?t.road:t.rings;for(let o=s;o<n.length;o++){const a=n[o],r=o===n.length-1?Gn(n[o-1],a):Gn(a,n[o+1]);this.pickups.push({id:(e?Ol:v_)+o,kind:"ring",pos:a,yaw:r,radius:e?3.52:3.16,active:o===s})}this.arena===4&&t.stars<o0.length&&(t.nextGroup(4)?.[0].wave??0)>t.stars&&this.addSeals(o0,x_,t.stars,2.65),this.boss?.barrier&&this.addSeals(Wd,tu,this.wardSteps,3.45);for(let o=2;o<=4;o++)t.won(o)&&!Dn(t.stones,o)&&this.pickups.push({id:Qd+o,kind:"resonance",pos:wf[o],yaw:0,radius:2.25,active:!0})}this.pickups.push(...this.drops)}addSeals(t,e,n,s){for(let o=n;o<t.length;o++)this.pickups.push({id:e+o,kind:"seal",pos:t[o],yaw:0,radius:s,active:o===n,charge:o===n?this.charge:0})}sealReached(t){if(this.charge=0,t.id===Gl)this.lesson=!1,this.emit("toast",{text:"석교 끊어진 곳에서 Space 길게 누르기"});else if(t.id<tu)this.journey.stars++,this.nextWave=Math.max(this.nextWave,this.time+.72),this.emit("pickup",{variant:4,text:"별인이 밝혀졌다 "+this.journey.stars+" / 3"});else{const e=this.boss;if(!e)return;this.wardSteps++,e.barrier=1-this.wardSteps/Wd.length,this.player.restore(this,Math.ceil(this.player.maxHp*.08)),this.player.mp=Math.min(this.player.maxMp,this.player.mp+15),e.barrier?this.emit("pickup",{variant:5,text:"결계 풀기 "+this.wardSteps+" / 3"}):(this.emit("story",{text:'"돌아왔어요, 종지기님. 제 목소리가 들리나요?"'}),this.emit("pickup",{variant:6,text:"종지기의 결계를 풀었다"}),this.player.perfect=3)}}collect(t){const e=this.journey,n=this.player,s=t.id;switch(t.kind){case"treasure":{const o=s-Kd;e.chests|=1<<o;const a=hi[wo[o].item];n.potions=Math.min(9,n.potions+1),this.emit("pickup",{text:a.name+" 획득 I 장비"}),this.emit("story",{text:bf[o]});break}case"ring":s>=Ol?(e.road++,e.road===Mi.length&&(e.checkpoint=5,this.emit("checkpoint",{text:this.checkpoint}),this.emit("toast",{text:"종루의 봉인이 풀렸다 F로 착지"}))):(e.rings++,e.rings===ri.length&&this.emit("story",{text:"물소리가 바뀌었다. 정원에 내려가 수호자에게로."})),n.stamina=Math.min(n.maxStamina,n.stamina+21),this.emit("ring",{pos:t.pos,yaw:t.yaw,variant:s>=Ol?e.road:e.rings});break;case"seal":this.sealReached(t);break;case"shard":e.petals|=1<<s-Jd,this.emit("pickup",{variant:1,text:"성수의 꽃잎 "+Yi(e.petals)+" / 3"});break;case"resonance":{const o=s-Qd;e.stones|=1<<o;const a=hi[_f[o]];(e.equipped[a.slot]==="oath"||e.equipped[a.slot]==="dawn")&&(e.equipped[a.slot]=a.id),n.potions=Math.min(9,n.potions+1),n.hp=n.maxHp,n.mp=n.maxMp,n.stamina=n.maxStamina,this.emit("resonance",{variant:o-1,text:n_[o]+"　"+a.name+" 획득"}),this.emit("story",{text:Mf[o]});break}case"potion":if(n.potions>=9)return;n.potions++,this.drops.splice(this.drops.indexOf(t),1),this.emit("pickup",{variant:2,text:"별이슬　+1"});break}this.rewards(),this.syncPickups(),this.save()}checkPickups(t){const e=this.player;for(const n of this.pickups){const s=nn(e.pos,n.pos);if(n.active&&!(n.kind==="seal"&&n.id!==Gl&&(e.grounded&&s<=n.radius?this.charge=Math.min(1,this.charge+t/1.25):this.charge=Math.max(0,this.charge-t*.28),n.charge=this.charge,this.charge<1))&&!(s>n.radius)){if(n.kind==="ring"){const o=n.pos.y-e.pos.y-1,a=(e.pos.x-n.pos.x)*Math.sin(n.yaw)+(e.pos.z-n.pos.z)*Math.cos(n.yaw);if(e.grounded||Math.abs(a)>1.24||Math.hypot(s,o)>n.radius)continue}else if(Math.abs(n.pos.y-e.pos.y)>1.85)continue;this.collect(n);break}}}updateGuide(){if(this.wings&&this.stones<3){const t=this.player.pos,e=this.journey,n=this.destination;let s=1/0;for(let o=2;o<=4;o++){if(Dn(e.stones,o))continue;const a=nn(t,Nt[o])-(o===n?6:0);a<s&&(s=a,this.destination=o)}}this.objective=m_(this)}sceneHints(){!this.intro&&this.time>1.2&&(this.intro=!0,this.emit("story",{text:"누군가 멀리서 내 이름을 부르고 있다."})),this.player.flying&&!this.firstFlight&&(this.firstFlight=!0,this.emit("toast",{text:"Space로 상승 X로 하강 F로 날개 접기"})),!this.skyHint&&this.stones===3&&this.player.flying&&!this.cleared&&(this.skyHint=!0,this.emit("story",{text:"세 개의 마음은 한 종지기의 것이었다."}))}advance(t,e){if(this.time+=t,this.state==="victory"||this.player.hp<=0){if(this.transition+=t,this.player.settle(t),this.state==="victory"){for(const n of this.enemies)n.hp||n.tick(this,t);this.transition>=5.2&&(this.state="ending",this.emit("ending"),this.save())}else this.transition>=1.75&&(this.state="dead");return}if(this.player.tick(this,e,t),this.state==="playing"){this.checkPickups(t),this.encounter();for(const n of this.enemies)if(n.tick(this,t),this.player.hp<=0||this.state!=="playing")break;for(let n=this.enemies.length-1;n>=0;n--){const s=this.enemies[n];!s.hp&&s.phase>=1&&this.enemies.splice(n,1)}this.sceneHints()}}tick(t,e){if(this.events.length=0,this.events.push(...this.queued),this.queued.length=0,this.state==="ending"||this.state==="dead"||!Number.isFinite(t))return;this.ticking=!0,t=de(t,0,.25),this.journey.elapsed+=t,this.shake*=Math.exp(-t*13);for(const s of e.pressed)this.keys.add(s);const n={yaw:e.yaw,pitch:e.pitch,held:e.held,pressed:this.keys};for(;t>1e-7;){if(this.hitstop>0){const o=Math.min(this.hitstop,t);t-=o,this.hitstop-=o;continue}const s=Math.min(t,1/60);if(this.advance(s,n),this.keys.clear(),n.pressed=g_,t-=s,this.state==="dead"||this.state==="ending")break}this.updateGuide(),this.ticking=!1}}const M_=[[36,2976,99600,24e3],[39.97,105552,99600,24e3],[46.978,208128,99600,24e3],[50.034,310704,99600,24e3],[56.983,413280,99600,24e3],[60.012,515856,99600,24e3],[64.002,618432,99600,24e3]],b_=[[54.957,721008,132800,32e3],[59.002,856784,132800,32e3],[61.997,992560,132800,32e3],[66.001,1128336,132800,32e3],[68.957,1264112,132800,32e3],[72.014,1399888,132800,32e3],[75.997,1535664,132800,32e3],[78.992,1671440,132800,32e3]],w_=[[36,1807216,23040,32e3],[42.968,1833232,23040,32e3],[49.964,1859248,23040,32e3],[57.042,1885264,23040,32e3],[60.074,1911280,23040,32e3],[58.919,1937296,23040,32e3],[61.938,1963312,23040,32e3],[68.974,1989328,23040,32e3],[75.931,2015344,19054,32e3],[35.965,2037374,23040,32e3],[42.993,2063390,23040,32e3],[50.005,2089406,23040,32e3],[57.046,2115422,23040,32e3],[60.09,2141438,23040,32e3],[58.92,2167454,23040,32e3],[62.014,2193470,23040,32e3],[69.036,2219486,23040,32e3],[75.965,2245502,23040,32e3]],S_=[[43.042,2271518,81600,24e3],[49.961,2356094,81600,24e3],[52.972,2440670,81600,24e3],[57.001,2525246,81600,24e3],[59.975,2609822,81600,24e3],[74.023,2694398,81600,24e3]],E_=[[59.959,2778974,102400,32e3],[63.974,2884350,102400,32e3],[69.009,2989726,102400,32e3],[72.016,3095102,102400,32e3],[75.979,3200478,102400,32e3],[80.992,3305854,102400,32e3]],T_=[[37.924,3411230,83200,32e3],[44.937,3497406,83200,32e3],[47.972,3583582,83200,32e3],[51.945,3669758,83200,32e3],[54.913,3755934,83200,32e3],[58.863,3842110,83200,32e3],[61.868,3928286,83200,32e3],[64.992,4014462,83200,32e3],[68.903,4100638,83200,32e3],[71.889,4186814,83200,32e3],[75.898,4272990,83200,32e3],[78.946,4359166,83200,32e3],[82.915,4445342,83200,32e3],[85.927,4531518,83200,32e3]],A_=[[37.94,4617694,121600,32e3],[43.981,4742270,121600,32e3],[49.989,4866846,121600,32e3],[55.96,4991422,121600,32e3],[59.979,5115998,121600,32e3],[63.973,5240574,121600,32e3],[67.989,5365150,121600,32e3],[71.953,5489726,121600,32e3],[76.008,5614302,121600,32e3],[79.98,5738878,121600,32e3],[84.028,5863454,121600,32e3]],R_=[[60,5988030,42e3,24e3],[60,6033006,42e3,24e3]],C_=[[60,6077982,24e3,24e3],[60,6104958,24e3,24e3]],P_=[[60,6131934,15680,32e3],[60,6150590,15680,32e3]],L_=[[60,6169246,132e3,48e3]],D_=[[60,6304222,12e4,48e3]],I_=[[50,6427198,99360,24e3],[57,6529534,99360,24e3],[62,6631870,99360,24e3],[69,6734206,99360,24e3],[76,6836542,99360,24e3]],U_=[[62,6938878,121600,32e3],[76,7063454,121600,32e3],[86,7188030,121600,32e3]],F_=[[50,7312606,187200,24e3]],k_=[[60,7502782,11520,48e3],[60,7576846,11520,48e3],[60,7650910,11520,48e3]],N_=[[60,7517278,15360,48e3],[60,7591342,15360,48e3],[60,7665406,15360,48e3]],B_=[[60,7535614,13200,48e3],[60,7609678,13200,48e3],[60,7683742,13200,48e3]],z_=[[60,7551790,22080,48e3],[60,7625854,22080,48e3],[60,7699918,22080,48e3]],O_=[[60,7724974,23040,48e3],[60,7849710,23040,48e3]],G_=[[60,7750990,29760,48e3],[60,7875726,29760,48e3]],V_=[[60,7783726,28032,48e3],[60,7908462,28032,48e3]],H_=[[60,7814734,32e3,32e3],[60,7939470,32e3,32e3]],W_=[[60,7974446,80160,48e3]],q_=[[60,8057582,41344,32e3]],X_=[[60,8101902,75360,48e3]],$_=[[60,8180238,66e3,24e3]],j_=[[60,8249214,106128,48e3]],Y_=[[60,8358318,137208,24e3]],Z_=[[60,8498502,100392,24e3]],K_=[[60,8601870,56160,48e3],[60,8661006,56160,48e3],[60,8720142,56160,48e3]],eu={cello:M_,violin:b_,spiccato:w_,horn:S_,flute:E_,harp:T_,piano:A_,drum:R_,frame:C_,rim:P_,cymbal:L_,swell:D_,choir:I_,bell:U_,toll:F_,foot:k_,cloth:N_,leaves:B_,splash:z_,swipe:O_,hit:G_,clash:V_,wing:H_,burst:W_,rise:q_,shards:X_,roar:$_,aura:j_,breeze:Y_,mist:Z_,bird:K_},J_=""+new URL("orchestra-DirvpI9B.ogg",import.meta.url).href;async function Q_(i){const t=await fetch(J_);if(!t.ok)throw new Error("Effect bank "+t.status);return i.decodeAudioData(await t.arrayBuffer())}function Nr(i,t,e=1){const n=i.createGain();return n.gain.value=e,n.connect(t),n}function Mc(i,t,e,n=.044){i.setTargetAtTime(t,e,n)}function t5(i){const t=i.sampleRate,e=i.createBuffer(2,Math.floor(t*2.65),t);let n=191728;function s(){return n=Math.imul(n,1664525)+1013904223|0,n/2147483648}for(let o=0;o<2;++o){const a=e.getChannelData(o),r=Math.exp(-4.4/t),c=Math.exp(-2.95/t);let l=0,h=0,d=.47,f=1;for(let m=Math.floor(t*.029);m<a.length;++m){const g=m/t-.029;l+=(s()-l)*(.15+d),a[m]=l*f*Math.min(1,g*19),f*=c,d*=r,h+=a[m]*a[m]}const u=.93/Math.sqrt(h);for(let m=0;m<a.length;++m)a[m]*=u;for(const m of[.023,.044,.065,.076,.109,.138])a[Math.floor(t*(m+.006*s()))]+=(.17-m*.77)*Math.sign(s())}return e}const io=48e3;class e5{constructor(t,e){this.ctx=t,this.bank=e,this.master=Nr(t,t.destination,0);const n=t.createDynamicsCompressor();n.threshold.value=-9,n.knee.value=6,n.ratio.value=10,n.attack.value=.002,n.release.value=.18,n.connect(this.master),this.hall=t.createConvolver(),this.hall.normalize=!1,this.hall.buffer=t5(t),this.hall.connect(n);const s=t.createBiquadFilter();s.type="highpass",s.frequency.value=147,s.Q.value=-.5,s.channelCount=1,s.channelCountMode="explicit",s.connect(this.hall),this.effects=Nr(t,n),this.effects.connect(Nr(t,s,.235)),this.atmosphere=Nr(t,this.effects,0)}ctx;bank;master;effects;atmosphere;roundRobin=new Map;loops=[];hall;play(t,e,n,s,o,a){if(n<=1e-5)return;const r=eu[t],c=this.roundRobin.get(t)??0;this.roundRobin.set(t,(c+1)%r.length);const[l,h,d,f]=r[c],u=.002,m=.04,g=f/io*2**((s-l)/12),v=Math.min(d/(io*g)-.003,a+m);if(v<.008)return;const p=this.ctx.createBufferSource();p.buffer=this.bank,p.playbackRate.value=g;const y=this.ctx.createGain();p.connect(y);let _;Math.abs(o)>.02?(_=this.ctx.createStereoPanner(),_.pan.value=Math.max(-1,Math.min(1,o)),y.connect(_),_.connect(this.effects)):y.connect(this.effects);const x=e+Math.min(.44*v,u),w=e+v-Math.min(.46*v,m),S=e+v,A=y.gain;return A.setValueAtTime(0,e),A.linearRampToValueAtTime(n,x),A.setValueAtTime(n,w),A.linearRampToValueAtTime(n*.27,w+(S-w)*.51),A.linearRampToValueAtTime(0,S),p.onended=()=>{p.onended=null,p.disconnect(),y.disconnect(),_?.disconnect()},p.start(e,h/io),p.stop(S),p}bed(t,e,n,s){const[,o,a,r]=eu[t][0],c=this.ctx.createBufferSource();c.buffer=this.bank,c.playbackRate.value=n*r/io,c.loop=!0,c.loopStart=o/io,c.loopEnd=(o+a)/io;const l=this.ctx.createStereoPanner();l.pan.value=e,c.connect(l);const h=Nr(this.ctx,this.atmosphere,0);return l.connect(h),c.start(0,(o+a*s)/io),this.loops.push(c),h.gain}dispose(){for(const t of this.loops)t.stop(),t.disconnect();this.loops.length=0,this.hall.disconnect(),this.master.disconnect()}}const so=i=>(Math.random()*2-1)*i,Yo=Nt.find(i=>i.id==="falls"),qa=Nt.find(i=>i.id==="bloom");class n5{constructor(t){this.desk=t,this.wind=[t.bed("breeze",-.72,.893,.24),t.bed("breeze",.77,1.04,.78),t.bed("mist",-.87,.756,.69),t.bed("mist",.82,.937,.083)]}desk;wind;lastWind=-1;nextBird=3.1;nextWing=0;lock=null;flight=!1;left=!0;seal=-1;charge=0;events=new Map;allow(t,e,n){return(this.events.get(t)??-1)>e?!1:(this.events.set(t,e+n),!0)}sound(t,e,n,s=60,o=0,a=12){this.desk.play(t,e,n,s,o,a)}ui(t){const e=this.desk.ctx.currentTime+.005;if(this.allow(t,e,t==="hover"?.105:.064))switch(t){case"hover":this.sound("cloth",e,.038,68,0,.08);break;case"select":case"save":this.sound("foot",e,.112,69,0,.09);break;case"close":case"open":this.sound("cloth",e,.115,t==="open"?64:55);break;case"start":this.sound("wing",e,.147,55);break;case"equip":this.sound("clash",e,.137,63);break}}ambient(t,e,n){const s=this.desk.ctx.currentTime;if(s<this.lastWind+.085)return;this.lastWind=s;const o=t?.player,a=!!(o&&e&&(o.flying||o.gliding)),r=o?.pos,c=a&&o?Math.min(1,o.vel.length()/12):0,l=r?Math.min(1,Math.max(0,r.y/30)):0,h=r?Math.max(0,1-Math.hypot(r.x-Yo.x,r.y-Yo.y,r.z-Yo.z)/34):0,d=r?Math.max(0,1-Math.hypot(r.x-qa.x,r.y-qa.y,r.z-qa.z)/27):0,f=.92+.09*Math.sin(s*.287)+.06*Math.sin(s*.946),u=(.046+.018*l+(a?.037:0)+.091*c+.068*h)*f,m=(.013+.039*c+.111*h+.015*d)*f;Mc(this.desk.atmosphere.gain,e?1:.12,s,.34);const g=!r||!h?0:h*Math.tanh((-(Yo.x-r.x)*Math.cos(n)+(Yo.z-r.z)*Math.sin(n))*.13);if(this.wind.forEach((v,p)=>{const y=p<2?1:1+(p===2?-.62:.62)*g,_=(p<2?u:m)*y;Math.abs(v.value-_)>75e-5&&Mc(v,_,s,.18)}),e&&t&&!t.combat&&!a&&s>=this.nextBird){const v=so(.9),p=58+so(4);this.sound("bird",s+.03,.033+d*.037,p,v),(d>.2||Math.random()<.38)&&this.sound("bird",s+1.08,.022+d*.025,p-2,-v),this.nextBird=s+13+so(6)-4*d}e&&t?.player.flying&&s>this.nextWing&&(this.flight&&this.sound("wing",s+.012,.047+.034*c+so(.009),51+so(2),so(.22)),this.nextWing=s+2*Math.PI/4.79),this.flight=e&&!!t?.player.flying,e&&t?.lock&&this.lock!==t.lock.id&&this.sound("clash",s+.006,.112,67,0,.128),this.lock=e&&t?t.lock?.id??null:null,e&&t&&this.listenForSeal(t,s)}listenForSeal(t,e){const n=t.pickups?.find(o=>o.kind==="seal"&&o.active&&o.charge!==void 0);if(!n||!n.charge){this.seal=-1,this.charge=0;return}this.seal!==n.id&&(this.seal=n.id,this.charge=0);const s=1+Math.floor(Math.min(.999,n.charge)*4);s>this.charge&&(this.sound("leaves",e+.006,.053+.017*s),this.charge=s)}react(t,e,n){const s=this.desk.ctx.currentTime+.006,o=t.player,a=-Math.cos(n),r=Math.sin(n);for(const c of e){const{variant:l,type:h}=c;if(h==="enemyStrike"&&!this.allow(h+c.enemy,s,.085)||h==="hit"&&!this.allow(h,s,.028)||h==="warn"&&!this.allow(h,s,.07))continue;const d=h==="enemyStrike"?c.target??c.pos:c.pos,f=d.x-o.pos.x,u=d.z-o.pos.z,m=Math.hypot(f,u),g=.76*(f*a+u*r)/(m+2.4),v=1/(1+(m/17)**2),p=so(.79),y=(_,x,w=60,S=0,A=g)=>this.sound(_,s+S,x*v,w,A);switch(h){case"step":case"land":{const _=h==="land",x=this.left?-.115:.115,w=_?.313:o.action==="sprint"?.165:o.action==="walk"?.103:.135;this.left=!this.left,y(l===1?"leaves":l===2?"splash":"foot",w,60+p+(_?-4:0),0,x),y("cloth",w*.44,56+p,.01,-x),_&&y("foot",.135,60+p,.067,-x);break}case"jump":y("foot",.149,64+p),y("cloth",.112,56+p,.025),y("wing",.101,69+p,.035);break;case"flight":case"glide":y("wing",.348,58+p,0,-.24),y("wing",.19,64+p,.076,.23),y("cloth",.105,54+p);break;case"dodge":y("wing",.27,67+p),y("cloth",.205,59+p,.039),y("leaves",.125,54+p,.148);break;case"perfect":y("wing",.251,62),y("shards",.145,64);break;case"guard":y("clash",.119,65+p),y("cloth",.132,64+p);break;case"counter":y("clash",.445,59+p),y("swipe",.346,64+p,.034),y("shards",.158,61);break;case"attack":{const _=l===3,x=l===2?-.214:.214;y("cloth",.107,58+p,0,-x),y("swipe",_?.379:.28,(_?54:l===2?64:60)+1.73*p,_?.217:l===2?.115:.063,x),_&&y("wing",.212,69,.25,-x);break}case"q":y("swipe",.324,65+p),y("wing",.235,70);break;case"e":y("splash",.212,62);break;case"r":y("rise",.347,61),y("shards",.154,65,.287);break;case"release":l===1?(y("clash",.245,57+p),y("shards",.21,61+p)):l===2?(y("wing",.288,52),y("splash",.14,57)):(y("burst",.596,58),y("shards",.285,54,.104),y("burst",.291,65,.227,g-.24),y("shards",.129,62,.384,g+.23));break;case"hurt":y(l?"clash":"hit",l?.294:.466,(l?58:52)+p),y("cloth",.2,55+p,.069);break;case"hit":y("hit",l?.537:.418,(l?55:61)+1.73*p),l&&this.allow("shatter",s,.48)&&this.sound("shards",s+.035,.121*v,55+4*p,g,.347);break;case"heal":y("splash",.149,55+p);break;case"potion":y("splash",.138,66+p);break;case"warn":{const x=t.telegraphs.find(S=>S.owner===c.enemy)?.duration??.94,w=60+12*Math.log2(.865/Math.max(.42,x));y("rise",.21,w),y("clash",.179,t.boss?47:53);break}case"enemyStrike":{const _=c.telegraph?.attack,x=!!t.boss;_==="dash"||_==="swing"?(y("swipe",x?.393:.314,(x?47:53)+p),y("hit",x?.198:.114,52+p,.056)):(y("burst",x?.454:.31,(x?55:62)+p),y("shards",.139,50+p,.123));break}case"die":y("shards",.243,54+p),y("burst",.173,55+p,.033);break;case"death":y("wing",.252,46);break;case"respawn":y("wing",.135,62);break;case"boss":case"awaken":this.sound("roar",s,h==="boss"?.358:.383,h==="boss"?57:61,g*.64),y("burst",.337,54,.16),y("clash",.196,48,.38);break;case"pickup":l===1?y("leaves",.126,69):l===2?y("splash",.112,69):l===3?y("wing",.261,55,.037):l===4?y("shards",.132,62):l===5?y("shards",.181,56):l===6?(y("burst",.244,58),y("shards",.24,65,.041)):y("clash",.166,56);break;case"ring":y("wing",.162,61+2*p);break;case"level":y("shards",.134,62);break;case"resonance":y("rise",.201,60);break;case"checkpoint":if(!this.allow(h,s,1.7))break;t.checkpoint===qa.name?y("bird",.047,59,.43,.64):t.checkpoint===Yo.name?y("splash",.085,63):y("cloth",.112);break;case"victory":y("shards",.165,51);break;case"ending":y("wing",.176,50);break}}}}const nu=i=>Number.isFinite(i)?Math.min(1,Math.max(0,i)):0;class i5{ctx;desk;effects;sleepTimer;disposed=!1;lastSignal;master=.75;sfx=.85;muted=!1;get silent(){return this.muted||!this.master||!this.sfx}visibility=()=>{!this.ctx||this.ctx.state==="closed"||(document.hidden||this.silent?this.ctx.suspend().catch(()=>{}):this.ctx.resume().catch(()=>{}))};unlock(){if(this.disposed||typeof AudioContext>"u")return;if(this.ctx){!this.silent&&this.ctx.state==="suspended"&&this.visibility();return}let t;try{t=this.ctx=new AudioContext({latencyHint:"interactive"})}catch{return}document.addEventListener("visibilitychange",this.visibility),this.visibility(),Q_(t).then(e=>{this.disposed||t!==this.ctx||(this.desk=new e5(t,e),this.effects=new n5(this.desk),this.applyLevels())}).catch(e=>{})}applyLevels(){if(!this.desk)return;const t=this.desk.ctx.currentTime;Mc(this.desk.master.gain,this.muted?0:this.master,t,.027),Mc(this.desk.effects.gain,this.sfx,t,.029)}volume(t,e,n){const s=nu(t),o=nu(e);if(s===this.master&&o===this.sfx&&n===this.muted)return;const a=this.silent;this.master=s,this.sfx=o,this.muted=n,this.applyLevels(),!(a===this.silent||!this.ctx)&&(clearTimeout(this.sleepTimer),this.silent?this.sleepTimer=window.setTimeout(this.visibility,4800):this.visibility())}ui(t){!this.silent&&this.effects&&!document.hidden&&this.effects.ui(t)}update(t,e,n,s){if(this.disposed)return;const o=!!e.length&&this.lastSignal!==e[0];o&&(this.lastSignal=e[0]),!(!this.effects||document.hidden||this.silent)&&(this.effects.ambient(t,s==="game"&&t?.state==="playing",n),o&&t&&s!=="pause"&&s!=="viewer"&&s!=="title"&&this.effects.react(t,e,n))}dispose(){this.disposed||(this.disposed=!0,clearTimeout(this.sleepTimer),typeof document<"u"&&document.removeEventListener("visibilitychange",this.visibility),this.desk?.dispose(),this.ctx&&this.ctx.state!=="closed"&&this.ctx.close().catch(()=>{}),this.ctx=this.desk=this.effects=void 0,this.lastSignal=void 0)}}const s5={quality:"high",dynamic:!0,shake:!0,master:.75,sound:.85,muted:!1,sensitivity:1,autoLock:!0},iu=[{...ca},{hairStyle:1,hair:"#212039",eyes:"#a7702a",skin:"#f1b694",cloth:"#6a1537",jaw:.29,eyeSize:.35,nose:-.37},{hairStyle:2,hair:"#d6a170",eyes:"#35806e",skin:"#c58765",cloth:"#0d5555",jaw:-.37,eyeSize:-.1,nose:.43}],N0="echoes.empyrean.";function Af(i,t){const e={...t};for(const n in e){const s=i[n];typeof e[n]==typeof s&&(typeof s=="string"&&!(n==="quality"?["high","medium","low"].includes(s):/^#[0-9a-fA-F]{6}$/.test(s))||typeof s=="number"&&!(Number.isFinite(s)&&(n==="hairStyle"?Number.isInteger(s)&&s>=0&&s<=2:n==="sensitivity"?s>=.25&&s<=2.5:["jaw","eyeSize","nose"].includes(n)?Math.abs(s)<=1:s>=0&&s<=1))||(e[n]=s))}return e}function Rf(i,t){try{return Af(JSON.parse(localStorage.getItem(N0+i)||"{}"),t)}catch{return{...t}}}function o5(i){if(!i||typeof i!="object"||Array.isArray(i))return null;const t=i,e=Af(t,ca);return Object.keys(e).every(n=>e[n]===t[n])?e:null}const Xa=N0+"appearance.v1";function r5(){return Rf("appearance.v1",ca)}function a5(i=!1){return Rf("settings.v1",{...s5,quality:i?"low":"high"})}function Cf(i,t){try{return localStorage.setItem(N0+i,JSON.stringify(t)),!0}catch{return!1}}const c5=i=>Cf("appearance.v1",i),Vl=i=>Cf("settings.v1",i),su={sparkle:'<path d="M24 1 27 19 43 24 27 29 24 47 21 29 5 24 21 19Z" fill="currentColor"/>',star:'<path d="M24 2 28 19 44 24 28 29 24 46 20 29 4 24 20 19Z"/><path d="M24 12 26 22 34 24 26 26 24 36 22 26 14 24 22 22Z" fill="currentColor"/>',jewel:'<path d="M24 1 37 23 24 47 11 23Z M11 23H37L24 13Z M24 1V47L18 23 24 13 30 23 24 47"/>',gear:'<path d="m20 4-1 5-5 2-5-3-5 8 4 4v8l-4 4 5 8 5-3 5 2 1 5h8l1-5 5-2 5 3 5-8-4-4v-8l4-4-5-8-5 3-5-2-1-5Z"/><circle cx="24" cy="24" r="7"/>',sound:'<path d="M5 17h8L25 8v32l-12-9H5ZM32 16q8 8 0 16M38 9q15 15 0 30"/>',mute:'<path d="M5 17h8L25 8v32l-12-9H5ZM32 18l12 12m0-12L32 30"/>',full:'<path d="M5 18V6h12M31 6h12v12M5 30v12h12m14 0h12V30"/>',back:'<path d="M19 8 4 24l15 16M4 24h40"/>',close:'<path d="M10 10l28 28m0-28L10 38"/>',reset:'<path d="M8 18A17 17 0 1 1 7 30M5 7l2 13 13-2"/>',right:'<path d="m17 9 15 15-15 15"/>',left:'<path d="M31 9 16 24l15 15"/>',wing:'<path d="M23 41Q5 32 2 7q16 14 19 15l2 16M4 14l13 13M9 28l10 6M25 41Q43 32 46 7 30 21 27 22l-2 16M44 14 31 27M39 28l-10 6"/>',sigil:'<path d="M24 2 28 18 39 24 28 28 24 46 20 28 9 24 20 18ZM12 10a17 17 0 1 0 24 0M2 16l12 3L7 6l11 6M46 16l-12 3 7-13-11 6"/><path d="M24 12 27 23 24 35 21 23Z" fill="currentColor"/>',q:'<path d="M4 39Q27 12 44 7L29 24l-5-1-4 7ZM9 43q18-8 28-20-6 12-16 17M9 34l-2-6 13-8M12 5l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z"/>',e:'<path d="M27 3q-4 7-2 13c3 8 15 10 12 19-3 9-11 10-16 9C5 41 3 26 12 17Z M11 26q4 13 16 10M37 6l2 7 6 2-6 2-2 7-2-7-6-2 6-2Z"/><path d="M18 28c9 4 14 0 11-3l-7-6Z" fill="currentColor"/>',r:'<path d="M28 2 31 15 43 19 31 22 28 36 25 22 13 19 25 15ZM4 37l14-13m-5 17 9-11m3 14 13-11M7 9l2 5 5 2-5 1-2 6-1-6-5-1 5-2ZM36 5l6-2-6 7Z"/>',potion:'<path d="M17 4h14v5H17ZM19 10v8C6 25 6 34 15 43h18c9-9 9-18-4-25v-8M12 28q7-6 14 0 4 4 10-1M28 37l4-5"/>',blade:'<path d="M6 42 16 32M9 25l14 14M15 29 35 7l9-3-3 9L19 33ZM14 37l-3-3-5 4 4 4Z"/>',charm:'<path d="M3 9q21 24 42 0M24 21 34 32 24 45 14 32ZM24 26l3 6-3 7-3-7Z"/><circle cx="24" cy="12" r="4"/>',keys:'<path d="M3 10H45V38H3ZM10 18h2m4 0h2m4 0h2m4 0h2m4 0h2M11 24h3m4 0h2m4 0h2m4 0h3M15 31h18"/>',camera:'<path d="M4 14h10l4-6h12l4 6h10v26H4Z"/><circle cx="24" cy="26" r="9"/>',face:'<path d="M11 17q-1-13 13-13t13 13v10c-3 9-9 14-13 15-4-1-10-6-13-15ZM15 21l5-1m8 0 5 1M21 33h6"/>',body:'<circle cx="24" cy="7" r="4"/><path d="M10 29l5-14h18l5 14m-19-8 2 7-5 16m13-23-2 7 5 16M21 28h6"/>',rotate:'<path d="M8 34q-11-5 0-12 16-7 32 0 11 7 0 12-11 5-23 3m6-6-7 6 6 6M24 7v20"/>',save:'<path d="M7 4h27l7 7v33H7ZM15 4v12h16V4M15 44V27h18v17"/>',compass:'<path d="M24 2 36 42 24 33 12 42Z"/><path d="M24 2 24 33 12 42Z" fill="currentColor"/>',lock:'<path d="M14 8 6 16m0 16 8 8m20 0 8-8m0-16-8-8"/><path d="M24 11 36 24 24 37 12 24Z"/><circle cx="24" cy="24" r="2" fill="currentColor"/>',checkpoint:'<path d="M9 36q2-5 6-9 4-21 9-23 5 2 9 23 4 4 6 9ZM19 40q5 8 10 0M23 10l1 8 1-8"/>',focus:'<path d="M4 16V4h12m16 0h12v12M4 32v12h12m16 0h12V32"/><circle cx="24" cy="24" r="7"/>',eye:'<path d="M3 24Q24 0 45 24 24 48 3 24Z"/><circle cx="24" cy="24" r="7"/>',help:'<circle cx="24" cy="24" r="20"/><path d="M17 17a7 7 0 1 1 12 5q-5 3-5 8m0 5v1"/>',bag:'<path d="M9 15h30l4 27H5ZM16 17C13 1 35 1 32 17M20 27l4-4 4 4-4 6Z"/>',enter:'<path d="M42 8v21H7M17 17 5 29l12 12"/>'},ie=(i,t="")=>`<svg aria-hidden="true" class="mark ${t}" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.3">${su[i]??su.star}</svg>`,us=i=>`<kbd>${i}</kbd>`,Er=(i="sparkle")=>`<span class="rule">${ie(i)}</span>`,sn=(i,t,e,n="")=>`<button type="button" class="${n}" data-cmd="${i}" aria-label="${t}" title="${t}">${e}</button>`,lr=(i,t,e)=>sn(i,t,ie(e),"round"),Fn=(i,t,e)=>sn(i,t,us(e)+t,"withKey"),So=(i,t,e,n="")=>`<button type="button" class="opt" data-cmd="${i}" aria-pressed="${e}" title="${n||t}">${t}</button>`,ws=(i,t)=>sn(i,t,ie("star")+`<span>${t}</span>`+ie("star"),"primary"),Ji=(i,t)=>`<div class="heading"><small>${i}</small><h2>${t}</h2></div>`,B0=i=>(i>=3600?Math.floor(i/3600)+":":"")+[Math.floor(i/60)%60,Math.floor(i%60)].map(t=>String(t).padStart(2,"0")).join(":"),vr=i=>i.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),l5=""+new URL("emblem-yX1eHAHQ.svg",import.meta.url).href,$a={hair:["월백의 물결","창공의 꼬리","별직조"],poses:["고요한 맹세","검의 자세","날개 펴기","승리의 기도"],palette:["월백","땅거미","아지랑이"],lighting:["별빛","노을빛","달밤"]},h5={hair:["#f5e5d6","#cddeff","#d6a170","#9b4971","#693c30","#212039"],skin:["#ffe6dc","#ffdcc8","#f1b694","#c58765","#97593b","#683b29"],eyes:["#3898ac","#4354a1","#35806e","#a7702a","#7a4278","#67382a"],cloth:["#172856","#0d5555","#6a1537","#382662","#242328","#d2c7b7"]},ou={hair:["월백","빙은","꿀빛","등홍","밤색","밤곤"],skin:["백도","상아","살구","밀빛","호박","갈색"],eyes:["벽운","유리","비취","금차","자연","솔개"],cloth:["군청","공작","심홍","창포","흑요","백금"]},d5=`<h1 class="wordmark"><img src="${l5}" alt="천궁의 잔향"><span>Echoes of the Empyrean</span></h1>`,u5=i=>Math.floor(i/60)+"분 "+Math.floor(i%60)+"초",vo=(i,t,e=!1)=>sn(i,t,ie("star")+"<b>"+t+"</b>"+ie("star"),"titleCmd"+(e?" active":""));function f5(i,t){return`<div class="opening scene">
   <section class="titles">
    ${d5}
    <nav aria-label="타이틀">
      ${i?vo("continue","이어하기",!0):""}
      ${vo("new","여행 시작",!i)}
      ${vo("atelier","별옷의 방")}
      ${vo("settings","환경 설정")}
    </nav>
    ${i?`<p class="lastSave">Lv. ${i.level}　${vr(i.checkpoint)}　${B0(i.elapsed)}${i.cleared?"　클리어 완료":""}</p>`:""}
   </section>
   <div class="minor">${lr("sound",t.muted?"음소거 해제":"음소거",t.muted?"mute":"sound")}${lr("controls","조작 방법","keys")}${lr("full","전체 화면 전환","full")}</div>
  </div>`}const vs=(i,t,e,n=0,s=100,o=1,a="")=>`<label class="slider"><span>${t}</span><input type="range" min="${n}" max="${s}" step="${o}" value="${e}" data-range="${i}" aria-label="${t}"><output>${e}${a}</output></label>`;function Hl(i,t,e,n){return`<div class="row"><span>${i}</span><div class="variants">
    ${sn(t+"-","이전"+i,ie("left"))}<b>${e[n]}</b>${sn(t+"+","다음"+i,ie("right"))}
    </div></div>`}function Zo(i,t,e){const n=h5[t].map((s,o)=>`<button type="button" class="sample" aria-pressed="${e[t]===s}" aria-label="${i}・${ou[t][o]}" title="${ou[t][o]}" data-cmd="tint:${t}:${s}" style="--tint:${s}"></button>`).join("");return`<div class="row"><span>${i}</span><div class="pigments">${n}</div></div>`}const p5=["외관","얼굴","감상"];function m5(i,t,e,n,s){const o=t===0?`
      <div class="row"><span>차림</span><div class="opts">${$a.palette.map((a,r)=>So("preset:"+r,a,r===s)).join("")}</div></div>
      ${Hl("헤어스타일","hair",$a.hair,i.hairStyle)}
      ${Zo("머리색","hair",i)}${Zo("눈동자","eyes",i)}${Zo("피부","skin",i)}${Zo("의상","cloth",i)}`:t===1?`
      ${vs("face:jaw","윤곽",Math.round(i.jaw*100),-100)}
      ${vs("face:eyeSize","눈 크기",Math.round(i.eyeSize*100),-100)}
      ${vs("face:nose","콧대",Math.round(i.nose*100),-100)}
      ${Zo("눈동자","eyes",i)}${Zo("피부","skin",i)}`:`
      ${Hl("조명","light",$a.lighting,e.light)}
      ${Hl("포즈","pose",$a.poses,e.pose)}
      ${vs("portraitZoom","확대",Math.round(e.zoom*100),0,110)}
      <div class="row"><span>시점</span><div class="opts">${["정면","옆모습","뒷모습"].map((a,r)=>So("angle:"+r,a,Math.cos(e.yaw+r*Math.PI/2)>.999)).join("")}</div></div>
      <div class="row"><span>촬영</span>${Fn("capture","이미지 저장","J")}</div>`;return`<div class="viewer scene">
     <div class="chapter">${ie("sigil")}${Ji("Celestial Atelier",n?"성기사 선택":"별옷의 방")}</div>
     <aside class="editor sidePanel">
       <header>${Ji("Lucia","성기사 리시아")}${lr("restoreLook","초기 모습으로","reset")}</header>
       <nav class="tabs">${p5.map((a,r)=>So("page:"+r,a,r===t)).join("")}</nav>
       <div class="wardrobe">${o}</div>
       ${ws("commit",n?"이 모습으로 출발":"이 모습 저장")}
     </aside>
     <nav class="poseNav">
       ${sn("portrait","얼굴 확대",ie("face")+"얼굴")}
       ${sn("body","전신 보기",ie("body")+"전신")}
       <i></i>
       ${sn("angle:0","정면 보기",ie("rotate")+"정면")}
       ${sn("pose+","다음 포즈",ie("wing")+"포즈")}
       ${sn("light+","조명 변경",ie("star")+"조명")}
     </nav>
     <footer class="tips">${Fn("back","돌아가기","Esc")}<span>드래그로 회전, 휠로 확대</span>${Fn("hide","표시 숨기기","H")}</footer>
  </div>`}const Br=(i,t,e,n)=>`<div class="row"><span>${t}</span><div class="opts">${e.map((s,o)=>So("setting:"+i+":"+o,s,o===n)).join("")}</div></div>`;function g5(i,t){return Co("Options","환경 설정",`
   <div class="preferences">
    ${Br("quality","화질",["높음","중간","낮음"],["high","medium","low"].indexOf(i.quality))}
    ${Br("dynamic","동적 해상도",["끄기","켜기"],+i.dynamic)}
    ${Br("shake","화면 흔들림",["끄기","켜기"],+i.shake)}
    ${Br("autoLock","마우스 시점 고정",["끄기","켜기"],+i.autoLock)}
    ${vs("sensitivity","시점 감도",Math.round(i.sensitivity*100),25,250,5)}
    ${Er()}
    ${vs("master","전체 음량",Math.round(i.master*100))}
    ${vs("sound","효과음",Math.round(i.sound*100))}
    ${Br("muted","음소거",["끄기","켜기"],+i.muted)}
    ${t?'<p class="slowNotice">동작이 무거우면 브라우저의 그래픽 가속을 켜 주세요.</p>':""}
    <div class="panelFoot">${Fn("full","전체 화면","F10")}${sn("archive","세이브 옮기기",ie("star")+"세이브 옮기기","transfer")}${Fn("back","닫기","Esc")}</div>
   </div>`,"options")}function Co(i,t,e,n=""){return`<section class="shade"><article class="dialog ${n}" role="dialog" aria-modal="true" aria-label="${t}">${lr("back","돌아가기","close")}${Ji(i,t)}${e}</article></section>`}function v5(){const i=(t,e)=>`<section><h3>${t}</h3>${e.map(([n,s])=>`<div><span>${s}</span>${us(n)}</div>`).join("")}</section>`;return Co("Controls","조작 방법",`
   <div class="manual">
    ${i("이동과 비행",[["W A S D","이동"],["Z 길게 누르기","걷기"],["마우스 / ← ↑ ↓ →","시점 이동"],["휠","카메라 거리"],["Shift","회피 / 길게 눌러 질주"],["Space","점프 / 길게 눌러 활공"],["F","비행 전환"],["Space / X","비행 중 상승 / 하강"]])}
    ${i("전투",[["왼쪽 클릭","일반 공격 / 길게 눌러 연격"],["오른쪽 클릭","방어 / 직전 방어로 반격"],["Tab","록온 / 해제"],["Shift","직전 회피로 반격 기회"],["Q",qi.q.name+" 돌진"],["E",qi.e.name+" 범위 공격·회복"],["R",qi.r.name+" 별의 비"],["G","별이슬로 체력 회복"]])}
    ${i("메뉴",[["I","장비와 소지품"],["C","별옷의 방"],["N","별지도와 기억"],["P","포토 모드"],["H","화면 표시 전환"],["J","이미지 저장"],["M","음소거"],["F10","전체 화면"],["Esc","메뉴 / 돌아가기"]])}
   </div><p class="footnote">비행은 백환의 참배길에서 해금됩니다. 시점을 고정하지 않으면 가운데 버튼 드래그로도 회전할 수 있습니다.</p>
   ${Fn("back","돌아가기","Esc")}`,"help")}function y5(i){const t=[["back","모험으로 돌아가기"],["items","장비와 소지품"],["chart","별지도와 기억"],["atelier","별옷의 방"],["photo","포토 모드"]];return i.cleared&&t.push(["rematch","종지기에게 재도전"]),t.push(["controls","조작 방법"],["settings","환경 설정"],["save","진행 저장"],["home","타이틀로"]),Co("Respite","여행 기록",`
   <p class="summary">${i.checkpoint}　／　Lv. ${i.player.level}　／　${B0(i.elapsed)}</p>
   ${Er("sigil")}
   <nav class="rest">${t.map(([e,n])=>vo(e,n)).join("")}</nav>`,i.cleared?"pauseMenu afterBell":"pauseMenu")}function x5(i,t,e){const n=i.player,s=hi[e],o=n.equipped[t],a=hi[o],r=(c,l,h,d="")=>{const f=l-h;return`<span>${c}<b>${l}${d}</b>${f?`<em class="${f<0?"minus":""}">${f<0?"":"+"}${f}</em>`:""}</span>`};return`<div class="inventory scene">
    <div class="chapter">${ie("charm")}${Ji("Relics","장비와 소지품")}</div>
    <aside class="ledger sidePanel">
     <header>${Ji("Lv. "+n.level+"　Lucia","성기사 리시아")}<span>경험치 ${n.xp} / ${n.nextXp}</span></header>
     <div class="stats">${r("공격",n.attack+s.attack-a.attack,n.attack)}${r("방어",n.defense+s.defense-a.defense,n.defense,"%")}${r("최대 HP",n.maxHp+s.hp-a.hp,n.maxHp)}</div>
     <nav class="tabs">${So("slot:blade","성검",t==="blade")}${So("slot:charm","호부",t==="charm")}</nav>
     <div class="bag">${n.inventory.filter(c=>hi[c].slot===t).map(c=>`<button class="relic" data-cmd="choose:${c}" aria-pressed="${c===e}">${ie(t)}${hi[c].name}<small>${c===o?"장착 중":""}</small></button>`).join("")}</div>
     <div class="inscription"><strong>${s.name}</strong><p>${s.description}</p></div>
     ${e===o?`<p class="worn">${ie("star")} 장착 중</p>`:ws("equip","장착하기")}
     <div class="row potions">${ie("potion")}별이슬 ×${n.potions}<small>HP 48% 회복</small>${Fn("drink","사용","G")}</div>
    </aside>
    <footer class="tips">${Fn("back","돌아가기","Esc")}<span>드래그로 회전</span></footer>
  </div>`}function _5(i){return`<div class="photo scene">
   <div class="chapter">${ie("camera")}${Ji("Photograph","포토 모드")}</div>
   <aside class="lens sidePanel">
    ${vs("fov","화각",Math.round(i.fov),16,78)}
    ${vs("height","주시점 높이",Math.round(i.height*100),8,240,1)}
    <div class="row"><span>배경 흐림</span><div class="opts">${["끔","약","강"].map((t,e)=>So("aperture:"+e,t,i.aperture===e)).join("")}</div></div>
    ${ws("capture","이미지 저장")}
   </aside>
   <footer class="tips">${Fn("back","돌아가기","Esc")}<span>드래그로 회전, 휠로 확대</span>${Fn("hide","표시 숨기기","H")}</footer>
 </div>`}function M5(i){return`<section class="loss scene"><div>${ie("wing")}${Ji("Fallen Star","별은 다시 떠오른다")}<p>${vr(i.checkpoint)}부터 다시 시작</p>${ws("retry","재도전")}${sn("home","타이틀로","타이틀로","quiet")}</div></section>`}function b5(i){return`<div class="ending scene">
   <section><div class="lastLine"><span>"돌아오셨어요, 리시아."</span></div>
   <div class="closing">${ie("sigil")}${Ji("Journey Complete","천궁의 잔향")}${Er()}
    <p>이별을 알리던 종이 오늘은 귀환을 알리고 있다.</p>
    <div class="results"><b>향석 ${i.stones} / 3</b><b>Lv. ${i.player.level}</b><b>${u5(i.elapsed)}</b></div>
    <nav>${ws("roam","깨어난 하늘을 누비기")}${sn("retry","종지기에게 재도전","종지기에게 재도전","quiet")}${sn("home","타이틀로","타이틀로","quiet")}</nav></div></section>
   </div>`}function w5(){return Co("The Last Guardian","종지기에게 다시 도전할까요",`
    <p class="confirm">기록을 갱신하고 종루에서 다시 시작합니다.<br>모은 향석과 편지는 남습니다.<br>종지기에게서 얻은 경험치와 성검은<br>다시 승리하면 돌아옵니다.</p>
    ${ws("toBell","종루로 향하기")}${sn("back","그만두기","그만두기","quiet")}`,"confirmNew")}function S5(){return Co("New Journey","새 여행을 시작할까요",`
    <p class="confirm">현재 모험 기록은 새 기록으로 대체됩니다.<br>성기사 외관은 이어집니다.</p>
    ${ws("start","새 여행 시작")}${sn("back","그만두기","그만두기","quiet")}`,"confirmNew")}function Pf(i){return"<b>"+vr(i.checkpoint)+"</b>　Lv. "+i.level+"　"+B0(i.elapsed)+"<br>향석 "+i.stones+" / 3　"+(i.cleared?"클리어 완료":i.wings?"비행 가능":"출발")}function E5(i,t){const e=i?Pf(i):"아직 모험 기록이 없습니다",n=(i?vo("exportRecord","기록 내보내기"):"")+(t?vo("readRecord","파일 선택")+'<input id="recordFile" type="file" accept=".json,application/json" aria-label="여행 기록" hidden>':"");return Co("Journey archive","세이브 옮기기",'<p class="summary">'+e+"</p>"+Er("sigil")+'<nav class="rest">'+n+'</nav><p class="footnote">여행 진행과 성기사 외관을 함께 저장합니다.<br>'+(t?"읽어 들이기 전에 파일 내용을 확인할 수 있습니다.":"읽기는 타이틀의 환경 설정에서 할 수 있습니다.")+"</p>"+Fn("back","돌아가기","Esc"),"records")}function T5(i,t){return Co("Journey archive","기록 확인",'<p class="summary">'+Pf(i)+"</p>"+Er("sigil")+(t?'<p class="confirm">현재 기록('+vr(t.checkpoint)+"　Lv. "+t.level+")와<br>성기사 외관이 덮어씌워집니다.</p>":'<p class="confirm">이 기기의 성기사 외관을 갱신하고,<br>여행 기록을 저장합니다.</p>')+ws("installRecord","이 기록 불러오기")+'<div class="footnote">'+Fn("back","그만두기","Esc")+"</div>","confirmNew records")}const ru=["q","e","r"],au=i=>Math.round(i),zn=(i,t)=>{const e=""+t;i.textContent!==e&&(i.textContent=e)},a0=(i,t)=>100*de(i/t,0,1),zr=(i,t,e)=>{i.style.width=a0(t,e).toFixed(2)+"%"};class A5{root;els={};v=new I;bars=new Map;drops=[];messages=[];step=0;storyUntil=0;lastHint="";warning=0;lastStep=-1;constructor(t){const e=document.createElement("div");this.root=e,e.className="hud",e.innerHTML=`
    <div id="pain"></div>
    <section class="vitals">
     <div class="crest">${ie("sigil")}<i id="xp"></i></div>
     <div class="condition">
       <div class="name"><b>리시아</b><span id="level"></span></div>
       <div class="bar hp"><i id="hp"></i><span id="health"></span></div>
       <div class="bar mp"><i id="mp"></i><span id="mana"></span></div>
       <div class="bar energy"><i id="st"></i></div>
     </div>
    </section>
    <div id="compass">
      <div id="zone"></div><div class="track"><b id="needle">${ie("jewel")}</b>
      ${["북","동","남","서"].map((n,s)=>`<span id="north${s}">${n}</span>`).join("")}</div>
      <div id="bearing" hidden><i id="azimuth"></i><small id="towards"></small></div>
    </div>
    <div class="boss" id="boss" hidden><strong id="bossName"></strong><div class="bossTrack"><i id="bossLife"></i><span></span></div><small id="phase"></small></div>
    <section class="objective">
      <h3>${ie("star")}<span id="chapter"></span></h3>
      <p id="questText"></p>
      <div id="crystals">${[0,1,2].map(n=>ie("jewel","stone"+n)).join("")}</div>
    </section>
    <section id="worldUI">
     <div id="mark" hidden><div class="markPin">${ie("star")}</div><small id="distance"></small></div>
     <div id="focus" hidden>${ie("lock")}</div>
     <div id="numbers"></div>
    </section>
    <div id="loot"></div>
    <div id="skillName"></div>
    <div id="story"></div>
    <div id="hint"></div>
    <div class="skillset">
      <div class="sidePot" id="potion"><div>${ie("potion")}<b id="nPot"></b></div>${us("G")}</div>
      ${ru.map(n=>`<div class="skill ${n}" id="s${n}"><div class="medal">${ie(n)}<i></i><b></b></div>${us(n.toUpperCase())}<span>${qi[n].name}</span></div>`).join("")}
      <div class="sidePot" id="flight"><div>${ie("wing")}</div>${us("F")}</div>
    </div>
    <div id="trail"><span>${us("N")}별지도</span><span>${us("I")}장비</span><span>${us("C")}별옷</span><span>${us("Esc")}메뉴</span></div>
    <div id="viewHint"></div>`;for(const n of e.querySelectorAll("[id]"))this.els[n.id]=n;t.append(e)}note(t,e,n){const s=document.createElement("div");s.innerHTML=ie(t==="checkpoint"?"save":t==="pickup"?"bag":t==="level"?"wing":"star")+`<span>${vr(e)}</span>`,t==="checkpoint"&&s.querySelector("span").prepend("기록 지점 "),this.els.loot.prepend(s),this.messages.push({node:s,type:t,until:n+3.6}),this.messages.length>3&&this.messages.shift()?.node.remove()}announce(t,e){this.storyUntil=e+4.37,this.els.story.textContent=t}transient(t,e){const n=e.time;if(t.type==="story"&&t.text?this.announce(t.text,n):t.text&&!(t.type==="toast"&&t.text.includes("Space")&&e.objective.hint.includes("Space"))&&this.note(t.type,t.text,n),(t.type==="hit"||t.type==="hurt"||t.type==="heal")&&t.amount){const o=document.createElement("strong");o.className="value "+t.type+(t.type==="hit"&&t.variant?" critical":""),o.textContent=(t.type==="heal"?"+":"")+Math.round(t.amount);const a=t.pos.clone();if(t.type==="hit"){const r=e.enemies.find(c=>c.id===t.enemy);r&&(a.copy(r.pos).y+=r.height),a.y+=.19}else a.y+=1.73;this.els.numbers.append(o),this.drops.push({node:o,pos:a,born:n,seed:this.step++}),t.type==="hurt"&&(this.warning=n+.32)}const s=t.type==="q"||t.type==="e"||t.type==="r"?qi[t.type].name:t.type==="perfect"?"간파":t.type==="counter"?"흘려보내기":t.type==="guard"?"방어":"";if(s){const o=this.els.skillName;o.textContent=s,this.lastStep=n}}project(t,e,n=0){const s=this.v.copy(t);s.y+=n,s.applyMatrix4(e.matrixWorldInverse);const o=s.z>=-.015;return s.z=Math.min(-.01,s.z),s.applyMatrix4(e.projectionMatrix),o&&(s.y=0,s.x=s.x<0?-2:2,s.z=2),s}pin(t,e,n,s=0){const o=this.project(e,n,s),a=o.z<1&&Math.abs(o.x)<1.05&&Math.abs(o.y)<1.06;t.hidden=!a,a&&(t.style.left=(o.x+1)*50+"%",t.style.top=(1-o.y)*50+"%")}damage(t,e){for(let n=this.drops.length-1;n>=0;n--){const s=this.drops[n],o=e-s.born;if(o>.97||o<0){s.node.remove(),this.drops.splice(n,1);continue}this.pin(s.node,s.pos,t);const a=Math.cos(s.seed*8.19)*(1.74+o*3);s.node.style.transform="translate("+a+"rem,"+(-o*6.1-1.28)+"rem) scale("+(.94+.31*Math.exp(-o*5))+")",s.node.style.opacity=String(Math.min(1,4.23*(.97-o)))}for(let n=this.messages.length-1;n>=0;n--){const s=this.messages[n];e>s.until||s.until>e+4?(s.node.remove(),this.messages.splice(n,1)):s.node.style.opacity=String(Math.min(1,3*(s.until-e)))}}aim(t,e,n){const s=this.els,o=t.player;for(const[A,T]of this.bars)t.enemies.some(b=>b.id===A&&b.hp)||(T.remove(),this.bars.delete(A));for(const A of t.enemies){if(!A.hp||A.kind==="boss")continue;let T=this.bars.get(A.id);T||(T=document.createElement("div"),T.className="foe",T.innerHTML="<span></span><div><i></i></div>",s.worldUI.append(T),this.bars.set(A.id,T)),zn(T.firstElementChild,A.name),this.pin(T,A.pos,e,A.height+1.23),T.classList.toggle("ward",A.barrier>0),zr(T.querySelector("i"),A.hp,A.maxHp)}t.lock?this.pin(s.focus,t.lock.pos,e,t.lock.height):s.focus.hidden=!0;const a=t.objective,r=a.target,c=r&&(!t.combat||a.marker==="별인"),l=t.boss;if(s.boss.hidden=!l,s.compass.hidden=!!l,l)zn(s.bossName,l.name),zn(s.phase,l.barrier?"별의 결계":l.stage===2?"제2악장":"제1악장"),zr(s.bossLife,l.hp,l.maxHp);else{const A=r?Math.atan2(r.x-o.pos.x,r.z-o.pos.z):n,T=de(Xn(n-A)/1.16,-1,1);s.needle.style.left=50+46*T+"%",s.needle.hidden=!r;for(let b=0;b<4;b++){const M=s["north"+b],E=Xn(n-Math.PI+b*Math.PI/2)/1.16;M.hidden=Math.abs(E)>1,M.hidden||(M.style.left=50+46*E+"%")}}if(!c){s.mark.hidden=!0;return}const h=a.marker.includes("고리"),d=o.pos.distanceTo(r);if(d<(a.marker==="별인"?1.8:3.35)){s.mark.hidden=!0;return}const f=this.project(r,e,h?0:1.67),u=de(f.x,-.907,.91),m=de(f.y,-.52,.57);s.mark.hidden=!1;const g=f.z<1&&Math.abs(f.x)<.92&&f.y>-.53&&f.y<.58,v=g?"":f.x<-.9?"◂ ":f.x>.9?"▸ ":f.y>0?"▴ ":"▾ ";let p=(u+1)*50,y=(1-m)*50;const _=this.project(o.pos,e,1.86),x=(1+_.x)*50,w=(1-_.y)*50;Math.abs(p-x)<(o.flying?10:6)&&y>w-9&&y<85&&(w>27?y=w-9:p=de(x+14,6,94)),s.mark.style.left=p+"%",s.mark.style.top=y+"%";const S=r.y-o.pos.y;zn(s.distance,v+(d>32?a.marker+"　":"")+au(d)+" m"+(S>4?" ↑":S<-4?" ↓":"")),s.mark.classList.toggle("rail",!g),s.mark.classList.toggle("hoop",!!h&&!!g)}update(t,e,n,s,o,a=-1){const r=t.player,c=this.els,l=t.time;for(const d of e)this.transient(d,t);if(zn(c.level,"Lv. "+r.level),zr(c.hp,r.hp,r.maxHp),zr(c.mp,r.mp,r.maxMp),zr(c.st,r.stamina,r.maxStamina),c.xp.style.setProperty("--xp",a0(r.xp,r.nextXp)+"%"),zn(c.health,Math.ceil(r.hp)+" / "+r.maxHp),zn(c.mana,Math.ceil(r.mp)+" / "+r.maxMp),zn(c.chapter,t.objective.title),zn(c.questText,t.objective.text.replace(/ (\/) /g," $1 ")),zn(c.zone,Nt[t.arena]?.name||"운해의 하늘길"),c.crystals.hidden=!t.wings,t.wings)for(let d=0;d<3;d++)c.crystals.children[d].classList.toggle("held",!!(t.journey.stones&1<<d+2));const h=t.objective.hint;this.lastHint!==h&&(this.lastHint=h,c.hint.innerHTML=h.split("　").map(d=>"<span>"+vr(d)+"</span>").join(" ")),c.pain.style.opacity=String(Math.max(0,(.28-r.hp/r.maxHp)*1.23,2.23*(this.warning-l))),c.story.classList.toggle("present",this.storyUntil>l),c.skillName.style.opacity=String(this.lastStep>=0?de((this.lastStep+1.12-l)*3,0,1):0);for(const d of ru){const f=c["s"+d],u=qi[d],m=r.cooldown[d],g=m>1?Math.ceil(m):(Math.ceil(m*10)*.1).toFixed(1);f.style.setProperty("--left",a0(m,u.cooldown)+"%"),f.classList.toggle("low",r.mp<u.cost),f.classList.toggle("cooling",!!m),f.classList.toggle("casting",r.action===d),zn(f.querySelector("b"),m?g:"")}if(c.potion.classList.toggle("cooling",!!r.potionCooldown||!r.potions),zn(c.nPot,r.potionCooldown?Math.ceil(r.potionCooldown)+"s":r.potions),c.flight.classList.toggle("active",r.flying||r.gliding),c.flight.classList.toggle("locked",!t.wings),c.viewHint.hidden=!o,o&&zn(c.viewHint,"클릭으로 시점 고정"),this.aim(t,n,s),c.bearing.hidden=a<0||t.combat,a>=0&&!t.combat){const d=Nt[a],f=d.x-r.pos.x,u=d.z-r.pos.z,m=Xn(s-Math.atan2(f,u));c.azimuth.style.transform="rotate("+m+"rad)",zn(c.towards,d.name+"　"+au(Math.hypot(f,u))+" m")}c.story.classList.toggle("overture",!!t.boss),this.storyUntil>l&&(c.compass.hidden=!0),this.damage(n,l),this.root.classList.toggle("victory",t.state==="victory"),this.root.classList.toggle("fallen",!r.hp)}}const Lf=i=>390+i.x*2.38,Df=i=>618+i.z*2.38,oo=i=>Lf(i).toFixed(1)+","+Df(i).toFixed(1),R5=["I","II","III","IV","V","VI"],C5=["밤이 밝을 때마다 하얀 회랑에 작은 꽃이 핀다. 부서진 석교 너머에는 하늘로 이어지는 오래된 참배길이 있다.","옛적 성기사가 날개를 받았던 곳. 백환의 수호자와 익관의 사도는 지금도 주인의 귀환을 기다리고 있다.","언제까지나 봄인 섬. 성수에서 흩날린 세 장의 꽃잎이 그날의 기억을 품고 있다.","폭포에서 태어난 바람이 열 개의 고리를 잇으며 하늘로 오른다. 바람을 한 바퀴 돌아 물의 정원으로 돌아가자.","밤하늘에서 별이 쏟아졌다는 오래된 천문대. 세 개의 별인 위에서 빛이 차오르기를 기다린다.","시간을 알리지 않게 된 천공의 종. 세 개의 향석이 모이면 운해에 돌아가는 길을 비추는 빛의 고리가 떠오른다."],P5=["M-27 9H27M-22 16H22M-14 9A14 14 0 0 1 14 9M0 -24V-12M-22 -14L-15 -7M22 -14L15 -7M-28 0L-23 1M28 0L23 1","M-23 23V-11L-19 -20L-15 -11V23M23 23V-11L19 -20L15 -11V23M-15 8Q-14 -8 0 -18Q14 -8 15 8M-15 8H-22M15 8H22M-29 23H29M-4 -22L0 -29L4 -22L0 -17Z","M-13 22Q0 7 -5 -5M13 22Q1 7 6 -8M-2 9L-14 0M2 7L13 -1M-5 0C-19 11 -34 1 -24 -10Q-24 -18 -13 -17Q-5 -30 5 -22Q17 -26 19 -13C34 -9 31 5 16 6L6 3M-21 22H21","M-28 -19H-9V-12Q-8 1 -14 13M28 -19H9V-11Q8 1 14 13M-3 -18V-5Q-2 0 -5 9M3 -18V-8Q3 1 5 6M-28 16Q-22 10 -14 16T0 16T14 16T28 16M-19 24Q-14 20 -7 23T5 23T19 23","M-18 23H18M-11 23L-6 6H6L11 23M-17 7L-17 -9Q-14 -19 0 -23Q14 -19 17 -9L17 7ZM0 -23V-29M-19 -9H19M0 -7V6M-9 -7V6M9 -7V6M-26 6H26","M-22 13C-9 4 -20 -15 -3 -18V-22Q0 -29 3 -22V-18C20 -15 9 4 22 13L22 17H-22ZM-5 17Q0 29 5 17M-17 10H17M-24 -2Q-29 -10 -20 -19M24 -2Q29 -10 20 -19"],L5=[[0,1],[1,2],[1,3],[1,4],[2,4],[3,4],[2,3],[4,5],[3,5]];function D5(){const i=Array.from({length:144},(s,o)=>`<path d="M0 -350v${o%12?o%3?4:9:16}" transform="rotate(${o*2.5})"/>`).join("");let t=2817;const e=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296);return`<g fill="#faf5ca">${Array.from({length:320},()=>`<circle cx="${(e()*765).toFixed(1)}" cy="${(e()*790).toFixed(1)}" r="${(.35+Math.pow(e(),3)*1.62).toFixed(1)}" opacity="${(.11+.41*e()).toFixed(2)}"/>`).join("")}</g><g transform="translate(390,400)" fill="none" stroke="#ebd6a1" opacity=".44">
 ${[356,351,327,325,231,154,79].map(s=>`<circle r="${s}" stroke-width="${s<300?.53:.85}"/>`).join("")}
 ${i}<path d="M-336 0H336M0 336V-336M-234 -234L234 234M234 -234L-234 234" stroke-width=".65" opacity=".53"/>
 <ellipse rx="176" ry="335" transform="rotate(-28)" stroke-width=".93"/><ellipse rx="183" ry="335" transform="rotate(54)" stroke-width=".55"/>
 </g><g font-size="18" fill="#f6e0ae" text-anchor="middle" font-family="Orbis,serif"><text x="390" y="29">N</text><text x="390" y="785">S</text><text x="765" y="406">E</text><text x="15" y="406">W</text></g>`}const I5=D5(),U5=["dawn","gate","bloom","falls","spire","bell"];function F5(i,t){const e=i.journey;return["여섯 섬을 도는 여행의 시작",e.wings?"비행 습득":"날개를 되찾다",Dn(e.stones,2)?"꽃의 향석 획득":"성수의 꽃잎 "+Yi(e.petals)+" / 3",Dn(e.stones,3)?"물의 향석 획득":"바람의 고리 "+e.rings+" / "+ri.length,Dn(e.stones,4)?"별의 향석 획득":"별인　"+e.stars+" / 3",i.cleared?"천공의 종이 깨어났다":i.stones===3?"빛의 고리 "+e.road+" / "+Mi.length:"봉인을 푸는 향석 "+i.stones+" / 3"][t]}function k5(i,t,e,n){const s=i.journey,o=Nt.map((f,u)=>{const m=f.r*2.38,g=u===t,v=u===0||u===1&&i.wings||Dn(s.stones,u)||u===5&&i.cleared,p=g?"#fff1bc":v?"#8aeaff":"#c2b795",y=u===5?1.33:u===0?.72:.91;return`<g class="mapNode" role="button" data-cmd="isle:${u}" aria-label="${f.name}" aria-pressed="${g}" transform="translate(${oo(f)})">
   <g stroke="${p}">
    <circle r="${m+6}" stroke-dasharray="1 5" fill="none" stroke-width="1.9"/>
    ${g?`<circle class="pulseCircle" r="${m+14}" stroke-width="1.2" fill="none"/>`:""}
    <circle r="${m}" stroke-width="${g?2:1}" fill="${g?"url(#chooseIsland)":v?"#0c364f":"#0b1d32"}"/>
    <circle r="${m-5}" stroke-opacity=".54" fill="none"/>
    <path d="${P5[u]}" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round" fill="none" transform="scale(${y})"/>
   </g>
   <text x="${(u===2||u===4?-1:1)*(m+17)}" y="7" fill="${p}" text-anchor="${u===2||u===4?"end":"start"}">${f.name}</text>
  </g>`}).join(""),a=L5.map(([f,u])=>`<path d="M${oo(Nt[f])}L${oo(Nt[u])}" stroke-width="1.7" opacity="${f===0||i.wings?.78:.25}"/>`).join(""),r=i.wings&&!i.cleared?[...ri.slice(s.rings),...i.stones===3?Mi.slice(s.road):[]]:[],c=wo.map((f,u)=>Dn(s.chests,u)?"":`<path transform="translate(${oo(f.pos)})" d="M0 -6L7 0L0 6L-7 0Z" fill="#ffd17b" stroke="#5e3d2f" stroke-width="1.5"/>`).join(""),l=i.player.pos,h=n>=0?`<path d="M${oo(l)}L${oo(Nt[n])}" stroke="#84f3ff" opacity=".92" stroke-width="2.3" stroke-dasharray="7 7"/>`:"",d=`<g transform="translate(${oo(l)}) rotate(${180-e*180/Math.PI})">
  <circle r="13" fill="#0e4a72" stroke="#e4ffff" stroke-width="1.35"/>
  <path d="M0 -43L13 -14H-13Z" fill="#72e6ff" opacity=".33"/>
  <path d="M0 -18L9 9L0 5L-9 9Z" fill="#9af8ff" stroke="#fff" stroke-width="2"/>
 </g>`;return`<svg class="chartPaper" viewBox="0 0 780 800" xmlns="http://www.w3.org/2000/svg">
 <defs><radialGradient id="chooseIsland"><stop stop-color="#846c4b"/><stop offset="1" stop-color="#312c2a"/></radialGradient></defs>
 ${I5}<g stroke="#caa871" stroke-dasharray="5 5">${a}</g>${o}
 <g pointer-events="none" fill="none" stroke="#71e7ff" stroke-width="1.6">${r.map(f=>`<circle cx="${Lf(f)}" cy="${Df(f)}" r="5"/>`).join("")}</g>
 <g pointer-events="none">${c}${h}${d}</g>
 </svg>`}function N5(i,t,e,n){const s=i.journey,o=t,a=Nt[o],r=Math.round(Math.hypot(i.player.pos.x-a.x,i.player.pos.z-a.z)),c=Dn(s.chests,o),l=Dn(s.stones,o),h=c?bf[o]:"아직 열리지 않은 보물상자가 있다.",d=o>=2&&!i.wings,f=sn("isle:"+(o+5)%6,"이전 섬",ie("left"))+sn("isle:"+(o+1)%6,"다음 섬",ie("right"));return`<section class="shade atlas" role="dialog" aria-modal="true" aria-label="별지도와 기억">
  <div class="chapter">${ie("sigil")}${Ji("Celestial Atlas","별지도와 기억")}</div>
  ${lr("back","돌아가기","close")}
  <div class="mapDial">${k5(i,o,e,n)}</div>
  <aside class="mapLog">
   <header>${Ji("Isle "+R5[o]+"　/　"+U5[o],a.name)}<nav>${f}</nav></header>
   <p class="elevation">해발 ${a.y}m · 여기서 ${r}m</p>
   ${Er("star")}
   <p class="mapIntro">${C5[o]}</p>
   <h3>${ie("jewel")}${F5(i,o)}</h3>
   ${l?`<p class="recollection">${Mf[o]}</p>`:""}
   <h3>${ie("bag")}${c?hi[wo[o].item].name+" · 편지":"보물상자와 편지"}</h3>
   <p class="recollection">${h}</p>
   <footer>${d?'<p class="sealText">참배길에서 날개를 되찾으면 섬의 방향을 표시할 수 있습니다.</p>':ws("bearing",n===o?"표시 지우기":"이 섬에 표시 두기")}
    <p class="legend">${ie("star")}향석 ${i.stones} / 3　　${ie("bag")}편지 ${Yi(s.chests)} / 6</p>
   </footer>
  </aside>
  <div class="mapLegend"><i></i>현재 위치와 시점 <b></b>보물상자</div>
  <div class="mapKeys">${Fn("isle:"+(o+5)%6,"이전 섬","←")}${Fn("isle:"+(o+1)%6,"다음 섬","→")}${Fn("back","돌아가기","Esc")}</div>
 </section>`}const If="echoes.empyrean.record.v1",Uf=16384;function B5(i,t=i.journey.potions){return JSON.stringify({format:If,journey:i.journey.snapshot(t),look:i.look},null,2)}function z5(i){try{if(i.length>Uf)return null;const t=JSON.parse(i);if(!t||t.format!==If||!t.journey)return null;const e=gs.parse(JSON.stringify(t.journey)),n=o5(t.look);if(!e||!n)return null;for(const s of["blade","charm"])if(t.journey.equipped?.[s]!==e.equipped[s])return null;return e.defeated.size!==t.journey.defeated.length?null:{journey:e,look:n}}catch{return null}}function O5(i){let t=null,e=!1;try{return t=localStorage.getItem(Xa),localStorage.setItem(Xa,JSON.stringify(i.look)),e=!0,localStorage.setItem(r0,JSON.stringify(i.journey.snapshot())),!0}catch{if(e)try{t===null?localStorage.removeItem(Xa):localStorage.setItem(Xa,t)}catch{}return!1}}function G5(i,t){const e=B5(i,t),n=URL.createObjectURL(new Blob([e],{type:"application/json"})),s=document.createElement("a");s.download="천궁의 잔향_여행 기록_"+new Date().toISOString().replace(/[:.]/g,"-").slice(0,19)+".json",s.href=n,s.click(),window.setTimeout(()=>URL.revokeObjectURL(n),3e4)}const Qi=i=>document.querySelector(i),$e=Qi("#game"),Pn=Qi("#ui"),si=Qi("#boot"),Wl=Qi("#veil"),ql=Qi("#status");let cu=0;function pn(i){ql.textContent=i,ql.classList.add("show"),clearTimeout(cu),cu=window.setTimeout(()=>ql.classList.remove("show"),2400)}function Ko(i,t){si.classList.contains("done")||(Qi("#boot progress").value=i,Qi("#boot p").textContent=t)}function c0(i){console.error(i),si.hidden=!1,si.classList.remove("done"),Qi("#boot section").innerHTML='<h1>천궁의 잔향</h1><p>렌더링을 시작할 수 없습니다.<br>Chrome 또는 Edge의 그래픽 가속과 WebGL 2를 확인해 주세요.</p><button class="primary">다시 시작</button>',Qi("#boot button").onclick=()=>location.reload()}const V5=i=>document.body.setAttribute("data-mode",i),H5=new URLSearchParams(location.search),lu=!1,Xl={KeyC:"atelier",KeyN:"chart",KeyI:"items",KeyP:"photo",KeyH:"hide",KeyM:"sound",KeyJ:"capture",F10:"full",Escape:"back"},hu=["KeyW","KeyS","KeyA","KeyD","KeyQ","KeyE","KeyR","KeyF","KeyG","KeyX","KeyZ","ShiftLeft","ShiftRight","Space","Tab","ArrowLeft","ArrowUp","ArrowRight","ArrowDown"],Jo=(i,t)=>(i+t)%t,du=()=>new Promise(i=>requestAnimationFrame(()=>i()));class W5{game=new __;sound=new i5;graphics=new t_($e,Ko);camera=this.graphics.director;prefs=a5(this.graphics.software);look=r5();saved={...this.look};importCandidate;hud=null;overlay=[];island=0;pin=-1;table="blade";current="";tab=0;get preset(){return iu.findIndex(t=>Object.keys(t).every(e=>t[e]===this.look[e]))}from="title";starting=!1;worldReady=!1;preparing=!1;ready=!1;dirty=!0;photoRequested=!1;last=performance.now();clock=0;clearPause=0;dragId=-1;lastX=0;lastY=0;expectedUnlock=!1;pointerBusy=!1;held=new Set;pressed=new Set;controls={held:this.held,pressed:this.pressed,yaw:Math.PI,pitch:-.16};events=[];lastQuickSave=0;abort=new AbortController;frameRequest=0;hidden=!1;mode="title";get dialog(){return this.overlay[this.overlay.length-1]}get playing(){return this.mode==="game"&&!this.dialog}get mouseLook(){return this.playing&&this.prefs.autoLock&&!lu}get inJourney(){return this.mode==="game"||this.mode==="ending"||this.from==="game"&&this.mode!=="title"}get scene(){return this.dialog==="dead"?"death":this.dialog&&this.mode!=="title"||this.mode==="inventory"||this.mode==="photo"?"pause":this.mode}applyPrefs(){const{master:t,sound:e,muted:n}=this.prefs;this.sound.volume(t,e,n)}async start(){this.applyPrefs(),this.graphics.configure(this.prefs),await this.graphics.loadCharacter(this.look),this.ready=!0,this.wire(),H5.get("view")==="character"&&(this.mode="viewer",this.from="title",this.starting=!1),this.present(),Ko(.75,"빛과 바람을 엮고 있습니다"),await du(),this.update(1/60),Ko(1,"준비가 끝났습니다"),await document.fonts.ready,await du(),si.classList.add("done"),setTimeout(()=>{si.classList.contains("done")&&(si.hidden=!0)},900),this.last=performance.now(),this.frameRequest=requestAnimationFrame(this.frame),(this.mode==="title"||lu)&&this.prepareWorld()}async prepareWorld(){try{await this.graphics.loadWorld(),this.worldReady=!0}catch(t){this.ready=!1,c0(t)}}frame=t=>{if(!this.ready)return;const e=Math.min(.25,Math.max(1e-5,(t-this.last)*.001));if(this.last=t,!document.hidden)try{this.update(e)}catch(n){this.ready=!1,this.safeSave(),c0(n);return}this.frameRequest=requestAnimationFrame(this.frame)};update(t){if(!this.ready)return;const e=this.game,n=this.camera,s=this.events;if(s.length=0,this.playing){const o=+this.held.has("ArrowRight")-+this.held.has("ArrowLeft"),a=+this.held.has("ArrowDown")-+this.held.has("ArrowUp");(o||a)&&n.drag(o*t*669,a*t*565,"field",this.prefs.sensitivity);const r=e.lock&&e.objective.marker!=="별인"?e.lock:null;this.controls.yaw=r?Math.atan2(r.pos.x-e.player.pos.x,r.pos.z-e.player.pos.z):n.yaw,this.controls.pitch=n.pitch,e.tick(t,this.controls),this.pressed.clear(),s.push(...e.events),e.state==="ending"?this.toEnding():e.state==="dead"&&this.showDialog("dead"),e.elapsed-this.lastQuickSave>=24&&e.state==="playing"&&(e.save(),this.lastQuickSave=e.elapsed)}this.draw(t,s)}draw(t,e=[],n=!1){const s=!!this.dialog||this.mode==="photo";s||(this.clock+=t);const o=this.game;if(s&&this.mode!=="photo"&&!this.dirty&&!this.photoRequested){this.sound.update(o,[],this.camera.yaw,this.scene);return}if(this.graphics.render(this.mode,o,this.prefs,t,this.clock,e,this.hidden,n,!!this.dialog&&!this.dirty),this.playing&&this.hud){const a=this.mouseLook&&!!$e.requestPointerLock&&document.pointerLockElement!==$e;if(this.pin>=0){const r=Nt[this.pin];Math.hypot(o.player.pos.x-r.x,o.player.pos.z-r.z)<4.5&&(this.pin=-1)}this.hud.update(o,e,this.camera.camera,this.camera.yaw,a,this.pin)}this.sound.update(this.mode==="title"||!this.inJourney?null:o,e,this.camera.yaw,this.scene),this.photoRequested&&(this.graphics.photo("천궁의 잔향_"+new Date().toISOString().replace(/[:.]/g,"-").slice(0,19)),this.photoRequested=!1,pn("이미지를 저장합니다")),this.dirty=!1}safeSave(){this.ready&&this.inJourney&&this.game.save()}screen(){const t=this.game;switch(this.mode){case"title":return f5(t.summary(),this.prefs);case"viewer":return m5(this.look,this.tab,this.camera.viewer,this.starting,this.preset);case"inventory":return x5(t,this.table,this.current);case"photo":return _5(this.camera.photo);case"ending":return b5(t);case"game":return""}}present(t=!1){if(V5(this.dialog||this.mode),this.hud=null,this.dirty=!0,this.dialog){const e=this.dialog,n=this.game;Pn.innerHTML=e==="chart"?N5(n,this.island,this.camera.yaw,this.pin):e==="settings"?g5(this.prefs,this.graphics.software):e==="controls"?v5():e==="archive"?E5(this.mode==="title"?n.summary():n.journey.summary(),this.mode==="title"):e==="checkRecord"&&this.importCandidate?T5(this.importCandidate.journey.summary(),n.summary()):e==="rematch"?w5():e==="dead"?M5(n):e==="confirm"?S5():y5(n)}else Pn.innerHTML=this.screen(),this.mode==="game"&&(this.hud=new A5(Pn));if(Pn.hidden=this.hidden,t)for(const e of Pn.querySelectorAll(".shade,.scene,.titles,.wordmark"))e.style.animation="none";for(const e of Pn.querySelectorAll("input[type=range]"))this.sliderStyle(e);this.updateCursor()}updateCursor(){const t=this.playing||this.mode==="viewer"||this.mode==="inventory"||this.mode==="photo";$e.style.cursor=this.mouseLook?"none":this.dragId>=0?"grabbing":t&&!this.dialog?"grab":"default"}transition(t){this.overlay=[],this.mode=t,this.hidden=!1,this.clear(),t!=="game"&&this.unlock(),Wl.classList.remove("transition"),Wl.offsetWidth,Wl.classList.add("transition"),this.present()}showDialog(t){this.clear(),this.hidden=!1,this.overlay.push(t),this.unlock(),this.present()}clear(){this.held.clear(),this.pressed.clear(),this.dragId=-1}quitStage(){this.mode==="viewer"&&(this.look={...this.saved},this.graphics.setLook(this.look)),this.transition(this.from),this.requestLock()}unlock(){document.pointerLockElement===$e&&(this.expectedUnlock=!0,document.exitPointerLock())}requestLock(){if(!(!this.mouseLook||this.pointerBusy||!$e.requestPointerLock||document.pointerLockElement===$e))try{this.pointerBusy=!0,Promise.resolve($e.requestPointerLock()).catch(()=>{this.pointerBusy=!1})}catch{this.pointerBusy=!1}}pause(){!this.playing||this.game.state!=="playing"||(this.safeSave(),this.showDialog("pause"),this.sound.ui("open"))}back(){if(this.hidden){this.hidden=!1,Pn.hidden=!1,this.dirty=!0;return}if(this.dialog){if(this.dialog==="dead"){this.command("retry");return}this.dialog==="checkRecord"&&(this.importCandidate=void 0),this.overlay.pop(),this.present(),this.requestLock()}else this.mode==="game"?this.pause():this.mode==="ending"?this.command("home"):this.mode!=="title"?this.quitStage():this.showDialog("controls")}atelier(t){this.starting=t,this.from=this.mode==="title"?"title":"game",this.tab=0,this.saved={...this.look},Object.assign(this.camera.viewer,{zoom:.69,yaw:-.24,pitch:.026,light:0,pose:0}),this.transition("viewer")}begin(t){if(!this.worldReady){this.preparing=!0,si.hidden=!1,si.classList.remove("done"),Ko(.69,"운해를 건너는 바람을 기다리고 있습니다"),this.prepareWorld().then(()=>{this.worldReady&&(this.preparing=!1,this.begin(t),Ko(1,"준비가 끝났습니다"),si.classList.add("done"),window.setTimeout(()=>{si.classList.contains("done")&&(si.hidden=!0)},900))});return}const e=this.game;if(t==="new"&&e.restart(),t==="retry"&&e.retry(),!(t==="roam"&&!e.roam())){if(t==="resume"&&!e.load()){pn("기록을 불러오지 못했습니다");return}this.from="game",this.pin=-1,this.camera.reset(e.player.pos,e.player.yaw,t==="new"),this.graphics.resetEffect(),this.lastQuickSave=e.elapsed,this.transition("game"),this.requestLock(),this.sound.ui("start"),this.last=performance.now()}}toEnding(){this.safeSave(),this.transition("ending")}applyLook(){this.saved={...this.look};const t=c5(this.look);this.sound.ui("save"),this.starting?this.begin("new"):this.quitStage(),t?this.starting||pn("성기사 모습을 저장했습니다"):pn("이 기기에는 저장할 수 없습니다. 현재 플레이에 반영했습니다")}async inspectRecord(t){const e=t.files?.[0];if(!e||this.mode!=="title"||this.dialog!=="archive")return;t.value="";let n=null;if(e.size<=Uf)try{n=z5(await e.text())}catch{}if(!(!t.isConnected||this.dialog!=="archive")){if(!n){pn("이 파일은 여행 기록으로 읽을 수 없습니다");return}this.importCandidate=n,this.showDialog("checkRecord")}}command(t){if(!this.ready||!t||this.preparing)return;const[e,n,s]=t.split(":"),o=this.camera.viewer,a=this.game,r=this.prefs,c=e.endsWith("-")?-1:1;switch(this.sound.unlock(),e!=="sound"&&e!=="commit"&&this.sound.ui(e==="back"?"close":e==="equip"?"equip":"select"),e){case"new":this.atelier(!0);return;case"continue":this.begin("resume");return;case"settings":this.showDialog("settings");return;case"archive":this.dialog==="settings"&&this.showDialog("archive");return;case"exportRecord":{if(this.dialog!=="archive")return;const l=this.mode==="game",h=l?a.journey:gs.load();if(!h){pn("모험 기록을 찾을 수 없습니다");return}G5({journey:h,look:this.look},l?a.player.potions:void 0),this.sound.ui("save");return}case"readRecord":this.dialog==="archive"&&this.mode==="title"&&Qi("#recordFile").click();return;case"installRecord":if(this.dialog!=="checkRecord"||this.mode!=="title"||!this.importCandidate)return;if(!O5(this.importCandidate)){pn("기록을 저장하지 못했습니다. 저장 용량과 설정을 확인해 주세요");return}this.look=this.importCandidate.look,this.saved={...this.look},this.graphics.setLook(this.look),this.importCandidate=void 0,this.transition("title"),this.sound.ui("save"),pn("여행 기록과 외관을 불러왔습니다");return;case"chart":if(this.mode!=="game")return;if(this.dialog==="chart"){this.back();return}this.island=this.pin>=0?this.pin:a.arena>=0?a.arena:a.journey.checkpoint,this.showDialog("chart");return;case"isle":if(this.dialog!=="chart")return;this.island=Jo(+n,Nt.length);break;case"bearing":if(this.dialog!=="chart"||this.island>=2&&!a.wings)return;this.pin=this.pin===this.island?-1:this.island,this.overlay=[],this.present(),this.requestLock();return;case"controls":this.showDialog("controls");return;case"full":if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});else{if(!document.fullscreenEnabled){pn("이 화면에서는 전체 화면을 사용할 수 없습니다");return}document.documentElement.requestFullscreen().catch(()=>pn("전체 화면을 사용할 수 없습니다"))}return;case"sound":if(r.muted=!r.muted,Vl(r),this.applyPrefs(),r.muted||this.sound.ui("select"),this.dialog==="settings")this.present(!0);else{const l=Pn.querySelector("[data-cmd=sound]");l&&(l.innerHTML=ie(r.muted?"mute":"sound"),l.title=r.muted?"음소거 해제":"음소거",l.setAttribute("aria-label",l.title))}pn(r.muted?"음소거했습니다":"음소거를 해제했습니다");return;case"back":this.back();return;case"home":this.safeSave(),this.overlay=[],this.from="title",this.transition("title");return;case"save":a.save()?(this.sound.ui("save"),pn("진행을 저장했습니다 "+a.checkpoint)):pn("이 기기에서는 저장할 수 없습니다");return;case"rematch":this.dialog==="pause"&&a.cleared&&this.showDialog("rematch");return;case"toBell":this.dialog==="rematch"&&a.cleared&&this.begin("retry");return;case"retry":this.begin("retry");return;case"roam":this.begin("roam");return;case"hide":this.hidden=!this.hidden,Pn.hidden=this.hidden,this.dirty=!0;return;case"capture":this.photoRequested=!0,this.dirty=!0;return;case"photo":if(this.mode==="photo"){this.quitStage();return}if(this.mode!=="game")return;this.from="game",this.camera.freezePhoto(),this.transition("photo");return;case"aperture":this.camera.photo.aperture=+n,!this.graphics.lensAvailable&&+n>0&&pn("이 기기에서는 배경 흐림을 사용할 수 없습니다");break;case"atelier":if(this.mode==="viewer"){this.back();return}(this.mode==="title"||this.mode==="game")&&this.atelier(!1);return;case"items":if(this.mode==="inventory"){this.quitStage();return}if(this.mode!=="game")return;this.from="game",this.table="blade",this.current=a.player.equipped.blade,Object.assign(o,{yaw:-.3,pitch:0,pose:0,light:0,zoom:0}),this.transition("inventory");return;case"choose":hi[n]&&(this.current=n);break;case"slot":this.table=n,this.current=a.player.equipped[this.table];break;case"equip":a.equip(this.current)&&pn(hi[this.current].name+"장착했습니다");break;case"drink":a.player.hp<a.player.maxHp&&a.player.potions&&a.player.potionCooldown<=0&&a.usePotion()?pn("별이슬로 체력을 회복했습니다"):pn(a.player.potions?a.player.potionCooldown>0?"별이슬은 아직 사용할 수 없습니다":"HP가 가득 찼습니다":"별이슬이 없습니다");break;case"page":this.tab=+n,this.tab===1&&(o.zoom=.938,o.yaw=0,o.pitch=0);break;case"tint":this.look[n]=s,this.graphics.setLook(this.look);break;case"hair-":case"hair+":this.look.hairStyle=Jo(this.look.hairStyle+c,3),this.graphics.setLook(this.look);break;case"preset":this.look={...iu[+n]},this.graphics.setLook(this.look);break;case"pose-":case"pose+":o.pose=Jo(o.pose+c,4),o.zoom=0,o.pitch=0;break;case"light-":case"light+":o.light=Jo(o.light+c,3);break;case"angle":o.yaw=-Math.PI*.5*Number(n),o.pitch=0;break;case"portrait":o.zoom=.962,o.pitch=0,o.pose=0;break;case"body":o.zoom=0,o.pitch=0;break;case"restoreLook":this.look={...ca},this.graphics.setLook(this.look);break;case"commit":if(this.starting&&a.summary()){this.showDialog("confirm");return}this.applyLook();return;case"start":this.applyLook();return;case"setting":n==="quality"?(r.quality=["high","medium","low"][+s],this.graphics.configure(r)):r[n]=!!Number(s),n==="dynamic"&&this.graphics.configure(r),this.applyPrefs(),Vl(r);break;default:return}this.present(!0)}sliderStyle(t){t.style.setProperty("--amount",(Number(t.value)-Number(t.min))*100/(Number(t.max)-Number(t.min))+"%");const e=t.nextElementSibling;e&&(e.textContent=t.value)}slider(t){const e=Number(t.value),[n,s]=(t.dataset.range||"").split(":");this.sliderStyle(t),n==="face"&&(this.look[s]=e*.01,this.graphics.setLook(this.look)),n==="portraitZoom"&&(this.camera.viewer.zoom=e*.01),n==="height"&&(this.camera.photo.height=e*.01),n==="fov"&&(this.camera.photo.fov=e),["master","sound","sensitivity"].includes(n)&&(this.prefs[n]=e*.01,this.applyPrefs(),Vl(this.prefs)),this.dirty=!0}hotkey=t=>{if(this.preparing||t.ctrlKey||t.metaKey||t.altKey)return;const e=t.code;if(t.repeat){this.playing&&hu.includes(e)&&t.preventDefault();return}if(this.sound.unlock(),!(e==="Escape"&&performance.now()-this.clearPause<90)){if(e==="Escape"&&document.pointerLockElement===$e){t.preventDefault(),this.pause();return}if(!(e==="Tab"&&!this.playing)&&!((t.target instanceof HTMLButtonElement||t.target instanceof HTMLInputElement)&&["Enter","Space"].includes(e))&&!(t.target instanceof HTMLInputElement&&e.startsWith("Arrow"))){if(e==="F10"||e==="KeyM"||e==="Escape"){t.preventDefault(),this.command(Xl[e]);return}if(this.dialog){if(this.dialog==="chart"){e==="KeyN"?this.back():e==="ArrowLeft"||e==="ArrowRight"?(t.preventDefault(),this.command("isle:"+Jo(this.island+(e==="ArrowRight"?1:-1),Nt.length))):e==="Enter"&&this.command("bearing");return}e==="Enter"&&(this.dialog==="pause"&&this.command("back"),this.dialog==="dead"&&this.command("retry"));return}if(this.mode==="title"&&["ArrowUp","ArrowDown"].includes(e)){t.preventDefault();const n=Array.from(Pn.querySelectorAll(".titleCmd")),s=n.findIndex(a=>a===document.activeElement),o=Jo((s<0?0:s)+(e==="ArrowUp"?-1:1),n.length);n[o]?.focus();return}if(e==="Enter"||e==="NumpadEnter"){t.preventDefault(),this.mode==="title"?this.command(this.game.summary()?"continue":"new"):this.mode==="viewer"?this.command("commit"):this.mode==="inventory"&&this.current!==this.game.player.equipped[this.table]?this.command("equip"):this.mode==="photo"&&this.command("capture");return}if(e==="KeyG"&&this.mode==="inventory"){this.command("drink");return}if(!(this.mode==="game"&&(this.game.state!=="playing"||this.game.player.hp<=0))){if(Xl[e]&&this.mode!=="ending"){if(e==="KeyH"&&this.mode==="title")return;t.preventDefault(),this.command(Xl[e]);return}this.playing&&hu.includes(e)&&(t.preventDefault(),this.requestLock(),this.pressed.add(e),this.held.add(e))}}}};wire(){const t=this.abort.signal,e={signal:t};Pn.addEventListener("click",s=>{const o=s.target?.closest("[data-cmd]");o&&this.command(o.dataset.cmd||"")},e),Pn.addEventListener("input",s=>{s.target instanceof HTMLInputElement&&s.target.type==="range"&&this.slider(s.target)},e),Pn.addEventListener("change",s=>{s.target instanceof HTMLInputElement&&s.target.id==="recordFile"&&this.inspectRecord(s.target)},e),Pn.addEventListener("pointerover",s=>{const o=s.target.closest("button");o&&!o.contains(s.relatedTarget)&&this.sound.ui("hover")},e),window.addEventListener("pointerdown",()=>this.sound.unlock(),{...e,capture:!0}),window.addEventListener("keydown",this.hotkey,e),window.addEventListener("keyup",s=>{this.held.delete(s.code)},e),$e.addEventListener("contextmenu",s=>s.preventDefault(),e);const n=(s,o)=>{const a="Mouse"+s.button;if(!o){this.held.delete(a),s.pointerId===this.dragId&&(!s.buttons||this.playing&&s.button===1)&&(this.dragId=-1,this.updateCursor());return}this.dialog||s.target!==$e||(s.preventDefault(),this.playing&&s.button!==1?(this.requestLock(),this.held.has(a)||this.pressed.add(a),this.held.add(a)):(this.mode==="viewer"||this.mode==="inventory"||this.mode==="photo"||this.playing)&&(this.dragId=s.pointerId,this.lastX=s.clientX,this.lastY=s.clientY,document.pointerLockElement!==$e&&$e.setPointerCapture(s.pointerId),this.updateCursor()))};$e.addEventListener("pointerdown",s=>n(s,!0),e),window.addEventListener("pointerup",s=>n(s,!1),e),window.addEventListener("pointermove",s=>{if(s.pointerType!=="mouse"||s.button<0||s.button>2||!this.playing)return;const o=s.button===0?1:s.button===2?2:4;n(s,!!(s.buttons&o))},e),window.addEventListener("pointercancel",()=>{this.clear(),this.updateCursor()},e),window.addEventListener("mousemove",s=>{this.playing&&(document.pointerLockElement!==$e&&(!this.mouseLook||s.target!==$e||this.dragId>=0)||Math.abs(s.movementX)<340&&Math.abs(s.movementY)<340&&this.camera.drag(s.movementX,s.movementY,"field",this.prefs.sensitivity))},e),$e.addEventListener("pointermove",s=>{if(this.dialog||s.pointerId!==this.dragId||document.pointerLockElement===$e)return;const o=s.clientX-this.lastX,a=s.clientY-this.lastY;this.lastX=s.clientX,this.lastY=s.clientY,this.camera.drag(o,a,this.mode==="photo"?"photo":this.playing?"field":"viewer",this.prefs.sensitivity)},e),$e.addEventListener("wheel",s=>{if(s.preventDefault(),this.dialog||this.mode==="inventory"||this.mode==="title")return;this.camera.wheel(Math.max(-170,Math.min(170,s.deltaY*(s.deltaMode===1?17:1))),this.mode==="photo"?"photo":this.playing?"field":"viewer");const o=Pn.querySelector('[data-range="portraitZoom"]');o&&(o.value=""+Math.round(this.camera.viewer.zoom*100),this.sliderStyle(o))},{signal:t,passive:!1}),document.addEventListener("pointerlockchange",()=>{if(this.pointerBusy=!1,document.pointerLockElement===$e){this.expectedUnlock=!1,(!this.playing||!this.prefs.autoLock)&&this.unlock();return}if(this.expectedUnlock){this.expectedUnlock=!1;return}this.clearPause=performance.now(),document.hidden||this.pause()},e),document.addEventListener("pointerlockerror",()=>{this.pointerBusy=!1},e),window.addEventListener("blur",()=>{this.clear(),this.pause()},e),document.addEventListener("visibilitychange",()=>{document.hidden&&(this.clear(),this.pause(),this.safeSave()),this.last=performance.now()},e),window.addEventListener("resize",()=>{this.graphics.resize(),this.dirty=!0},e),window.addEventListener("pagehide",()=>this.safeSave(),e),$e.addEventListener("webglcontextlost",s=>{s.preventDefault(),this.safeSave(),this.ready=!1,si.hidden=!1,si.classList.remove("done"),Ko(.5,"렌더링을 복구하고 있습니다")},e),$e.addEventListener("webglcontextrestored",()=>location.reload(),e),window.addEventListener("pagehide",s=>{s.persisted||this.dispose()},e)}dispose(){cancelAnimationFrame(this.frameRequest),this.abort.abort(),this.sound.dispose(),this.graphics.dispose()}}async function q5(){await new W5().start()}q5().catch(c0);
