const wt="srgb",yn="srgb-linear",wr="linear",Ye="srgb";const Ui="300 es";class Bn{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const o=i.indexOf(t);o!==-1&&i.splice(o,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let o=0,a=i.length;o<a;o++)i[o].call(this,e);e.target=null}}}const dt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nr=Math.PI/180,di=180/Math.PI;function Jn(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dt[r&255]+dt[r>>8&255]+dt[r>>16&255]+dt[r>>24&255]+"-"+dt[e&255]+dt[e>>8&255]+"-"+dt[e>>16&15|64]+dt[e>>24&255]+"-"+dt[t&63|128]+dt[t>>8&255]+"-"+dt[t>>16&255]+dt[t>>24&255]+dt[n&255]+dt[n>>8&255]+dt[n>>16&255]+dt[n>>24&255]).toLowerCase()}function Be(r,e,t){return Math.max(e,Math.min(t,r))}function aa(r,e){return(r%e+e)%e}function Or(r,e,t){return(1-t)*r+t*e}function Vn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function _t(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class He{constructor(e=0,t=0){He.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Be(this.x,e.x,t.x),this.y=Be(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Be(this.x,e,t),this.y=Be(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Be(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Be(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),o=this.x-e.x,a=this.y-e.y;return this.x=o*n-a*i+e.x,this.y=o*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Qn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,o,a,s){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const d=o[a+0],m=o[a+1],x=o[a+2],y=o[a+3];if(s===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(s===1){e[t+0]=d,e[t+1]=m,e[t+2]=x,e[t+3]=y;return}if(u!==y||c!==d||l!==m||h!==x){let p=1-s;const f=c*d+l*m+h*x+u*y,A=f>=0?1:-1,T=1-f*f;if(T>Number.EPSILON){const P=Math.sqrt(T),R=Math.atan2(P,f*A);p=Math.sin(p*R)/P,s=Math.sin(s*R)/P}const M=s*A;if(c=c*p+d*M,l=l*p+m*M,h=h*p+x*M,u=u*p+y*M,p===1-s){const P=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=P,l*=P,h*=P,u*=P}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,o,a){const s=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=o[a],d=o[a+1],m=o[a+2],x=o[a+3];return e[t]=s*x+h*u+c*m-l*d,e[t+1]=c*x+h*d+l*u-s*m,e[t+2]=l*x+h*m+s*d-c*u,e[t+3]=h*x-s*u-c*d-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,o=e._z,a=e._order,s=Math.cos,c=Math.sin,l=s(n/2),h=s(i/2),u=s(o/2),d=c(n/2),m=c(i/2),x=c(o/2);switch(a){case"XYZ":this._x=d*h*u+l*m*x,this._y=l*m*u-d*h*x,this._z=l*h*x+d*m*u,this._w=l*h*u-d*m*x;break;case"YXZ":this._x=d*h*u+l*m*x,this._y=l*m*u-d*h*x,this._z=l*h*x-d*m*u,this._w=l*h*u+d*m*x;break;case"ZXY":this._x=d*h*u-l*m*x,this._y=l*m*u+d*h*x,this._z=l*h*x+d*m*u,this._w=l*h*u-d*m*x;break;case"ZYX":this._x=d*h*u-l*m*x,this._y=l*m*u+d*h*x,this._z=l*h*x-d*m*u,this._w=l*h*u+d*m*x;break;case"YZX":this._x=d*h*u+l*m*x,this._y=l*m*u+d*h*x,this._z=l*h*x-d*m*u,this._w=l*h*u-d*m*x;break;case"XZY":this._x=d*h*u-l*m*x,this._y=l*m*u-d*h*x,this._z=l*h*x+d*m*u,this._w=l*h*u+d*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],o=t[8],a=t[1],s=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+s+u;if(d>0){const m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-c)*m,this._y=(o-l)*m,this._z=(a-i)*m}else if(n>s&&n>u){const m=2*Math.sqrt(1+n-s-u);this._w=(h-c)/m,this._x=.25*m,this._y=(i+a)/m,this._z=(o+l)/m}else if(s>u){const m=2*Math.sqrt(1+s-n-u);this._w=(o-l)/m,this._x=(i+a)/m,this._y=.25*m,this._z=(c+h)/m}else{const m=2*Math.sqrt(1+u-n-s);this._w=(a-i)/m,this._x=(o+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Be(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,o=e._z,a=e._w,s=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*s+i*l-o*c,this._y=i*h+a*c+o*s-n*l,this._z=o*h+a*l+n*c-i*s,this._w=a*h-n*s-i*c-o*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,o=this._z,a=this._w;let s=a*e._w+n*e._x+i*e._y+o*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=a,this._x=n,this._y=i,this._z=o,this;const c=1-s*s;if(c<=Number.EPSILON){const m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*i+t*this._y,this._z=m*o+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,s),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=o*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(e=0,t=0,n=0){N.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ii.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ii.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*i,this.y=o[1]*t+o[4]*n+o[7]*i,this.z=o[2]*t+o[5]*n+o[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,o=e.elements,a=1/(o[3]*t+o[7]*n+o[11]*i+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*i+o[12])*a,this.y=(o[1]*t+o[5]*n+o[9]*i+o[13])*a,this.z=(o[2]*t+o[6]*n+o[10]*i+o[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,o=e.x,a=e.y,s=e.z,c=e.w,l=2*(a*i-s*n),h=2*(s*t-o*i),u=2*(o*n-a*t);return this.x=t+c*l+a*u-s*h,this.y=n+c*h+s*l-o*u,this.z=i+c*u+o*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i,this.y=o[1]*t+o[5]*n+o[9]*i,this.z=o[2]*t+o[6]*n+o[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Be(this.x,e.x,t.x),this.y=Be(this.y,e.y,t.y),this.z=Be(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Be(this.x,e,t),this.y=Be(this.y,e,t),this.z=Be(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Be(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,o=e.z,a=t.x,s=t.y,c=t.z;return this.x=i*c-o*s,this.y=o*a-n*c,this.z=n*s-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Br.copy(this).projectOnVector(e),this.sub(Br)}reflect(e){return this.sub(Br.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Be(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Br=new N,Ii=new Qn;class Ue{constructor(e,t,n,i,o,a,s,c,l){Ue.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,o,a,s,c,l)}set(e,t,n,i,o,a,s,c,l){const h=this.elements;return h[0]=e,h[1]=i,h[2]=s,h[3]=t,h[4]=o,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,o=this.elements,a=n[0],s=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],m=n[5],x=n[8],y=i[0],p=i[3],f=i[6],A=i[1],T=i[4],M=i[7],P=i[2],R=i[5],w=i[8];return o[0]=a*y+s*A+c*P,o[3]=a*p+s*T+c*R,o[6]=a*f+s*M+c*w,o[1]=l*y+h*A+u*P,o[4]=l*p+h*T+u*R,o[7]=l*f+h*M+u*w,o[2]=d*y+m*A+x*P,o[5]=d*p+m*T+x*R,o[8]=d*f+m*M+x*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],o=e[3],a=e[4],s=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*s*l-n*o*h+n*s*c+i*o*l-i*a*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],o=e[3],a=e[4],s=e[5],c=e[6],l=e[7],h=e[8],u=h*a-s*l,d=s*c-h*o,m=l*o-a*c,x=t*u+n*d+i*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/x;return e[0]=u*y,e[1]=(i*l-h*n)*y,e[2]=(s*n-i*a)*y,e[3]=d*y,e[4]=(h*t-i*c)*y,e[5]=(i*o-s*t)*y,e[6]=m*y,e[7]=(n*c-l*t)*y,e[8]=(a*t-n*o)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,o,a,s){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*a+l*s)+a+e,-i*l,i*c,-i*(-l*a+c*s)+s+t,0,0,1),this}scale(e,t){return this.premultiply(zr.makeScale(e,t)),this}rotate(e){return this.premultiply(zr.makeRotation(-e)),this}translate(e,t){return this.premultiply(zr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const zr=new Ue;function Po(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Cr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function sa(){const r=Cr("canvas");return r.style.display="block",r}const Fi={};function $n(r){r in Fi||(Fi[r]=!0,console.warn(r))}function la(r,e,t){return new Promise(function(n,i){function o(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}const Ni=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Oi=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ca(){const r={enabled:!0,workingColorSpace:yn,spaces:{},convert:function(i,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===Ye&&(i.r=Kt(i.r),i.g=Kt(i.g),i.b=Kt(i.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[o].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ye&&(i.r=Nn(i.r),i.g=Nn(i.g),i.b=Nn(i.b))),i},workingToColorSpace:function(i,o){return this.convert(i,this.workingColorSpace,o)},colorSpaceToWorking:function(i,o){return this.convert(i,o,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===""?wr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,o=this.workingColorSpace){return i.fromArray(this.spaces[o].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,o,a){return i.copy(this.spaces[o].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,o){return $n("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,o)},toWorkingColorSpace:function(i,o){return $n("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,o)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[yn]:{primaries:e,whitePoint:n,transfer:wr,toXYZ:Ni,fromXYZ:Oi,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wt},outputColorSpaceConfig:{drawingBufferColorSpace:wt}},[wt]:{primaries:e,whitePoint:n,transfer:Ye,toXYZ:Ni,fromXYZ:Oi,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wt}}}),r}const Ve=ca();function Kt(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Nn(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Sn;class fa{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Sn===void 0&&(Sn=Cr("canvas")),Sn.width=e.width,Sn.height=e.height;const i=Sn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Sn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Cr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),o=i.data;for(let a=0;a<o.length;a++)o[a]=Kt(o[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Kt(t[n]/255)*255):t[n]=Kt(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ua=0;class xi{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ua++}),this.uuid=Jn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let o;if(Array.isArray(i)){o=[];for(let a=0,s=i.length;a<s;a++)i[a].isDataTexture?o.push(Gr(i[a].image)):o.push(Gr(i[a]))}else o=Gr(i);n.url=o}return t||(e.images[this.uuid]=n),n}}function Gr(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?fa.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ha=0;const Vr=new N;class yt extends Bn{constructor(e=yt.DEFAULT_IMAGE,t=yt.DEFAULT_MAPPING,n=1001,i=1001,o=1006,a=1008,s=1023,c=1009,l=yt.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ha++}),this.uuid=Jn(),this.name="",this.source=new xi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=o,this.minFilter=a,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Vr).x}get height(){return this.source.getSize(Vr).y}get depth(){return this.source.getSize(Vr).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}yt.DEFAULT_IMAGE=null;yt.DEFAULT_MAPPING=300;yt.DEFAULT_ANISOTROPY=1;class ot{constructor(e=0,t=0,n=0,i=1){ot.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,o=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*o,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*o,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*o,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,o;const c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],m=c[5],x=c[9],y=c[2],p=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(x+p)<.1&&Math.abs(l+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(l+1)/2,M=(m+1)/2,P=(f+1)/2,R=(h+d)/4,w=(u+y)/4,F=(x+p)/4;return T>M&&T>P?T<.01?(n=0,i=.707106781,o=.707106781):(n=Math.sqrt(T),i=R/n,o=w/n):M>P?M<.01?(n=.707106781,i=0,o=.707106781):(i=Math.sqrt(M),n=R/i,o=F/i):P<.01?(n=.707106781,i=.707106781,o=0):(o=Math.sqrt(P),n=w/o,i=F/o),this.set(n,i,o,t),this}let A=Math.sqrt((p-x)*(p-x)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(A)<.001&&(A=1),this.x=(p-x)/A,this.y=(u-y)/A,this.z=(d-h)/A,this.w=Math.acos((l+m+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Be(this.x,e.x,t.x),this.y=Be(this.y,e.y,t.y),this.z=Be(this.z,e.z,t.z),this.w=Be(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Be(this.x,e,t),this.y=Be(this.y,e,t),this.z=Be(this.z,e,t),this.w=Be(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Be(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class da extends Bn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);const i={width:e,height:t,depth:n.depth},o=new yt(i);this.textures=[];const a=n.count;for(let s=0;s<a;s++)this.textures[s]=o.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,o=this.textures.length;i<o;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new xi(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class on extends da{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Do extends yt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class pa extends yt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class er{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Lt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Lt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Lt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let a=0,s=o.count;a<s;a++)e.isMesh===!0?e.getVertexPosition(a,Lt):Lt.fromBufferAttribute(o,a),Lt.applyMatrix4(e.matrixWorld),this.expandByPoint(Lt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ir.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ir.copy(n.boundingBox)),ir.applyMatrix4(e.matrixWorld),this.union(ir)}const i=e.children;for(let o=0,a=i.length;o<a;o++)this.expandByObject(i[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Lt),Lt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hn),or.subVectors(this.max,Hn),Mn.subVectors(e.a,Hn),En.subVectors(e.b,Hn),Tn.subVectors(e.c,Hn),jt.subVectors(En,Mn),Jt.subVectors(Tn,En),cn.subVectors(Mn,Tn);let t=[0,-jt.z,jt.y,0,-Jt.z,Jt.y,0,-cn.z,cn.y,jt.z,0,-jt.x,Jt.z,0,-Jt.x,cn.z,0,-cn.x,-jt.y,jt.x,0,-Jt.y,Jt.x,0,-cn.y,cn.x,0];return!Hr(t,Mn,En,Tn,or)||(t=[1,0,0,0,1,0,0,0,1],!Hr(t,Mn,En,Tn,or))?!1:(ar.crossVectors(jt,Jt),t=[ar.x,ar.y,ar.z],Hr(t,Mn,En,Tn,or))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Lt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Lt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ht[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ht[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ht[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ht[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ht[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ht[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ht[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ht[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ht),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ht=[new N,new N,new N,new N,new N,new N,new N,new N],Lt=new N,ir=new er,Mn=new N,En=new N,Tn=new N,jt=new N,Jt=new N,cn=new N,Hn=new N,or=new N,ar=new N,fn=new N;function Hr(r,e,t,n,i){for(let o=0,a=r.length-3;o<=a;o+=3){fn.fromArray(r,o);const s=i.x*Math.abs(fn.x)+i.y*Math.abs(fn.y)+i.z*Math.abs(fn.z),c=e.dot(fn),l=t.dot(fn),h=n.dot(fn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>s)return!1}return!0}const ma=new er,kn=new N,kr=new N;class _i{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):ma.setFromPoints(e).getCenter(n);let i=0;for(let o=0,a=e.length;o<a;o++)i=Math.max(i,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;kn.subVectors(e,this.center);const t=kn.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(kn,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(kn.copy(e.center).add(kr)),this.expandByPoint(kn.copy(e.center).sub(kr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const kt=new N,Wr=new N,sr=new N,Qt=new N,Xr=new N,lr=new N,qr=new N;class ga{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,kt)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=kt.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(kt.copy(this.origin).addScaledVector(this.direction,t),kt.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Wr.copy(e).add(t).multiplyScalar(.5),sr.copy(t).sub(e).normalize(),Qt.copy(this.origin).sub(Wr);const o=e.distanceTo(t)*.5,a=-this.direction.dot(sr),s=Qt.dot(this.direction),c=-Qt.dot(sr),l=Qt.lengthSq(),h=Math.abs(1-a*a);let u,d,m,x;if(h>0)if(u=a*c-s,d=a*s-c,x=o*h,u>=0)if(d>=-x)if(d<=x){const y=1/h;u*=y,d*=y,m=u*(u+a*d+2*s)+d*(a*u+d+2*c)+l}else d=o,u=Math.max(0,-(a*d+s)),m=-u*u+d*(d+2*c)+l;else d=-o,u=Math.max(0,-(a*d+s)),m=-u*u+d*(d+2*c)+l;else d<=-x?(u=Math.max(0,-(-a*o+s)),d=u>0?-o:Math.min(Math.max(-o,-c),o),m=-u*u+d*(d+2*c)+l):d<=x?(u=0,d=Math.min(Math.max(-o,-c),o),m=d*(d+2*c)+l):(u=Math.max(0,-(a*o+s)),d=u>0?o:Math.min(Math.max(-o,-c),o),m=-u*u+d*(d+2*c)+l);else d=a>0?-o:o,u=Math.max(0,-(a*d+s)),m=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Wr).addScaledVector(sr,d),m}intersectSphere(e,t){kt.subVectors(e.center,this.origin);const n=kt.dot(this.direction),i=kt.dot(kt)-n*n,o=e.radius*e.radius;if(i>o)return null;const a=Math.sqrt(o-i),s=n-a,c=n+a;return c<0?null:s<0?this.at(c,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,o,a,s,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(o=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(o=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||o>i||((o>n||isNaN(n))&&(n=o),(a<i||isNaN(i))&&(i=a),u>=0?(s=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(s=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||s>i)||((s>n||n!==n)&&(n=s),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,kt)!==null}intersectTriangle(e,t,n,i,o){Xr.subVectors(t,e),lr.subVectors(n,e),qr.crossVectors(Xr,lr);let a=this.direction.dot(qr),s;if(a>0){if(i)return null;s=1}else if(a<0)s=-1,a=-a;else return null;Qt.subVectors(this.origin,e);const c=s*this.direction.dot(lr.crossVectors(Qt,lr));if(c<0)return null;const l=s*this.direction.dot(Xr.cross(Qt));if(l<0||c+l>a)return null;const h=-s*Qt.dot(qr);return h<0?null:this.at(h/a,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class st{constructor(e,t,n,i,o,a,s,c,l,h,u,d,m,x,y,p){st.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,o,a,s,c,l,h,u,d,m,x,y,p)}set(e,t,n,i,o,a,s,c,l,h,u,d,m,x,y,p){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=o,f[5]=a,f[9]=s,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=m,f[7]=x,f[11]=y,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new st().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/An.setFromMatrixColumn(e,0).length(),o=1/An.setFromMatrixColumn(e,1).length(),a=1/An.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,o=e.z,a=Math.cos(n),s=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(o),u=Math.sin(o);if(e.order==="XYZ"){const d=a*h,m=a*u,x=s*h,y=s*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=m+x*l,t[5]=d-y*l,t[9]=-s*c,t[2]=y-d*l,t[6]=x+m*l,t[10]=a*c}else if(e.order==="YXZ"){const d=c*h,m=c*u,x=l*h,y=l*u;t[0]=d+y*s,t[4]=x*s-m,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-s,t[2]=m*s-x,t[6]=y+d*s,t[10]=a*c}else if(e.order==="ZXY"){const d=c*h,m=c*u,x=l*h,y=l*u;t[0]=d-y*s,t[4]=-a*u,t[8]=x+m*s,t[1]=m+x*s,t[5]=a*h,t[9]=y-d*s,t[2]=-a*l,t[6]=s,t[10]=a*c}else if(e.order==="ZYX"){const d=a*h,m=a*u,x=s*h,y=s*u;t[0]=c*h,t[4]=x*l-m,t[8]=d*l+y,t[1]=c*u,t[5]=y*l+d,t[9]=m*l-x,t[2]=-l,t[6]=s*c,t[10]=a*c}else if(e.order==="YZX"){const d=a*c,m=a*l,x=s*c,y=s*l;t[0]=c*h,t[4]=y-d*u,t[8]=x*u+m,t[1]=u,t[5]=a*h,t[9]=-s*h,t[2]=-l*h,t[6]=m*u+x,t[10]=d-y*u}else if(e.order==="XZY"){const d=a*c,m=a*l,x=s*c,y=s*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+y,t[5]=a*h,t[9]=m*u-x,t[2]=x*u-m,t[6]=s*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xa,e,_a)}lookAt(e,t,n){const i=this.elements;return Mt.subVectors(e,t),Mt.lengthSq()===0&&(Mt.z=1),Mt.normalize(),en.crossVectors(n,Mt),en.lengthSq()===0&&(Math.abs(n.z)===1?Mt.x+=1e-4:Mt.z+=1e-4,Mt.normalize(),en.crossVectors(n,Mt)),en.normalize(),cr.crossVectors(Mt,en),i[0]=en.x,i[4]=cr.x,i[8]=Mt.x,i[1]=en.y,i[5]=cr.y,i[9]=Mt.y,i[2]=en.z,i[6]=cr.z,i[10]=Mt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,o=this.elements,a=n[0],s=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],m=n[13],x=n[2],y=n[6],p=n[10],f=n[14],A=n[3],T=n[7],M=n[11],P=n[15],R=i[0],w=i[4],F=i[8],S=i[12],v=i[1],D=i[5],z=i[9],H=i[13],X=i[2],K=i[6],W=i[10],te=i[14],G=i[3],oe=i[7],ce=i[11],Me=i[15];return o[0]=a*R+s*v+c*X+l*G,o[4]=a*w+s*D+c*K+l*oe,o[8]=a*F+s*z+c*W+l*ce,o[12]=a*S+s*H+c*te+l*Me,o[1]=h*R+u*v+d*X+m*G,o[5]=h*w+u*D+d*K+m*oe,o[9]=h*F+u*z+d*W+m*ce,o[13]=h*S+u*H+d*te+m*Me,o[2]=x*R+y*v+p*X+f*G,o[6]=x*w+y*D+p*K+f*oe,o[10]=x*F+y*z+p*W+f*ce,o[14]=x*S+y*H+p*te+f*Me,o[3]=A*R+T*v+M*X+P*G,o[7]=A*w+T*D+M*K+P*oe,o[11]=A*F+T*z+M*W+P*ce,o[15]=A*S+T*H+M*te+P*Me,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],o=e[12],a=e[1],s=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],m=e[14],x=e[3],y=e[7],p=e[11],f=e[15];return x*(+o*c*u-i*l*u-o*s*d+n*l*d+i*s*m-n*c*m)+y*(+t*c*m-t*l*d+o*a*d-i*a*m+i*l*h-o*c*h)+p*(+t*l*u-t*s*m-o*a*u+n*a*m+o*s*h-n*l*h)+f*(-i*s*h-t*c*u+t*s*d+i*a*u-n*a*d+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],o=e[3],a=e[4],s=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],m=e[11],x=e[12],y=e[13],p=e[14],f=e[15],A=u*p*l-y*d*l+y*c*m-s*p*m-u*c*f+s*d*f,T=x*d*l-h*p*l-x*c*m+a*p*m+h*c*f-a*d*f,M=h*y*l-x*u*l+x*s*m-a*y*m-h*s*f+a*u*f,P=x*u*c-h*y*c-x*s*d+a*y*d+h*s*p-a*u*p,R=t*A+n*T+i*M+o*P;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/R;return e[0]=A*w,e[1]=(y*d*o-u*p*o-y*i*m+n*p*m+u*i*f-n*d*f)*w,e[2]=(s*p*o-y*c*o+y*i*l-n*p*l-s*i*f+n*c*f)*w,e[3]=(u*c*o-s*d*o-u*i*l+n*d*l+s*i*m-n*c*m)*w,e[4]=T*w,e[5]=(h*p*o-x*d*o+x*i*m-t*p*m-h*i*f+t*d*f)*w,e[6]=(x*c*o-a*p*o-x*i*l+t*p*l+a*i*f-t*c*f)*w,e[7]=(a*d*o-h*c*o+h*i*l-t*d*l-a*i*m+t*c*m)*w,e[8]=M*w,e[9]=(x*u*o-h*y*o-x*n*m+t*y*m+h*n*f-t*u*f)*w,e[10]=(a*y*o-x*s*o+x*n*l-t*y*l-a*n*f+t*s*f)*w,e[11]=(h*s*o-a*u*o-h*n*l+t*u*l+a*n*m-t*s*m)*w,e[12]=P*w,e[13]=(h*y*i-x*u*i+x*n*d-t*y*d-h*n*p+t*u*p)*w,e[14]=(x*s*i-a*y*i-x*n*c+t*y*c+a*n*p-t*s*p)*w,e[15]=(a*u*i-h*s*i+h*n*c-t*u*c-a*n*d+t*s*d)*w,this}scale(e){const t=this.elements,n=e.x,i=e.y,o=e.z;return t[0]*=n,t[4]*=i,t[8]*=o,t[1]*=n,t[5]*=i,t[9]*=o,t[2]*=n,t[6]*=i,t[10]*=o,t[3]*=n,t[7]*=i,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),o=1-n,a=e.x,s=e.y,c=e.z,l=o*a,h=o*s;return this.set(l*a+n,l*s-i*c,l*c+i*s,0,l*s+i*c,h*s+n,h*c-i*a,0,l*c-i*s,h*c+i*a,o*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,o,a){return this.set(1,n,o,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,o=t._x,a=t._y,s=t._z,c=t._w,l=o+o,h=a+a,u=s+s,d=o*l,m=o*h,x=o*u,y=a*h,p=a*u,f=s*u,A=c*l,T=c*h,M=c*u,P=n.x,R=n.y,w=n.z;return i[0]=(1-(y+f))*P,i[1]=(m+M)*P,i[2]=(x-T)*P,i[3]=0,i[4]=(m-M)*R,i[5]=(1-(d+f))*R,i[6]=(p+A)*R,i[7]=0,i[8]=(x+T)*w,i[9]=(p-A)*w,i[10]=(1-(d+y))*w,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let o=An.set(i[0],i[1],i[2]).length();const a=An.set(i[4],i[5],i[6]).length(),s=An.set(i[8],i[9],i[10]).length();this.determinant()<0&&(o=-o),e.x=i[12],e.y=i[13],e.z=i[14],Ut.copy(this);const l=1/o,h=1/a,u=1/s;return Ut.elements[0]*=l,Ut.elements[1]*=l,Ut.elements[2]*=l,Ut.elements[4]*=h,Ut.elements[5]*=h,Ut.elements[6]*=h,Ut.elements[8]*=u,Ut.elements[9]*=u,Ut.elements[10]*=u,t.setFromRotationMatrix(Ut),n.x=o,n.y=a,n.z=s,this}makePerspective(e,t,n,i,o,a,s=2e3,c=!1){const l=this.elements,h=2*o/(t-e),u=2*o/(n-i),d=(t+e)/(t-e),m=(n+i)/(n-i);let x,y;if(c)x=o/(a-o),y=a*o/(a-o);else if(s===2e3)x=-(a+o)/(a-o),y=-2*a*o/(a-o);else if(s===2001)x=-a/(a-o),y=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,o,a,s=2e3,c=!1){const l=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),m=-(n+i)/(n-i);let x,y;if(c)x=1/(a-o),y=a/(a-o);else if(s===2e3)x=-2/(a-o),y=-(a+o)/(a-o);else if(s===2001)x=-1/(a-o),y=-o/(a-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=x,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const An=new N,Ut=new st,xa=new N(0,0,0),_a=new N(1,1,1),en=new N,cr=new N,Mt=new N,Bi=new st,zi=new Qn;class $t{constructor(e=0,t=0,n=0,i=$t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,o=i[0],a=i[4],s=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],m=i[10];switch(t){case"XYZ":this._y=Math.asin(Be(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(s,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(Be(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-Be(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Be(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(s,m));break;case"XZY":this._z=Math.asin(-Be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(s,o)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bi.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bi,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zi.setFromEuler(this),this.setFromQuaternion(zi,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$t.DEFAULT_ORDER="XYZ";class Lo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ya=0;const Gi=new N,bn=new Qn,Wt=new st,fr=new N,Wn=new N,va=new N,Sa=new Qn,Vi=new N(1,0,0),Hi=new N(0,1,0),ki=new N(0,0,1),Wi={type:"added"},Ma={type:"removed"},Rn={type:"childadded",child:null},Yr={type:"childremoved",child:null};class Tt extends Bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ya++}),this.uuid=Jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tt.DEFAULT_UP.clone();const e=new N,t=new $t,n=new Qn,i=new N(1,1,1);function o(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new st},normalMatrix:{value:new Ue}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=Tt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bn.setFromAxisAngle(e,t),this.quaternion.multiply(bn),this}rotateOnWorldAxis(e,t){return bn.setFromAxisAngle(e,t),this.quaternion.premultiply(bn),this}rotateX(e){return this.rotateOnAxis(Vi,e)}rotateY(e){return this.rotateOnAxis(Hi,e)}rotateZ(e){return this.rotateOnAxis(ki,e)}translateOnAxis(e,t){return Gi.copy(e).applyQuaternion(this.quaternion),this.position.add(Gi.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vi,e)}translateY(e){return this.translateOnAxis(Hi,e)}translateZ(e){return this.translateOnAxis(ki,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fr.copy(e):fr.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Wn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wt.lookAt(Wn,fr,this.up):Wt.lookAt(fr,Wn,this.up),this.quaternion.setFromRotationMatrix(Wt),i&&(Wt.extractRotation(i.matrixWorld),bn.setFromRotationMatrix(Wt),this.quaternion.premultiply(bn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wi),Rn.child=e,this.dispatchEvent(Rn),Rn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ma),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wi),Rn.child=e,this.dispatchEvent(Rn),Rn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let o=0,a=i.length;o<a;o++)i[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wn,e,va),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wn,Sa,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let o=0,a=i.length;o<a;o++)i[o].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(s=>({...s,boundingBox:s.boundingBox?s.boundingBox.toJSON():void 0,boundingSphere:s.boundingSphere?s.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(s=>({...s})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function o(s,c){return s[c.uuid]===void 0&&(s[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=o(e.geometries,this.geometry);const s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){const c=s.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];o(e.shapes,u)}else o(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const s=[];for(let c=0,l=this.material.length;c<l;c++)s.push(o(e.materials,this.material[c]));i.material=s}else i.material=o(e.materials,this.material);if(this.children.length>0){i.children=[];for(let s=0;s<this.children.length;s++)i.children.push(this.children[s].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let s=0;s<this.animations.length;s++){const c=this.animations[s];i.animations.push(o(e.animations,c))}}if(t){const s=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),m=a(e.animations),x=a(e.nodes);s.length>0&&(n.geometries=s),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=i,n;function a(s){const c=[];for(const l in s){const h=s[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}Tt.DEFAULT_UP=new N(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const It=new N,Xt=new N,Kr=new N,qt=new N,wn=new N,Cn=new N,Xi=new N,Zr=new N,$r=new N,jr=new N,Jr=new ot,Qr=new ot,ei=new ot;class Nt{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),It.subVectors(e,t),i.cross(It);const o=i.lengthSq();return o>0?i.multiplyScalar(1/Math.sqrt(o)):i.set(0,0,0)}static getBarycoord(e,t,n,i,o){It.subVectors(i,t),Xt.subVectors(n,t),Kr.subVectors(e,t);const a=It.dot(It),s=It.dot(Xt),c=It.dot(Kr),l=Xt.dot(Xt),h=Xt.dot(Kr),u=a*l-s*s;if(u===0)return o.set(0,0,0),null;const d=1/u,m=(l*c-s*h)*d,x=(a*h-s*c)*d;return o.set(1-m-x,x,m)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,qt)===null?!1:qt.x>=0&&qt.y>=0&&qt.x+qt.y<=1}static getInterpolation(e,t,n,i,o,a,s,c){return this.getBarycoord(e,t,n,i,qt)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,qt.x),c.addScaledVector(a,qt.y),c.addScaledVector(s,qt.z),c)}static getInterpolatedAttribute(e,t,n,i,o,a){return Jr.setScalar(0),Qr.setScalar(0),ei.setScalar(0),Jr.fromBufferAttribute(e,t),Qr.fromBufferAttribute(e,n),ei.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Jr,o.x),a.addScaledVector(Qr,o.y),a.addScaledVector(ei,o.z),a}static isFrontFacing(e,t,n,i){return It.subVectors(n,t),Xt.subVectors(e,t),It.cross(Xt).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return It.subVectors(this.c,this.b),Xt.subVectors(this.a,this.b),It.cross(Xt).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Nt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Nt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,o){return Nt.getInterpolation(e,this.a,this.b,this.c,t,n,i,o)}containsPoint(e){return Nt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Nt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,o=this.c;let a,s;wn.subVectors(i,n),Cn.subVectors(o,n),Zr.subVectors(e,n);const c=wn.dot(Zr),l=Cn.dot(Zr);if(c<=0&&l<=0)return t.copy(n);$r.subVectors(e,i);const h=wn.dot($r),u=Cn.dot($r);if(h>=0&&u<=h)return t.copy(i);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(wn,a);jr.subVectors(e,o);const m=wn.dot(jr),x=Cn.dot(jr);if(x>=0&&m<=x)return t.copy(o);const y=m*l-c*x;if(y<=0&&l>=0&&x<=0)return s=l/(l-x),t.copy(n).addScaledVector(Cn,s);const p=h*x-m*u;if(p<=0&&u-h>=0&&m-x>=0)return Xi.subVectors(o,i),s=(u-h)/(u-h+(m-x)),t.copy(i).addScaledVector(Xi,s);const f=1/(p+y+d);return a=y*f,s=d*f,t.copy(n).addScaledVector(wn,a).addScaledVector(Cn,s)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Uo={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},tn={h:0,s:0,l:0},ur={h:0,s:0,l:0};function ti(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class Xe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ve.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ve.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ve.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ve.workingColorSpace){if(e=aa(e,1),t=Be(t,0,1),n=Be(n,0,1),t===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+t):n+t-n*t,a=2*n-o;this.r=ti(a,o,e+1/3),this.g=ti(a,o,e),this.b=ti(a,o,e-1/3)}return Ve.colorSpaceToWorking(this,i),this}setStyle(e,t=wt){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const a=i[1],s=i[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=i[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wt){const n=Uo[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Kt(e.r),this.g=Kt(e.g),this.b=Kt(e.b),this}copyLinearToSRGB(e){return this.r=Nn(e.r),this.g=Nn(e.g),this.b=Nn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wt){return Ve.workingToColorSpace(pt.copy(this),e),Math.round(Be(pt.r*255,0,255))*65536+Math.round(Be(pt.g*255,0,255))*256+Math.round(Be(pt.b*255,0,255))}getHexString(e=wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ve.workingColorSpace){Ve.workingToColorSpace(pt.copy(this),t);const n=pt.r,i=pt.g,o=pt.b,a=Math.max(n,i,o),s=Math.min(n,i,o);let c,l;const h=(s+a)/2;if(s===a)c=0,l=0;else{const u=a-s;switch(l=h<=.5?u/(a+s):u/(2-a-s),a){case n:c=(i-o)/u+(i<o?6:0);break;case i:c=(o-n)/u+2;break;case o:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ve.workingColorSpace){return Ve.workingToColorSpace(pt.copy(this),t),e.r=pt.r,e.g=pt.g,e.b=pt.b,e}getStyle(e=wt){Ve.workingToColorSpace(pt.copy(this),e);const t=pt.r,n=pt.g,i=pt.b;return e!==wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(tn),this.setHSL(tn.h+e,tn.s+t,tn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(tn),e.getHSL(ur);const n=Or(tn.h,ur.h,t),i=Or(tn.s,ur.s,t),o=Or(tn.l,ur.l,t);return this.setHSL(n,i,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*i,this.g=o[1]*t+o[4]*n+o[7]*i,this.b=o[2]*t+o[5]*n+o[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const pt=new Xe;Xe.NAMES=Uo;let Ea=0;class Dr extends Bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ea++}),this.uuid=Jn(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(o){const a=[];for(const s in o){const c=o[s];delete c.metadata,a.push(c)}return a}if(t){const o=i(e.textures),a=i(e.images);o.length>0&&(n.textures=o),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let o=0;o!==i;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Io extends Dr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const at=new N,hr=new He;let Ta=0;class Ot{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ta++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,o=this.itemSize;i<o;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)hr.fromBufferAttribute(this,t),hr.applyMatrix3(e),this.setXY(t,hr.x,hr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)at.fromBufferAttribute(this,t),at.applyMatrix3(e),this.setXYZ(t,at.x,at.y,at.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)at.fromBufferAttribute(this,t),at.applyMatrix4(e),this.setXYZ(t,at.x,at.y,at.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)at.fromBufferAttribute(this,t),at.applyNormalMatrix(e),this.setXYZ(t,at.x,at.y,at.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)at.fromBufferAttribute(this,t),at.transformDirection(e),this.setXYZ(t,at.x,at.y,at.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vn(t,this.array)),t}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vn(t,this.array)),t}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vn(t,this.array)),t}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,o){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array),o=_t(o,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}}class Fo extends Ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class No extends Ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class _n extends Ot{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Aa=0;const Rt=new st,ni=new Tt,Pn=new N,Et=new er,Xn=new er,ut=new N;class an extends Bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Aa++}),this.uuid=Jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Po(e)?No:Fo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new Ue().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Rt.makeRotationFromQuaternion(e),this.applyMatrix4(Rt),this}rotateX(e){return Rt.makeRotationX(e),this.applyMatrix4(Rt),this}rotateY(e){return Rt.makeRotationY(e),this.applyMatrix4(Rt),this}rotateZ(e){return Rt.makeRotationZ(e),this.applyMatrix4(Rt),this}translate(e,t,n){return Rt.makeTranslation(e,t,n),this.applyMatrix4(Rt),this}scale(e,t,n){return Rt.makeScale(e,t,n),this.applyMatrix4(Rt),this}lookAt(e){return ni.lookAt(e),ni.updateMatrix(),this.applyMatrix4(ni.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pn).negate(),this.translate(Pn.x,Pn.y,Pn.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,o=e.length;i<o;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _n(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const o=e[i];t.setXYZ(i,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new er);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const o=t[n];Et.setFromBufferAttribute(o),this.morphTargetsRelative?(ut.addVectors(this.boundingBox.min,Et.min),this.boundingBox.expandByPoint(ut),ut.addVectors(this.boundingBox.max,Et.max),this.boundingBox.expandByPoint(ut)):(this.boundingBox.expandByPoint(Et.min),this.boundingBox.expandByPoint(Et.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const n=this.boundingSphere.center;if(Et.setFromBufferAttribute(e),t)for(let o=0,a=t.length;o<a;o++){const s=t[o];Xn.setFromBufferAttribute(s),this.morphTargetsRelative?(ut.addVectors(Et.min,Xn.min),Et.expandByPoint(ut),ut.addVectors(Et.max,Xn.max),Et.expandByPoint(ut)):(Et.expandByPoint(Xn.min),Et.expandByPoint(Xn.max))}Et.getCenter(n);let i=0;for(let o=0,a=e.count;o<a;o++)ut.fromBufferAttribute(e,o),i=Math.max(i,n.distanceToSquared(ut));if(t)for(let o=0,a=t.length;o<a;o++){const s=t[o],c=this.morphTargetsRelative;for(let l=0,h=s.count;l<h;l++)ut.fromBufferAttribute(s,l),c&&(Pn.fromBufferAttribute(e,l),ut.add(Pn)),i=Math.max(i,n.distanceToSquared(ut))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ot(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),s=[],c=[];for(let F=0;F<n.count;F++)s[F]=new N,c[F]=new N;const l=new N,h=new N,u=new N,d=new He,m=new He,x=new He,y=new N,p=new N;function f(F,S,v){l.fromBufferAttribute(n,F),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,v),d.fromBufferAttribute(o,F),m.fromBufferAttribute(o,S),x.fromBufferAttribute(o,v),h.sub(l),u.sub(l),m.sub(d),x.sub(d);const D=1/(m.x*x.y-x.x*m.y);isFinite(D)&&(y.copy(h).multiplyScalar(x.y).addScaledVector(u,-m.y).multiplyScalar(D),p.copy(u).multiplyScalar(m.x).addScaledVector(h,-x.x).multiplyScalar(D),s[F].add(y),s[S].add(y),s[v].add(y),c[F].add(p),c[S].add(p),c[v].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let F=0,S=A.length;F<S;++F){const v=A[F],D=v.start,z=v.count;for(let H=D,X=D+z;H<X;H+=3)f(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const T=new N,M=new N,P=new N,R=new N;function w(F){P.fromBufferAttribute(i,F),R.copy(P);const S=s[F];T.copy(S),T.sub(P.multiplyScalar(P.dot(S))).normalize(),M.crossVectors(R,S);const D=M.dot(c[F])<0?-1:1;a.setXYZW(F,T.x,T.y,T.z,D)}for(let F=0,S=A.length;F<S;++F){const v=A[F],D=v.start,z=v.count;for(let H=D,X=D+z;H<X;H+=3)w(e.getX(H+0)),w(e.getX(H+1)),w(e.getX(H+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);const i=new N,o=new N,a=new N,s=new N,c=new N,l=new N,h=new N,u=new N;if(e)for(let d=0,m=e.count;d<m;d+=3){const x=e.getX(d+0),y=e.getX(d+1),p=e.getX(d+2);i.fromBufferAttribute(t,x),o.fromBufferAttribute(t,y),a.fromBufferAttribute(t,p),h.subVectors(a,o),u.subVectors(i,o),h.cross(u),s.fromBufferAttribute(n,x),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,p),s.add(h),c.add(h),l.add(h),n.setXYZ(x,s.x,s.y,s.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,m=t.count;d<m;d+=3)i.fromBufferAttribute(t,d+0),o.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,o),u.subVectors(i,o),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ut.fromBufferAttribute(e,t),ut.normalize(),e.setXYZ(t,ut.x,ut.y,ut.z)}toNonIndexed(){function e(s,c){const l=s.array,h=s.itemSize,u=s.normalized,d=new l.constructor(c.length*h);let m=0,x=0;for(let y=0,p=c.length;y<p;y++){s.isInterleavedBufferAttribute?m=c[y]*s.data.stride+s.offset:m=c[y]*h;for(let f=0;f<h;f++)d[x++]=l[m++]}return new Ot(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new an,n=this.index.array,i=this.attributes;for(const s in i){const c=i[s],l=e(c,n);t.setAttribute(s,l)}const o=this.morphAttributes;for(const s in o){const c=[],l=o[s];for(let h=0,u=l.length;h<u;h++){const d=l[h],m=e(d,n);c.push(m)}t.morphAttributes[s]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let s=0,c=a.length;s<c;s++){const l=a[s];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const m=l[u];h.push(m.toJSON(e.data))}h.length>0&&(i[c]=h,o=!0)}o&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const s=this.boundingSphere;return s!==null&&(e.data.boundingSphere=s.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(t))}const o=e.morphAttributes;for(const l in o){const h=[],u=o[l];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const s=e.boundingBox;s!==null&&(this.boundingBox=s.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const qi=new st,un=new ga,dr=new _i,Yi=new N,pr=new N,mr=new N,gr=new N,ri=new N,xr=new N,Ki=new N,_r=new N;class Ct extends Tt{constructor(e=new an,t=new Io){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=i.length;o<a;o++){const s=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=o}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,o=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const s=this.morphTargetInfluences;if(o&&s){xr.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const h=s[c],u=o[c];h!==0&&(ri.fromBufferAttribute(u,e),a?xr.addScaledVector(ri,h):xr.addScaledVector(ri.sub(t),h))}t.add(xr)}return t}raycast(e,t){const n=this.geometry,i=this.material,o=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),dr.copy(n.boundingSphere),dr.applyMatrix4(o),un.copy(e.ray).recast(e.near),!(dr.containsPoint(un.origin)===!1&&(un.intersectSphere(dr,Yi)===null||un.origin.distanceToSquared(Yi)>(e.far-e.near)**2))&&(qi.copy(o).invert(),un.copy(e.ray).applyMatrix4(qi),!(n.boundingBox!==null&&un.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,un)))}_computeIntersections(e,t,n){let i;const o=this.geometry,a=this.material,s=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,d=o.groups,m=o.drawRange;if(s!==null)if(Array.isArray(a))for(let x=0,y=d.length;x<y;x++){const p=d[x],f=a[p.materialIndex],A=Math.max(p.start,m.start),T=Math.min(s.count,Math.min(p.start+p.count,m.start+m.count));for(let M=A,P=T;M<P;M+=3){const R=s.getX(M),w=s.getX(M+1),F=s.getX(M+2);i=yr(this,f,e,n,l,h,u,R,w,F),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const x=Math.max(0,m.start),y=Math.min(s.count,m.start+m.count);for(let p=x,f=y;p<f;p+=3){const A=s.getX(p),T=s.getX(p+1),M=s.getX(p+2);i=yr(this,a,e,n,l,h,u,A,T,M),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,y=d.length;x<y;x++){const p=d[x],f=a[p.materialIndex],A=Math.max(p.start,m.start),T=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let M=A,P=T;M<P;M+=3){const R=M,w=M+1,F=M+2;i=yr(this,f,e,n,l,h,u,R,w,F),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const x=Math.max(0,m.start),y=Math.min(c.count,m.start+m.count);for(let p=x,f=y;p<f;p+=3){const A=p,T=p+1,M=p+2;i=yr(this,a,e,n,l,h,u,A,T,M),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}}function ba(r,e,t,n,i,o,a,s){let c;if(e.side===1?c=n.intersectTriangle(a,o,i,!0,s):c=n.intersectTriangle(i,o,a,e.side===0,s),c===null)return null;_r.copy(s),_r.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(_r);return l<t.near||l>t.far?null:{distance:l,point:_r.clone(),object:r}}function yr(r,e,t,n,i,o,a,s,c,l){r.getVertexPosition(s,pr),r.getVertexPosition(c,mr),r.getVertexPosition(l,gr);const h=ba(r,e,t,n,pr,mr,gr,Ki);if(h){const u=new N;Nt.getBarycoord(Ki,pr,mr,gr,u),i&&(h.uv=Nt.getInterpolatedAttribute(i,s,c,l,u,new He)),o&&(h.uv1=Nt.getInterpolatedAttribute(o,s,c,l,u,new He)),a&&(h.normal=Nt.getInterpolatedAttribute(a,s,c,l,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:s,b:c,c:l,normal:new N,materialIndex:0};Nt.getNormal(pr,mr,gr,d.normal),h.face=d,h.barycoord=u}return h}class tr extends an{constructor(e=1,t=1,n=1,i=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:o,depthSegments:a};const s=this;i=Math.floor(i),o=Math.floor(o),a=Math.floor(a);const c=[],l=[],h=[],u=[];let d=0,m=0;x("z","y","x",-1,-1,n,t,e,a,o,0),x("z","y","x",1,-1,n,t,-e,a,o,1),x("x","z","y",1,1,e,n,t,i,a,2),x("x","z","y",1,-1,e,n,-t,i,a,3),x("x","y","z",1,-1,e,t,n,i,o,4),x("x","y","z",-1,-1,e,t,-n,i,o,5),this.setIndex(c),this.setAttribute("position",new _n(l,3)),this.setAttribute("normal",new _n(h,3)),this.setAttribute("uv",new _n(u,2));function x(y,p,f,A,T,M,P,R,w,F,S){const v=M/w,D=P/F,z=M/2,H=P/2,X=R/2,K=w+1,W=F+1;let te=0,G=0;const oe=new N;for(let ce=0;ce<W;ce++){const Me=ce*D-H;for(let Ne=0;Ne<K;Ne++){const Ze=Ne*v-z;oe[y]=Ze*A,oe[p]=Me*T,oe[f]=X,l.push(oe.x,oe.y,oe.z),oe[y]=0,oe[p]=0,oe[f]=R>0?1:-1,h.push(oe.x,oe.y,oe.z),u.push(Ne/w),u.push(1-ce/F),te+=1}}for(let ce=0;ce<F;ce++)for(let Me=0;Me<w;Me++){const Ne=d+Me+K*ce,Ze=d+Me+K*(ce+1),Je=d+(Me+1)+K*(ce+1),ke=d+(Me+1)+K*ce;c.push(Ne,Ze,ke),c.push(Ze,Je,ke),G+=6}s.addGroup(m,G,S),m+=G,d+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function On(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function gt(r){const e={};for(let t=0;t<r.length;t++){const n=On(r[t]);for(const i in n)e[i]=n[i]}return e}function Ra(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Oo(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ve.workingColorSpace}const wa={clone:On,merge:gt};var Ca=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pa=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pt extends Dr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ca,this.fragmentShader=Pa,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=On(e.uniforms),this.uniformsGroups=Ra(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class yi extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const nn=new N,Zi=new He,$i=new He;class Ft extends yi{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=di*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Nr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return di*2*Math.atan(Math.tan(Nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){nn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(nn.x,nn.y).multiplyScalar(-e/nn.z),nn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(nn.x,nn.y).multiplyScalar(-e/nn.z)}getViewSize(e,t){return this.getViewBounds(e,Zi,$i),t.subVectors($i,Zi)}setViewOffset(e,t,n,i,o,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Nr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,o=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;o+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const s=this.filmOffset;s!==0&&(o+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Dn=-90,Ln=1;class Da extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ft(Dn,Ln,e,t);i.layers=this.layers,this.add(i);const o=new Ft(Dn,Ln,e,t);o.layers=this.layers,this.add(o);const a=new Ft(Dn,Ln,e,t);a.layers=this.layers,this.add(a);const s=new Ft(Dn,Ln,e,t);s.layers=this.layers,this.add(s);const c=new Ft(Dn,Ln,e,t);c.layers=this.layers,this.add(c);const l=new Ft(Dn,Ln,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,o,a,s,c]=t;for(const l of t)this.remove(l);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,a,s,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,o),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,s),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,m),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class Bo extends yt{constructor(e=[],t=301,n,i,o,a,s,c,l,h){super(e,t,n,i,o,a,s,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class La extends on{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Bo(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new tr(5,5,5),o=new Pt({name:"CubemapFromEquirect",uniforms:On(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});o.uniforms.tEquirect.value=t;const a=new Ct(i,o),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=1006),new Da(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const o=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(o)}}class qn extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ua={type:"move"};class ii{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,o=null,a=null;const s=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const y of e.hand.values()){const p=t.getJointPose(y,n),f=this._getHandJoint(l,y);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,x=.005;l.inputState.pinching&&d>m+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=m-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));s!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&o!==null&&(i=o),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(Ua)))}return s!==null&&(s.visible=i!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new qn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Ia extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $t,this.environmentIntensity=1,this.environmentRotation=new $t,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class oi extends Ot{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ai=new N,Fa=new N,Na=new Ue;class mn{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=ai.subVectors(n,t).cross(Fa.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(ai),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/i;return o<0||o>1?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Na.getNormalMatrix(e),i=this.coplanarPoint(ai).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const hn=new _i,Oa=new He(.5,.5),vr=new N;class zo{constructor(e=new mn,t=new mn,n=new mn,i=new mn,o=new mn,a=new mn){this.planes=[e,t,n,i,o,a]}set(e,t,n,i,o,a){const s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(n),s[3].copy(i),s[4].copy(o),s[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){const i=this.planes,o=e.elements,a=o[0],s=o[1],c=o[2],l=o[3],h=o[4],u=o[5],d=o[6],m=o[7],x=o[8],y=o[9],p=o[10],f=o[11],A=o[12],T=o[13],M=o[14],P=o[15];if(i[0].setComponents(l-a,m-h,f-x,P-A).normalize(),i[1].setComponents(l+a,m+h,f+x,P+A).normalize(),i[2].setComponents(l+s,m+u,f+y,P+T).normalize(),i[3].setComponents(l-s,m-u,f-y,P-T).normalize(),n)i[4].setComponents(c,d,p,M).normalize(),i[5].setComponents(l-c,m-d,f-p,P-M).normalize();else if(i[4].setComponents(l-c,m-d,f-p,P-M).normalize(),t===2e3)i[5].setComponents(l+c,m+d,f+p,P+M).normalize();else if(t===2001)i[5].setComponents(c,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hn)}intersectsSprite(e){hn.center.set(0,0,0);const t=Oa.distanceTo(e.center);return hn.radius=.7071067811865476+t,hn.applyMatrix4(e.matrixWorld),this.intersectsSphere(hn)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(vr.x=i.normal.x>0?e.max.x:e.min.x,vr.y=i.normal.y>0?e.max.y:e.min.y,vr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(vr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Go extends yt{constructor(e,t,n=1014,i,o,a,s=1003,c=1003,l,h=1026,u=1){if(h!==1026&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,i,o,a,s,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Vo extends yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Yt extends an{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const o=e/2,a=t/2,s=Math.floor(n),c=Math.floor(i),l=s+1,h=c+1,u=e/s,d=t/c,m=[],x=[],y=[],p=[];for(let f=0;f<h;f++){const A=f*d-a;for(let T=0;T<l;T++){const M=T*u-o;x.push(M,-A,0),y.push(0,0,1),p.push(T/s),p.push(1-f/c)}}for(let f=0;f<c;f++)for(let A=0;A<s;A++){const T=A+l*f,M=A+l*(f+1),P=A+1+l*(f+1),R=A+1+l*f;m.push(T,M,R),m.push(M,P,R)}this.setIndex(m),this.setAttribute("position",new _n(x,3)),this.setAttribute("normal",new _n(y,3)),this.setAttribute("uv",new _n(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yt(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ba extends Dr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class za extends Dr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Ho extends yi{constructor(e=-1,t=1,n=1,i=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let o=n-e,a=n+e,s=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,a=o+l*this.view.width,s-=h*this.view.offsetY,c=s-h*this.view.height}this.projectionMatrix.makeOrthographic(o,a,s,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Ga extends an{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class Va extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function ji(r,e,t,n){const i=Ha(n);switch(t){case 1021:return r*e;case 1028:return r*e/i.components*i.byteLength;case 1029:return r*e/i.components*i.byteLength;case 1030:return r*e*2/i.components*i.byteLength;case 1031:return r*e*2/i.components*i.byteLength;case 1022:return r*e*3/i.components*i.byteLength;case 1023:return r*e*4/i.components*i.byteLength;case 1033:return r*e*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(r,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(r,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 37496:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(r/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(r/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ha(r){switch(r){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function ko(){let r=null,e=!1,t=null,n=null;function i(o,a){t(o,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){r=o}}}function ka(r){const e=new WeakMap;function t(s,c){const l=s.array,h=s.usage,u=l.byteLength,d=r.createBuffer();r.bindBuffer(c,d),r.bufferData(c,l,h),s.onUploadCallback();let m;if(l instanceof Float32Array)m=r.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=r.HALF_FLOAT;else if(l instanceof Uint16Array)s.isFloat16BufferAttribute?m=r.HALF_FLOAT:m=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=r.SHORT;else if(l instanceof Uint32Array)m=r.UNSIGNED_INT;else if(l instanceof Int32Array)m=r.INT;else if(l instanceof Int8Array)m=r.BYTE;else if(l instanceof Uint8Array)m=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:s.version,size:u}}function n(s,c,l){const h=c.array,u=c.updateRanges;if(r.bindBuffer(l,s),u.length===0)r.bufferSubData(l,0,h);else{u.sort((m,x)=>m.start-x.start);let d=0;for(let m=1;m<u.length;m++){const x=u[d],y=u[m];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++d,u[d]=y)}u.length=d+1;for(let m=0,x=u.length;m<x;m++){const y=u[m];r.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(s){return s.isInterleavedBufferAttribute&&(s=s.data),e.get(s)}function o(s){s.isInterleavedBufferAttribute&&(s=s.data);const c=e.get(s);c&&(r.deleteBuffer(c.buffer),e.delete(s))}function a(s,c){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const h=e.get(s);(!h||h.version<s.version)&&e.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const l=e.get(s);if(l===void 0)e.set(s,t(s,c));else if(l.version<s.version){if(l.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,s,c),l.version=s.version}}return{get:i,remove:o,update:a}}var Wa=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xa=`#ifdef USE_ALPHAHASH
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
#endif`,qa=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ya=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ka=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Za=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$a=`#ifdef USE_AOMAP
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
#endif`,ja=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ja=`#ifdef USE_BATCHING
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
#endif`,Qa=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,es=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ts=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ns=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rs=`#ifdef USE_IRIDESCENCE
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
#endif`,is=`#ifdef USE_BUMPMAP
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
#endif`,os=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,as=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ss=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ls=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cs=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fs=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,us=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hs=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ds=`#define PI 3.141592653589793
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
} // validated`,ps=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ms=`vec3 transformedNormal = objectNormal;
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
#endif`,gs=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xs=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_s=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ys=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vs="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ss=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ms=`#ifdef USE_ENVMAP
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
#endif`,Es=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ts=`#ifdef USE_ENVMAP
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
#endif`,As=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bs=`#ifdef USE_ENVMAP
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
#endif`,Rs=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ws=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cs=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ps=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ds=`#ifdef USE_GRADIENTMAP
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
}`,Ls=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Us=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Is=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fs=`uniform bool receiveShadow;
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
#endif`,Ns=`#ifdef USE_ENVMAP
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
#endif`,Os=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bs=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zs=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gs=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vs=`PhysicalMaterial material;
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
#endif`,Hs=`struct PhysicalMaterial {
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
}`,ks=`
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
#endif`,Ws=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xs=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qs=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ys=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ks=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zs=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$s=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,js=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Js=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qs=`#if defined( USE_POINTS_UV )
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
#endif`,e0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,t0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,i0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o0=`#ifdef USE_MORPHTARGETS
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
#endif`,a0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,l0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,c0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,h0=`#ifdef USE_NORMALMAP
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
#endif`,d0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,p0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,m0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,y0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,S0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,M0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,E0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,w0=`float getShadowMask() {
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
}`,C0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,P0=`#ifdef USE_SKINNING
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
#endif`,D0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L0=`#ifdef USE_SKINNING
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
#endif`,U0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,I0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,N0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,O0=`#ifdef USE_TRANSMISSION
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
#endif`,B0=`#ifdef USE_TRANSMISSION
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
#endif`,z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const k0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,W0=`uniform sampler2D t2D;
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
}`,X0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z0=`#include <common>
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
}`,$0=`#if DEPTH_PACKING == 3200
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
}`,j0=`#define DISTANCE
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
}`,J0=`#define DISTANCE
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
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,el=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tl=`uniform float scale;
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
}`,nl=`uniform vec3 diffuse;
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
}`,rl=`#include <common>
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
}`,il=`uniform vec3 diffuse;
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
}`,ol=`#define LAMBERT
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
}`,al=`#define LAMBERT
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
}`,sl=`#define MATCAP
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
}`,ll=`#define MATCAP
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
}`,cl=`#define NORMAL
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
}`,fl=`#define NORMAL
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
}`,ul=`#define PHONG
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
}`,hl=`#define PHONG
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
}`,dl=`#define STANDARD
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
}`,pl=`#define STANDARD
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
}`,ml=`#define TOON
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
}`,gl=`#define TOON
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
}`,xl=`uniform float size;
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
}`,_l=`uniform vec3 diffuse;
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
}`,yl=`#include <common>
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
}`,vl=`uniform vec3 color;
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
}`,Sl=`uniform float rotation;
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
}`,Ml=`uniform vec3 diffuse;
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
}`,Fe={alphahash_fragment:Wa,alphahash_pars_fragment:Xa,alphamap_fragment:qa,alphamap_pars_fragment:Ya,alphatest_fragment:Ka,alphatest_pars_fragment:Za,aomap_fragment:$a,aomap_pars_fragment:ja,batching_pars_vertex:Ja,batching_vertex:Qa,begin_vertex:es,beginnormal_vertex:ts,bsdfs:ns,iridescence_fragment:rs,bumpmap_pars_fragment:is,clipping_planes_fragment:os,clipping_planes_pars_fragment:as,clipping_planes_pars_vertex:ss,clipping_planes_vertex:ls,color_fragment:cs,color_pars_fragment:fs,color_pars_vertex:us,color_vertex:hs,common:ds,cube_uv_reflection_fragment:ps,defaultnormal_vertex:ms,displacementmap_pars_vertex:gs,displacementmap_vertex:xs,emissivemap_fragment:_s,emissivemap_pars_fragment:ys,colorspace_fragment:vs,colorspace_pars_fragment:Ss,envmap_fragment:Ms,envmap_common_pars_fragment:Es,envmap_pars_fragment:Ts,envmap_pars_vertex:As,envmap_physical_pars_fragment:Ns,envmap_vertex:bs,fog_vertex:Rs,fog_pars_vertex:ws,fog_fragment:Cs,fog_pars_fragment:Ps,gradientmap_pars_fragment:Ds,lightmap_pars_fragment:Ls,lights_lambert_fragment:Us,lights_lambert_pars_fragment:Is,lights_pars_begin:Fs,lights_toon_fragment:Os,lights_toon_pars_fragment:Bs,lights_phong_fragment:zs,lights_phong_pars_fragment:Gs,lights_physical_fragment:Vs,lights_physical_pars_fragment:Hs,lights_fragment_begin:ks,lights_fragment_maps:Ws,lights_fragment_end:Xs,logdepthbuf_fragment:qs,logdepthbuf_pars_fragment:Ys,logdepthbuf_pars_vertex:Ks,logdepthbuf_vertex:Zs,map_fragment:$s,map_pars_fragment:js,map_particle_fragment:Js,map_particle_pars_fragment:Qs,metalnessmap_fragment:e0,metalnessmap_pars_fragment:t0,morphinstance_vertex:n0,morphcolor_vertex:r0,morphnormal_vertex:i0,morphtarget_pars_vertex:o0,morphtarget_vertex:a0,normal_fragment_begin:s0,normal_fragment_maps:l0,normal_pars_fragment:c0,normal_pars_vertex:f0,normal_vertex:u0,normalmap_pars_fragment:h0,clearcoat_normal_fragment_begin:d0,clearcoat_normal_fragment_maps:p0,clearcoat_pars_fragment:m0,iridescence_pars_fragment:g0,opaque_fragment:x0,packing:_0,premultiplied_alpha_fragment:y0,project_vertex:v0,dithering_fragment:S0,dithering_pars_fragment:M0,roughnessmap_fragment:E0,roughnessmap_pars_fragment:T0,shadowmap_pars_fragment:A0,shadowmap_pars_vertex:b0,shadowmap_vertex:R0,shadowmask_pars_fragment:w0,skinbase_vertex:C0,skinning_pars_vertex:P0,skinning_vertex:D0,skinnormal_vertex:L0,specularmap_fragment:U0,specularmap_pars_fragment:I0,tonemapping_fragment:F0,tonemapping_pars_fragment:N0,transmission_fragment:O0,transmission_pars_fragment:B0,uv_pars_fragment:z0,uv_pars_vertex:G0,uv_vertex:V0,worldpos_vertex:H0,background_vert:k0,background_frag:W0,backgroundCube_vert:X0,backgroundCube_frag:q0,cube_vert:Y0,cube_frag:K0,depth_vert:Z0,depth_frag:$0,distanceRGBA_vert:j0,distanceRGBA_frag:J0,equirect_vert:Q0,equirect_frag:el,linedashed_vert:tl,linedashed_frag:nl,meshbasic_vert:rl,meshbasic_frag:il,meshlambert_vert:ol,meshlambert_frag:al,meshmatcap_vert:sl,meshmatcap_frag:ll,meshnormal_vert:cl,meshnormal_frag:fl,meshphong_vert:ul,meshphong_frag:hl,meshphysical_vert:dl,meshphysical_frag:pl,meshtoon_vert:ml,meshtoon_frag:gl,points_vert:xl,points_frag:_l,shadow_vert:yl,shadow_frag:vl,sprite_vert:Sl,sprite_frag:Ml},ie={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},Gt={basic:{uniforms:gt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:gt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:gt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:gt([ie.common,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.roughnessmap,ie.metalnessmap,ie.fog,ie.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:gt([ie.common,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.gradientmap,ie.fog,ie.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:gt([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:gt([ie.points,ie.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:gt([ie.common,ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:gt([ie.common,ie.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:gt([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:gt([ie.sprite,ie.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distanceRGBA:{uniforms:gt([ie.common,ie.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distanceRGBA_vert,fragmentShader:Fe.distanceRGBA_frag},shadow:{uniforms:gt([ie.lights,ie.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};Gt.physical={uniforms:gt([Gt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};const Sr={r:0,b:0,g:0},dn=new $t,El=new st;function Tl(r,e,t,n,i,o,a){const s=new Xe(0);let c=o===!0?0:1,l,h,u=null,d=0,m=null;function x(T){let M=T.isScene===!0?T.background:null;return M&&M.isTexture&&(M=(T.backgroundBlurriness>0?t:e).get(M)),M}function y(T){let M=!1;const P=x(T);P===null?f(s,c):P&&P.isColor&&(f(P,1),M=!0);const R=r.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function p(T,M){const P=x(M);P&&(P.isCubeTexture||P.mapping===306)?(h===void 0&&(h=new Ct(new tr(1,1,1),new Pt({name:"BackgroundCubeMaterial",uniforms:On(Gt.backgroundCube.uniforms),vertexShader:Gt.backgroundCube.vertexShader,fragmentShader:Gt.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,w,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),dn.copy(M.backgroundRotation),dn.x*=-1,dn.y*=-1,dn.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(dn.y*=-1,dn.z*=-1),h.material.uniforms.envMap.value=P,h.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(El.makeRotationFromEuler(dn)),h.material.toneMapped=Ve.getTransfer(P.colorSpace)!==Ye,(u!==P||d!==P.version||m!==r.toneMapping)&&(h.material.needsUpdate=!0,u=P,d=P.version,m=r.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):P&&P.isTexture&&(l===void 0&&(l=new Ct(new Yt(2,2),new Pt({name:"BackgroundMaterial",uniforms:On(Gt.background.uniforms),vertexShader:Gt.background.vertexShader,fragmentShader:Gt.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=P,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Ve.getTransfer(P.colorSpace)!==Ye,P.matrixAutoUpdate===!0&&P.updateMatrix(),l.material.uniforms.uvTransform.value.copy(P.matrix),(u!==P||d!==P.version||m!==r.toneMapping)&&(l.material.needsUpdate=!0,u=P,d=P.version,m=r.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function f(T,M){T.getRGB(Sr,Oo(r)),n.buffers.color.setClear(Sr.r,Sr.g,Sr.b,M,a)}function A(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(T,M=1){s.set(T),c=M,f(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,f(s,c)},render:y,addToRenderList:p,dispose:A}}function Al(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null);let o=i,a=!1;function s(v,D,z,H,X){let K=!1;const W=u(H,z,D);o!==W&&(o=W,l(o.object)),K=m(v,H,z,X),K&&x(v,H,z,X),X!==null&&e.update(X,r.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,M(v,D,z,H),X!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function c(){return r.createVertexArray()}function l(v){return r.bindVertexArray(v)}function h(v){return r.deleteVertexArray(v)}function u(v,D,z){const H=z.wireframe===!0;let X=n[v.id];X===void 0&&(X={},n[v.id]=X);let K=X[D.id];K===void 0&&(K={},X[D.id]=K);let W=K[H];return W===void 0&&(W=d(c()),K[H]=W),W}function d(v){const D=[],z=[],H=[];for(let X=0;X<t;X++)D[X]=0,z[X]=0,H[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:z,attributeDivisors:H,object:v,attributes:{},index:null}}function m(v,D,z,H){const X=o.attributes,K=D.attributes;let W=0;const te=z.getAttributes();for(const G in te)if(te[G].location>=0){const ce=X[G];let Me=K[G];if(Me===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(Me=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(Me=v.instanceColor)),ce===void 0||ce.attribute!==Me||Me&&ce.data!==Me.data)return!0;W++}return o.attributesNum!==W||o.index!==H}function x(v,D,z,H){const X={},K=D.attributes;let W=0;const te=z.getAttributes();for(const G in te)if(te[G].location>=0){let ce=K[G];ce===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(ce=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(ce=v.instanceColor));const Me={};Me.attribute=ce,ce&&ce.data&&(Me.data=ce.data),X[G]=Me,W++}o.attributes=X,o.attributesNum=W,o.index=H}function y(){const v=o.newAttributes;for(let D=0,z=v.length;D<z;D++)v[D]=0}function p(v){f(v,0)}function f(v,D){const z=o.newAttributes,H=o.enabledAttributes,X=o.attributeDivisors;z[v]=1,H[v]===0&&(r.enableVertexAttribArray(v),H[v]=1),X[v]!==D&&(r.vertexAttribDivisor(v,D),X[v]=D)}function A(){const v=o.newAttributes,D=o.enabledAttributes;for(let z=0,H=D.length;z<H;z++)D[z]!==v[z]&&(r.disableVertexAttribArray(z),D[z]=0)}function T(v,D,z,H,X,K,W){W===!0?r.vertexAttribIPointer(v,D,z,X,K):r.vertexAttribPointer(v,D,z,H,X,K)}function M(v,D,z,H){y();const X=H.attributes,K=z.getAttributes(),W=D.defaultAttributeValues;for(const te in K){const G=K[te];if(G.location>=0){let oe=X[te];if(oe===void 0&&(te==="instanceMatrix"&&v.instanceMatrix&&(oe=v.instanceMatrix),te==="instanceColor"&&v.instanceColor&&(oe=v.instanceColor)),oe!==void 0){const ce=oe.normalized,Me=oe.itemSize,Ne=e.get(oe);if(Ne===void 0)continue;const Ze=Ne.buffer,Je=Ne.type,ke=Ne.bytesPerElement,q=Je===r.INT||Je===r.UNSIGNED_INT||oe.gpuType===1013;if(oe.isInterleavedBufferAttribute){const $=oe.data,he=$.stride,Ce=oe.offset;if($.isInstancedInterleavedBuffer){for(let Se=0;Se<G.locationSize;Se++)f(G.location+Se,$.meshPerAttribute);v.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Se=0;Se<G.locationSize;Se++)p(G.location+Se);r.bindBuffer(r.ARRAY_BUFFER,Ze);for(let Se=0;Se<G.locationSize;Se++)T(G.location+Se,Me/G.locationSize,Je,ce,he*ke,(Ce+Me/G.locationSize*Se)*ke,q)}else{if(oe.isInstancedBufferAttribute){for(let $=0;$<G.locationSize;$++)f(G.location+$,oe.meshPerAttribute);v.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let $=0;$<G.locationSize;$++)p(G.location+$);r.bindBuffer(r.ARRAY_BUFFER,Ze);for(let $=0;$<G.locationSize;$++)T(G.location+$,Me/G.locationSize,Je,ce,Me*ke,Me/G.locationSize*$*ke,q)}}else if(W!==void 0){const ce=W[te];if(ce!==void 0)switch(ce.length){case 2:r.vertexAttrib2fv(G.location,ce);break;case 3:r.vertexAttrib3fv(G.location,ce);break;case 4:r.vertexAttrib4fv(G.location,ce);break;default:r.vertexAttrib1fv(G.location,ce)}}}}A()}function P(){F();for(const v in n){const D=n[v];for(const z in D){const H=D[z];for(const X in H)h(H[X].object),delete H[X];delete D[z]}delete n[v]}}function R(v){if(n[v.id]===void 0)return;const D=n[v.id];for(const z in D){const H=D[z];for(const X in H)h(H[X].object),delete H[X];delete D[z]}delete n[v.id]}function w(v){for(const D in n){const z=n[D];if(z[v.id]===void 0)continue;const H=z[v.id];for(const X in H)h(H[X].object),delete H[X];delete z[v.id]}}function F(){S(),a=!0,o!==i&&(o=i,l(o.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:F,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:R,releaseStatesOfProgram:w,initAttributes:y,enableAttribute:p,disableUnusedAttributes:A}}function bl(r,e,t){let n;function i(l){n=l}function o(l,h){r.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(r.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function s(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x];t.update(m,n,1)}function c(l,h,u,d){if(u===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<l.length;x++)a(l[x],h[x],d[x]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let x=0;for(let y=0;y<u;y++)x+=h[y]*d[y];t.update(x,n,1)}}this.setMode=i,this.render=o,this.renderInstances=a,this.renderMultiDraw=s,this.renderMultiDrawInstances=c}function Rl(r,e,t,n){let i;function o(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(w){return!(w!==1023&&n.convert(w)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(w){const F=w===1016&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==1009&&n.convert(w)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==1015&&!F)}function c(w){if(w==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),f=r.getParameter(r.MAX_VERTEX_ATTRIBS),A=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),T=r.getParameter(r.MAX_VARYING_VECTORS),M=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),P=x>0,R=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:A,maxVaryings:T,maxFragmentUniforms:M,vertexTextures:P,maxSamples:R}}function wl(r){const e=this;let t=null,n=0,i=!1,o=!1;const a=new mn,s=new Ue,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const m=u.length!==0||d||n!==0||i;return i=d,n=u.length,m},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,m){const x=u.clippingPlanes,y=u.clipIntersection,p=u.clipShadows,f=r.get(u);if(!i||x===null||x.length===0||o&&!p)o?h(null):l();else{const A=o?0:n,T=A*4;let M=f.clippingState||null;c.value=M,M=h(x,d,T,m);for(let P=0;P!==T;++P)M[P]=t[P];f.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,m,x){const y=u!==null?u.length:0;let p=null;if(y!==0){if(p=c.value,x!==!0||p===null){const f=m+y*4,A=d.matrixWorldInverse;s.getNormalMatrix(A),(p===null||p.length<f)&&(p=new Float32Array(f));for(let T=0,M=m;T!==y;++T,M+=4)a.copy(u[T]).applyMatrix4(A,s),a.normal.toArray(p,M),p[M+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}function Cl(r){let e=new WeakMap;function t(a,s){return s===303?a.mapping=301:s===304&&(a.mapping=302),a}function n(a){if(a&&a.isTexture){const s=a.mapping;if(s===303||s===304)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new La(c.height);return l.fromEquirectangularTexture(r,a),e.set(a,l),a.addEventListener("dispose",i),t(l.texture,a.mapping)}else return null}}return a}function i(a){const s=a.target;s.removeEventListener("dispose",i);const c=e.get(s);c!==void 0&&(e.delete(s),c.dispose())}function o(){e=new WeakMap}return{get:n,dispose:o}}const In=4,Ji=[.125,.215,.35,.446,.526,.582],xn=20,si=new Ho,Qi=new Xe;let li=null,ci=0,fi=0,ui=!1;const gn=(1+Math.sqrt(5))/2,Un=1/gn,eo=[new N(-gn,Un,0),new N(gn,Un,0),new N(-Un,0,gn),new N(Un,0,gn),new N(0,gn,-Un),new N(0,gn,Un),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Pl=new N;class to{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,o={}){const{size:a=256,position:s=Pl}=o;li=this._renderer.getRenderTarget(),ci=this._renderer.getActiveCubeFace(),fi=this._renderer.getActiveMipmapLevel(),ui=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,s),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=io(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ro(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(li,ci,fi),this._renderer.xr.enabled=ui,e.scissorTest=!1,Mr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),li=this._renderer.getRenderTarget(),ci=this._renderer.getActiveCubeFace(),fi=this._renderer.getActiveMipmapLevel(),ui=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:yn,depthBuffer:!1},i=no(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=no(e,t,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Dl(o)),this._blurMaterial=Ll(o,e,t)}return i}_compileMaterial(e){const t=new Ct(this._lodPlanes[0],e);this._renderer.compile(t,si)}_sceneToCubeUV(e,t,n,i,o){const c=new Ft(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,m=u.toneMapping;u.getClearColor(Qi),u.toneMapping=0,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const y=new Io({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),p=new Ct(new tr,y);let f=!1;const A=e.background;A?A.isColor&&(y.color.copy(A),e.background=null,f=!0):(y.color.copy(Qi),f=!0);for(let T=0;T<6;T++){const M=T%3;M===0?(c.up.set(0,l[T],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x+h[T],o.y,o.z)):M===1?(c.up.set(0,0,l[T]),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y+h[T],o.z)):(c.up.set(0,l[T],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y,o.z+h[T]));const P=this._cubeSize;Mr(i,M*P,T>2?P:0,P,P),u.setRenderTarget(i),f&&u.render(p,c),u.render(e,c)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=m,u.autoClear=d,e.background=A}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===301||e.mapping===302;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=io()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ro());const o=i?this._cubemapMaterial:this._equirectMaterial,a=new Ct(this._lodPlanes[0],o),s=o.uniforms;s.envMap.value=e;const c=this._cubeSize;Mr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,si)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let o=1;o<i;o++){const a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),s=eo[(i-o-1)%eo.length];this._blur(e,o-1,o,a,s)}t.autoClear=n}_blur(e,t,n,i,o){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",o),this._halfBlur(a,e,n,n,i,"longitudinal",o)}_halfBlur(e,t,n,i,o,a,s){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ct(this._lodPlanes[i],l),d=l.uniforms,m=this._sizeLods[n]-1,x=isFinite(o)?Math.PI/(2*m):2*Math.PI/(2*xn-1),y=o/x,p=isFinite(o)?1+Math.floor(h*y):xn;p>xn&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${xn}`);const f=[];let A=0;for(let w=0;w<xn;++w){const F=w/y,S=Math.exp(-F*F/2);f.push(S),w===0?A+=S:w<p&&(A+=2*S)}for(let w=0;w<f.length;w++)f[w]=f[w]/A;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=f,d.latitudinal.value=a==="latitudinal",s&&(d.poleAxis.value=s);const{_lodMax:T}=this;d.dTheta.value=x,d.mipInt.value=T-n;const M=this._sizeLods[i],P=3*M*(i>T-In?i-T+In:0),R=4*(this._cubeSize-M);Mr(t,P,R,3*M,2*M),c.setRenderTarget(t),c.render(u,si)}}function Dl(r){const e=[],t=[],n=[];let i=r;const o=r-In+1+Ji.length;for(let a=0;a<o;a++){const s=Math.pow(2,i);t.push(s);let c=1/s;a>r-In?c=Ji[a-r+In-1]:a===0&&(c=0),n.push(c);const l=1/(s-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,x=6,y=3,p=2,f=1,A=new Float32Array(y*x*m),T=new Float32Array(p*x*m),M=new Float32Array(f*x*m);for(let R=0;R<m;R++){const w=R%3*2/3-1,F=R>2?0:-1,S=[w,F,0,w+2/3,F,0,w+2/3,F+1,0,w,F,0,w+2/3,F+1,0,w,F+1,0];A.set(S,y*x*R),T.set(d,p*x*R);const v=[R,R,R,R,R,R];M.set(v,f*x*R)}const P=new an;P.setAttribute("position",new Ot(A,y)),P.setAttribute("uv",new Ot(T,p)),P.setAttribute("faceIndex",new Ot(M,f)),e.push(P),i>In&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function no(r,e,t){const n=new on(r,e,t);return n.texture.mapping=306,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Mr(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Ll(r,e,t){const n=new Float32Array(xn),i=new N(0,1,0);return new Pt({name:"SphericalGaussianBlur",defines:{n:xn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:vi(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function ro(){return new Pt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vi(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function io(){return new Pt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vi(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function vi(){return`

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
	`}function Ul(r){let e=new WeakMap,t=null;function n(s){if(s&&s.isTexture){const c=s.mapping,l=c===303||c===304,h=c===301||c===302;if(l||h){let u=e.get(s);const d=u!==void 0?u.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==d)return t===null&&(t=new to(r)),u=l?t.fromEquirectangular(s,u):t.fromCubemap(s,u),u.texture.pmremVersion=s.pmremVersion,e.set(s,u),u.texture;if(u!==void 0)return u.texture;{const m=s.image;return l&&m&&m.height>0||h&&m&&i(m)?(t===null&&(t=new to(r)),u=l?t.fromEquirectangular(s):t.fromCubemap(s),u.texture.pmremVersion=s.pmremVersion,e.set(s,u),s.addEventListener("dispose",o),u.texture):null}}}return s}function i(s){let c=0;const l=6;for(let h=0;h<l;h++)s[h]!==void 0&&c++;return c===l}function o(s){const c=s.target;c.removeEventListener("dispose",o);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Il(r){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&$n("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Fl(r,e,t,n){const i={},o=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",a),delete i[d.id];const m=o.get(d);m&&(e.remove(m),o.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function s(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function c(u){const d=u.attributes;for(const m in d)e.update(d[m],r.ARRAY_BUFFER)}function l(u){const d=[],m=u.index,x=u.attributes.position;let y=0;if(m!==null){const A=m.array;y=m.version;for(let T=0,M=A.length;T<M;T+=3){const P=A[T+0],R=A[T+1],w=A[T+2];d.push(P,R,R,w,w,P)}}else if(x!==void 0){const A=x.array;y=x.version;for(let T=0,M=A.length/3-1;T<M;T+=3){const P=T+0,R=T+1,w=T+2;d.push(P,R,R,w,w,P)}}else return;const p=new(Po(d)?No:Fo)(d,1);p.version=y;const f=o.get(u);f&&e.remove(f),o.set(u,p)}function h(u){const d=o.get(u);if(d){const m=u.index;m!==null&&d.version<m.version&&l(u)}else l(u);return o.get(u)}return{get:s,update:c,getWireframeAttribute:h}}function Nl(r,e,t){let n;function i(d){n=d}let o,a;function s(d){o=d.type,a=d.bytesPerElement}function c(d,m){r.drawElements(n,m,o,d*a),t.update(m,n,1)}function l(d,m,x){x!==0&&(r.drawElementsInstanced(n,m,o,d*a,x),t.update(m,n,x))}function h(d,m,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,o,d,0,x);let p=0;for(let f=0;f<x;f++)p+=m[f];t.update(p,n,1)}function u(d,m,x,y){if(x===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<d.length;f++)l(d[f]/a,m[f],y[f]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,o,d,0,y,0,x);let f=0;for(let A=0;A<x;A++)f+=m[A]*y[A];t.update(f,n,1)}}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ol(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,a,s){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=s*(o/3);break;case r.LINES:t.lines+=s*(o/2);break;case r.LINE_STRIP:t.lines+=s*(o-1);break;case r.LINE_LOOP:t.lines+=s*o;break;case r.POINTS:t.points+=s*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Bl(r,e,t){const n=new WeakMap,i=new ot;function o(a,s,c){const l=a.morphTargetInfluences,h=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(s);if(d===void 0||d.count!==u){let S=function(){w.dispose(),n.delete(s),s.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();const m=s.morphAttributes.position!==void 0,x=s.morphAttributes.normal!==void 0,y=s.morphAttributes.color!==void 0,p=s.morphAttributes.position||[],f=s.morphAttributes.normal||[],A=s.morphAttributes.color||[];let T=0;m===!0&&(T=1),x===!0&&(T=2),y===!0&&(T=3);let M=s.attributes.position.count*T,P=1;M>e.maxTextureSize&&(P=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const R=new Float32Array(M*P*4*u),w=new Do(R,M,P,u);w.type=1015,w.needsUpdate=!0;const F=T*4;for(let v=0;v<u;v++){const D=p[v],z=f[v],H=A[v],X=M*P*4*v;for(let K=0;K<D.count;K++){const W=K*F;m===!0&&(i.fromBufferAttribute(D,K),R[X+W+0]=i.x,R[X+W+1]=i.y,R[X+W+2]=i.z,R[X+W+3]=0),x===!0&&(i.fromBufferAttribute(z,K),R[X+W+4]=i.x,R[X+W+5]=i.y,R[X+W+6]=i.z,R[X+W+7]=0),y===!0&&(i.fromBufferAttribute(H,K),R[X+W+8]=i.x,R[X+W+9]=i.y,R[X+W+10]=i.z,R[X+W+11]=H.itemSize===4?i.w:1)}}d={count:u,texture:w,size:new He(M,P)},n.set(s,d),s.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let m=0;for(let y=0;y<l.length;y++)m+=l[y];const x=s.morphTargetsRelative?1:1-m;c.getUniforms().setValue(r,"morphTargetBaseInfluence",x),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:o}}function zl(r,e,t,n){let i=new WeakMap;function o(c){const l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",s)===!1&&c.addEventListener("dispose",s),i.get(c)!==l&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function a(){i=new WeakMap}function s(c){const l=c.target;l.removeEventListener("dispose",s),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:o,dispose:a}}const Wo=new yt,oo=new Go(1,1),Xo=new Do,qo=new pa,Yo=new Bo,ao=[],so=[],lo=new Float32Array(16),co=new Float32Array(9),fo=new Float32Array(4);function zn(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let o=ao[i];if(o===void 0&&(o=new Float32Array(i),ao[i]=o),e!==0){n.toArray(o,0);for(let a=1,s=0;a!==e;++a)s+=t,r[a].toArray(o,s)}return o}function lt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function ct(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Lr(r,e){let t=so[e];t===void 0&&(t=new Int32Array(e),so[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Gl(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Vl(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(lt(t,e))return;r.uniform2fv(this.addr,e),ct(t,e)}}function Hl(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(lt(t,e))return;r.uniform3fv(this.addr,e),ct(t,e)}}function kl(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(lt(t,e))return;r.uniform4fv(this.addr,e),ct(t,e)}}function Wl(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(lt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),ct(t,e)}else{if(lt(t,n))return;fo.set(n),r.uniformMatrix2fv(this.addr,!1,fo),ct(t,n)}}function Xl(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(lt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),ct(t,e)}else{if(lt(t,n))return;co.set(n),r.uniformMatrix3fv(this.addr,!1,co),ct(t,n)}}function ql(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(lt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),ct(t,e)}else{if(lt(t,n))return;lo.set(n),r.uniformMatrix4fv(this.addr,!1,lo),ct(t,n)}}function Yl(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Kl(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(lt(t,e))return;r.uniform2iv(this.addr,e),ct(t,e)}}function Zl(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(lt(t,e))return;r.uniform3iv(this.addr,e),ct(t,e)}}function $l(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(lt(t,e))return;r.uniform4iv(this.addr,e),ct(t,e)}}function jl(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Jl(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(lt(t,e))return;r.uniform2uiv(this.addr,e),ct(t,e)}}function Ql(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(lt(t,e))return;r.uniform3uiv(this.addr,e),ct(t,e)}}function ec(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(lt(t,e))return;r.uniform4uiv(this.addr,e),ct(t,e)}}function tc(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let o;this.type===r.SAMPLER_2D_SHADOW?(oo.compareFunction=515,o=oo):o=Wo,t.setTexture2D(e||o,i)}function nc(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||qo,i)}function rc(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Yo,i)}function ic(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Xo,i)}function oc(r){switch(r){case 5126:return Gl;case 35664:return Vl;case 35665:return Hl;case 35666:return kl;case 35674:return Wl;case 35675:return Xl;case 35676:return ql;case 5124:case 35670:return Yl;case 35667:case 35671:return Kl;case 35668:case 35672:return Zl;case 35669:case 35673:return $l;case 5125:return jl;case 36294:return Jl;case 36295:return Ql;case 36296:return ec;case 35678:case 36198:case 36298:case 36306:case 35682:return tc;case 35679:case 36299:case 36307:return nc;case 35680:case 36300:case 36308:case 36293:return rc;case 36289:case 36303:case 36311:case 36292:return ic}}function ac(r,e){r.uniform1fv(this.addr,e)}function sc(r,e){const t=zn(e,this.size,2);r.uniform2fv(this.addr,t)}function lc(r,e){const t=zn(e,this.size,3);r.uniform3fv(this.addr,t)}function cc(r,e){const t=zn(e,this.size,4);r.uniform4fv(this.addr,t)}function fc(r,e){const t=zn(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function uc(r,e){const t=zn(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function hc(r,e){const t=zn(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function dc(r,e){r.uniform1iv(this.addr,e)}function pc(r,e){r.uniform2iv(this.addr,e)}function mc(r,e){r.uniform3iv(this.addr,e)}function gc(r,e){r.uniform4iv(this.addr,e)}function xc(r,e){r.uniform1uiv(this.addr,e)}function _c(r,e){r.uniform2uiv(this.addr,e)}function yc(r,e){r.uniform3uiv(this.addr,e)}function vc(r,e){r.uniform4uiv(this.addr,e)}function Sc(r,e,t){const n=this.cache,i=e.length,o=Lr(t,i);lt(n,o)||(r.uniform1iv(this.addr,o),ct(n,o));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Wo,o[a])}function Mc(r,e,t){const n=this.cache,i=e.length,o=Lr(t,i);lt(n,o)||(r.uniform1iv(this.addr,o),ct(n,o));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||qo,o[a])}function Ec(r,e,t){const n=this.cache,i=e.length,o=Lr(t,i);lt(n,o)||(r.uniform1iv(this.addr,o),ct(n,o));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Yo,o[a])}function Tc(r,e,t){const n=this.cache,i=e.length,o=Lr(t,i);lt(n,o)||(r.uniform1iv(this.addr,o),ct(n,o));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Xo,o[a])}function Ac(r){switch(r){case 5126:return ac;case 35664:return sc;case 35665:return lc;case 35666:return cc;case 35674:return fc;case 35675:return uc;case 35676:return hc;case 5124:case 35670:return dc;case 35667:case 35671:return pc;case 35668:case 35672:return mc;case 35669:case 35673:return gc;case 5125:return xc;case 36294:return _c;case 36295:return yc;case 36296:return vc;case 35678:case 36198:case 36298:case 36306:case 35682:return Sc;case 35679:case 36299:case 36307:return Mc;case 35680:case 36300:case 36308:case 36293:return Ec;case 36289:case 36303:case 36311:case 36292:return Tc}}class bc{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=oc(t.type)}}class Rc{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ac(t.type)}}class wc{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let o=0,a=i.length;o!==a;++o){const s=i[o];s.setValue(e,t[s.id],n)}}}const hi=/(\w+)(\])?(\[|\.)?/g;function uo(r,e){r.seq.push(e),r.map[e.id]=e}function Cc(r,e,t){const n=r.name,i=n.length;for(hi.lastIndex=0;;){const o=hi.exec(n),a=hi.lastIndex;let s=o[1];const c=o[2]==="]",l=o[3];if(c&&(s=s|0),l===void 0||l==="["&&a+2===i){uo(t,l===void 0?new bc(s,r,e):new Rc(s,r,e));break}else{let u=t.map[s];u===void 0&&(u=new wc(s),uo(t,u)),t=u}}}class br{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const o=e.getActiveUniform(t,i),a=e.getUniformLocation(t,o.name);Cc(o,a,this)}}setValue(e,t,n,i){const o=this.map[t];o!==void 0&&o.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let o=0,a=t.length;o!==a;++o){const s=t[o],c=n[s.id];c.needsUpdate!==!1&&s.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,o=e.length;i!==o;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function ho(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const Pc=37297;let Dc=0;function Lc(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let a=i;a<o;a++){const s=a+1;n.push(`${s===e?">":" "} ${s}: ${t[a]}`)}return n.join(`
`)}const po=new Ue;function Uc(r){Ve._getMatrix(po,Ve.workingColorSpace,r);const e=`mat3( ${po.elements.map(t=>t.toFixed(4))} )`;switch(Ve.getTransfer(r)){case wr:return[e,"LinearTransferOETF"];case Ye:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function mo(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),o=(r.getShaderInfoLog(e)||"").trim();if(n&&o==="")return"";const a=/ERROR: 0:(\d+)/.exec(o);if(a){const s=parseInt(a[1]);return t.toUpperCase()+`

`+o+`

`+Lc(r.getShaderSource(e),s)}else return o}function Ic(r,e){const t=Uc(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Fc(r,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Er=new N;function Nc(){Ve.getLuminanceCoefficients(Er);const r=Er.x.toFixed(4),e=Er.y.toFixed(4),t=Er.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Oc(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yn).join(`
`)}function Bc(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function zc(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const o=r.getActiveAttrib(e,i),a=o.name;let s=1;o.type===r.FLOAT_MAT2&&(s=2),o.type===r.FLOAT_MAT3&&(s=3),o.type===r.FLOAT_MAT4&&(s=4),t[a]={type:o.type,location:r.getAttribLocation(e,a),locationSize:s}}return t}function Yn(r){return r!==""}function go(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xo(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Gc=/^[ \t]*#include +<([\w\d./]+)>/gm;function pi(r){return r.replace(Gc,Hc)}const Vc=new Map;function Hc(r,e){let t=Fe[e];if(t===void 0){const n=Vc.get(e);if(n!==void 0)t=Fe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return pi(t)}const kc=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _o(r){return r.replace(kc,Wc)}function Wc(r,e,t,n){let i="";for(let o=parseInt(e);o<parseInt(t);o++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return i}function yo(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Xc(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===1?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===2?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===3&&(e="SHADOWMAP_TYPE_VSM"),e}function qc(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case 301:case 302:e="ENVMAP_TYPE_CUBE";break;case 306:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Yc(r){let e="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===302&&(e="ENVMAP_MODE_REFRACTION"),e}function Kc(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case 0:e="ENVMAP_BLENDING_MULTIPLY";break;case 1:e="ENVMAP_BLENDING_MIX";break;case 2:e="ENVMAP_BLENDING_ADD";break}return e}function Zc(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function $c(r,e,t,n){const i=r.getContext(),o=t.defines;let a=t.vertexShader,s=t.fragmentShader;const c=Xc(t),l=qc(t),h=Yc(t),u=Kc(t),d=Zc(t),m=Oc(t),x=Bc(o),y=i.createProgram();let p,f,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Yn).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Yn).join(`
`),f.length>0&&(f+=`
`)):(p=[yo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yn).join(`
`),f=[yo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?Fe.tonemapping_pars_fragment:"",t.toneMapping!==0?Fc("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,Ic("linearToOutputTexel",t.outputColorSpace),Nc(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yn).join(`
`)),a=pi(a),a=go(a,t),a=xo(a,t),s=pi(s),s=go(s,t),s=xo(s,t),a=_o(a),s=_o(s),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",t.glslVersion===Ui?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ui?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const T=A+p+a,M=A+f+s,P=ho(i,i.VERTEX_SHADER,T),R=ho(i,i.FRAGMENT_SHADER,M);i.attachShader(y,P),i.attachShader(y,R),t.index0AttributeName!==void 0?i.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(y,0,"position"),i.linkProgram(y);function w(D){if(r.debug.checkShaderErrors){const z=i.getProgramInfoLog(y)||"",H=i.getShaderInfoLog(P)||"",X=i.getShaderInfoLog(R)||"",K=z.trim(),W=H.trim(),te=X.trim();let G=!0,oe=!0;if(i.getProgramParameter(y,i.LINK_STATUS)===!1)if(G=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,y,P,R);else{const ce=mo(i,P,"vertex"),Me=mo(i,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(y,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+K+`
`+ce+`
`+Me)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(W===""||te==="")&&(oe=!1);oe&&(D.diagnostics={runnable:G,programLog:K,vertexShader:{log:W,prefix:p},fragmentShader:{log:te,prefix:f}})}i.deleteShader(P),i.deleteShader(R),F=new br(i,y),S=zc(i,y)}let F;this.getUniforms=function(){return F===void 0&&w(this),F};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(y,Pc)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Dc++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=P,this.fragmentShader=R,this}let jc=0;class Jc{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),o=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Qc(e),t.set(e,n)),n}}class Qc{constructor(e){this.id=jc++,this.code=e,this.usedTimes=0}}function e1(r,e,t,n,i,o,a){const s=new Lo,c=new Jc,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let m=i.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(S){return l.add(S),S===0?"uv":`uv${S}`}function p(S,v,D,z,H){const X=z.fog,K=H.geometry,W=S.isMeshStandardMaterial?z.environment:null,te=(S.isMeshStandardMaterial?t:e).get(S.envMap||W),G=te&&te.mapping===306?te.image.height:null,oe=x[S.type];S.precision!==null&&(m=i.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));const ce=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Me=ce!==void 0?ce.length:0;let Ne=0;K.morphAttributes.position!==void 0&&(Ne=1),K.morphAttributes.normal!==void 0&&(Ne=2),K.morphAttributes.color!==void 0&&(Ne=3);let Ze,Je,ke,q;if(oe){const We=Gt[oe];Ze=We.vertexShader,Je=We.fragmentShader}else Ze=S.vertexShader,Je=S.fragmentShader,c.update(S),ke=c.getVertexShaderID(S),q=c.getFragmentShaderID(S);const $=r.getRenderTarget(),he=r.state.buffers.depth.getReversed(),Ce=H.isInstancedMesh===!0,Se=H.isBatchedMesh===!0,ze=!!S.map,ht=!!S.matcap,b=!!te,Qe=!!S.aoMap,De=!!S.lightMap,Re=!!S.bumpMap,me=!!S.normalMap,et=!!S.displacementMap,ge=!!S.emissiveMap,Ie=!!S.metalnessMap,ft=!!S.roughnessMap,it=S.anisotropy>0,E=S.clearcoat>0,g=S.dispersion>0,I=S.iridescence>0,k=S.sheen>0,Z=S.transmission>0,V=it&&!!S.anisotropyMap,ve=E&&!!S.clearcoatMap,ne=E&&!!S.clearcoatNormalMap,xe=E&&!!S.clearcoatRoughnessMap,_e=I&&!!S.iridescenceMap,Q=I&&!!S.iridescenceThicknessMap,le=k&&!!S.sheenColorMap,be=k&&!!S.sheenRoughnessMap,ye=!!S.specularMap,ae=!!S.specularColorMap,Le=!!S.specularIntensityMap,C=Z&&!!S.transmissionMap,ee=Z&&!!S.thicknessMap,re=!!S.gradientMap,ue=!!S.alphaMap,j=S.alphaTest>0,Y=!!S.alphaHash,pe=!!S.extensions;let Pe=0;S.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Pe=r.toneMapping);const $e={shaderID:oe,shaderType:S.type,shaderName:S.name,vertexShader:Ze,fragmentShader:Je,defines:S.defines,customVertexShaderID:ke,customFragmentShaderID:q,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:Se,batchingColor:Se&&H._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&H.instanceColor!==null,instancingMorph:Ce&&H.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:$===null?r.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:yn,alphaToCoverage:!!S.alphaToCoverage,map:ze,matcap:ht,envMap:b,envMapMode:b&&te.mapping,envMapCubeUVHeight:G,aoMap:Qe,lightMap:De,bumpMap:Re,normalMap:me,displacementMap:d&&et,emissiveMap:ge,normalMapObjectSpace:me&&S.normalMapType===1,normalMapTangentSpace:me&&S.normalMapType===0,metalnessMap:Ie,roughnessMap:ft,anisotropy:it,anisotropyMap:V,clearcoat:E,clearcoatMap:ve,clearcoatNormalMap:ne,clearcoatRoughnessMap:xe,dispersion:g,iridescence:I,iridescenceMap:_e,iridescenceThicknessMap:Q,sheen:k,sheenColorMap:le,sheenRoughnessMap:be,specularMap:ye,specularColorMap:ae,specularIntensityMap:Le,transmission:Z,transmissionMap:C,thicknessMap:ee,gradientMap:re,opaque:S.transparent===!1&&S.blending===1&&S.alphaToCoverage===!1,alphaMap:ue,alphaTest:j,alphaHash:Y,combine:S.combine,mapUv:ze&&y(S.map.channel),aoMapUv:Qe&&y(S.aoMap.channel),lightMapUv:De&&y(S.lightMap.channel),bumpMapUv:Re&&y(S.bumpMap.channel),normalMapUv:me&&y(S.normalMap.channel),displacementMapUv:et&&y(S.displacementMap.channel),emissiveMapUv:ge&&y(S.emissiveMap.channel),metalnessMapUv:Ie&&y(S.metalnessMap.channel),roughnessMapUv:ft&&y(S.roughnessMap.channel),anisotropyMapUv:V&&y(S.anisotropyMap.channel),clearcoatMapUv:ve&&y(S.clearcoatMap.channel),clearcoatNormalMapUv:ne&&y(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&y(S.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&y(S.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&y(S.iridescenceThicknessMap.channel),sheenColorMapUv:le&&y(S.sheenColorMap.channel),sheenRoughnessMapUv:be&&y(S.sheenRoughnessMap.channel),specularMapUv:ye&&y(S.specularMap.channel),specularColorMapUv:ae&&y(S.specularColorMap.channel),specularIntensityMapUv:Le&&y(S.specularIntensityMap.channel),transmissionMapUv:C&&y(S.transmissionMap.channel),thicknessMapUv:ee&&y(S.thicknessMap.channel),alphaMapUv:ue&&y(S.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(me||it),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!K.attributes.uv&&(ze||ue),fog:!!X,useFog:S.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:he,skinning:H.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:Ne,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:r.shadowMap.enabled&&D.length>0,shadowMapType:r.shadowMap.type,toneMapping:Pe,decodeVideoTexture:ze&&S.map.isVideoTexture===!0&&Ve.getTransfer(S.map.colorSpace)===Ye,decodeVideoTextureEmissive:ge&&S.emissiveMap.isVideoTexture===!0&&Ve.getTransfer(S.emissiveMap.colorSpace)===Ye,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===2,flipSided:S.side===1,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:pe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&S.extensions.multiDraw===!0||Se)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function f(S){const v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(const D in S.defines)v.push(D),v.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(A(v,S),T(v,S),v.push(r.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function A(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function T(S,v){s.disableAll(),v.supportsVertexTextures&&s.enable(0),v.instancing&&s.enable(1),v.instancingColor&&s.enable(2),v.instancingMorph&&s.enable(3),v.matcap&&s.enable(4),v.envMap&&s.enable(5),v.normalMapObjectSpace&&s.enable(6),v.normalMapTangentSpace&&s.enable(7),v.clearcoat&&s.enable(8),v.iridescence&&s.enable(9),v.alphaTest&&s.enable(10),v.vertexColors&&s.enable(11),v.vertexAlphas&&s.enable(12),v.vertexUv1s&&s.enable(13),v.vertexUv2s&&s.enable(14),v.vertexUv3s&&s.enable(15),v.vertexTangents&&s.enable(16),v.anisotropy&&s.enable(17),v.alphaHash&&s.enable(18),v.batching&&s.enable(19),v.dispersion&&s.enable(20),v.batchingColor&&s.enable(21),v.gradientMap&&s.enable(22),S.push(s.mask),s.disableAll(),v.fog&&s.enable(0),v.useFog&&s.enable(1),v.flatShading&&s.enable(2),v.logarithmicDepthBuffer&&s.enable(3),v.reversedDepthBuffer&&s.enable(4),v.skinning&&s.enable(5),v.morphTargets&&s.enable(6),v.morphNormals&&s.enable(7),v.morphColors&&s.enable(8),v.premultipliedAlpha&&s.enable(9),v.shadowMapEnabled&&s.enable(10),v.doubleSided&&s.enable(11),v.flipSided&&s.enable(12),v.useDepthPacking&&s.enable(13),v.dithering&&s.enable(14),v.transmission&&s.enable(15),v.sheen&&s.enable(16),v.opaque&&s.enable(17),v.pointsUvs&&s.enable(18),v.decodeVideoTexture&&s.enable(19),v.decodeVideoTextureEmissive&&s.enable(20),v.alphaToCoverage&&s.enable(21),S.push(s.mask)}function M(S){const v=x[S.type];let D;if(v){const z=Gt[v];D=wa.clone(z.uniforms)}else D=S.uniforms;return D}function P(S,v){let D;for(let z=0,H=h.length;z<H;z++){const X=h[z];if(X.cacheKey===v){D=X,++D.usedTimes;break}}return D===void 0&&(D=new $c(r,v,S,o),h.push(D)),D}function R(S){if(--S.usedTimes===0){const v=h.indexOf(S);h[v]=h[h.length-1],h.pop(),S.destroy()}}function w(S){c.remove(S)}function F(){c.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:M,acquireProgram:P,releaseProgram:R,releaseShaderCache:w,programs:h,dispose:F}}function t1(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let s=r.get(a);return s===void 0&&(s={},r.set(a,s)),s}function n(a){r.delete(a)}function i(a,s,c){r.get(a)[s]=c}function o(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:o}}function n1(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function vo(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function So(){const r=[];let e=0;const t=[],n=[],i=[];function o(){e=0,t.length=0,n.length=0,i.length=0}function a(u,d,m,x,y,p){let f=r[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:m,groupOrder:x,renderOrder:u.renderOrder,z:y,group:p},r[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=m,f.groupOrder=x,f.renderOrder=u.renderOrder,f.z=y,f.group=p),e++,f}function s(u,d,m,x,y,p){const f=a(u,d,m,x,y,p);m.transmission>0?n.push(f):m.transparent===!0?i.push(f):t.push(f)}function c(u,d,m,x,y,p){const f=a(u,d,m,x,y,p);m.transmission>0?n.unshift(f):m.transparent===!0?i.unshift(f):t.unshift(f)}function l(u,d){t.length>1&&t.sort(u||n1),n.length>1&&n.sort(d||vo),i.length>1&&i.sort(d||vo)}function h(){for(let u=e,d=r.length;u<d;u++){const m=r[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:o,push:s,unshift:c,finish:h,sort:l}}function r1(){let r=new WeakMap;function e(n,i){const o=r.get(n);let a;return o===void 0?(a=new So,r.set(n,[a])):i>=o.length?(a=new So,o.push(a)):a=o[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function i1(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Xe};break;case"SpotLight":t={position:new N,direction:new N,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new N,halfWidth:new N,halfHeight:new N};break}return r[e.id]=t,t}}}function o1(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let a1=0;function s1(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function l1(r){const e=new i1,t=o1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);const i=new N,o=new st,a=new st;function s(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let m=0,x=0,y=0,p=0,f=0,A=0,T=0,M=0,P=0,R=0,w=0;l.sort(s1);for(let S=0,v=l.length;S<v;S++){const D=l[S],z=D.color,H=D.intensity,X=D.distance,K=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=z.r*H,u+=z.g*H,d+=z.b*H;else if(D.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(D.sh.coefficients[W],H);w++}else if(D.isDirectionalLight){const W=e.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const te=D.shadow,G=t.get(D);G.shadowIntensity=te.intensity,G.shadowBias=te.bias,G.shadowNormalBias=te.normalBias,G.shadowRadius=te.radius,G.shadowMapSize=te.mapSize,n.directionalShadow[m]=G,n.directionalShadowMap[m]=K,n.directionalShadowMatrix[m]=D.shadow.matrix,A++}n.directional[m]=W,m++}else if(D.isSpotLight){const W=e.get(D);W.position.setFromMatrixPosition(D.matrixWorld),W.color.copy(z).multiplyScalar(H),W.distance=X,W.coneCos=Math.cos(D.angle),W.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),W.decay=D.decay,n.spot[y]=W;const te=D.shadow;if(D.map&&(n.spotLightMap[P]=D.map,P++,te.updateMatrices(D),D.castShadow&&R++),n.spotLightMatrix[y]=te.matrix,D.castShadow){const G=t.get(D);G.shadowIntensity=te.intensity,G.shadowBias=te.bias,G.shadowNormalBias=te.normalBias,G.shadowRadius=te.radius,G.shadowMapSize=te.mapSize,n.spotShadow[y]=G,n.spotShadowMap[y]=K,M++}y++}else if(D.isRectAreaLight){const W=e.get(D);W.color.copy(z).multiplyScalar(H),W.halfWidth.set(D.width*.5,0,0),W.halfHeight.set(0,D.height*.5,0),n.rectArea[p]=W,p++}else if(D.isPointLight){const W=e.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),W.distance=D.distance,W.decay=D.decay,D.castShadow){const te=D.shadow,G=t.get(D);G.shadowIntensity=te.intensity,G.shadowBias=te.bias,G.shadowNormalBias=te.normalBias,G.shadowRadius=te.radius,G.shadowMapSize=te.mapSize,G.shadowCameraNear=te.camera.near,G.shadowCameraFar=te.camera.far,n.pointShadow[x]=G,n.pointShadowMap[x]=K,n.pointShadowMatrix[x]=D.shadow.matrix,T++}n.point[x]=W,x++}else if(D.isHemisphereLight){const W=e.get(D);W.skyColor.copy(D.color).multiplyScalar(H),W.groundColor.copy(D.groundColor).multiplyScalar(H),n.hemi[f]=W,f++}}p>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ie.LTC_FLOAT_1,n.rectAreaLTC2=ie.LTC_FLOAT_2):(n.rectAreaLTC1=ie.LTC_HALF_1,n.rectAreaLTC2=ie.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const F=n.hash;(F.directionalLength!==m||F.pointLength!==x||F.spotLength!==y||F.rectAreaLength!==p||F.hemiLength!==f||F.numDirectionalShadows!==A||F.numPointShadows!==T||F.numSpotShadows!==M||F.numSpotMaps!==P||F.numLightProbes!==w)&&(n.directional.length=m,n.spot.length=y,n.rectArea.length=p,n.point.length=x,n.hemi.length=f,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=M+P-R,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=w,F.directionalLength=m,F.pointLength=x,F.spotLength=y,F.rectAreaLength=p,F.hemiLength=f,F.numDirectionalShadows=A,F.numPointShadows=T,F.numSpotShadows=M,F.numSpotMaps=P,F.numLightProbes=w,n.version=a1++)}function c(l,h){let u=0,d=0,m=0,x=0,y=0;const p=h.matrixWorldInverse;for(let f=0,A=l.length;f<A;f++){const T=l[f];if(T.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(p),u++}else if(T.isSpotLight){const M=n.spot[m];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(p),m++}else if(T.isRectAreaLight){const M=n.rectArea[x];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(p),a.identity(),o.copy(T.matrixWorld),o.premultiply(p),a.extractRotation(o),M.halfWidth.set(T.width*.5,0,0),M.halfHeight.set(0,T.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),x++}else if(T.isPointLight){const M=n.point[d];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(p),d++}else if(T.isHemisphereLight){const M=n.hemi[y];M.direction.setFromMatrixPosition(T.matrixWorld),M.direction.transformDirection(p),y++}}}return{setup:s,setupView:c,state:n}}function Mo(r){const e=new l1(r),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function o(h){t.push(h)}function a(h){n.push(h)}function s(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:s,setupLightsView:c,pushLight:o,pushShadow:a}}function c1(r){let e=new WeakMap;function t(i,o=0){const a=e.get(i);let s;return a===void 0?(s=new Mo(r),e.set(i,[s])):o>=a.length?(s=new Mo(r),a.push(s)):s=a[o],s}function n(){e=new WeakMap}return{get:t,dispose:n}}const f1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u1=`uniform sampler2D shadow_pass;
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
}`;function h1(r,e,t){let n=new zo;const i=new He,o=new He,a=new ot,s=new Ba({depthPacking:3201}),c=new za,l={},h=t.maxTextureSize,u={0:1,1:0,2:2},d=new Pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:f1,fragmentShader:u1}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const x=new an;x.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new Ct(x,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let f=this.type;this.render=function(R,w,F){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;const S=r.getRenderTarget(),v=r.getActiveCubeFace(),D=r.getActiveMipmapLevel(),z=r.state;z.setBlending(0),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const H=f!==3&&this.type===3,X=f===3&&this.type!==3;for(let K=0,W=R.length;K<W;K++){const te=R[K],G=te.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const oe=G.getFrameExtents();if(i.multiply(oe),o.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(o.x=Math.floor(h/oe.x),i.x=o.x*oe.x,G.mapSize.x=o.x),i.y>h&&(o.y=Math.floor(h/oe.y),i.y=o.y*oe.y,G.mapSize.y=o.y)),G.map===null||H===!0||X===!0){const Me=this.type!==3?{minFilter:1003,magFilter:1003}:{};G.map!==null&&G.map.dispose(),G.map=new on(i.x,i.y,Me),G.map.texture.name=te.name+".shadowMap",G.camera.updateProjectionMatrix()}r.setRenderTarget(G.map),r.clear();const ce=G.getViewportCount();for(let Me=0;Me<ce;Me++){const Ne=G.getViewport(Me);a.set(o.x*Ne.x,o.y*Ne.y,o.x*Ne.z,o.y*Ne.w),z.viewport(a),G.updateMatrices(te,Me),n=G.getFrustum(),M(w,F,G.camera,te,this.type)}G.isPointLightShadow!==!0&&this.type===3&&A(G,F),G.needsUpdate=!1}f=this.type,p.needsUpdate=!1,r.setRenderTarget(S,v,D)};function A(R,w){const F=e.update(y);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new on(i.x,i.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,r.setRenderTarget(R.mapPass),r.clear(),r.renderBufferDirect(w,null,F,d,y,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,r.setRenderTarget(R.map),r.clear(),r.renderBufferDirect(w,null,F,m,y,null)}function T(R,w,F,S){let v=null;const D=F.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(D!==void 0)v=D;else if(v=F.isPointLight===!0?c:s,r.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const z=v.uuid,H=w.uuid;let X=l[z];X===void 0&&(X={},l[z]=X);let K=X[H];K===void 0&&(K=v.clone(),X[H]=K,w.addEventListener("dispose",P)),v=K}if(v.visible=w.visible,v.wireframe=w.wireframe,S===3?v.side=w.shadowSide!==null?w.shadowSide:w.side:v.side=w.shadowSide!==null?w.shadowSide:u[w.side],v.alphaMap=w.alphaMap,v.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,v.map=w.map,v.clipShadows=w.clipShadows,v.clippingPlanes=w.clippingPlanes,v.clipIntersection=w.clipIntersection,v.displacementMap=w.displacementMap,v.displacementScale=w.displacementScale,v.displacementBias=w.displacementBias,v.wireframeLinewidth=w.wireframeLinewidth,v.linewidth=w.linewidth,F.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const z=r.properties.get(v);z.light=F}return v}function M(R,w,F,S,v){if(R.visible===!1)return;if(R.layers.test(w.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&v===3)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,R.matrixWorld);const H=e.update(R),X=R.material;if(Array.isArray(X)){const K=H.groups;for(let W=0,te=K.length;W<te;W++){const G=K[W],oe=X[G.materialIndex];if(oe&&oe.visible){const ce=T(R,oe,S,v);R.onBeforeShadow(r,R,w,F,H,ce,G),r.renderBufferDirect(F,null,H,ce,R,G),R.onAfterShadow(r,R,w,F,H,ce,G)}}}else if(X.visible){const K=T(R,X,S,v);R.onBeforeShadow(r,R,w,F,H,K,null),r.renderBufferDirect(F,null,H,K,R,null),R.onAfterShadow(r,R,w,F,H,K,null)}}const z=R.children;for(let H=0,X=z.length;H<X;H++)M(z[H],w,F,S,v)}function P(R){R.target.removeEventListener("dispose",P);for(const F in l){const S=l[F],v=R.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}const d1={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function p1(r,e){function t(){let C=!1;const ee=new ot;let re=null;const ue=new ot(0,0,0,0);return{setMask:function(j){re!==j&&!C&&(r.colorMask(j,j,j,j),re=j)},setLocked:function(j){C=j},setClear:function(j,Y,pe,Pe,$e){$e===!0&&(j*=Pe,Y*=Pe,pe*=Pe),ee.set(j,Y,pe,Pe),ue.equals(ee)===!1&&(r.clearColor(j,Y,pe,Pe),ue.copy(ee))},reset:function(){C=!1,re=null,ue.set(-1,0,0,0)}}}function n(){let C=!1,ee=!1,re=null,ue=null,j=null;return{setReversed:function(Y){if(ee!==Y){const pe=e.get("EXT_clip_control");Y?pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.ZERO_TO_ONE_EXT):pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.NEGATIVE_ONE_TO_ONE_EXT),ee=Y;const Pe=j;j=null,this.setClear(Pe)}},getReversed:function(){return ee},setTest:function(Y){Y?$(r.DEPTH_TEST):he(r.DEPTH_TEST)},setMask:function(Y){re!==Y&&!C&&(r.depthMask(Y),re=Y)},setFunc:function(Y){if(ee&&(Y=d1[Y]),ue!==Y){switch(Y){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ue=Y}},setLocked:function(Y){C=Y},setClear:function(Y){j!==Y&&(ee&&(Y=1-Y),r.clearDepth(Y),j=Y)},reset:function(){C=!1,re=null,ue=null,j=null,ee=!1}}}function i(){let C=!1,ee=null,re=null,ue=null,j=null,Y=null,pe=null,Pe=null,$e=null;return{setTest:function(We){C||(We?$(r.STENCIL_TEST):he(r.STENCIL_TEST))},setMask:function(We){ee!==We&&!C&&(r.stencilMask(We),ee=We)},setFunc:function(We,Vt,zt){(re!==We||ue!==Vt||j!==zt)&&(r.stencilFunc(We,Vt,zt),re=We,ue=Vt,j=zt)},setOp:function(We,Vt,zt){(Y!==We||pe!==Vt||Pe!==zt)&&(r.stencilOp(We,Vt,zt),Y=We,pe=Vt,Pe=zt)},setLocked:function(We){C=We},setClear:function(We){$e!==We&&(r.clearStencil(We),$e=We)},reset:function(){C=!1,ee=null,re=null,ue=null,j=null,Y=null,pe=null,Pe=null,$e=null}}}const o=new t,a=new n,s=new i,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,m=[],x=null,y=!1,p=null,f=null,A=null,T=null,M=null,P=null,R=null,w=new Xe(0,0,0),F=0,S=!1,v=null,D=null,z=null,H=null,X=null;const K=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,te=0;const G=r.getParameter(r.VERSION);G.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(G)[1]),W=te>=1):G.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),W=te>=2);let oe=null,ce={};const Me=r.getParameter(r.SCISSOR_BOX),Ne=r.getParameter(r.VIEWPORT),Ze=new ot().fromArray(Me),Je=new ot().fromArray(Ne);function ke(C,ee,re,ue){const j=new Uint8Array(4),Y=r.createTexture();r.bindTexture(C,Y),r.texParameteri(C,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(C,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let pe=0;pe<re;pe++)C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY?r.texImage3D(ee,0,r.RGBA,1,1,ue,0,r.RGBA,r.UNSIGNED_BYTE,j):r.texImage2D(ee+pe,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,j);return Y}const q={};q[r.TEXTURE_2D]=ke(r.TEXTURE_2D,r.TEXTURE_2D,1),q[r.TEXTURE_CUBE_MAP]=ke(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[r.TEXTURE_2D_ARRAY]=ke(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),q[r.TEXTURE_3D]=ke(r.TEXTURE_3D,r.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),s.setClear(0),$(r.DEPTH_TEST),a.setFunc(3),Re(!1),me(1),$(r.CULL_FACE),Qe(0);function $(C){h[C]!==!0&&(r.enable(C),h[C]=!0)}function he(C){h[C]!==!1&&(r.disable(C),h[C]=!1)}function Ce(C,ee){return u[C]!==ee?(r.bindFramebuffer(C,ee),u[C]=ee,C===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=ee),C===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=ee),!0):!1}function Se(C,ee){let re=m,ue=!1;if(C){re=d.get(ee),re===void 0&&(re=[],d.set(ee,re));const j=C.textures;if(re.length!==j.length||re[0]!==r.COLOR_ATTACHMENT0){for(let Y=0,pe=j.length;Y<pe;Y++)re[Y]=r.COLOR_ATTACHMENT0+Y;re.length=j.length,ue=!0}}else re[0]!==r.BACK&&(re[0]=r.BACK,ue=!0);ue&&r.drawBuffers(re)}function ze(C){return x!==C?(r.useProgram(C),x=C,!0):!1}const ht={100:r.FUNC_ADD,101:r.FUNC_SUBTRACT,102:r.FUNC_REVERSE_SUBTRACT};ht[103]=r.MIN,ht[104]=r.MAX;const b={200:r.ZERO,201:r.ONE,202:r.SRC_COLOR,204:r.SRC_ALPHA,210:r.SRC_ALPHA_SATURATE,208:r.DST_COLOR,206:r.DST_ALPHA,203:r.ONE_MINUS_SRC_COLOR,205:r.ONE_MINUS_SRC_ALPHA,209:r.ONE_MINUS_DST_COLOR,207:r.ONE_MINUS_DST_ALPHA,211:r.CONSTANT_COLOR,212:r.ONE_MINUS_CONSTANT_COLOR,213:r.CONSTANT_ALPHA,214:r.ONE_MINUS_CONSTANT_ALPHA};function Qe(C,ee,re,ue,j,Y,pe,Pe,$e,We){if(C===0){y===!0&&(he(r.BLEND),y=!1);return}if(y===!1&&($(r.BLEND),y=!0),C!==5){if(C!==p||We!==S){if((f!==100||M!==100)&&(r.blendEquation(r.FUNC_ADD),f=100,M=100),We)switch(C){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}else switch(C){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case 3:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}A=null,T=null,P=null,R=null,w.set(0,0,0),F=0,p=C,S=We}return}j=j||ee,Y=Y||re,pe=pe||ue,(ee!==f||j!==M)&&(r.blendEquationSeparate(ht[ee],ht[j]),f=ee,M=j),(re!==A||ue!==T||Y!==P||pe!==R)&&(r.blendFuncSeparate(b[re],b[ue],b[Y],b[pe]),A=re,T=ue,P=Y,R=pe),(Pe.equals(w)===!1||$e!==F)&&(r.blendColor(Pe.r,Pe.g,Pe.b,$e),w.copy(Pe),F=$e),p=C,S=!1}function De(C,ee){C.side===2?he(r.CULL_FACE):$(r.CULL_FACE);let re=C.side===1;ee&&(re=!re),Re(re),C.blending===1&&C.transparent===!1?Qe(0):Qe(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),o.setMask(C.colorWrite);const ue=C.stencilWrite;s.setTest(ue),ue&&(s.setMask(C.stencilWriteMask),s.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),s.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),ge(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?$(r.SAMPLE_ALPHA_TO_COVERAGE):he(r.SAMPLE_ALPHA_TO_COVERAGE)}function Re(C){v!==C&&(C?r.frontFace(r.CW):r.frontFace(r.CCW),v=C)}function me(C){C!==0?($(r.CULL_FACE),C!==D&&(C===1?r.cullFace(r.BACK):C===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):he(r.CULL_FACE),D=C}function et(C){C!==z&&(W&&r.lineWidth(C),z=C)}function ge(C,ee,re){C?($(r.POLYGON_OFFSET_FILL),(H!==ee||X!==re)&&(r.polygonOffset(ee,re),H=ee,X=re)):he(r.POLYGON_OFFSET_FILL)}function Ie(C){C?$(r.SCISSOR_TEST):he(r.SCISSOR_TEST)}function ft(C){C===void 0&&(C=r.TEXTURE0+K-1),oe!==C&&(r.activeTexture(C),oe=C)}function it(C,ee,re){re===void 0&&(oe===null?re=r.TEXTURE0+K-1:re=oe);let ue=ce[re];ue===void 0&&(ue={type:void 0,texture:void 0},ce[re]=ue),(ue.type!==C||ue.texture!==ee)&&(oe!==re&&(r.activeTexture(re),oe=re),r.bindTexture(C,ee||q[C]),ue.type=C,ue.texture=ee)}function E(){const C=ce[oe];C!==void 0&&C.type!==void 0&&(r.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function g(){try{r.compressedTexImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function I(){try{r.compressedTexImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function k(){try{r.texSubImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Z(){try{r.texSubImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function V(){try{r.compressedTexSubImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ve(){try{r.compressedTexSubImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ne(){try{r.texStorage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function xe(){try{r.texStorage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function _e(){try{r.texImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Q(){try{r.texImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function le(C){Ze.equals(C)===!1&&(r.scissor(C.x,C.y,C.z,C.w),Ze.copy(C))}function be(C){Je.equals(C)===!1&&(r.viewport(C.x,C.y,C.z,C.w),Je.copy(C))}function ye(C,ee){let re=l.get(ee);re===void 0&&(re=new WeakMap,l.set(ee,re));let ue=re.get(C);ue===void 0&&(ue=r.getUniformBlockIndex(ee,C.name),re.set(C,ue))}function ae(C,ee){const ue=l.get(ee).get(C);c.get(ee)!==ue&&(r.uniformBlockBinding(ee,ue,C.__bindingPointIndex),c.set(ee,ue))}function Le(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},oe=null,ce={},u={},d=new WeakMap,m=[],x=null,y=!1,p=null,f=null,A=null,T=null,M=null,P=null,R=null,w=new Xe(0,0,0),F=0,S=!1,v=null,D=null,z=null,H=null,X=null,Ze.set(0,0,r.canvas.width,r.canvas.height),Je.set(0,0,r.canvas.width,r.canvas.height),o.reset(),a.reset(),s.reset()}return{buffers:{color:o,depth:a,stencil:s},enable:$,disable:he,bindFramebuffer:Ce,drawBuffers:Se,useProgram:ze,setBlending:Qe,setMaterial:De,setFlipSided:Re,setCullFace:me,setLineWidth:et,setPolygonOffset:ge,setScissorTest:Ie,activeTexture:ft,bindTexture:it,unbindTexture:E,compressedTexImage2D:g,compressedTexImage3D:I,texImage2D:_e,texImage3D:Q,updateUBOMapping:ye,uniformBlockBinding:ae,texStorage2D:ne,texStorage3D:xe,texSubImage2D:k,texSubImage3D:Z,compressedTexSubImage2D:V,compressedTexSubImage3D:ve,scissor:le,viewport:be,reset:Le}}function m1(r,e,t,n,i,o,a){const s=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new He,h=new WeakMap;let u;const d=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(E,g){return m?new OffscreenCanvas(E,g):Cr("canvas")}function y(E,g,I){let k=1;const Z=it(E);if((Z.width>I||Z.height>I)&&(k=I/Math.max(Z.width,Z.height)),k<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const V=Math.floor(k*Z.width),ve=Math.floor(k*Z.height);u===void 0&&(u=x(V,ve));const ne=g?x(V,ve):u;return ne.width=V,ne.height=ve,ne.getContext("2d").drawImage(E,0,0,V,ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+V+"x"+ve+")."),ne}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),E;return E}function p(E){return E.generateMipmaps}function f(E){r.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?r.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function T(E,g,I,k,Z=!1){if(E!==null){if(r[E]!==void 0)return r[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let V=g;if(g===r.RED&&(I===r.FLOAT&&(V=r.R32F),I===r.HALF_FLOAT&&(V=r.R16F),I===r.UNSIGNED_BYTE&&(V=r.R8)),g===r.RED_INTEGER&&(I===r.UNSIGNED_BYTE&&(V=r.R8UI),I===r.UNSIGNED_SHORT&&(V=r.R16UI),I===r.UNSIGNED_INT&&(V=r.R32UI),I===r.BYTE&&(V=r.R8I),I===r.SHORT&&(V=r.R16I),I===r.INT&&(V=r.R32I)),g===r.RG&&(I===r.FLOAT&&(V=r.RG32F),I===r.HALF_FLOAT&&(V=r.RG16F),I===r.UNSIGNED_BYTE&&(V=r.RG8)),g===r.RG_INTEGER&&(I===r.UNSIGNED_BYTE&&(V=r.RG8UI),I===r.UNSIGNED_SHORT&&(V=r.RG16UI),I===r.UNSIGNED_INT&&(V=r.RG32UI),I===r.BYTE&&(V=r.RG8I),I===r.SHORT&&(V=r.RG16I),I===r.INT&&(V=r.RG32I)),g===r.RGB_INTEGER&&(I===r.UNSIGNED_BYTE&&(V=r.RGB8UI),I===r.UNSIGNED_SHORT&&(V=r.RGB16UI),I===r.UNSIGNED_INT&&(V=r.RGB32UI),I===r.BYTE&&(V=r.RGB8I),I===r.SHORT&&(V=r.RGB16I),I===r.INT&&(V=r.RGB32I)),g===r.RGBA_INTEGER&&(I===r.UNSIGNED_BYTE&&(V=r.RGBA8UI),I===r.UNSIGNED_SHORT&&(V=r.RGBA16UI),I===r.UNSIGNED_INT&&(V=r.RGBA32UI),I===r.BYTE&&(V=r.RGBA8I),I===r.SHORT&&(V=r.RGBA16I),I===r.INT&&(V=r.RGBA32I)),g===r.RGB&&(I===r.UNSIGNED_INT_5_9_9_9_REV&&(V=r.RGB9_E5),I===r.UNSIGNED_INT_10F_11F_11F_REV&&(V=r.R11F_G11F_B10F)),g===r.RGBA){const ve=Z?wr:Ve.getTransfer(k);I===r.FLOAT&&(V=r.RGBA32F),I===r.HALF_FLOAT&&(V=r.RGBA16F),I===r.UNSIGNED_BYTE&&(V=ve===Ye?r.SRGB8_ALPHA8:r.RGBA8),I===r.UNSIGNED_SHORT_4_4_4_4&&(V=r.RGBA4),I===r.UNSIGNED_SHORT_5_5_5_1&&(V=r.RGB5_A1)}return(V===r.R16F||V===r.R32F||V===r.RG16F||V===r.RG32F||V===r.RGBA16F||V===r.RGBA32F)&&e.get("EXT_color_buffer_float"),V}function M(E,g){let I;return E?g===null||g===1014||g===1020?I=r.DEPTH24_STENCIL8:g===1015?I=r.DEPTH32F_STENCIL8:g===1012&&(I=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===1014||g===1020?I=r.DEPTH_COMPONENT24:g===1015?I=r.DEPTH_COMPONENT32F:g===1012&&(I=r.DEPTH_COMPONENT16),I}function P(E,g){return p(E)===!0||E.isFramebufferTexture&&E.minFilter!==1003&&E.minFilter!==1006?Math.log2(Math.max(g.width,g.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?g.mipmaps.length:1}function R(E){const g=E.target;g.removeEventListener("dispose",R),F(g),g.isVideoTexture&&h.delete(g)}function w(E){const g=E.target;g.removeEventListener("dispose",w),v(g)}function F(E){const g=n.get(E);if(g.__webglInit===void 0)return;const I=E.source,k=d.get(I);if(k){const Z=k[g.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&S(E),Object.keys(k).length===0&&d.delete(I)}n.remove(E)}function S(E){const g=n.get(E);r.deleteTexture(g.__webglTexture);const I=E.source,k=d.get(I);delete k[g.__cacheKey],a.memory.textures--}function v(E){const g=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(g.__webglFramebuffer[k]))for(let Z=0;Z<g.__webglFramebuffer[k].length;Z++)r.deleteFramebuffer(g.__webglFramebuffer[k][Z]);else r.deleteFramebuffer(g.__webglFramebuffer[k]);g.__webglDepthbuffer&&r.deleteRenderbuffer(g.__webglDepthbuffer[k])}else{if(Array.isArray(g.__webglFramebuffer))for(let k=0;k<g.__webglFramebuffer.length;k++)r.deleteFramebuffer(g.__webglFramebuffer[k]);else r.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&r.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&r.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let k=0;k<g.__webglColorRenderbuffer.length;k++)g.__webglColorRenderbuffer[k]&&r.deleteRenderbuffer(g.__webglColorRenderbuffer[k]);g.__webglDepthRenderbuffer&&r.deleteRenderbuffer(g.__webglDepthRenderbuffer)}const I=E.textures;for(let k=0,Z=I.length;k<Z;k++){const V=n.get(I[k]);V.__webglTexture&&(r.deleteTexture(V.__webglTexture),a.memory.textures--),n.remove(I[k])}n.remove(E)}let D=0;function z(){D=0}function H(){const E=D;return E>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),D+=1,E}function X(E){const g=[];return g.push(E.wrapS),g.push(E.wrapT),g.push(E.wrapR||0),g.push(E.magFilter),g.push(E.minFilter),g.push(E.anisotropy),g.push(E.internalFormat),g.push(E.format),g.push(E.type),g.push(E.generateMipmaps),g.push(E.premultiplyAlpha),g.push(E.flipY),g.push(E.unpackAlignment),g.push(E.colorSpace),g.join()}function K(E,g){const I=n.get(E);if(E.isVideoTexture&&Ie(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&I.__version!==E.version){const k=E.image;if(k===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(I,E,g);return}}else E.isExternalTexture&&(I.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,I.__webglTexture,r.TEXTURE0+g)}function W(E,g){const I=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&I.__version!==E.version){q(I,E,g);return}t.bindTexture(r.TEXTURE_2D_ARRAY,I.__webglTexture,r.TEXTURE0+g)}function te(E,g){const I=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&I.__version!==E.version){q(I,E,g);return}t.bindTexture(r.TEXTURE_3D,I.__webglTexture,r.TEXTURE0+g)}function G(E,g){const I=n.get(E);if(E.version>0&&I.__version!==E.version){$(I,E,g);return}t.bindTexture(r.TEXTURE_CUBE_MAP,I.__webglTexture,r.TEXTURE0+g)}const oe={1e3:r.REPEAT,1001:r.CLAMP_TO_EDGE,1002:r.MIRRORED_REPEAT},ce={1003:r.NEAREST,1004:r.NEAREST_MIPMAP_NEAREST,1005:r.NEAREST_MIPMAP_LINEAR,1006:r.LINEAR,1007:r.LINEAR_MIPMAP_NEAREST,1008:r.LINEAR_MIPMAP_LINEAR},Me={512:r.NEVER,519:r.ALWAYS,513:r.LESS,515:r.LEQUAL,514:r.EQUAL,518:r.GEQUAL,516:r.GREATER,517:r.NOTEQUAL};function Ne(E,g){if(g.type===1015&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===1006||g.magFilter===1007||g.magFilter===1005||g.magFilter===1008||g.minFilter===1006||g.minFilter===1007||g.minFilter===1005||g.minFilter===1008)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(E,r.TEXTURE_WRAP_S,oe[g.wrapS]),r.texParameteri(E,r.TEXTURE_WRAP_T,oe[g.wrapT]),(E===r.TEXTURE_3D||E===r.TEXTURE_2D_ARRAY)&&r.texParameteri(E,r.TEXTURE_WRAP_R,oe[g.wrapR]),r.texParameteri(E,r.TEXTURE_MAG_FILTER,ce[g.magFilter]),r.texParameteri(E,r.TEXTURE_MIN_FILTER,ce[g.minFilter]),g.compareFunction&&(r.texParameteri(E,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(E,r.TEXTURE_COMPARE_FUNC,Me[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===1003||g.minFilter!==1005&&g.minFilter!==1008||g.type===1015&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){const I=e.get("EXT_texture_filter_anisotropic");r.texParameterf(E,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,i.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function Ze(E,g){let I=!1;E.__webglInit===void 0&&(E.__webglInit=!0,g.addEventListener("dispose",R));const k=g.source;let Z=d.get(k);Z===void 0&&(Z={},d.set(k,Z));const V=X(g);if(V!==E.__cacheKey){Z[V]===void 0&&(Z[V]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,I=!0),Z[V].usedTimes++;const ve=Z[E.__cacheKey];ve!==void 0&&(Z[E.__cacheKey].usedTimes--,ve.usedTimes===0&&S(g)),E.__cacheKey=V,E.__webglTexture=Z[V].texture}return I}function Je(E,g,I){return Math.floor(Math.floor(E/I)/g)}function ke(E,g,I,k){const V=E.updateRanges;if(V.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,g.width,g.height,I,k,g.data);else{V.sort((Q,le)=>Q.start-le.start);let ve=0;for(let Q=1;Q<V.length;Q++){const le=V[ve],be=V[Q],ye=le.start+le.count,ae=Je(be.start,g.width,4),Le=Je(le.start,g.width,4);be.start<=ye+1&&ae===Le&&Je(be.start+be.count-1,g.width,4)===ae?le.count=Math.max(le.count,be.start+be.count-le.start):(++ve,V[ve]=be)}V.length=ve+1;const ne=r.getParameter(r.UNPACK_ROW_LENGTH),xe=r.getParameter(r.UNPACK_SKIP_PIXELS),_e=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,g.width);for(let Q=0,le=V.length;Q<le;Q++){const be=V[Q],ye=Math.floor(be.start/4),ae=Math.ceil(be.count/4),Le=ye%g.width,C=Math.floor(ye/g.width),ee=ae,re=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Le),r.pixelStorei(r.UNPACK_SKIP_ROWS,C),t.texSubImage2D(r.TEXTURE_2D,0,Le,C,ee,re,I,k,g.data)}E.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,ne),r.pixelStorei(r.UNPACK_SKIP_PIXELS,xe),r.pixelStorei(r.UNPACK_SKIP_ROWS,_e)}}function q(E,g,I){let k=r.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(k=r.TEXTURE_2D_ARRAY),g.isData3DTexture&&(k=r.TEXTURE_3D);const Z=Ze(E,g),V=g.source;t.bindTexture(k,E.__webglTexture,r.TEXTURE0+I);const ve=n.get(V);if(V.version!==ve.__version||Z===!0){t.activeTexture(r.TEXTURE0+I);const ne=Ve.getPrimaries(Ve.workingColorSpace),xe=g.colorSpace===""?null:Ve.getPrimaries(g.colorSpace),_e=g.colorSpace===""||ne===xe?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,g.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,g.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let Q=y(g.image,!1,i.maxTextureSize);Q=ft(g,Q);const le=o.convert(g.format,g.colorSpace),be=o.convert(g.type);let ye=T(g.internalFormat,le,be,g.colorSpace,g.isVideoTexture);Ne(k,g);let ae;const Le=g.mipmaps,C=g.isVideoTexture!==!0,ee=ve.__version===void 0||Z===!0,re=V.dataReady,ue=P(g,Q);if(g.isDepthTexture)ye=M(g.format===1027,g.type),ee&&(C?t.texStorage2D(r.TEXTURE_2D,1,ye,Q.width,Q.height):t.texImage2D(r.TEXTURE_2D,0,ye,Q.width,Q.height,0,le,be,null));else if(g.isDataTexture)if(Le.length>0){C&&ee&&t.texStorage2D(r.TEXTURE_2D,ue,ye,Le[0].width,Le[0].height);for(let j=0,Y=Le.length;j<Y;j++)ae=Le[j],C?re&&t.texSubImage2D(r.TEXTURE_2D,j,0,0,ae.width,ae.height,le,be,ae.data):t.texImage2D(r.TEXTURE_2D,j,ye,ae.width,ae.height,0,le,be,ae.data);g.generateMipmaps=!1}else C?(ee&&t.texStorage2D(r.TEXTURE_2D,ue,ye,Q.width,Q.height),re&&ke(g,Q,le,be)):t.texImage2D(r.TEXTURE_2D,0,ye,Q.width,Q.height,0,le,be,Q.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){C&&ee&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ue,ye,Le[0].width,Le[0].height,Q.depth);for(let j=0,Y=Le.length;j<Y;j++)if(ae=Le[j],g.format!==1023)if(le!==null)if(C){if(re)if(g.layerUpdates.size>0){const pe=ji(ae.width,ae.height,g.format,g.type);for(const Pe of g.layerUpdates){const $e=ae.data.subarray(Pe*pe/ae.data.BYTES_PER_ELEMENT,(Pe+1)*pe/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,j,0,0,Pe,ae.width,ae.height,1,le,$e)}g.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,j,0,0,0,ae.width,ae.height,Q.depth,le,ae.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,j,ye,ae.width,ae.height,Q.depth,0,ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else C?re&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,j,0,0,0,ae.width,ae.height,Q.depth,le,be,ae.data):t.texImage3D(r.TEXTURE_2D_ARRAY,j,ye,ae.width,ae.height,Q.depth,0,le,be,ae.data)}else{C&&ee&&t.texStorage2D(r.TEXTURE_2D,ue,ye,Le[0].width,Le[0].height);for(let j=0,Y=Le.length;j<Y;j++)ae=Le[j],g.format!==1023?le!==null?C?re&&t.compressedTexSubImage2D(r.TEXTURE_2D,j,0,0,ae.width,ae.height,le,ae.data):t.compressedTexImage2D(r.TEXTURE_2D,j,ye,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):C?re&&t.texSubImage2D(r.TEXTURE_2D,j,0,0,ae.width,ae.height,le,be,ae.data):t.texImage2D(r.TEXTURE_2D,j,ye,ae.width,ae.height,0,le,be,ae.data)}else if(g.isDataArrayTexture)if(C){if(ee&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ue,ye,Q.width,Q.height,Q.depth),re)if(g.layerUpdates.size>0){const j=ji(Q.width,Q.height,g.format,g.type);for(const Y of g.layerUpdates){const pe=Q.data.subarray(Y*j/Q.data.BYTES_PER_ELEMENT,(Y+1)*j/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Y,Q.width,Q.height,1,le,be,pe)}g.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,le,be,Q.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,ye,Q.width,Q.height,Q.depth,0,le,be,Q.data);else if(g.isData3DTexture)C?(ee&&t.texStorage3D(r.TEXTURE_3D,ue,ye,Q.width,Q.height,Q.depth),re&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,le,be,Q.data)):t.texImage3D(r.TEXTURE_3D,0,ye,Q.width,Q.height,Q.depth,0,le,be,Q.data);else if(g.isFramebufferTexture){if(ee)if(C)t.texStorage2D(r.TEXTURE_2D,ue,ye,Q.width,Q.height);else{let j=Q.width,Y=Q.height;for(let pe=0;pe<ue;pe++)t.texImage2D(r.TEXTURE_2D,pe,ye,j,Y,0,le,be,null),j>>=1,Y>>=1}}else if(Le.length>0){if(C&&ee){const j=it(Le[0]);t.texStorage2D(r.TEXTURE_2D,ue,ye,j.width,j.height)}for(let j=0,Y=Le.length;j<Y;j++)ae=Le[j],C?re&&t.texSubImage2D(r.TEXTURE_2D,j,0,0,le,be,ae):t.texImage2D(r.TEXTURE_2D,j,ye,le,be,ae);g.generateMipmaps=!1}else if(C){if(ee){const j=it(Q);t.texStorage2D(r.TEXTURE_2D,ue,ye,j.width,j.height)}re&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,le,be,Q)}else t.texImage2D(r.TEXTURE_2D,0,ye,le,be,Q);p(g)&&f(k),ve.__version=V.version,g.onUpdate&&g.onUpdate(g)}E.__version=g.version}function $(E,g,I){if(g.image.length!==6)return;const k=Ze(E,g),Z=g.source;t.bindTexture(r.TEXTURE_CUBE_MAP,E.__webglTexture,r.TEXTURE0+I);const V=n.get(Z);if(Z.version!==V.__version||k===!0){t.activeTexture(r.TEXTURE0+I);const ve=Ve.getPrimaries(Ve.workingColorSpace),ne=g.colorSpace===""?null:Ve.getPrimaries(g.colorSpace),xe=g.colorSpace===""||ve===ne?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,g.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,g.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);const _e=g.isCompressedTexture||g.image[0].isCompressedTexture,Q=g.image[0]&&g.image[0].isDataTexture,le=[];for(let Y=0;Y<6;Y++)!_e&&!Q?le[Y]=y(g.image[Y],!0,i.maxCubemapSize):le[Y]=Q?g.image[Y].image:g.image[Y],le[Y]=ft(g,le[Y]);const be=le[0],ye=o.convert(g.format,g.colorSpace),ae=o.convert(g.type),Le=T(g.internalFormat,ye,ae,g.colorSpace),C=g.isVideoTexture!==!0,ee=V.__version===void 0||k===!0,re=Z.dataReady;let ue=P(g,be);Ne(r.TEXTURE_CUBE_MAP,g);let j;if(_e){C&&ee&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ue,Le,be.width,be.height);for(let Y=0;Y<6;Y++){j=le[Y].mipmaps;for(let pe=0;pe<j.length;pe++){const Pe=j[pe];g.format!==1023?ye!==null?C?re&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,pe,0,0,Pe.width,Pe.height,ye,Pe.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,pe,Le,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):C?re&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,pe,0,0,Pe.width,Pe.height,ye,ae,Pe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,pe,Le,Pe.width,Pe.height,0,ye,ae,Pe.data)}}}else{if(j=g.mipmaps,C&&ee){j.length>0&&ue++;const Y=it(le[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ue,Le,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(Q){C?re&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,le[Y].width,le[Y].height,ye,ae,le[Y].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Le,le[Y].width,le[Y].height,0,ye,ae,le[Y].data);for(let pe=0;pe<j.length;pe++){const $e=j[pe].image[Y].image;C?re&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,pe+1,0,0,$e.width,$e.height,ye,ae,$e.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,pe+1,Le,$e.width,$e.height,0,ye,ae,$e.data)}}else{C?re&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,ye,ae,le[Y]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Le,ye,ae,le[Y]);for(let pe=0;pe<j.length;pe++){const Pe=j[pe];C?re&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,pe+1,0,0,ye,ae,Pe.image[Y]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,pe+1,Le,ye,ae,Pe.image[Y])}}}p(g)&&f(r.TEXTURE_CUBE_MAP),V.__version=Z.version,g.onUpdate&&g.onUpdate(g)}E.__version=g.version}function he(E,g,I,k,Z,V){const ve=o.convert(I.format,I.colorSpace),ne=o.convert(I.type),xe=T(I.internalFormat,ve,ne,I.colorSpace),_e=n.get(g),Q=n.get(I);if(Q.__renderTarget=g,!_e.__hasExternalTextures){const le=Math.max(1,g.width>>V),be=Math.max(1,g.height>>V);Z===r.TEXTURE_3D||Z===r.TEXTURE_2D_ARRAY?t.texImage3D(Z,V,xe,le,be,g.depth,0,ve,ne,null):t.texImage2D(Z,V,xe,le,be,0,ve,ne,null)}t.bindFramebuffer(r.FRAMEBUFFER,E),ge(g)?s.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,k,Z,Q.__webglTexture,0,et(g)):(Z===r.TEXTURE_2D||Z>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,k,Z,Q.__webglTexture,V),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ce(E,g,I){if(r.bindRenderbuffer(r.RENDERBUFFER,E),g.depthBuffer){const k=g.depthTexture,Z=k&&k.isDepthTexture?k.type:null,V=M(g.stencilBuffer,Z),ve=g.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ne=et(g);ge(g)?s.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ne,V,g.width,g.height):I?r.renderbufferStorageMultisample(r.RENDERBUFFER,ne,V,g.width,g.height):r.renderbufferStorage(r.RENDERBUFFER,V,g.width,g.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ve,r.RENDERBUFFER,E)}else{const k=g.textures;for(let Z=0;Z<k.length;Z++){const V=k[Z],ve=o.convert(V.format,V.colorSpace),ne=o.convert(V.type),xe=T(V.internalFormat,ve,ne,V.colorSpace),_e=et(g);I&&ge(g)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,_e,xe,g.width,g.height):ge(g)?s.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,_e,xe,g.width,g.height):r.renderbufferStorage(r.RENDERBUFFER,xe,g.width,g.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Se(E,g){if(g&&g.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,E),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const k=n.get(g.depthTexture);k.__renderTarget=g,(!k.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),K(g.depthTexture,0);const Z=k.__webglTexture,V=et(g);if(g.depthTexture.format===1026)ge(g)?s.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Z,0,V):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Z,0);else if(g.depthTexture.format===1027)ge(g)?s.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Z,0,V):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function ze(E){const g=n.get(E),I=E.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==E.depthTexture){const k=E.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),k){const Z=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,k.removeEventListener("dispose",Z)};k.addEventListener("dispose",Z),g.__depthDisposeCallback=Z}g.__boundDepthTexture=k}if(E.depthTexture&&!g.__autoAllocateDepthBuffer){if(I)throw new Error("target.depthTexture not supported in Cube render targets");const k=E.texture.mipmaps;k&&k.length>0?Se(g.__webglFramebuffer[0],E):Se(g.__webglFramebuffer,E)}else if(I){g.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(t.bindFramebuffer(r.FRAMEBUFFER,g.__webglFramebuffer[k]),g.__webglDepthbuffer[k]===void 0)g.__webglDepthbuffer[k]=r.createRenderbuffer(),Ce(g.__webglDepthbuffer[k],E,!1);else{const Z=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,V=g.__webglDepthbuffer[k];r.bindRenderbuffer(r.RENDERBUFFER,V),r.framebufferRenderbuffer(r.FRAMEBUFFER,Z,r.RENDERBUFFER,V)}}else{const k=E.texture.mipmaps;if(k&&k.length>0?t.bindFramebuffer(r.FRAMEBUFFER,g.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=r.createRenderbuffer(),Ce(g.__webglDepthbuffer,E,!1);else{const Z=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,V=g.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,V),r.framebufferRenderbuffer(r.FRAMEBUFFER,Z,r.RENDERBUFFER,V)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function ht(E,g,I){const k=n.get(E);g!==void 0&&he(k.__webglFramebuffer,E,E.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),I!==void 0&&ze(E)}function b(E){const g=E.texture,I=n.get(E),k=n.get(g);E.addEventListener("dispose",w);const Z=E.textures,V=E.isWebGLCubeRenderTarget===!0,ve=Z.length>1;if(ve||(k.__webglTexture===void 0&&(k.__webglTexture=r.createTexture()),k.__version=g.version,a.memory.textures++),V){I.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(g.mipmaps&&g.mipmaps.length>0){I.__webglFramebuffer[ne]=[];for(let xe=0;xe<g.mipmaps.length;xe++)I.__webglFramebuffer[ne][xe]=r.createFramebuffer()}else I.__webglFramebuffer[ne]=r.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){I.__webglFramebuffer=[];for(let ne=0;ne<g.mipmaps.length;ne++)I.__webglFramebuffer[ne]=r.createFramebuffer()}else I.__webglFramebuffer=r.createFramebuffer();if(ve)for(let ne=0,xe=Z.length;ne<xe;ne++){const _e=n.get(Z[ne]);_e.__webglTexture===void 0&&(_e.__webglTexture=r.createTexture(),a.memory.textures++)}if(E.samples>0&&ge(E)===!1){I.__webglMultisampledFramebuffer=r.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let ne=0;ne<Z.length;ne++){const xe=Z[ne];I.__webglColorRenderbuffer[ne]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,I.__webglColorRenderbuffer[ne]);const _e=o.convert(xe.format,xe.colorSpace),Q=o.convert(xe.type),le=T(xe.internalFormat,_e,Q,xe.colorSpace,E.isXRRenderTarget===!0),be=et(E);r.renderbufferStorageMultisample(r.RENDERBUFFER,be,le,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ne,r.RENDERBUFFER,I.__webglColorRenderbuffer[ne])}r.bindRenderbuffer(r.RENDERBUFFER,null),E.depthBuffer&&(I.__webglDepthRenderbuffer=r.createRenderbuffer(),Ce(I.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(V){t.bindTexture(r.TEXTURE_CUBE_MAP,k.__webglTexture),Ne(r.TEXTURE_CUBE_MAP,g);for(let ne=0;ne<6;ne++)if(g.mipmaps&&g.mipmaps.length>0)for(let xe=0;xe<g.mipmaps.length;xe++)he(I.__webglFramebuffer[ne][xe],E,g,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,xe);else he(I.__webglFramebuffer[ne],E,g,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);p(g)&&f(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let ne=0,xe=Z.length;ne<xe;ne++){const _e=Z[ne],Q=n.get(_e);let le=r.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(le=E.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(le,Q.__webglTexture),Ne(le,_e),he(I.__webglFramebuffer,E,_e,r.COLOR_ATTACHMENT0+ne,le,0),p(_e)&&f(le)}t.unbindTexture()}else{let ne=r.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ne=E.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ne,k.__webglTexture),Ne(ne,g),g.mipmaps&&g.mipmaps.length>0)for(let xe=0;xe<g.mipmaps.length;xe++)he(I.__webglFramebuffer[xe],E,g,r.COLOR_ATTACHMENT0,ne,xe);else he(I.__webglFramebuffer,E,g,r.COLOR_ATTACHMENT0,ne,0);p(g)&&f(ne),t.unbindTexture()}E.depthBuffer&&ze(E)}function Qe(E){const g=E.textures;for(let I=0,k=g.length;I<k;I++){const Z=g[I];if(p(Z)){const V=A(E),ve=n.get(Z).__webglTexture;t.bindTexture(V,ve),f(V),t.unbindTexture()}}}const De=[],Re=[];function me(E){if(E.samples>0){if(ge(E)===!1){const g=E.textures,I=E.width,k=E.height;let Z=r.COLOR_BUFFER_BIT;const V=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ve=n.get(E),ne=g.length>1;if(ne)for(let _e=0;_e<g.length;_e++)t.bindFramebuffer(r.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+_e,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,ve.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+_e,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer);const xe=E.texture.mipmaps;xe&&xe.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let _e=0;_e<g.length;_e++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Z|=r.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Z|=r.STENCIL_BUFFER_BIT)),ne){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ve.__webglColorRenderbuffer[_e]);const Q=n.get(g[_e]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Q,0)}r.blitFramebuffer(0,0,I,k,0,0,I,k,Z,r.NEAREST),c===!0&&(De.length=0,Re.length=0,De.push(r.COLOR_ATTACHMENT0+_e),E.depthBuffer&&E.resolveDepthBuffer===!1&&(De.push(V),Re.push(V),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Re)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,De))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ne)for(let _e=0;_e<g.length;_e++){t.bindFramebuffer(r.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+_e,r.RENDERBUFFER,ve.__webglColorRenderbuffer[_e]);const Q=n.get(g[_e]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,ve.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+_e,r.TEXTURE_2D,Q,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){const g=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[g])}}}function et(E){return Math.min(i.maxSamples,E.samples)}function ge(E){const g=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function Ie(E){const g=a.render.frame;h.get(E)!==g&&(h.set(E,g),E.update())}function ft(E,g){const I=E.colorSpace,k=E.format,Z=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||I!==yn&&I!==""&&(Ve.getTransfer(I)===Ye?(k!==1023||Z!==1009)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",I)),g}function it(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=z,this.setTexture2D=K,this.setTexture2DArray=W,this.setTexture3D=te,this.setTextureCube=G,this.rebindTextures=ht,this.setupRenderTarget=b,this.updateRenderTargetMipmap=Qe,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=he,this.useMultisampledRTT=ge}function g1(r,e){function t(n,i=""){let o;const a=Ve.getTransfer(i);if(n===1009)return r.UNSIGNED_BYTE;if(n===1017)return r.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return r.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return r.BYTE;if(n===1011)return r.SHORT;if(n===1012)return r.UNSIGNED_SHORT;if(n===1013)return r.INT;if(n===1014)return r.UNSIGNED_INT;if(n===1015)return r.FLOAT;if(n===1016)return r.HALF_FLOAT;if(n===1021)return r.ALPHA;if(n===1022)return r.RGB;if(n===1023)return r.RGBA;if(n===1026)return r.DEPTH_COMPONENT;if(n===1027)return r.DEPTH_STENCIL;if(n===1028)return r.RED;if(n===1029)return r.RED_INTEGER;if(n===1030)return r.RG;if(n===1031)return r.RG_INTEGER;if(n===1033)return r.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a===Ye)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===33776)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===33776)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===35840)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===36196||n===37492)return a===Ye?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===37496)return a===Ye?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===37808)return a===Ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===Ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===Ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===Ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===Ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===Ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===Ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===Ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===Ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===Ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===Ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===Ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===Ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===Ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===36492)return a===Ye?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===36283)return o.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}const x1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_1=`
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

}`;class y1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Vo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Pt({vertexShader:x1,fragmentShader:_1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ct(new Yt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class v1 extends Bn{constructor(e,t){super();const n=this;let i=null,o=1,a=null,s="local-floor",c=1,l=null,h=null,u=null,d=null,m=null,x=null;const y=typeof XRWebGLBinding<"u",p=new y1,f={},A=t.getContextAttributes();let T=null,M=null;const P=[],R=[],w=new He;let F=null;const S=new Ft;S.viewport=new ot;const v=new Ft;v.viewport=new ot;const D=[S,v],z=new Va;let H=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let $=P[q];return $===void 0&&($=new ii,P[q]=$),$.getTargetRaySpace()},this.getControllerGrip=function(q){let $=P[q];return $===void 0&&($=new ii,P[q]=$),$.getGripSpace()},this.getHand=function(q){let $=P[q];return $===void 0&&($=new ii,P[q]=$),$.getHandSpace()};function K(q){const $=R.indexOf(q.inputSource);if($===-1)return;const he=P[$];he!==void 0&&(he.update(q.inputSource,q.frame,l||a),he.dispatchEvent({type:q.type,data:q.inputSource}))}function W(){i.removeEventListener("select",K),i.removeEventListener("selectstart",K),i.removeEventListener("selectend",K),i.removeEventListener("squeeze",K),i.removeEventListener("squeezestart",K),i.removeEventListener("squeezeend",K),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",te);for(let q=0;q<P.length;q++){const $=R[q];$!==null&&(R[q]=null,P[q].disconnect($))}H=null,X=null,p.reset();for(const q in f)delete f[q];e.setRenderTarget(T),m=null,d=null,u=null,i=null,M=null,ke.stop(),n.isPresenting=!1,e.setPixelRatio(F),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){s=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(T=e.getRenderTarget(),i.addEventListener("select",K),i.addEventListener("selectstart",K),i.addEventListener("selectend",K),i.addEventListener("squeeze",K),i.addEventListener("squeezestart",K),i.addEventListener("squeezeend",K),i.addEventListener("end",W),i.addEventListener("inputsourceschange",te),A.xrCompatible!==!0&&await t.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(w),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,Ce=null,Se=null;A.depth&&(Se=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=A.stencil?1027:1026,Ce=A.stencil?1020:1014);const ze={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:o};u=this.getBinding(),d=u.createProjectionLayer(ze),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new on(d.textureWidth,d.textureHeight,{format:1023,type:1009,depthTexture:new Go(d.textureWidth,d.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const he={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:o};m=new XRWebGLLayer(i,t,he),i.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new on(m.framebufferWidth,m.framebufferHeight,{format:1023,type:1009,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(s),ke.setContext(i),ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function te(q){for(let $=0;$<q.removed.length;$++){const he=q.removed[$],Ce=R.indexOf(he);Ce>=0&&(R[Ce]=null,P[Ce].disconnect(he))}for(let $=0;$<q.added.length;$++){const he=q.added[$];let Ce=R.indexOf(he);if(Ce===-1){for(let ze=0;ze<P.length;ze++)if(ze>=R.length){R.push(he),Ce=ze;break}else if(R[ze]===null){R[ze]=he,Ce=ze;break}if(Ce===-1)break}const Se=P[Ce];Se&&Se.connect(he)}}const G=new N,oe=new N;function ce(q,$,he){G.setFromMatrixPosition($.matrixWorld),oe.setFromMatrixPosition(he.matrixWorld);const Ce=G.distanceTo(oe),Se=$.projectionMatrix.elements,ze=he.projectionMatrix.elements,ht=Se[14]/(Se[10]-1),b=Se[14]/(Se[10]+1),Qe=(Se[9]+1)/Se[5],De=(Se[9]-1)/Se[5],Re=(Se[8]-1)/Se[0],me=(ze[8]+1)/ze[0],et=ht*Re,ge=ht*me,Ie=Ce/(-Re+me),ft=Ie*-Re;if($.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ft),q.translateZ(Ie),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Se[10]===-1)q.projectionMatrix.copy($.projectionMatrix),q.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const it=ht+Ie,E=b+Ie,g=et-ft,I=ge+(Ce-ft),k=Qe*b/E*it,Z=De*b/E*it;q.projectionMatrix.makePerspective(g,I,k,Z,it,E),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function Me(q,$){$===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices($.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let $=q.near,he=q.far;p.texture!==null&&(p.depthNear>0&&($=p.depthNear),p.depthFar>0&&(he=p.depthFar)),z.near=v.near=S.near=$,z.far=v.far=S.far=he,(H!==z.near||X!==z.far)&&(i.updateRenderState({depthNear:z.near,depthFar:z.far}),H=z.near,X=z.far),z.layers.mask=q.layers.mask|6,S.layers.mask=z.layers.mask&3,v.layers.mask=z.layers.mask&5;const Ce=q.parent,Se=z.cameras;Me(z,Ce);for(let ze=0;ze<Se.length;ze++)Me(Se[ze],Ce);Se.length===2?ce(z,S,v):z.projectionMatrix.copy(S.projectionMatrix),Ne(q,z,Ce)};function Ne(q,$,he){he===null?q.matrix.copy($.matrixWorld):(q.matrix.copy(he.matrixWorld),q.matrix.invert(),q.matrix.multiply($.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy($.projectionMatrix),q.projectionMatrixInverse.copy($.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=di*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(q){c=q,d!==null&&(d.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(z)},this.getCameraTexture=function(q){return f[q]};let Ze=null;function Je(q,$){if(h=$.getViewerPose(l||a),x=$,h!==null){const he=h.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let Ce=!1;he.length!==z.cameras.length&&(z.cameras.length=0,Ce=!0);for(let b=0;b<he.length;b++){const Qe=he[b];let De=null;if(m!==null)De=m.getViewport(Qe);else{const me=u.getViewSubImage(d,Qe);De=me.viewport,b===0&&(e.setRenderTargetTextures(M,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(M))}let Re=D[b];Re===void 0&&(Re=new Ft,Re.layers.enable(b),Re.viewport=new ot,D[b]=Re),Re.matrix.fromArray(Qe.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(Qe.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(De.x,De.y,De.width,De.height),b===0&&(z.matrix.copy(Re.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Ce===!0&&z.cameras.push(Re)}const Se=i.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&y){u=n.getBinding();const b=u.getDepthInformation(he[0]);b&&b.isValid&&b.texture&&p.init(b,i.renderState)}if(Se&&Se.includes("camera-access")&&y){e.state.unbindTexture(),u=n.getBinding();for(let b=0;b<he.length;b++){const Qe=he[b].camera;if(Qe){let De=f[Qe];De||(De=new Vo,f[Qe]=De);const Re=u.getCameraImage(Qe);De.sourceTexture=Re}}}}for(let he=0;he<P.length;he++){const Ce=R[he],Se=P[he];Ce!==null&&Se!==void 0&&Se.update(Ce,$,l||a)}Ze&&Ze(q,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),x=null}const ke=new ko;ke.setAnimationLoop(Je),this.setAnimationLoop=function(q){Ze=q},this.dispose=function(){}}}const pn=new $t,S1=new st;function M1(r,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,Oo(r)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function i(p,f,A,T,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?o(p,f):f.isMeshToonMaterial?(o(p,f),u(p,f)):f.isMeshPhongMaterial?(o(p,f),h(p,f)):f.isMeshStandardMaterial?(o(p,f),d(p,f),f.isMeshPhysicalMaterial&&m(p,f,M)):f.isMeshMatcapMaterial?(o(p,f),x(p,f)):f.isMeshDepthMaterial?o(p,f):f.isMeshDistanceMaterial?(o(p,f),y(p,f)):f.isMeshNormalMaterial?o(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&s(p,f)):f.isPointsMaterial?c(p,f,A,T):f.isSpriteMaterial?l(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function o(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===1&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===1&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);const A=e.get(f),T=A.envMap,M=A.envMapRotation;T&&(p.envMap.value=T,pn.copy(M),pn.x*=-1,pn.y*=-1,pn.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(pn.y*=-1,pn.z*=-1),p.envMapRotation.value.setFromMatrix4(S1.makeRotationFromEuler(pn)),p.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function s(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function c(p,f,A,T){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*A,p.scale.value=T*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function l(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function d(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,A){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===1&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=A.texture,p.transmissionSamplerSize.value.set(A.width,A.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,f){f.matcap&&(p.matcap.value=f.matcap)}function y(p,f){const A=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(A.matrixWorld),p.nearDistance.value=A.shadow.camera.near,p.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function E1(r,e,t,n){let i={},o={},a=[];const s=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,T){const M=T.program;n.uniformBlockBinding(A,M)}function l(A,T){let M=i[A.id];M===void 0&&(x(A),M=h(A),i[A.id]=M,A.addEventListener("dispose",p));const P=T.program;n.updateUBOMapping(A,P);const R=e.render.frame;o[A.id]!==R&&(d(A),o[A.id]=R)}function h(A){const T=u();A.__bindingPointIndex=T;const M=r.createBuffer(),P=A.__size,R=A.usage;return r.bindBuffer(r.UNIFORM_BUFFER,M),r.bufferData(r.UNIFORM_BUFFER,P,R),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,T,M),M}function u(){for(let A=0;A<s;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(A){const T=i[A.id],M=A.uniforms,P=A.__cache;r.bindBuffer(r.UNIFORM_BUFFER,T);for(let R=0,w=M.length;R<w;R++){const F=Array.isArray(M[R])?M[R]:[M[R]];for(let S=0,v=F.length;S<v;S++){const D=F[S];if(m(D,R,S,P)===!0){const z=D.__offset,H=Array.isArray(D.value)?D.value:[D.value];let X=0;for(let K=0;K<H.length;K++){const W=H[K],te=y(W);typeof W=="number"||typeof W=="boolean"?(D.__data[0]=W,r.bufferSubData(r.UNIFORM_BUFFER,z+X,D.__data)):W.isMatrix3?(D.__data[0]=W.elements[0],D.__data[1]=W.elements[1],D.__data[2]=W.elements[2],D.__data[3]=0,D.__data[4]=W.elements[3],D.__data[5]=W.elements[4],D.__data[6]=W.elements[5],D.__data[7]=0,D.__data[8]=W.elements[6],D.__data[9]=W.elements[7],D.__data[10]=W.elements[8],D.__data[11]=0):(W.toArray(D.__data,X),X+=te.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,z,D.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function m(A,T,M,P){const R=A.value,w=T+"_"+M;if(P[w]===void 0)return typeof R=="number"||typeof R=="boolean"?P[w]=R:P[w]=R.clone(),!0;{const F=P[w];if(typeof R=="number"||typeof R=="boolean"){if(F!==R)return P[w]=R,!0}else if(F.equals(R)===!1)return F.copy(R),!0}return!1}function x(A){const T=A.uniforms;let M=0;const P=16;for(let w=0,F=T.length;w<F;w++){const S=Array.isArray(T[w])?T[w]:[T[w]];for(let v=0,D=S.length;v<D;v++){const z=S[v],H=Array.isArray(z.value)?z.value:[z.value];for(let X=0,K=H.length;X<K;X++){const W=H[X],te=y(W),G=M%P,oe=G%te.boundary,ce=G+oe;M+=oe,ce!==0&&P-ce<te.storage&&(M+=P-ce),z.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=M,M+=te.storage}}}const R=M%P;return R>0&&(M+=P-R),A.__size=M,A.__cache={},this}function y(A){const T={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(T.boundary=4,T.storage=4):A.isVector2?(T.boundary=8,T.storage=8):A.isVector3||A.isColor?(T.boundary=16,T.storage=12):A.isVector4?(T.boundary=16,T.storage=16):A.isMatrix3?(T.boundary=48,T.storage=48):A.isMatrix4?(T.boundary=64,T.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),T}function p(A){const T=A.target;T.removeEventListener("dispose",p);const M=a.indexOf(T.__bindingPointIndex);a.splice(M,1),r.deleteBuffer(i[T.id]),delete i[T.id],delete o[T.id]}function f(){for(const A in i)r.deleteBuffer(i[A]);a=[],i={},o={}}return{bind:c,update:l,dispose:f}}class T1{constructor(e={}){const{canvas:t=sa(),context:n=null,depth:i=!0,stencil:o=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const x=new Uint32Array(4),y=new Int32Array(4);let p=null,f=null;const A=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let P=!1;this._outputColorSpace=wt;let R=0,w=0,F=null,S=-1,v=null;const D=new ot,z=new ot;let H=null;const X=new Xe(0);let K=0,W=t.width,te=t.height,G=1,oe=null,ce=null;const Me=new ot(0,0,W,te),Ne=new ot(0,0,W,te);let Ze=!1;const Je=new zo;let ke=!1,q=!1;const $=new st,he=new N,Ce=new ot,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ze=!1;function ht(){return F===null?G:1}let b=n;function Qe(_,L){return t.getContext(_,L)}try{const _={alpha:!0,depth:i,stencil:o,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",ue,!1),t.addEventListener("webglcontextcreationerror",j,!1),b===null){const L="webgl2";if(b=Qe(L,_),b===null)throw Qe(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let De,Re,me,et,ge,Ie,ft,it,E,g,I,k,Z,V,ve,ne,xe,_e,Q,le,be,ye,ae,Le;function C(){De=new Il(b),De.init(),ye=new g1(b,De),Re=new Rl(b,De,e,ye),me=new p1(b,De),Re.reversedDepthBuffer&&d&&me.buffers.depth.setReversed(!0),et=new Ol(b),ge=new t1,Ie=new m1(b,De,me,ge,Re,ye,et),ft=new Cl(M),it=new Ul(M),E=new ka(b),ae=new Al(b,E),g=new Fl(b,E,et,ae),I=new zl(b,g,E,et),Q=new Bl(b,Re,Ie),ne=new wl(ge),k=new e1(M,ft,it,De,Re,ae,ne),Z=new M1(M,ge),V=new r1,ve=new c1(De),_e=new Tl(M,ft,it,me,I,m,c),xe=new h1(M,I,Re),Le=new E1(b,et,Re,me),le=new bl(b,De,et),be=new Nl(b,De,et),et.programs=k.programs,M.capabilities=Re,M.extensions=De,M.properties=ge,M.renderLists=V,M.shadowMap=xe,M.state=me,M.info=et}C();const ee=new v1(M,b);this.xr=ee,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){const _=De.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){const _=De.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(_){_!==void 0&&(G=_,this.setSize(W,te,!1))},this.getSize=function(_){return _.set(W,te)},this.setSize=function(_,L,O=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=_,te=L,t.width=Math.floor(_*G),t.height=Math.floor(L*G),O===!0&&(t.style.width=_+"px",t.style.height=L+"px"),this.setViewport(0,0,_,L)},this.getDrawingBufferSize=function(_){return _.set(W*G,te*G).floor()},this.setDrawingBufferSize=function(_,L,O){W=_,te=L,G=O,t.width=Math.floor(_*O),t.height=Math.floor(L*O),this.setViewport(0,0,_,L)},this.getCurrentViewport=function(_){return _.copy(D)},this.getViewport=function(_){return _.copy(Me)},this.setViewport=function(_,L,O,B){_.isVector4?Me.set(_.x,_.y,_.z,_.w):Me.set(_,L,O,B),me.viewport(D.copy(Me).multiplyScalar(G).round())},this.getScissor=function(_){return _.copy(Ne)},this.setScissor=function(_,L,O,B){_.isVector4?Ne.set(_.x,_.y,_.z,_.w):Ne.set(_,L,O,B),me.scissor(z.copy(Ne).multiplyScalar(G).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(_){me.setScissorTest(Ze=_)},this.setOpaqueSort=function(_){oe=_},this.setTransparentSort=function(_){ce=_},this.getClearColor=function(_){return _.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor(...arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha(...arguments)},this.clear=function(_=!0,L=!0,O=!0){let B=0;if(_){let U=!1;if(F!==null){const J=F.texture.format;U=J===1033||J===1031||J===1029}if(U){const J=F.texture.type,se=J===1009||J===1014||J===1012||J===1020||J===1017||J===1018,de=_e.getClearColor(),fe=_e.getClearAlpha(),Ae=de.r,we=de.g,Ee=de.b;se?(x[0]=Ae,x[1]=we,x[2]=Ee,x[3]=fe,b.clearBufferuiv(b.COLOR,0,x)):(y[0]=Ae,y[1]=we,y[2]=Ee,y[3]=fe,b.clearBufferiv(b.COLOR,0,y))}else B|=b.COLOR_BUFFER_BIT}L&&(B|=b.DEPTH_BUFFER_BIT),O&&(B|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),b.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",ue,!1),t.removeEventListener("webglcontextcreationerror",j,!1),_e.dispose(),V.dispose(),ve.dispose(),ge.dispose(),ft.dispose(),it.dispose(),I.dispose(),ae.dispose(),Le.dispose(),k.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",zt),ee.removeEventListener("sessionend",Ri),sn.stop()};function re(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function ue(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const _=et.autoReset,L=xe.enabled,O=xe.autoUpdate,B=xe.needsUpdate,U=xe.type;C(),et.autoReset=_,xe.enabled=L,xe.autoUpdate=O,xe.needsUpdate=B,xe.type=U}function j(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function Y(_){const L=_.target;L.removeEventListener("dispose",Y),pe(L)}function pe(_){Pe(_),ge.remove(_)}function Pe(_){const L=ge.get(_).programs;L!==void 0&&(L.forEach(function(O){k.releaseProgram(O)}),_.isShaderMaterial&&k.releaseShaderCache(_))}this.renderBufferDirect=function(_,L,O,B,U,J){L===null&&(L=Se);const se=U.isMesh&&U.matrixWorld.determinant()<0,de=ea(_,L,O,B,U);me.setMaterial(B,se);let fe=O.index,Ae=1;if(B.wireframe===!0){if(fe=g.getWireframeAttribute(O),fe===void 0)return;Ae=2}const we=O.drawRange,Ee=O.attributes.position;let Oe=we.start*Ae,qe=(we.start+we.count)*Ae;J!==null&&(Oe=Math.max(Oe,J.start*Ae),qe=Math.min(qe,(J.start+J.count)*Ae)),fe!==null?(Oe=Math.max(Oe,0),qe=Math.min(qe,fe.count)):Ee!=null&&(Oe=Math.max(Oe,0),qe=Math.min(qe,Ee.count));const rt=qe-Oe;if(rt<0||rt===1/0)return;ae.setup(U,B,de,O,fe);let je,Ke=le;if(fe!==null&&(je=E.get(fe),Ke=be,Ke.setIndex(je)),U.isMesh)B.wireframe===!0?(me.setLineWidth(B.wireframeLinewidth*ht()),Ke.setMode(b.LINES)):Ke.setMode(b.TRIANGLES);else if(U.isLine){let Te=B.linewidth;Te===void 0&&(Te=1),me.setLineWidth(Te*ht()),U.isLineSegments?Ke.setMode(b.LINES):U.isLineLoop?Ke.setMode(b.LINE_LOOP):Ke.setMode(b.LINE_STRIP)}else U.isPoints?Ke.setMode(b.POINTS):U.isSprite&&Ke.setMode(b.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)$n("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ke.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(De.get("WEBGL_multi_draw"))Ke.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const Te=U._multiDrawStarts,tt=U._multiDrawCounts,Ge=U._multiDrawCount,vt=fe?E.get(fe).bytesPerElement:1,vn=ge.get(B).currentProgram.getUniforms();for(let St=0;St<Ge;St++)vn.setValue(b,"_gl_DrawID",St),Ke.render(Te[St]/vt,tt[St])}else if(U.isInstancedMesh)Ke.renderInstances(Oe,rt,U.count);else if(O.isInstancedBufferGeometry){const Te=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,tt=Math.min(O.instanceCount,Te);Ke.renderInstances(Oe,rt,tt)}else Ke.render(Oe,rt)};function $e(_,L,O){_.transparent===!0&&_.side===2&&_.forceSinglePass===!1?(_.side=1,_.needsUpdate=!0,rr(_,L,O),_.side=0,_.needsUpdate=!0,rr(_,L,O),_.side=2):rr(_,L,O)}this.compile=function(_,L,O=null){O===null&&(O=_),f=ve.get(O),f.init(L),T.push(f),O.traverseVisible(function(U){U.isLight&&U.layers.test(L.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),_!==O&&_.traverseVisible(function(U){U.isLight&&U.layers.test(L.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),f.setupLights();const B=new Set;return _.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const J=U.material;if(J)if(Array.isArray(J))for(let se=0;se<J.length;se++){const de=J[se];$e(de,O,U),B.add(de)}else $e(J,O,U),B.add(J)}),f=T.pop(),B},this.compileAsync=function(_,L,O=null){const B=this.compile(_,L,O);return new Promise(U=>{function J(){if(B.forEach(function(se){ge.get(se).currentProgram.isReady()&&B.delete(se)}),B.size===0){U(_);return}setTimeout(J,10)}De.get("KHR_parallel_shader_compile")!==null?J():setTimeout(J,10)})};let We=null;function Vt(_){We&&We(_)}function zt(){sn.stop()}function Ri(){sn.start()}const sn=new ko;sn.setAnimationLoop(Vt),typeof self<"u"&&sn.setContext(self),this.setAnimationLoop=function(_){We=_,ee.setAnimationLoop(_),_===null?sn.stop():sn.start()},ee.addEventListener("sessionstart",zt),ee.addEventListener("sessionend",Ri),this.render=function(_,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(L),L=ee.getCamera()),_.isScene===!0&&_.onBeforeRender(M,_,L,F),f=ve.get(_,T.length),f.init(L),T.push(f),$.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),Je.setFromProjectionMatrix($,2e3,L.reversedDepth),q=this.localClippingEnabled,ke=ne.init(this.clippingPlanes,q),p=V.get(_,A.length),p.init(),A.push(p),ee.enabled===!0&&ee.isPresenting===!0){const J=M.xr.getDepthSensingMesh();J!==null&&Ir(J,L,-1/0,M.sortObjects)}Ir(_,L,0,M.sortObjects),p.finish(),M.sortObjects===!0&&p.sort(oe,ce),ze=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,ze&&_e.addToRenderList(p,_),this.info.render.frame++,ke===!0&&ne.beginShadows();const O=f.state.shadowsArray;xe.render(O,_,L),ke===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();const B=p.opaque,U=p.transmissive;if(f.setupLights(),L.isArrayCamera){const J=L.cameras;if(U.length>0)for(let se=0,de=J.length;se<de;se++){const fe=J[se];Ci(B,U,_,fe)}ze&&_e.render(_);for(let se=0,de=J.length;se<de;se++){const fe=J[se];wi(p,_,fe,fe.viewport)}}else U.length>0&&Ci(B,U,_,L),ze&&_e.render(_),wi(p,_,L);F!==null&&w===0&&(Ie.updateMultisampleRenderTarget(F),Ie.updateRenderTargetMipmap(F)),_.isScene===!0&&_.onAfterRender(M,_,L),ae.resetDefaultState(),S=-1,v=null,T.pop(),T.length>0?(f=T[T.length-1],ke===!0&&ne.setGlobalState(M.clippingPlanes,f.state.camera)):f=null,A.pop(),A.length>0?p=A[A.length-1]:p=null};function Ir(_,L,O,B){if(_.visible===!1)return;if(_.layers.test(L.layers)){if(_.isGroup)O=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(L);else if(_.isLight)f.pushLight(_),_.castShadow&&f.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||Je.intersectsSprite(_)){B&&Ce.setFromMatrixPosition(_.matrixWorld).applyMatrix4($);const se=I.update(_),de=_.material;de.visible&&p.push(_,se,de,O,Ce.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||Je.intersectsObject(_))){const se=I.update(_),de=_.material;if(B&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Ce.copy(_.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),Ce.copy(se.boundingSphere.center)),Ce.applyMatrix4(_.matrixWorld).applyMatrix4($)),Array.isArray(de)){const fe=se.groups;for(let Ae=0,we=fe.length;Ae<we;Ae++){const Ee=fe[Ae],Oe=de[Ee.materialIndex];Oe&&Oe.visible&&p.push(_,se,Oe,O,Ce.z,Ee)}}else de.visible&&p.push(_,se,de,O,Ce.z,null)}}const J=_.children;for(let se=0,de=J.length;se<de;se++)Ir(J[se],L,O,B)}function wi(_,L,O,B){const U=_.opaque,J=_.transmissive,se=_.transparent;f.setupLightsView(O),ke===!0&&ne.setGlobalState(M.clippingPlanes,O),B&&me.viewport(D.copy(B)),U.length>0&&nr(U,L,O),J.length>0&&nr(J,L,O),se.length>0&&nr(se,L,O),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Ci(_,L,O,B){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[B.id]===void 0&&(f.state.transmissionRenderTarget[B.id]=new on(1,1,{generateMipmaps:!0,type:De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ve.workingColorSpace}));const J=f.state.transmissionRenderTarget[B.id],se=B.viewport||D;J.setSize(se.z*M.transmissionResolutionScale,se.w*M.transmissionResolutionScale);const de=M.getRenderTarget(),fe=M.getActiveCubeFace(),Ae=M.getActiveMipmapLevel();M.setRenderTarget(J),M.getClearColor(X),K=M.getClearAlpha(),K<1&&M.setClearColor(16777215,.5),M.clear(),ze&&_e.render(O);const we=M.toneMapping;M.toneMapping=0;const Ee=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),f.setupLightsView(B),ke===!0&&ne.setGlobalState(M.clippingPlanes,B),nr(_,O,B),Ie.updateMultisampleRenderTarget(J),Ie.updateRenderTargetMipmap(J),De.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let qe=0,rt=L.length;qe<rt;qe++){const je=L[qe],Ke=je.object,Te=je.geometry,tt=je.material,Ge=je.group;if(tt.side===2&&Ke.layers.test(B.layers)){const vt=tt.side;tt.side=1,tt.needsUpdate=!0,Pi(Ke,O,B,Te,tt,Ge),tt.side=vt,tt.needsUpdate=!0,Oe=!0}}Oe===!0&&(Ie.updateMultisampleRenderTarget(J),Ie.updateRenderTargetMipmap(J))}M.setRenderTarget(de,fe,Ae),M.setClearColor(X,K),Ee!==void 0&&(B.viewport=Ee),M.toneMapping=we}function nr(_,L,O){const B=L.isScene===!0?L.overrideMaterial:null;for(let U=0,J=_.length;U<J;U++){const se=_[U],de=se.object,fe=se.geometry,Ae=se.group;let we=se.material;we.allowOverride===!0&&B!==null&&(we=B),de.layers.test(O.layers)&&Pi(de,L,O,fe,we,Ae)}}function Pi(_,L,O,B,U,J){_.onBeforeRender(M,L,O,B,U,J),_.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),U.onBeforeRender(M,L,O,B,_,J),U.transparent===!0&&U.side===2&&U.forceSinglePass===!1?(U.side=1,U.needsUpdate=!0,M.renderBufferDirect(O,L,B,U,_,J),U.side=0,U.needsUpdate=!0,M.renderBufferDirect(O,L,B,U,_,J),U.side=2):M.renderBufferDirect(O,L,B,U,_,J),_.onAfterRender(M,L,O,B,U,J)}function rr(_,L,O){L.isScene!==!0&&(L=Se);const B=ge.get(_),U=f.state.lights,J=f.state.shadowsArray,se=U.state.version,de=k.getParameters(_,U.state,J,L,O),fe=k.getProgramCacheKey(de);let Ae=B.programs;B.environment=_.isMeshStandardMaterial?L.environment:null,B.fog=L.fog,B.envMap=(_.isMeshStandardMaterial?it:ft).get(_.envMap||B.environment),B.envMapRotation=B.environment!==null&&_.envMap===null?L.environmentRotation:_.envMapRotation,Ae===void 0&&(_.addEventListener("dispose",Y),Ae=new Map,B.programs=Ae);let we=Ae.get(fe);if(we!==void 0){if(B.currentProgram===we&&B.lightsStateVersion===se)return Li(_,de),we}else de.uniforms=k.getUniforms(_),_.onBeforeCompile(de,M),we=k.acquireProgram(de,fe),Ae.set(fe,we),B.uniforms=de.uniforms;const Ee=B.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Ee.clippingPlanes=ne.uniform),Li(_,de),B.needsLights=na(_),B.lightsStateVersion=se,B.needsLights&&(Ee.ambientLightColor.value=U.state.ambient,Ee.lightProbe.value=U.state.probe,Ee.directionalLights.value=U.state.directional,Ee.directionalLightShadows.value=U.state.directionalShadow,Ee.spotLights.value=U.state.spot,Ee.spotLightShadows.value=U.state.spotShadow,Ee.rectAreaLights.value=U.state.rectArea,Ee.ltc_1.value=U.state.rectAreaLTC1,Ee.ltc_2.value=U.state.rectAreaLTC2,Ee.pointLights.value=U.state.point,Ee.pointLightShadows.value=U.state.pointShadow,Ee.hemisphereLights.value=U.state.hemi,Ee.directionalShadowMap.value=U.state.directionalShadowMap,Ee.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Ee.spotShadowMap.value=U.state.spotShadowMap,Ee.spotLightMatrix.value=U.state.spotLightMatrix,Ee.spotLightMap.value=U.state.spotLightMap,Ee.pointShadowMap.value=U.state.pointShadowMap,Ee.pointShadowMatrix.value=U.state.pointShadowMatrix),B.currentProgram=we,B.uniformsList=null,we}function Di(_){if(_.uniformsList===null){const L=_.currentProgram.getUniforms();_.uniformsList=br.seqWithValue(L.seq,_.uniforms)}return _.uniformsList}function Li(_,L){const O=ge.get(_);O.outputColorSpace=L.outputColorSpace,O.batching=L.batching,O.batchingColor=L.batchingColor,O.instancing=L.instancing,O.instancingColor=L.instancingColor,O.instancingMorph=L.instancingMorph,O.skinning=L.skinning,O.morphTargets=L.morphTargets,O.morphNormals=L.morphNormals,O.morphColors=L.morphColors,O.morphTargetsCount=L.morphTargetsCount,O.numClippingPlanes=L.numClippingPlanes,O.numIntersection=L.numClipIntersection,O.vertexAlphas=L.vertexAlphas,O.vertexTangents=L.vertexTangents,O.toneMapping=L.toneMapping}function ea(_,L,O,B,U){L.isScene!==!0&&(L=Se),Ie.resetTextureUnits();const J=L.fog,se=B.isMeshStandardMaterial?L.environment:null,de=F===null?M.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:yn,fe=(B.isMeshStandardMaterial?it:ft).get(B.envMap||se),Ae=B.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,we=!!O.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Ee=!!O.morphAttributes.position,Oe=!!O.morphAttributes.normal,qe=!!O.morphAttributes.color;let rt=0;B.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(rt=M.toneMapping);const je=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Ke=je!==void 0?je.length:0,Te=ge.get(B),tt=f.state.lights;if(ke===!0&&(q===!0||_!==v)){const mt=_===v&&B.id===S;ne.setState(B,_,mt)}let Ge=!1;B.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==tt.state.version||Te.outputColorSpace!==de||U.isBatchedMesh&&Te.batching===!1||!U.isBatchedMesh&&Te.batching===!0||U.isBatchedMesh&&Te.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Te.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Te.instancing===!1||!U.isInstancedMesh&&Te.instancing===!0||U.isSkinnedMesh&&Te.skinning===!1||!U.isSkinnedMesh&&Te.skinning===!0||U.isInstancedMesh&&Te.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Te.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Te.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Te.instancingMorph===!1&&U.morphTexture!==null||Te.envMap!==fe||B.fog===!0&&Te.fog!==J||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==ne.numPlanes||Te.numIntersection!==ne.numIntersection)||Te.vertexAlphas!==Ae||Te.vertexTangents!==we||Te.morphTargets!==Ee||Te.morphNormals!==Oe||Te.morphColors!==qe||Te.toneMapping!==rt||Te.morphTargetsCount!==Ke)&&(Ge=!0):(Ge=!0,Te.__version=B.version);let vt=Te.currentProgram;Ge===!0&&(vt=rr(B,L,U));let vn=!1,St=!1,Gn=!1;const nt=vt.getUniforms(),At=Te.uniforms;if(me.useProgram(vt.program)&&(vn=!0,St=!0,Gn=!0),B.id!==S&&(S=B.id,St=!0),vn||v!==_){me.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),nt.setValue(b,"projectionMatrix",_.projectionMatrix),nt.setValue(b,"viewMatrix",_.matrixWorldInverse);const xt=nt.map.cameraPosition;xt!==void 0&&xt.setValue(b,he.setFromMatrixPosition(_.matrixWorld)),Re.logarithmicDepthBuffer&&nt.setValue(b,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&nt.setValue(b,"isOrthographic",_.isOrthographicCamera===!0),v!==_&&(v=_,St=!0,Gn=!0)}if(U.isSkinnedMesh){nt.setOptional(b,U,"bindMatrix"),nt.setOptional(b,U,"bindMatrixInverse");const mt=U.skeleton;mt&&(mt.boneTexture===null&&mt.computeBoneTexture(),nt.setValue(b,"boneTexture",mt.boneTexture,Ie))}U.isBatchedMesh&&(nt.setOptional(b,U,"batchingTexture"),nt.setValue(b,"batchingTexture",U._matricesTexture,Ie),nt.setOptional(b,U,"batchingIdTexture"),nt.setValue(b,"batchingIdTexture",U._indirectTexture,Ie),nt.setOptional(b,U,"batchingColorTexture"),U._colorsTexture!==null&&nt.setValue(b,"batchingColorTexture",U._colorsTexture,Ie));const bt=O.morphAttributes;if((bt.position!==void 0||bt.normal!==void 0||bt.color!==void 0)&&Q.update(U,O,vt),(St||Te.receiveShadow!==U.receiveShadow)&&(Te.receiveShadow=U.receiveShadow,nt.setValue(b,"receiveShadow",U.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(At.envMap.value=fe,At.flipEnvMap.value=fe.isCubeTexture&&fe.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&L.environment!==null&&(At.envMapIntensity.value=L.environmentIntensity),St&&(nt.setValue(b,"toneMappingExposure",M.toneMappingExposure),Te.needsLights&&ta(At,Gn),J&&B.fog===!0&&Z.refreshFogUniforms(At,J),Z.refreshMaterialUniforms(At,B,G,te,f.state.transmissionRenderTarget[_.id]),br.upload(b,Di(Te),At,Ie)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(br.upload(b,Di(Te),At,Ie),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&nt.setValue(b,"center",U.center),nt.setValue(b,"modelViewMatrix",U.modelViewMatrix),nt.setValue(b,"normalMatrix",U.normalMatrix),nt.setValue(b,"modelMatrix",U.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){const mt=B.uniformsGroups;for(let xt=0,Fr=mt.length;xt<Fr;xt++){const ln=mt[xt];Le.update(ln,vt),Le.bind(ln,vt)}}return vt}function ta(_,L){_.ambientLightColor.needsUpdate=L,_.lightProbe.needsUpdate=L,_.directionalLights.needsUpdate=L,_.directionalLightShadows.needsUpdate=L,_.pointLights.needsUpdate=L,_.pointLightShadows.needsUpdate=L,_.spotLights.needsUpdate=L,_.spotLightShadows.needsUpdate=L,_.rectAreaLights.needsUpdate=L,_.hemisphereLights.needsUpdate=L}function na(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(_,L,O){const B=ge.get(_);B.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),ge.get(_.texture).__webglTexture=L,ge.get(_.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:O,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,L){const O=ge.get(_);O.__webglFramebuffer=L,O.__useDefaultFramebuffer=L===void 0};const ra=b.createFramebuffer();this.setRenderTarget=function(_,L=0,O=0){F=_,R=L,w=O;let B=!0,U=null,J=!1,se=!1;if(_){const fe=ge.get(_);if(fe.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(b.FRAMEBUFFER,null),B=!1;else if(fe.__webglFramebuffer===void 0)Ie.setupRenderTarget(_);else if(fe.__hasExternalTextures)Ie.rebindTextures(_,ge.get(_.texture).__webglTexture,ge.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){const Ee=_.depthTexture;if(fe.__boundDepthTexture!==Ee){if(Ee!==null&&ge.has(Ee)&&(_.width!==Ee.image.width||_.height!==Ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(_)}}const Ae=_.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(se=!0);const we=ge.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(we[L])?U=we[L][O]:U=we[L],J=!0):_.samples>0&&Ie.useMultisampledRTT(_)===!1?U=ge.get(_).__webglMultisampledFramebuffer:Array.isArray(we)?U=we[O]:U=we,D.copy(_.viewport),z.copy(_.scissor),H=_.scissorTest}else D.copy(Me).multiplyScalar(G).floor(),z.copy(Ne).multiplyScalar(G).floor(),H=Ze;if(O!==0&&(U=ra),me.bindFramebuffer(b.FRAMEBUFFER,U)&&B&&me.drawBuffers(_,U),me.viewport(D),me.scissor(z),me.setScissorTest(H),J){const fe=ge.get(_.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+L,fe.__webglTexture,O)}else if(se){const fe=L;for(let Ae=0;Ae<_.textures.length;Ae++){const we=ge.get(_.textures[Ae]);b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0+Ae,we.__webglTexture,O,fe)}}else if(_!==null&&O!==0){const fe=ge.get(_.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,fe.__webglTexture,O)}S=-1},this.readRenderTargetPixels=function(_,L,O,B,U,J,se,de=0){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let fe=ge.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&se!==void 0&&(fe=fe[se]),fe){me.bindFramebuffer(b.FRAMEBUFFER,fe);try{const Ae=_.textures[de],we=Ae.format,Ee=Ae.type;if(!Re.textureFormatReadable(we)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Re.textureTypeReadable(Ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=_.width-B&&O>=0&&O<=_.height-U&&(_.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+de),b.readPixels(L,O,B,U,ye.convert(we),ye.convert(Ee),J))}finally{const Ae=F!==null?ge.get(F).__webglFramebuffer:null;me.bindFramebuffer(b.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(_,L,O,B,U,J,se,de=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let fe=ge.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&se!==void 0&&(fe=fe[se]),fe)if(L>=0&&L<=_.width-B&&O>=0&&O<=_.height-U){me.bindFramebuffer(b.FRAMEBUFFER,fe);const Ae=_.textures[de],we=Ae.format,Ee=Ae.type;if(!Re.textureFormatReadable(we))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Re.textureTypeReadable(Ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Oe=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,Oe),b.bufferData(b.PIXEL_PACK_BUFFER,J.byteLength,b.STREAM_READ),_.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+de),b.readPixels(L,O,B,U,ye.convert(we),ye.convert(Ee),0);const qe=F!==null?ge.get(F).__webglFramebuffer:null;me.bindFramebuffer(b.FRAMEBUFFER,qe);const rt=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await la(b,rt,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,Oe),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,J),b.deleteBuffer(Oe),b.deleteSync(rt),J}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,L=null,O=0){const B=Math.pow(2,-O),U=Math.floor(_.image.width*B),J=Math.floor(_.image.height*B),se=L!==null?L.x:0,de=L!==null?L.y:0;Ie.setTexture2D(_,0),b.copyTexSubImage2D(b.TEXTURE_2D,O,0,0,se,de,U,J),me.unbindTexture()};const ia=b.createFramebuffer(),oa=b.createFramebuffer();this.copyTextureToTexture=function(_,L,O=null,B=null,U=0,J=null){J===null&&(U!==0?($n("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),J=U,U=0):J=0);let se,de,fe,Ae,we,Ee,Oe,qe,rt;const je=_.isCompressedTexture?_.mipmaps[J]:_.image;if(O!==null)se=O.max.x-O.min.x,de=O.max.y-O.min.y,fe=O.isBox3?O.max.z-O.min.z:1,Ae=O.min.x,we=O.min.y,Ee=O.isBox3?O.min.z:0;else{const bt=Math.pow(2,-U);se=Math.floor(je.width*bt),de=Math.floor(je.height*bt),_.isDataArrayTexture?fe=je.depth:_.isData3DTexture?fe=Math.floor(je.depth*bt):fe=1,Ae=0,we=0,Ee=0}B!==null?(Oe=B.x,qe=B.y,rt=B.z):(Oe=0,qe=0,rt=0);const Ke=ye.convert(L.format),Te=ye.convert(L.type);let tt;L.isData3DTexture?(Ie.setTexture3D(L,0),tt=b.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Ie.setTexture2DArray(L,0),tt=b.TEXTURE_2D_ARRAY):(Ie.setTexture2D(L,0),tt=b.TEXTURE_2D),b.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,L.flipY),b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),b.pixelStorei(b.UNPACK_ALIGNMENT,L.unpackAlignment);const Ge=b.getParameter(b.UNPACK_ROW_LENGTH),vt=b.getParameter(b.UNPACK_IMAGE_HEIGHT),vn=b.getParameter(b.UNPACK_SKIP_PIXELS),St=b.getParameter(b.UNPACK_SKIP_ROWS),Gn=b.getParameter(b.UNPACK_SKIP_IMAGES);b.pixelStorei(b.UNPACK_ROW_LENGTH,je.width),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,je.height),b.pixelStorei(b.UNPACK_SKIP_PIXELS,Ae),b.pixelStorei(b.UNPACK_SKIP_ROWS,we),b.pixelStorei(b.UNPACK_SKIP_IMAGES,Ee);const nt=_.isDataArrayTexture||_.isData3DTexture,At=L.isDataArrayTexture||L.isData3DTexture;if(_.isDepthTexture){const bt=ge.get(_),mt=ge.get(L),xt=ge.get(bt.__renderTarget),Fr=ge.get(mt.__renderTarget);me.bindFramebuffer(b.READ_FRAMEBUFFER,xt.__webglFramebuffer),me.bindFramebuffer(b.DRAW_FRAMEBUFFER,Fr.__webglFramebuffer);for(let ln=0;ln<fe;ln++)nt&&(b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,ge.get(_).__webglTexture,U,Ee+ln),b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,ge.get(L).__webglTexture,J,rt+ln)),b.blitFramebuffer(Ae,we,se,de,Oe,qe,se,de,b.DEPTH_BUFFER_BIT,b.NEAREST);me.bindFramebuffer(b.READ_FRAMEBUFFER,null),me.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(U!==0||_.isRenderTargetTexture||ge.has(_)){const bt=ge.get(_),mt=ge.get(L);me.bindFramebuffer(b.READ_FRAMEBUFFER,ia),me.bindFramebuffer(b.DRAW_FRAMEBUFFER,oa);for(let xt=0;xt<fe;xt++)nt?b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,bt.__webglTexture,U,Ee+xt):b.framebufferTexture2D(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,bt.__webglTexture,U),At?b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,mt.__webglTexture,J,rt+xt):b.framebufferTexture2D(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,mt.__webglTexture,J),U!==0?b.blitFramebuffer(Ae,we,se,de,Oe,qe,se,de,b.COLOR_BUFFER_BIT,b.NEAREST):At?b.copyTexSubImage3D(tt,J,Oe,qe,rt+xt,Ae,we,se,de):b.copyTexSubImage2D(tt,J,Oe,qe,Ae,we,se,de);me.bindFramebuffer(b.READ_FRAMEBUFFER,null),me.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else At?_.isDataTexture||_.isData3DTexture?b.texSubImage3D(tt,J,Oe,qe,rt,se,de,fe,Ke,Te,je.data):L.isCompressedArrayTexture?b.compressedTexSubImage3D(tt,J,Oe,qe,rt,se,de,fe,Ke,je.data):b.texSubImage3D(tt,J,Oe,qe,rt,se,de,fe,Ke,Te,je):_.isDataTexture?b.texSubImage2D(b.TEXTURE_2D,J,Oe,qe,se,de,Ke,Te,je.data):_.isCompressedTexture?b.compressedTexSubImage2D(b.TEXTURE_2D,J,Oe,qe,je.width,je.height,Ke,je.data):b.texSubImage2D(b.TEXTURE_2D,J,Oe,qe,se,de,Ke,Te,je);b.pixelStorei(b.UNPACK_ROW_LENGTH,Ge),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,vt),b.pixelStorei(b.UNPACK_SKIP_PIXELS,vn),b.pixelStorei(b.UNPACK_SKIP_ROWS,St),b.pixelStorei(b.UNPACK_SKIP_IMAGES,Gn),J===0&&L.generateMipmaps&&b.generateMipmap(tt),me.unbindTexture()},this.initRenderTarget=function(_){ge.get(_).__webglFramebuffer===void 0&&Ie.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Ie.setTextureCube(_,0):_.isData3DTexture?Ie.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Ie.setTexture2DArray(_,0):Ie.setTexture2D(_,0),me.unbindTexture()},this.resetState=function(){R=0,w=0,F=null,me.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ve._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ve._getUnpackColorSpace()}}const A1=["Bead","Petal","Prism","Shard","Rod"],Zn=1100,Ur=Math.PI/180;function b1(r){let e=r>>>0;return()=>(e=Math.imul(1664525,e)+1013904223>>>0,e/4294967296)}function R1(r,e,t){const n=Math.cos(t),i=Math.sin(t);return{x:.5+((r-.5)*n-e*i),y:(r-.5)*i+e*n}}function Ko(r){return Math.PI/r}function Z1(r){return(180/r).toFixed(1).replace(/\.0$/,"")+"°"}function Zo(r){return[3,2,6][r]??3}function $1(r,e,t){const n=Ko(e?Zo(t):r),i=e?t===1?.41:.61:1.04,o=Math.tan(.5*n),a=e&&t===2?i*Math.cos(n*.5):i,s=e&&t===2?a/Math.cos(n):i;return[{x:0,y:0},{x:a,y:-o*a},{x:s,y:o*s}]}function mi(r,e,t=!1){const n=b1(r),i=[],o=Ko(e)*.5;function a(h,u,d,m,x,y,p=n()){i.push({x:h,y:u,rx:d,ry:m,angle:x,form:y,tone:p,color:""})}const s=t?.032:.024+n()*.029;t&&(a(.001,1e-4,.008,.008,0,0,.85),a(.016,6e-4,.0038,.0065,0,0,.15),a(.027,0,.0038,.006,0,0,.62),a(.042,.003,.0055,.005,0,0,.5),a(.066,5e-4,.018,.007,3,1,.82),a(.087,.0109,.0052,.0054,0,0,.45),a(.097,-.0065,.011,.0055,-34,1,.4),a(.108,.0045,.009,.0065,15,0,.98),a(.125,-.011,.012,.0087,-16,0,.72),a(.13,.009,.014,.009,26,1,.43),a(.147,-5e-4,.012,.0079,8,2,.87),a(.157,.016,.009,.007,12,0,.96),a(.158,-.017,.006,.008,0,0,.62));const c=t?.178:.012;for(let h=0;h<54;h++){const u=c+h*s;if(u>1.05)break;const d=Math.max(1,Math.round(2*o*u/(t?.0205:.022+n()*.021))),m=2*o/d,x=h%2*.46,y=.006*Math.cos(12*u);for(let p=0;p<d+(x>0?1:0);p++){const f=(p+.5-x)/d,A=-o+(f+(n()-.5)*.23/d)*2*o,T=u+y*Math.cos(f*Math.PI)+.004*Math.sin(f*Math.PI*2+h*1.42)+(n()-.5)*.004,M=T*Math.cos(A),P=T*Math.sin(A),R=Math.sin(h*1.7+Math.PI*f),w=t?n()>.72?n()>.3?1:2:0:Math.floor(n()*5),F=s*(t?.37+n()*.17:.27+n()*.62),S=Math.max(.004,m*u*(t?.34+n()*.13:.29+n()*.52));a(M,P,F,S,A/Ur+R*(t?16:57),w)}}const l=t?.039:.037+n()*.019;for(let h=-.62;h<=.623;h+=l*.85)for(let u=-.12;u<=1.13;u+=l){const d=u+(n()-.5)*l*.76,m=h+(n()-.5)*l*.72;Math.hypot(d-.5,m)>.625||Math.abs(m)<Math.max(0,d)*Math.tan(o)+.011||a(d,m,l*(.35+n()*.48),l*(.22+n()*.3),n()*180,Math.floor(n()*5))}return i.slice(0,Zn-40)}function j1(r,e){return{form:r,x:.26+.09*(e%6),y:0,rx:[.032,.062,.044,.055,.079][r],ry:[.032,.024,.033,.038,.014][r],angle:0,tone:.6,color:""}}function w1(r){return!!r&&[r.x,r.y,r.rx,r.ry,r.angle,r.tone].every(Number.isFinite)&&r.rx>=5e-4&&r.rx<=.5&&r.ry>=5e-4&&r.ry<=.5&&Math.abs(r.x)<=3&&Math.abs(r.y)<=3&&Math.abs(r.angle)<=3600&&Number.isInteger(r.form)&&r.form>=0&&r.form<A1.length&&r.tone>=0&&r.tone<=1&&typeof r.color=="string"&&(!r.color||/^#[0-9a-f]{6}$/i.test(r.color))}const jn={single:{name:"Single",columns:1,rows:1},side:{name:"Side by side",columns:2,rows:1},stacked:{name:"Stacked",columns:1,rows:2},triptych:{name:"Triptych",columns:3,rows:1},quad:{name:"2 × 2",columns:2,rows:2},nine:{name:"3 × 3",columns:3,rows:3},custom:{name:"Custom grid",columns:3,rows:2}},C1=6;function Si(r="single"){const{columns:e,rows:t}=jn[r];return{layout:r,columns:e,rows:t,gap:0,background:"#000000",frames:Array.from({length:e*t},()=>({}))}}function J1(r,e,t=jn[e].columns,n=jn[e].rows){r.layout=e,r.columns=t,r.rows=n,r.frames=Array.from({length:t*n},(i,o)=>r.frames[o]??{})}function Tr(r,e){return r.frames[e].phase??Math.round(360*e/r.frames.length)}function P1(r,e){return r.composition.frames[e].pattern??r}function Q1(r){const{composition:e,...t}=r;return structuredClone(t)}function D1(r,e){const t=i=>Number.isInteger(i)&&i>=1&&i<=C1;if(!r||typeof r.layout!="string"||!Object.hasOwn(jn,r.layout)||!t(r.columns)||!t(r.rows)||!Number.isInteger(r.gap)||r.gap<0||r.gap>20||typeof r.background!="string"||!/^#[0-9a-f]{6}$/i.test(r.background)||!Array.isArray(r.frames)||r.frames.length!==r.columns*r.rows)return!1;const n=jn[r.layout];if(r.layout!=="custom"&&(r.columns!==n.columns||r.rows!==n.rows))return!1;for(const i of r.frames){if(!i||typeof i!="object"||Array.isArray(i)||i.phase!==void 0&&(!Number.isInteger(i.phase)||i.phase<0||i.phase>360))return!1;if(i.pattern!==void 0){if(!i.pattern||typeof i.pattern!="object"||"composition"in i.pattern)return!1;e(i.pattern)}}return!0}function L1(r,e,t){const{columns:n,rows:i}=r,o=Math.round(Math.min(e/n,t/i)*r.gap/100),a=c=>Math.round((e-o)*c/n),s=c=>Math.round((t-o)*c/i);return r.frames.map((c,l)=>{const h=l%n,u=Math.floor(l/n),d=o+a(h),m=o+s(u);return{x:d,y:m,width:Math.max(1,a(h+1)-d),height:Math.max(1,s(u+1)-m)}})}function e2(r,e,t){return r.findIndex(n=>e>=n.x&&e<n.x+n.width&&t>=n.y&&t<n.y+n.height)}const Bt=12,t2={symmetry:"Symmetry",rotation:"Barrel rotation",size:"Piece size",refraction:"Refraction",tumble:"Tumble",spacing:"Ring spacing",phase:"Wave phase",depth:"Depth",palette:"Palette",glow:"Glow",camera:"Camera"},Mi=["symmetry","rotation","size","refraction","tumble","spacing","phase","depth","palette","glow"],gi=[...Mi,"camera"],Pr={symmetry:[3,24,1],rotation:[-180,180,1],size:[35,180,1],refraction:[0,100,1],tumble:[0,100,1],spacing:[.6,1.65,.01],phase:[0,360,1],depth:[0,100,1],glow:[0,100,1]},Ei=[{name:"Amber & Cyan",colors:["9f2106","ff750e","ffe78a","00566b","0fe4fa","b8ffff"]},{name:"Supernova",colors:["920926","ff4668","ffd392","35118b","9960ff","ffcaff"]},{name:"Glacier",colors:["123076","408afc","dcfaff","05484d","1cf6ce","d7ffd9"]},{name:"Ember",colors:["7a1005","ff4514","ffb455","b34e06","ffc35e","fffbc5"]},{name:"Aurora",colors:["1b225f","8064e8","ffc4fc","056542","93f885","eafdb3"]},{name:"Orchid",colors:["5e085e","ef52aa","ffebcb","2b2f86","57a8ff","c3ffff"]},{name:"Silver",colors:["423a3a","af9e91","fff3d7","2c3543","90aeca","f7ffff"]},{name:"Prismatic",colors:["5e022f","ef1846","ffd0ab","251a7f","3254ef","d3e8ff"]}],Rr=r=>typeof r=="number"?Ei[r].colors:r,U1={pitch:0,yaw:0,zoom:1},Eo=(r,e,t)=>Math.min(t,Math.max(e,r)),Zt=r=>r-Bt*Math.floor(r/Bt),Ti=r=>Math.round(r*60)/60,Dt=r=>structuredClone(r);function I1(){const r={composition:Si(),name:"Amber Bloom",motion:"outward",style:"flat",seed:24816,mirrors:2,triangle:0,pieces:mi(24816,12,!0),holdPieces:!1,values:{symmetry:12,rotation:0,size:100,refraction:26,tumble:1,spacing:1,phase:0,depth:62,palette:0,glow:52,camera:{...U1}},tracks:{},locks:[]},e={...r,name:"Event Horizon",motion:"inward",seed:61305,pieces:mi(61305,10,!0),values:{...r.values,symmetry:10,spacing:.88,depth:73,palette:1,glow:68}},t={name:"Amber Bloom",motion:"outward",style:"relief",seed:83161,mirrors:2,triangle:0,holdPieces:!1,values:{symmetry:10,rotation:-33.67800000000011,size:111,refraction:73,tumble:19,spacing:.7,phase:293,depth:82,palette:5,glow:23,camera:{pitch:0,yaw:0,zoom:1}},tracks:{size:[{time:0,value:63},{time:4.016666666666667,value:67},{time:8.083333333333334,value:93}],spacing:[{time:2.066666666666667,value:.7},{time:9.95,value:.9}]},locks:[],pieces:[{x:.013939926153570956,y:.00031520439625420347,rx:.010244887671957822,ry:.004,angle:58.29533000497825,form:1,tone:.8364906089846045,color:""},{x:.055979458644596476,y:-.00906513134423484,rx:.018753031622121396,ry:.011379425338998835,angle:45.96027259247381,form:2,tone:.8817381677217782,color:""},{x:.046660197862795766,y:.00712723787917801,rx:.03210838716033921,ry:.005692800940842233,angle:-46.4740436676365,form:1,tone:.009570727124810219,color:""},{x:.08649339073928548,y:.0006887038331926372,rx:.026796373151210452,ry:.015160437026576053,angle:-54.65128883517846,form:4,tone:.35107457381673157,color:""},{x:.11816255692821685,y:-.016140273129745735,rx:.019306265825048078,ry:.021025417728970996,angle:-57.43316000636213,form:0,tone:.008696248289197683,color:""},{x:.11749670520486251,y:.017150876046337967,rx:.026634684127110415,ry:.011997263350448952,angle:57.959803338473,form:3,tone:.7739939196035266,color:""},{x:.1647349932781348,y:-.0031351772051402024,rx:.011110071400846728,ry:.01651268948682835,angle:48.46535588398882,form:3,tone:.48480013222433627,color:""},{x:.19741528725647545,y:-.02543134004658269,rx:.021712478403560283,ry:.01103044002235965,angle:35.928814770904,form:0,tone:.28291173139587045,color:""},{x:.19455595103499268,y:.0035767647120311637,rx:.01681740243446276,ry:.021180095100490445,angle:-36.051578117171346,form:4,tone:.42374440655112267,color:""},{x:.20584859874740388,y:.030067995849382766,rx:.026913982305101426,ry:.02100932924744515,angle:-34.95897997236765,form:3,tone:.12895408039912581,color:""},{x:.23034614546116738,y:-.01770551088381204,rx:.022576310406615334,ry:.0223571825891048,angle:-61.39243482963519,form:3,tone:.300798102049157,color:""},{x:.24166869727108278,y:.014867861737619673,rx:.021483835469628,ry:.018927986870750976,angle:2.9404658297339124,form:0,tone:.8311875856015831,color:""},{x:.26532943041960555,y:-.03393322367166352,rx:.032133857636325626,ry:.031662116562333614,angle:-39.63894393452519,form:0,tone:.9510145694948733,color:""},{x:.27746410657783854,y:.003976000074745222,rx:.010509773082649531,ry:.02312637991011276,angle:47.750921855571,form:2,tone:.6771616972982883,color:""},{x:.27620091399051977,y:.044205363230239686,rx:.02874923532640675,ry:.025200924479697413,angle:41.44384728932151,form:2,tone:.4272333434782922,color:""},{x:.3082750734703378,y:-.018351298506318968,rx:.012279664558254924,ry:.019169041572075173,angle:51.84612642909027,form:0,tone:.42061977717094123,color:""},{x:.3144671937991422,y:.02114887256396646,rx:.019231667275965997,ry:.014101903145883077,angle:-10.156796407607347,form:4,tone:.9569873085711151,color:""},{x:.34448637451415776,y:-.04613700357518638,rx:.015018032913432214,ry:.017324401482356793,angle:12.775135090398017,form:2,tone:.6778914020396769,color:""},{x:.3516029578359903,y:-.016008535878470825,rx:.015678057099823894,ry:.019780157067902072,angle:-38.497802042970264,form:4,tone:.6519124917685986,color:""},{x:.3460580439813664,y:.020666932716576804,rx:.01161392087147592,ry:.0198670475293543,angle:-52.876570854248875,form:4,tone:.3289490765891969,color:""},{x:.34817509469683766,y:.0490620182050956,rx:.017218187912864173,ry:.019612657642697047,angle:-12.382507656642842,form:4,tone:.7091025738045573,color:""},{x:.3869946972654373,y:-.039869069516756714,rx:.0236073048888044,ry:.01781991182334107,angle:-62.51239698701143,form:3,tone:.7109541839454323,color:""},{x:.3854235374383523,y:-.015355755966656183,rx:.015598785837777742,ry:.014820161715157935,angle:-37.74286296408911,form:4,tone:.8628477992024273,color:""},{x:.38558628702557923,y:.016745885832147846,rx:.011679469266373772,ry:.009379615000224727,angle:8.967281819142944,form:2,tone:.15915122372098267,color:""},{x:.38835261912802693,y:.04127962140654255,rx:.026655603870909463,ry:.008318136697254296,angle:50.6935810795022,form:3,tone:.16883749212138355,color:""},{x:.42182652668411214,y:-.060994948344826105,rx:.023350907450138018,ry:.019658580934307925,angle:-14.946110476728299,form:0,tone:.8731099171563983,color:""},{x:.41953698909726084,y:-.02865697074717142,rx:.020792643476328844,ry:.018988051070402474,angle:31.365982923254034,form:1,tone:.3206951511092484,color:""},{x:.42502954097402906,y:4453918724772882e-20,rx:.022865379836403403,ry:.010989138171907126,angle:56.608690339397,form:3,tone:.24919398315250874,color:""},{x:.4265715646212722,y:.03420638993391457,rx:.011752942953191053,ry:.01004077155096422,angle:49.3594041611229,form:0,tone:.4287538263015449,color:""},{x:.4192487111619133,y:.06290028526234742,rx:.026806215133130855,ry:.01410953078928973,angle:15.250826483003145,form:2,tone:.2613134467974305,color:""},{x:.45842004991904856,y:-.053996640638127126,rx:.016055527990822015,ry:.016437435566468935,angle:48.6287654393385,form:4,tone:.02886285656131804,color:""},{x:.4639914530466825,y:-.03480739318486734,rx:.019266283371235798,ry:.014264694787625152,angle:36.826841972739956,form:4,tone:.9529478920157999,color:""},{x:.4656801559211221,y:-.009422285958230636,rx:.022232129973145796,ry:.007942959143362013,angle:14.710972972094714,form:3,tone:.48153325472958386,color:""},{x:.46358999598906037,y:.010410370658761865,rx:.025047326131983245,ry:.011661633400919599,angle:-12.342741155727724,form:2,tone:.31308664637617767,color:""},{x:.4594507556485011,y:.03430749361908838,rx:.01977892669948271,ry:.015800518540647946,angle:-35.20610791840163,form:4,tone:.9232118560466915,color:""},{x:.45232948889430186,y:.053835270772290646,rx:.014069593989303344,ry:.014990457281043278,angle:-47.95884884574587,form:4,tone:.2829085716512054,color:""},{x:.4989988059665602,y:-.07381556066128896,rx:.016136436708266,ry:.01478323734724886,angle:-16.383635536349182,form:4,tone:.7908174321055412,color:""},{x:.504081203319141,y:-.03358931191290888,rx:.018258399762003837,ry:.020409629944614253,angle:-49.35645637502978,form:0,tone:.5428864001296461,color:""},{x:.4986286727933361,y:-.0008585051674657374,rx:.01198026864953145,ry:.01830436081325436,angle:-56.5388311707242,form:1,tone:.21444643940776587,color:""},{x:.4896393150391919,y:.038007608979319235,rx:.02781001885153532,ry:.01682178440092823,angle:-29.83565992937735,form:4,tone:.6267137457616627,color:""},{x:.4860035454250265,y:.07483398553446782,rx:.023788855968570995,ry:.01781340970518043,angle:16.722604019172287,form:4,tone:.6252015139907598,color:""},{x:.5421507927084588,y:-.05694118024830233,rx:.019173471366155263,ry:.01134519848734922,angle:-52.027925743844584,form:4,tone:.29601463046856225,color:""},{x:.5381919004341343,y:-.014896682527070706,rx:.02536062152207718,ry:.022205841903289097,angle:-10.365107850577367,form:3,tone:.23268356989137828,color:""},{x:.5321493694569037,y:.022114838109853603,rx:.01455991803418076,ry:.02597910081289196,angle:35.99568176171363,form:3,tone:.9508443588856608,color:""},{x:.5300971326426083,y:.056485426069210976,rx:.015687155798427808,ry:.012827419270360614,angle:62.40208751178497,form:1,tone:.3954890330787748,color:""},{x:.5766208546826136,y:-.08368112502868448,rx:.033308213656754106,ry:.012506649108974905,angle:13.539451103167087,form:0,tone:.3861025255173445,color:""},{x:.5730120436608067,y:-.0475763729038663,rx:.030092538581666054,ry:.011174603692918105,angle:43.84502665807629,form:3,tone:.7304498101584613,color:""},{x:.5710924941048179,y:-.017214142758172624,rx:.020643200067600433,ry:.025782459680316675,angle:55.099146840010754,form:1,tone:.4703322248533368,color:""},{x:.5717960281826431,y:.021272309916471378,rx:.014792685484733852,ry:.02222536982731503,angle:45.48509425437494,form:4,tone:.299773468170315,color:""},{x:.5731736163126867,y:.05182590198414959,rx:.010428113758820728,ry:.017555590215383342,angle:18.490021440350432,form:0,tone:.02635052427649498,color:""},{x:.5650486436014821,y:.08136601154954924,rx:.02299804121896144,ry:.012570521389932017,angle:-13.602592993938277,form:0,tone:.828401533421129,color:""},{x:.6068167342926686,y:-.07407051900111167,rx:.02655826939213361,ry:.016280069687519712,angle:34.42451708075697,form:0,tone:.5296618777792901,color:""},{x:.6105393199453237,y:-.042503314435476475,rx:.02284712601422344,ry:.009951216994004213,angle:12.258857771005124,form:3,tone:.1752890741918236,color:""},{x:.6120761064189214,y:-.016029933284473656,rx:.010997361736889397,ry:.019128053874610827,angle:-14.75357325244261,form:2,tone:.8413329513277858,color:""},{x:.6164244856348872,y:.017826600503319693,rx:.027551982344555845,ry:.023491627192737497,angle:-37.54015407231967,form:3,tone:.786257577361539,color:""},{x:.612169265824517,y:.04465919135199752,rx:.01091327474825433,ry:.020105762727698023,angle:-50.46474632004206,form:4,tone:.6493255987297744,color:""},{x:.6025164373557143,y:.07490684386798827,rx:.015974410779723176,ry:.017404193360102713,angle:-48.35094749332252,form:4,tone:.26717042946256697,color:""},{x:.6413526697080424,y:-.09037005662841241,rx:.030099202173321092,ry:.009553465062396516,angle:-42.123412867771144,form:4,tone:.21515307249501348,color:""},{x:.6446864377369005,y:-.06621763783297252,rx:.014140694114338012,ry:.016150321762621645,angle:-54.849614629182085,form:1,tone:.6861515659838915,color:""},{x:.6501111879295537,y:-.04464431289816087,rx:.029011716914210884,ry:.010569402816875382,angle:-60.338284945784885,form:4,tone:.2767937961034477,color:""},{x:.6541659765957019,y:-.022807292698133315,rx:.03262299777974437,ry:.009331373220457415,angle:-57.24343542326772,form:4,tone:.4401736194267869,color:""},{x:.6520640839600114,y:-.000514755884212981,rx:.010887721834977679,ry:.00778266332252195,angle:-45.7178718727079,form:0,tone:.19883455568924546,color:""},{x:.6494699453208924,y:.0231894151982422,rx:.028143189806814326,ry:.014035408117040243,angle:-27.10050681682951,form:0,tone:.28007519245147705,color:""},{x:.6446927794155956,y:.04648018168343276,rx:.027573611998397706,ry:.015831513751988203,angle:-4.057322999942517,form:0,tone:.06834748527035117,color:""},{x:.6432212519698106,y:.06919565197263228,rx:.028772464542962506,ry:.01848427666392063,angle:20.16891670045686,form:3,tone:.6651532268151641,color:""},{x:.6396265683209545,y:.09241927950643943,rx:.013779150875301375,ry:.018366541802174806,angle:42.32466438513949,form:3,tone:.7189142708666623,color:""},{x:.682523043938293,y:-.08608875273627334,rx:.021709417572085797,ry:.006551339829991196,angle:-41.29275311150561,form:1,tone:.9431554654147476,color:""},{x:.6864199590984303,y:-.06763304195772128,rx:.023535594610912685,ry:.017258506499577473,angle:-22.053571658543795,form:0,tone:.18156057712621987,color:""},{x:.6882920128088742,y:-.04447008180782578,rx:.014031333712240345,ry:.008336958291444692,angle:-.4643672895044313,form:0,tone:.9860861978959292,color:""},{x:.6868090645515913,y:-.022481340577782158,rx:.02470203958503581,ry:.014080955090344857,angle:20.626384603811825,form:3,tone:.9095579872373492,color:""},{x:.6834239838029107,y:-.0012730860795968964,rx:.019073424862363412,ry:.009907706412384492,angle:38.94931782992305,form:2,tone:.7212286924477667,color:""},{x:.6826624645005879,y:.021298139090152348,rx:.022386035863781403,ry:.010410742379195355,angle:52.68715241310666,form:3,tone:.9536054648924619,color:""},{x:.6848346657952213,y:.04288278633888729,rx:.013386575444139239,ry:.00781031456685001,angle:60.18805481650731,form:4,tone:.8887455600779504,color:""},{x:.6852051809220929,y:.06512363244201874,rx:.028248384622488923,ry:.016970024677665115,angle:60.911650561523196,form:1,tone:.8227655387017876,color:""},{x:.6840863898160049,y:.08499157133866572,rx:.026787359715204732,ry:.008825014940284896,angle:54.75003896202304,form:1,tone:.46391064836643636,color:""},{x:.7152193556713126,y:-.10079345054447328,rx:.012792091230846209,ry:.01731457980784483,angle:36.558288360549135,form:3,tone:.6098680235445499,color:""},{x:.7173996267972982,y:-.07745476330180419,rx:.03156548844269361,ry:.014867496797232139,angle:47.877681999276945,form:0,tone:.07145533477887511,color:""},{x:.7201388869753568,y:-.056716309854422386,rx:.01942739999443857,ry:.009397453312979325,angle:52.47848043881197,form:1,tone:.06263994704931974,color:""},{x:.7204943906966085,y:-.030802253150910067,rx:.012061972691165514,ry:.0154783200119641,angle:50.602680562497596,form:1,tone:.2597653907723725,color:""},{x:.7213035458769663,y:-.011987710574148115,rx:.02396473630345617,ry:.0075893925838369436,angle:41.76885733329218,form:3,tone:.4813158232718706,color:""},{x:.722196522383507,y:.012148964515767541,rx:.02178155908831377,ry:.014033160463512506,angle:28.202291171916244,form:0,tone:.2950384500436485,color:""},{x:.7239389940130457,y:.03335246526952454,rx:.021926084123009944,ry:.008298504531484278,angle:11.108508610137664,form:3,tone:.5455523962154984,color:""},{x:.7265133748294127,y:.06049226956140571,rx:.010531062925553638,ry:.006756568618165188,angle:-6.5591254890059005,form:2,tone:.3047633641399443,color:""},{x:.7262709639035101,y:.08179563695462666,rx:.011009670905452669,ry:.007702031260152788,angle:-23.3173065971256,form:2,tone:.6116612255573273,color:""},{x:.7248870273677132,y:.10590543354886456,rx:.02166366805853557,ry:.00891431168371742,angle:-36.267901599569356,form:4,tone:.7557730092667043,color:""},{x:.746917467131785,y:-.09353205357570027,rx:.010548255828358093,ry:.009050024523194604,angle:13.004356375494048,form:4,tone:.17084357398562133,color:""},{x:.752291190353241,y:-.06647360216491732,rx:.016463318479319023,ry:.010264587021749977,angle:-6.846507952210784,form:0,tone:.39243078068830073,color:""},{x:.7549561527912124,y:-.04306997702359567,rx:.026203141366625233,ry:.008647879963465442,angle:-26.727379302980495,form:1,tone:.6513445058371872,color:""},{x:.7586603609091714,y:-.01385726514472905,rx:.018092071300789006,ry:.01945425860875691,angle:-42.60205667814795,form:0,tone:.8751982164103538,color:""},{x:.7639102371250985,y:.013933611456308429,rx:.028643944590985747,ry:.014644156699999338,angle:-52.27764555006164,form:4,tone:.4324167750310153,color:""},{x:.7688040333549292,y:.04290894070549181,rx:.016054884296904794,ry:.019048557655565596,angle:-53.77715903201716,form:4,tone:.8114795277360827,color:""},{x:.7673009038824637,y:.06673983316445745,rx:.024891885114057568,ry:.012381707600598002,angle:-46.9762481127017,form:2,tone:.7135087286587805,color:""},{x:.7615907505726383,y:.09472297688517703,rx:.014288273204099545,ry:.021801067504990744,angle:-31.924704323449873,form:0,tone:.7153077938128263,color:""},{x:.7805229702673667,y:-.11041907183537575,rx:.02032831809930178,ry:.01928845986117698,angle:-60.48165381700602,form:4,tone:.19323795242235065,color:""},{x:.7904968622540792,y:-.06462517522643701,rx:.0321622810246,ry:.01832911831173399,angle:-60.23522254596427,form:0,tone:.6898410888388753,color:""},{x:.8018416413129599,y:-.01607249291393156,rx:.015073846449963487,ry:.03453468728773382,angle:-38.619202242409116,form:2,tone:.806774786207825,color:""},{x:.8052468936183134,y:.019944479445928556,rx:.02470097219776182,ry:.01931442264806196,angle:-3.6488195596772153,form:1,tone:.3107339181005955,color:""},{x:.7980620619745684,y:.07155682556371326,rx:.011811555254940102,ry:.035425314649607284,angle:34.39490200864459,form:1,tone:.11178803956136107,color:""},{x:.7947676711554476,y:.1131678784452681,rx:.019522427333231156,ry:.025895616197764246,angle:60.53349820929966,form:4,tone:.9520620359107852,color:""},{x:.8263639030990618,y:-.10207180613361698,rx:.024939598189576036,ry:.02028755656496667,angle:-12.888610199724699,form:2,tone:.8663359156344086,color:""},{x:.8320053745229536,y:-.07771908271869325,rx:.011339131944522482,ry:.019541236348149017,angle:10.959210387350574,form:0,tone:.3669329748954624,color:""},{x:.835057509731852,y:-.04581831863278701,rx:.021054282380853568,ry:.023395733424407095,angle:32.81732140451734,form:0,tone:.2289460499305278,color:""},{x:.837599964099033,y:-.013853163488560444,rx:.010464024543343428,ry:.021319155680985837,angle:49.19818313158598,form:1,tone:.8164569705259055,color:""},{x:.8365841746110746,y:.013388107667299077,rx:.028789605334531298,ry:.013617638898309579,angle:57.61614546354008,form:1,tone:.2353824453894049,color:""},{x:.8334933434888152,y:.04262412901863704,rx:.020157345925122947,ry:.009016288716040734,angle:57.54843763672792,form:3,tone:.7789677602704614,color:""},{x:.8350722665304752,y:.07505501286520827,rx:.013914774939650938,ry:.010902490046319224,angle:49.36287562579274,form:2,tone:.8158006176818162,color:""},{x:.8317440945163467,y:.1062691302716719,rx:.013592772697351966,ry:.018104721855124864,angle:34.38098312356399,form:0,tone:.8331136729102582,color:""},{x:.866855062471554,y:-.12679776688321195,rx:.011700090978070562,ry:.023053636577307485,angle:48.02135289850043,form:1,tone:.041869849897921085,color:""},{x:.87019416474074,y:-.08641352260734761,rx:.016527697272496946,ry:.027499743677795025,angle:48.835999526518826,form:1,tone:.6832037516869605,color:""},{x:.8706501343567682,y:-.048146578335501324,rx:.01629696962392721,ry:.02857220422114352,angle:38.70999595368806,form:3,tone:.952955462038517,color:""},{x:.8706647180815432,y:-.016943108324132435,rx:.010913584574122955,ry:.02805091316087393,angle:19.834585774994846,form:3,tone:.8049548356793821,color:""},{x:.8694741093376726,y:.02066078133799877,rx:.020929714655836873,ry:.01858654651233942,angle:-2.76442682348291,form:1,tone:.6111618867143989,color:""},{x:.8713011506204225,y:.05461693406843229,rx:.023359477366919054,ry:.016414110029557064,angle:-24.79673812995186,form:2,tone:.13094130950048566,color:""},{x:.8742966135108157,y:.0894320445566169,rx:.019973793921125985,ry:.010881673483219518,angle:-41.17932448184828,form:1,tone:.771184777840972,color:""},{x:.8725452661398304,y:.12756245559983265,rx:.02997821358847743,ry:.010536147369570755,angle:-48.02570125314921,form:2,tone:.9110847334377468,color:""},{x:.9031793515345687,y:-.11635253700381121,rx:.014078380264054302,ry:.024383339611082726,angle:-16.176717592473036,form:3,tone:.3330485976766795,color:""},{x:.9046010045070801,y:-.07755907424820839,rx:.030994766552340618,ry:.02492328616498134,angle:-34.613131863423924,form:4,tone:.9885511959437281,color:""},{x:.9046029905815872,y:-.0491172271607767,rx:.011900172765609437,ry:.014039481658513474,angle:-49.17379414752686,form:0,tone:.1625365426298231,color:""},{x:.9075478949359541,y:-.017135528583368784,rx:.022369296704352448,ry:.022573903074984598,angle:-56.48761970680439,form:1,tone:.056270181434229016,color:""},{x:.9104967555186453,y:.015205745196051723,rx:.027578910917596983,ry:.012445094347918042,angle:-55.35419051280566,form:4,tone:.9592213246505708,color:""},{x:.9144643685612868,y:.04609117733727594,rx:.020422503620809728,ry:.014213368188452683,angle:-45.7577631149076,form:0,tone:.6539529135916382,color:""},{x:.9142918143473233,y:.07962034385594864,rx:.02529181323598058,ry:.02013349136201473,angle:-28.59287997921765,form:3,tone:.15964998467825353,color:""},{x:.9088211533841091,y:.11511300372774734,rx:.027874420084802884,ry:.021509622796204816,angle:-6.167132822842908,form:4,tone:.9752970833797008,color:""},{x:.9390787369624538,y:-.13492414424799165,rx:.019685209031652655,ry:.015062751447872273,angle:-64.86693442558587,form:0,tone:.8959576017223299,color:""},{x:.9433890548966906,y:-.10348618311924716,rx:.02390050912972618,ry:.012948876257162617,angle:-56.366609861133504,form:3,tone:.07511636894196272,color:""},{x:.9481594235188207,y:-.06793894970163307,rx:.022959176564144066,ry:.015607161172524116,angle:-39.99240418231449,form:1,tone:.18634597631171346,color:""},{x:.9496620203979144,y:-.030433942881003432,rx:.02081285426809182,ry:.024169953107822394,angle:-18.05242547285761,form:1,tone:.8828588221222162,color:""},{x:.9512952953728524,y:.003834270650874733,rx:.013743109623253157,ry:.01477307411346394,angle:6.159996520691207,form:2,tone:.5145485657267272,color:""},{x:.9507416562149985,y:.03287209199212753,rx:.02220685296580487,ry:.013546854002394136,angle:29.152592292256983,form:0,tone:.7461751708760858,color:""},{x:.9473411379605639,y:.06882077893645476,rx:.021156596616453898,ry:.010201157535778431,angle:48.4339501238364,form:2,tone:.13937136018648744,color:""},{x:.9428036303006864,y:.1015443077790503,rx:.016744812933724543,ry:.01333436479340057,angle:60.79174211909748,form:1,tone:.6119226291775703,color:""},{x:.9332923554777359,y:.1375076907210857,rx:.02199689124412452,ry:.013088801464799684,angle:65.07223288532848,form:2,tone:.7004682808183134,color:""},{x:.98241400438771,y:-.1264737081777331,rx:.030538050833786887,ry:.012778507274274535,angle:12.770658477318683,form:2,tone:.8197251956444234,color:""},{x:.9874906940911221,y:-.10401437520102436,rx:.02337247299871656,ry:.01891305637128291,angle:28.305570534387318,form:3,tone:.8598052321467549,color:""},{x:.9913588670196269,y:-.07713532521400256,rx:.018020452504420477,ry:.016096567699436917,angle:41.301153472128675,form:2,tone:.42084339796565473,color:""},{x:.9924240633244318,y:-.051027100450316026,rx:.022638190723676628,ry:.015018929641856464,angle:50.53222735308367,form:3,tone:.37301526335068047,color:""},{x:.9912082334919726,y:-.025934800253209333,rx:.021994127448858307,ry:.011256293239840091,angle:55.36987471595448,form:4,tone:.18334417114965618,color:""},{x:.9914439372709547,y:-.0018202635741794955,rx:.015349242828952758,ry:.01120373208214166,angle:55.54938893128309,form:3,tone:.6337626839522272,color:""},{x:.9845614934141756,y:.023024511894526187,rx:.022864875562232698,ry:.007853913778945648,angle:51.27134302530324,form:3,tone:.4700974931474775,color:""},{x:.9797656458213849,y:.049548647980945174,rx:.023985750776258814,ry:.017958850346568453,angle:43.05872885697328,form:0,tone:.373457282083109,color:""},{x:.9773481978205677,y:.07462812219514993,rx:.020644906678093617,ry:.009469036722403186,angle:31.508264782931228,form:2,tone:.36522959801368415,color:""},{x:.9719195594405874,y:.09856165287560077,rx:.025514187802036323,ry:.013594702582494627,angle:17.711547817682693,form:0,tone:.4063068500254303,color:""},{x:.9728438779675894,y:.12491345091916144,rx:.029259012206531654,ry:.014958450306028766,angle:3.051270972751217,form:4,tone:.5927631126251072,color:""},{x:1.0209872383357887,y:-.1475879224771759,rx:.011653178027600719,ry:.015270545635827588,angle:45.15420235134759,form:1,tone:.626646738499403,color:""},{x:1.0259907627615257,y:-.11997163527662733,rx:.02174292693144396,ry:.013421566844979539,angle:38.91588404489288,form:4,tone:.9239192432723939,color:""},{x:1.028413891051834,y:-.09007032625574672,rx:.021229230466949595,ry:.01974553169741232,angle:29.0927519642184,form:0,tone:.1778448848053813,color:""},{x:1.029088575574836,y:-.06586132919787566,rx:.015683981467512955,ry:.01866717035827706,angle:16.186422617213637,form:2,tone:.9977772948332131,color:""},{x:1.027436831804774,y:-.03904079519489572,rx:.03173304354762179,ry:.011079910661141088,angle:1.8145452683789833,form:1,tone:.20555374957621098,color:""},{x:1.0250056447291127,y:-.01168489559662489,rx:.02500911486481212,ry:.013189015457710083,angle:-12.843496546534649,form:4,tone:.3388578253798187,color:""},{x:1.019492275148783,y:.01464686935538695,rx:.0246648572062584,ry:.011730259543174481,angle:-26.560669511968534,form:3,tone:.35827162954956293,color:""},{x:1.0163661409164642,y:.039567256174171096,rx:.020355927636510323,ry:.01045606685603022,angle:-38.12930442151136,form:4,tone:.1697119423188269,color:""},{x:1.0153528757534824,y:.06405465877739687,rx:.029932827765670914,ry:.010750141072911602,angle:-46.4542424222129,form:0,tone:.5632024183869362,color:""},{x:1.0122379274530282,y:.0947713230735363,rx:.023422468982601963,ry:.01817974974718622,angle:-50.36469661143392,form:1,tone:.6816293089650571,color:""},{x:1.0106259127124493,y:.11822311775151768,rx:.03188996208253504,ry:.010251788429650847,angle:-50.17716499489106,form:0,tone:.4817609777674079,color:""},{x:1.0096311795239035,y:.1457877066526459,rx:.03290206501857841,ry:.013932179851589527,angle:-45.16302156463387,form:1,tone:.6468817968852818,color:""},{x:.3934218750751896,y:-.6094504206594782,rx:.016506765124968976,ry:.015307315354887942,angle:155.07967391051352,form:4,tone:.1497610667720437,color:""},{x:.43348029136624794,y:-.6090086906562684,rx:.0259082032390272,ry:.011664677021264778,angle:167.23926417063922,form:0,tone:.20841684960760176,color:""},{x:.4740166093762783,y:-.6085536241568937,rx:.023425458283478515,ry:.020422752073704142,angle:57.044983953237534,form:4,tone:.8918584627099335,color:""},{x:.5338407024617149,y:-.6200510262078097,rx:.01808559243650011,ry:.017736087332088053,angle:91.72547096852213,form:3,tone:.4240848587360233,color:""},{x:.5477602922387959,y:-.6173683895936313,rx:.022606613070017382,ry:.011206372136625405,angle:86.9907525088638,form:0,tone:.23748959228396416,color:""},{x:.6034191592220479,y:-.6146633359662402,rx:.02552401383115009,ry:.011736688510952711,angle:53.402786306105554,form:0,tone:.4310534663964063,color:""},{x:.29466319373487826,y:-.5770382909678674,rx:.0201441047710989,ry:.01339289279132581,angle:78.33555822260678,form:2,tone:.7662960579618812,color:""},{x:.3105629265351785,y:-.5853638902911987,rx:.03145753602226328,ry:.011408451968537184,angle:175.3713661758229,form:2,tone:.5372464118991047,color:""},{x:.35477849999514727,y:-.5867190903625087,rx:.03152685744236625,ry:.017619805677835353,angle:128.5411236807704,form:2,tone:.12682378524914384,color:""},{x:.4032367957345864,y:-.57488601295698,rx:.02252121420433209,ry:.01618443146572696,angle:93.57577777002007,form:1,tone:.2841906619723886,color:""},{x:.4463145049912696,y:-.5823248565730584,rx:.021436637185369065,ry:.01949443734877352,angle:125.97267444245517,form:0,tone:.726390803232789,color:""},{x:.49211915470076917,y:-.5943762944170313,rx:.0195143403801337,ry:.02041119006452881,angle:73.61850277986377,form:0,tone:.2257514123339206,color:""},{x:.508350958473578,y:-.5893004961816888,rx:.019066865938511833,ry:.01471464770109942,angle:167.60905550792813,form:3,tone:.7760790637694299,color:""},{x:.5524484657450043,y:-.5943987033658654,rx:.03006686668743658,ry:.013662434744516559,angle:105.95355395693332,form:0,tone:.9380341086070985,color:""},{x:.5991922802815177,y:-.5932267101811799,rx:.03139111915603548,ry:.013264186719099416,angle:30.798932472243905,form:0,tone:.9314945684745908,color:""},{x:.6322777000956871,y:-.585165763942023,rx:.02663030674545223,ry:.015928068255166895,angle:74.05699014198035,form:4,tone:.9607846478465945,color:""},{x:.6744091233719959,y:-.5972573838870785,rx:.022497962829853956,ry:.020146839627691183,angle:177.3668935149908,form:4,tone:.7419079174287617,color:""},{x:.7208272648611654,y:-.5770934323770454,rx:.015572455709826915,ry:.010088259280508894,angle:10.461576604284346,form:1,tone:.8983777665998787,color:""},{x:.2401619230015808,y:-.5445633945275508,rx:.018305588964249903,ry:.019129895073789576,angle:18.834802452474833,form:2,tone:.8071441142819822,color:""},{x:.2891241526808683,y:-.5441288766282067,rx:.01605677294232994,ry:.019749191175174936,angle:124.2162947030738,form:0,tone:.9656198124866933,color:""},{x:.32189303720408674,y:-.5441496720639695,rx:.03053629531940272,ry:.010623191449258175,angle:141.42348968423903,form:1,tone:.4805643642321229,color:""},{x:.36434770671486383,y:-.5408409526064021,rx:.02761799862057678,ry:.01452774188297455,angle:18.19548464845866,form:2,tone:.5387450682464987,color:""},{x:.4115581421005196,y:-.549497918262819,rx:.032341452491292444,ry:.011642091340994068,angle:134.3098595738411,form:0,tone:.5717485812492669,color:""},{x:.4264095558152032,y:-.5545564216534614,rx:.01425041081900153,ry:.013857483468771891,angle:57.00298646930605,form:2,tone:.7394921870436519,color:""},{x:.4793712819194368,y:-.5538373339495276,rx:.01481132827320613,ry:.01398771259538108,angle:131.50384976528585,form:4,tone:.49760428443551064,color:""},{x:.5053681740069372,y:-.549864318919712,rx:.030473262566970173,ry:.01517427705256421,angle:179.18116798158735,form:1,tone:.679358183639124,color:""},{x:.5730403822918414,y:-.5528798213985776,rx:.02665656917906414,ry:.010768543088667919,angle:129.713290091604,form:4,tone:.920597970020026,color:""},{x:.6025812222216135,y:-.5409308658780833,rx:.03086198041635054,ry:.01963416287931852,angle:117.8847522335127,form:0,tone:.6763870946597308,color:""},{x:.6393388094754805,y:-.5602920629714133,rx:.01912430359113577,ry:.012558009465695942,angle:135.20604704506695,form:1,tone:.731693877838552,color:""},{x:.6952763464152864,y:-.5543136418743173,rx:.017124797504583105,ry:.013719648463035689,angle:82.07264337223023,form:3,tone:.9846221117768437,color:""},{x:.7160928728354614,y:-.5404386493631842,rx:.027743873957287987,ry:.01169814818684367,angle:41.323108188807964,form:4,tone:.31632803613319993,color:""},{x:.7501448740034811,y:-.5376072943646293,rx:.026551333686599732,ry:.018254286650622068,angle:83.83531159255654,form:3,tone:.7546520752366632,color:""},{x:.21246006278505095,y:-.5079024737500872,rx:.021780482256368992,ry:.010659285687573565,angle:132.80998472124338,form:0,tone:.21695186058059335,color:""},{x:.22595294648193717,y:-.514943942605484,rx:.02671358973380127,ry:.01893234169859571,angle:25.631984160281718,form:2,tone:.9890425836201757,color:""},{x:.27542690527784375,y:-.5089570362525049,rx:.027594794424725712,ry:.019545554103049492,angle:55.7832898478955,form:2,tone:.44508994184434414,color:""},{x:.32241221556970573,y:-.5144487358901475,rx:.018382350393012233,ry:.009216961523165333,angle:5.699669807218015,form:0,tone:.6418742921669036,color:""},{x:.3463349993572483,y:-.50569527146442,rx:.018302891427399312,ry:.010312121024515656,angle:54.18950507417321,form:0,tone:.08879836043342948,color:""},{x:.395017033816617,y:-.5220627589481128,rx:.03222582471199025,ry:.013555485207087525,angle:100.48807498533279,form:3,tone:.21220009285025299,color:""},{x:.44320996616547714,y:-.5078247026414544,rx:.03023881670354753,ry:.013820787127653169,angle:160.48017838038504,form:1,tone:.11186678800731897,color:""},{x:.4742816816385437,y:-.5069411290695314,rx:.02138072391497727,ry:.0106493196135396,angle:15.046020071022213,form:1,tone:.5035235884133726,color:""},{x:.5305971468245128,y:-.5301252173454606,rx:.030269426016090777,ry:.016411903584584938,angle:52.174516171216965,form:4,tone:.6860042554326355,color:""},{x:.5594336825433656,y:-.5122913713161193,rx:.017394007937680846,ry:.018168743431219485,angle:20.978726693429053,form:0,tone:.8854268060531467,color:""},{x:.5940128706657222,y:-.5060793208258435,rx:.026507650111085173,ry:.017461298053734992,angle:160.06369083188474,form:4,tone:.04850326105952263,color:""},{x:.6290543231865925,y:-.5213722983320352,rx:.02047554792376356,ry:.00944009914200246,angle:159.29186528082937,form:3,tone:.4249693520832807,color:""},{x:.6757723720352324,y:-.520720244479668,rx:.01712289499558452,ry:.015552283135672109,angle:28.06706478819251,form:2,tone:.8883004854433239,color:""},{x:.7235426692987852,y:-.5224380039538435,rx:.032414585271760166,ry:.02078631907269524,angle:126.7197945015505,form:4,tone:.8431760675739497,color:""},{x:.7720304843118773,y:-.5269813112353996,rx:.01915768695148852,ry:.01951816738638423,angle:95.69492091424763,form:3,tone:.22613235469907522,color:""},{x:.7911811308831276,y:-.5038358168610426,rx:.022316576086431866,ry:.011975230177402133,angle:126.32656681817025,form:3,tone:.5508856459055096,color:""},{x:.8303523935899684,y:-.5080696873639189,rx:.020288684335720675,ry:.018628975564787383,angle:134.63869538158178,form:4,tone:.06405400717630982,color:""},{x:.11671215657828338,y:-.47210391312305516,rx:.022417596422620156,ry:.0137090064577747,angle:16.82563758920878,form:4,tone:.23448344343341887,color:""},{x:.1689638959279242,y:-.49359989580529884,rx:.016909107381798367,ry:.013989663326276998,angle:30.894576609134674,form:2,tone:.25479188235476613,color:""},{x:.20607445454551143,y:-.47747474349988855,rx:.0324298071149601,ry:.019974344720913178,angle:4.128804006613791,form:3,tone:.27222997858189046,color:""},{x:.2505709261428112,y:-.47738937929582353,rx:.014270240767956398,ry:.01640913299757015,angle:33.736140271648765,form:2,tone:.6867048479616642,color:""},{x:.2839603098360099,y:-.4890829437983447,rx:.022293650690861526,ry:.018881724210083238,angle:134.71727719064802,form:2,tone:.7983667843509465,color:""},{x:.3265571548603868,y:-.47124898229139706,rx:.022299771357355305,ry:.010951822304224815,angle:139.3025199137628,form:4,tone:.21501803351566195,color:""},{x:.34895289204143876,y:-.4935815874587584,rx:.028047344102234525,ry:.010302924616690717,angle:63.01225968170911,form:1,tone:.3651603094767779,color:""},{x:.40636937783918897,y:-.48913822054416445,rx:.021223901277465974,ry:.01946297170255234,angle:78.49476073868573,form:3,tone:.9730968018993735,color:""},{x:.43088008156328705,y:-.4887980444947884,rx:.02574644645870735,ry:.014110128622887384,angle:174.5174554316327,form:0,tone:.888854673365131,color:""},{x:.46697795705912465,y:-.49345627145132875,rx:.02548503758053004,ry:.009469625929698619,angle:63.64738058298826,form:2,tone:.37710838252678514,color:""},{x:.5223671347381633,y:-.4806834687899521,rx:.01907831244044863,ry:.012422097333974097,angle:84.51364225242287,form:2,tone:.6160775346215814,color:""},{x:.5662786428501669,y:-.47821484623623517,rx:.03318974269637088,ry:.012819996467674209,angle:93.27198411338031,form:4,tone:.9219794366508722,color:""},{x:.5869394122161838,y:-.48592329125793216,rx:.02253468824668017,ry:.010061857962241712,angle:160.4351900657639,form:1,tone:.9760034058708698,color:""},{x:.6344849261283325,y:-.49307058883185395,rx:.023907610773789324,ry:.011243457045599646,angle:140.00552790239453,form:4,tone:.6302619478665292,color:""},{x:.6653698549671179,y:-.4873369027030172,rx:.020161299256106713,ry:.011670644890596696,angle:52.05694292206317,form:2,tone:.7082890633028001,color:""},{x:.7079561512446809,y:-.47746733220855714,rx:.015380659566803748,ry:.014560797624595447,angle:145.60845122672617,form:0,tone:.8891369299963117,color:""},{x:.7721680752609535,y:-.47522921312852,rx:.029298614244921767,ry:.013205009323852103,angle:12.233164007775486,form:3,tone:.24370976188220084,color:""},{x:.7922059038005291,y:-.48909522349192147,rx:.015853007678230807,ry:.011103225140405073,angle:111.79929368197918,form:3,tone:.9391057570464909,color:""},{x:.8328008184212753,y:-.49790314752454895,rx:.018742204208066996,ry:.013771962724966674,angle:15.012274109758437,form:0,tone:.9247765296604484,color:""},{x:.0941881882422047,y:-.456211326489629,rx:.030852350202100795,ry:.014440858231804191,angle:165.61915489844978,form:1,tone:.36822460405528545,color:""},{x:.11389793522109512,y:-.44546722610044126,rx:.028603285172925794,ry:.020153070777400663,angle:152.19809734728187,form:0,tone:.751577363582328,color:""},{x:.1615859751990712,y:-.4616071993783223,rx:.02975734438519525,ry:.01021437172191315,angle:135.40194058790803,form:4,tone:.45222722878679633,color:""},{x:.20820420198513734,y:-.45307796694293156,rx:.015491736943372228,ry:.009281545023606652,angle:110.57547819335014,form:3,tone:.2786632727365941,color:""},{x:.23168092600852036,y:-.4576051789594465,rx:.016476867508366383,ry:.020719311548327735,angle:11.692278916016221,form:4,tone:.5457344586029649,color:""},{x:.2919492520773447,y:-.45495524016635547,rx:.025101978934492907,ry:.009271691984495515,angle:113.5343439085409,form:1,tone:.7442270594183356,color:""},{x:.3288188111232455,y:-.4565594942240609,rx:.014056571583795531,ry:.017987561756377776,angle:154.33657050132751,form:1,tone:.1725328085012734,color:""},{x:.3574948104084422,y:-.44733726014193653,rx:.02228083818697174,ry:.016846557219205166,angle:148.80075047258288,form:2,tone:.9751375855412334,color:""},{x:.3888933839795104,y:-.4409100184334644,rx:.021773308340891435,ry:.015452702357022396,angle:125.82635088823736,form:4,tone:.14943977072834969,color:""},{x:.43940244605621726,y:-.44482315727766947,rx:.020362852371276018,ry:.012190132278906663,angle:147.22251614090055,form:0,tone:.06950227846391499,color:""},{x:.480813666168795,y:-.4528884916792928,rx:.015868788258072142,ry:.01525051033442043,angle:117.79025679454207,form:1,tone:.45258913887664676,color:""},{x:.5103819669578672,y:-.44711489833599294,rx:.01666085455987577,ry:.020604113050139768,angle:78.0574218230322,form:2,tone:.7933403335046023,color:""},{x:.5468216177599887,y:-.43646439135267184,rx:.025674500443453655,ry:.01493199199989562,angle:112.16281120665371,form:1,tone:.243826805613935,color:""},{x:.5866907049145732,y:-.46395082951282945,rx:.01899960236173997,ry:.01218532633645821,angle:97.63574007432908,form:0,tone:.8241950033698231,color:""},{x:.6380992105541762,y:-.44691674325159825,rx:.024510279412029098,ry:.018931110659250346,angle:85.73852341622114,form:1,tone:.6918605887331069,color:""},{x:.6798994036734284,y:-.443210297394242,rx:.014400595757351744,ry:.01538090448335098,angle:170.3301981696859,form:0,tone:.9094339979346842,color:""},{x:.7314472660467919,y:-.4478639226902683,rx:.029785215315682893,ry:.009521147172044908,angle:7.229956341907382,form:1,tone:.27456545270979404,color:""},{x:.7542762431199941,y:-.4443207561571615,rx:.02325226052954791,ry:.018905564959579284,angle:167.19226197805256,form:2,tone:.48452608031220734,color:""},{x:.7855883571695098,y:-.451331943982392,rx:.03165619241535264,ry:.012008487735350926,angle:69.95231973007321,form:2,tone:.7302908054552972,color:""},{x:.8417037713064727,y:-.43769069314849773,rx:.02182440837153386,ry:.011637388878544088,angle:147.00815860647708,form:3,tone:.17255850764922798,color:""},{x:.8709881611353235,y:-.4585900790120304,rx:.02314484332525617,ry:.01391001721721124,angle:67.10480407811701,form:2,tone:.5496493624523282,color:""},{x:.9157270109447793,y:-.4567504511193329,rx:.021626781942262138,ry:.013962549400186097,angle:38.141337032429874,form:4,tone:.9231740275863558,color:""},{x:.05434132046876779,y:-.425029776706393,rx:.028243243935989145,ry:.012721208937837925,angle:6.108599016442895,form:3,tone:.3718944014981389,color:""},{x:.08815957465784233,y:-.41412235700652,rx:.028369052664422547,ry:.012635923351958837,angle:72.35147669445723,form:2,tone:.9017562384251505,color:""},{x:.10610220417409363,y:-.42846055039193587,rx:.02251199182489212,ry:.015046974690416782,angle:60.438900366425514,form:2,tone:.20230457233265042,color:""},{x:.1526783929069926,y:-.40602519155689903,rx:.02743234615190268,ry:.01099317298932866,angle:82.35784190241247,form:4,tone:.3583417215850204,color:""},{x:.21508210272871328,y:-.4289828894605578,rx:.02512488695340737,ry:.020307160562859684,angle:36.000654911622405,form:1,tone:.6881643608212471,color:""},{x:.22555641051278563,y:-.4212148548674352,rx:.02013552710361029,ry:.010605531413560203,angle:85.1799484854564,form:4,tone:.2974249601829797,color:""},{x:.28076036118210834,y:-.4223250196696685,rx:.028614695606560662,ry:.01635703793421388,angle:170.773474406451,form:1,tone:.09160113660618663,color:""},{x:.3238253892296635,y:-.4290327896409394,rx:.01592463131514504,ry:.011083048396896498,angle:72.52991542685777,form:2,tone:.5925442993175238,color:""},{x:.3461419279801399,y:-.42559732866621114,rx:.01706058477657968,ry:.015368099679869216,angle:133.67182415910065,form:4,tone:.7478597639128566,color:""},{x:.40057187199332805,y:-.4047250531902605,rx:.015186440943514201,ry:.020216033099585657,angle:121.48367415647954,form:3,tone:.5199883377645165,color:""},{x:.4501560284895586,y:-.4122902234038449,rx:.0286392324107707,ry:.016946034456356014,angle:167.22168166190386,form:2,tone:.8042991072870791,color:""},{x:.4714301208036272,y:-.42349289482844055,rx:.024934380618943923,ry:.00987359704171039,angle:35.204349593259394,form:2,tone:.08836097619496286,color:""},{x:.5139562637353093,y:-.4098864145621867,rx:.02435511507105545,ry:.011980279390237356,angle:126.58881875686347,form:3,tone:.16417674534022808,color:""},{x:.5613731348378882,y:-.41506545268953077,rx:.0316794750722841,ry:.016577171300892306,angle:54.94524323847145,form:3,tone:.16503672418184578,color:""},{x:.6152730978467665,y:-.4236053538414795,rx:.02140688097046501,ry:.015926589564929646,angle:74.17501593008637,form:1,tone:.3577560721896589,color:""},{x:.6301324737285549,y:-.4077223579964525,rx:.014957075320992132,ry:.009130227762424727,angle:113.5545862885192,form:2,tone:.844208414433524,color:""},{x:.6727385987697925,y:-.42315301768438207,rx:.024342446992447055,ry:.016117248844155888,angle:109.09617357887328,form:4,tone:.5994027787819505,color:""},{x:.70969772975946,y:-.40191947372336895,rx:.01551142088816295,ry:.016024964111255265,angle:115.56751198600978,form:3,tone:.9006435351911932,color:""},{x:.7731417644330161,y:-.41320577221646365,rx:.017392237992215547,ry:.013833404385693172,angle:17.047691345214844,form:1,tone:.8801580187864602,color:""},{x:.793265110181429,y:-.42999266545734316,rx:.03262994582848704,ry:.013840405235157345,angle:119.30272767785937,form:3,tone:.09611695422790945,color:""},{x:.8347166969708076,y:-.40774595583729595,rx:.031729374543733944,ry:.012458427149536462,angle:14.597642859444022,form:4,tone:.40328337624669075,color:""},{x:.8804750938421027,y:-.42469632935439267,rx:.019654156039501422,ry:.016285056051373176,angle:123.43214829917997,form:4,tone:.614276870386675,color:""},{x:.9188490816381507,y:-.41694400956476624,rx:.0191974745913009,ry:.01343741476364978,angle:139.07717948779464,form:0,tone:.30796806467697024,color:""},{x:.0357258835823074,y:-.39442728622109857,rx:.019825874505522804,ry:.015684580816744106,angle:62.17940067406744,form:3,tone:.48786275763995945,color:""},{x:.09509471900800914,y:-.37170421228599426,rx:.02155615561357621,ry:.01895478085138986,angle:2.0507450960576534,form:1,tone:.9569078902713954,color:""},{x:.11532716612767042,y:-.37311863905853304,rx:.017313433337087715,ry:.011257821728220934,angle:42.56920151878148,form:0,tone:.37721832166425884,color:""},{x:.1620650733705006,y:-.3798574187255459,rx:.01860909523564419,ry:.019298644715791024,angle:151.0999741125852,form:1,tone:.8371638422831893,color:""},{x:.196541959645071,y:-.3860934361864835,rx:.020067673091777417,ry:.018166041646369174,angle:99.45961135905236,form:0,tone:.9261262251529843,color:""},{x:.23991983548574472,y:-.3788698756634761,rx:.02487310205445837,ry:.01437349435460406,angle:158.00742264837027,form:4,tone:.8837664821185172,color:""},{x:.2844650675523474,y:-.39609616605461395,rx:.026041587675054982,ry:.016561901363268572,angle:62.25288322661072,form:0,tone:.022956833010539412,color:""},{x:.31897572567443017,y:-.36912912583995244,rx:.014076651850522863,ry:.016809662969828835,angle:173.5888488125056,form:0,tone:.7406636197119951,color:""},{x:.35562513211428026,y:-.3929945908469265,rx:.02952325136852386,ry:.01574341658570692,angle:15.653665973804891,form:1,tone:.031809737207368016,color:""},{x:.39537973808943044,y:-.3899814177121355,rx:.022691131576617517,ry:.014863581609681785,angle:89.40828742459416,form:4,tone:.3705355650745332,color:""},{x:.4539136123560986,y:-.39464686968091445,rx:.015665601688050323,ry:.02031962358071502,angle:3.591237855143845,form:3,tone:.6775292444508523,color:""},{x:.4834160728082066,y:-.39143402119219545,rx:.032401139385409186,ry:.020180981810056776,angle:56.29668862558901,form:0,tone:.16938672680407763,color:""},{x:.5257436000995676,y:-.3827205366811022,rx:.02395049216951552,ry:.017958600671640013,angle:146.77974059712142,form:2,tone:.5252175445202738,color:""},{x:.5746424337044773,y:-.39172229082898674,rx:.015751574882403363,ry:.012508723046914479,angle:160.3867308050394,form:1,tone:.7543092076666653,color:""},{x:.6085989117558227,y:-.3735714271831207,rx:.03151624089603069,ry:.018873236043554273,angle:177.30264442507178,form:4,tone:.9696508327033371,color:""},{x:.6339723589581879,y:-.39259667026468553,rx:.026499161393289068,ry:.011159106335547592,angle:135.54808518849313,form:1,tone:.7241010144352913,color:""},{x:.6797349097671519,y:-.37143128133196357,rx:.01827550309383287,ry:.0207995477899844,angle:121.90845576580614,form:3,tone:.22129272227175534,color:""},{x:.7205924895319492,y:-.37286348454422635,rx:.01683249013231586,ry:.01781234883144176,angle:14.486315678805113,form:2,tone:.6426168116740882,color:""},{x:.7752112240634249,y:-.3954012337607757,rx:.02017002044985281,ry:.01969486287049117,angle:151.97421059478074,form:3,tone:.9953258454333991,color:""},{x:.8153671506702943,y:-.3887030754149819,rx:.028737871568118696,ry:.014803694446810615,angle:178.99125379510224,form:4,tone:.9371119616553187,color:""},{x:.84124825089545,y:-.37516932534987396,rx:.023302519937066772,ry:.01703811012147357,angle:163.58157764654607,form:0,tone:.540786603698507,color:""},{x:.8670819820957809,y:-.3689236954315267,rx:.026889336949532435,ry:.01929820944397963,angle:89.13709480315447,form:0,tone:.6509109050966799,color:""},{x:.9269588669019916,y:-.3801900600422425,rx:.018756172480973842,ry:.01753992964396763,angle:7.10742695722729,form:0,tone:.8509895910974592,color:""},{x:.9662143846880131,y:-.3893501873665458,rx:.021878403250171596,ry:.017798326211198656,angle:7.896617380902171,form:0,tone:.8539887499064207,color:""},{x:.011417347244127417,y:-.34525187338032964,rx:.03061355000366308,ry:.009586415208177016,angle:94.30835258681327,form:3,tone:.48012709128670394,color:""},{x:.04868462582264618,y:-.34515534893516503,rx:.025328933370456726,ry:.009276432364731897,angle:147.05304675735533,form:4,tone:.5264231497421861,color:""},{x:.08708499234097246,y:-.3499051554840479,rx:.023415825895469505,ry:.012968024523023055,angle:90.01401014160365,form:1,tone:.5937421398703009,color:""},{x:.13142696538785656,y:-.34630011622111617,rx:.018266814162073597,ry:.010318995638836757,angle:66.31765007972717,form:2,tone:.9333032486028969,color:""},{x:.17006496019939185,y:-.3474979664735649,rx:.024032527903102514,ry:.020106577807006528,angle:46.309831836260855,form:4,tone:.31774329557083547,color:""},{x:.21219068416217535,y:-.35650321758287096,rx:.015802369276230892,ry:.014905312917908845,angle:170.6992570962757,form:4,tone:.3380962200462818,color:""},{x:.2507404522723468,y:-.33391799865678445,rx:.014059626918737932,ry:.014825965138852459,angle:91.56682928558439,form:3,tone:.01506952871568501,color:""},{x:.2906589706336601,y:-.35837621826903593,rx:.021622158745429488,ry:.018912177227210572,angle:112.6065338216722,form:2,tone:.5117966975085437,color:""},{x:.324312385618973,y:-.3407376925071847,rx:.015361060590952961,ry:.012167721486179095,angle:158.51324238348752,form:2,tone:.46705985884182155,color:""},{x:.3464983221216465,y:-.3419487378272633,rx:.01705879073637945,ry:.009979254514633546,angle:17.927860664203763,form:3,tone:.33542781975120306,color:""},{x:.3919988452392281,y:-.3603065429662845,rx:.021376109569728137,ry:.012801036582079976,angle:.006443294696509838,form:4,tone:.3475343941245228,color:""},{x:.4531813210113804,y:-.34281049389401963,rx:.03141105701022149,ry:.02001452372852614,angle:48.63230746239424,form:3,tone:.8985348069109023,color:""},{x:.4920498756801538,y:-.33520123792367407,rx:.029663585876497697,ry:.01109928359433579,angle:32.737274528481066,form:3,tone:.3928134811576456,color:""},{x:.5080501043964735,y:-.3549659428113491,rx:.02585348414967837,ry:.020500545813362653,angle:55.99957580678165,form:2,tone:.985083932057023,color:""},{x:.5472286030395132,y:-.35966035048805434,rx:.0260593339505146,ry:.012572596612003604,angle:9.225707813166082,form:3,tone:.5629630510229617,color:""},{x:.5945651827250801,y:-.3336912189065307,rx:.03153259607737787,ry:.020471521179152883,angle:82.60146724060178,form:4,tone:.8646135679446161,color:""},{x:.6293149279192053,y:-.336853248727777,rx:.025079140945514354,ry:.011058024603519163,angle:37.86124174017459,form:4,tone:.3655308100860566,color:""},{x:.6776241836667334,y:-.358451782555791,rx:.022324173808929777,ry:.015847539126285438,angle:35.005092183128,form:4,tone:.030116801150143147,color:""},{x:.7175476602104262,y:-.34444834311942374,rx:.027636812176054792,ry:.016265340155452147,angle:64.354737396352,form:3,tone:.8499519864562899,color:""},{x:.7624912299429929,y:-.33613979676311,rx:.01511443849102915,ry:.01035050597906922,angle:149.10944066941738,form:0,tone:.8024554182775319,color:""},{x:.7956645930706888,y:-.33769327403175425,rx:.02551035665629284,ry:.019444756446917132,angle:27.050422453321517,form:1,tone:.14115490554831922,color:""},{x:.8285093728452019,y:-.35671923590305027,rx:.029698548446121898,ry:.016069947965491535,angle:2.312092250213027,form:4,tone:.36661288142204285,color:""},{x:.8818317249007785,y:-.3523674131029007,rx:.022171960462453677,ry:.017251433340217816,angle:24.347575432620943,form:0,tone:.827185730682686,color:""},{x:.9225198575483877,y:-.3518637695783342,rx:.020592006463763007,ry:.019331611457960005,angle:37.58174864575267,form:1,tone:.13028922257944942,color:""},{x:.9728783852184146,y:-.3540914382301823,rx:.0195053616540602,ry:.020617478136159117,angle:56.25093311537057,form:4,tone:.6103982671629637,color:""},{x:.997917897416899,y:-.35794604490266285,rx:.020112711250299675,ry:.011407297659315764,angle:170.2349289972335,form:0,tone:.11272359918802977,color:""},{x:.007311794634938141,y:-.3082536348791988,rx:.017270255223221474,ry:.020032929741600793,angle:.321099772118032,form:2,tone:.8535646249074489,color:""},{x:.052050199391783986,y:-.31665344631709286,rx:.031362171490123894,ry:.010400246075051758,angle:105.18776865676045,form:2,tone:.08535811072215438,color:""},{x:.093652652727226,y:-.31983016881875836,rx:.030264311299189307,ry:.014290789917763247,angle:15.370676410384476,form:2,tone:.47214434924535453,color:""},{x:.11431958215278698,y:-.3244538270452317,rx:.027298665775994345,ry:.010389383378433842,angle:112.71225870586932,form:0,tone:.35595130641013384,color:""},{x:.14750883635826284,y:-.30775147300639294,rx:.02361522785667839,ry:.020789966845375013,angle:74.83235105406493,form:0,tone:.08183642872609198,color:""},{x:.18549926194605576,y:-.3087739414896145,rx:.02765843383937693,ry:.009779743260521067,angle:126.95943541824818,form:4,tone:.9610863183625042,color:""},{x:.23837315014321428,y:-.3051161099065595,rx:.03294226161266138,ry:.017862450686700372,angle:178.06361126247793,form:3,tone:.33833472221158445,color:""},{x:.29054350285153824,y:-.3224282649427424,rx:.015618463373928079,ry:.01539707831737761,angle:39.2481582518667,form:0,tone:.6784170493483543,color:""},{x:.3164389912697964,y:-.3265089749707604,rx:.01934388884899942,ry:.018328824917411862,angle:24.298162437044084,form:0,tone:.45990771357901394,color:""},{x:.3487919119078086,y:-.3113925861129922,rx:.032568529485235066,ry:.019082722552031778,angle:55.12502504512668,form:1,tone:.6393869700841606,color:""},{x:.41039186694225116,y:-.3110949420521403,rx:.020645921942041647,ry:.014928894960420026,angle:47.28715554345399,form:3,tone:.6971918314229697,color:""},{x:.4393667893212456,y:-.317453782091154,rx:.025294924575729648,ry:.012014722482833267,angle:134.56391883082688,form:1,tone:.9595067529007792,color:""},{x:.4716222045724235,y:-.30082122730138183,rx:.02263670967504808,ry:.02070423992989604,angle:107.94364969711751,form:0,tone:.6626191681716591,color:""},{x:.5175149794293689,y:-.3239049235380606,rx:.014929459306269799,ry:.010877325281833475,angle:148.07040084153414,form:3,tone:.6956124962307513,color:""},{x:.5642094932920557,y:-.32162997491097195,rx:.018379639160583706,ry:.010164216847726722,angle:88.76716508064419,form:1,tone:.5794161220546812,color:""},{x:.6112351506864488,y:-.3276766572151065,rx:.018423763257806654,ry:.012998766832397793,angle:87.0283520501107,form:4,tone:.027443407103419304,color:""},{x:.6395964461921512,y:-.3199429255093435,rx:.02298477034512694,ry:.015116690792632309,angle:86.50096291210502,form:4,tone:.30014854785986245,color:""},{x:.6955688673985382,y:-.31312889232264124,rx:.021920169833904633,ry:.017363565205282497,angle:111.8801718391478,form:2,tone:.6048231213353574,color:""},{x:.7186915071858929,y:-.3214897294645095,rx:.023454412582486796,ry:.01818082762064483,angle:75.11922043282539,form:3,tone:.6332655649166554,color:""},{x:.7635310665003617,y:-.31124738920521117,rx:.01882998671260821,ry:.015229243135868922,angle:46.82949864305556,form:2,tone:.7878616536036134,color:""},{x:.8052109579701389,y:-.320931358350122,rx:.028285810673352212,ry:.01626288555185437,angle:11.10455013345927,form:0,tone:.16550823324359953,color:""},{x:.8504937777298881,y:-.30293294889520794,rx:.015214382682197256,ry:.009141330693546487,angle:160.946823656559,form:3,tone:.3484152820892632,color:""},{x:.8709113537046416,y:-.30116869672235813,rx:.0315444963314344,ry:.009971576937232744,angle:128.30834368709475,form:4,tone:.9409008712973446,color:""},{x:.9132255762429847,y:-.32409018248027044,rx:.025221543633357716,ry:.00884285343546361,angle:49.093524953350425,form:3,tone:.9090494848787785,color:""},{x:.9706155225318351,y:-.301352492536725,rx:.0325663107076813,ry:.016066762136224454,angle:61.737202308140695,form:2,tone:.11583185126073658,color:""},{x:.9929469604460065,y:-.3166068080168025,rx:.032452267822523036,ry:.009898333044008957,angle:88.20875560864806,form:2,tone:.2834453578107059,color:""},{x:1.0290749039749114,y:-.3079423557321936,rx:.017438367207925472,ry:.013524697060353332,angle:39.628246505744755,form:4,tone:.6169572703074664,color:""},{x:-.05502654409407284,y:-.2682890629517563,rx:.022239846476853547,ry:.018971169335757758,angle:7.447066241875291,form:4,tone:.05058255139738321,color:""},{x:-.010355032492299562,y:-.26815835764495305,rx:.025677669681592578,ry:.010202472802415102,angle:24.56812627147883,form:2,tone:.7451377885881811,color:""},{x:.04658363756029774,y:-.27223217398458327,rx:.014288770723886825,ry:.011265237163001405,angle:50.56728422641754,form:0,tone:.9382148799486458,color:""},{x:.07582247659020518,y:-.2859612000234815,rx:.017859404250678158,ry:.010449956586550848,angle:43.001976110972464,form:0,tone:.10061463131569326,color:""},{x:.129414105530611,y:-.2792721402288863,rx:.015344834851155585,ry:.01316003756282904,angle:67.26790769957006,form:4,tone:.8257265575230122,color:""},{x:.16727517842286857,y:-.27395374833918235,rx:.02254591153574402,ry:.01568392090636889,angle:154.4876923179254,form:3,tone:.5142611407209188,color:""},{x:.20812092637720792,y:-.28955139798526774,rx:.028892048467763106,ry:.015040821464497924,angle:50.15199964866042,form:4,tone:.4357265974394977,color:""},{x:.22652690546003232,y:-.2854726472791912,rx:.02170807582458958,ry:.012755373956416814,angle:94.90323402453214,form:3,tone:.18124995450489223,color:""},{x:.27463674523171705,y:-.2773300929913468,rx:.018498673417459637,ry:.010198917271935119,angle:38.307708548381925,form:2,tone:.8253398230299354,color:""},{x:.3051807467748435,y:-.27517498575226296,rx:.02913783123718975,ry:.020150651206661863,angle:73.17317310255021,form:4,tone:.8312025724444538,color:""},{x:.3662798954185118,y:-.2878566081891803,rx:.0166518385891656,ry:.018083144523213027,angle:8.444399647414684,form:3,tone:.9427082561887801,color:""},{x:.4062477365490648,y:-.2785751192543028,rx:.022006747395952674,ry:.013957344068608817,angle:102.02381348703057,form:1,tone:.4069975686725229,color:""},{x:.4513750299251034,y:-.29301328822963174,rx:.01461404192544091,ry:.009915364766555222,angle:125.25150354020298,form:0,tone:.750585401430726,color:""},{x:.47732358019472493,y:-.2743061865847149,rx:.030999319000995874,ry:.01992688866558094,angle:164.99838130082935,form:4,tone:.8832425002474338,color:""},{x:.5190912600551898,y:-.2785656755651474,rx:.03187621764477572,ry:.019248529148740732,angle:5.352640617638826,form:0,tone:.6473701051436365,color:""},{x:.574367822625743,y:-.2894645588184483,rx:.014595216289049764,ry:.019622577077878362,angle:80.73570374865085,form:2,tone:.4581741604488343,color:""},{x:.6028359140729529,y:-.2710788345728878,rx:.024577940585472947,ry:.014865257210193026,angle:143.07523624040186,form:3,tone:.1395594822242856,color:""},{x:.6398988019500164,y:-.27697469982200085,rx:.02331726947515635,ry:.01713879384254102,angle:49.12907599937171,form:2,tone:.1896658877376467,color:""},{x:.691011280496297,y:-.2880845062379403,rx:.026104057915840324,ry:.015130773646917265,angle:156.1972477287054,form:2,tone:.4979207147844136,color:""},{x:.7269567237311036,y:-.2870057978389785,rx:.016165201038609023,ry:.01983543591276259,angle:53.06404652539641,form:3,tone:.006372203817591071,color:""},{x:.7735111820500985,y:-.2700200438000744,rx:.02348199397808005,ry:.016437862893952465,angle:32.117780512198806,form:4,tone:.2751893401145935,color:""},{x:.8087815262811704,y:-.28482637360702684,rx:.02043915851376341,ry:.008888567796932801,angle:165.23463261779398,form:2,tone:.9713301167357713,color:""},{x:.8404752276622465,y:-.2852072244628346,rx:.024059495645559946,ry:.01630549058774717,angle:115.77727703377604,form:2,tone:.3882969575934112,color:""},{x:.8723080291020339,y:-.2797987629920562,rx:.028577464195828208,ry:.01632020009746875,angle:163.30700904596597,form:0,tone:.2700629874598235,color:""},{x:.9306056532343959,y:-.27593519617780204,rx:.019934279070634178,ry:.015303614261369343,angle:136.37561825104058,form:4,tone:.7855140967294574,color:""},{x:.948047814929588,y:-.2880350002191543,rx:.020537227779417303,ry:.01419497746933212,angle:9.687994080595672,form:3,tone:.7008969208691269,color:""},{x:1.0061777747046725,y:-.2660730311108907,rx:.01949938944727345,ry:.014903718654459915,angle:166.75288382917643,form:1,tone:.8409643010236323,color:""},{x:1.0357346138664392,y:-.2670264351025147,rx:.033213850594619065,ry:.011445157274735603,angle:115.61268834862858,form:2,tone:.024301204597577453,color:""},{x:-.037729631518257215,y:-.25306637927033765,rx:.033038822150728064,ry:.014437197303631731,angle:69.21868837438524,form:2,tone:.892434611916542,color:""},{x:.014009564923702363,y:-.2378834463545879,rx:.02534041966202818,ry:.012358771583616061,angle:46.08271402772516,form:3,tone:.6640127555001527,color:""},{x:.02694376108557218,y:-.24421378594064094,rx:.01703802005508306,ry:.013287187915578704,angle:172.70127592608333,form:1,tone:.9210551488213241,color:""},{x:.08186150389149606,y:-.23445620003625972,rx:.016509967899830096,ry:.009447605046653278,angle:84.91460383404046,form:1,tone:.1997836425434798,color:""},{x:.10807440354219848,y:-.23231133074710564,rx:.019577325685573833,ry:.01452551239037542,angle:2.4634712655097246,form:4,tone:.3573480201885104,color:""},{x:.17381905645368803,y:-.25773573936307803,rx:.03076997936518439,ry:.011862864937922655,angle:155.06690110545605,form:4,tone:.27254851371981204,color:""},{x:.18651134149476997,y:-.24964308863030943,rx:.014615479442284703,ry:.016603261513841658,angle:61.51365850120783,form:1,tone:.58849066356197,color:""},{x:.2449945854253077,y:-.24644239808452084,rx:.02554266122375404,ry:.020707307742708642,angle:163.4843927482143,form:2,tone:.584266830002889,color:""},{x:.29485415110500784,y:-.23473120660835267,rx:.021752582270860344,ry:.017145141160897784,angle:42.883438942953944,form:4,tone:.9363006856292486,color:""},{x:.3091293429030347,y:-.25529471776207857,rx:.01863491066205196,ry:.017356976665620166,angle:38.58400025870651,form:2,tone:.38136812415905297,color:""},{x:.34544370030527016,y:-.23416829545013362,rx:.03148602152280167,ry:.013727242288086104,angle:41.69943133369088,form:4,tone:.5193097605369985,color:""},{x:.39465986633565076,y:-.24595460191580182,rx:.01587662651642581,ry:.01722333004895363,angle:2.543712523765862,form:4,tone:.597946199355647,color:""},{x:.44436368620719136,y:-.23809282540343257,rx:.029955002392122176,ry:.016727409741787047,angle:130.6135315541178,form:3,tone:.037155033089220524,color:""},{x:.4869393007972049,y:-.24411577688498784,rx:.026322067251907954,ry:.014304673658942028,angle:156.31155035924166,form:2,tone:.9538025709334761,color:""},{x:.5191417112201817,y:-.24679668607171662,rx:.01766455381486467,ry:.019168271664289988,angle:85.0345028936863,form:4,tone:.8736503315158188,color:""},{x:.5468045730396144,y:-.2544335483419592,rx:.02565252895696311,ry:.017680572382954663,angle:27.439543255604804,form:3,tone:.008681924780830741,color:""},{x:.60090218467456,y:-.25576105938975563,rx:.01522666779451755,ry:.01481347373577129,angle:135.63892423175275,form:1,tone:.4979073069989681,color:""},{x:.6372535838188319,y:-.23186631635466162,rx:.02364626511354101,ry:.012338033159833743,angle:30.398480049334466,form:4,tone:.3078314282465726,color:""},{x:.6756910296413967,y:-.23224629169537864,rx:.01908379546194504,ry:.01349405103263587,angle:105.26842972263694,form:2,tone:.9055719296447933,color:""},{x:.715958634709527,y:-.23811725258710967,rx:.029305334766100047,ry:.016991237212846937,angle:116.54872648883611,form:1,tone:.03624229202978313,color:""},{x:.7585640116793929,y:-.25175956363854113,rx:.015251754067819187,ry:.010720437097205661,angle:91.79282982833683,form:3,tone:.5971245830878615,color:""},{x:.7862828433898317,y:-.2325332870194723,rx:.01416301439825914,ry:.0178407867882644,angle:107.68068391364068,form:2,tone:.09209604398347437,color:""},{x:.8375872535723237,y:-.23240295653854176,rx:.02429028123383246,ry:.015820296639218506,angle:74.08510979264975,form:4,tone:.6497623124159873,color:""},{x:.8911581505282244,y:-.2415747932062703,rx:.01993872507477722,ry:.018118842215394927,angle:4.245494515635073,form:4,tone:.7565395382698625,color:""},{x:.9117699226640884,y:-.25953801952208577,rx:.020533158998544052,ry:.019608937837094168,angle:101.16445790044963,form:2,tone:.616139592602849,color:""},{x:.975529573402754,y:-.24269577189058406,rx:.015684986083446647,ry:.015594936482917356,angle:78.32237990107387,form:2,tone:.23945178580470383,color:""},{x:1.0072897026604914,y:-.23610999909952615,rx:.025399434529074533,ry:.01814380438258521,angle:121.06738211587071,form:0,tone:.5896892971359193,color:""},{x:1.0501566517879724,y:-.23699648576381488,rx:.028984505180915665,ry:.016591613555074703,angle:93.2635309221223,form:3,tone:.881842254428193,color:""},{x:-.07618011304677569,y:-.20063941204371125,rx:.01911134189400703,ry:.011396927815647861,angle:56.62717927247286,form:1,tone:.19056338677182794,color:""},{x:-.03212670040158506,y:-.20754242413448454,rx:.022913759059776623,ry:.01584092816693519,angle:122.23823680076748,form:1,tone:.44631763896904886,color:""},{x:-.011978043139348261,y:-.21961707464123498,rx:.023351634511456255,ry:.012808304729015417,angle:112.51931550912559,form:4,tone:.9990779142826796,color:""},{x:.03708526302710248,y:-.2083891145466698,rx:.02316616298811379,ry:.01741932124433426,angle:72.42921465542167,form:1,tone:.3157574546057731,color:""},{x:.077467429044774,y:-.2054152631605125,rx:.02753613726631606,ry:.013694550111616393,angle:166.850028578192,form:3,tone:.9032770483754575,color:""},{x:.11906513016674534,y:-.21041256969944316,rx:.02923193852690363,ry:.009912113584736497,angle:173.84049814660102,form:0,tone:.3898136119823903,color:""},{x:.1674066986996778,y:-.2232047386370828,rx:.022364151299330382,ry:.015170298656578944,angle:80.55025183595717,form:2,tone:.30861992482095957,color:""},{x:.2097969937341873,y:-.2161547607083787,rx:.02753121370604748,ry:.018335663593140955,angle:39.598986874334514,form:1,tone:.6948634015861899,color:""},{x:.24748142073867582,y:-.20746385557152966,rx:.032618249800455544,ry:.020686108555202944,angle:169.70097452402115,form:2,tone:.18709709914401174,color:""},{x:.26607242080565247,y:-.19741704342867844,rx:.015275354022039646,ry:.009201474321433726,angle:171.30387524608523,form:0,tone:.9728681535925716,color:""},{x:.32326114311898874,y:-.20090186402218965,rx:.028481158595890618,ry:.008816129972558453,angle:80.12915088795125,form:2,tone:.5747872330248356,color:""},{x:.3741015430254001,y:-.22371514173445753,rx:.014991198162043914,ry:.01697937748307519,angle:83.67245783563703,form:3,tone:.2544227831531316,color:""},{x:.3947806229452623,y:-.20149858612726038,rx:.017096425298946463,ry:.009200109401328524,angle:130.4914632998407,form:4,tone:.6271072621457279,color:""},{x:.45403732882334585,y:-.21477606890788142,rx:.027411632838170833,ry:.013949886520038004,angle:123.09981413651258,form:3,tone:.7158782116603106,color:""},{x:.4777782258327616,y:-.22587102264398495,rx:.029498457519516796,ry:.011885655526313635,angle:81.36302922852337,form:2,tone:.02557928767055273,color:""},{x:.5233825679315155,y:-.20225692631473322,rx:.027758565345080775,ry:.011335753407665076,angle:63.73344692867249,form:2,tone:.7154341249261051,color:""},{x:.5519366134252114,y:-.21832247855563303,rx:.027447792129363234,ry:.015231592981937382,angle:5.914548151195049,form:0,tone:.7145077460445464,color:""},{x:.5925419101706944,y:-.22257585178513029,rx:.014411415389159644,ry:.009286684141626814,angle:14.370979727245867,form:4,tone:.7947010917123407,color:""},{x:.6273530559401167,y:-.2221503714375426,rx:.030349564299365882,ry:.013648747287425973,angle:3.1715407501906157,form:3,tone:.24771822430193424,color:""},{x:.6777959657096224,y:-.2018967039446092,rx:.031776076504756105,ry:.01967613148959897,angle:.9148000320419669,form:3,tone:.15977012855000794,color:""},{x:.7237766366865582,y:-.22256865291838507,rx:.030582996980750256,ry:.01752913584176477,angle:113.85323898866773,form:1,tone:.7569546005688608,color:""},{x:.7480816484876597,y:-.20542442627370314,rx:.02165170790305416,ry:.01118237025330998,angle:173.5120663465932,form:4,tone:.2818043592851609,color:""},{x:.8046687733221446,y:-.21486351625765654,rx:.019969516262985286,ry:.01781693371353094,angle:127.63634190894663,form:2,tone:.5271640019491315,color:""},{x:.8525743966628633,y:-.22605809845310365,rx:.021518915105258666,ry:.00945346938287275,angle:86.12177818547934,form:2,tone:.8440814802888781,color:""},{x:.8945922690049581,y:-.21032024964015897,rx:.026522865576135486,ry:.010013955265912203,angle:155.63025824725628,form:2,tone:.6922193844802678,color:""},{x:.9268568493768485,y:-.20642560475067376,rx:.02214251531876269,ry:.013125239464818157,angle:20.332639538682997,form:2,tone:.8727673047687858,color:""},{x:.9524920014509447,y:-.20512425313787108,rx:.030702236827841702,ry:.015328801075509865,angle:99.13561320863664,form:0,tone:.46013735234737396,color:""},{x:.9964203954725408,y:-.20048419136167048,rx:.025011840294070536,ry:.0179847278603016,angle:176.05622751172632,form:3,tone:.5849897221196443,color:""},{x:1.033120321913093,y:-.20449720438052602,rx:.01934252977981776,ry:.00920700240985742,angle:61.63670299574733,form:0,tone:.8520441460423172,color:""},{x:1.0659934035039955,y:-.2002757146577416,rx:.018017794101530128,ry:.011180031069172904,angle:120.48950911033899,form:1,tone:.8325089707504958,color:""},{x:-.06786239614280588,y:-.1643304254009042,rx:.014132897039642017,ry:.010765303633855531,angle:110.94312242232263,form:1,tone:.9110286459326744,color:""},{x:-.04929659850063263,y:-.188679934104534,rx:.015447242408049877,ry:.017283072451086734,angle:80.53806660231203,form:4,tone:.09819495980627835,color:""},{x:-.009013463218142845,y:-.1690370557972242,rx:.032700481073976,ry:.010143459423119118,angle:138.9280386082828,form:4,tone:.2611077013425529,color:""},{x:.041079110009003786,y:-.1788047145129222,rx:.01680490541793788,ry:.01610268846729106,angle:3.0928804026916623,form:1,tone:.5345495312940329,color:""},{x:.07386155386405775,y:-.17797314963432487,rx:.02183663510097407,ry:.016604490476151097,angle:129.5758576411754,form:4,tone:.14742630999535322,color:""},{x:.10536857322413563,y:-.181430329858959,rx:.02818703623303547,ry:.009737631938583756,angle:102.64037530403584,form:4,tone:.43569206655956805,color:""},{x:.1623759853929729,y:-.18874016225799928,rx:.014040029866172093,ry:.014433736425048669,angle:104.94304407387972,form:2,tone:.5100297988392413,color:""},{x:.202817965988518,y:-.17621805791113967,rx:.016027650382725175,ry:.015035354809373703,angle:72.85255684051663,form:0,tone:.7055435439106077,color:""},{x:.22813364490321292,y:-.17648035327831382,rx:.026293366361346323,ry:.01603236507667106,angle:122.49074938707054,form:2,tone:.4116224627941847,color:""},{x:.26853401173417785,y:-.1725558533349692,rx:.0329435181975918,ry:.01641872142565891,angle:87.5582575192675,form:0,tone:.7902061950881034,color:""},{x:.31120167108461716,y:-.17522010959347692,rx:.023416368874592593,ry:.013540756732881796,angle:119.71032315865159,form:4,tone:.2695145099423826,color:""},{x:.3716868232383901,y:-.18035420774375902,rx:.029843108460328532,ry:.012973646156336635,angle:154.70687430817634,form:2,tone:.8658354382496327,color:""},{x:.41454288434115555,y:-.17672398416472088,rx:.0202660673366555,ry:.010188087500390061,angle:147.45884620584548,form:2,tone:.5899646366015077,color:""},{x:.4288287276013398,y:-.17142693257964206,rx:.03283529337911354,ry:.011691771454527268,angle:33.559950361959636,form:1,tone:.06925167911686003,color:""},{x:.47689366037209935,y:-.17825539334206073,rx:.026072328186941027,ry:.011565838370626375,angle:64.38505679368973,form:0,tone:.398155536968261,color:""},{x:.5076074903765826,y:-.18181318056658388,rx:.021794177463067912,ry:.018503887999441155,angle:24.903081455267966,form:0,tone:.25700975372456014,color:""},{x:.557214636923558,y:-.18585433925941836,rx:.019351464136154763,ry:.010867478146759854,angle:118.36119725368917,form:4,tone:.26504746451973915,color:""},{x:.5963407603726886,y:-.16789209936067107,rx:.019135797575847026,ry:.011637276237782858,angle:36.1214088415727,form:4,tone:.5374328487087041,color:""},{x:.6449280721075599,y:-.17466931275540196,rx:.018117912815152692,ry:.011434541421118069,angle:162.9652146063745,form:2,tone:.7200502748601139,color:""},{x:.6932004995320806,y:-.1794623698678478,rx:.02841350377823261,ry:.019494086189928445,angle:3.0014915065839887,form:0,tone:.7273442975711077,color:""},{x:.7053348822468084,y:-.1715154792477846,rx:.015749290672906535,ry:.013460844863854538,angle:4.030405031517148,form:4,tone:.7183371922001243,color:""},{x:.7589808995848617,y:-.18253101302517763,rx:.031013654021978674,ry:.009019942997301987,angle:39.36063203494996,form:1,tone:.003394713858142495,color:""},{x:.8102941470261282,y:-.1646554481274612,rx:.01595312544810192,ry:.010375924314226398,angle:129.34599827975035,form:1,tone:.01619385415688157,color:""},{x:.8347730972053938,y:-.18452566098340475,rx:.01872794266551475,ry:.017075351263804234,angle:155.3117615589872,form:0,tone:.9094834846910089,color:""},{x:.8724302155823133,y:-.1889419551352376,rx:.022774136556363584,ry:.01680277787807752,angle:80.0023343693465,form:3,tone:.6095540020614862,color:""},{x:.9087387108731526,y:-.19092405227038325,rx:.029641869278935935,ry:.01487381814566167,angle:116.39777050819248,form:2,tone:.6093127105850726,color:""},{x:.9598410940818278,y:-.18658113616704944,rx:.03182707744596887,ry:.008826994603643208,angle:120.87819116190076,form:2,tone:.1223184964619577,color:""},{x:.9985163062939337,y:-.16735106931691374,rx:.02963024643860587,ry:.01381351065580119,angle:20.223703128285706,form:0,tone:.3990882399957627,color:""},{x:1.0433240332565967,y:-.18632924959789074,rx:.016505682574962637,ry:.017707538696925745,angle:116.61547766067088,form:3,tone:.0046871500089764595,color:""},{x:1.068918777154174,y:-.16551957559785024,rx:.03061480612342691,ry:.019665222203639546,angle:105.82851498853415,form:3,tone:.08229650952853262,color:""},{x:-.08430976522428815,y:-.14138212698513816,rx:.03187417649376886,ry:.008919066905807575,angle:33.31748457625508,form:0,tone:.15475436812266707,color:""},{x:-.03233252781478812,y:-.13465019306304477,rx:.022053549005498965,ry:.01678405136410261,angle:50.394103419966996,form:3,tone:.8511004287283868,color:""},{x:-.009753871518249328,y:-.15170660183263346,rx:.02696525726316808,ry:.01082128984371082,angle:55.27491987682879,form:1,tone:.4469826193526387,color:""},{x:.05470262492634066,y:-.14547543232450216,rx:.02470929052148159,ry:.016352228891586634,angle:43.82348283659667,form:4,tone:.5048198367003351,color:""},{x:.07933973767039583,y:-.15411538877087047,rx:.020505986515694685,ry:.014522693475235349,angle:38.02395053207874,form:2,tone:.12143640266731381,color:""},{x:.10991596650667428,y:-.13389067848870928,rx:.027496195347741496,ry:.01535877523382157,angle:7.372850649990141,form:3,tone:.01593200652860105,color:""},{x:.15891085980686817,y:-.1477210126319517,rx:.03005826492074029,ry:.009816914113495986,angle:164.6583383437246,form:1,tone:.024983488023281097,color:""},{x:.21162317268936906,y:-.14842136018280122,rx:.020335283951147032,ry:.015425375276167913,angle:33.91604898031801,form:0,tone:.8120560080278665,color:""},{x:.24818821603746122,y:-.13597902713855747,rx:.022682017853831636,ry:.01870653875066266,angle:140.25348974391818,form:4,tone:.527226525824517,color:""},{x:.2944796493971003,y:-.1462737021416533,rx:.02516960149910959,ry:.013065838350717403,angle:178.9888967620209,form:0,tone:.6666554182302207,color:""},{x:.3307639791895436,y:-.13235677030001672,rx:.028512304129223096,ry:.016955555997178826,angle:171.90975260920823,form:3,tone:.8929681805893779,color:""},{x:.34799653677055176,y:-.13033991586789673,rx:.01687615529796798,ry:.01145950189984307,angle:57.65240232925862,form:4,tone:.989403540501371,color:""},{x:.3900698899018538,y:-.13862483591651342,rx:.025005083342297122,ry:.012318113678050847,angle:110.95055926591158,form:0,tone:.2941568554379046,color:""},{x:.4456507646657953,y:-.13869406584863506,rx:.023850630339670782,ry:.02080534204930402,angle:174.38606633339077,form:0,tone:.5986195465084165,color:""},{x:.47839835612265236,y:-.14607528906423736,rx:.031154490645979572,ry:.01046336272408106,angle:145.61281803064048,form:2,tone:.8586518745869398,color:""},{x:.5278761912755185,y:-.13627762607013172,rx:.03156916818602989,ry:.018986204137819134,angle:72.46391171123832,form:0,tone:.32575112697668374,color:""},{x:.5491333871421822,y:-.13745349808670154,rx:.029085853651879996,ry:.011505823929900965,angle:37.820861879736185,form:2,tone:.19709230354055762,color:""},{x:.5943841095468051,y:-.13433158940735052,rx:.024133298176465413,ry:.013828668869578608,angle:104.91040867287666,form:3,tone:.49035579967312515,color:""},{x:.647207902371778,y:-.14367839048252676,rx:.023595513966788294,ry:.018913205105605867,angle:22.73291909135878,form:3,tone:.6352863991633058,color:""},{x:.67524893302243,y:-.14688086516136173,rx:.030720927154427563,ry:.008932538485344548,angle:148.99674392770976,form:4,tone:.9334470855537802,color:""},{x:.7127311355541013,y:-.15726209488414225,rx:.017365477888495736,ry:.017530591578378888,angle:80.9404769539833,form:0,tone:.22035899432376027,color:""},{x:.7541197505010345,y:-.1382292191299665,rx:.020472452821550274,ry:.01925653398649384,angle:141.5699146175757,form:1,tone:.46992332651279867,color:""},{x:.7962715611017309,y:-.13046615694407748,rx:.030263415911645025,ry:.01929799215191703,angle:66.73606588505208,form:3,tone:.2769019342958927,color:""},{x:.8383346530948468,y:-.15422827145227438,rx:.027099249255965675,ry:.011434415655614347,angle:84.55790867563337,form:3,tone:.3795859806705266,color:""},{x:-.07976276199660993,y:-.10380147811475329,rx:.016161279357725062,ry:.01019118229510139,angle:156.31767405197024,form:1,tone:.3158569219522178,color:""},{x:-.025385029274689316,y:-.11878206102681532,rx:.01862864872356956,ry:.010388739131089973,angle:55.88267520535737,form:2,tone:.8027996092569083,color:""},{x:-.007367122102267954,y:-.11747972923643865,rx:.019885740153320893,ry:.018082559112174854,angle:159.84168422408402,form:0,tone:.44456449430435896,color:""},{x:.05380242238600347,y:-.11899847181788864,rx:.019633885564365412,ry:.011687192001245312,angle:55.882750558666885,form:1,tone:.8881693726871163,color:""},{x:.07588408502526871,y:-.10147484895818792,rx:.02577047160202967,ry:.01068824758579377,angle:160.66681075841188,form:1,tone:.11437437543645501,color:""},{x:.11232261788446812,y:-.09598307153485103,rx:.025248706996258218,ry:.01644782064306989,angle:122.13814212474972,form:3,tone:.9273825844284147,color:""},{x:.16721996404627243,y:-.12077662475187084,rx:.022973726301747564,ry:.015872022510137834,angle:84.05846538953483,form:1,tone:.19275465421378613,color:""},{x:.1903439785649083,y:-.12246156674085316,rx:.032478213629759306,ry:.011524424250664888,angle:158.3485930552706,form:4,tone:.8547159146983176,color:""},{x:.23240670130967783,y:-.1233725084921054,rx:.023660144222063077,ry:.019397480009067183,angle:170.17309779301286,form:1,tone:.3127900748513639,color:""},{x:.26912589837810347,y:-.1107240853303347,rx:.021684519824139336,ry:.011974831503914216,angle:77.65423518139869,form:4,tone:.5653341810684651,color:""},{x:.3084904762906021,y:-.11192036733623618,rx:.019566401248154494,ry:.019645666798579268,angle:91.71013497747481,form:4,tone:.10459492448717356,color:""},{x:.3481755820785497,y:-.1196513684649023,rx:.02905799809425367,ry:.016185406330785374,angle:120.7842019898817,form:1,tone:.600003712112084,color:""},{x:.39769376303088416,y:-.1124635119110303,rx:.025483853230604092,ry:.014022689080866436,angle:129.99806374311447,form:1,tone:.7395463553257287,color:""},{x:.44435200936914543,y:-.1023302560712362,rx:.01604594069735098,ry:.012721574918277185,angle:138.94431630615145,form:2,tone:.6942008526530117,color:""},{x:.4928038635874701,y:-.10519126336021659,rx:.01989744834277513,ry:.011882263757397002,angle:41.68018355034292,form:4,tone:.0010832585394382477,color:""},{x:.5156905880993374,y:-.09565720662417876,rx:.01667952274184819,ry:.015183110566151318,angle:114.53711440321058,form:1,tone:.9986224465537816,color:""},{x:.553185427734293,y:-.1186898094275298,rx:.016792013983328347,ry:.015998908813755052,angle:80.2944633923471,form:0,tone:.4835111196152866,color:""},{x:.6028954248884689,y:-.10939934538951089,rx:.03071346775189952,ry:.016887300836746853,angle:62.82699950505048,form:0,tone:.18533169548027217,color:""},{x:.639694097373303,y:-.11796756343252658,rx:.02577411622700762,ry:.020258541473636947,angle:154.01459251530468,form:3,tone:.9001360973343253,color:""},{x:.6735409965092017,y:-.11903417138583246,rx:.016138240707507776,ry:.019340303271851232,angle:36.90159890335053,form:3,tone:.2719368545804173,color:""},{x:-.0853150862676918,y:-.06856660417481376,rx:.030149102661823277,ry:.020016691114116976,angle:134.51891161501408,form:0,tone:.9162452821619809,color:""},{x:-.0425618182673978,y:-.07403426423555143,rx:.014093018839945081,ry:.018685758520591955,angle:161.3168771797791,form:3,tone:.35883235721848905,color:""},{x:.005097529456907886,y:-.06635271941770089,rx:.026907679568563332,ry:.011365862509016092,angle:99.39822158776224,form:2,tone:.5089511647820473,color:""},{x:.030159073983287613,y:-.07852764246061501,rx:.022869375574032666,ry:.019305833812360503,angle:90.95549014862627,form:2,tone:.3081821382511407,color:""},{x:.06823742333866485,y:-.06235587276057452,rx:.016281509034597293,ry:.017189325093528225,angle:128.0349145643413,form:1,tone:.8148482772521675,color:""},{x:.12209904165599095,y:-.08240803849899228,rx:.028852966624326615,ry:.010980741445696052,angle:.18875882495194674,form:3,tone:.4994151114951819,color:""},{x:.15025115169893338,y:-.06313521629985863,rx:.0220159314886039,ry:.01128336412923467,angle:58.79932743497193,form:4,tone:.6287914691492915,color:""},{x:.19580008303394325,y:-.07796696320301494,rx:.014823343638103222,ry:.015182653976068099,angle:60.588769423775375,form:2,tone:.2270846462342888,color:""},{x:.2343186717117668,y:-.06354436412731583,rx:.014653077927604284,ry:.014311327657383953,angle:63.09469599276781,form:3,tone:.30616267630830407,color:""},{x:.28522954516498417,y:-.06792676354863732,rx:.017272199449612426,ry:.013574223067884536,angle:53.249860242940485,form:4,tone:.20153109333477914,color:""},{x:.3287292278626614,y:-.06541056819283715,rx:.03211646117016688,ry:.012822365104907533,angle:161.27996834926307,form:1,tone:.45763219706714153,color:""},{x:.3593122676950203,y:-.08180109446540268,rx:.030030807304188133,ry:.020266075128941376,angle:52.13926100637764,form:4,tone:.7739699047524482,color:""},{x:-.08273611726694195,y:-.030076357144387233,rx:.030699977468975514,ry:.018120808581367474,angle:113.80075184628367,form:4,tone:.08709433255717158,color:""},{x:-.02687886208448652,y:-.03534828666070057,rx:.021469242907943952,ry:.009882645482390526,angle:113.94484132993966,form:1,tone:.5184358104597777,color:""},{x:.0032119108376895134,y:-.05549660101874929,rx:.014534841104922919,ry:.015423959657376907,angle:167.94648972339928,form:0,tone:.5970679624006152,color:""},{x:.048790805819103354,y:-.04872186609871331,rx:.03151954308683264,ry:.020387027891626636,angle:120.20346518140286,form:0,tone:.7824384889099747,color:""},{x:.08502970534591454,y:-.039271939401498014,rx:.032849344885531116,ry:.018004665507063564,angle:8.800969161093235,form:4,tone:.8330179587937891,color:""},{x:.11872793651433913,y:-.034612645008392846,rx:.026586274353139296,ry:.012445018194170161,angle:21.669288561679423,form:4,tone:.4593076144810766,color:""},{x:.1523356645589707,y:-.05159511880430719,rx:.02854630371007344,ry:.0166382729203671,angle:31.442758021876216,form:3,tone:.2061708029359579,color:""},{x:.20600694261972508,y:-.051545339495675475,rx:.018879229610358574,ry:.012426755569256672,angle:48.15129229333252,form:3,tone:.24569092062301934,color:""},{x:-.08994924482414401,y:-.019772631793726434,rx:.01968894982521672,ry:.01375554297883194,angle:129.49617030099034,form:0,tone:.738492292817682,color:""},{x:-.0009977988195748325,y:-.017264007574364332,rx:.027887623794419076,ry:.018210660772537784,angle:64.62070205714554,form:1,tone:.81909512844868,color:""},{x:-.11173703778180522,y:.023033746486320474,rx:.018114383131050585,ry:.013382314081148849,angle:152.58172234520316,form:2,tone:.18085970683023334,color:""},{x:-.07269131857793065,y:.03830076508010173,rx:.014272841134189517,ry:.02018927793043357,angle:81.30776696372777,form:2,tone:.2245012081693858,color:""},{x:-.051831588203288745,y:.032608282195891035,rx:.019965144305312772,ry:.019995558735604,angle:7.916275458410382,form:4,tone:.36207619961351156,color:""},{x:-.011425781481610556,y:.027774930081063316,rx:.018028034663549235,ry:.014992792519047983,angle:134.8713793186471,form:2,tone:.3569471670780331,color:""},{x:.04675794833115557,y:.036656395865048194,rx:.0176727148049055,ry:.02070700229542677,angle:101.21952172368765,form:3,tone:.9348896243609488,color:""},{x:.07670281422103806,y:.024861648235922445,rx:.028900899447461204,ry:.014007469794405477,angle:141.27694061491638,form:0,tone:.8266529885586351,color:""},{x:-.07456805841741064,y:.07474627234564728,rx:.030427681040195085,ry:.008949004066043265,angle:98.2885748706758,form:0,tone:.5965646053664386,color:""},{x:-.026700991855882848,y:.0633806311293874,rx:.02799659915024845,ry:.011316224377886035,angle:167.7953539090231,form:2,tone:.9602820656728,color:""},{x:.007408106380814783,y:.05516528302439287,rx:.03259765355663125,ry:.013362855911001902,angle:44.90583543665707,form:3,tone:.41099491622298956,color:""},{x:.04157638296079757,y:.06175096551051331,rx:.018943575693573043,ry:.017440397417080984,angle:56.4486128417775,form:4,tone:.12540287361480296,color:""},{x:.07871681205579673,y:.06782473641096423,rx:.014482095498260045,ry:.012217881861855028,angle:162.43458967655897,form:2,tone:.8457509302534163,color:""},{x:.1293529477428293,y:.06557793041190786,rx:.02363562168147095,ry:.009634402073382288,angle:39.500169516541064,form:2,tone:.6452829909976572,color:""},{x:.17251985448268162,y:.06679325332793208,rx:.02376097932354702,ry:.020529777955481943,angle:167.64068420045078,form:0,tone:.000610077753663063,color:""},{x:.2070385424461536,y:.04852556387515099,rx:.01892630568608532,ry:.012633258271659946,angle:166.77376763429493,form:2,tone:.16207147878594697,color:""},{x:.23302454786865662,y:.05915945308611082,rx:.02940078023722649,ry:.018157312730969464,angle:74.29251478984952,form:4,tone:.336288099642843,color:""},{x:-.06671968510527569,y:.09203646410881004,rx:.02964808903933213,ry:.013982392780826318,angle:38.52810754906386,form:2,tone:.12355069466866553,color:""},{x:-.04129185298953959,y:.10744322566178796,rx:.030379419952574545,ry:.012606900750057435,angle:149.66847874224186,form:3,tone:.5641998653300107,color:""},{x:-.014629332332302236,y:.09081768182263962,rx:.0327852228023946,ry:.017901823997261715,angle:96.85101347509772,form:2,tone:.7699271419551224,color:""},{x:.031327184675510836,y:.10422548521505576,rx:.021645666985794423,ry:.018032408260673077,angle:33.59073839150369,form:4,tone:.8669572845101357,color:""},{x:.07433063614930485,y:.10455007685965524,rx:.021719460857444865,ry:.018553582143449876,angle:94.27578595932573,form:2,tone:.305331724928692,color:""},{x:.12090500951739534,y:.08822312486052698,rx:.026579073355126007,ry:.013076635535441753,angle:156.65200335904956,form:4,tone:.2576999398879707,color:""},{x:.15189304280568525,y:.1041599107811812,rx:.02355507352380949,ry:.018226343746786156,angle:104.4093804107979,form:2,tone:.9778297662269324,color:""},{x:.19493148760675347,y:.10440687546959107,rx:.021451381266696695,ry:.01391829814419603,angle:72.9733429569751,form:0,tone:.21530367713421583,color:""},{x:.24290851947018305,y:.08761742357987082,rx:.021319011229296726,ry:.01976628964241806,angle:26.83535765390843,form:2,tone:.5274702406022698,color:""},{x:.28442218558895394,y:.08880213143138797,rx:.03150799236074264,ry:.010303957540913525,angle:99.05442852526903,form:1,tone:.38708158442750573,color:""},{x:.31142797401265004,y:.10691702274277688,rx:.02924762911490038,ry:.016490049003046375,angle:7.0755462208762765,form:1,tone:.13401488563977182,color:""},{x:.35610931305930815,y:.1013826769271573,rx:.030558615103851976,ry:.010024909039017958,angle:80.86822184734046,form:4,tone:.2171390186995268,color:""},{x:.40214055927547887,y:.10122331246954855,rx:.017650556178316682,ry:.008865407308850385,angle:8.300056695006788,form:4,tone:.9349950712639838,color:""},{x:.4526829658517461,y:.09056157494682662,rx:.03301514390986468,ry:.018557598647313656,angle:63.867345694452524,form:3,tone:.6192385195754468,color:""},{x:.4721978085681901,y:.09940446077081877,rx:.02175747483493196,ry:.01627719864403419,angle:66.25781607348472,form:0,tone:.6212985764723271,color:""},{x:.5127122852623389,y:.09241960618739553,rx:.0327946762622848,ry:.019309529368048455,angle:151.46610134281218,form:4,tone:.2653416031971574,color:""},{x:.5907375946268073,y:.0973592271399086,rx:.027216042559365106,ry:.009395843835373015,angle:93.04244716186076,form:1,tone:.5748123812954873,color:""},{x:-.0758519710777975,y:.12374599381900361,rx:.02142191355348047,ry:.01032531668814023,angle:124.54258463345468,form:2,tone:.476302869617939,color:""},{x:-.04694907167229119,y:.13377058504319747,rx:.03118210295726019,ry:.016869932774154224,angle:92.60784355457872,form:2,tone:.35769681935198605,color:""},{x:.001107898024885203,y:.13338669156849178,rx:.020268360008606098,ry:.01803969435174527,angle:53.88943595811725,form:1,tone:.6609009536914527,color:""},{x:.036923201202607864,y:.1382682234875508,rx:.02415658803006079,ry:.013877782164759957,angle:79.5277987467125,form:2,tone:.4844344675075263,color:""},{x:.08065811518109867,y:.13927507172580444,rx:.01431404656152032,ry:.012277912130544653,angle:43.97671622224152,form:4,tone:.8650521514937282,color:""},{x:.11004722188639116,y:.135479720254952,rx:.031649518504761456,ry:.020693178089421754,angle:5.945375072769821,form:1,tone:.6853074228856713,color:""},{x:.16240605827003465,y:.13838588571543545,rx:.019292712495253814,ry:.014781840445075722,angle:44.68758065253496,form:2,tone:.7895210892893374,color:""},{x:.2101250868099821,y:.11757661100276859,rx:.025638665167629297,ry:.014551645782190063,angle:6.536148623563349,form:1,tone:.7847765197511762,color:""},{x:.23631902553685186,y:.13038990465373612,rx:.018424306858642783,ry:.014218284605096408,angle:46.13286945037544,form:2,tone:.8484906386584044,color:""},{x:.26854710264325493,y:.11618454381996836,rx:.032911808721330295,ry:.009910250553397863,angle:122.9428251972422,form:4,tone:.300545857520774,color:""},{x:.3150527103266648,y:.12355911792193706,rx:.023967709796561296,ry:.016298741445405197,angle:174.73169708624482,form:1,tone:.9898877679370344,color:""},{x:.35031213075544865,y:.11448220304167997,rx:.022450573057406546,ry:.017767293625570266,angle:147.20186841208488,form:0,tone:.6827042649965733,color:""},{x:.4018848364181698,y:.12539227233940803,rx:.02360902841601132,ry:.01880765361742437,angle:164.79893856681883,form:2,tone:.7329487735405564,color:""},{x:.4492240743235739,y:.1360928965771265,rx:.032971934705873604,ry:.019001699675649172,angle:114.8823470575735,form:3,tone:.7948253827635199,color:""},{x:.4942024750387832,y:.11884364900701634,rx:.031851621764408464,ry:.017233255482411163,angle:6.144983768463135,form:0,tone:.022511195857077837,color:""},{x:.5259519657800091,y:.1199830865505724,rx:.022161639891780698,ry:.014248654043192643,angle:98.35448215249926,form:3,tone:.1539941371884197,color:""},{x:.5551124149581518,y:.13920254580435665,rx:.024830003036803838,ry:.009382918826581954,angle:116.72828718088567,form:4,tone:.9575275368988514,color:""},{x:.6082784815109396,y:.12430031596458924,rx:.028399542169731753,ry:.010652826108639804,angle:37.65615542884916,form:1,tone:.9555164419580251,color:""},{x:.6325502311887132,y:.13401619411092033,rx:.023175203719999486,ry:.009680650644018837,angle:166.53014665469527,form:3,tone:.0889912093989551,color:""},{x:.675226348691627,y:.1275876473283733,rx:.016239241300952428,ry:.012541610227146071,angle:41.44517221022397,form:3,tone:.5652955255936831,color:""},{x:.7286893101492516,y:.12615283426316254,rx:.01944716384318766,ry:.012380150335490071,angle:20.793800996616483,form:0,tone:.6123479595407844,color:""},{x:.837942285467874,y:.14160735336092486,rx:.014603488963800294,ry:.017285430890437076,angle:74.06362508889288,form:1,tone:.818070224719122,color:""},{x:-.08352018897863486,y:.17277445237496974,rx:.01685008359160441,ry:.010928091249062185,angle:144.18783841654658,form:1,tone:.48146535037085414,color:""},{x:-.04456822276556824,y:.17078516943576189,rx:.022041676343872316,ry:.019969790013152106,angle:103.96213949192315,form:3,tone:.12877442385070026,color:""},{x:-.0004242286428503228,y:.16500382670776403,rx:.02811863278342028,ry:.01000628512167227,angle:91.50108394213021,form:4,tone:.9369885874912143,color:""},{x:.029886390495647615,y:.1738287715035681,rx:.029122991921947866,ry:.010697505974830749,angle:78.55029072146863,form:0,tone:.18982674391008914,color:""},{x:.08305732735905648,y:.17408364282534794,rx:.02175345249915385,ry:.009976987023179318,angle:133.95582173019648,form:0,tone:.9144848571158946,color:""},{x:.10926630396915721,y:.15643247857216724,rx:.026839149504179937,ry:.011984694880681955,angle:152.66576705966145,form:3,tone:.15096150687895715,color:""},{x:.15827426574308565,y:.17624557935184668,rx:.02265495736878487,ry:.010070136918418524,angle:117.1233259420842,form:4,tone:.9223257210105658,color:""},{x:.19885934297601104,y:.15742350764635257,rx:.02098413534845516,ry:.018474672512745885,angle:148.8886980107054,form:3,tone:.7333702084142715,color:""},{x:.23357005291194122,y:.14877130096621288,rx:.02382090393568343,ry:.012231242911212366,angle:39.89547410979867,form:0,tone:.9440636052750051,color:""},{x:.28656142627325926,y:.16204037973855795,rx:.02394274346914913,ry:.013103776778888061,angle:111.09446015674621,form:4,tone:.5585550989490002,color:""},{x:.30996065454426824,y:.1596079949460593,rx:.015030542484675601,ry:.017955317151797615,angle:108.39156934060156,form:1,tone:.45915132854133844,color:""},{x:.3481286879068152,y:.17362384316644186,rx:.016350616487013338,ry:.016920394862361028,angle:65.59545419644564,form:0,tone:.6155132504645735,color:""},{x:.39812951335855057,y:.16777048293513602,rx:.020816482568160086,ry:.010441218966050365,angle:160.60399308800697,form:1,tone:.32921643974259496,color:""},{x:.43210224139650194,y:.16502142518772084,rx:.019943330116694507,ry:.018295069617231985,angle:79.7953941905871,form:0,tone:.9184876398649067,color:""},{x:.4917235920983029,y:.153398543688173,rx:.027901187027988467,ry:.008824526140093719,angle:81.76071583293378,form:0,tone:.6542604826390743,color:""},{x:.5101835352618602,y:.16223176154338456,rx:.02683943768382936,ry:.011624535593186066,angle:160.51187073346227,form:2,tone:.11541708488948643,color:""},{x:.5712945969591209,y:.17656734423050166,rx:.01719902287192094,ry:.018898822383801764,angle:30.011599268764257,form:1,tone:.4658486167900264,color:""},{x:.6127042416404148,y:.16230918407227513,rx:.03269143038573613,ry:.019530716896152822,angle:61.64248101878911,form:2,tone:.08944343100301921,color:""},{x:.6271190876387833,y:.15690585561196901,rx:.018718821307734897,ry:.0129754094424278,angle:56.51807983405888,form:1,tone:.8792378371581435,color:""},{x:.6833800914555868,y:.15161826617287194,rx:.01728995869606356,ry:.011072543453642834,angle:7.588100018911064,form:0,tone:.0889984501991421,color:""},{x:.7168445336354538,y:.1557389119023341,rx:.03050409966354269,ry:.014606282681857522,angle:119.59222968667746,form:3,tone:.38596234703436494,color:""},{x:.7517068386428766,y:.17549909530364097,rx:.030794728616344424,ry:.017350079995022548,angle:16.05389824602753,form:2,tone:.18859447515569627,color:""},{x:.7991214174596527,y:.1575109921647275,rx:.03125094880714115,ry:.020597157068006158,angle:15.441347463056445,form:4,tone:.14515245147049427,color:""},{x:.828969454167325,y:.17619360944402207,rx:.02195338558668323,ry:.018047319804769393,angle:82.77449281420559,form:4,tone:.984981854679063,color:""},{x:.8701278291022889,y:.17211011059020975,rx:.023829956149132997,ry:.016437166122479377,angle:104.57813741639256,form:0,tone:.738308650907129,color:""},{x:.9188329855616773,y:.16563131271946943,rx:.02171431603442481,ry:.009125150871618169,angle:142.60414977092296,form:1,tone:.9343128788750619,color:""},{x:.9569552768583199,y:.17336021833078324,rx:.03052344935035483,ry:.00979266570586402,angle:39.30419177748263,form:1,tone:.7008854271844029,color:""},{x:1.002177244348947,y:.15912444193530342,rx:.026725088660907562,ry:.011146858893334855,angle:147.52623691689223,form:3,tone:.6978658849839121,color:""},{x:-.07711796962704003,y:.18263860992185138,rx:.03292253913508035,ry:.019058134684606355,angle:98.74293889850378,form:4,tone:.8203621455468237,color:""},{x:-.03885024068399562,y:.19103392730031524,rx:.02653602655689421,ry:.014385545571433518,angle:109.33535835240036,form:3,tone:.4975329933222383,color:""},{x:-.004747927552086662,y:.20263125243546518,rx:.03277787832732413,ry:.013347769205406158,angle:124.66552536003292,form:1,tone:.15733380801975727,color:""},{x:.03378577753266682,y:.19515282442159312,rx:.020382752162311057,ry:.0153616892509296,angle:5.028414144180715,form:3,tone:.027268623234704137,color:""},{x:.08135957085418977,y:.20473445269839705,rx:.016497995455496652,ry:.016884746733903173,angle:46.62917526438832,form:0,tone:.6793505526147783,color:""},{x:.11145020788957503,y:.20082782799347698,rx:.020631708490558634,ry:.020236926800672864,angle:52.025589239783585,form:3,tone:.6818650502245873,color:""},{x:.16498069179663474,y:.20348105960247403,rx:.01406491897145719,ry:.009331123298083624,angle:168.4892833326012,form:2,tone:.8538050325587392,color:""},{x:.18672487552604472,y:.20911797120319336,rx:.02624543091270414,ry:.01027424733668821,angle:117.64274045359343,form:0,tone:.35577779659070075,color:""},{x:.23328746569358616,y:.19764841525002544,rx:.03103032713574616,ry:.017197788900311487,angle:17.565814331173897,form:3,tone:.09567906009033322,color:""},{x:.2778905245157217,y:.19622720817345576,rx:.01403994490617767,ry:.01009269974290763,angle:119.69957458321005,form:2,tone:.3841593393590301,color:""},{x:.3068663516735565,y:.20467084014264378,rx:.024702499371018132,ry:.011127142055339658,angle:64.93989578448236,form:4,tone:.18685322254896164,color:""},{x:.34798034845281034,y:.1839123224941854,rx:.030601437360802383,ry:.015248631651232337,angle:36.30949673708528,form:1,tone:.68170455400832,color:""},{x:.4005485624443257,y:.1901214724381752,rx:.02915389353354853,ry:.017213999139774002,angle:74.96092094108462,form:4,tone:.8204927924089134,color:""},{x:.42513451708347844,y:.1927491253681962,rx:.031235036652245543,ry:.011639725960485986,angle:147.571619306691,form:1,tone:.721233096672222,color:""},{x:.48811901481065234,y:.21042650058251625,rx:.02756216601186118,ry:.017558461637797368,angle:42.575001837685704,form:3,tone:.8690206734463573,color:""},{x:.5316758490790264,y:.20139470322983122,rx:.030068856374916415,ry:.01847879099264404,angle:143.23475580196828,form:3,tone:.5203436857555062,color:""},{x:.5545749160036874,y:.19462266982292564,rx:.014095298527485901,ry:.013029318689039572,angle:11.402018554508686,form:4,tone:.9712584377266467,color:""},{x:.5908712042586297,y:.1919009117009132,rx:.031666516291392076,ry:.01844993272258234,angle:1.3602550188079476,form:0,tone:.7585768064018339,color:""},{x:.6341661261566817,y:.20993578765824453,rx:.027890201117014856,ry:.010024323823662841,angle:57.14866700582206,form:2,tone:.6485743205994368,color:""},{x:.677604026255034,y:.18275392945448574,rx:.021804612643632815,ry:.020673939816717602,angle:165.68631225731224,form:1,tone:.43756142375059426,color:""},{x:.7102609324142496,y:.1834282410989083,rx:.03226666967993961,ry:.014854875614359535,angle:96.19881385937333,form:2,tone:.7038223533891141,color:""},{x:.749488805070891,y:.2068351929300421,rx:.01744093295950227,ry:.017313627919478734,angle:95.04092555958778,form:4,tone:.6850978534203023,color:""},{x:.8078115538408712,y:.2088775627605906,rx:.022987179688909842,ry:.012274202583517791,angle:174.32012342847884,form:1,tone:.942989625968039,color:""},{x:.8266237596436088,y:.20177018600725477,rx:.02478662833190654,ry:.017748704578946166,angle:128.0139461858198,form:2,tone:.45354300015605986,color:""},{x:.8926564775096435,y:.18359284091482148,rx:.01482139563223371,ry:.01770946280374339,angle:71.61732763051987,form:2,tone:.6002889839001,color:""},{x:.9131687007162329,y:.20079859611077752,rx:.02876197626387381,ry:.010097211635214815,angle:31.430703797377646,form:1,tone:.5357157380785793,color:""},{x:.959820977582052,y:.19141677647154853,rx:.031223977195750045,ry:.02037328377031234,angle:43.39766635559499,form:0,tone:.05544227734208107,color:""},{x:.9942996692218401,y:.2081745308854108,rx:.03132717961500438,ry:.010961637148797793,angle:83.22046806570143,form:4,tone:.5803292684722692,color:""},{x:1.0501045983585169,y:.18779980468586438,rx:.030975234790461846,ry:.009925336680330842,angle:28.742931839078665,form:2,tone:.8195945913903415,color:""},{x:1.0935215245275907,y:.1954625165633137,rx:.026828777666781187,ry:.015680009610105464,angle:110.29253967572004,form:0,tone:.19618385354988277,color:""},{x:-.050718757210767657,y:.24471812322780162,rx:.02586348005196097,ry:.009916145223287362,angle:161.1096491664648,form:1,tone:.7143068541772664,color:""},{x:.010786921001611029,y:.237370074020749,rx:.01959103591178638,ry:.013982412857908442,angle:179.540383243002,form:4,tone:.6983626389410347,color:""},{x:.034235612517697855,y:.23085675226379027,rx:.031521424967481955,ry:.009100603451881586,angle:115.57135588489473,form:1,tone:.15928053855895996,color:""},{x:.08541574923023956,y:.23614078952529682,rx:.02927760200798132,ry:.01735151751074815,angle:68.44912660773844,form:0,tone:.7234797582495958,color:""},{x:.11649960814407159,y:.2239262173548687,rx:.018940614680102736,ry:.01066911493721535,angle:76.19831113144755,form:2,tone:.8839904624037445,color:""},{x:.1589493539469792,y:.24313676760389522,rx:.028759689272322937,ry:.020161546532032573,angle:159.8808303521946,form:0,tone:.47556412662379444,color:""},{x:.20363785700643378,y:.23898658291469138,rx:.028703650049130777,ry:.012355271750126368,angle:9.709316762164235,form:3,tone:.8718328876420856,color:""},{x:.2515504373429243,y:.21969780294749955,rx:.020194051054409835,ry:.009947995747340612,angle:92.9970734892413,form:3,tone:.417828323552385,color:""},{x:.2931827859706269,y:.2167851817574477,rx:.014981619366593637,ry:.017252647494910435,angle:82.8940374031663,form:1,tone:.4864027933217585,color:""},{x:.3307495083581796,y:.2444073330894129,rx:.030450575542441842,ry:.01792916521481967,angle:1.5347877005115151,form:4,tone:.6770441269036382,color:""},{x:.34843875260560325,y:.21802095642715988,rx:.022666312299994325,ry:.02057214277923468,angle:37.95475917868316,form:3,tone:.9262649174779654,color:""},{x:.39565165789019036,y:.24291488782236012,rx:.031384621141034755,ry:.012834612563893103,angle:149.72037324216217,form:2,tone:.5921169605571777,color:""},{x:.44698828375157873,y:.2428000877108446,rx:.023374983790083792,ry:.014646639584941834,angle:103.37701806798577,form:4,tone:.7925940616987646,color:""},{x:.49147426917740766,y:.21833523552968284,rx:.028446341283480364,ry:.010883084885682877,angle:55.74027237016708,form:3,tone:.7444871242623776,color:""},{x:.5254114313336101,y:.2348883993442014,rx:.02556270734993715,ry:.020031427038256413,angle:121.20556273497641,form:4,tone:.6064766505733132,color:""},{x:.5689698698422875,y:.21984788288343707,rx:.026965089217263868,ry:.016095341580287085,angle:85.66594950389117,form:1,tone:.7050990166608244,color:""},{x:.5905564073597164,y:.22166653730009506,rx:.015251277263116604,ry:.018958504968418395,angle:55.2935229241848,form:2,tone:.5784858507104218,color:""},{x:.6372679192803811,y:.23006872504599846,rx:.02550259102207339,ry:.008979631095730911,angle:98.56325859669596,form:1,tone:.030531124910339713,color:""},{x:.666949037917518,y:.23343167166582512,rx:.030779365098607854,ry:.014851595032558533,angle:131.12781076692045,form:2,tone:.2661503665149212,color:""},{x:.7105637210368381,y:.2174166033200525,rx:.015045491977308516,ry:.009958017414932394,angle:158.06695943232626,form:2,tone:.9246686168480664,color:""},{x:.7533420729682007,y:.23238336583298372,rx:.02537275361102154,ry:.020174832850028666,angle:152.46268859133124,form:3,tone:.2676323424093425,color:""},{x:.8145118083268486,y:.24369654453670692,rx:.01835652891496601,ry:.016869402031372528,angle:168.22067581582814,form:2,tone:.014526934130117297,color:""},{x:.8460254039334061,y:.23686028598990086,rx:.022385276124477178,ry:.020094308772565673,angle:59.4660930801183,form:3,tone:.6048126136884093,color:""},{x:.8942826867651814,y:.23833703348794763,rx:.02567645921077337,ry:.011594160337711957,angle:143.1208698777482,form:3,tone:.9319988472852856,color:""},{x:.9241292772147544,y:.22399832591453708,rx:.02554373344616748,ry:.019569461189103438,angle:123.64971186965704,form:3,tone:.2585518606938422,color:""},{x:.9536463378342936,y:.22689233756491642,rx:.031175039375720113,ry:.01638222629425059,angle:172.11043796036392,form:3,tone:.40989899612031877,color:""},{x:.9964234724217024,y:.2240305983899762,rx:.02969915162406388,ry:.019236893839485975,angle:172.76396493427455,form:0,tone:.2456540334969759,color:""},{x:1.0411166444402442,y:.23449317237173153,rx:.02082771535288427,ry:.013935422282261366,angle:76.19331480469555,form:1,tone:.4532190014142543,color:""},{x:-.025193957638697303,y:.2648382212728952,rx:.02994316766840933,ry:.011355178543715743,angle:67.06206819042563,form:1,tone:.2876446763984859,color:""},{x:.015000585263341273,y:.2502972444066735,rx:.028553292350591848,ry:.011201499715049964,angle:178.45480792690068,form:1,tone:.944757804973051,color:""},{x:.03161187939969441,y:.269039438764987,rx:.028169378236355,ry:.009514136317585341,angle:15.30589540489018,form:1,tone:.4876998132094741,color:""},{x:.08824865843461611,y:.2684853433478603,rx:.023054129063539656,ry:.01210467655778736,angle:107.83630568068475,form:2,tone:.5692012442741543,color:""},{x:.13342707974681994,y:.2528369459230072,rx:.020940840169154117,ry:.013521475544086753,angle:108.5043853148818,form:2,tone:.38037155056372285,color:""},{x:.15076033887282703,y:.2507042196690888,rx:.026349357350341072,ry:.009678634138454953,angle:65.76962938997895,form:3,tone:.8308637288864702,color:""},{x:.20578088135319145,y:.2511076390974358,rx:.01641520432714587,ry:.009298390788539432,angle:7.150725228711963,form:2,tone:.2668190021067858,color:""},{x:.22910861104851726,y:.2563414789438174,rx:.020920794758611916,ry:.014941857615836678,angle:63.05165202822536,form:3,tone:.28078027558512986,color:""},{x:.26574592090120874,y:.26182745707262994,rx:.020482261248277924,ry:.01774589730135732,angle:93.98296119645238,form:3,tone:.6581691331230104,color:""},{x:.31148857513057626,y:.2589839180862883,rx:.025385581389372025,ry:.014087526608671972,angle:93.98366112727672,form:0,tone:.501751123694703,color:""},{x:.36102607025007893,y:.2650445994671982,rx:.018719036107354387,ry:.02032117622237674,angle:48.889355370774865,form:3,tone:.5531942965462804,color:""},{x:.41465257269263384,y:.25559464017701217,rx:.019642036750125758,ry:.01503271604565113,angle:103.9901865972206,form:0,tone:.8095345909241587,color:""},{x:.4494576854511377,y:.2515720876290286,rx:.032223611695345815,ry:.016532760798026666,angle:75.86116768419743,form:4,tone:.3657242660410702,color:""},{x:.4778897971525143,y:.27057133613242906,rx:.026210033193151145,ry:.008850434966026811,angle:61.91830950323492,form:1,tone:.09675538330338895,color:""},{x:.5352626927793072,y:.2618604629100383,rx:.03160297783130965,ry:.01317699937061285,angle:159.6271391864866,form:0,tone:.7389753833413124,color:""},{x:.5523370015384322,y:.26070420687026363,rx:.03132760305973152,ry:.019250458949935476,angle:102.45446351822466,form:3,tone:.9937226951587945,color:""},{x:.6005467201125786,y:.2639972294511398,rx:.014414382431904625,ry:.010323928495728052,angle:42.98286063596606,form:1,tone:.9341747495345771,color:""},{x:.6392241565962733,y:.27523002178572054,rx:.016800417204399343,ry:.017401687824328143,angle:140.3652720199898,form:2,tone:.24007899756543338,color:""},{x:.6874110801258595,y:.26553727695995377,rx:.027671548862570887,ry:.014366234965883363,angle:84.05086618848145,form:4,tone:.42324020247906446,color:""},{x:.7093229829978408,y:.2530211974821065,rx:.026182534342264238,ry:.012421744260230492,angle:93.75724505167454,form:1,tone:.5918644762132317,color:""},{x:.7590545655293628,y:.26957451947115746,rx:.025929487871262216,ry:.014750025554907998,angle:102.02369827777147,form:1,tone:.06234713504090905,color:""},{x:.803568151978728,y:.25825330699598364,rx:.03160092665685728,ry:.01643278914246131,angle:139.50719161424786,form:3,tone:.29268364212475717,color:""},{x:.8397710309398464,y:.261578188031668,rx:.020459476825021576,ry:.015225846536376137,angle:66.60234603099525,form:0,tone:.5874710213392973,color:""},{x:.8786485229766123,y:.2719036934490393,rx:.016354245376836756,ry:.010120964936746083,angle:41.69098400976509,form:4,tone:.17769970116205513,color:""},{x:.9306322738589567,y:.2627141746988409,rx:.02345737366752119,ry:.013020098091992739,angle:136.5963658131659,form:0,tone:.46693983068689704,color:""},{x:.953212986360307,y:.26078798616900284,rx:.021776239512135746,ry:.015191202111069042,angle:74.48284220416099,form:4,tone:.41765883076004684,color:""},{x:1.0097687674348907,y:.27221022191896543,rx:.027618524558500668,ry:.009378497429304368,angle:123.2496487442404,form:1,tone:.18216332141309977,color:""},{x:1.0448416943618746,y:.2691812821459126,rx:.019883825979375457,ry:.019786283643106303,angle:5.8605874283239245,form:1,tone:.8095605748239905,color:""},{x:.008768609802279453,y:.2950980214073456,rx:.03163437612901195,ry:.020132141129335028,angle:44.6195833850652,form:3,tone:.9260266339406371,color:""},{x:.04674515751603087,y:.3095872847686993,rx:.028693675718948895,ry:.009362348994939138,angle:168.16593218129128,form:1,tone:.6725427492056042,color:""},{x:.07875993573026249,y:.30386796014403183,rx:.02458007658573707,ry:.015810910114117286,angle:18.638321422040462,form:2,tone:.6012307056225836,color:""},{x:.12853463675232651,y:.31016171497247974,rx:.026833928402784268,ry:.0192534212839869,angle:45.83213409874588,form:2,tone:.5028384325560182,color:""},{x:.15644054213912506,y:.287316164798191,rx:.028413779250783103,ry:.017920836644600317,angle:66.75616602413356,form:3,tone:.5283043254166842,color:""},{x:.2151776983424211,y:.2979574795439728,rx:.01843453084910204,ry:.01279764841373168,angle:50.173752321861684,form:0,tone:.22729313862510026,color:""},{x:.2355595627756638,y:.2910389554802287,rx:.02132320658915614,ry:.013964925017713776,angle:100.33863516524434,form:4,tone:.17538282042369246,color:""},{x:.2748996488575109,y:.3098215220496328,rx:.022797513266401802,ry:.011159394333491309,angle:122.37455118913203,form:4,tone:.4244422751944512,color:""},{x:.3054602470869374,y:.29029916813354073,rx:.026279680140413594,ry:.017535908057935184,angle:90.69321096874774,form:0,tone:.7374436827376485,color:""},{x:.3657966030065301,y:.29033340490238924,rx:.02020006118569213,ry:.01909628812652968,angle:176.39559015166014,form:4,tone:.04902884014882147,color:""},{x:.41446064599248106,y:.2861565744867742,rx:.016537905371504222,ry:.017946737528596577,angle:28.727199509739876,form:0,tone:.714597508776933,color:""},{x:.4449967867241287,y:.31193769942728233,rx:.0184613124309947,ry:.01943834636182061,angle:86.98742317501456,form:1,tone:.6396812626626343,color:""},{x:.486096179880002,y:.2860482686085445,rx:.030403760322299966,ry:.012949434685280292,angle:51.08416727744043,form:4,tone:.5921398028731346,color:""},{x:.5276885398607603,y:.3014511743688026,rx:.017121527258202325,ry:.009419149961971802,angle:104.30416581686586,form:2,tone:.5427197844255716,color:""},{x:.5720837588874506,y:.30122895791623716,rx:.030355016651176486,ry:.018833550699578292,angle:31.89713789150119,form:2,tone:.7159915748052299,color:""},{x:.5885898465356689,y:.30880816695150404,rx:.0159633861330489,ry:.011110209295308612,angle:157.45097294915468,form:1,tone:.07726227934472263,color:""},{x:.6322453403079568,y:.3028316096919609,rx:.030726041388271418,ry:.010551113729240292,angle:42.51938891597092,form:1,tone:.14953947346657515,color:""},{x:.6782450869632363,y:.30837219294877993,rx:.01606706198902078,ry:.013969609533231533,angle:179.78475134354085,form:3,tone:.7474644726607949,color:""},{x:.7215906427666777,y:.29535384757972033,rx:.027277958876194167,ry:.020018690413548798,angle:165.91009486466646,form:3,tone:.7949565113522112,color:""},{x:.7520524039923716,y:.30984412015577795,rx:.030046308131051778,ry:.009527098919888018,angle:29.744962588883936,form:3,tone:.06183108291588724,color:""},{x:.8041258847440318,y:.284373015299438,rx:.014274406263226038,ry:.015558182124566325,angle:174.01221874170005,form:0,tone:.17634224705398083,color:""},{x:.8348852437069925,y:.2968352532962768,rx:.03213527793261073,ry:.017896260129587938,angle:33.667153059504926,form:2,tone:.3095734727103263,color:""},{x:.8659608924185437,y:.3047805807955708,rx:.03304288759045281,ry:.017553808322546056,angle:21.713960710912943,form:0,tone:.325966605450958,color:""},{x:.9296851532739243,y:.30148966905570795,rx:.029449449852933934,ry:.01927649961872909,angle:132.6763789029792,form:3,tone:.3324659566860646,color:""},{x:.9494072524669068,y:.31138352768705246,rx:.024703284876373265,ry:.01187102945864501,angle:136.08272873796523,form:1,tone:.001034327782690525,color:""},{x:1.0127855122399143,y:.28546233725246173,rx:.025291866807608154,ry:.012645014451546414,angle:135.62097526621073,form:1,tone:.9800669776741415,color:""},{x:1.0321713874008704,y:.30285482671567526,rx:.033205128018791455,ry:.013989583174494948,angle:10.75200229883194,form:4,tone:.2992073562927544,color:""},{x:-.011539769338455503,y:.3355345486085552,rx:.02602140013375507,ry:.014197204499120143,angle:143.96194356959313,form:1,tone:.6543060375843197,color:""},{x:.05508988885989121,y:.3273261384453933,rx:.026194761429524906,ry:.01776109654148635,angle:122.45916243642569,form:1,tone:.5280415513552725,color:""},{x:.08312919193251084,y:.3373474097219451,rx:.021039216485013702,ry:.014086372067426347,angle:83.05719068739563,form:0,tone:.2464417067822069,color:""},{x:.12371988409147992,y:.32644434053288107,rx:.026807546412412633,ry:.02009930822878926,angle:78.08012793771923,form:1,tone:.09556433744728565,color:""},{x:.15908187352425668,y:.31886640007400263,rx:.027352134247068845,ry:.009204523997221983,angle:134.24539180006832,form:4,tone:.5072448749560863,color:""},{x:.1853155769129019,y:.3347594470330085,rx:.032459121622875516,ry:.02026755072738625,angle:154.86729802563787,form:0,tone:.08964927261695266,color:""},{x:.2460207499783978,y:.34592391247813326,rx:.01763410884478392,ry:.01945677104026387,angle:144.45997555274516,form:3,tone:.39184549334459007,color:""},{x:.29103990307700445,y:.33327334468815273,rx:.021833642183337387,ry:.012661792851187483,angle:151.13331229425967,form:2,tone:.8682758631184697,color:""},{x:.308591284778817,y:.32191574664954864,rx:.031185255373364945,ry:.018652902602127198,angle:160.378218437545,form:2,tone:.6404556150082499,color:""},{x:.36386707126214757,y:.3262575191944885,rx:.03226517554695423,ry:.009299925172971497,angle:136.8499604612589,form:1,tone:.3127574031241238,color:""},{x:.40796025587759643,y:.3339591415775219,rx:.021615212631872223,ry:.020565095603203395,angle:39.646334820427,form:1,tone:.7248167672660202,color:""},{x:.4514218358851501,y:.33197796426458487,rx:.031046330002600018,ry:.012467262139132951,angle:166.78657195530832,form:4,tone:.24851543456315994,color:""},{x:.4769707431314581,y:.3414248374741059,rx:.024991469003021165,ry:.016563392999338084,angle:25.19080964382738,form:3,tone:.5099946141708642,color:""},{x:.505781919972986,y:.33748908189920096,rx:.01487519964496768,ry:.017410626668516394,angle:4.1870407573878765,form:1,tone:.6823367509059608,color:""},{x:.5699890068500847,y:.3192477475868391,rx:.017763980745254933,ry:.020128957765674523,angle:165.57251677382737,form:0,tone:.5879418074619025,color:""},{x:.5874039988638634,y:.3402544417609534,rx:.029003524344500216,ry:.01611278917127144,angle:60.471325339749455,form:2,tone:.798373687081039,color:""},{x:.6312100367591474,y:.3190987432994459,rx:.03279149933995159,ry:.016044965134169947,angle:89.82844721060246,form:1,tone:.16991398693062365,color:""},{x:.6748087593134462,y:.31932967815028507,rx:.03141853323925646,ry:.01755838763046345,angle:175.763669796288,form:1,tone:.9022187502123415,color:""},{x:.7326573803743273,y:.3366695166145641,rx:.03203800749217842,ry:.015184307414074871,angle:101.20290263090283,form:0,tone:.6289254536386579,color:""},{x:.7567261636832966,y:.3388396864220176,rx:.025152596676834265,ry:.01999616679555883,angle:61.70994850806892,form:2,tone:.3666424583643675,color:""},{x:.8088318564029567,y:.3360871793748657,rx:.019506561721249666,ry:.020409064119019483,angle:121.84579098131508,form:1,tone:.3234701019246131,color:""},{x:.8346610306226213,y:.33140783002635765,rx:.016692933678086167,ry:.015448248739130973,angle:48.300442937761545,form:4,tone:.4265285669825971,color:""},{x:.8865921205720408,y:.3265204785646093,rx:.028839564351816418,ry:.019728722950564145,angle:11.200192091055214,form:2,tone:.772209758637473,color:""},{x:.9261738200248202,y:.32240096889272984,rx:.027617525523788666,ry:.014616795318250981,angle:16.51201539672911,form:4,tone:.2066736752167344,color:""},{x:.967738811720394,y:.345883519186945,rx:.030804333957599742,ry:.02068023328589127,angle:75.66464252304286,form:2,tone:.6487461405340582,color:""},{x:.9977330577709355,y:.34306802971928035,rx:.021830818112228194,ry:.0162844165395594,angle:4.77505087852478,form:4,tone:.9569385168142617,color:""},{x:.039236266622418824,y:.36708694177653367,rx:.01824429878849056,ry:.011550257702278105,angle:57.582490048371255,form:1,tone:.5080637179780751,color:""},{x:.09520138319853404,y:.35248309064103195,rx:.01827852639489898,ry:.020331595154538393,angle:127.47281676158309,form:2,tone:.9526167954318225,color:""},{x:.12644015704800943,y:.35941317801720063,rx:.014498185436249013,ry:.014024670816345737,angle:83.09070505667478,form:4,tone:.5961824737023562,color:""},{x:.17134727416457435,y:.3718608070367704,rx:.015336606036247397,ry:.013099962717537971,angle:153.3418006170541,form:1,tone:.4483146062120795,color:""},{x:.18818745664016212,y:.35695840018322356,rx:.014580298745310775,ry:.012831361150050175,angle:12.519334587268531,form:0,tone:.40055856690742075,color:""},{x:.2549351446829295,y:.3528123001755395,rx:.03279749734559319,ry:.012578612471208655,angle:11.603639535605907,form:1,tone:.44974652165547013,color:""},{x:.28219327632177693,y:.3534102492402433,rx:.022574447010381787,ry:.009959861604787661,angle:98.78602779004723,form:1,tone:.08018080121837556,color:""},{x:.3106319417776358,y:.3623778834320035,rx:.03200574028564555,ry:.016769994189026288,angle:81.50800581090152,form:0,tone:.3835179749876261,color:""},{x:.3600572587396115,y:.37104618391459304,rx:.022577648170578106,ry:.014426832231835064,angle:74.69029740896076,form:1,tone:.7672952834982425,color:""},{x:.3977808008573842,y:.36707468143209804,rx:.01406473577632944,ry:.010851473860924252,angle:160.42284356430173,form:1,tone:.737490092869848,color:""},{x:.4534688792798604,y:.3578372243930576,rx:.018277595833603912,ry:.012759479476505341,angle:125.84454242605716,form:0,tone:.6606728646438569,color:""},{x:.4875040866025091,y:.3595973610492099,rx:.020537867683156297,ry:.01954941645059278,angle:138.4907026682049,form:3,tone:.5213185595348477,color:""},{x:.5054825311687835,y:.3730888779237652,rx:.022863061349036193,ry:.01797477585587977,angle:49.39150869380683,form:1,tone:.008296136045828462,color:""},{x:.5561662852755346,y:.3679884662524893,rx:.027293577345478093,ry:.011601811268670707,angle:87.79343448579311,form:4,tone:.6872738529928029,color:""},{x:.6078768724066053,y:.3648938625792661,rx:.018240725137199976,ry:.015783576189946587,angle:115.95691802445799,form:3,tone:.09799625515006483,color:""},{x:.6389697120860874,y:.36619908724068007,rx:.021541906925723827,ry:.011618350909817313,angle:85.22202677093446,form:0,tone:.326650470495224,color:""},{x:.6685826914435059,y:.37251026386405295,rx:.030869754754552572,ry:.015141361819767994,angle:138.08677745517343,form:2,tone:.8208589360583574,color:""},{x:.7191325993558768,y:.37648485969991374,rx:.014164243462323775,ry:.011779251111575852,angle:179.12726132199168,form:3,tone:.7822680729441345,color:""},{x:.7452713416728373,y:.3719002202644399,rx:.028805915667595845,ry:.012893312444946962,angle:132.18841165769845,form:1,tone:.46694550360552967,color:""},{x:.8065926045703307,y:.362763331768535,rx:.02018284863969682,ry:.01403564491533065,angle:155.54953423328698,form:4,tone:.6349502904340625,color:""},{x:.8517178832129484,y:.36977643350829115,rx:.022480629680474092,ry:.009683724945122667,angle:23.98254271131009,form:2,tone:.21853897185064852,color:""},{x:.8902166263572453,y:.35423906505137165,rx:.03145579394206596,ry:.012049210621669968,angle:6.642584837973118,form:3,tone:.1439372436143458,color:""},{x:.9168034830285122,y:.3755191276217328,rx:.025368196271043742,ry:.009591963985891272,angle:140.9307727077976,form:4,tone:.8852266704197973,color:""},{x:.9502293352294137,y:.3559308873306021,rx:.03038996874113409,ry:.012901923173368381,angle:88.06603568606079,form:3,tone:.9604456480592489,color:""},{x:.9862588885068432,y:.3538965920630361,rx:.033033512189095005,ry:.013307354573023187,angle:140.27860590722412,form:0,tone:.8401700046379119,color:""},{x:.04466424030914214,y:.3987012992070459,rx:.017371764874410025,ry:.014536990532586004,angle:53.03708651103079,form:1,tone:.0905766049399972,color:""},{x:.07278969764668361,y:.401844342354805,rx:.02837245317534019,ry:.02038319963766363,angle:168.28214458655566,form:4,tone:.4082993271294981,color:""},{x:.1254082534875508,y:.4063153806881461,rx:.029938790754923502,ry:.020384593742499745,angle:37.38307759165764,form:0,tone:.10842344583943486,color:""},{x:.16843175768186075,y:.3887153009585638,rx:.03295725121249461,ry:.015570413017582992,angle:109.05820066574961,form:3,tone:.7296051250305027,color:""},{x:.19125452897501014,y:.40352269573312,rx:.026735842234586606,ry:.02037574423322008,angle:62.86363332532346,form:4,tone:.8884248547255993,color:""},{x:.24376414103024857,y:.4105968607859939,rx:.01589695065568465,ry:.017617179653080097,angle:117.57250731345266,form:3,tone:.44641188462264836,color:""},{x:.2947641476916448,y:.39995873919864855,rx:.01535810160811374,ry:.019515423781268176,angle:30.574629809707403,form:4,tone:.031077570747584105,color:""},{x:.32417637010826245,y:.39613531912834327,rx:.02539679065187401,ry:.017123824899011774,angle:7.574804057367146,form:0,tone:.9566853649448603,color:""},{x:.3737375861834454,y:.4056771028271548,rx:.028849285479298416,ry:.011443460738932239,angle:79.51731671579182,form:2,tone:.4750257348641753,color:""},{x:.3986799051069696,y:.4056499704537421,rx:.023108606226005697,ry:.01572763461260219,angle:25.404289844445884,form:4,tone:.6143184585962445,color:""},{x:.4454225547619718,y:.41409143558748823,rx:.03056241380631811,ry:.011795877272590433,angle:175.6104251369834,form:1,tone:.14267360651865602,color:""},{x:.4657524015220863,y:.3884849723785772,rx:.01552665830549821,ry:.019408738620041846,angle:142.46837517712265,form:3,tone:.22068354464136064,color:""},{x:.5207465129027125,y:.40524206390320894,rx:.02923596764337938,ry:.011260013515489555,angle:17.38593022339046,form:1,tone:.21343805082142353,color:""},{x:.5514727912929899,y:.4084114176964136,rx:.017795119435271196,ry:.009142627320263176,angle:117.5361925503239,form:4,tone:.2710829128045589,color:""},{x:.6010418017801025,y:.4048825479914287,rx:.0215395894925977,ry:.014026383185704263,angle:154.3035271950066,form:3,tone:.33311247592791915,color:""},{x:.6337195501742691,y:.3935651513493753,rx:.016092430251677954,ry:.015082938925292428,angle:47.662783158011734,form:1,tone:.5804869073908776,color:""},{x:.6714760103218013,y:.4019091846746092,rx:.020882520775363518,ry:.010869102170806987,angle:144.96653557755053,form:0,tone:.1664467127993703,color:""},{x:.7341607147924842,y:.3885054748063508,rx:.021687163571629937,ry:.012859870114664941,angle:77.6731590880081,form:4,tone:.1248635018710047,color:""},{x:.7652346551320159,y:.4111453547341079,rx:.029305370328980576,ry:.017968915598254396,angle:149.9633527547121,form:2,tone:.3533676420338452,color:""},{x:.8008125023040971,y:.39600327782506856,rx:.01862208602804873,ry:.014708973644293624,angle:54.71747147385031,form:2,tone:.16975457756780088,color:""},{x:.8549432742818329,y:.4144975654051493,rx:.031489158006950645,ry:.010942212571841588,angle:93.84373418055475,form:0,tone:.9497731849551201,color:""},{x:.878919004429714,y:.4079964627784189,rx:.02107473051410579,ry:.01644564770567105,angle:77.70929632242769,form:0,tone:.07904324238188565,color:""},{x:.9263115961008819,y:.41194643856314067,rx:.02022181672753772,ry:.019817200921092876,angle:49.118083845824,form:4,tone:.13402758864685893,color:""},{x:.9608267607524377,y:.3990965510838195,rx:.030532308193157436,ry:.016939522808955023,angle:32.72858098614961,form:1,tone:.16658308799378574,color:""},{x:.0691330510520404,y:.44520849551525066,rx:.023149905169712572,ry:.00905228782235991,angle:66.25120488926768,form:0,tone:.19304784713312984,color:""},{x:.11112043843761862,y:.4241105989228633,rx:.025385313560761014,ry:.011606519238201135,angle:32.5212261127308,form:3,tone:.9617604359518737,color:""},{x:.16093311572438465,y:.4372477143252289,rx:.028372369566117984,ry:.017447409286296997,angle:73.69534936733544,form:3,tone:.4613713724538684,color:""},{x:.19773298410929072,y:.44150825501601726,rx:.02273021889470698,ry:.012612634943063548,angle:143.225069004111,form:0,tone:.6148789247963578,color:""},{x:.2425774320055877,y:.43808888105409577,rx:.026678927500776464,ry:.014242272871666217,angle:159.8133385553956,form:4,tone:.5901813046075404,color:""},{x:.28849230275723237,y:.4204780050941634,rx:.01734197200527305,ry:.00885609977820568,angle:124.11543576512486,form:2,tone:.3728232418652624,color:""},{x:.3306616621015878,y:.43828942675708166,rx:.017120778246060907,ry:.010620792721560914,angle:42.52492683939636,form:2,tone:.7450681384652853,color:""},{x:.3687521631126918,y:.42550186535715695,rx:.03242085143252394,ry:.020140652529034356,angle:41.80489608552307,form:1,tone:.3651940014678985,color:""},{x:.40883801672293696,y:.440278413306897,rx:.028816926245817116,ry:.013342621974925353,angle:18.428137991577387,form:4,tone:.6178896590135992,color:""},{x:.42572414343745923,y:.43350272393210504,rx:.028468697333032793,ry:.011993022827510986,angle:71.88803431112319,form:4,tone:.6097565765958279,color:""},{x:.4742923361246567,y:.4473851193011887,rx:.03189058348304526,ry:.01638874931922388,angle:50.524446750059724,form:0,tone:.8102834383025765,color:""},{x:.5135377246084569,y:.4289337952813562,rx:.014907788514199112,ry:.014278751892767614,angle:33.23752335738391,form:3,tone:.9967150094453245,color:""},{x:.5538925184884104,y:.4339121600443214,rx:.02916057305744811,ry:.014368991385444486,angle:108.94841596484184,form:2,tone:.3210153919644654,color:""},{x:.5967796665627181,y:.4439794014451358,rx:.03283456058965704,ry:.017763867438798563,angle:148.64083583001047,form:3,tone:.5299591885413975,color:""},{x:.6420631545670773,y:.4207556985266391,rx:.016060931339336292,ry:.011513717365287075,angle:94.054816653952,form:0,tone:.7102845124900341,color:""},{x:.6823841626057567,y:.42809500338448936,rx:.020096218164948908,ry:.010421144788420817,angle:160.80835407134145,form:0,tone:.9291671284008771,color:""},{x:.7098208991456945,y:.43126515371286467,rx:.028091898809539245,ry:.01687415419732017,angle:135.84516456350684,form:2,tone:.5267992089502513,color:""},{x:.7662331054438232,y:.4404329795129607,rx:.0192388998456286,ry:.01810193784897613,angle:85.30317210126668,form:2,tone:.2288707501720637,color:""},{x:.7950660519894321,y:.44627321422351496,rx:.03024904360577075,ry:.015429340874480942,angle:173.18826307542622,form:3,tone:.5883234953507781,color:""},{x:.8375412385076755,y:.4434121781926065,rx:.021416452108557537,ry:.019693617068256536,angle:23.681163671426475,form:2,tone:.7537576241884381,color:""},{x:.8849631886375472,y:.43673329589864784,rx:.02205426664573194,ry:.018964716351343176,angle:76.85574855655432,form:0,tone:.01596158230677247,color:""},{x:.9263044017847929,y:.42561027573685073,rx:.019256492857641576,ry:.010752366912035492,angle:22.33692190144211,form:4,tone:.3660826978739351,color:""},{x:.09304164379921513,y:.45553634120736597,rx:.018076954601501896,ry:.012387084225006019,angle:72.1010456699878,form:3,tone:.011059540323913097,color:""},{x:.10849271915128508,y:.4582120106547261,rx:.03301586765093641,ry:.015078675645519598,angle:39.91741369944066,form:4,tone:.2744227743241936,color:""},{x:.16941256680336703,y:.4690851178329238,rx:.03200100368209225,ry:.01179758027432125,angle:13.059374280273914,form:4,tone:.42218299815431237,color:""},{x:.19685909231950882,y:.4635592639286479,rx:.02436781457971812,ry:.016527955070829582,angle:31.64586825761944,form:0,tone:.8429539611097425,color:""},{x:.2304053946623926,y:.4609979354935041,rx:.026662862927785042,ry:.014810479963838276,angle:127.74662646465003,form:2,tone:.7595608364790678,color:""},{x:.272228318126303,y:.4621102088288088,rx:.014326290788380809,ry:.011435147868085372,angle:176.5076925745234,form:3,tone:.6479433935601264,color:""},{x:.31151455346555557,y:.4819702515909993,rx:.021647523528282732,ry:.016405368720786417,angle:58.32929218187928,form:1,tone:.5460864542983472,color:""},{x:.3691220878478332,y:.4594822180201135,rx:.021513602732810288,ry:.01782204981642758,angle:177.10239958483726,form:0,tone:.8399956475477666,color:""},{x:.4152236628291989,y:.47996901574669126,rx:.018033750035758477,ry:.01765648474013973,angle:133.88085239566863,form:4,tone:.5726178521290421,color:""},{x:.4544872470556786,y:.4544723955992689,rx:.023619251690829665,ry:.016642516058761943,angle:76.57138473819941,form:2,tone:.18913272791542113,color:""},{x:.47697734873226066,y:.4627773510126185,rx:.02203792172935907,ry:.016038910557673414,angle:21.282314658164978,form:2,tone:.07355861039832234,color:""},{x:.516756770377502,y:.4666163979028426,rx:.02509468157095817,ry:.017709706392814006,angle:30.245379307307303,form:0,tone:.02501585497520864,color:""},{x:.5680332605126852,y:.4692077894420769,rx:.014965596694377565,ry:.013385561061372692,angle:179.14429410360754,form:1,tone:.42509816959500313,color:""},{x:.6085032147510796,y:.47733810050048536,rx:.02656886115485076,ry:.01475646960778855,angle:169.73361512180418,form:1,tone:.4540379785466939,color:""},{x:.649604393839538,y:.47261427442716814,rx:.02003699294420223,ry:.013922022099087173,angle:122.17007344588637,form:0,tone:.123801841866225,color:""},{x:.680336529610527,y:.46261673481854654,rx:.022453550374071363,ry:.017486323588691576,angle:58.192493696697056,form:1,tone:.8487704179715365,color:""},{x:.7300652021761396,y:.4720571640126463,rx:.031038784982582456,ry:.015396977177189462,angle:35.35173182375729,form:2,tone:.9331237962469459,color:""},{x:.7490074031127131,y:.463138897222264,rx:.015901949532686376,ry:.019291409074607593,angle:129.74983397405595,form:4,tone:.9734110890422016,color:""},{x:.7952959333333587,y:.4564968191953417,rx:.016439856591071413,ry:.009938755204598856,angle:80.4578385874629,form:4,tone:.5199865722097456,color:""},{x:.8522326093882305,y:.4777572644739174,rx:.02589543590996993,ry:.02060677240531137,angle:20.76780414674431,form:3,tone:.2504833412822336,color:""},{x:.8659300092771877,y:.4728880847003683,rx:.03200519582604032,ry:.014657074775570437,angle:47.68136437050998,form:0,tone:.4553284887224436,color:""},{x:.17363129290470816,y:.511039890072949,rx:.03162495684097527,ry:.018254989611270853,angle:165.82234794739634,form:1,tone:.23564772470854223,color:""},{x:.20823383191290254,y:.5134732741103792,rx:.015972577739929692,ry:.01625349371256029,angle:3.0450722482055426,form:0,tone:.4865509085357189,color:""},{x:.2367598071388077,y:.4935074110697538,rx:.014456987250309677,ry:.01746299768133073,angle:93.31299965735525,form:1,tone:.8851279385853559,color:""},{x:.2898890810045236,y:.4939746028519968,rx:.019960950515390607,ry:.015423711089570111,angle:85.07688095793128,form:4,tone:.7069080541841686,color:""},{x:.31612948443061695,y:.49998826595412904,rx:.03238632146335779,ry:.008970850036386214,angle:32.17338584829122,form:0,tone:.5772890455555171,color:""},{x:.3537074464998831,y:.5013179224889045,rx:.02233089600291869,ry:.009367576816091147,angle:125.49812545068562,form:3,tone:.6667701816186309,color:""},{x:.4116139789020709,y:.49495465434124325,rx:.031028429001102645,ry:.011574726035307587,angle:91.05105507653207,form:1,tone:.20136329368688166,color:""},{x:.4394648771913268,y:.4939017470021979,rx:.029357363823882335,ry:.019152014606257237,angle:119.30834736675024,form:3,tone:.6546914526261389,color:""},{x:.4811215521040471,y:.4981134092935157,rx:.014958178356219553,ry:.016034893914036015,angle:48.20278307888657,form:3,tone:.5242381987627596,color:""},{x:.5301954017200781,y:.5089524550594884,rx:.022509861388736077,ry:.019889819917232116,angle:155.26291052810848,form:2,tone:.78899254091084,color:""},{x:.5465336619582009,y:.5080331473675839,rx:.027951167769409275,ry:.017214445640997656,angle:57.14745820965618,form:2,tone:.47987571847625077,color:""},{x:.5963230264878804,y:.49862833219997527,rx:.023989350849279372,ry:.01797801632544861,angle:93.48435195162892,form:3,tone:.5669683194719255,color:""},{x:.6306163225979362,y:.4951003834443334,rx:.03154796785182145,ry:.019553228521566584,angle:46.574643147177994,form:3,tone:.11926914635114372,color:""},{x:.6868759811723367,y:.5008229451051706,rx:.016202840659862727,ry:.012312522694295669,angle:91.10016108490527,form:1,tone:.16356149036437273,color:""},{x:.7181959643332748,y:.5120895827642032,rx:.019967740672902298,ry:.019615802278691533,angle:39.438012088648975,form:3,tone:.8072414363268763,color:""},{x:.7692298502882116,y:.5023795759819091,rx:.028241827172731777,ry:.015617389696937215,angle:45.63110835850239,form:2,tone:.28992696152999997,color:""},{x:.8130181154829953,y:.4926154683837584,rx:.014842624927535271,ry:.011252091692082144,angle:152.7448939019814,form:2,tone:.4877402314450592,color:""},{x:.8266718672996817,y:.4985484373822109,rx:.021758138542676768,ry:.01037622791929202,angle:145.6394003983587,form:1,tone:.44281958788633347,color:""},{x:.20540289038296594,y:.5399524220561838,rx:.017759217224657866,ry:.011166910463979834,angle:123.17730986047536,form:1,tone:.8621167845558375,color:""},{x:.23036575030730888,y:.5427755845317702,rx:.031161371837487923,ry:.013308983805035233,angle:116.8457751441747,form:1,tone:.353080621920526,color:""},{x:.28807104811118783,y:.5222540342314482,rx:.025440590836602293,ry:.019164036711038068,angle:64.16150737088174,form:4,tone:.7165098174009472,color:""},{x:.3275331417500411,y:.5358461662373624,rx:.028207353497668803,ry:.014986077428354212,angle:143.56550004333258,form:1,tone:.3900033482350409,color:""},{x:.36206183910562684,y:.5394897802539991,rx:.028183360370331742,ry:.015695701949186073,angle:23.775331587530673,form:1,tone:.12763082957826555,color:""},{x:.4137444939236017,y:.5483296012652795,rx:.01618418484953256,ry:.018597630420195566,angle:34.21106795780361,form:1,tone:.3455474842339754,color:""},{x:.445237004075699,y:.5445493455595896,rx:.0144123369467975,ry:.019498504137593207,angle:90.39698482956737,form:3,tone:.57270044577308,color:""},{x:.4786674958034641,y:.5507926669992675,rx:.03050433330240917,ry:.017538123665423355,angle:119.93010135367513,form:0,tone:.9728520191274583,color:""},{x:.5277420948222571,y:.5331273488359276,rx:.0240791414064353,ry:.019344495032260503,angle:59.921535146422684,form:1,tone:.001561446813866496,color:""},{x:.5543840735721972,y:.5410375766711626,rx:.014832568656469059,ry:.01906545954328853,angle:6.465507159009576,form:0,tone:.1486266227439046,color:""},{x:.6145401853093373,y:.5468824581007717,rx:.01464809495124905,ry:.017172525845254673,angle:132.25669726263732,form:3,tone:.37234428175725043,color:""},{x:.6435013962380751,y:.5303169903928318,rx:.022657600418525586,ry:.010229286696053993,angle:90.18052406609058,form:0,tone:.7073019598610699,color:""},{x:.6661596225080595,y:.5258906376664635,rx:.026078485512140474,ry:.01776009471409751,angle:142.42096947971731,form:1,tone:.20094178407453,color:""},{x:.7313780513719854,y:.5459199956114764,rx:.023306188343686755,ry:.015329728635585863,angle:25.874846493825316,form:1,tone:.14256586879491806,color:""},{x:.7662172263910471,y:.5431945262651537,rx:.01439594186399676,ry:.012409001077344842,angle:154.80613825377077,form:2,tone:.45473742787726223,color:""},{x:.7869055600965488,y:.5484129830076016,rx:.02651923747351707,ry:.017632336695554616,angle:173.03000880405307,form:1,tone:.6449133339338005,color:""},{x:.28081264448884263,y:.5695437819706307,rx:.03131546125450369,ry:.018587168966104618,angle:154.51681213919073,form:4,tone:.8485944250132889,color:""},{x:.3315324666380972,y:.5589889460105603,rx:.030506096113829137,ry:.014451714705700749,angle:2.810158347710967,form:3,tone:.9370171800255775,color:""},{x:.36809526517719743,y:.5758582532415031,rx:.02748389687082719,ry:.019795993447807258,angle:28.567694700323045,form:0,tone:.26153864269144833,color:""},{x:.41078261527996157,y:.5607852003008948,rx:.019924664014553485,ry:.01387331705468187,angle:75.22084577009082,form:2,tone:.9258156749419868,color:""},{x:.44250373585065467,y:.5749658240359797,rx:.02587642714554237,ry:.0198976701374118,angle:33.08573052752763,form:4,tone:.39700264926068485,color:""},{x:.46726927127164447,y:.5630125104099373,rx:.0265594612070097,ry:.008986543250449655,angle:147.49088150449097,form:3,tone:.8224252639338374,color:""},{x:.5248620093755355,y:.5773784455124015,rx:.022763458554364766,ry:.014154464053344156,angle:80.21185349207371,form:1,tone:.8475134468171746,color:""},{x:.5620734995853652,y:.5775181344295275,rx:.024997764625826698,ry:.01054853068487179,angle:24.102114625275135,form:0,tone:.858814796898514,color:""},{x:.6136454786772512,y:.5664901263333028,rx:.029162817079235022,ry:.019634313242183093,angle:90.10534329805523,form:4,tone:.7649397065397352,color:""},{x:.6404426063192667,y:.5590580931855197,rx:.01666766318986848,ry:.020000721492138013,angle:141.59757527522743,form:0,tone:.7712649237364531,color:""},{x:.6951295327911955,y:.5589827781766213,rx:.02504440921928432,ry:.018117454895170113,angle:124.45071482565254,form:4,tone:.8433923881966621,color:""},{x:.7341710769534489,y:.5604858414995647,rx:.030851945784476382,ry:.013940004388446543,angle:120.07222020998597,form:2,tone:.42245175829157233,color:""},{x:.7680487304682673,y:.5600639828361911,rx:.018875466367899593,ry:.011526443649542611,angle:151.3101274939254,form:3,tone:.7859052668791264,color:""},{x:.32791302298994196,y:.5999881069137714,rx:.014893110410490734,ry:.016454491157162222,angle:81.06004086323082,form:3,tone:.5362156732007861,color:""},{x:.4131192688776,y:.6101193955953561,rx:.031721553603890326,ry:.016496078378360042,angle:166.74035527277738,form:2,tone:.5852951190900058,color:""},{x:.44316591488024415,y:.5948734011047361,rx:.025097561618604887,ry:.012288738301521378,angle:24.97542385943234,form:4,tone:.19617256429046392,color:""},{x:.47647980285254166,y:.5982706388306838,rx:.026960864180670417,ry:.015036089420359968,angle:44.65593758504838,form:4,tone:.45359862432815135,color:""},{x:.5199257470693195,y:.6059987906037527,rx:.02529285679393539,ry:.009999889545077032,angle:153.489562086761,form:3,tone:.07144838804379106,color:""},{x:.5714431176309228,y:.6113302783464198,rx:.022516752040122726,ry:.02057035630190523,angle:97.41926527116448,form:1,tone:.573035187786445,color:""},{x:.6044032433936747,y:.6000242188787358,rx:.014970709340393148,ry:.013352273896576674,angle:36.69634516350925,form:2,tone:.5003806594759226,color:""},{x:.635946644154538,y:.595389406342037,rx:.024921845622708473,ry:.02038881841400451,angle:161.68086425866932,form:2,tone:.9085382942575961,color:""}],composition:{layout:"single",columns:1,rows:1,gap:0,background:"#000000",frames:[{}]}},n=Dt(r);F1(n,70338),n.name="Mint Halo",n.style="relief",Object.assign(n.values,{symmetry:10,rotation:-127.736,size:101,refraction:84});const i={...r,name:"Cyan Tide",mirrors:3,values:{...r.values,rotation:59,size:122,refraction:47},tracks:{rotation:[{time:0,value:59},{time:377/60,value:70}]}};return{current:"bloom",entries:Object.entries({bloom:t,mint:n,tide:i,horizon:e}).map(([a,s])=>({id:a,original:Dt(s),edit:Dt(s),time:a==="bloom"?1.4056666666665663:0,playing:!0}))}}function F1(r,e){r.seed=e;let t=e|0;function n(){return t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296}const i={symmetry:5+Math.floor(n()*13),rotation:Math.round(n()*180-90),size:Math.round(75+n()*56),refraction:Math.floor(n()*75),tumble:Math.floor(n()*52),spacing:Math.round(70+n()*75)/100,phase:Math.floor(n()*360),depth:Math.round(28+n()*65),palette:Math.floor(n()*Ei.length),glow:Math.round(20+n()*62)};for(const o of Mi)r.locks.includes(o)||(r.values[o]=i[o],delete r.tracks[o]);r.holdPieces||(r.pieces=mi(e,r.values.symmetry))}const Kn=(r,e,t)=>r+(e-r)*t;function Ai(r,e){const t=Zt(e),n=r.findIndex(s=>s.time>t),i=r[n===-1||n===0?r.length-1:n-1],o=r[n===-1?0:n],a=Zt(t-i.time)/(Zt(o.time-i.time)||Bt);return{a:i.value,b:o.value,mix:a*a*(3-2*a)}}function N1(r,e){if(!r.tracks.palette)return Rr(r.values.palette);const{a:t,b:n,mix:i}=Ai(r.tracks.palette,e),o=Rr(t),a=Rr(n);return!i||o===a?o:o.map((s,c)=>[0,2,4].map(l=>{const h=parseInt(s.slice(l,l+2),16),u=parseInt(a[c].slice(l,l+2),16);return Math.round(Kn(h,u,i)).toString(16).padStart(2,"0")}).join(""))}function $o(r,e){const t=Dt(r.values);for(const n of gi){const i=r.tracks[n];if(!i?.length)continue;const{a:o,b:a,mix:s}=Ai(i,e);if(n==="camera"){const c=o,l=a;t.camera={pitch:Kn(c.pitch,l.pitch,s),yaw:Kn(c.yaw,l.yaw,s),zoom:Kn(c.zoom,l.zoom,s)}}else if(n==="palette"){const c=s<.5?o:a;t.palette=typeof c=="number"?c:N1(r,e)}else t[n]=Kn(o,a,s)}return t}function jo(r,e,t){return r.tracks[e]?.find(n=>Math.abs(n.time-Zt(Ti(t)))<1e-5)}function O1(r,e,t,n){const i=r.tracks[e]??=[],o=jo(r,e,t);o?o.value=Dt(n):(i.push({time:Zt(Ti(t)),value:Dt(n)}),i.sort((a,s)=>a.time-s.time))}function n2(r,e,t){const n=r.tracks[e],i=jo(r,e,t);!n||!i||(n.splice(n.indexOf(i),1),n.length||(delete r.tracks[e],e==="camera"?r.values.camera=Dt(i.value):e==="palette"?r.values.palette=Dt(i.value):r.values[e]=i.value))}function r2(r,e,t,n){e==="palette"&&Array.isArray(n)&&(r.lastCustom=Dt(n)),r.tracks[e]?.length?O1(r,e,t,n):r.values[e]=Dt(n)}function B1(r,e){return{format:"kaleidoscope",version:2,duration:Bt,playhead:e,study:Dt(r)}}const rn=(r,e,t)=>typeof r=="number"&&Number.isFinite(r)&&r>=e&&r<=t,Fn=()=>{throw Error("Choose a valid Kaleidoscope project (.json).")};function To(r){(!r||typeof r.name!="string"||!r.name.trim()||r.name.length>80||!["outward","inward","duet"].includes(r.motion)||!["flat","relief","shells"].includes(r.style)||![2,3].includes(r.mirrors)||![0,1,2].includes(r.triangle)||typeof r.holdPieces!="boolean"||!Array.isArray(r.pieces)||r.pieces.length>Zn||!r.pieces.every(w1)||!rn(r.seed,0,999999999)||!Number.isInteger(r.seed)||!Array.isArray(r.locks)||!r.locks.every(n=>Mi.includes(n))||!r.values||!r.tracks||Array.isArray(r.tracks)||typeof r.tracks!="object"||!Object.keys(r.tracks).every(n=>gi.includes(n)))&&Fn();const e=n=>Array.isArray(n)&&n.length===6&&n.every(i=>typeof i=="string"&&/^[0-9a-f]{6}$/i.test(i));r.lastCustom!==void 0&&!e(r.lastCustom)&&Fn();function t(n,i){return n==="camera"?!!i&&typeof i=="object"&&!Array.isArray(i)&&rn(i.yaw,-80,80)&&rn(i.pitch,-80,80)&&rn(i.zoom,.35,3):n==="palette"?e(i)||Number.isInteger(i)&&rn(i,0,Ei.length-1):rn(i,Pr[n][0],Pr[n][1])}for(const n of gi){const i=r.tracks[n];t(n,r.values[n])||Fn(),i!==void 0&&(!Array.isArray(i)||!i.length||i.length>720||!i.every((o,a)=>o&&rn(o.time,0,Bt-1/60)&&Math.abs(o.time-Ti(o.time))<1e-5&&(!a||o.time>i[a-1].time)&&t(n,o.value)))&&Fn()}}function z1(r){const e=r;(e?.format!=="kaleidoscope"||![1,2].includes(e.version)||e.duration!==Bt||!rn(e.playhead,0,Bt))&&Fn(),To(e.study);const t=Dt(e.study);return e.version===1&&!t.composition&&(t.composition=Si(t.motion==="duet"?"side":"single")),D1(t.composition,To)||Fn(),{study:t,time:e.playhead}}const G1=`uniform vec3 uWarm,uGold,uLight,uBlue,uAqua,uIce;
uniform float uTime,uSpacing,uMotion,uTwin,uCustom;
varying vec2 local,point;
varying vec3 info,tint;
float sq(float x){return x*x;}
float wave(float x){return .5+.5*cos(x);}
void main(){
  // A single glass object, before any reflection. Its boundary is a local
  // distance field so bevels and refraction move with the individual piece.
  float form=info.x,tone=info.y;
  vec2 b=abs(local);
  float d=length(b);
  if(form==1.) d=sqrt(b.y*b.y+b.x*b.x*(1.+1.12*b.y));
  if(form==2.) d=mix(b.x+b.y,d,.14);
  if(form==3.) d=max(-local.x*.95-.23,abs(local.y)*.91+local.x*.48+.19);
  if(form==4.) d=length(max(b-vec2(.78,.48),0.)*vec2(4.54,1.92));
  if(d>1.035)discard;
  float rad=length(point)*1.87;
  float t=uTime+3.14159265*uTwin;
  float r=rad/uSpacing;
  float wav=t-(min(r,.93)+.23*max(r-.93,0.))*2.17+.06*sin(13.*r)+.32*(tone-.5);
  float crest=exp(-sq((1.-cos(wav-.97))/.122));
  float cool=max(smoothstep(-.08,.41,cos(wav-2.12)),crest*.91);
  float pulse=1.;
  if(uMotion==1.){
    float dir=t+5.65*r;
    pulse=(.10+.95*pow(wave(dir-4.52),4.))*smoothstep(.03,.24,rad);
    cool=.29+.7*wave(dir-3.1+tone*2.);
  }
  if(uMotion==2.){
    pulse=.22+.83*wave(uTime*2.-8.*r+5.6+3.14159265*uTwin);
    cool=.02+.96*wave(t-2.4*r+tone*6.28);
    pulse=max(pulse,1.05*(1.-smoothstep(.07,.23,rad)));
    cool*=smoothstep(.04,.18,rad);
  }
  vec3 body=mix(uGold,uAqua,cool);
  vec3 fire=mix(uLight,uIce,cool);
  vec3 shadow=mix(uWarm,uBlue,cool);
  if(uMotion==0.){
    float trail=smoothstep(.10,.94,cos(wav-2.5))*(1.-crest);
    body=mix(body,uAqua*mix(vec3(.42,.38,1.),vec3(.57),uCustom),cool*trail*.95);
    fire=mix(fire,uIce*mix(vec3(.59,.73,1.),vec3(.77),uCustom),cool*trail);
  }
  float flash=wave(tone*37.+r*37.-t*2.);
  // Presets have a spectral tint. Keep the same variation in brightness
  // for hand-picked colors without introducing additional hues.
  body*=mix(mix(vec3(1.,.39,.88),vec3(1.,1.28,1.37),tone),vec3(.70+.50*tone),uCustom);
  fire*=mix(mix(vec3(1.,.60,.37),vec3(1.,1.03,1.60),tone),vec3(.72+.51*tone),uCustom);
  if(info.z>.5){
    body=tint;shadow=.35*tint;fire=mix(tint,vec3(1.),.46);
  }
  float bevel=smoothstep(.60,.96,d);
  float facet=wave(5.*atan(local.y,local.x)+tone*10.);
  float light=clamp(1.-d*d,0.,1.);
  float core=light*(.65+.45*flash+.25*tone);
  if(form>=2.)core*=.72+.2*facet+.17*step(local.y,local.x);
  vec3 glass=mix(shadow,body,smoothstep(.04,.64,core));
  glass=mix(glass,fire,smoothstep(.52,1.21,core));
  glass*=.22+.88*smoothstep(.06,.77,light);
  glass+=fire*(.07+flash*.08)*exp(-sq((d-.85)*21.))*(.23+.77*facet);
  glass+=.17*fire*exp(-sq(length(local-vec2(-.22,.38))/.245));
  glass*=pulse*(.73+.36*tone+.19*crest);
  float alpha=(1.-smoothstep(.84,1.03,d))*.95;
  gl_FragColor=vec4(glass,alpha);
}
`,Ao=["uWarm","uGold","uLight","uBlue","uAqua","uIce"],bo=new WeakMap;function Ro(r){const e=Rr(r);let t=bo.get(e);return t||(t=e.map(n=>new N(...[0,2,4].map(i=>parseInt(n.slice(i,i+2),16)/255))),bo.set(e,t)),t}function V1(r,e){const t=2*Math.PI*Zt(e)/Bt;return r.rotation*Ur+r.tumble*.006*(Math.sin(t)+.24*Math.sin(t*2))}function H1(r,e,t){const n=V1(e,t),i=e.tumble*32e-5,o=Math.PI*2*Zt(t)/Bt,a=i*(Math.sin(o+r.tone*14)-Math.sin(r.tone*14)),s=i*(Math.cos(o*2+r.tone*14)-Math.cos(r.tone*14));return{...R1(r.x+a,r.y+s,n),angle:r.angle*Ur+n+i*13*Math.sin(o*2+r.tone*231),dx:a,dy:s}}class k1{customLight={value:0};geom=new Ga;body;cam=new yi;bounds=new oi(new Float32Array(4*Zn),4).setUsage(35048);props=new oi(new Float32Array(4*Zn),4).setUsage(35048);pigment=new oi(new Float32Array(3*Zn),3).setUsage(35048);constructor(){const e=new Yt(2,2);this.geom.setAttribute("position",e.getAttribute("position")),this.geom.setIndex(e.index),this.geom.setAttribute("bounds",this.bounds),this.geom.setAttribute("props",this.props),this.geom.setAttribute("pigment",this.pigment);const t=new Pt({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{...Object.fromEntries(Ao.map(n=>[n,{value:new N}])),frame:{value:new He},center:{value:new He},uTime:{value:0},uMotion:{value:0},uSpacing:{value:1},uSize:{value:1},uTwin:{value:0},uCustom:this.customLight},vertexShader:`
        attribute vec4 bounds, props;
        attribute vec3 pigment;
        uniform vec2 frame,center;
        uniform float uSize;
        varying vec2 local, point;
        varying vec3 info, tint;
        void main(){
          local=position.xy*1.12;
          float c=cos(props.x),s=sin(props.x);
          point=bounds.xy+mat2(c,s,-s,c)*(local*bounds.zw*uSize);
          info=props.yzw;
          tint=pigment;
          gl_Position=vec4((point-center)*2./frame,0.,1.);
        }`,fragmentShader:G1});this.body=new Ct(this.geom,t),this.body.frustumCulled=!1}render(e,t,n,i=1.32,o=1.32,a=0,s=.5,c=0){const l=$o(t,n),h=this.body.material.uniforms;h.frame.value.set(i,o),h.center.value.set(s,c),h.uTime.value=Zt(n)*2*Math.PI/Bt+l.phase*Ur,h.uMotion.value=t.motion==="duet"?2:t.motion==="inward"?1:0,h.uTwin.value=a%360/180,h.uSpacing.value=l.spacing,h.uSize.value=l.size/100;const u=t.tracks.palette?Ai(t.tracks.palette,n):{a:t.values.palette,b:t.values.palette,mix:0},d=Ro(u.a),m=Ro(u.b);this.customLight.value=(Array.isArray(u.a)?1-u.mix:0)+(Array.isArray(u.b)?u.mix:0),Ao.forEach((x,y)=>h[x].value.lerpVectors(d[y],m[y],u.mix)),this.geom.instanceCount=t.pieces.length;for(let x=0;x<t.pieces.length;x++){const y=t.pieces[x],p=H1(y,l,n);this.bounds.setXYZW(x,p.x,p.y,y.rx,y.ry),this.props.setXYZW(x,p.angle,y.form,y.tone,y.color?1:0);const f=y.color?parseInt(y.color.slice(1),16):0;this.pigment.setXYZ(x,(f>>16)/255,(f>>8&255)/255,(f&255)/255)}this.bounds.needsUpdate=this.props.needsUpdate=this.pigment.needsUpdate=!0,e.render(this.body,this.cam)}dispose(){this.geom.dispose(),this.body.material.dispose()}}const W1=`varying vec2 lens;
varying vec3 vPos;
uniform vec2 uRange;
uniform float uRelief;
void main(){
  vec2 xy=position.xy*uRange;
  lens=xy;
  float z=0.;
  if(uRelief>.5||uShell>.5){
    float seam;
    vec3 c=reflectLight(xy,seam).rgb;
    float light=max(c.r,max(c.g,c.b));
    float r=length(xy);
    z=(.027*(1.-light)+.012*cos(31.*r-2.*uTime)+.047*cos(r*9.-uTime))*uDepth;
    if(uShell>.5){
      z=(.4-.24*uLayer)*uDepth/(1.+r*r*3.)+z*.25;
      lens*=1.+.1*uLayer;
    }
  }
  vec3 pos=vec3(xy,z);
  vPos=(modelViewMatrix*vec4(pos,1.)).xyz;
  gl_Position=projectionMatrix*vec4(vPos,1.);
}
`,X1=`varying vec2 lens;
varying vec3 vPos;
uniform float uRelief,uCustom;
void main(){
  if(uDuet>.5&&((uTwin>.5&&vPos.x<0.)||(uTwin<.5&&vPos.x>=0.)))discard;
  float seam;
  vec4 tex=reflectLight(lens,seam);
  vec3 c=tex.rgb;
  float coverage=tex.a;
  if(uRelief>.5) {
    vec3 normal=normalize(cross(dFdx(vPos),dFdy(vPos)));
    float light=max(0.,dot(normal,normalize(vec3(-.38,.61,.68))));
    c*=.75+.42*light;
    c+=mix(vec3(1.,.82,.71),vec3(.85),uCustom)*pow(light,18.)*.13*uDepth*coverage;
  }
  if(uShell>.5){
    c*=.81/(1.+uLayer*2.2);
    coverage/=1.+uLayer*2.2;
  }
  if(uGuide>.5&&uLayer==0.){
    float w=max(fwidth(seam),.0003);
    float guide=.72*(1.-smoothstep(.0,w*1.1,seam));
    c=mix(c,vec3(1.,.85,.53),guide);
    coverage=mix(coverage,1.,guide);
  }
  gl_FragColor=vec4(c,coverage);
}
`,wo=`uniform sampler2D uCell;
uniform float uN,uThree,uTriangle,uRipple,uTime,uGuide,uDepth,uShell,uLayer,uTwin,uDuet,uScale;
const float PI=3.14159265359;
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
vec2 wedge(vec2 pt,float w) {
  float a=atan(pt.y,pt.x);
  float folded=.5*w-abs(mod(a+.5*w,2.*w)-w);
  return length(pt)*vec2(cos(folded),sin(folded));
}
// The two side mirrors meet at the origin. With the end mirror in place,
// fold back across its line until the ray lands in the source triangle.
vec3 traceRay(vec2 pt,float n){
  float w=PI/n;
  vec2 q=wedge(rot(.5*w)*pt,w);
  float dist=10.;
  if(uThree>.5) {
    vec2 normal=uTriangle>1.5?vec2(cos(-w*.5),sin(-w*.5)):vec2(1.,0.);
    float offset=uTriangle==1.?.41:.61;
    for(int i=0;i<36;i++){
      dist=offset-dot(q,normal);
      if(dist>=-.000001)break;
      q=wedge(q+2.*dist*normal,w);
    }
  }
  float rib=dot(vec2(q.x,-abs(q.y)),vec2(sin(w*.5),cos(w*.5)));
  return vec3(q,min(dist,rib));
}
vec4 readGlass(vec2 pt,float n,out float seam) {
  vec3 ray=traceRay(pt,n);
  seam=ray.z;
  vec2 q=ray.xy;
  float r=length(q);
  float a=atan(q.y,q.x)*n;
  float theta=cos(a*2.+.4*sin(a*2.));
  float arc=.018*sin(a*1.85+1.3*sin(39.*r-uTime))+.008*cos(a*4.+r*60.);
  float bend=(.021*sin(27.*r+uTime*2.)*theta+.014*cos(a*3.1+r*26.-uTime));
  q+=uRipple*vec2(arc,bend)*smoothstep(.035,.19,r);
  // Mirrored extension of the glass wheel keeps the view illuminated, even
  // in the corners of a wide frame or when the camera pulls back.
  q.x=1.-abs(mod(q.x,2.)-1.);
  if(uThree<.5)q.y=.32-abs(mod(q.y+.32,1.28)-.64);
  vec2 uv=(q-vec2(.5,0.))/1.32+.5;
  return texture2D(uCell,uv);
}
vec4 reflectLight(vec2 pt,out float seam){
  if(uThree>.5)return readGlass(pt,uN,seam);
  float n=floor(uN);
  vec4 first=readGlass(pt,n,seam);
  if(fract(uN)>.0001){
    float nextSeam;
    vec4 second=readGlass(pt,n+1.,nextSeam);
    float weight=smoothstep(0.,1.,fract(uN));
    first=mix(first,second,weight);
    seam=mix(seam,nextSeam,weight);
  }
  return first;
}
`,Co="varying vec2 st; void main(){ st=uv; gl_Position=vec4(position.xy,0.,1.); }",q1=`
uniform sampler2D source;
uniform vec2 stepSize;
varying vec2 st;
void main(){
  vec2 d=stepSize;
  vec3 sum=texture2D(source,st).rgb*4.;
  sum+=texture2D(source,st+d).rgb+texture2D(source,st-d).rgb;
  sum+=texture2D(source,st+vec2(-d.x,d.y)).rgb+texture2D(source,st+vec2(d.x,-d.y)).rgb;
  sum+=texture2D(source,st+vec2(d.x,0.)*1.6).rgb+texture2D(source,st-vec2(d.x,0.)*1.6).rgb;
  sum+=texture2D(source,st+vec2(0.,d.y)*1.6).rgb+texture2D(source,st-vec2(0.,d.y)*1.6).rgb;
  gl_FragColor=vec4(sum/12.,1.);
}`,Y1=`
uniform sampler2D src, blur1, blur2, blur3, blur4, blur5;
uniform float glow,uCustom;
uniform vec3 uBackground;
varying vec2 st;
void main(){
  vec4 glass=texture2D(src,st);
  vec3 c=glass.rgb;
  vec3 a=texture2D(blur1,st).rgb, b=texture2D(blur2,st).rgb;
  vec3 d=texture2D(blur3,st).rgb,e=texture2D(blur4,st).rgb,f=texture2D(blur5,st).rgb;
  vec3 halo=(a*.28+b*.20+d*.17+e*.13+f*.15);
  c=mix(c,a,.034*glow);
  c+=halo*halo*glow*.66 + halo*.24*glow+f*f*.17*glow;
  vec3 ambient=mix(vec3(.016,.016,.020),vec3(.016),uCustom);
  // Composite once behind the glass, attenuating glow over bright colors.
  vec3 backing=uBackground*(1.-glass.a);
  vec3 bloom=c-glass.rgb;
  c+=ambient*glass.a+backing*(1.-bloom);
  gl_FragColor=vec4(clamp(c,0.,1.),1.);
}`;function Ar(){return new on(1,1,{depthBuffer:!1,minFilter:1006,magFilter:1006})}class K1{constructor(e,t=!1){this.thumbnail=t,this.renderer=new T1({canvas:e,alpha:!1,antialias:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),this.cam.position.z=88,this.surface.depthBuffer=!0,this.scene.add(this.group),this.detailed=new Yt(1,1,t?160:640,t?160:512),this.inner=new Yt(1,1,240,196);for(const n of this.cells)n.texture.minFilter=1008,n.texture.generateMipmaps=!0;for(let n=0;n<8;n++){const i=new Pt({vertexShader:wo+W1,fragmentShader:wo+X1,uniforms:{...Object.fromEntries("uTime uN uThree uTriangle uRipple uGuide uDepth uShell uLayer uTwin uDuet uScale uRelief".split(" ").map(a=>[a,{value:0}])),uCustom:this.glass.customLight,uCell:{value:this.cells[n>=4?1:0].texture},uRange:{value:new He}},blendSrc:201,blendDst:201,blendSrcAlpha:201,blendDstAlpha:205,side:2,forceSinglePass:!0}),o=new Ct(this.flat,i);o.frustumCulled=!1,o.renderOrder=n,this.panes.push(o),this.group.add(o)}this.quad.frustumCulled=!1}thumbnail;renderer;guides=!1;scene=new Ia;glass=new k1;cells=[Ar(),Ar()];flat=new Yt(1,1);detailed;inner;cam=new Ho(-1,1,1,-1,.01,180);group=new qn;panes=[];surface=Ar();background=new Xe;blurs=Array.from({length:5},Ar);blur=new Pt({vertexShader:Co,fragmentShader:q1,uniforms:{source:{value:null},stepSize:{value:new He}},depthTest:!1,depthWrite:!1});finish=new Pt({vertexShader:Co,fragmentShader:Y1,uniforms:{src:{value:this.surface.texture},glow:{value:1},uCustom:this.glass.customLight,uBackground:{value:this.background},...Object.fromEntries(this.blurs.map((e,t)=>["blur"+(t+1),{value:e.texture}]))},depthTest:!1,depthWrite:!1});quad=new Ct(new Yt(2,2),this.finish);w=0;h=0;size(e,t){this.w===e&&this.h===t||(this.w=e,this.h=t,this.renderer.setSize(e,t,!1))}draw(e,t){const n=e.composition,i=n.frames.length,o=this.renderer;this.background.setHex(parseInt(n.background.slice(1),16),yn);const a={x:0,y:0,width:this.w,height:this.h},s=n.columns===2&&n.rows===1,c=s&&!n.gap&&n.frames.every(x=>!x.pattern),l=c?[a]:L1(n,this.w,this.h),h=Math.max(...l.map(x=>x.width)),u=Math.max(...l.map(x=>x.height));this.surface.setSize(h,u),this.blurs.forEach((x,y)=>x.setSize(Math.max(1,h>>y+1),Math.max(1,u>>y+1)));const d=this.thumbnail||i>=9?512:i>2?1024:2048;this.cells[0].setSize(d,d),c&&this.cells[1].setSize(d,d),n.gap&&(o.setRenderTarget(null),o.setClearColor(n.background,1),o.clear()),o.setClearColor(0,n.background==="#000000"?1:0);const m=new Map;for(const[x,y]of l.entries()){const p=n.frames[x].pattern?-x-1:Tr(n,x)%360,f=m.get(p);f?f.outputs.push(y):m.set(p,{index:x,outputs:[y]})}for(const{index:x,outputs:y}of m.values()){const p=c?[Tr(n,0),Tr(n,1)]:[Tr(n,x)];this.drawPattern(P1(e,x),t,p,y,s,i)}o.setViewport(0,0,this.w,this.h)}drawPattern(e,t,n,i,o,a){const s=$o(e,t),c=n.length===2,l=e.style==="shells",h=this.surface.width/this.surface.height,u=this.renderer;for(let A=0;A<n.length;A++)u.setRenderTarget(this.cells[A]),this.glass.render(u,e,t,1.32,1.32,n[A]);const d=e.style==="relief",x=.536*(o?Math.min(1.4,h*(c?.633:1.266)):a===1?Math.min(1,h):Math.max(1,1/h))/s.camera.zoom;Object.assign(this.cam,{left:-x*h,right:x*h,top:x,bottom:-x}),this.cam.updateProjectionMatrix(),this.group.rotation.set(0,0,0);const y=e.style==="flat"?0:s.camera.pitch*Math.PI/180,p=e.style==="flat"?0:s.camera.yaw*Math.PI/180;for(let A=0;A<8;A++){const T=this.panes[A],M=A%4,P=A>=4;if(T.visible=(!P||c)&&(!M||l),!T.visible)continue;T.geometry=e.style==="flat"?this.flat:M||a>=6?this.inner:this.detailed,T.position.x=c?(P?1:-1)*x*h*.5:0,T.rotation.set(y,p,0,"YXZ");const R=T.material,w=R.uniforms;R.blending=l?5:0,R.transparent=l,R.depthWrite=R.depthTest=!l;const F=2*x*h/(c?2:1),S=2*x,v=e.style==="flat"?0:l?.82:.38,D=(F+v+Math.abs(Math.sin(p)*Math.tan(y))*S)/Math.cos(p);w.uRange.value.set(D,(S+v)/Math.cos(y)),w.uN.value=e.mirrors===3?Zo(e.triangle):s.symmetry,w.uTime.value=Zt(t)/Bt*Math.PI*2+s.phase*Math.PI/180,w.uThree.value=e.mirrors===3?1:0,w.uTriangle.value=e.triangle,w.uRipple.value=s.refraction/100,w.uGuide.value=this.guides?1:0,w.uDepth.value=s.depth/100,w.uShell.value=l?1:0,w.uRelief.value=d?1:0,w.uLayer.value=M,w.uTwin.value=P?1:0,w.uDuet.value=c?1:0}u.setRenderTarget(this.surface),u.render(this.scene,this.cam);let f=this.surface;this.quad.material=this.blur;for(const A of this.blurs)this.blur.uniforms.source.value=f.texture,this.blur.uniforms.stepSize.value.set(1.28/f.width,1.28/f.height),u.setRenderTarget(A),u.render(this.quad,this.cam),f=A;this.finish.uniforms.glow.value=s.glow*.021,this.quad.material=this.finish,u.setRenderTarget(null),u.autoClear=!1;for(const A of i)u.setViewport(A.x,this.h-A.y-A.height,A.width,A.height),u.render(this.quad,this.cam);u.autoClear=!0}dispose(){this.panes.forEach(e=>e.material.dispose()),this.glass.dispose(),this.cells.forEach(e=>e.dispose()),this.flat.dispose(),this.detailed.dispose(),this.inner.dispose(),this.surface.dispose(),this.blurs.forEach(e=>e.dispose()),this.blur.dispose(),this.finish.dispose(),this.quad.geometry.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss()}}const bi=I1().entries,i2=bi.length,Jo=["symmetry","rotation","palette","size","refraction","tumble","glow"];function Qo(r){const e=bi.find(o=>o.id===r.study).original,t={...e.values};for(const o of Jo)t[o]=r[o];const n={...e.tracks};if(n.size){t.size=e.values.size;const[o,a]=Pr.size;r.size!==100&&(n.size=n.size.map(s=>({...s,value:Eo(s.value*r.size/100,o,a)})))}if(n.rotation&&r.rotation!==e.values.rotation){const o=r.rotation-e.values.rotation,[a,s]=Pr.rotation;n.rotation=n.rotation.map(c=>({...c,value:Eo(c.value+o,a,s)}))}const i=Si(r.layout);return r.background!=null&&(i.background=r.background),{...e,composition:i,mirrors:r.mirrors,triangle:r.triangle,values:t,tracks:n}}function o2(r){const e=new K1(r);let t;return{update(n,i){t=Qo(n),i&&(t.tracks.camera=i)},draw(n,i,o){e.size(n,i),e.draw(t,o)},dispose(){e.dispose()}}}function a2(r){const e=new URLSearchParams(location.hash.slice(1)),t=e.get("study");if(!bi.some(u=>u.id===t))return;const n=e.get("layout")??"single";if(!["single","side","stacked"].includes(n))return;const i={study:t,layout:n,background:e.get("background")};for(const u of["mirrors","triangle",...Jo]){if(!e.has(u))return;i[u]=Number(e.get(u))}const o=Qo(i),a=Number(e.get("time"));try{z1(B1(o,a))}catch{return}const s=({pieces:u,composition:d,name:m,...x})=>JSON.stringify([x,d,u]),c=s(o),l=o.name+" variation";let h=r.entries.find(u=>(u.edit.name===o.name||u.edit.name.startsWith(l))&&s(u.edit)===c);if(!h){const u=new Set(r.entries.map(d=>d.edit.name));o.name=l;for(let d=2;u.has(o.name);d++)o.name=l+" "+d;h={id:crypto.randomUUID(),original:structuredClone(o),edit:o},r.entries.push(h)}r.current=h.id,h.time=a,h.playing=e.get("play")==="1",history.replaceState(null,"",location.pathname+location.search)}export{P1 as A,gi as B,Mi as C,Zt as D,r2 as E,F1 as F,k1 as G,L1 as H,K1 as I,e2 as J,U1 as K,Ti as L,i2 as M,Z1 as N,jo as O,N1 as P,n2 as Q,O1 as R,o2 as S,T1 as W,Ei as a,H1 as b,Eo as c,Dt as d,mi as e,j1 as f,A1 as g,$1 as h,jn as i,C1 as j,J1 as k,Pr as l,Zn as m,t2 as n,Tr as o,Rr as p,Q1 as q,R1 as r,$o as s,Si as t,z1 as u,B1 as v,V1 as w,I1 as x,Bt as y,a2 as z};
