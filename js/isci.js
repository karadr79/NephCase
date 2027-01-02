var On=0,xo=1;var cr=1;var lr=100;var hr=204,ur=205;var Mr=0,Dr=1,yr=2,en=3,Hr=4,Sr=5,vr=6,Rr=7,Co=0;var Gr=300;var Yn=1e3,Xi=1001,fr=1002;var Mo=1006;var Do=1008;var yo=1009;var Ho=1015;var So=1023;var tn=2300,Vn=2301,Nn=2302,dr=2400,Ar=2401,gr=2402;var vo=0;var Fr="",We="srgb",pr="srgb-linear",Er="linear",Jn="srgb";var ri=7680;var mr=519;var Br=35044;var Zi=2e3,Ir=2001;var oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let s=n.indexOf(t);s!==-1&&n.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let s=0,r=n.length;s<r;s++)n[s].call(this,e);e.target=null}}},ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var bh=Math.PI/180,ua=180/Math.PI;function hn(){let h=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ze[h&255]+ze[h>>8&255]+ze[h>>16&255]+ze[h>>24&255]+"-"+ze[e&255]+ze[e>>8&255]+"-"+ze[e>>16&15|64]+ze[e>>24&255]+"-"+ze[t&63|128]+ze[t>>8&255]+"-"+ze[t>>16&255]+ze[t>>24&255]+ze[i&255]+ze[i>>8&255]+ze[i>>16&255]+ze[i>>24&255]).toLowerCase()}function ue(h,e,t){return Math.max(e,Math.min(t,h))}function fa(h,e){return(h%e+e)%e}function Ls(h,e,t){return(1-t)*h+t*e}function Yi(h,e){switch(e.constructor){case Float32Array:return h;case Uint32Array:return h/4294967295;case Uint16Array:return h/65535;case Uint8Array:return h/255;case Int32Array:return Math.max(h/2147483647,-1);case Int16Array:return Math.max(h/32767,-1);case Int8Array:return Math.max(h/127,-1);default:throw new Error("Invalid component type.")}}function Xe(h,e){switch(e.constructor){case Float32Array:return h;case Uint32Array:return Math.round(h*4294967295);case Uint16Array:return Math.round(h*65535);case Uint8Array:return Math.round(h*255);case Int32Array:return Math.round(h*2147483647);case Int16Array:return Math.round(h*32767);case Int8Array:return Math.round(h*127);default:throw new Error("Invalid component type.")}}var fe=class h{constructor(e=0,t=0){h.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ue(this.x,e.x,t.x),this.y=ue(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ue(this.x,e,t),this.y=ue(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ue(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*i-r*n+e.x,this.y=s*n+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dt=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,r,o){let a=i[n+0],c=i[n+1],l=i[n+2],u=i[n+3],f=s[r+0],d=s[r+1],g=s[r+2],E=s[r+3];if(o===0){e[t+0]=a,e[t+1]=c,e[t+2]=l,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=E;return}if(u!==E||a!==f||c!==d||l!==g){let I=1-o,w=a*f+c*d+l*g+u*E,D=w>=0?1:-1,C=1-w*w;if(C>Number.EPSILON){let F=Math.sqrt(C),S=Math.atan2(F,w*D);I=Math.sin(I*S)/F,o=Math.sin(o*S)/F}let M=o*D;if(a=a*I+f*M,c=c*I+d*M,l=l*I+g*M,u=u*I+E*M,I===1-o){let F=1/Math.sqrt(a*a+c*c+l*l+u*u);a*=F,c*=F,l*=F,u*=F}}e[t]=a,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,s,r){let o=i[n],a=i[n+1],c=i[n+2],l=i[n+3],u=s[r],f=s[r+1],d=s[r+2],g=s[r+3];return e[t]=o*g+l*u+a*d-c*f,e[t+1]=a*g+l*f+c*u-o*d,e[t+2]=c*g+l*d+o*f-a*u,e[t+3]=l*g-o*u-a*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,s=e._z,r=e._order,o=Math.cos,a=Math.sin,c=o(i/2),l=o(n/2),u=o(s/2),f=a(i/2),d=a(n/2),g=a(s/2);switch(r){case"XYZ":this._x=f*l*u+c*d*g,this._y=c*d*u-f*l*g,this._z=c*l*g+f*d*u,this._w=c*l*u-f*d*g;break;case"YXZ":this._x=f*l*u+c*d*g,this._y=c*d*u-f*l*g,this._z=c*l*g-f*d*u,this._w=c*l*u+f*d*g;break;case"ZXY":this._x=f*l*u-c*d*g,this._y=c*d*u+f*l*g,this._z=c*l*g+f*d*u,this._w=c*l*u-f*d*g;break;case"ZYX":this._x=f*l*u-c*d*g,this._y=c*d*u+f*l*g,this._z=c*l*g-f*d*u,this._w=c*l*u+f*d*g;break;case"YZX":this._x=f*l*u+c*d*g,this._y=c*d*u+f*l*g,this._z=c*l*g-f*d*u,this._w=c*l*u-f*d*g;break;case"XZY":this._x=f*l*u-c*d*g,this._y=c*d*u-f*l*g,this._z=c*l*g+f*d*u,this._w=c*l*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],u=t[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(l-a)*d,this._y=(s-c)*d,this._z=(r-n)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(l-a)/d,this._x=.25*d,this._y=(n+r)/d,this._z=(s+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(s-c)/d,this._x=(n+r)/d,this._y=.25*d,this._z=(a+l)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(r-n)/d,this._x=(s+c)/d,this._y=(a+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ue(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,s=e._z,r=e._w,o=t._x,a=t._y,c=t._z,l=t._w;return this._x=i*l+r*o+n*c-s*a,this._y=n*l+r*a+s*o-i*c,this._z=s*l+r*c+i*a-n*o,this._w=r*l-i*o-n*a-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,s=this._z,r=this._w,o=r*e._w+i*e._x+n*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=i,this._y=n,this._z=s,this;let a=1-o*o;if(a<=Number.EPSILON){let d=1-t;return this._w=d*r+t*this._w,this._x=d*i+t*this._x,this._y=d*n+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(a),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,f=Math.sin(t*l)/c;return this._w=r*u+this._w*f,this._x=i*u+this._x*f,this._y=n*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class h{constructor(e=0,t=0,i=0){h.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ro.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ro.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=e.elements,r=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*r,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*r,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*r,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,s=e.x,r=e.y,o=e.z,a=e.w,c=2*(r*n-o*i),l=2*(o*t-s*n),u=2*(s*i-r*t);return this.x=t+a*c+r*u-o*l,this.y=i+a*l+o*c-s*u,this.z=n+a*u+s*l-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ue(this.x,e.x,t.x),this.y=ue(this.y,e.y,t.y),this.z=ue(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ue(this.x,e,t),this.y=ue(this.y,e,t),this.z=ue(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,s=e.z,r=t.x,o=t.y,a=t.z;return this.x=n*a-s*o,this.y=s*r-i*a,this.z=i*o-n*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ps.copy(this).projectOnVector(e),this.sub(Ps)}reflect(e){return this.sub(Ps.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ue(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ps=new B,ro=new dt,he=class h{constructor(e,t,i,n,s,r,o,a,c){h.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,r,o,a,c)}set(e,t,i,n,s,r,o,a,c){let l=this.elements;return l[0]=e,l[1]=n,l[2]=o,l[3]=t,l[4]=s,l[5]=a,l[6]=i,l[7]=r,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,r=i[0],o=i[3],a=i[6],c=i[1],l=i[4],u=i[7],f=i[2],d=i[5],g=i[8],E=n[0],I=n[3],w=n[6],D=n[1],C=n[4],M=n[7],F=n[2],S=n[5],U=n[8];return s[0]=r*E+o*D+a*F,s[3]=r*I+o*C+a*S,s[6]=r*w+o*M+a*U,s[1]=c*E+l*D+u*F,s[4]=c*I+l*C+u*S,s[7]=c*w+l*M+u*U,s[2]=f*E+d*D+g*F,s[5]=f*I+d*C+g*S,s[8]=f*w+d*M+g*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],r=e[4],o=e[5],a=e[6],c=e[7],l=e[8];return t*r*l-t*o*c-i*s*l+i*o*a+n*s*c-n*r*a}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],r=e[4],o=e[5],a=e[6],c=e[7],l=e[8],u=l*r-o*c,f=o*a-l*s,d=c*s-r*a,g=t*u+i*f+n*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/g;return e[0]=u*E,e[1]=(n*c-l*i)*E,e[2]=(o*i-n*r)*E,e[3]=f*E,e[4]=(l*t-n*a)*E,e[5]=(n*s-o*t)*E,e[6]=d*E,e[7]=(i*a-c*t)*E,e[8]=(r*t-i*s)*E,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,r,o){let a=Math.cos(s),c=Math.sin(s);return this.set(i*a,i*c,-i*(a*r+c*o)+r+e,-n*c,n*a,-n*(-c*r+a*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ks.makeScale(e,t)),this}rotate(e){return this.premultiply(ks.makeRotation(-e)),this}translate(e,t){return this.premultiply(ks.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ks=new he;function Ro(h){for(let e=h.length-1;e>=0;--e)if(h[e]>=65535)return!0;return!1}function wr(h){return document.createElementNS("http://www.w3.org/1999/xhtml",h)}var oo={};function xr(h){h in oo||(oo[h]=!0,console.warn(h))}var ao=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),co=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function da(){let h={enabled:!0,workingColorSpace:pr,spaces:{},convert:function(n,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Jn&&(n.r=Rt(n.r),n.g=Rt(n.g),n.b=Rt(n.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Jn&&(n.r=vi(n.r),n.g=vi(n.g),n.b=vi(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Fr?Er:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,r){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,s){return xr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),h.workingToColorSpace(n,s)},toWorkingColorSpace:function(n,s){return xr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),h.colorSpaceToWorking(n,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return h.define({[pr]:{primaries:e,whitePoint:i,transfer:Er,toXYZ:ao,fromXYZ:co,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:e,whitePoint:i,transfer:Jn,toXYZ:ao,fromXYZ:co,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),h}var rt=da();function Rt(h){return h<.04045?h*.0773993808:Math.pow(h*.9478672986+.0521327014,2.4)}function vi(h){return h<.0031308?h*12.92:1.055*Math.pow(h,.41666)-.055}var Bi,Wn=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Bi===void 0&&(Bi=wr("canvas")),Bi.width=e.width,Bi.height=e.height;let n=Bi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=Bi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=wr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let r=0;r<s.length;r++)s[r]=Rt(s[r]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Rt(t[i]/255)*255):t[i]=Rt(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Aa=0,jn=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Aa++}),this.uuid=hn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let r=0,o=n.length;r<o;r++)n[r].isDataTexture?s.push(zs(n[r].image)):s.push(zs(n[r]))}else s=zs(n);i.url=s}return t||(e.images[this.uuid]=i),i}};function zs(h){return typeof HTMLImageElement<"u"&&h instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&h instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&h instanceof ImageBitmap?Wn.getDataURL(h):h.data?{data:Array.from(h.data),width:h.width,height:h.height,type:h.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ga=0,Ns=new B,ai=class h extends oi{constructor(e=h.DEFAULT_IMAGE,t=h.DEFAULT_MAPPING,i=Xi,n=Xi,s=Mo,r=Do,o=So,a=yo,c=h.DEFAULT_ANISOTROPY,l=Fr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ga++}),this.uuid=hn(),this.name="",this.source=new jn(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=a,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ns).x}get height(){return this.source.getSize(Ns).y}get depth(){return this.source.getSize(Ns).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gr)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yn:e.x=e.x-Math.floor(e.x);break;case Xi:e.x=e.x<0?0:1;break;case fr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yn:e.y=e.y-Math.floor(e.y);break;case Xi:e.y=e.y<0?0:1;break;case fr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ai.DEFAULT_IMAGE=null;ai.DEFAULT_MAPPING=Gr;ai.DEFAULT_ANISOTROPY=1;var Ri=class h{constructor(e=0,t=0,i=0,n=1){h.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n+r[12]*s,this.y=r[1]*t+r[5]*i+r[9]*n+r[13]*s,this.z=r[2]*t+r[6]*i+r[10]*n+r[14]*s,this.w=r[3]*t+r[7]*i+r[11]*n+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s,a=e.elements,c=a[0],l=a[4],u=a[8],f=a[1],d=a[5],g=a[9],E=a[2],I=a[6],w=a[10];if(Math.abs(l-f)<.01&&Math.abs(u-E)<.01&&Math.abs(g-I)<.01){if(Math.abs(l+f)<.1&&Math.abs(u+E)<.1&&Math.abs(g+I)<.1&&Math.abs(c+d+w-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,M=(d+1)/2,F=(w+1)/2,S=(l+f)/4,U=(u+E)/4,z=(g+I)/4;return C>M&&C>F?C<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(C),n=S/i,s=U/i):M>F?M<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(M),i=S/n,s=z/n):F<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(F),i=U/s,n=z/s),this.set(i,n,s,t),this}let D=Math.sqrt((I-g)*(I-g)+(u-E)*(u-E)+(f-l)*(f-l));return Math.abs(D)<.001&&(D=1),this.x=(I-g)/D,this.y=(u-E)/D,this.z=(f-l)/D,this.w=Math.acos((c+d+w-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ue(this.x,e.x,t.x),this.y=ue(this.y,e.y,t.y),this.z=ue(this.z,e.z,t.z),this.w=ue(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ue(this.x,e,t),this.y=ue(this.y,e,t),this.z=ue(this.z,e,t),this.w=ue(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var mt=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ht.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ht.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ht.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,ht):ht.fromBufferAttribute(s,r),ht.applyMatrix4(e.matrixWorld),this.expandByPoint(ht);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mn.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Mn.copy(i.boundingBox)),Mn.applyMatrix4(e.matrixWorld),this.union(Mn)}let n=e.children;for(let s=0,r=n.length;s<r;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ht),ht.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vi),Dn.subVectors(this.max,Vi),Ii.subVectors(e.a,Vi),wi.subVectors(e.b,Vi),xi.subVectors(e.c,Vi),Nt.subVectors(wi,Ii),Jt.subVectors(xi,wi),ii.subVectors(Ii,xi);let t=[0,-Nt.z,Nt.y,0,-Jt.z,Jt.y,0,-ii.z,ii.y,Nt.z,0,-Nt.x,Jt.z,0,-Jt.x,ii.z,0,-ii.x,-Nt.y,Nt.x,0,-Jt.y,Jt.x,0,-ii.y,ii.x,0];return!Js(t,Ii,wi,xi,Dn)||(t=[1,0,0,0,1,0,0,0,1],!Js(t,Ii,wi,xi,Dn))?!1:(yn.crossVectors(Nt,Jt),t=[yn.x,yn.y,yn.z],Js(t,Ii,wi,xi,Dn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ht).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ht).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Dt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Dt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Dt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Dt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Dt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Dt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Dt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Dt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Dt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Dt=[new B,new B,new B,new B,new B,new B,new B,new B],ht=new B,Mn=new mt,Ii=new B,wi=new B,xi=new B,Nt=new B,Jt=new B,ii=new B,Vi=new B,Dn=new B,yn=new B,ni=new B;function Js(h,e,t,i,n){for(let s=0,r=h.length-3;s<=r;s+=3){ni.fromArray(h,s);let o=n.x*Math.abs(ni.x)+n.y*Math.abs(ni.y)+n.z*Math.abs(ni.z),a=e.dot(ni),c=t.dot(ni),l=i.dot(ni);if(Math.max(-Math.max(a,c,l),Math.min(a,c,l))>o)return!1}return!0}var pa=new mt,Wi=new B,Os=new B,nn=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):pa.setFromPoints(e).getCenter(i);let n=0;for(let s=0,r=e.length;s<r;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wi.subVectors(e,this.center);let t=Wi.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Wi,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Os.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wi.copy(e.center).add(Os)),this.expandByPoint(Wi.copy(e.center).sub(Os))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yt=new B,Ys=new B,Hn=new B,Ot=new B,Vs=new B,Sn=new B,Ws=new B,Kn=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yt)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yt.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yt.copy(this.origin).addScaledVector(this.direction,t),yt.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Ys.copy(e).add(t).multiplyScalar(.5),Hn.copy(t).sub(e).normalize(),Ot.copy(this.origin).sub(Ys);let s=e.distanceTo(t)*.5,r=-this.direction.dot(Hn),o=Ot.dot(this.direction),a=-Ot.dot(Hn),c=Ot.lengthSq(),l=Math.abs(1-r*r),u,f,d,g;if(l>0)if(u=r*a-o,f=r*o-a,g=s*l,u>=0)if(f>=-g)if(f<=g){let E=1/l;u*=E,f*=E,d=u*(u+r*f+2*o)+f*(r*u+f+2*a)+c}else f=s,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*a)+c;else f=-s,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*a)+c;else f<=-g?(u=Math.max(0,-(-r*s+o)),f=u>0?-s:Math.min(Math.max(-s,-a),s),d=-u*u+f*(f+2*a)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-a),s),d=f*(f+2*a)+c):(u=Math.max(0,-(r*s+o)),f=u>0?s:Math.min(Math.max(-s,-a),s),d=-u*u+f*(f+2*a)+c);else f=r>0?-s:s,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*a)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Ys).addScaledVector(Hn,f),d}intersectSphere(e,t){yt.subVectors(e.center,this.origin);let i=yt.dot(this.direction),n=yt.dot(yt)-i*i,s=e.radius*e.radius;if(n>s)return null;let r=Math.sqrt(s-n),o=i-r,a=i+r;return a<0?null:o<0?this.at(a,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,r,o,a,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,n=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,n=(e.min.x-f.x)*c),l>=0?(s=(e.min.y-f.y)*l,r=(e.max.y-f.y)*l):(s=(e.max.y-f.y)*l,r=(e.min.y-f.y)*l),i>r||s>n||((s>i||isNaN(i))&&(i=s),(r<n||isNaN(n))&&(n=r),u>=0?(o=(e.min.z-f.z)*u,a=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,a=(e.min.z-f.z)*u),i>a||o>n)||((o>i||i!==i)&&(i=o),(a<n||n!==n)&&(n=a),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,yt)!==null}intersectTriangle(e,t,i,n,s){Vs.subVectors(t,e),Sn.subVectors(i,e),Ws.crossVectors(Vs,Sn);let r=this.direction.dot(Ws),o;if(r>0){if(n)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Ot.subVectors(this.origin,e);let a=o*this.direction.dot(Sn.crossVectors(Ot,Sn));if(a<0)return null;let c=o*this.direction.dot(Vs.cross(Ot));if(c<0||a+c>r)return null;let l=-o*Ot.dot(Ws);return l<0?null:this.at(l/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},be=class h{constructor(e,t,i,n,s,r,o,a,c,l,u,f,d,g,E,I){h.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,r,o,a,c,l,u,f,d,g,E,I)}set(e,t,i,n,s,r,o,a,c,l,u,f,d,g,E,I){let w=this.elements;return w[0]=e,w[4]=t,w[8]=i,w[12]=n,w[1]=s,w[5]=r,w[9]=o,w[13]=a,w[2]=c,w[6]=l,w[10]=u,w[14]=f,w[3]=d,w[7]=g,w[11]=E,w[15]=I,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new h().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/Ci.setFromMatrixColumn(e,0).length(),s=1/Ci.setFromMatrixColumn(e,1).length(),r=1/Ci.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,s=e.z,r=Math.cos(i),o=Math.sin(i),a=Math.cos(n),c=Math.sin(n),l=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=r*l,d=r*u,g=o*l,E=o*u;t[0]=a*l,t[4]=-a*u,t[8]=c,t[1]=d+g*c,t[5]=f-E*c,t[9]=-o*a,t[2]=E-f*c,t[6]=g+d*c,t[10]=r*a}else if(e.order==="YXZ"){let f=a*l,d=a*u,g=c*l,E=c*u;t[0]=f+E*o,t[4]=g*o-d,t[8]=r*c,t[1]=r*u,t[5]=r*l,t[9]=-o,t[2]=d*o-g,t[6]=E+f*o,t[10]=r*a}else if(e.order==="ZXY"){let f=a*l,d=a*u,g=c*l,E=c*u;t[0]=f-E*o,t[4]=-r*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=r*l,t[9]=E-f*o,t[2]=-r*c,t[6]=o,t[10]=r*a}else if(e.order==="ZYX"){let f=r*l,d=r*u,g=o*l,E=o*u;t[0]=a*l,t[4]=g*c-d,t[8]=f*c+E,t[1]=a*u,t[5]=E*c+f,t[9]=d*c-g,t[2]=-c,t[6]=o*a,t[10]=r*a}else if(e.order==="YZX"){let f=r*a,d=r*c,g=o*a,E=o*c;t[0]=a*l,t[4]=E-f*u,t[8]=g*u+d,t[1]=u,t[5]=r*l,t[9]=-o*l,t[2]=-c*l,t[6]=d*u+g,t[10]=f-E*u}else if(e.order==="XZY"){let f=r*a,d=r*c,g=o*a,E=o*c;t[0]=a*l,t[4]=-u,t[8]=c*l,t[1]=f*u+E,t[5]=r*l,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*l,t[10]=E*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ea,e,ma)}lookAt(e,t,i){let n=this.elements;return tt.subVectors(e,t),tt.lengthSq()===0&&(tt.z=1),tt.normalize(),Yt.crossVectors(i,tt),Yt.lengthSq()===0&&(Math.abs(i.z)===1?tt.x+=1e-4:tt.z+=1e-4,tt.normalize(),Yt.crossVectors(i,tt)),Yt.normalize(),vn.crossVectors(tt,Yt),n[0]=Yt.x,n[4]=vn.x,n[8]=tt.x,n[1]=Yt.y,n[5]=vn.y,n[9]=tt.y,n[2]=Yt.z,n[6]=vn.z,n[10]=tt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,r=i[0],o=i[4],a=i[8],c=i[12],l=i[1],u=i[5],f=i[9],d=i[13],g=i[2],E=i[6],I=i[10],w=i[14],D=i[3],C=i[7],M=i[11],F=i[15],S=n[0],U=n[4],z=n[8],te=n[12],se=n[1],L=n[5],k=n[9],P=n[13],oe=n[2],ae=n[6],xe=n[10],gt=n[14],Te=n[3],Me=n[7],_e=n[11],Oe=n[15];return s[0]=r*S+o*se+a*oe+c*Te,s[4]=r*U+o*L+a*ae+c*Me,s[8]=r*z+o*k+a*xe+c*_e,s[12]=r*te+o*P+a*gt+c*Oe,s[1]=l*S+u*se+f*oe+d*Te,s[5]=l*U+u*L+f*ae+d*Me,s[9]=l*z+u*k+f*xe+d*_e,s[13]=l*te+u*P+f*gt+d*Oe,s[2]=g*S+E*se+I*oe+w*Te,s[6]=g*U+E*L+I*ae+w*Me,s[10]=g*z+E*k+I*xe+w*_e,s[14]=g*te+E*P+I*gt+w*Oe,s[3]=D*S+C*se+M*oe+F*Te,s[7]=D*U+C*L+M*ae+F*Me,s[11]=D*z+C*k+M*xe+F*_e,s[15]=D*te+C*P+M*gt+F*Oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],r=e[1],o=e[5],a=e[9],c=e[13],l=e[2],u=e[6],f=e[10],d=e[14],g=e[3],E=e[7],I=e[11],w=e[15];return g*(+s*a*u-n*c*u-s*o*f+i*c*f+n*o*d-i*a*d)+E*(+t*a*d-t*c*f+s*r*f-n*r*d+n*c*l-s*a*l)+I*(+t*c*u-t*o*d-s*r*u+i*r*d+s*o*l-i*c*l)+w*(-n*o*l-t*a*u+t*o*f+n*r*u-i*r*f+i*a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],r=e[4],o=e[5],a=e[6],c=e[7],l=e[8],u=e[9],f=e[10],d=e[11],g=e[12],E=e[13],I=e[14],w=e[15],D=u*I*c-E*f*c+E*a*d-o*I*d-u*a*w+o*f*w,C=g*f*c-l*I*c-g*a*d+r*I*d+l*a*w-r*f*w,M=l*E*c-g*u*c+g*o*d-r*E*d-l*o*w+r*u*w,F=g*u*a-l*E*a-g*o*f+r*E*f+l*o*I-r*u*I,S=t*D+i*C+n*M+s*F;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/S;return e[0]=D*U,e[1]=(E*f*s-u*I*s-E*n*d+i*I*d+u*n*w-i*f*w)*U,e[2]=(o*I*s-E*a*s+E*n*c-i*I*c-o*n*w+i*a*w)*U,e[3]=(u*a*s-o*f*s-u*n*c+i*f*c+o*n*d-i*a*d)*U,e[4]=C*U,e[5]=(l*I*s-g*f*s+g*n*d-t*I*d-l*n*w+t*f*w)*U,e[6]=(g*a*s-r*I*s-g*n*c+t*I*c+r*n*w-t*a*w)*U,e[7]=(r*f*s-l*a*s+l*n*c-t*f*c-r*n*d+t*a*d)*U,e[8]=M*U,e[9]=(g*u*s-l*E*s-g*i*d+t*E*d+l*i*w-t*u*w)*U,e[10]=(r*E*s-g*o*s+g*i*c-t*E*c-r*i*w+t*o*w)*U,e[11]=(l*o*s-r*u*s-l*i*c+t*u*c+r*i*d-t*o*d)*U,e[12]=F*U,e[13]=(l*E*n-g*u*n+g*i*f-t*E*f-l*i*I+t*u*I)*U,e[14]=(g*o*n-r*E*n-g*i*a+t*E*a+r*i*I-t*o*I)*U,e[15]=(r*u*n-l*o*n+l*i*a-t*u*a-r*i*f+t*o*f)*U,this}scale(e){let t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),s=1-i,r=e.x,o=e.y,a=e.z,c=s*r,l=s*o;return this.set(c*r+i,c*o-n*a,c*a+n*o,0,c*o+n*a,l*o+i,l*a-n*r,0,c*a-n*o,l*a+n*r,s*a*a+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,r){return this.set(1,i,s,0,e,1,r,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,s=t._x,r=t._y,o=t._z,a=t._w,c=s+s,l=r+r,u=o+o,f=s*c,d=s*l,g=s*u,E=r*l,I=r*u,w=o*u,D=a*c,C=a*l,M=a*u,F=i.x,S=i.y,U=i.z;return n[0]=(1-(E+w))*F,n[1]=(d+M)*F,n[2]=(g-C)*F,n[3]=0,n[4]=(d-M)*S,n[5]=(1-(f+w))*S,n[6]=(I+D)*S,n[7]=0,n[8]=(g+C)*U,n[9]=(I-D)*U,n[10]=(1-(f+E))*U,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,s=Ci.set(n[0],n[1],n[2]).length(),r=Ci.set(n[4],n[5],n[6]).length(),o=Ci.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),e.x=n[12],e.y=n[13],e.z=n[14],ut.copy(this);let c=1/s,l=1/r,u=1/o;return ut.elements[0]*=c,ut.elements[1]*=c,ut.elements[2]*=c,ut.elements[4]*=l,ut.elements[5]*=l,ut.elements[6]*=l,ut.elements[8]*=u,ut.elements[9]*=u,ut.elements[10]*=u,t.setFromRotationMatrix(ut),i.x=s,i.y=r,i.z=o,this}makePerspective(e,t,i,n,s,r,o=Zi,a=!1){let c=this.elements,l=2*s/(t-e),u=2*s/(i-n),f=(t+e)/(t-e),d=(i+n)/(i-n),g,E;if(a)g=s/(r-s),E=r*s/(r-s);else if(o===Zi)g=-(r+s)/(r-s),E=-2*r*s/(r-s);else if(o===Ir)g=-r/(r-s),E=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=E,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,n,s,r,o=Zi,a=!1){let c=this.elements,l=2/(t-e),u=2/(i-n),f=-(t+e)/(t-e),d=-(i+n)/(i-n),g,E;if(a)g=1/(r-s),E=r/(r-s);else if(o===Zi)g=-2/(r-s),E=-(r+s)/(r-s);else if(o===Ir)g=-1/(r-s),E=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=E,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ci=new B,ut=new be,Ea=new B(0,0,0),ma=new B(1,1,1),Yt=new B,vn=new B,tt=new B,lo=new be,ho=new dt,Bt=class h{constructor(e=0,t=0,i=0,n=h.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,s=n[0],r=n[4],o=n[8],a=n[1],c=n[5],l=n[9],u=n[2],f=n[6],d=n[10];switch(t){case"XYZ":this._y=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,d),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ue(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(a,s));break;case"ZYX":this._y=Math.asin(-ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(a,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ue(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-l,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return lo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lo,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ho.setFromEuler(this),this.setFromQuaternion(ho,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bt.DEFAULT_ORDER="XYZ";var Xn=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ba=0,uo=new B,Mi=new dt,Ht=new be,Rn=new B,ji=new B,Ia=new B,wa=new dt,fo=new B(1,0,0),Ao=new B(0,1,0),go=new B(0,0,1),po={type:"added"},xa={type:"removed"},Di={type:"childadded",child:null},js={type:"childremoved",child:null},Gt=class h extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ba++}),this.uuid=hn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=h.DEFAULT_UP.clone();let e=new B,t=new Bt,i=new dt,n=new B(1,1,1);function s(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new be},normalMatrix:{value:new he}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=h.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=h.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Mi.setFromAxisAngle(e,t),this.quaternion.multiply(Mi),this}rotateOnWorldAxis(e,t){return Mi.setFromAxisAngle(e,t),this.quaternion.premultiply(Mi),this}rotateX(e){return this.rotateOnAxis(fo,e)}rotateY(e){return this.rotateOnAxis(Ao,e)}rotateZ(e){return this.rotateOnAxis(go,e)}translateOnAxis(e,t){return uo.copy(e).applyQuaternion(this.quaternion),this.position.add(uo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fo,e)}translateY(e){return this.translateOnAxis(Ao,e)}translateZ(e){return this.translateOnAxis(go,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ht.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Rn.copy(e):Rn.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),ji.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ht.lookAt(ji,Rn,this.up):Ht.lookAt(Rn,ji,this.up),this.quaternion.setFromRotationMatrix(Ht),n&&(Ht.extractRotation(n.matrixWorld),Mi.setFromRotationMatrix(Ht),this.quaternion.premultiply(Mi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(po),Di.child=e,this.dispatchEvent(Di),Di.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xa),js.child=e,this.dispatchEvent(js),js.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ht.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ht.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ht),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(po),Di.child=e,this.dispatchEvent(Di),Di.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,e,Ia),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,wa,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,a){return o[a.uuid]===void 0&&(o[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let c=0,l=a.length;c<l;c++){let u=a[c];s(e.shapes,u)}else s(e.shapes,a)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,c=this.material.length;a<c;a++)o.push(s(e.materials,this.material[a]));n.material=o}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];n.animations.push(s(e.animations,a))}}if(t){let o=r(e.geometries),a=r(e.materials),c=r(e.textures),l=r(e.images),u=r(e.shapes),f=r(e.skeletons),d=r(e.animations),g=r(e.nodes);o.length>0&&(i.geometries=o),a.length>0&&(i.materials=a),c.length>0&&(i.textures=c),l.length>0&&(i.images=l),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=n,i;function r(o){let a=[];for(let c in o){let l=o[c];delete l.metadata,a.push(l)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};Gt.DEFAULT_UP=new B(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ft=new B,St=new B,Ks=new B,vt=new B,yi=new B,Hi=new B,Eo=new B,Xs=new B,Zs=new B,qs=new B,$s=new Ri,er=new Ri,tr=new Ri,Wt=class h{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),ft.subVectors(e,t),n.cross(ft);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){ft.subVectors(n,t),St.subVectors(i,t),Ks.subVectors(e,t);let r=ft.dot(ft),o=ft.dot(St),a=ft.dot(Ks),c=St.dot(St),l=St.dot(Ks),u=r*c-o*o;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(c*a-o*l)*f,g=(r*l-o*a)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,vt)===null?!1:vt.x>=0&&vt.y>=0&&vt.x+vt.y<=1}static getInterpolation(e,t,i,n,s,r,o,a){return this.getBarycoord(e,t,i,n,vt)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(s,vt.x),a.addScaledVector(r,vt.y),a.addScaledVector(o,vt.z),a)}static getInterpolatedAttribute(e,t,i,n,s,r){return $s.setScalar(0),er.setScalar(0),tr.setScalar(0),$s.fromBufferAttribute(e,t),er.fromBufferAttribute(e,i),tr.fromBufferAttribute(e,n),r.setScalar(0),r.addScaledVector($s,s.x),r.addScaledVector(er,s.y),r.addScaledVector(tr,s.z),r}static isFrontFacing(e,t,i,n){return ft.subVectors(i,t),St.subVectors(e,t),ft.cross(St).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ft.subVectors(this.c,this.b),St.subVectors(this.a,this.b),ft.cross(St).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return h.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return h.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,s){return h.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return h.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return h.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,s=this.c,r,o;yi.subVectors(n,i),Hi.subVectors(s,i),Xs.subVectors(e,i);let a=yi.dot(Xs),c=Hi.dot(Xs);if(a<=0&&c<=0)return t.copy(i);Zs.subVectors(e,n);let l=yi.dot(Zs),u=Hi.dot(Zs);if(l>=0&&u<=l)return t.copy(n);let f=a*u-l*c;if(f<=0&&a>=0&&l<=0)return r=a/(a-l),t.copy(i).addScaledVector(yi,r);qs.subVectors(e,s);let d=yi.dot(qs),g=Hi.dot(qs);if(g>=0&&d<=g)return t.copy(s);let E=d*c-a*g;if(E<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Hi,o);let I=l*g-d*u;if(I<=0&&u-l>=0&&d-g>=0)return Eo.subVectors(s,n),o=(u-l)/(u-l+(d-g)),t.copy(n).addScaledVector(Eo,o);let w=1/(I+E+f);return r=E*w,o=f*w,t.copy(i).addScaledVector(yi,r).addScaledVector(Hi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Go={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vt={h:0,s:0,l:0},Gn={h:0,s:0,l:0};function ir(h,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?h+(e-h)*6*t:t<1/2?e:t<2/3?h+(e-h)*6*(2/3-t):h}var le=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=We){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,rt.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=rt.workingColorSpace){if(e=fa(e,1),t=ue(t,0,1),i=ue(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,r=2*i-s;this.r=ir(r,s,e+1/3),this.g=ir(r,s,e),this.b=ir(r,s,e-1/3)}return rt.colorSpaceToWorking(this,n),this}setStyle(e,t=We){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=n[1],o=n[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=n[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=We){let i=Go[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rt(e.r),this.g=Rt(e.g),this.b=Rt(e.b),this}copyLinearToSRGB(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=We){return rt.workingToColorSpace(Ne.copy(this),e),Math.round(ue(Ne.r*255,0,255))*65536+Math.round(ue(Ne.g*255,0,255))*256+Math.round(ue(Ne.b*255,0,255))}getHexString(e=We){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(Ne.copy(this),t);let i=Ne.r,n=Ne.g,s=Ne.b,r=Math.max(i,n,s),o=Math.min(i,n,s),a,c,l=(o+r)/2;if(o===r)a=0,c=0;else{let u=r-o;switch(c=l<=.5?u/(r+o):u/(2-r-o),r){case i:a=(n-s)/u+(n<s?6:0);break;case n:a=(s-i)/u+2;break;case s:a=(i-n)/u+4;break}a/=6}return e.h=a,e.s=c,e.l=l,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(Ne.copy(this),t),e.r=Ne.r,e.g=Ne.g,e.b=Ne.b,e}getStyle(e=We){rt.workingToColorSpace(Ne.copy(this),e);let t=Ne.r,i=Ne.g,n=Ne.b;return e!==We?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Vt),this.setHSL(Vt.h+e,Vt.s+t,Vt.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Vt),e.getHSL(Gn);let i=Ls(Vt.h,Gn.h,t),n=Ls(Vt.s,Gn.s,t),s=Ls(Vt.l,Gn.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ne=new le;le.NAMES=Go;var Ca=0,sn=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ca++}),this.uuid=hn(),this.name="",this.type="Material",this.blending=cr,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hr,this.blendDst=ur,this.blendEquation=lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=en,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mr,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ri,this.stencilZFail=ri,this.stencilZPass=ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==cr&&(i.blending=this.blending),this.side!==On&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==hr&&(i.blendSrc=this.blendSrc),this.blendDst!==ur&&(i.blendDst=this.blendDst),this.blendEquation!==lr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==en&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mr&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ri&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ri&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ri&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(t){let s=n(e.textures),r=n(e.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Zn=class extends sn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bt,this.combine=Co,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Se=new B,Fn=new fe,Ma=0,Re=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ma++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Br,this.updateRanges=[],this.gpuType=Ho,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix3(e),this.setXY(t,Fn.x,Fn.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Se.fromBufferAttribute(this,t),Se.applyMatrix3(e),this.setXYZ(t,Se.x,Se.y,Se.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Se.fromBufferAttribute(this,t),Se.applyMatrix4(e),this.setXYZ(t,Se.x,Se.y,Se.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Se.fromBufferAttribute(this,t),Se.applyNormalMatrix(e),this.setXYZ(t,Se.x,Se.y,Se.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Se.fromBufferAttribute(this,t),Se.transformDirection(e),this.setXYZ(t,Se.x,Se.y,Se.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Yi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Xe(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Yi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Xe(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Yi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Xe(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Yi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Xe(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Yi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Xe(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Xe(t,this.array),i=Xe(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=Xe(t,this.array),i=Xe(i,this.array),n=Xe(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=Xe(t,this.array),i=Xe(i,this.array),n=Xe(n,this.array),s=Xe(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Br&&(e.usage=this.usage),e}};var qn=class extends Re{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var $n=class extends Re{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var De=class extends Re{constructor(e,t,i){super(new Float32Array(e),t,i)}},Da=0,st=new be,nr=new Gt,Si=new B,it=new mt,Ki=new mt,Fe=new B,Ze=class h extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Da++}),this.uuid=hn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ro(e)?$n:qn)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new he().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return st.makeRotationFromQuaternion(e),this.applyMatrix4(st),this}rotateX(e){return st.makeRotationX(e),this.applyMatrix4(st),this}rotateY(e){return st.makeRotationY(e),this.applyMatrix4(st),this}rotateZ(e){return st.makeRotationZ(e),this.applyMatrix4(st),this}translate(e,t,i){return st.makeTranslation(e,t,i),this.applyMatrix4(st),this}scale(e,t,i){return st.makeScale(e,t,i),this.applyMatrix4(st),this}lookAt(e){return nr.lookAt(e),nr.updateMatrix(),this.applyMatrix4(nr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Si).negate(),this.translate(Si.x,Si.y,Si.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new De(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let s=t[i];it.setFromBufferAttribute(s),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,it.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,it.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(it.min),this.boundingBox.expandByPoint(it.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let i=this.boundingSphere.center;if(it.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let o=t[s];Ki.setFromBufferAttribute(o),this.morphTargetsRelative?(Fe.addVectors(it.min,Ki.min),it.expandByPoint(Fe),Fe.addVectors(it.max,Ki.max),it.expandByPoint(Fe)):(it.expandByPoint(Ki.min),it.expandByPoint(Ki.max))}it.getCenter(i);let n=0;for(let s=0,r=e.count;s<r;s++)Fe.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(Fe));if(t)for(let s=0,r=t.length;s<r;s++){let o=t[s],a=this.morphTargetsRelative;for(let c=0,l=o.count;c<l;c++)Fe.fromBufferAttribute(o,c),a&&(Si.fromBufferAttribute(e,c),Fe.add(Si)),n=Math.max(n,i.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Re(new Float32Array(4*i.count),4));let r=this.getAttribute("tangent"),o=[],a=[];for(let z=0;z<i.count;z++)o[z]=new B,a[z]=new B;let c=new B,l=new B,u=new B,f=new fe,d=new fe,g=new fe,E=new B,I=new B;function w(z,te,se){c.fromBufferAttribute(i,z),l.fromBufferAttribute(i,te),u.fromBufferAttribute(i,se),f.fromBufferAttribute(s,z),d.fromBufferAttribute(s,te),g.fromBufferAttribute(s,se),l.sub(c),u.sub(c),d.sub(f),g.sub(f);let L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(E.copy(l).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(L),I.copy(u).multiplyScalar(d.x).addScaledVector(l,-g.x).multiplyScalar(L),o[z].add(E),o[te].add(E),o[se].add(E),a[z].add(I),a[te].add(I),a[se].add(I))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let z=0,te=D.length;z<te;++z){let se=D[z],L=se.start,k=se.count;for(let P=L,oe=L+k;P<oe;P+=3)w(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let C=new B,M=new B,F=new B,S=new B;function U(z){F.fromBufferAttribute(n,z),S.copy(F);let te=o[z];C.copy(te),C.sub(F.multiplyScalar(F.dot(te))).normalize(),M.crossVectors(S,te);let L=M.dot(a[z])<0?-1:1;r.setXYZW(z,C.x,C.y,C.z,L)}for(let z=0,te=D.length;z<te;++z){let se=D[z],L=se.start,k=se.count;for(let P=L,oe=L+k;P<oe;P+=3)U(e.getX(P+0)),U(e.getX(P+1)),U(e.getX(P+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Re(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let n=new B,s=new B,r=new B,o=new B,a=new B,c=new B,l=new B,u=new B;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),E=e.getX(f+1),I=e.getX(f+2);n.fromBufferAttribute(t,g),s.fromBufferAttribute(t,E),r.fromBufferAttribute(t,I),l.subVectors(r,s),u.subVectors(n,s),l.cross(u),o.fromBufferAttribute(i,g),a.fromBufferAttribute(i,E),c.fromBufferAttribute(i,I),o.add(l),a.add(l),c.add(l),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(E,a.x,a.y,a.z),i.setXYZ(I,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)n.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),l.subVectors(r,s),u.subVectors(n,s),l.cross(u),i.setXYZ(f+0,l.x,l.y,l.z),i.setXYZ(f+1,l.x,l.y,l.z),i.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Fe.fromBufferAttribute(e,t),Fe.normalize(),e.setXYZ(t,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function e(o,a){let c=o.array,l=o.itemSize,u=o.normalized,f=new c.constructor(a.length*l),d=0,g=0;for(let E=0,I=a.length;E<I;E++){o.isInterleavedBufferAttribute?d=a[E]*o.data.stride+o.offset:d=a[E]*l;for(let w=0;w<l;w++)f[g++]=c[d++]}return new Re(f,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new h,i=this.index.array,n=this.attributes;for(let o in n){let a=n[o],c=e(a,i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let a=[],c=s[o];for(let l=0,u=c.length;l<u;l++){let f=c[l],d=e(f,i);a.push(d)}t.morphAttributes[o]=a}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(e[c]=a[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let a in i){let c=i[a];e.data.attributes[a]=c.toJSON(e.data)}let n={},s=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],l=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];l.push(d.toJSON(e.data))}l.length>0&&(n[a]=l,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let c in n){let l=n[c];this.setAttribute(c,l.clone(t))}let s=e.morphAttributes;for(let c in s){let l=[],u=s[c];for(let f=0,d=u.length;f<d;f++)l.push(u[f].clone(t));this.morphAttributes[c]=l}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,l=r.length;c<l;c++){let u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},mo=new be,si=new Kn,bn=new nn,Bo=new B,Qn=new B,Tn=new B,_n=new B,sr=new B,Un=new B,Io=new B,Ln=new B,Le=class extends Gt{constructor(e=new Ze,t=new Zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(s&&o){Un.set(0,0,0);for(let a=0,c=s.length;a<c;a++){let l=o[a],u=s[a];l!==0&&(sr.fromBufferAttribute(u,e),r?Un.addScaledVector(sr,l):Un.addScaledVector(sr.sub(t),l))}t.add(Un)}return t}raycast(e,t){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),bn.copy(i.boundingSphere),bn.applyMatrix4(s),si.copy(e.ray).recast(e.near),!(bn.containsPoint(si.origin)===!1&&(si.intersectSphere(bn,Bo)===null||si.origin.distanceToSquared(Bo)>(e.far-e.near)**2))&&(mo.copy(s).invert(),si.copy(e.ray).applyMatrix4(mo),!(i.boundingBox!==null&&si.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,si)))}_computeIntersections(e,t,i){let n,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,c=s.attributes.uv,l=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,E=f.length;g<E;g++){let I=f[g],w=r[I.materialIndex],D=Math.max(I.start,d.start),C=Math.min(o.count,Math.min(I.start+I.count,d.start+d.count));for(let M=D,F=C;M<F;M+=3){let S=o.getX(M),U=o.getX(M+1),z=o.getX(M+2);n=Pn(this,w,e,i,c,l,u,S,U,z),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=I.materialIndex,t.push(n))}}else{let g=Math.max(0,d.start),E=Math.min(o.count,d.start+d.count);for(let I=g,w=E;I<w;I+=3){let D=o.getX(I),C=o.getX(I+1),M=o.getX(I+2);n=Pn(this,r,e,i,c,l,u,D,C,M),n&&(n.faceIndex=Math.floor(I/3),t.push(n))}}else if(a!==void 0)if(Array.isArray(r))for(let g=0,E=f.length;g<E;g++){let I=f[g],w=r[I.materialIndex],D=Math.max(I.start,d.start),C=Math.min(a.count,Math.min(I.start+I.count,d.start+d.count));for(let M=D,F=C;M<F;M+=3){let S=M,U=M+1,z=M+2;n=Pn(this,w,e,i,c,l,u,S,U,z),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=I.materialIndex,t.push(n))}}else{let g=Math.max(0,d.start),E=Math.min(a.count,d.start+d.count);for(let I=g,w=E;I<w;I+=3){let D=I,C=I+1,M=I+2;n=Pn(this,r,e,i,c,l,u,D,C,M),n&&(n.faceIndex=Math.floor(I/3),t.push(n))}}}};function ya(h,e,t,i,n,s,r,o){let a;if(e.side===xo?a=i.intersectTriangle(r,s,n,!0,o):a=i.intersectTriangle(n,s,r,e.side===On,o),a===null)return null;Ln.copy(o),Ln.applyMatrix4(h.matrixWorld);let c=t.ray.origin.distanceTo(Ln);return c<t.near||c>t.far?null:{distance:c,point:Ln.clone(),object:h}}function Pn(h,e,t,i,n,s,r,o,a,c){h.getVertexPosition(o,Qn),h.getVertexPosition(a,Tn),h.getVertexPosition(c,_n);let l=ya(h,e,t,i,Qn,Tn,_n,Io);if(l){let u=new B;Wt.getBarycoord(Io,Qn,Tn,_n,u),n&&(l.uv=Wt.getInterpolatedAttribute(n,o,a,c,u,new fe)),s&&(l.uv1=Wt.getInterpolatedAttribute(s,o,a,c,u,new fe)),r&&(l.normal=Wt.getInterpolatedAttribute(r,o,a,c,u,new B),l.normal.dot(i.direction)>0&&l.normal.multiplyScalar(-1));let f={a:o,b:a,c,normal:new B,materialIndex:0};Wt.getNormal(Qn,Tn,_n,f.normal),l.face=f,l.barycoord=u}return l}var ci=class h extends Ze{constructor(e=1,t=1,i=1,n=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:r};let o=this;n=Math.floor(n),s=Math.floor(s),r=Math.floor(r);let a=[],c=[],l=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,t,e,r,s,0),g("z","y","x",1,-1,i,t,-e,r,s,1),g("x","z","y",1,1,e,i,t,n,r,2),g("x","z","y",1,-1,e,i,-t,n,r,3),g("x","y","z",1,-1,e,t,i,n,s,4),g("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(a),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(l,3)),this.setAttribute("uv",new De(u,2));function g(E,I,w,D,C,M,F,S,U,z,te){let se=M/U,L=F/z,k=M/2,P=F/2,oe=S/2,ae=U+1,xe=z+1,gt=0,Te=0,Me=new B;for(let _e=0;_e<xe;_e++){let Oe=_e*L-P;for(let Ye=0;Ye<ae;Ye++){let ye=Ye*se-k;Me[E]=ye*D,Me[I]=Oe*C,Me[w]=oe,c.push(Me.x,Me.y,Me.z),Me[E]=0,Me[I]=0,Me[w]=S>0?1:-1,l.push(Me.x,Me.y,Me.z),u.push(Ye/U),u.push(1-_e/z),gt+=1}}for(let _e=0;_e<z;_e++)for(let Oe=0;Oe<U;Oe++){let Ye=f+Oe+ae*_e,ye=f+Oe+ae*(_e+1),Ve=f+(Oe+1)+ae*(_e+1),xt=f+(Oe+1)+ae*_e;a.push(Ye,ye,xt),a.push(ye,Ve,xt),Te+=6}o.addGroup(d,Te,te),d+=Te,f+=gt}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new h(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Fo(h){let e={};for(let t in h){e[t]={};for(let i in h[t]){let n=h[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function je(h){let e={};for(let t=0;t<h.length;t++){let i=Fo(h[t]);for(let n in i)e[n]=i[n]}return e}var At=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Gi=class extends ai{constructor(e,t,i,n,s,r,o,a,c){super(e,t,i,n,s,r,o,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var li=class h extends Ze{constructor(e=1,t=1,i=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a};let c=this;n=Math.floor(n),s=Math.floor(s);let l=[],u=[],f=[],d=[],g=0,E=[],I=i/2,w=0;D(),r===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(l),this.setAttribute("position",new De(u,3)),this.setAttribute("normal",new De(f,3)),this.setAttribute("uv",new De(d,2));function D(){let M=new B,F=new B,S=0,U=(t-e)/i;for(let z=0;z<=s;z++){let te=[],se=z/s,L=se*(t-e)+e;for(let k=0;k<=n;k++){let P=k/n,oe=P*a+o,ae=Math.sin(oe),xe=Math.cos(oe);F.x=L*ae,F.y=-se*i+I,F.z=L*xe,u.push(F.x,F.y,F.z),M.set(ae,U,xe).normalize(),f.push(M.x,M.y,M.z),d.push(P,1-se),te.push(g++)}E.push(te)}for(let z=0;z<n;z++)for(let te=0;te<s;te++){let se=E[te][z],L=E[te+1][z],k=E[te+1][z+1],P=E[te][z+1];(e>0||te!==0)&&(l.push(se,L,P),S+=3),(t>0||te!==s-1)&&(l.push(L,k,P),S+=3)}c.addGroup(w,S,0),w+=S}function C(M){let F=g,S=new fe,U=new B,z=0,te=M===!0?e:t,se=M===!0?1:-1;for(let k=1;k<=n;k++)u.push(0,I*se,0),f.push(0,se,0),d.push(.5,.5),g++;let L=g;for(let k=0;k<=n;k++){let oe=k/n*a+o,ae=Math.cos(oe),xe=Math.sin(oe);U.x=te*xe,U.y=I*se,U.z=te*ae,u.push(U.x,U.y,U.z),f.push(0,se,0),S.x=ae*.5+.5,S.y=xe*.5*se+.5,d.push(S.x,S.y),g++}for(let k=0;k<n;k++){let P=F+k,oe=L+k;M===!0?l.push(oe,oe+1,P):l.push(oe+1,oe,P),z+=3}c.addGroup(w,z,M===!0?1:2),w+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new h(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ot=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)i=this.getPoint(r/e),s+=i.distanceTo(n),t.push(s),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),n=0,s=i.length,r;t?r=t:r=e*i[s-1];let o=0,a=s-1,c;for(;o<=a;)if(n=Math.floor(o+(a-o)/2),c=i[n]-r,c<0)o=n+1;else if(c>0)a=n-1;else{a=n;break}if(n=a,i[n]===r)return n/(s-1);let l=i[n],f=i[n+1]-l,d=(r-l)/f;return(n+d)/(s-1)}getTangent(e,t){let n=e-1e-4,s=e+1e-4;n<0&&(n=0),s>1&&(s=1);let r=this.getPoint(n),o=this.getPoint(s),a=t||(r.isVector2?new fe:new B);return a.copy(o).sub(r).normalize(),a}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new B,n=[],s=[],r=[],o=new B,a=new be;for(let d=0;d<=e;d++){let g=d/e;n[d]=this.getTangentAt(g,new B)}s[0]=new B,r[0]=new B;let c=Number.MAX_VALUE,l=Math.abs(n[0].x),u=Math.abs(n[0].y),f=Math.abs(n[0].z);l<=c&&(c=l,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),r[0].crossVectors(n[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),o.crossVectors(n[d-1],n[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ue(n[d-1].dot(n[d]),-1,1));s[d].applyMatrix4(a.makeRotationAxis(o,g))}r[d].crossVectors(n[d],s[d])}if(t===!0){let d=Math.acos(ue(s[0].dot(s[e]),-1,1));d/=e,n[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(a.makeRotationAxis(n[g],d*g)),r[g].crossVectors(n[g],s[g])}return{tangents:n,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},rn=class extends ot{constructor(e=0,t=0,i=1,n=1,s=0,r=Math.PI*2,o=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=a}getPoint(e,t=new fe){let i=t,n=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(r?s=0:s=n),this.aClockwise===!0&&!r&&(s===n?s=-n:s=s-n);let o=this.aStartAngle+e*s,a=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let l=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=a-this.aX,d=c-this.aY;a=f*l-d*u+this.aX,c=f*u+d*l+this.aY}return i.set(a,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},es=class extends rn{constructor(e,t,i,n,s,r){super(e,t,i,i,n,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function br(){let h=0,e=0,t=0,i=0;function n(s,r,o,a){h=s,e=o,t=-3*s+3*r-2*o-a,i=2*s-2*r+o+a}return{initCatmullRom:function(s,r,o,a,c){n(r,o,c*(o-s),c*(a-r))},initNonuniformCatmullRom:function(s,r,o,a,c,l,u){let f=(r-s)/c-(o-s)/(c+l)+(o-r)/l,d=(o-r)/l-(a-r)/(l+u)+(a-o)/u;f*=l,d*=l,n(r,o,f,d)},calc:function(s){let r=s*s,o=r*s;return h+e*s+t*r+i*o}}}var kn=new B,rr=new br,or=new br,ar=new br,It=class extends ot{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new B){let i=t,n=this.points,s=n.length,r=(s-(this.closed?0:1))*e,o=Math.floor(r),a=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:a===0&&o===s-1&&(o=s-2,a=1);let c,l;this.closed||o>0?c=n[(o-1)%s]:(kn.subVectors(n[0],n[1]).add(n[0]),c=kn);let u=n[o%s],f=n[(o+1)%s];if(this.closed||o+2<s?l=n[(o+2)%s]:(kn.subVectors(n[s-1],n[s-2]).add(n[s-1]),l=kn),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),E=Math.pow(u.distanceToSquared(f),d),I=Math.pow(f.distanceToSquared(l),d);E<1e-4&&(E=1),g<1e-4&&(g=E),I<1e-4&&(I=E),rr.initNonuniformCatmullRom(c.x,u.x,f.x,l.x,g,E,I),or.initNonuniformCatmullRom(c.y,u.y,f.y,l.y,g,E,I),ar.initNonuniformCatmullRom(c.z,u.z,f.z,l.z,g,E,I)}else this.curveType==="catmullrom"&&(rr.initCatmullRom(c.x,u.x,f.x,l.x,this.tension),or.initCatmullRom(c.y,u.y,f.y,l.y,this.tension),ar.initCatmullRom(c.z,u.z,f.z,l.z,this.tension));return i.set(rr.calc(a),or.calc(a),ar.calc(a)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function wo(h,e,t,i,n){let s=(i-e)*.5,r=(n-t)*.5,o=h*h,a=h*o;return(2*t-2*i+s+r)*a+(-3*t+3*i-2*s-r)*o+s*h+t}function Ha(h,e){let t=1-h;return t*t*e}function Sa(h,e){return 2*(1-h)*h*e}function va(h,e){return h*h*e}function qi(h,e,t,i){return Ha(h,e)+Sa(h,t)+va(h,i)}function Ra(h,e){let t=1-h;return t*t*t*e}function Ga(h,e){let t=1-h;return 3*t*t*h*e}function Fa(h,e){return 3*(1-h)*h*h*e}function ba(h,e){return h*h*h*e}function $i(h,e,t,i,n){return Ra(h,e)+Ga(h,t)+Fa(h,i)+ba(h,n)}var ts=class extends ot{constructor(e=new fe,t=new fe,i=new fe,n=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new fe){let i=t,n=this.v0,s=this.v1,r=this.v2,o=this.v3;return i.set($i(e,n.x,s.x,r.x,o.x),$i(e,n.y,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},is=class extends ot{constructor(e=new B,t=new B,i=new B,n=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new B){let i=t,n=this.v0,s=this.v1,r=this.v2,o=this.v3;return i.set($i(e,n.x,s.x,r.x,o.x),$i(e,n.y,s.y,r.y,o.y),$i(e,n.z,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ns=class extends ot{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ss=class extends ot{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rs=class extends ot{constructor(e=new fe,t=new fe,i=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new fe){let i=t,n=this.v0,s=this.v1,r=this.v2;return i.set(qi(e,n.x,s.x,r.x),qi(e,n.y,s.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},on=class extends ot{constructor(e=new B,t=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new B){let i=t,n=this.v0,s=this.v1,r=this.v2;return i.set(qi(e,n.x,s.x,r.x),qi(e,n.y,s.y,r.y),qi(e,n.z,s.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},os=class extends ot{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let i=t,n=this.points,s=(n.length-1)*e,r=Math.floor(s),o=s-r,a=n[r===0?r:r-1],c=n[r],l=n[r>n.length-2?n.length-1:r+1],u=n[r>n.length-3?n.length-1:r+2];return i.set(wo(o,a.x,c.x,l.x,u.x),wo(o,a.y,c.y,l.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new fe().fromArray(n))}return this}},Qa=Object.freeze({__proto__:null,ArcCurve:es,CatmullRomCurve3:It,CubicBezierCurve:ts,CubicBezierCurve3:is,EllipseCurve:rn,LineCurve:ns,LineCurve3:ss,QuadraticBezierCurve:rs,QuadraticBezierCurve3:on,SplineCurve:os});var an=class h extends Ze{constructor(e=1,t=32,i=16,n=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let a=Math.min(r+o,Math.PI),c=0,l=[],u=new B,f=new B,d=[],g=[],E=[],I=[];for(let w=0;w<=i;w++){let D=[],C=w/i,M=0;w===0&&r===0?M=.5/t:w===i&&a===Math.PI&&(M=-.5/t);for(let F=0;F<=t;F++){let S=F/t;u.x=-e*Math.cos(n+S*s)*Math.sin(r+C*o),u.y=e*Math.cos(r+C*o),u.z=e*Math.sin(n+S*s)*Math.sin(r+C*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),E.push(f.x,f.y,f.z),I.push(S+M,1-C),D.push(c++)}l.push(D)}for(let w=0;w<i;w++)for(let D=0;D<t;D++){let C=l[w][D+1],M=l[w][D],F=l[w+1][D],S=l[w+1][D+1];(w!==0||r>0)&&d.push(C,M,S),(w!==i-1||a<Math.PI)&&d.push(M,F,S)}this.setIndex(d),this.setAttribute("position",new De(g,3)),this.setAttribute("normal",new De(E,3)),this.setAttribute("uv",new De(I,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new h(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var cn=class h extends Ze{constructor(e=1,t=.4,i=12,n=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);let r=[],o=[],a=[],c=[],l=new B,u=new B,f=new B;for(let d=0;d<=i;d++)for(let g=0;g<=n;g++){let E=g/n*s,I=d/i*Math.PI*2;u.x=(e+t*Math.cos(I))*Math.cos(E),u.y=(e+t*Math.cos(I))*Math.sin(E),u.z=t*Math.sin(I),o.push(u.x,u.y,u.z),l.x=e*Math.cos(E),l.y=e*Math.sin(E),f.subVectors(u,l).normalize(),a.push(f.x,f.y,f.z),c.push(g/n),c.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=n;g++){let E=(n+1)*d+g-1,I=(n+1)*(d-1)+g-1,w=(n+1)*(d-1)+g,D=(n+1)*d+g;r.push(E,I,D),r.push(I,w,D)}this.setIndex(r),this.setAttribute("position",new De(o,3)),this.setAttribute("normal",new De(a,3)),this.setAttribute("uv",new De(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new h(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var jt=class h extends Ze{constructor(e=new on(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:s};let r=e.computeFrenetFrames(t,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new B,a=new B,c=new fe,l=new B,u=[],f=[],d=[],g=[];E(),this.setIndex(g),this.setAttribute("position",new De(u,3)),this.setAttribute("normal",new De(f,3)),this.setAttribute("uv",new De(d,2));function E(){for(let C=0;C<t;C++)I(C);I(s===!1?t:0),D(),w()}function I(C){l=e.getPointAt(C/t,l);let M=r.normals[C],F=r.binormals[C];for(let S=0;S<=n;S++){let U=S/n*Math.PI*2,z=Math.sin(U),te=-Math.cos(U);a.x=te*M.x+z*F.x,a.y=te*M.y+z*F.y,a.z=te*M.z+z*F.z,a.normalize(),f.push(a.x,a.y,a.z),o.x=l.x+i*a.x,o.y=l.y+i*a.y,o.z=l.z+i*a.z,u.push(o.x,o.y,o.z)}}function w(){for(let C=1;C<=t;C++)for(let M=1;M<=n;M++){let F=(n+1)*(C-1)+(M-1),S=(n+1)*C+(M-1),U=(n+1)*C+M,z=(n+1)*(C-1)+M;g.push(F,S,z),g.push(S,U,z)}}function D(){for(let C=0;C<=t;C++)for(let M=0;M<=n;M++)c.x=C/t,c.y=M/n,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new h(new Qa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Pe=class extends sn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vo,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function zn(h,e){return!h||h.constructor===e?h:typeof e.BYTES_PER_ELEMENT=="number"?new e(h):Array.prototype.slice.call(h)}function Ta(h){return ArrayBuffer.isView(h)&&!(h instanceof DataView)}var hi=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],s=t[i-1];i:{e:{let r;t:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=t[++i],e<n)break e}r=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let a=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===a)break;if(n=s,s=t[--i-1],e>=s)break e}r=i,i=0;break t}break i}for(;i<r;){let o=i+r>>>1;e<t[o]?r=o:i=o+1}if(n=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n;for(let r=0;r!==n;++r)t[r]=i[s+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},as=class extends hi{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dr,endingEnd:dr}}intervalChanged_(e,t,i){let n=this.parameterPositions,s=e-2,r=e+1,o=n[s],a=n[r];if(o===void 0)switch(this.getSettings_().endingStart){case Ar:s=e,o=2*t-i;break;case gr:s=n.length-2,o=t+n[s]-n[s+1];break;default:s=e,o=i}if(a===void 0)switch(this.getSettings_().endingEnd){case Ar:r=e,a=2*i-t;break;case gr:r=1,a=i+n[1]-n[0];break;default:r=e-1,a=t}let c=(i-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(a-i),this._offsetPrev=s*l,this._offsetNext=r*l}interpolate_(e,t,i,n){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,c=a-o,l=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-t)/(n-t),E=g*g,I=E*g,w=-f*I+2*f*E-f*g,D=(1+f)*I+(-1.5-2*f)*E+(-.5+f)*g+1,C=(-1-d)*I+(1.5+d)*E+.5*g,M=d*I-d*E;for(let F=0;F!==o;++F)s[F]=w*r[l+F]+D*r[c+F]+C*r[a+F]+M*r[u+F];return s}},cs=class extends hi{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,c=a-o,l=(i-t)/(n-t),u=1-l;for(let f=0;f!==o;++f)s[f]=r[c+f]*u+r[a+f]*l;return s}},ls=class extends hi{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},nt=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zn(t,this.TimeBufferType),this.values=zn(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:zn(e.times,Array),values:zn(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ls(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new as(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case tn:t=this.InterpolantFactoryMethodDiscrete;break;case Vn:t=this.InterpolantFactoryMethodLinear;break;case Nn:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return tn;case this.InterpolantFactoryMethodLinear:return Vn;case this.InterpolantFactoryMethodSmooth:return Nn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e}return this}trim(e,t){let i=this.times,n=i.length,s=0,r=n-1;for(;s!==n&&i[s]<e;)++s;for(;r!==-1&&i[r]>t;)--r;if(++r,s!==0||r!==n){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=i.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let a=i[o];if(typeof a=="number"&&isNaN(a)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,a),e=!1;break}if(r!==null&&r>a){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,a,r),e=!1;break}r=a}if(n!==void 0&&Ta(n))for(let o=0,a=n.length;o!==a;++o){let c=n[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Nn,s=e.length-1,r=1;for(let o=1;o<s;++o){let a=!1,c=e[o],l=e[o+1];if(c!==l&&(o!==1||c!==e[0]))if(n)a=!0;else{let u=o*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let E=t[u+g];if(E!==t[f+g]||E!==t[d+g]){a=!0;break}}}if(a){if(o!==r){e[r]=e[o];let u=o*i,f=r*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++r}}if(s>0){e[r]=e[s];for(let o=s*i,a=r*i,c=0;c!==i;++c)t[a+c]=t[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};nt.prototype.ValueTypeName="";nt.prototype.TimeBufferType=Float32Array;nt.prototype.ValueBufferType=Float32Array;nt.prototype.DefaultInterpolation=Vn;var Kt=class extends nt{constructor(e,t,i){super(e,t,i)}};Kt.prototype.ValueTypeName="bool";Kt.prototype.ValueBufferType=Array;Kt.prototype.DefaultInterpolation=tn;Kt.prototype.InterpolantFactoryMethodLinear=void 0;Kt.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends nt{constructor(e,t,i,n){super(e,t,i,n)}};hs.prototype.ValueTypeName="color";var us=class extends nt{constructor(e,t,i,n){super(e,t,i,n)}};us.prototype.ValueTypeName="number";var fs=class extends hi{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(i-t)/(n-t),c=e*o;for(let l=c+o;c!==l;c+=4)dt.slerpFlat(s,0,r,c-o,r,c,a);return s}},ln=class extends nt{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new fs(this.times,this.values,this.getValueSize(),e)}};ln.prototype.ValueTypeName="quaternion";ln.prototype.InterpolantFactoryMethodSmooth=void 0;var Xt=class extends nt{constructor(e,t,i){super(e,t,i)}};Xt.prototype.ValueTypeName="string";Xt.prototype.ValueBufferType=Array;Xt.prototype.DefaultInterpolation=tn;Xt.prototype.InterpolantFactoryMethodLinear=void 0;Xt.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends nt{constructor(e,t,i,n){super(e,t,i,n)}};ds.prototype.ValueTypeName="vector";var As=class{constructor(e,t,i){let n=this,s=!1,r=0,o=0,a,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(l){o++,s===!1&&n.onStart!==void 0&&n.onStart(l,r,o),s=!0},this.itemEnd=function(l){r++,n.onProgress!==void 0&&n.onProgress(l,r,o),r===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(l){n.onError!==void 0&&n.onError(l)},this.resolveURL=function(l){return a?a(l):l},this.setURLModifier=function(l){return a=l,this},this.addHandler=function(l,u){return c.push(l,u),this},this.removeHandler=function(l){let u=c.indexOf(l);return u!==-1&&c.splice(u,2),this},this.getHandler=function(l){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(l))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},bo=new As,gs=class{constructor(e){this.manager=e!==void 0?e:bo,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,s){i.load(e,n,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};gs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qr="\\[\\]\\.:\\/",_a=new RegExp("["+Qr+"]","g"),Tr="[^"+Qr+"]",Ua="[^"+Qr.replace("\\.","")+"]",La=/((?:WC+[\/:])*)/.source.replace("WC",Tr),Pa=/(WCOD+)?/.source.replace("WCOD",Ua),ka=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tr),za=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tr),Na=new RegExp("^"+La+Pa+ka+za+"$"),Ja=["material","materials","bones","map"],Cr=class{constructor(e,t,i){let n=i||me.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},me=class h{constructor(e,t,i){this.path=t,this.parsedPath=i||h.parseTrackName(t),this.node=h.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new h.Composite(e,t,i):new h(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_a,"")}static parseTrackName(e){let t=Na.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);Ja.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===t||o.uuid===t)return o;let a=i(o.children);if(a)return a}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,s=t.propertyIndex;if(e||(e=h.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===c){c=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[n];if(r===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(a=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=n;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=Cr;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qh=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");var Oa=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ya=`#ifdef USE_ALPHAHASH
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
#endif`,Va=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wa=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ja=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ka=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xa=`#ifdef USE_AOMAP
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
#endif`,Za=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qa=`#ifdef USE_BATCHING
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
#endif`,$a=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ec=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ic=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nc=`#ifdef USE_IRIDESCENCE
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
#endif`,sc=`#ifdef USE_BUMPMAP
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
#endif`,rc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,oc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ac=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lc=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,uc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fc=`#if defined( USE_COLOR_ALPHA )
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
#endif`,dc=`#define PI 3.141592653589793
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
} // validated`,Ac=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gc=`vec3 transformedNormal = objectNormal;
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
#endif`,pc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ec=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ic="gl_FragColor = linearToOutputTexel( gl_FragColor );",wc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xc=`#ifdef USE_ENVMAP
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
#endif`,Cc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mc=`#ifdef USE_ENVMAP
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
#endif`,Dc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yc=`#ifdef USE_ENVMAP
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
#endif`,Hc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gc=`#ifdef USE_GRADIENTMAP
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
}`,Fc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tc=`uniform bool receiveShadow;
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
#endif`,_c=`#ifdef USE_ENVMAP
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
#endif`,Uc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pc=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zc=`PhysicalMaterial material;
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
#endif`,Nc=`struct PhysicalMaterial {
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
}`,Jc=`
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
#endif`,Oc=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yc=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xc=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$c=`#if defined( USE_POINTS_UV )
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
#endif`,el=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,il=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nl=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sl=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rl=`#ifdef USE_MORPHTARGETS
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
#endif`,ol=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,al=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cl=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ll=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ul=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fl=`#ifdef USE_NORMALMAP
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
#endif`,dl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Al=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,El=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ml=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Il=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xl=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ml=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sl=`float getShadowMask() {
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
}`,vl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rl=`#ifdef USE_SKINNING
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
#endif`,Gl=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fl=`#ifdef USE_SKINNING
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
#endif`,bl=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ql=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tl=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_l=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ul=`#ifdef USE_TRANSMISSION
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
#endif`,Ll=`#ifdef USE_TRANSMISSION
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
#endif`,Pl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nl=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jl=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ol=`uniform sampler2D t2D;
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
}`,Yl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vl=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jl=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kl=`#include <common>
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
}`,Xl=`#if DEPTH_PACKING == 3200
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
}`,Zl=`#define DISTANCE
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
}`,ql=`#define DISTANCE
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
}`,$l=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,eh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,th=`uniform float scale;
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
}`,ih=`uniform vec3 diffuse;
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
}`,nh=`#include <common>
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
}`,sh=`uniform vec3 diffuse;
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
}`,rh=`#define LAMBERT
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
}`,oh=`#define LAMBERT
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
}`,ah=`#define MATCAP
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
}`,ch=`#define MATCAP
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
}`,lh=`#define NORMAL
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
}`,hh=`#define NORMAL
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
}`,uh=`#define PHONG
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
}`,fh=`#define PHONG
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
}`,dh=`#define STANDARD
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
}`,Ah=`#define STANDARD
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
}`,gh=`#define TOON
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
}`,ph=`#define TOON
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
}`,Eh=`uniform float size;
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
}`,mh=`uniform vec3 diffuse;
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
}`,Bh=`#include <common>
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
}`,Ih=`uniform vec3 color;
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
}`,wh=`uniform float rotation;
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
}`,xh=`uniform vec3 diffuse;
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
}`,Ae={alphahash_fragment:Oa,alphahash_pars_fragment:Ya,alphamap_fragment:Va,alphamap_pars_fragment:Wa,alphatest_fragment:ja,alphatest_pars_fragment:Ka,aomap_fragment:Xa,aomap_pars_fragment:Za,batching_pars_vertex:qa,batching_vertex:$a,begin_vertex:ec,beginnormal_vertex:tc,bsdfs:ic,iridescence_fragment:nc,bumpmap_pars_fragment:sc,clipping_planes_fragment:rc,clipping_planes_pars_fragment:oc,clipping_planes_pars_vertex:ac,clipping_planes_vertex:cc,color_fragment:lc,color_pars_fragment:hc,color_pars_vertex:uc,color_vertex:fc,common:dc,cube_uv_reflection_fragment:Ac,defaultnormal_vertex:gc,displacementmap_pars_vertex:pc,displacementmap_vertex:Ec,emissivemap_fragment:mc,emissivemap_pars_fragment:Bc,colorspace_fragment:Ic,colorspace_pars_fragment:wc,envmap_fragment:xc,envmap_common_pars_fragment:Cc,envmap_pars_fragment:Mc,envmap_pars_vertex:Dc,envmap_physical_pars_fragment:_c,envmap_vertex:yc,fog_vertex:Hc,fog_pars_vertex:Sc,fog_fragment:vc,fog_pars_fragment:Rc,gradientmap_pars_fragment:Gc,lightmap_pars_fragment:Fc,lights_lambert_fragment:bc,lights_lambert_pars_fragment:Qc,lights_pars_begin:Tc,lights_toon_fragment:Uc,lights_toon_pars_fragment:Lc,lights_phong_fragment:Pc,lights_phong_pars_fragment:kc,lights_physical_fragment:zc,lights_physical_pars_fragment:Nc,lights_fragment_begin:Jc,lights_fragment_maps:Oc,lights_fragment_end:Yc,logdepthbuf_fragment:Vc,logdepthbuf_pars_fragment:Wc,logdepthbuf_pars_vertex:jc,logdepthbuf_vertex:Kc,map_fragment:Xc,map_pars_fragment:Zc,map_particle_fragment:qc,map_particle_pars_fragment:$c,metalnessmap_fragment:el,metalnessmap_pars_fragment:tl,morphinstance_vertex:il,morphcolor_vertex:nl,morphnormal_vertex:sl,morphtarget_pars_vertex:rl,morphtarget_vertex:ol,normal_fragment_begin:al,normal_fragment_maps:cl,normal_pars_fragment:ll,normal_pars_vertex:hl,normal_vertex:ul,normalmap_pars_fragment:fl,clearcoat_normal_fragment_begin:dl,clearcoat_normal_fragment_maps:Al,clearcoat_pars_fragment:gl,iridescence_pars_fragment:pl,opaque_fragment:El,packing:ml,premultiplied_alpha_fragment:Bl,project_vertex:Il,dithering_fragment:wl,dithering_pars_fragment:xl,roughnessmap_fragment:Cl,roughnessmap_pars_fragment:Ml,shadowmap_pars_fragment:Dl,shadowmap_pars_vertex:yl,shadowmap_vertex:Hl,shadowmask_pars_fragment:Sl,skinbase_vertex:vl,skinning_pars_vertex:Rl,skinning_vertex:Gl,skinnormal_vertex:Fl,specularmap_fragment:bl,specularmap_pars_fragment:Ql,tonemapping_fragment:Tl,tonemapping_pars_fragment:_l,transmission_fragment:Ul,transmission_pars_fragment:Ll,uv_pars_fragment:Pl,uv_pars_vertex:kl,uv_vertex:zl,worldpos_vertex:Nl,background_vert:Jl,background_frag:Ol,backgroundCube_vert:Yl,backgroundCube_frag:Vl,cube_vert:Wl,cube_frag:jl,depth_vert:Kl,depth_frag:Xl,distanceRGBA_vert:Zl,distanceRGBA_frag:ql,equirect_vert:$l,equirect_frag:eh,linedashed_vert:th,linedashed_frag:ih,meshbasic_vert:nh,meshbasic_frag:sh,meshlambert_vert:rh,meshlambert_frag:oh,meshmatcap_vert:ah,meshmatcap_frag:ch,meshnormal_vert:lh,meshnormal_frag:hh,meshphong_vert:uh,meshphong_frag:fh,meshphysical_vert:dh,meshphysical_frag:Ah,meshtoon_vert:gh,meshtoon_frag:ph,points_vert:Eh,points_frag:mh,shadow_vert:Bh,shadow_frag:Ih,sprite_vert:wh,sprite_frag:xh},W={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},Qo={basic:{uniforms:je([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:je([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new le(0)}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:je([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:je([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:je([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new le(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:je([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:je([W.points,W.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:je([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:je([W.common,W.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:je([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:je([W.sprite,W.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distanceRGBA:{uniforms:je([W.common,W.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distanceRGBA_vert,fragmentShader:Ae.distanceRGBA_frag},shadow:{uniforms:je([W.lights,W.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};Qo.physical={uniforms:je([Qo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};var ui=(1+Math.sqrt(5))/2,Fi=1/ui,Rp=[new B(-ui,Fi,0),new B(ui,Fi,0),new B(-Fi,0,ui),new B(Fi,0,ui),new B(0,ui,-Fi),new B(0,ui,Fi),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)];var Gp=new Float32Array(16),Fp=new Float32Array(9),bp=new Float32Array(4);var Qp={[Mr]:Dr,[yr]:vr,[Hr]:Rr,[en]:Sr,[Dr]:Mr,[vr]:yr,[Rr]:Hr,[Sr]:en};var un=new B;function at(h,e,t,i,n,s){let r=2*Math.PI*n/4,o=Math.max(s-2*n,0),a=Math.PI/4;un.copy(e),un[i]=0,un.normalize();let c=.5*r/(r+o),l=1-un.angleTo(h)/a;return Math.sign(un[t])===1?l*c:o/(r+o)+c+c*(1-l)}var bi=class h extends ci{constructor(e=1,t=1,i=1,n=2,s=.1){let r=n*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:n,radius:s},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new B,c=new B,l=new B(e,t,i).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,E=new B,I=.5/r;for(let w=0,D=0;w<u.length;w+=3,D+=2)switch(a.fromArray(u,w),c.copy(a),c.x-=Math.sign(c.x)*I,c.y-=Math.sign(c.y)*I,c.z-=Math.sign(c.z)*I,c.normalize(),u[w+0]=l.x*Math.sign(a.x)+c.x*s,u[w+1]=l.y*Math.sign(a.y)+c.y*s,u[w+2]=l.z*Math.sign(a.z)+c.z*s,f[w+0]=c.x,f[w+1]=c.y,f[w+2]=c.z,Math.floor(w/g)){case 0:E.set(1,0,0),d[D+0]=at(E,c,"z","y",s,i),d[D+1]=1-at(E,c,"y","z",s,t);break;case 1:E.set(-1,0,0),d[D+0]=1-at(E,c,"z","y",s,i),d[D+1]=1-at(E,c,"y","z",s,t);break;case 2:E.set(0,1,0),d[D+0]=1-at(E,c,"x","z",s,e),d[D+1]=at(E,c,"z","x",s,i);break;case 3:E.set(0,-1,0),d[D+0]=1-at(E,c,"x","z",s,e),d[D+1]=1-at(E,c,"z","x",s,i);break;case 4:E.set(0,0,1),d[D+0]=1-at(E,c,"x","y",s,e),d[D+1]=1-at(E,c,"y","x",s,t);break;case 5:E.set(0,0,-1),d[D+0]=at(E,c,"x","y",s,e),d[D+1]=1-at(E,c,"y","x",s,t);break}}static fromJSON(e){return new h(e.width,e.height,e.depth,e.segments,e.radius)}};var Ft={kt:"FQAUAAYAFQAGAAcAAQACAA0AAQANAAwAFAATAAUAFAAFAAYAEwASAAQAEwAEAAUACwAVAAcACwAHAAAAEgAWAAgAEgAIAAQAGwAKAAkAGwAJABcAFgAXAAkAFgAJAAgAEQALAAAAEQAAAAMAAwABAAwAAwAMABEAGQAqACsAGQArABoAJQAkABMAJQATABQAGgArACEAGgAhABAAJAAjABIAJAASABMAHAAmABUAHAAVAAsAIwAnABYAIwAWABIADgAPACAADgAgAB8ALAAbABcALAAXACgAJwAoABcAJwAXABYADwAQACEADwAhACAAdgd3BykAdgcpABgAIgAcAAsAIgALABEAEQAMAB0AEQAdACIAGAApACoAGAAqABkAJgAlABQAJgAUABUADAANAB4ADAAeAB0AKwA8ADIAKwAyACEANQA0ACMANQAjACQALQA3ACYALQAmABwANAA4ACcANAAnACMAHwAgADEAHwAxADAAPQAsACgAPQAoADkAOAA5ACgAOAAoACcAIAAhADIAIAAyADEAdwd4BzoAdwc6ACkAMwAtABwAMwAcACIAIgAdAC4AIgAuADMAKQA6ADsAKQA7ACoANwA2ACUANwAlACYAHQAeAC8AHQAvAC4AKgA7ADwAKgA8ACsANgA1ACQANgAkACUA0QOpAEIA0QNCALsD0AOJAEQA0ANEALoDhgCIAEMAhgBDAGYAkQWNBUoAkQVKAGcAlQWMBUkAlQVJAL0DlgWOBUsAlgVLALwD1AOuAEEA1ANBALgD1QOvAD8A1QM/ALkDsQC0AEAAsQBAAGUAYgRUBE8AYgRPAJcApABmAEMApABDAKsAZARVBE4AZAROAKIAlwVXBFUAlwVVAJAFgQBRAEcAgQBHAH4AsABTAD8AsAA/AK8AjwVQAEsAjwVLAI4FhwBSAEQAhwBEAIkAlwBPAD4AlwA+AJkAkAVVAEYAkAVGAIsFgwBGAFUAgwBVAIIA0gO7A0IA0gNCAKwA0wO6A0QA0wNEAKoAzwN6AMAAzwPAANgDdwB9AMQAdwDEAMMAXgRzAL8AXgS/AGoEygN8AMUAygPFANkDegB3AMMAegDDAMAAxQNvAFYAxQNWAMADYABkAFYAYABWAFgAcgBwAFkAcgBZAFoAWQRgAFgAWQRYAGkExANxAFwAxANcAMED3gBeAFsA3gBbAOcAdABuAFcAdABXAF0AcQB0AF0AcQBdAFwAXABdAF8AXABfAGIAXQBXAGkAXQBpAF8AqQCGAGYAqQBmAEIAjAWRBWcAjAVnAEkArgCxAGUArgBlAEEA4wDmAGoA4wBqAJYArABCAGYArABmAKQA2gDlAGsA2gBrAKUAlAXfAG0AlAVtAJIF5wBbAHUA5wB1AN0AwQNcAGIAwQNiAMMDaQRYAHMAaQRzAF4EWgBZAGMAWgBjAGEAWABWAG8AWABvAHMAwANWAGQAwANkAMID2wC+AHYA2wB2AOIAvwDFAHwAvwB8AHgA2APAAHEA2ANxAMQDagS/AHgAagR4AF8EwADDAHQAwAB0AHEAwQDCAHAAwQBwAHIAwwDEAG4AwwBuAHQA2QPFAG8A2QNvAMUD3QP4AHoA3QN6AM8D+QD3AH0A+QB9AHcA/QD2AJUA/QCVAOAAaACEAH8AaAB/AEgAVwRgBIIAVwSCAFUArQCBAH4ArQB+AKoAowCDAIIAowCCAKIAvgPGA4AAvgOAAE0AvwPHA34AvwN+AEcATQCAAIQATQCEAGgA3wDcAIUA3wCFAG0AoACfAJoAoACaAIsA9AD1AHsA9AB7AHkAzQOeAJwAzQOcAMgDeQT6AJMAeQSTAGMEvQCTAI8AvQCPALsAZQRhBIwAZQSMAKcA2QDhAIoA2QCKAKYAuQM/AJ4AuQOeAM0DmACgAIsAmACLAJsAzgOYAJsAzgObAMkDgACsAKQAgACkAIQAoQCNAJwAoQCcAJ4A4QDjAJYA4QCWAIoApwCMAJ0ApwCdAKgA3gP7AHwA3gN8AMoDxgPSA6wAxgOsAIAA+AD5AHcA+AB3AHoAiwCaAIgAiwCIAIYA1wDgAJUA1wCVALoAuANBAJgAuAOYAM4DZQBAAJ8AZQCfAKAAUwChAJ4AUwCeAD8AZwRjBJMAZwSTAL0A+gD7AI8A+gCPAJMAyAOcAIkAyAOJANADjACXAJkAjACZAJ0AYQRiBJcAYQSXAIwAQQBlAKAAQQCgAJgAUgCtAKoAUgCqAEQAYARkBKIAYASiAIIAhACkAKsAhACrAH8A5QDZAKYA5QCmAGsATgCnAKgATgCoAEUAxwPTA6oAxwOqAH4ARQCjAKIARQCiAE4A3ADaAKUA3AClAIUAVQRlBKcAVQSnAE4AyQObAKkAyQOpANEDmwCLAIYAmwCGAKkAjQCHAIkAjQCJAJwA1gO2AK4A1gOuANQD1wO3AK8A1wOvANUDuQC8ALQAuQC0ALEAuACwAK8AuACvALcAtgC5ALEAtgCxAK4ATwC1ALMATwCzAD4A5gDYALIA5gCyAGoAVARmBLUAVAS1AE8AtQC9ALsAtQC7ALMA2ADXALoA2AC6ALIAZgRnBL0AZgS9ALUAzAOOALYAzAO2ANYDywOQALcAywO3ANcDlACRALwAlAC8ALkAkgC4ALcAkgC3AJAAjgCUALkAjgC5ALYAeQB7AMIAeQDCAMEA3QB1AL4A3QC+ANsAcwBvAMUAcwDFAL8AlgBqAMYAlgDGANAApQBrAMcApQDHANIAkgVtAMkAkgXJAJMFdQDMANYAdQDWAL4AXgDLAMoAXgDKAFsAWwDKAMwAWwDMAHUAvgDWAM0AvgDNAHYAbQCFAM4AbQDOAMkA9gD8ANEA9gDRAJUApgCKAM8ApgDPANMAugCVANEAugDRANUAigCWANAAigDQAM8AhQClANIAhQDSAM4AawCmANMAawDTAMcAagCyANQAagDUAMYAsgC6ANUAsgDVANQAbwRtBNoAbwTaANwAmAVdBN8AmAXfAJQFXQRvBNwAXQTcAN8AawRyBOAAawTgANcAWATnAN0AWATdAHEEWwRsBNkAWwTZAOUAWgRuBNgAWgTYAOYAaATbAOIAaATiAHMEdARaBOYAdATmAOMAbQRbBOUAbQTlANoAdQR0BOMAdQTjAOEAcQTdANsAcQTbAGgEcATeAOcAcATnAFgEbgRrBNcAbgTXANgAegT9AOAAegTgAHIEbAR1BOEAbAThANkA8QDpAF4A8QBeAN4AYgBfAOgAYgDoAOwAywBeAOkAywDpAPAAwwNiAOwAwwPsANoD6gDuAGQA6gBkAGAAYQBjAO0AYQDtAOsAcARhAOsAcATrAHcEwgNkAO4AwgPuANsDdgTqAGAAdgRgAFkEXwBpAO8AXwDvAOgAdwTrAPMAdwTzAHgEdgR4BPMAdgTzAOoA6gDzAPIA6gDyAO4A8wDrAO0A8wDtAPIA3APaA+wA3APsAOgA3APbA+4A3APuAPIAywORAPgAywP4AN0DlACOAPcAlAD3APkA4gB2APYA4gD2AP0AkgCQAPUAkgD1APQAXwR4APoAXwT6AHkEzAOPAPsAzAP7AN4DkQCUAPkAkQD5APgAeAB8APsAeAD7APoAdgDNAPwAdgD8APYAcwTiAP0AcwT9AHoE+ANpAQIB+AMCAeID9wNJAQQB9wMEAeEDRgFIAQMBRgEDASYBmgW8BQoBmgUKAScBngW9BQkBngUJAeQDnQW7BQsBnQULAeMD+wNuAQEB+wMBAd8D/ANvAf8A/AP/AOADcQF0AQABcQEAASUBiQR7BA8BiQQPAVcBZAEmAQMBZAEDAWsBiwR8BA4BiwQOAWIBpAV+BBUBpAUVAZsFQQERAQcBQQEHAT4BcAETAf8AcAH/AG8BnAUQAQsBnAULAbsFRwESAQQBRwEEAUkBVwEPAf4AVwH+AFkBmwUVAQYBmwUGAb4FQwEGARUBQwEVAUIB+QPiAwIB+QMCAWwB+gPhAwQB+gMEAWoB9gM6AYAB9gOAAf8DNwE9AYQBNwGEAYMBhQQzAX8BhQR/AZEE8QM8AYUB8QOFAQAEOgE3AYMBOgGDAYAB7AMvARYB7AMWAecDIAEkARYBIAEWARgBMgEwARkBMgEZARoBgAQgARgBgAQYAZAE6wMxARwB6wMcAegDngEeARsBngEbAacBNAEuARcBNAEXAR0BMQE0AR0BMQEdARwBHAEdAR8BHAEfASIBHQEXASkBHQEpAR8BaQFGASYBaQEmAQIBvQWaBScBvQUnAQkBbgFxASUBbgElAQEBowGmASoBowEqAVYBbAECASYBbAEmAWQBmgGlASsBmgErAWUBnwWfAS0BnwUtAZkFpwEbATUBpwE1AZ0B6AMcASIB6AMiAeoDkAQYATMBkAQzAYUEGgEZASMBGgEjASEBGAEWAS8BGAEvATMB5wMWASQB5wMkAekDmwF+ATYBmwE2AaIBfwGFATwBfwE8ATgB/wOAATEB/wMxAesDkQR/ATgBkQQ4AYYEgAGDATQBgAE0ATEBgQGCATABgQEwATIBgwGEAS4BgwEuATQBAASFAS8BAAQvAewDBAS4AToBBAQ6AfYDuQG3AT0BuQE9ATcBvQG2AVUBvQFVAaABKAFEAT8BKAE/AQgBfgSHBEIBfgRCARUBbQFBAT4BbQE+AWoBYwFDAUIBYwFCAWIB5QPtA0AB5QNAAQ0B5gPuAz4B5gM+AQcBDQFAAUQBDQFEASgBnwGcAUUBnwFFAS0BYAFfAVoBYAFaAUsBtAG1ATsBtAE7ATkB9ANeAVwB9ANcAe8DoAS6AVMBoARTAYoEfQFTAU8BfQFPAXsBjASIBEwBjARMAWcBmQGhAUoBmQFKAWYB4AP/AF4B4ANeAfQDWAFgAUsBWAFLAVsB9QNYAVsB9QNbAfADQAFsAWQBQAFkAUQBYQFNAVwBYQFcAV4BoQGjAVYBoQFWAUoBZwFMAV0BZwFdAWgBBQS7ATwBBQQ8AfED7QP5A2wB7QNsAUABuAG5ATcBuAE3AToBSwFaAUgBSwFIAUYBlwGgAVUBlwFVAXoB3wMBAVgB3wNYAfUDJQEAAV8BJQFfAWABEwFhAV4BEwFeAf8AjgSKBFMBjgRTAX0BugG7AU8BugFPAVMB7wNcAUkB7wNJAfcDTAFXAVkBTAFZAV0BiASJBFcBiARXAUwBAQElAWABAQFgAVgBEgFtAWoBEgFqAQQBhwSLBGIBhwRiAUIBRAFkAWsBRAFrAT8BpQGZAWYBpQFmASsBDgFnAWgBDgFoAQUB7gP6A2oB7gNqAT4BBQFjAWIBBQFiAQ4BnAGaAWUBnAFlAUUBfASMBGcBfARnAQ4B8ANbAWkB8ANpAfgDWwFLAUYBWwFGAWkBTQFHAUkBTQFJAVwB/QN2AW4B/QNuAfsD/gN3AW8B/gNvAfwDeQF8AXQBeQF0AXEBeAFwAW8BeAFvAXcBdgF5AXEBdgFxAW4BDwF1AXMBDwFzAf4ApgGYAXIBpgFyASoBewSNBHUBewR1AQ8BdQF9AXsBdQF7AXMBmAGXAXoBmAF6AXIBjQSOBH0BjQR9AXUB8wNOAXYB8wN2Af0D8gNQAXcB8gN3Af4DVAFRAXwBVAF8AXkBUgF4AXcBUgF3AVABTgFUAXkBTgF5AXYBOQE7AYIBOQGCAYEBnQE1AX4BnQF+AZsBMwEvAYUBMwGFAX8BVgEqAYYBVgGGAZABZQErAYcBZQGHAZIBmQUtAYkBmQWJAaAFNQGMAZYBNQGWAX4BHgGLAYoBHgGKARsBGwGKAYwBGwGMATUBfgGWAY0BfgGNATYBLQFFAY4BLQGOAYkBtgG8AZEBtgGRAVUBZgFKAY8BZgGPAZMBegFVAZEBegGRAZUBSgFWAZABSgGQAY8BRQFlAZIBRQGSAY4BKwFmAZMBKwGTAYcBKgFyAZQBKgGUAYYBcgF6AZUBcgGVAZQBlgSUBJoBlgSaAZwBowWEBJ8BowWfAZ8FhASWBJwBhAScAZ8BkgSZBKABkgSgAZcBfwSnAZ0BfwSdAZgEggSTBJkBggSZAaUBgQSVBJgBgQSYAaYBjwSbAaIBjwSiAZoEmwSBBKYBmwSmAaMBlASCBKUBlASlAZoBnASbBKMBnASjAaEBmASdAZsBmASbAY8ElwSeAacBlwSnAX8ElQSSBJcBlQSXAZgBoQS9AaABoQSgAZkEkwScBKEBkwShAZkBsQGpAR4BsQEeAZ4BIgEfAagBIgGoAawBiwEeAakBiwGpAbAB6gMiAawB6gOsAQEEqgGuASQBqgEkASABIQEjAa0BIQGtAasBlwQhAasBlwSrAZ4E6QMkAa4B6QOuAQIEnQSqASABnQQgAYAEHwEpAa8BHwGvAagBngSrAbMBngSzAZ8EnQSfBLMBnQSzAaoBqgGzAbIBqgGyAa4BswGrAa0BswGtAbIBAwQBBKwBAwSsAagBAwQCBK4BAwSuAbIB8gNRAbgB8gO4AQQEVAFOAbcBVAG3AbkBogE2AbYBogG2Ab0BUgFQAbUBUgG1AbQBhgQ4AboBhgS6AaAE8wNPAbsB8wO7AQUEUQFUAbkBUQG5AbgBOAE8AbsBOAG7AboBNgGNAbwBNgG8AbYBmgSiAb0BmgS9AaEEHwQpAsIBHwTCAQkEHgQJAsQBHgTEAQgEBgIIAsMBBgLDAeYBsQWzBcoBsQXKAecBrQWqBckBrQXJAQsErgW0BcsBrgXLAQoEIgQuAsEBIgTBAQYEIwQvAr8BIwS/AQcEMQI0AsABMQLAAeUBsASiBM8BsATPARcCJALmAcMBJALDASsCsgSjBM4BsgTOASICpQWlBNUBpQXVAagFAQLRAccBAQLHAf4BMALTAb8BMAK/AS8CpwXQAcsBpwXLAbQFBwLSAcQBBwLEAQkCFwLPAb4BFwK+ARkCqAXVAcYBqAXGAakFAwLGAdUBAwLVAQICIAQJBMIBIATCASwCIQQIBMQBIQTEASoCHQT6AUACHQRAAiYE9wH9AUQC9wFEAkMCrATzAT8CrAQ/ArgEGAT8AUUCGARFAicE+gH3AUMC+gFDAkACEwTvAdYBEwTWAQ4E4AHkAdYB4AHWAdgB8gHwAdkB8gHZAdoBpwTgAdgBpwTYAbcEEgTxAdwBEgTcAQ8EXgLeAdsBXgLbAWcC9AHuAdcB9AHXAd0B8QH0Ad0B8QHdAdwB3AHdAd8B3AHfAeIB3QHXAekB3QHpAd8BKQIGAuYBKQLmAcIBqgWxBecBqgXnAckBLgIxAuUBLgLlAcEBYwJmAuoBYwLqARYCLALCAeYBLALmASQCWgJlAusBWgLrASUCrAVfAu0BrAXtAbIFZwLbAfUBZwL1AV0CDwTcAeIBDwTiAREEtwTYAfMBtwTzAawE2gHZAeMB2gHjAeEB2AHWAe8B2AHvAfMBDgTWAeQBDgTkARAEWwI+AvYBWwL2AWICPwJFAvwBPwL8AfgBJgRAAvEBJgTxARIEuAQ/AvgBuAT4Aa0EQAJDAvQBQAL0AfEBQQJCAvABQQLwAfIBQwJEAu4BQwLuAfQBJwRFAu8BJwTvARMEKwR4AvoBKwT6AR0EeQJ3Av0BeQL9AfcBfQJ2AhUCfQIVAmAC6AEEAv8B6AH/AcgBpQSuBAICpQQCAtUBLQIBAv4BLQL+ASoCIwIDAgICIwICAiICDAQUBAACDAQAAs0BDQQVBP4BDQT+AccBzQEAAgQCzQEEAugBXwJcAgUCXwIFAu0BIAIfAhoCIAIaAgsCdAJ1AvsBdAL7AfkBGwQeAhwCGwQcAhYExwR6AhMCxwQTArEEPQITAg8CPQIPAjsCswSvBAwCswQMAicCWQJhAgoCWQIKAiYCBwS/AR4CBwQeAhsEGAIgAgsCGAILAhsCHAQYAhsCHAQbAhcEAAIsAiQCAAIkAgQCIQINAhwCIQIcAh4CYQJjAhYCYQIWAgoCJwIMAh0CJwIdAigCLAR7AvwBLAT8ARgEFAQgBCwCFAQsAgACeAJ5AvcBeAL3AfoBCwIaAggCCwIIAgYCVwJgAhUCVwIVAjoCBgTBARgCBgQYAhwE5QHAAR8C5QEfAiAC0wEhAh4C0wEeAr8BtQSxBBMCtQQTAj0CegJ7Ag8CegIPAhMCFgQcAgkCFgQJAh4EDAIXAhkCDAIZAh0CrwSwBBcCrwQXAgwCwQHlASACwQEgAhgC0gEtAioC0gEqAsQBrgSyBCICrgQiAgICBAIkAisCBAIrAv8BZQJZAiYCZQImAusBzgEnAigCzgEoAsUBFQQhBCoCFQQqAv4BxQEjAiICxQEiAs4BXAJaAiUCXAIlAgUCowSzBCcCowQnAs4BFwQbAikCFwQpAh8EGwILAgYCGwIGAikCDQIHAgkCDQIJAhwCJAQ2Ai4CJAQuAiIEJQQ3Ai8CJQQvAiMEOQI8AjQCOQI0AjECOAIwAi8COAIvAjcCNgI5AjECNgIxAi4CzwE1AjMCzwEzAr4BZgJYAjICZgIyAuoBogS0BDUCogQ1As8BNQI9AjsCNQI7AjMCWAJXAjoCWAI6AjICtAS1BD0CtAQ9AjUCGgQOAjYCGgQ2AiQEGQQQAjcCGQQ3AiUEFAIRAjwCFAI8AjkCEgI4AjcCEgI3AhACDgIUAjkCDgI5AjYC+QH7AUIC+QFCAkECXQL1AT4CXQI+AlsC8wHvAUUC8wFFAj8CFgLqAUYCFgJGAlACJQLrAUcCJQJHAlICsgXtAUkCsgVJAqsF9QFMAlYC9QFWAj4C3gFLAkoC3gFKAtsB2wFKAkwC2wFMAvUBPgJWAk0CPgJNAvYB7QEFAk4C7QFOAkkCdgJ8AlECdgJRAhUCJgIKAk8CJgJPAlMCOgIVAlECOgJRAlUCCgIWAlACCgJQAk8CBQIlAlICBQJSAk4C6wEmAlMC6wFTAkcC6gEyAlQC6gFUAkYCMgI6AlUCMgJVAlQCvQS7BFoCvQRaAlwCpgWrBF8CpgVfAqwFqwS9BFwCqwRcAl8CuQTABGACuQRgAlcCpgRnAl0CpgRdAr8EqQS6BFkCqQRZAmUCqAS8BFgCqARYAmYCtgRbAmICtgRiAsEEwgSoBGYCwgRmAmMCuwSpBGUCuwRlAloCwwTCBGMCwwRjAmECvwRdAlsCvwRbArYEvgReAmcCvgRnAqYEvAS5BFcCvARXAlgCyAR9AmACyARgAsAEugTDBGECugRhAlkCcQJpAt4BcQLeAV4C4gHfAWgC4gFoAmwCSwLeAWkCSwJpAnACEQTiAWwCEQRsAigEagJuAuQBagLkAeAB4QHjAW0C4QFtAmsCvgThAWsCvgRrAsUEEATkAW4CEARuAikExARqAuABxATgAacE3wHpAW8C3wFvAmgCxQRrAnMCxQRzAsYExATGBHMCxARzAmoCagJzAnICagJyAm4CcwJrAm0CcwJtAnICKgQoBGwCKgRsAmgCKgQpBG4CKgRuAnICGQQRAngCGQR4AisEFAIOAncCFAJ3AnkCYgL2AXYCYgJ2An0CEgIQAnUCEgJ1AnQCrQT4AXoCrQR6AscEGgQPAnsCGgR7AiwEEQIUAnkCEQJ5AngC+AH8AXsC+AF7AnoC9gFNAnwC9gF8AnYCwQRiAn0CwQR9AsgERgTpAoICRgSCAjAERQTJAoQCRQSEAi8ExgLIAoMCxgKDAqYCuAWiBYoCuAWKAqcCugWvBYkCugWJAjIEuQWhBYsCuQWLAjEESQTuAoECSQSBAi0ESgTvAn8CSgR/Ai4E8QL0AoAC8QKAAqUC1wTJBI8C1wSPAtcC5AKmAoMC5AKDAusC2QTKBI4C2QSOAuICtgXMBJUCtgWVAsAFwQKRAocCwQKHAr4C8AKTAn8C8AJ/Au8CvwWQAosCvwWLAqEFxwKSAoQCxwKEAskC1wKPAn4C1wJ+AtkCwAWVAoYCwAWGArAFwwKGApUCwwKVAsICRwQwBIICRwSCAuwCSAQvBIQCSASEAuoCRAS6AgADRAQAA00EtwK9AgQDtwIEAwMD0wSzAv8C0wT/At8EPwS8AgUDPwQFA04EugK3AgMDugIDAwADOgSvApYCOgSWAjUEoAKkApYCoAKWApgCsgKwApkCsgKZApoCzgSgApgCzgSYAt4EOQSxApwCOQScAjYEHgOeApsCHgObAicDtAKuApcCtAKXAp0CsQK0Ap0CsQKdApwCnAKdAp8CnAKfAqICnQKXAqkCnQKpAp8C6QLGAqYC6QKmAoICrwW4BacCrwWnAokC7gLxAqUC7gKlAoECIwMmA6oCIwOqAtYC7AKCAqYC7AKmAuQCGgMlA6sCGgOrAuUCwQUfA60CwQWtArcFJwObArUCJwO1Ah0DNgScAqICNgSiAjgE3gSYArMC3gSzAtMEmgKZAqMCmgKjAqECmAKWAq8CmAKvArMCNQSWAqQCNQSkAjcEGwP+ArYCGwO2AiID/wIFA7wC/wK8ArgCTQQAA7ECTQSxAjkE3wT/ArgC3wS4AtQEAAMDA7QCAAO0ArECAQMCA7ACAQOwArICAwMEA64CAwOuArQCTgQFA68CTgSvAjoEUgQ4A7oCUgS6AkQEOQM3A70COQO9ArcCPQM2A9UCPQPVAiADqALEAr8CqAK/AogCzATVBMICzATCApUC7QLBAr4C7QK+AuoC4wLDAsIC4wLCAuICMwQ7BMACMwTAAo0CNAQ8BL4CNAS+AocCjQLAAsQCjQLEAqgCHwMcA8UCHwPFAq0C4ALfAtoC4ALaAssCNAM1A7sCNAO7ArkCQgTeAtwCQgTcAj0E7gQ6A9MC7gTTAtgE/QLTAs8C/QLPAvsC2gTWBMwC2gTMAucCGQMhA8oCGQPKAuYCLgR/At4CLgTeAkIE2ALgAssC2ALLAtsCQwTYAtsCQwTbAj4EwALsAuQCwALkAsQC4QLNAtwC4QLcAt4CIQMjA9YCIQPWAsoC5wLMAt0C5wLdAugCUwQ7A7wCUwS8Aj8EOwRHBOwCOwTsAsACOAM5A7cCOAO3AroCywLaAsgCywLIAsYCFwMgA9UCFwPVAvoCLQSBAtgCLQTYAkMEpQKAAt8CpQLfAuACkwLhAt4CkwLeAn8C3ATYBNMC3ATTAv0COgM7A88COgPPAtMCPQTcAskCPQTJAkUEzALXAtkCzALZAt0C1gTXBNcC1gTXAswCgQKlAuACgQLgAtgCkgLtAuoCkgLqAoQC1QTZBOIC1QTiAsICxALkAusCxALrAr8CJQMZA+YCJQPmAqsCjgLnAugCjgLoAoUCPARIBOoCPATqAr4ChQLjAuIChQLiAo4CHAMaA+UCHAPlAsUCygTaBOcCygTnAo4CPgTbAukCPgTpAkYE2wLLAsYC2wLGAukCzQLHAskCzQLJAtwCSwT2Au4CSwTuAkkETAT3Au8CTATvAkoE+QL8AvQC+QL0AvEC+ALwAu8C+ALvAvcC9gL5AvEC9gLxAu4CjwL1AvMCjwLzAn4CJgMYA/ICJgPyAqoCyQTbBPUCyQT1Ao8C9QL9AvsC9QL7AvMCGAMXA/oCGAP6AvIC2wTcBP0C2wT9AvUCQQTOAvYCQQT2AksEQATQAvcCQAT3AkwE1ALRAvwC1AL8AvkC0gL4AvcC0gL3AtACzgLUAvkCzgL5AvYCuQK7AgIDuQICAwEDHQO1Av4CHQP+AhsDswKvAgUDswIFA/8C1gKqAgYD1gIGAxAD5QKrAgcD5QIHAxIDtwWtAgkDtwUJA8IFtQIMAxYDtQIWA/4CngILAwoDngIKA5sCmwIKAwwDmwIMA7UC/gIWAw0D/gINA7YCrQLFAg4DrQIOAwkDNgM8AxEDNgMRA9UC5gLKAg8D5gIPAxMD+gLVAhED+gIRAxUDygLWAhADygIQAw8DxQLlAhIDxQISAw4DqwLmAhMDqwITAwcDqgLyAhQDqgIUAwYD8gL6AhUD8gIVAxQD5ATiBBoD5AQaAxwDtQXSBB8DtQUfA8EF0gTkBBwD0gQcAx8D4ATnBCAD4AQgAxcDzQQnAx0DzQQdA+YE0AThBBkD0AQZAyUDzwTjBBgDzwQYAyYD3QQbAyID3QQiA+gE6QTPBCYD6QQmAyMD4gTQBCUD4gQlAxoD6gTpBCMD6gQjAyED5gQdAxsD5gQbA90E5QQeAycD5QQnA80E4wTgBBcD4wQXAxgD7wQ9AyAD7wQgA+cE4QTqBCED4QQhAxkDMQMpA54CMQOeAh4DogKfAigDogIoAywDCwOeAikDCwMpAzADOASiAiwDOAQsA08EKgMuA6QCKgOkAqACoQKjAi0DoQItAysD5QShAisD5QQrA+wENwSkAi4DNwQuA1AE6wQqA6AC6wSgAs4EnwKpAi8DnwIvAygD7AQrAzMD7AQzA+0E6wTtBDMD6wQzAyoDKgMzAzIDKgMyAy4DMwMrAy0DMwMtAzIDUQRPBCwDUQQsAygDUQRQBC4DUQQuAzIDQATRAjgDQAQ4A1IE1ALOAjcD1AI3AzkDIgO2AjYDIgM2Az0D0gLQAjUD0gI1AzQD1AS4AjoD1AQ6A+4EQQTPAjsDQQQ7A1ME0QLUAjkD0QI5AzgDuAK8AjsDuAI7AzoDtgINAzwDtgI8AzYD6AQiAz0D6AQ9A+8EewN2A0EDewNBAz4DfAN3Az8DfAM/A0ADeQN8A0ADeQNAA1MDkwOOA0IDkwNCA28DeANDAz8DeAM/A3cDbwNCAz4DbwM+A3EDYwNiA4gDYwOIA4oDXwNlA4wDXwOMA4sDkQNbA4cDkQOHA5cDZQNkA40DZQONA4wDYgNfA4sDYgOLA4gDVgNXA0QDVgNEA0UDTgNSA0QDTgNEA0YDWgNYA0cDWgNHA0gDkANOA0YDkANGA48DWANZA0oDWANKA0cDnANMA0kDnANJA6EDXANWA0UDXANFA0sDWQNcA0sDWQNLA0oDSgNLA00DSgNNA1ADSwNFA1QDSwNUA00DdgN5A1MDdgNTA0EDnwOgA1UDnwNVA24DoQNJA10DoQNdA5sDRwNKA1ADRwNQA1EDjwNGA1sDjwNbA5EDSANHA1EDSANRA08DRgNEA1cDRgNXA1sDRQNEA1IDRQNSA1QDmgOGA14DmgNeA54DhwONA2QDhwNkA2ADigOIA1kDigNZA1gDlwOHA2ADlwNgA5IDiAOLA1wDiANcA1kDiQOKA1gDiQNYA1oDiwOMA1YDiwNWA1wDjAONA1cDjANXA1YDrwOyA2IDrwNiA2MDswOxA2UDswNlA18DtwOwA20DtwNtA50DrgOvA2MDrgNjA2EDtgO0A2sDtgNrA5QDhQNrA2cDhQNnA4MDQAM/A3IDQANyA3MDsQO1A2QDsQNkA2UDsgOzA18DsgNfA2IDmAOdA20DmANtA4IDPgNBA3ADPgNwA3EDUwNAA3MDUwNzA3QDQwN1A3IDQwNyAz8DlgOUA2sDlgNrA4UDtAO1A2cDtANnA2sDQQNTA3QDQQN0A3ADgwN+A3YDgwN2A3sDhAN/A3cDhAN3A3wDgQOEA3wDgQN8A3kDgAN4A3cDgAN3A38DfgOBA3kDfgN5A3YDQgN9A3sDQgN7Az4DoAOZA3oDoAN6A1UDjgOVA30DjgN9A0IDfQOFA4MDfQODA3sDmQOYA4IDmQOCA3oDlQOWA4UDlQOFA30DZwNmA34DZwN+A4MDaQNoA38DaQN/A4QDbANpA4QDbAOEA4EDagOAA38DagN/A2gDZgNsA4EDZgOBA34DYQNjA4oDYQOKA4kDmwNdA4YDmwOGA5oDWwNXA40DWwONA4cDbgNVA44DbgOOA5MDXQORA5cDXQOXA4YDTAOQA48DTAOPA0kDSQOPA5EDSQORA10DhgOXA5IDhgOSA14DsAO2A5QDsAOUA20DggNtA5QDggOUA5YDVQN6A5UDVQOVA44DegOCA5YDegOWA5UDgANqA50DgAOdA5gDSAOhA5sDSAObA1oDQwN4A5kDQwOZA6ADiQOaA54DiQOeA2EDdQNDA6ADdQOgA58DWgObA5oDWgOaA4kDTwOcA6EDTwOhA0gDeAOAA5gDeAOYA5kDrgO3A50DrgOdA2oDqwOjA0wDqwNMA5wDUANNA6IDUAOiA6YDkANMA6MDkAOjA6oDUQNQA6YDUQOmA6cDpAOoA1IDpANSA04DTwNRA6cDTwOnA6UDnANPA6UDnAOlA6sDVANSA6gDVAOoA6kDqgOkA04DqgNOA5ADTQNUA6kDTQOpA6IDqwOlA60DqwOtA6MDqgOjA60DqgOtA6QDpAOtA6wDpAOsA6gDrQOlA6cDrQOnA6wDrAOnA6YDrAOmA6IDogOpA6gDogOoA6wDaANpA7IDaAOyA68DbANmA7EDbAOxA7MDngNeA7ADngOwA7cDagNoA68DagOvA64DkgNgA7QDkgO0A7YDZgNnA7UDZgO1A7EDaQNsA7MDaQOzA7IDYANkA7UDYAO1A7QDXgOSA7YDXgO2A7ADYQOeA7cDYQO3A64DqADRA7sDqAC7A0UAiADQA7oDiAC6A0MAiwWVBb0DiwW9A0wAjQWWBbwDjQW8A0oAswDUA7gDswC4Az4AtADVA7kDtAC5A0AAowBFALsDowC7A9IDqwBDALoDqwC6A9MDewDPA9gDewDYA8IAfQDKA9kDfQDZA8QAbgDFA8ADbgDAA1cAcADEA8EDcADBA1kAWQDBA8MDWQDDA2MAVwDAA8IDVwDCA2kAwgDYA8QDwgDEA3AAxADZA8UDxADFA24A9QDdA88D9QDPA3sARgCDAMYDRgDGA74DSAB/AMcDSADHA78DnwDNA8gDnwDIA5oAQAC5A80DQADNA58AmQDOA8kDmQDJA50A9wDeA8oD9wDKA30AgwCjANIDgwDSA8YDPgC4A84DPgDOA5kAmgDIA9ADmgDQA4gAfwCrANMDfwDTA8cDnQDJA9EDnQDRA6gAuwDWA9QDuwDUA7MAvADXA9UDvADVA7QAjwDMA9YDjwDWA7sAkQDLA9cDkQDXA7wAYwDDA9oDYwDaA+0AaQDCA9sDaQDbA+8A8gDtANoD8gDaA9wD6ADvANsD6ADbA9wDkADLA90DkADdA/UAjgDMA94DjgDeA/cAaAH4A+IDaAHiAwUBSAH3A+EDSAHhAwMBvgWeBeQDvgXkAwwBvAWdBeMDvAXjAwoBcwH7A98DcwHfA/4AdAH8A+ADdAHgAwABYwEFAeIDYwHiA/kDawEDAeEDawHhA/oDOwH2A/8DOwH/A4IBPQHxAwAEPQEABIQBLgHsA+cDLgHnAxcBMAHrA+gDMAHoAxkBGQHoA+oDGQHqAyMBFwHnA+kDFwHpAykBggH/A+sDggHrAzABhAEABOwDhAHsAy4BtQEEBPYDtQH2AzsBBgFDAe0DBgHtA+UDCAE/Ae4DCAHuA+YDXwH0A+8DXwHvA1oBAAHgA/QDAAH0A18BWQH1A/ADWQHwA10BtwEFBPEDtwHxAz0BQwFjAfkDQwH5A+0D/gDfA/UD/gD1A1kBWgHvA/cDWgH3A0gBPwFrAfoDPwH6A+4DXQHwA/gDXQH4A2gBewH9A/sDewH7A3MBfAH+A/wDfAH8A3QBTwHzA/0DTwH9A3sBUQHyA/4DUQH+A3wBIwHqAwEEIwEBBK0BKQHpAwIEKQECBK8BsgGtAQEEsgEBBAMEqAGvAQIEqAECBAMEUAHyAwQEUAEEBLUBTgHzAwUETgEFBLcBKAIfBAkEKAIJBMUBCAIeBAgECAIIBMMBqQWtBQsEqQULBMwBswWuBQoEswUKBMoBMwIiBAYEMwIGBL4BNAIjBAcENAIHBMABIwLFAQkEIwIJBCAEKwLDAQgEKwIIBCEE+wEdBCYE+wEmBEIC/QEYBCcE/QEnBEQC7gETBA4E7gEOBNcB8AESBA8E8AEPBNkB2QEPBBEE2QERBOMB1wEOBBAE1wEQBOkBQgImBBIEQgISBPABRAInBBMERAITBO4BdQIrBB0EdQIdBPsBxgEDAhQExgEUBAwEyAH/ARUEyAEVBA0EHwIbBBYEHwIWBBoCwAEHBBsEwAEbBB8CGQIcBBcEGQIXBB0CdwIsBBgEdwIYBP0BAwIjAiAEAwIgBBQEvgEGBBwEvgEcBBkCGgIWBB4EGgIeBAgC/wErAiEE/wEhBBUEHQIXBB8EHQIfBCgCOwIkBCIEOwIiBDMCPAIlBCMEPAIjBDQCDwIaBCQEDwIkBDsCEQIZBCUEEQIlBDwC4wERBCgE4wEoBG0C6QEQBCkE6QEpBG8CcgJtAigEcgIoBCoEaAJvAikEaAIpBCoEEAIZBCsEEAIrBHUCDgIaBCwEDgIsBHcC6AJGBDAE6AIwBIUCyAJFBC8EyAIvBIMCsAW6BTIEsAUyBIwCogW5BTEEogUxBIoC8wJJBC0E8wItBH4C9AJKBC4E9AIuBIAC4wKFAjAE4wIwBEcE6wKDAi8E6wIvBEgEuwJEBE0EuwJNBAIDvQI/BE4EvQJOBAQDrgI6BDUErgI1BJcCsAI5BDYEsAI2BJkCmQI2BDgEmQI4BKMClwI1BDcElwI3BKkCAgNNBDkEAgM5BLACBANOBDoEBAM6BK4CNQNSBEQENQNEBLsChgLDAjsEhgI7BDMEiAK/AjwEiAI8BDQE3wJCBD0E3wI9BNoCgAIuBEIEgAJCBN8C2QJDBD4E2QI+BN0CNwNTBD8ENwM/BL0CwwLjAkcEwwJHBDsEfgItBEMEfgJDBNkC2gI9BEUE2gJFBMgCvwLrAkgEvwJIBDwE3QI+BEYE3QJGBOgC+wJLBEkE+wJJBPMC/AJMBEoE/AJKBPQCzwJBBEsEzwJLBPsC0QJABEwE0QJMBPwCowI4BE8EowJPBC0DqQI3BFAEqQJQBC8DMgMtA08EMgNPBFEEKAMvA1AEKANQBFEE0AJABFIE0AJSBDUDzgJBBFMEzgJTBDcD0ADGAFQE0ABUBGIE0gDHAFUE0gBVBGQEkwXJAFcEkwVXBJcFzABeBGoEzABqBNYAywBZBGkEywBpBMoAygBpBF4EygBeBMwA1gBqBF8E1gBfBM0AyQDOAGAEyQBgBFcE/AB5BGME/ABjBNEA0wDPAGEE0wBhBGUE1QDRAGME1QBjBGcEzwDQAGIEzwBiBGEEzgDSAGQEzgBkBGAExwDTAGUExwBlBFUExgDUAGYExgBmBFQE1ADVAGcE1ABnBGYEgQCtAG0EgQBtBG8EjwVRAF0EjwVdBJgFUQCBAG8EUQBvBF0EuACSAHIEuAByBGsEWgBYBHEEWgBxBHIAUgCHAGwEUgBsBFsEUwCwAG4EUwBuBFoEwQBoBHMEwQBzBHkAoQBTAFoEoQBaBHQErQBSAFsErQBbBG0EjQChAHQEjQB0BHUEcgBxBGgEcgBoBMEAYQBwBFgEYQBYBFoAsAC4AGsEsABrBG4E9AB6BHIE9AByBJIAhwCNAHUEhwB1BGwE3gBwBHcE3gB3BPEA8AB2BFkE8ABZBMsA8QB3BHgE8QB4BOkA8ADpAHgE8AB4BHYEzQBfBHkEzQB5BPwAeQBzBHoEeQB6BPQAkAGGAXsEkAF7BIkEkgGHAXwEkgF8BIsEoAWJAX4EoAV+BKQFjAGFBJEEjAGRBJYBiwGABJAEiwGQBIoBigGQBIUEigGFBIwBlgGRBIYElgGGBI0BiQGOAYcEiQGHBH4EvAGgBIoEvAGKBJEBkwGPAYgEkwGIBIwElQGRAYoElQGKBI4EjwGQAYkEjwGJBIgEjgGSAYsEjgGLBIcEhwGTAYwEhwGMBHwEhgGUAY0EhgGNBHsElAGVAY4ElAGOBI0EQQFtAZQEQQGUBJYEnAURAYQEnAWEBKMFEQFBAZYEEQGWBIQEeAFSAZkEeAGZBJIEGgF/BJgEGgGYBDIBEgFHAZMEEgGTBIIEEwFwAZUEEwGVBIEEgQGPBJoEgQGaBDkBYQETAYEEYQGBBJsEbQESAYIEbQGCBJQETQFhAZsETQGbBJwEMgGYBI8EMgGPBIEBIQGXBH8EIQF/BBoBcAF4AZIEcAGSBJUEtAGhBJkEtAGZBFIBRwFNAZwERwGcBJMEngGXBJ4EngGeBLEBsAGdBIAEsAGABIsBsQGeBJ8EsQGfBKkBsAGpAZ8EsAGfBJ0EjQGGBKAEjQGgBLwBOQGaBKEEOQGhBLQBUAJGAqIEUAKiBLAEUgJHAqMEUgKjBLIEqwVJAqUEqwWlBKUFTAKsBLgETAK4BFYCSwKnBLcESwK3BEoCSgK3BKwESgKsBEwCVgK4BK0EVgKtBE0CSQJOAq4ESQKuBKUEfALHBLEEfAKxBFECUwJPAq8EUwKvBLMEVQJRArEEVQKxBLUETwJQArAETwKwBK8ETgJSArIETgKyBK4ERwJTArMERwKzBKMERgJUArQERgK0BKIEVAJVArUEVAK1BLQEAQItArsEAQK7BL0EpwXRAasEpwWrBKYF0QEBAr0E0QG9BKsEOAISAsAEOALABLkE2gGmBL8E2gG/BPIB0gEHAroE0gG6BKkE0wEwArwE0wG8BKgEQQK2BMEEQQLBBPkBIQLTAagEIQKoBMIELQLSAakELQKpBLsEDQIhAsIEDQLCBMME8gG/BLYE8gG2BEEC4QG+BKYE4QGmBNoBMAI4ArkEMAK5BLwEdALIBMAEdALABBICBwINAsMEBwLDBLoEXgK+BMUEXgLFBHECcALEBKcEcAKnBEsCcQLFBMYEcQLGBGkCcAJpAsYEcALGBMQETQKtBMcETQLHBHwC+QHBBMgE+QHIBHQCEAMGA8kEEAPJBNcEEgMHA8oEEgPKBNkEwgUJA8wEwgXMBLYFDAPTBN8EDAPfBBYDCwPOBN4ECwPeBAoDCgPeBNMECgPTBAwDFgPfBNQEFgPUBA0DCQMOA9UECQPVBMwEPAPuBNgEPAPYBBEDEwMPA9YEEwPWBNoEFQMRA9gEFQPYBNwEDwMQA9cEDwPXBNYEDgMSA9kEDgPZBNUEBwMTA9oEBwPaBMoEBgMUA9sEBgPbBMkEFAMVA9wEFAPcBNsEwQLtAuIEwQLiBOQEvwWRAtIEvwXSBLUFkQLBAuQEkQLkBNIE+ALSAucE+ALnBOAEmgLNBOYEmgLmBLICkgLHAuEEkgLhBNAEkwLwAuMEkwLjBM8EAQPdBOgEAQPoBLkC4QKTAs8E4QLPBOkE7QKSAtAE7QLQBOIEzQLhAukEzQLpBOoEsgLmBN0EsgLdBAEDoQLlBM0EoQLNBJoC8AL4AuAE8ALgBOMENAPvBOcENAPnBNICxwLNAuoExwLqBOEEHgPlBOwEHgPsBDEDMAPrBM4EMAPOBAsDMQPsBO0EMQPtBCkDMAMpA+0EMAPtBOsEDQPUBO4EDQPuBDwDuQLoBO8EuQLvBDQD5wHKAf8E5wH/BAAFpAEsAfsEpAH7BP0ECAUEBYkCCAWJAqcCDwUHBZACDwWQAtEEvQNJAPAEvQPwBAwFDgX2BMgADgXIAFYEpwKKAgUFpwIFBQgFDQUFBYoCDQWKAjEEJAOsAgkFJAMJBQsF0QQkAwsF0QQLBQ8FZALsAQEFZAIBBQMFDAXyBEwADAVMAL0D/AT7BCwB/AQsAYgB+gT4BAkB+gQJAScB9gT1BGwA9gRsAMgACgUJBawCCgWsAggDVgRUAPMEVgTzBA4FAgUBBewBAgXsAUgCJwEKAfkEJwH5BPoE9ATwBEkA9ARJAGcA8gTzBFQA8gRUAEwABwUGBYsCBwWLApACMQSLAgYFMQQGBQ0F5ABsAPUE5AD1BPcEAAX+BMkBAAXJAecBZwBKAPEEZwDxBPQEWwdaBwEFWwcBBQIFXgddBxoFXgcaBRwFXwdgBwkFXwcJBQoFJQUnBUoFJQVKBVwFWQddB/sEWQf7BPwEYwdaByAFYwcgBSIFYgdcBxQFYgcUBRYFMAUzBRsFMAUbBRYFIgUrBSEHIgUhBygFCgSKBf8ECgT/BMoBMAUWBRQFMAUUBS8FMAUvBT0FMAU9BUAFHAUaBTIFHAUyBTQFPAUsBRIFPAUSBSkFMwUyBRoFMwUaBRsFTgULBMkBTgXJAf4ERgUrBWgFRgVoBUQFQgVBBTIFQgUyBTMFKwUiBSAFKwUgBWgFNAUyBUEFNAVBBUMFXQVaBUcFXQVHBUsFhQV/BWEFhQVhBVEFSwVIBVsFSwVbBV0FfwVsBWsFfwVrBWEFYwVrBWwFYwVsBW0FiQd5B3cFiQd3BSUHUwVjBW0FUwVtBYAFJQd3BXQFJQd0BS0HUQViBX4FUQV+BYUFJgcvB4gFJgeIBYIFJwcrB28FJwdvBXoFKAcjB3sFKAd7BYEFLwcsB08FLwdPBYgFfgWEBToFfgU6BYkF4wN5BfkE4wP5BAoBKwcjB3IFKwdyBW8FIgcoB4EFIgeBBYcFJwcmB4IFJweCBTsFaQU5BWwFaQVsBX8FhAWGBS0FhAUtBToF0QZLBUcF0QZHBdAGYgVSBYQFYgWEBX4FRwWABWAFRwVgBdAGaABIAI0FaACNBZEFvgNNAIwFvgOMBZUFvwNHAI4FvwOOBZYFVgSXBZAFVgSQBVQAUQCPBY4FUQCOBUcAVACQBYsFVACLBUwATQBoAJEFTQCRBYwF5ACUBZIF5ACSBWwAbACSBZMFbACTBcgAXASYBZQFXASUBeQARgC+A5UFRgCVBYsFSAC/A5YFSACWBY0FyACTBZcFyACXBVYEUACPBZgFUACYBVwEgwSjBZ8FgwSfBaQB5QMNAb0F5QO9BZ4F5gMHAbsF5gO7BZ0FEQGcBbsFEQG7BQcB0QGnBbQF0QG0BccBfQSkBZsFfQSbBRQBqgSmBawFqgSsBWQC7AGyBasF7AGrBUgCpAGfBZkFpAGZBSwBzQHoAbEFzQGxBaoFiAGgBaQFiAGkBX0ECAHmA50FCAGdBbwFDQTHAbQFDQS0Ba4FBgHlA54FBgGeBb4FDATNAaoFDASqBa0FEAGcBaMFEAGjBYMELAGZBaAFLAGgBYgBrAK3BcIFrALCBQgDDQEoAZoFDQGaBb0FFAGbBb4FFAG+BQwBSAKrBaUFSAKlBaQEKAEIAbwFKAG8BZoF0AGnBaYF0AGmBaoEJAPBBbcFJAO3BawCpASlBagFpASoBdQBqAKIAqIFqAKiBbgFywS2BcAFywTABZQCMwSNAq8FMwSvBboFyAENBK4FyAGuBbMF1AGoBakF1AGpBcwB6AHIAbMF6AGzBbEFxgEMBK0FxgGtBakFZAKsBbIFZAKyBewBiAI0BLkFiAK5BaIFjQKoArgFjQK4Ba8FCAPCBbYFCAO2BcsE0QS1BcEF0QTBBSQDhgIzBLoFhgK6BbAFkAK/BbUFkAK1BdEElALABbAFlAKwBYwCNASHAqEFNAShBbkFkQK/BaEFkQKhBYcC0gXIBTIA0gUyADwAywXKBTQAywU0ADUAwwXNBTcAwwU3AC0AygXOBTgAygU4ADQAMAAxAMcFMADHBcYFPQA5AM8FPQDPBdMFzgXPBTkAzgU5ADgAMQAyAMgFMQDIBccFegfQBToAegc6AHgHyQXDBS0AyQUtADMAMwAuAMQFMwDEBckF0AXRBTsA0AU7ADoAzQXMBTYAzQU2ADcALgAvAMUFLgDFBcQF0QXSBTwA0QU8ADsAzAXLBTUAzAU1ADYA3wXgBc8F3wXPBc4FxwXIBdkFxwXZBdgFewfhBdAFewfQBXoH2gXUBcMF2gXDBckFyQXEBdUFyQXVBdoF4QXiBdEF4QXRBdAF3gXdBcwF3gXMBc0FxAXFBdYFxAXWBdUF4gXjBdIF4gXSBdEF3QXcBcsF3QXLBcwF4wXZBcgF4wXIBdIF3AXbBcoF3AXKBcsF1AXeBc0F1AXNBcMF2wXfBc4F2wXOBcoFxgXHBdgFxgXYBdcF0wXPBeAF0wXgBeQFfAfyBeEFfAfhBXsH6wXlBdQF6wXUBdoF2gXVBeYF2gXmBesF8gXzBeIF8gXiBeEF7wXuBd0F7wXdBd4F1QXWBecF1QXnBeYF8wX0BeMF8wXjBeIF7gXtBdwF7gXcBd0F9AXqBdkF9AXZBeMF7QXsBdsF7QXbBdwF5QXvBd4F5QXeBdQF7AXwBd8F7AXfBdsF1wXYBekF1wXpBegF5AXgBfEF5AXxBfUF8AXxBeAF8AXgBd8F2AXZBeoF2AXqBekFAwYEBvMFAwbzBfIFAAb/Be4FAAbuBe8F5gXnBfgF5gX4BfcFBAYFBvQFBAb0BfMF/wX+Be0F/wXtBe4FBQb7BeoFBQbqBfQF/gX9BewF/gXsBe0F9gUABu8F9gXvBeUF/QUBBvAF/QXwBewF6AXpBfoF6AX6BfkF9QXxBQIG9QUCBgYGAQYCBvEFAQbxBfAF6QXqBfsF6QX7BfoFfQcDBvIFfQfyBXwH/AX2BeUF/AXlBesF6wXmBfcF6wX3BfwFfgcUBgMGfgcDBn0HDQYHBvYFDQb2BfwF/AX3BQgG/AUIBg0GFAYVBgQGFAYEBgMGEQYQBv8FEQb/BQAG9wX4BQkG9wUJBggGFQYWBgUGFQYFBgQGEAYPBv4FEAb+Bf8FFgYMBvsFFgb7BQUGDwYOBv0FDwb9Bf4FBwYRBgAGBwYABvYFDgYSBgEGDgYBBv0F+QX6BQsG+QULBgoGBgYCBhMGBgYTBhcGEgYTBgIGEgYCBgEG+gX7BQwG+gUMBgsGJQYmBhUGJQYVBhQGIgYhBhAGIgYQBhEGCAYJBhoGCAYaBhkGJgYnBhYGJgYWBhUGIQYgBg8GIQYPBhAGJwYdBgwGJwYMBhYGIAYfBg4GIAYOBg8GGAYiBhEGGAYRBgcGHwYjBhIGHwYSBg4GCgYLBhwGCgYcBhsGFwYTBiQGFwYkBigGIwYkBhMGIwYTBhIGCwYMBh0GCwYdBhwGfwclBhQGfwcUBn4HHgYYBgcGHgYHBg0GDQYIBhkGDQYZBh4GNwY4BicGNwYnBiYGMgYxBiAGMgYgBiEGOAYuBh0GOAYdBicGMQYwBh8GMQYfBiAGKQYzBiIGKQYiBhgGMAY0BiMGMAYjBh8GGwYcBi0GGwYtBiwGKAYkBjUGKAY1BjkGNAY1BiQGNAYkBiMGHAYdBi4GHAYuBi0GgAc2BiUGgAclBn8HLwYpBhgGLwYYBh4GHgYZBioGHgYqBi8GNgY3BiYGNgYmBiUGMwYyBiEGMwYhBiIGGQYaBisGGQYrBioGSQY/Bi4GSQYuBjgGQgZBBjAGQgYwBjEGOgZEBjMGOgYzBikGQQZFBjQGQQY0BjAGLAYtBj4GLAY+Bj0GOQY1BkYGOQZGBkoGRQZGBjUGRQY1BjQGLQYuBj8GLQY/Bj4GgQdHBjYGgQc2BoAHQAY6BikGQAYpBi8GLwYqBjsGLwY7BkAGRwZIBjcGRwY3BjYGRAZDBjIGRAYyBjMGKgYrBjwGKgY8BjsGSAZJBjgGSAY4BjcGQwZCBjEGQwYxBjIGSwZVBkQGSwZEBjoGUgZWBkUGUgZFBkEGPQY+Bk8GPQZPBk4GSgZGBlcGSgZXBlsGVgZXBkYGVgZGBkUGPgY/BlAGPgZQBk8GggdYBkcGggdHBoEHUQZLBjoGUQY6BkAGQAY7BkwGQAZMBlEGWAZZBkgGWAZIBkcGVQZUBkMGVQZDBkQGOwY8Bk0GOwZNBkwGWQZaBkkGWQZJBkgGVAZTBkIGVAZCBkMGWgZQBj8GWgY/BkkGUwZSBkEGUwZBBkIGWwZXBmgGWwZoBmwGZwZoBlcGZwZXBlYGTwZQBmEGTwZhBmAGgwdpBlgGgwdYBoIHYgZcBksGYgZLBlEGUQZMBl0GUQZdBmIGaQZqBlkGaQZZBlgGZgZlBlQGZgZUBlUGTAZNBl4GTAZeBl0GagZrBloGagZaBlkGZQZkBlMGZQZTBlQGawZhBlAGawZQBloGZAZjBlIGZAZSBlMGXAZmBlUGXAZVBksGYwZnBlYGYwZWBlIGTgZPBmAGTgZgBl8GhAd6BmkGhAdpBoMHcwZtBlwGcwZcBmIGYgZdBm4GYgZuBnMGegZ7BmoGegZqBmkGdwZ2BmUGdwZlBmYGXQZeBm8GXQZvBm4GewZ8BmsGewZrBmoGdgZ1BmQGdgZkBmUGfAZyBmEGfAZhBmsGdQZ0BmMGdQZjBmQGbQZ3BmYGbQZmBlwGdAZ4BmcGdAZnBmMGXwZgBnEGXwZxBnAGbAZoBnkGbAZ5Bn0GeAZ5BmgGeAZoBmcGYAZhBnIGYAZyBnEGiwaMBnsGiwZ7BnoGiAaHBnYGiAZ2BncGbgZvBoAGbgaABn8GjAaNBnwGjAZ8BnsGhwaGBnUGhwZ1BnYGjQaDBnIGjQZyBnwGhgaFBnQGhgZ0BnUGfgaIBncGfgZ3Bm0GhQaJBngGhQZ4BnQGcAZxBoIGcAaCBoEGfQZ5BooGfQaKBo4GiQaKBnkGiQZ5BngGcQZyBoMGcQaDBoIGhQeLBnoGhQd6BoQHhAZ+Bm0GhAZtBnMGcwZuBn8GcwZ/BoQGnQaeBo0GnQaNBowGmAaXBoYGmAaGBocGngaUBoMGngaDBo0GlwaWBoUGlwaFBoYGjwaZBogGjwaIBn4GlgaaBokGlgaJBoUGgQaCBpMGgQaTBpIGjgaKBpsGjgabBp8GmgabBooGmgaKBokGggaDBpQGggaUBpMGhgecBosGhgeLBoUHlQaPBn4GlQZ+BoQGhAZ/BpAGhAaQBpUGnAadBowGnAaMBosGmQaYBocGmQaHBogGfwaABpEGfwaRBpAGrwalBpQGrwaUBp4GqAanBpYGqAaWBpcGoAaqBpkGoAaZBo8GpwarBpoGpwaaBpYGkgaTBqQGkgakBqMGnwabBqwGnwasBrAGqwasBpsGqwabBpoGkwaUBqUGkwalBqQGhwetBpwGhwecBoYHpgagBo8GpgaPBpUGlQaQBqEGlQahBqYGrQauBp0GrQadBpwGqgapBpgGqgaYBpkGkAaRBqIGkAaiBqEGrgavBp4GrgaeBp0GqQaoBpcGqQaXBpgGlgeVB6oGlgeqBqAGmAeXB6sGmAerBqcGmgeZB7UGmge1BrQGnAebB70GnAe9BsEGlwebB6wGlwesBqsGmQedB7YGmQe2BrUGqAeeB60GqAetBocHnweWB6AGnwegBqYGnwegB7IGnweyBrcGngehB64GngeuBq0GlQeiB6kGlQepBqoGoAejB7MGoAezBrIGoQekB68GoQevBq4GogelB6gGogeoBqkGpAedB6UGpAelBq8GpQeYB6cGpQenBqgGgAVtBc4GgAXOBmAFhQV+BYkFhQWJBTEFKQUtBYYFKQWGBTwFMQVpBX8FMQV/BYUFHwXOBjkFHwU5BR0FGQUxBYkFGQWJBRcFbQVsBTkFbQU5Bc4GJgUIBQUFJgUFBSQFzAbkAwkBzAYJAfgEvAPNBvEEvAPxBEoA5AO8A0sA5ANLAAwBvAPkA8wGvAPMBs0GCAUmBSMFCAUjBQQF0AbPBgQF0AYEBSMFCwTjAwsBCwQLAcwBzgYfBR4FzgYeBWAF4wMLBE4F4wNOBXkFYAWKBc8GYAXPBtAG0QYmBSQF0QYkBSoFSwXRBioFSwUqBUgFzwYyBIkCzwaJAgQFCgQyBM8GCgTPBooFMgQKBMsBMgTLAYwCJgXRBtAGJgXQBiMFNQVFBUQFNQVEBWgFsweyBrMGswezBrQHsge3BrIGsgeyBrMHbwNxA9YGbwPWBtQG2gbXBnID2gZyA3UD2wbTBm4D2wZuA5MDnwNuA9MGnwPTBtwG2AbZBnQD2AZ0A3MD1wbYBnMD1wZzA3ID3AbaBnUD3AZ1A58D2QbVBnAD2QZwA3QDkwNvA9QGkwPUBtsG1QbWBnED1QZxA3AD4wbfBtUG4wbVBtkG3wbgBtYG3wbWBtUG2wbUBt4G2wbeBuUG5AbhBtcG5AbXBtoG1AbWBuAG1AbgBt4G5QbdBtMG5QbTBtsG3AbTBt0G3AbdBuYG5gbkBtoG5gbaBtwG4gbjBtkG4gbZBtgG4QbiBtgG4QbYBtcG7AbtBuMG7AbjBuIG6wbsBuIG6wbiBuEG7QbpBt8G7QbfBuMG6QbqBuAG6QbgBt8G5QbeBugG5QboBu8G7gbrBuEG7gbhBuQG3gbgBuoG3gbqBugG7wbnBt0G7wbdBuUG5gbdBucG5gbnBvAG8AbuBuQG8AbkBuYG+QbxBucG+QbnBu8G8AbnBvEG8AbxBvoG+gb4Bu4G+gbuBvAG9gb3Bu0G9gbtBuwG9Qb2BuwG9QbsBusG9wbzBukG9wbpBu0G8wb0BuoG8wbqBukG7wboBvIG7wbyBvkG+Ab1BusG+AbrBu4G6AbqBvQG6Ab0BvIG+QbyBvwG+Qb8BgMHAgf/BvUGAgf1BvgG8gb0Bv4G8gb+BvwGAwf7BvEGAwfxBvkG+gbxBvsG+gb7BgQHBAcCB/gGBAf4BvoGAAcBB/cGAAf3BvYG/wYAB/YG/wb2BvUGAQf9BvMGAQfzBvcG/Qb+BvQG/Qb0BvMGCwcHB/0GCwf9BgEHBwcIB/4GBwf+Bv0GAwf8BgYHAwcGBw0HDAcJB/8GDAf/BgIH/Ab+BggH/AYIBwYHDQcFB/sGDQf7BgMHBAf7BgUHBAcFBw4HDgcMBwIHDgcCBwQHCgcLBwEHCgcBBwAHCQcKBwAHCQcAB/8GOAUIBwcHOAUHBzcFTAUGBwgHTAUIBzgFWAVXBREHWAURBxIHVwVWBRAHVwUQBxEHVgVVBQ8HVgUPBxAHEgcRBxMHEgcTBxQHFAcTBxUHFAcVBxYHFgcVBxgHFgcYBxkHZAVqBzIHZAUyB2sHGQcYBxsHGQcbBxwHHAcbBx4HHAceBx8HKgceB20HKgdtB3YFPgUfBx4HPgUeByoHUAAUAQwBUAAMAUsAEAHUAcwBEAHMAQsBXAR9BBQBXAQUAVAAfQRcBOQAfQTkAIgBiAHkAPcEiAH3BPwEYgdZB/wEYgf8BPcEPQVnB1gFPQVYBUAFMwUwBUAFMwVABUIFTQUNBwYHTQUGB0wFgwSkBNQBgwTUARABpASDBKQBpASkAUgC0AGUAowC0AGMAssBqgTLBJQCqgSUAtABywSqBGQCywRkAggDCANkAgMFCAMDBQoFYwdfBwoFYwcKBQMFNQUhBRwFNQUcBTQFRQU1BTQFRQU0BUMFaAUgBSEFaAUhBTUFWwdeBxwFWwccBSEF/QQCBUgC/QRIAqQBKAUhB0oFKAVKBScFIgctB3QFIgd0BW4FgAVHBVoFgAVaBVMFLQUTBREFLQURBToFLQUpBRAFLQUQBRMFMQUZBRgFMQUYBWkFSAUqBSUFSAUlBVwFXgUFBw0HXgUNB00FZwUlBy0HZwUtB2YFcAVqBS8HcAUvByYHhwVmBS0HhwUtByIHbgVxBSgHbgUoByIHagVzBSwHagUsBy8HOwWDBSsHOwUrBycHcQVyBSMHcQUjBygHegVwBSYHegUmBycHgwV7BSMHgwUjBysHSgUhBzEHSgUxB0kFGwduB20HGwdtBx4HKwVGBTEHKwUxByEHGAdwB24HGAduBxsHXwUOBwUHXwUFB14FDgdfBWQHDgdkBwwHPwUJBwwHPwUMB2QHeAUKBwkHeAUJBz8FCgd4BS4HCgcuBwsHLAdzBTIHLAcyB2oHJAcwB3wFJAd8BXUFMAckB30FMAd9BTYFWwVIBVwFWwVcBVAFVAVkBWsHVAVrB8QGsgfJBsgGsgfIBrEHsQfIBscGsQfHBrAHsAfHBsYGsAfGBq8HrwfGBsoGrwfKBq4HrgfKBtIGrgfSBq0HpgdCB6MGpgejBpoHQQeSBqMGQQejBkIHRQdwBoEGRQeBBkAHPQceAA0APQcNADwHPQcfADAAPQcwAD4HPgcwAMYFPgfGBT8HrQfSBssGrQfLBqwHrAfLBlgHrAdYB6sHAgA7BzwHAgA8Bw0AHwA9BzwHHwA8Bw4AHgA9Bz4HHgA+By8ALwA+Bz8HLwA/B8UFcAXJBsIGcAXCBmoFegXIBskGegXJBnAFyAZ6BW8FyAZvBccGxwZvBXIFxwZyBcYGcQXKBsYGcQXGBnIFkgZBB0AHkgZAB4EGbgXSBsoGbgXKBnEF0gZuBXQF0gZ0BcsGqgfBBr0Gqge9BqsHowemB0MHowdDB7MGkQZBB0IHkQZCB6IGGwAsAEcHGwBHB0YHLAA9AEgHLABIB0cH0wVJB0gH0wVIBz0A5AVKB0kH5AVJB9MF9QVLB0oH9QVKB+QFBgZMB0sHBgZLB/UFFwZNB0wHFwZMBwYGKAZOB00HKAZNBxcGOQZPB04HOQZOBygGSgZQB08HSgZPBzkGWwZRB1AHWwZQB0oGbAZSB1EHbAZRB1sGfQZTB1IHfQZSB2wGjgZUB1MHjgZTB30GnwZVB1QHnwZUB44GsAZWB1UHsAZVB58GnAenB1YHnAdWB7AGqQdXB8EGqQfBBqoHdwVYB8sGdwXLBnQFHgX/BIoFHgWKBWAFIQUgBVoHIQVaB1sHFQUUBVwHFQVcBw4FHwUABf8EHwX/BB4FAAUfBR0FAAUdBf4E/QT7BF0H/QRdB14HOQVOBf4EOQX+BB0FKAUnBWAHKAVgB18HDgVcB/UEDgX1BPYETgU5BWkFTgVpBXkFGAX5BHkFGAV5BWkFGQX6BPkEGQX5BBgF+gQZBRcF+gQXBfgEGwUaBV0HGwVdB1kHAwUBBVoHAwVaB2MHDwVgBycFDwUnBQcFiQXMBvgEiQX4BBcF9wT1BFwH9wRcB2IHzAaJBToFzAY6Bc0GEQXxBM0GEQXNBjoFEwX0BPEEEwXxBBEFDwULBQkFDwUJBWAH9AQTBRAF9AQQBfAEKQUMBfAEKQXwBBAFDAUpBRIFDAUSBfIELAV1B2EHLAVhBxIFFQVhB3UHFQV1By4FBwUnBSUFBwUlBQYFKgUNBQYFKgUGBSUFDQUqBSQFDQUkBQUF8gQSBWEH8gRhB/MEFgUbBVkHFgVZB2IHIgUoBV8HIgVfB2MHAgX9BF4HAgVeB1sHCwcuBzcFCwc3BQcHZQc/BWQHZQdkB2YHZQV4BT8FZQU/BWUHhgWEBVIFhgVSBVkFagdoB08FagdPBSwHeQeKB1gHeQdYB3cFZAUuB3gFZAV4BWUFeQd1BTYHeQc2B4oHaQc8BYYFaQeGBVkFWQVPBWgHWQVoB2kHaAdlBWUHaAdlB2kHPAVpB2UHPAVlBywFUgWIBU8FUgVPBVkFYgWCBYgFYgWIBVIFKgcwBzYFKgc2BT4FMAcqB3YFMAd2BXwFIAc0BzYHIAc2B3UFHQc1BzQHHQc0ByAHGgc3BzUHGgc1Bx0HFwc5BzcHFwc3BxoHMwc4BzkHMwc5BxcHxAZEBzgHxAY4BzMHawc6B0QHawdEB8QGMgfDBjoHMgc6B2sHIAd1BXwFIAd8BWwHDwdVBVQFDwdUBcQGHQcgB2wHHQdsBykHfAV2BW0HfAVtB2wHFQdyB3AHFQdwBxgHcgcVBxMHcgcTB3QHbgcpB2wHbgdsB20HKQduB3AHKQdwB28HbwdwB3IHbwdyB3EHcQdyB3QHcQd0B3MHGgcdBykHGgcpB28HcQcXBxoHcQcaB28HFwdxB3MHFwdzBzMHEwcRBxAHEwcQB3QHdAcQBw8HdAcPB3MHDwfEBjMHDwczB3MHXAVKBUkFXAVJBVAFUQU7BYIFUQWCBWIFOwVRBWEFOwVhBYMFgwVhBWsFgwVrBXsFYwWBBXsFYwV7BWsFUwWHBYEFUwWBBWMFWgVmBYcFWgWHBVMFXQVnBWYFXQVmBVoFSQU2BX0FSQV9BVAFNgVJBTEHNgUxBz4FRgUfBz4FRgU+BTEHHwdGBUQFHwdEBRwHRQUZBxwHRQUcB0QFGQdFBUMFGQdDBRYHFgdDBUEFFgdBBRQHQgUSBxQHQgUUB0EFEgdCBUAFEgdABVgFFQUOBfMEFQXzBGEHLwUuBXUHLwV1Bz0FFQUuBS8FFQUvBRQFLAVlB2YHLAVmB3UHRgdHB3cHRgd3B3YHRwdIB3gHRwd4B3cHJAd1BXkHJAd5B4kHSQd6B3gHSQd4B0gHSgd7B3oHSgd6B0kHSwd8B3sHSwd7B0oHTAd9B3wHTAd8B0sHTQd+B30HTQd9B0wHTgd/B34HTgd+B00HTweAB38HTwd/B04HUAeBB4AHUAeAB08HUQeCB4EHUQeBB1AHUgeDB4IHUgeCB1EHUweEB4MHUweDB1IHVAeFB4QHVAeEB1MHVQeGB4UHVQeFB1QHVgeHB4YHVgeGB1UHpweoB4cHpweHB1YHcwXFBsMGcwXDBjIHagXCBsUGagXFBnMFUAV9BYsHUAWLB1sFJAeJB4sHJAeLB30FZwVdBVsFZwVbBYsHiQclB2cFiQdnBYsHjAdOBl8GjAdfBo0HjAdNBjwGjAc8Bo4HjwcsBj0Gjwc9Bo4HjwcrBhoGjwcaBpAHkQcKBhsGkQcbBpAHkgf5BQoGkgcKBpEHkwfoBfkFkwf5BZIHlAfXBegFlAfoBZMHTQaMB40HTQaNB14GTgaMB44HTgaOBz0GKwaPB44HKwaOBzwGLAaPB5AHLAaQBxsGCQaRB5AHCQaQBxoG+AWSB5EH+AWRBwkG5wWTB5IH5wWSB/gF1gWUB5MH1gWTB+cFjQdfBnAGjQdwBkUHQQeRBoAGQQeABkAHPwfGBdcFPwfXBZQHXgaNB0UHXgZFB28GxQU/B5QHxQWUB9YFbwZFB0AHbwZAB4AGZQVoB2oHZQVqB2QFXwVnB2YHXwVmB2QHZwdfBV4FZwdeBVgFWAVeBU0FWAVNBVcFVwVNBUwFVwVMBVYFVgVMBTgFVgU4BVUFVQU4BTcFVQU3BVQFVAU3BS4HVAUuB2QFvAdDB7QGvAe0BrsHuwe0BrUGuwe1BroHuge1BrYGuge2BrkHuAc5BzgHuAc4B7kHtwc3BzkHtwc5B7gHtgc1BzcHtgc3B7cHtQc0BzUHtQc1B7YHtQeIB1cHtQdXB6kHtAezBkMHtAdDB7wHsQa7BpUHsQaVB5YHuAa8BpcHuAaXB5gHowakBpkHowaZB5oHsAasBpsHsAabB5wHvAa9BpsHvAabB5cHpAalBp0HpAadB5kHiAe+Bp4HiAeeB6gHtwaxBpYHtwaWB58HpgahBqAHpgagB58Hvga/BqEHvgahB54Huwa6BqIHuwaiB5UHoQaiBqMHoQajB6AHvwbABqQHvwakB6EHuga5BqUHugalB6IHwAa2Bp0HwAadB6QHuQa4BpgHuQaYB6UHQwemB5oHQweaB7QGogZCB6YHogamB6MHwQZXB6cHwQanB5wHVweIB6gHVweoB6cHNgepB6oHNgeqB4oHtwayB7EHtwaxB7EGvwa3B7gHvwa4B8AGyQayB7MHyQazB8IGRAe6B7kHRAe5BzgHwgazB7QHwga0B8UGvAasB6sHvAarB70GxQa0B7wHxQa8B8MGugavB64HugauB7kGuAatB6wHuAasB7wGOge7B7oHOge6B0QHiAe1B7YHiAe2B74GuwawB68HuwavB7oGuQauB60HuQatB7gGNAe1B6kHNAepBzYHwAa4B7kHwAa5B7YGsQaxB7AHsQawB7sGigeqB6sHigerB1gHvga2B7cHvga3B78Gwwa8B7sHwwa7BzoHdQdmB2cHdQdnBz0F",bt:"KwAoABUAKwAVABgAEQAQACMAEQAjACQAMQAwAB0AMQAdAB4AGAAXACoAGAAqACsALAAuABsALAAbABkALwA0ACEALwAhABwAZgQxAB4AZgQeAGUEFgAVACgAFgAoACkAEgAaAC0AEgAtACUAFwAhADQAFwA0ACoAEwAWACkAEwApACYAHAAbAC4AHAAuAC8AIgARACQAIgAkADUAEAAUACcAEAAnACMAJgAnABQAJgAUABMAJQAsABkAJQAZABIAKgA0AEcAKgBHAD0AJgApADwAJgA8ADkALwAuAEEALwBBAEIANQAkADcANQA3AEgAIwAnADoAIwA6ADYAOQA6ACcAOQAnACYAOAA/ACwAOAAsACUAPgA7ACgAPgAoACsAJAAjADYAJAA2ADcARABDADAARAAwADEAKwAqAD0AKwA9AD4APwBBAC4APwAuACwAQgBHADQAQgA0AC8AZwREADEAZwQxAGYEKQAoADsAKQA7ADwAJQAtAEAAJQBAADgASwBSAD8ASwA/ADgAUQBOADsAUQA7AD4ANwA2AEkANwBJAEoAVwBWAEMAVwBDAEQAPgA9AFAAPgBQAFEAUgBUAEEAUgBBAD8AVQBaAEcAVQBHAEIAaARXAEQAaAREAGcEPAA7AE4APABOAE8AOABAAFMAOABTAEsAPQBHAFoAPQBaAFAAOQA8AE8AOQBPAEwAQgBBAFQAQgBUAFUASAA3AEoASABKAFsANgA6AE0ANgBNAEkATABNADoATAA6ADkAUABaAG0AUABtAGMATABPAGIATABiAF8AVQBUAGcAVQBnAGgAWwBKAF0AWwBdAG4ASQBNAGAASQBgAFwAXwBgAE0AXwBNAEwAXgBlAFIAXgBSAEsAZABhAE4AZABOAFEASgBJAFwASgBcAF0AagBpAFYAagBWAFcAUQBQAGMAUQBjAGQAZQBnAFQAZQBUAFIAaABtAFoAaABaAFUAaQRqAFcAaQRXAGgETwBOAGEATwBhAGIASwBTAGYASwBmAF4AcQB4AGUAcQBlAF4AdwB0AGEAdwBhAGQAXQBcAG8AXQBvAHAAfQB8AGkAfQBpAGoAZABjAHYAZAB2AHcAeAB6AGcAeABnAGUAewCAAG0AewBtAGgAagR9AGoAagRqAGkEYgBhAHQAYgB0AHUAXgBmAHkAXgB5AHEAYwBtAIAAYwCAAHYAXwBiAHUAXwB1AHIAaABnAHoAaAB6AHsAbgBdAHAAbgBwAIEAXABgAHMAXABzAG8AcgBzAGAAcgBgAF8AcQB5AIwAcQCMAIQAdgCAAJMAdgCTAIkAcgB1AIgAcgCIAIUAewB6AI0AewCNAI4AgQBwAIMAgQCDAJQAbwBzAIYAbwCGAIIAhQCGAHMAhQBzAHIAhACLAHgAhAB4AHEAigCHAHQAigB0AHcAcABvAIIAcACCAIMAkACPAHwAkAB8AH0AdwB2AIkAdwCJAIoAiwCNAHoAiwB6AHgAjgCTAIAAjgCAAHsAawSQAH0AawR9AGoEdQB0AIcAdQCHAIgAlwCeAIsAlwCLAIQAnQCaAIcAnQCHAIoAgwCCAJUAgwCVAJYAowCiAI8AowCPAJAAigCJAJwAigCcAJ0AngCgAI0AngCNAIsAoQCmAJMAoQCTAI4AbASjAJAAbASQAGsEiACHAJoAiACaAJsAhACMAJ8AhACfAJcAiQCTAKYAiQCmAJwAhQCIAJsAhQCbAJgAjgCNAKAAjgCgAKEAlACDAJYAlACWAKcAggCGAJkAggCZAJUAmACZAIYAmACGAIUAtAC5AKYAtACmAKEAbQS2AKMAbQSjAGwEmwCaAK0AmwCtAK4AlwCfALIAlwCyAKoAnACmALkAnAC5AK8AmACbAK4AmACuAKsAoQCgALMAoQCzALQApwCWAKkApwCpALoAlQCZAKwAlQCsAKgAqwCsAJkAqwCZAJgAqgCxAJ4AqgCeAJcAsACtAJoAsACaAJ0AlgCVAKgAlgCoAKkAtgC1AKIAtgCiAKMAnQCcAK8AnQCvALAAsQCzAKAAsQCgAJ4AvgC/AKwAvgCsAKsAvQDEALEAvQCxAKoAwwDAAK0AwwCtALAAqQCoALsAqQC7ALwAyQDIALUAyQC1ALYAsACvAMIAsADCAMMAxADGALMAxACzALEAxwDMALkAxwC5ALQAbgTJALYAbgS2AG0ErgCtAMAArgDAAMEAqgCyAMUAqgDFAL0ArwC5AMwArwDMAMIAqwCuAMEAqwDBAL4AtACzAMYAtADGAMcAugCpALwAugC8AM0AqACsAL8AqAC/ALsA2gDfAMwA2gDMAMcAbwTcAMkAbwTJAG4EwQDAANMAwQDTANQAvQDFANgAvQDYANAAwgDMAN8AwgDfANUAvgDBANQAvgDUANEAxwDGANkAxwDZANoAzQC8AM8AzQDPAOAAuwC/ANIAuwDSAM4A0QDSAL8A0QC/AL4A0ADXAMQA0ADEAL0A1gDTAMAA1gDAAMMAvAC7AM4AvADOAM8A3ADbAMgA3ADIAMkAwwDCANUAwwDVANYA1wDZAMYA1wDGAMQA4ADPAOIA4ADiAPMAzgDSAOUAzgDlAOEA5ADlANIA5ADSANEA4wDqANcA4wDXANAA6QDmANMA6QDTANYAzwDOAOEAzwDhAOIA7wDuANsA7wDbANwA1gDVAOgA1gDoAOkA6gDsANkA6gDZANcA7QDyAN8A7QDfANoAcATvANwAcATcAG8E1ADTAOYA1ADmAOcA0ADYAOsA0ADrAOMA1QDfAPIA1QDyAOgA0QDUAOcA0QDnAOQA2gDZAOwA2gDsAO0A6QDoAPsA6QD7APwA/QD/AOwA/QDsAOoAAAEFAfIAAAHyAO0AcQQCAe8AcQTvAHAE5wDmAPkA5wD5APoA4wDrAP4A4wD+APYA6ADyAAUB6AAFAfsA5ADnAPoA5AD6APcA7QDsAP8A7QD/AAAB8wDiAPUA8wD1AAYB4QDlAPgA4QD4APQA9wD4AOUA9wDlAOQA9gD9AOoA9gDqAOMA/AD5AOYA/ADmAOkA4gDhAPQA4gD0APUAAgEBAe4AAgHuAO8ABgH1AAgBBgEIARkB9AD4AAsB9AALAQcBCgELAfgACgH4APcACQEQAf0ACQH9APYADwEMAfkADwH5APwA9QD0AAcB9QAHAQgBFQEUAQEBFQEBAQIB/AD7AA4B/AAOAQ8BEAESAf8AEAH/AP0AEwEYAQUBEwEFAQABcgQVAQIBcgQCAXEE+gD5AAwB+gAMAQ0B9gD+ABEB9gARAQkB+wAFARgB+wAYAQ4B9wD6AA0B9wANAQoBAAH/ABIBAAESARMBKAEnARQBKAEUARUBDwEOASEBDwEhASIBIwElARIBIwESARABJgErARgBJgEYARMBcwQoARUBcwQVAXIEDQEMAR8BDQEfASABCQERASQBCQEkARwBDgEYASsBDgErASEBCgENASABCgEgAR0BEwESASUBEwElASYBGQEIARsBGQEbASwBBwELAR4BBwEeARoBHQEeAQsBHQELAQoBHAEjARABHAEQAQkBIgEfAQwBIgEMAQ8BCAEHARoBCAEaARsBUAQiBCUEUAQlBFkCNwQ4BDEENwQxBDIEWQRSBGIEWQRiBIYEUgSMBM8DUgTPA2IEUQTPA4wEUQSMBDYBXQFRBDYBXQE2ATUBUQFdATUBUQE1ATIBMgF0BD8BMgE/AVEBPAF0BDIBPAEyATMBMwFPAT0BMwE9ATwBMwE0AUYEMwFGBE8BIwFAAUIBIwFCASUBHAE5AUABHAFAASMBOQEcASQBOQEkAUEBJAEnAUMBJAFDAUEBKAFEAUMBKAFDAScBcwR1BEQBcwREASgBRQF1BHMERQFzBCkBKQEqAUYBKQFGAUUBSAFGASoBSAEqASwBRwEmASUBRwElAUIBSAEsARsBSAEbATgBSwFSAUABSwFAATkBOAE3AUkBOAFJAUoBVgFVAUMBVgFDAUQBPwE+AVABPwFQAVEBUgFUAUIBUgFCAUABdgRWAUQBdgREAXUENQE0ATMBNQEzATIBOQFBAVMBOQFTAUsBPgFHAVkBPgFZAVABOgE9AU8BOgFPAUwBSAE4AUoBSAFKAVoBNwE7AU0BNwFNAUkBTAFNATsBTAE7AToBSwFTAV8BSwFfAVsBUAFZAWIBUAFiAVwBVQRGBDQBVQQ0Af4DWwFeAVIBWwFSAUsBvAPKA9UDvAPVA8YDUQFQAVwBUQFcAV0BXgFgAVQBXgFUAVIBowF3AWQBowFkAZkBogFxAYABogGAAacBrQFrAWgBrQFoAbQBnAFqAW0BnAFtAZ4BtQF/AW8BtQFvAa8BsgGwAXYBsgF2AX4BpQF7AXcBpQF3AaMBqwGxAXoBqwF6AWUBsQGyAX4BsQF+AXoBoQFzAXsBoQF7AaUBtgG5AY8BtgGPAYsBrgG3AYwBrgGMAZEBswGNAZABswGQAboBuAGOAZIBuAGSAawBtwG2AYsBtwGLAYwBngFtAZUBngGVAakBuAFsAZQBuAGUAbwBuwGTAWsBuwFrAa0BeQGkAZoBeQGaAWMBcgGfAagBcgGoAYIBZwGbAZ0BZwGdAW4BfQGmAaQBfQGkAXkBdAGgAaYBdAGmAX0BbgGdAaoBbgGqAZYBhQGtAbQBhQG0AYQBigG1Aa8BigGvAYYBiQGHAbABiQGwAbIBgwGIAbEBgwGxAasBiAGJAbIBiAGyAbEBfAF1AbkBfAG5AbYBZgF4AbcBZgG3Aa4BgQGzAboBgQG6AXABbAG4AawBbAGsAWkBeAF8AbYBeAG2AbcBjgG4AbwBjgG8AZgBlwG7Aa0BlwGtAYUBoQGfAXIBoQFyAXMBigNxAXQBigN0AYkD5gHHAcoB5gHKAecB7gHBAb4B7gG+AfEB4gHAAcMB4gHDAeQB8gHJAcUB8gHFAe8B6wHdAccB6wHHAeYBEQQSBBQEEQQUBB8E8AHRAdMB8AHTAfQB8wHSAdQB8wHUAe0B5AHDAdcB5AHXAekB8wHCAdYB8wHWAfYB9QHVAcEB9QHBAe4BEgQTBBUEEgQVBBQE7wHFAd4B7wHeAfcB9AHTAeAB9AHgAfgByAHlAegByAHoAcwBvQHhAeMBvQHjAcQB3AHsAeUB3AHlAcgBxAHjAeoBxAHqAdgBOAEbARoBOAEaATcBzgHuAfEBzgHxAc0B0AHyAe8B0AHvAc8BywHwAfQBywH0AcYBwgHzAe0BwgHtAb8B0gHzAfYB0gH2AdoB2QH1Ae4B2QHuAc4BzwHvAfcBzwH3Ad8BxgH0AfgBxgH4AdsBlQNjAfkBlQP5AZYDmgEAAvkBmgH5AWMBAQL7AQUCAQIFAgsCCgIDAvkBCgL5AQACCwIHAv0BCwL9AQECAgL+AQgCAgIIAgwCDAIGAvwBDAL8AQIC/wH6AQQC/wEEAgkCFQIRAgcCFQIHAgsCDAIIAhICDAISAhYCFgIQAgYCFgIGAgwCCQIEAg4CCQIOAhMCCwIFAg8CCwIPAhUCFAINAgMCFAIDAgoCQAI/AhwCQAIcAiACRgJFAhgCRgIYAh0CSQJHAhkCSQIZAh8CQARZAk4CQAROAkEEFgRBBE4CFgROAkMCMQInAiICMQIiAiwCMwIpAiMCMwIjAi0CKQIzAi8CKQIvAiUCNAIqAiYCNAImAjACKgI0Ai4CKgIuAiQCKAIyAisCKAIrAiECIAIqAiQCIAIkAhoCKgIgAhwCKgIcAiYCHwIpAiUCHwIlAhsCKQIfAhkCKQIZAiMCJwIdAhgCJwIYAiICGwQWBEMCGwRDArgDGgQbBLgDGgS4A70DHgIoAiECHgIhAhcCvQO4AxgEvQMYBBcEuANDAhkEuAMZBBgEIAIaAkECIAJBAkACHgIXAkICHgJCAkgCHwIbAkQCHwJEAkkCNwEaAR4BNwEeATsBgAQgBMgDgATIA4EEUgJKAjUCUgI1AjwCUwJPAjkCUwI5Aj0CHQE6ATsBHQE7AR4BPgI6AlACPgJQAlQCVAJNAjgCVAI4Aj4COwI2AksCOwJLAlECPwRQBFkCPwRZAkAEPQI3AkwCPQJMAlMCXQJVAkoCXQJKAlICXgJaAk8CXgJPAlMCQwJOAiYEQwImBBkEHwQwBDUEHwQ1BBEEVAJQAlsCVAJbAl8CXwJYAk0CXwJNAlQCUQJLAlYCUQJWAlwCUwJMAlcCUwJXAl4CiQJqAm0CiQJtAooCkQJkAmECkQJhApQChQJjAmYChQJmAocClQJsAmgClQJoApICjgKAAmoCjgJqAokCkwJ0AnYCkwJ2ApcClgJ1AncClgJ3ApAChwJmAnoChwJ6AowClgJlAnkClgJ5ApkCmAJ4AmQCmAJkApECkgJoAoECkgKBApoClwJ2AoMClwKDApsCawKIAosCawKLAm8CYAKEAoYCYAKGAmcCfwKPAogCfwKIAmsCZwKGAo0CZwKNAnsCcQKRApQCcQKUAnACcwKVApICcwKSAnICbgKTApcCbgKXAmkCZQKWApACZQKQAmICdQKWApkCdQKZAn0CfAKYApECfAKRAnECcgKSApoCcgKaAoICaQKXApsCaQKbAn4CxQLEAqECxQKhAqUCygLJAp0CygKdAqICzQLLAp4CzQKeAqQCtgKsAqcCtgKnArECuAKuAqgCuAKoArICrgK4ArQCrgK0AqoCuQKvAqsCuQKrArUCrwK5ArMCrwKzAqkCrQK3ArACrQKwAqYCpQKvAqkCpQKpAp8CrwKlAqECrwKhAqsCpAKuAqoCpAKqAqACrgKkAp4CrgKeAqgCrAKiAp0CrAKdAqcCowKtAqYCowKmApwCpQKfAsYCpQLGAsUCowKcAscCowLHAswCpAKgAsgCpALIAs0C1QLOAroC1QK6AsEC1gLSAr4C1gK+AsICwwK/AtMCwwLTAtcC1wLRAr0C1wK9AsMCwAK7As8CwALPAtQCwgK8AtACwgLQAtYC3wLYAs4C3wLOAtUC4ALcAtIC4ALSAtYC1wLTAt0C1wLdAuEC4QLbAtEC4QLRAtcC1ALPAtkC1ALZAt4C1gLQAtoC1gLaAuACCwPsAu8CCwPvAgwDEwPmAuMCEwPjAhYDBwPlAugCBwPoAgkDFwPuAuoCFwPqAhQDEAMCA+wCEAPsAgsDFQP2AvgCFQP4AhkDGAP3AvkCGAP5AhIDCQPoAvwCCQP8Ag4DGAPnAvsCGAP7AhsDGgP6AuYCGgPmAhMDFAPqAgMDFAMDAxwDGQP4AgUDGQMFAx0D7QIKAw0D7QINA/EC4gIGAwgD4gIIA+kCAQMRAwoDAQMKA+0C6QIIAw8D6QIPA/0C8wITAxYD8wIWA/IC9QIXAxQD9QIUA/QC8AIVAxkD8AIZA+sC5wIYAxID5wISA+QC9wIYAxsD9wIbA/8C/gIaAxMD/gITA/MC9AIUAxwD9AIcAwQD6wIZAx0D6wIdAwADRwNGAyMDRwMjAycDTANLAx8DTAMfAyQDTwNNAyADTwMgAyYDOAMuAykDOAMpAzMDOgMwAyoDOgMqAzQDMAM6AzYDMAM2AywDOwMxAy0DOwMtAzcDMQM7AzUDMQM1AysDLwM5AzIDLwMyAygDJwMxAysDJwMrAyEDMQMnAyMDMQMjAy0DJgMwAywDJgMsAyIDMAMmAyADMAMgAyoDLgMkAx8DLgMfAykDJQMvAygDJQMoAx4DJwMhA0gDJwNIA0cDJQMeA0kDJQNJA04DJgMiA0oDJgNKA08DVwNQAzwDVwM8A0MDWANUA0ADWANAA0QDRQNBA1UDRQNVA1kDWQNTAz8DWQM/A0UDQgM9A1EDQgNRA1YDRAM+A1IDRANSA1gDYQNaA1ADYQNQA1cDYgNeA1QDYgNUA1gDWQNVA18DWQNfA2MDYwNdA1MDYwNTA1kDVgNRA1sDVgNbA2ADWANSA1wDWANcA2IDaQNlA20DaQNtA3EDbQN1A3kDbQN5A3EDwwHZBNoEwwHaBNcBkAV5A5cFkAWXBbIF3QRvA2cD3QRnA/4EcgNuA2YDcgNmA2oDawNnA28DawNvA3MDcwNtA2UDcwNlA2sDagNkA2wDagNsA3IDegN2A24DegNuA3IDcwNvA3cDcwN3A3sDewN1A20DewNtA3MDcgNsA3QDcgN0A3oDMAQxBDgEMAQ4BDUE0QG9BL4E0QG+BNMBRQLcAa4ERQKuBNcEHwPCBMMEHwPDBCkD6gHVAeoE6gHqBNsERQLXBNYERQLWBBgCpwLnBM4EpwLOBLECYwLfBAgFYwIIBWYCSgLhBOIESgLiBDUCFgJeAlcCFgJXAhACXgIWAhICXgISAloC3QGuBK8E3QGvBMcBVQLgBOEEVQLhBEoCXwLgAtoCXwLaAlgC4QJiA1wD4QJcA9sCYgPhAt0CYgPdAl4D4AJfAlsC4AJbAtwCXQN6A3QDXQN0A2EDYwN2A3oDYwN6A10D0gHtBLwE0gG8BNQBOgEdASABOgEgAT0BxAL1BPYExAL2BKECNgIsAtQENgLUBOIEzAGwBK8EzAGvBMgBFgQOBDsEFgQ7BEEEgAJ8A8AEgALABGoCHQQZBCYEHQQmBCsEvgPDA9IDvgPSA8sD/gNOAc4D/gPOA1UEzwPSA8MDzwPDA8EDuwPFA9QDuwPUA8kDDAQdBCsEDAQrBC4ENgH+AzQBNgE0ATUBxAO/A8wDxAPMA9MDjAROAf4DjAT+AzYB0wPUA8UD0wPFA8QDXQTUA9MDXQTTA14EXgTTA8wDXgTMA18EXQRbAV8BXQRfAU8ELAQnBCkELAQpBGMEUQRdAVwBUQRcAWEEyAO5A8cDyAPHA9YDYQRcAWIBYQRiAU4E5QPkA+ED5QPhA+ID4gPgA+MD4gPjA+UDTgHNA2METgFjBM4DsQOhA6IDsQOiA7IDrgOeA6EDrgOhA7EDwgPuA/IDwgPyA9EDCQTdA+EDCQThAwMEBAQJBAMEBAQDBDEBBQQEBDEBBQQxAf8DBQT/AwAEBQQABAYEAAQBBAcEAAQHBAYEBwQBBAIEBwQCBAgE9QP0A/AD9QPwA/ED8wP1A/ED8wPxA+8DngOuA68DngOvA58DnwOvA7ADnwOwA6ADoAOwA7MDoAOzA6MDiAQIBAIEiAQCBJUElQSUBIcElQSHBIgE6gHbBNoE6gHaBNgBJgK7BO4EJgLuBDACTwLwBO8ETwLvBDkCQAQ8BD0EQAQ9BD8ErAOcA6MDrAOjA7MD7wPrA4cE7wOHBJQE6wPvA/ED6wPxA+0D7QPxA/AD7QPwA+wDkgQNBAsEkgQLBJEE6gPsA/AD6gPwA+4DwgOyA+oDwgPqA+4DrAOtA50DrAOdA5wDtAOkA50DtAOdA60DpAO0A7UDpAO1A6UDqgOaA6UDqgOlA7UDmwOaA6oDmwOqA6sDtgOmA5sDtgObA6sDpgO2A7cDpgO3A6cDHAQdBAwEHAQMBAsEHgQcBAsEHgQLBA0ELARjBM0DLATNA4kEKgQrBCYEKgQmBCUEDwQOBBYEDwQWBBsEqAOYA6cDqAOnA7cDmQOYA6gDmQOoA6kDxgPVA9YDxgPWA8cDEAQPBBsEEAQbBBoEmQOpA9sDmQPbA9cDRQRaBFsERQRbBGEBGAQZBB0EGAQdBBwEFwQYBBwEFwQcBB4EfATlA+MDfATjA34EIAQhBN8DIATfA7oDJwQqBCUEJwQlBCIEdgSEBEUEdgRFBFYBPgREBCMEPgQjBCQEgAR/BCEEgAQhBCAELAQtBCoELAQqBCcELQQuBCsELQQrBCoEWgTVA8oDWgTKA1sEhQSCBNUDhQTVA1oEQARBBDsEQAQ7BDwEOgRCBD8EOgQ/BD0EOgQ5BEMEOgRDBEIEQgRDBEQEQgREBD4ESwRJAU0BSwRNAUgESgRaAUoBSgRKAUkESQRKAUkBSQRJAUsEPQEgAR8BPQEfATwBWAFXAUUBWAFFAUYBegR7BJAEegSQBI8EewR5BJEEewSRBJAEeQR4BJIEeQSSBJEETQRMAU8BTQRPAUYEVgRHBCMEVgQjBFcEKQQkBCMEKQQjBEcEVARLBEgEVARIBFcEYARKBEkEYARJBFgEWARJBEsEWARLBFQEVgRNBEYEVgRGBFUETAFNBEgETAFIBE0BhASFBFoEhARaBEUEUgTNA04BUgROAYwETQRWBFcETQRXBEgEQwRYBFQEQwRUBEQEXgFeBF8EXgFfBGABOQRgBFgEOQRYBEMEJAQpBCcEJAQnBCIEWQSJBM0DWQTNA1IEJAQiBFAEJARQBD4EjgSNBIkEjgSJBFkERARUBFcERARXBCMEzwNRBGEEzwNhBNID1ANdBE8E1ANPBMkDVgFFBGEBVgFhAVUBWwFdBF4EWwFeBF4B0gNhBE4E0gNOBMsDRwRWBFUERwRVBM4DHwR+BH8EHwR/BDAEMAR/BIAEMASABDEEVQFTAUEBVQFBAUMBVAFZAUcBVAFHAUIBMQSABIEEMQSBBDIE0AOxA7ID0AOyA8ID9QHrBOoE9QHqBNUB5QN8BH0E5QN9BOQDwAOuA7EDwAOxA9ADgwQzBDIEgwQyBIEEggQvBDMEggQzBIMEhQRcBC8EhQQvBIIE1gPVA4IE1gOCBIMEyAPWA4MEyAODBIEEXASFBIQEXASEBCgELQQsBIkELQSJBI0EwAPQA4oEwAOKBIYEYwQpBEcEYwRHBM4DQgQ+BFAEQgRQBD8E2wPcA9gD2wPYA9cDdwSTBJIEdwSSBHgELgQtBI0ELgSNBI8EkwQKBA0EkwQNBJIECwQMBJAECwSQBJEE0QPyA3sE0QN7BHoEiwSvA64DiwSuA8ADewTyA/QDewT0A3kE0APCA9ED0APRA4oEiwRiBM8DiwTPA8ED9QN4BHkE9QN5BPQDegSPBI0EegSNBI4E8wN3BHgE8wN4BPUD3gPaA9gD3gPYA9wDKASEBHYEKAR2BFcBIQR/BH4EIQR+BOMD4wPgA98D4wPfAyEErwOLBMEDrwPBA7ADkAQMBC4EkAQuBI8EcANsA2QDcANkA2gDbANwA3gDbAN4A3QDOQLvBO4EOQLuBC8C/QRpA3ED/QRxA/gE9wLTBMYE9wLGBPkC+gLmBLcE+gK3BA8D3wG4BL4E3wG+BM8B2gPeA90D2gPdA9kD/QPZA90D/QPdAwkEsAPBA8MDsAPDA7MDvgOsA7MDvgOzA8MD9APyA+4D9APuA/ADVwNTA10DVwNdA2EDvgO/A60DvgOtA6wDBAT2A/0DBAT9AwkE9gMEBAUE9gMFBPcDwAHYBNkEwAHZBMMBhgRiBIsEhgSLBMADWQIlBCYEWQImBE4CDgP7AucCDgPnAgkD5AIHAwkD5AIJA+cCDAPwAusCDAPrAgsDAAMQAwsDAAMLA+sCAwMRA0wDAwNMA00DTgNIAyEDTgMhAyUDJQMhAysDJQMrAy8DLwMrAzUDLwM1AzkDOQNDAzwDOQM8AzIDCAPmAvoCCAP6Ag8DBgPjAuYCBgPmAggD7gINAwoD7gIKA+oCEQMDA+oCEQPqAgoDTwMcAwMDTwMDA00DHANPA0oDHANKAwQDtgQEA0oDtgRKA7UETQNMAyQDTQMkAyADIAMkAy4DIAMuAyoDKgMuAzgDKgM4AzQDOQM1Az8DOQM/A0MDOwNFAz8DOwM/AzUDQwM/A1MDQwNTA1cD7wOUBJYE7wOWBPMDMgQzBDQEMgQ0BDcEMwQvBDYEMwQ2BDQELwRcBFMELwRTBDYEXAQoBEwEXARMBFMEKARXAVgBKARYAUwEhgSKBI4EhgSOBFkEigTRA3oEigR6BI4ExAO0A60DxAOtA78DtAPEA8UDtAPFA7UDuwOqA7UDuwO1A8UDqwOqA7sDqwO7A7wD9wMFBAYE9wMGBPgDBwT5A/gDBwT4AwYE+QMHBAgE+QMIBPoD+gMIBIgE+gOIBPsDxgO2A6sDxgOrA7wDtgPGA8cDtgPHA7cDmAQwATEBmAQxAQME/wMxATAB/wMwAS8BLwEuAQAELwEABP8DlwSZBJUElwSVBAIELQGXBAIELQECBAEEAQQABC4BAQQuAS0BmQSWBJQEmQSUBJUE5AOYBAME5AMDBOEDmgSeBBoEmgQaBL0DFQScBKAEFQSgBH0EnwSdBBcEnwQXBB4EvQMXBJ0EvQOdBJoEngSbBBAEngQQBBoEfQSgBJgEfQSYBOQDCgSfBB4ECgQeBA0EqASnBKYEqASmBKQEqgSpBKIEqgSiBKEEqwSnBJkEqwSZBJcErASpBC4BrAQuAS8BqgSrBJcEqgSXBC0BFQR9BHwEFQR8BBQElgSZBKcElgSnBKgELQEuAakELQGpBKoEpQSmBKcEpQSnBKsEoQSlBKsEoQSrBKoELwEwAa0ELwGtBKwEnwSkBKYEnwSmBJ0EfgQfBBQEfgQUBHwEdwTzA5YEdwSWBKgEnwQKBJMEnwSTBKQEmASgBK0EmAStBDABdwSoBKQEdwSkBJMEngShBKIEngSiBJsEmgSlBKEEmgShBJ4EEwSjBJwEEwScBBUEEwQQBJsEEwSbBKMEpQSaBJ0EpQSdBKYEIAS6A7kDIAS5A8gDuQOoA7cDuQO3A8cDuQO6A6kDuQOpA6gD+wOIBIcE+wOHBPwD6wPnA/wD6wP8A4cEVAMBBQAFVAMABUADmAGLA30DmAF9A44BjgF9A34DjgF+A5IBkwMOAgQCkwMEApQDlAMEAvoBlAP6AZYD/AEAApoB/AGaAWYBrgECAvwBrgH8AWYBlwN5AWMBlwNjAZUDiAN9AXkBiAN5AZcDiAN7AXMBiANzAYkDogGgAXQBogF0AXEBdQGgAaIBdQGiAXABjQOAAXEBjQNxAYoDjANnAW4BjANuAY4DjgNuAZYBjgOWAZADkQOpAZUBkQOVAZADjwO8AZQBjwOUAZIDjwO7AZcBjwOXAYsDkQOSA5QBkQOUAakBnQFrAZMBnQGTAaoBmwFoAWsBmwFrAZ0BfwGoAZ8BfwGfAW8BugG5AXUBugF1AXABuQG6AZABuQGQAY8BpQF+AXYBpQF2AaEBfgGlAaMBfgGjAXoBegGjAZkBegGZAWUBAgKuAZEBAgKRAf4BhQP+AZEBhQORAYQD+wH/AQkC+wEJAgUCEwIPAgUCEwIFAgkCjQF/A4ADjQGAA5ABhwMSAggChwMIAoYDhgMIAv4BhgP+AYUDqwEBAv0BqwH9AYMBAQKrAWUBAQJlAfsBgwOIAYMBgwODAYQDggOJAYgBggOIAYMDgQOHAYkBgQOJAYIDgQOPAZABgQOQAYADrwGwAYcBrwGHAYYBfwOKAYYBfwOGAYADfQOFAYQBfQOEAX4DiwOXAYUBiwOFAX0DhwGBA4ADhwGAA4YBjwGBA4IDjwGCA4sB8QRbAlAC8QRQAvAE8ARQAjoC8AQ6Au8EPQIzAi0CPQItAjcCuwQlAi8CuwQvAu4EugQbAiUCugQlArsEuQREAhsCuQQbAroE6wFIAkIC6wFCAt0BuATgAdMBuATTAb4EvQTQAc8BvQTPAb4E7QTOAc0B7QTNAbwE7ATZAc4B7ATOAe0E6wT1AdkB6wTZAewE6wT2AdYB6wTWAeoE6QHWAcIB6QHCAeQB4wHBAdUB4wHVAeoB2wTqBNYB2wTWAekB2wTpAdcB2wTXAdoE2QTEAdgB2QTYAdoE2AS9AcQB2ATEAdkEsATKAccBsATHAa8ErgTcAcgBrgTIAa8EQQJIAusBQQLrAdsB+AFAAkEC+AFBAtsBQAL4AeABQALgAT8C1wRCAhcC1wQXAtYE1gQXAiEC1gQhAtUE1QQhAisC1QQrAtQEMwI9AjkCMwI5Ai8C7wQ6AjAC7wQwAu4EPgI0AjACPgIwAjoC4QRLAjYC4QQ2AuIE4ARWAksC4ARLAuEEiwGCA4MDiwGDA4wBjAGDA4QDjAGEA5EBBwKGA4UDBwKFA/0B5wPrA+0D5wPtA+kD6QPtA+wD6QPsA+gDqQO6A98DqQPfA9sD4APcA9sD4APbA98DyQPKA7wDyQO8A7sDTwRbBMoDTwTKA8kDWwRPBF8BWwRfAWEBUwFVAWEBUwFhAV8BWQFUAWABWQFgAWIBXwROBGIBXwRiAWABTgRfBMwDTgTMA8sDywPMA78DywO/A74D4gPeA9wD4gPcA+AD3gPiA+ED3gPhA90D6APsA+oD6APqA+YDsgOiA+YDsgPmA+oDEQKHA4YDEQKGAwcC/QGFA4QD/QGEA4MBqgGTAZIDqgGSA5EDyATZAs8CyATPAskEyQTPArsCyQS7AsoEwAK2ArECwAKxArsC5wSmArAC5wSwAs4E6AScAqYC6ASmAucE6QTHApwC6QScAugEgQKPAsoCgQLKAssCfAN/AmsCfANrAsAEwQRtAmoCwQRqAsAE3wRgAmcC3wRnAggFCAVnAnsCCAV7AgcFBgWMAnoCBgV6AgcFBQWZAnkCBQV5AvkEBQWYAnwCBQV8AvoE+gR8AnEC+gRxAvsE+wRxAnAC+wRwArME+QQGBY0C+QSNAngChgJkAngChgJ4Ao0ChAJhAmQChAJkAoYCbAKLAogCbAKIAmgCjwKBAmgCjwJoAogCzQKaAoECzQKBAssCmgLNAsgCmgLIAoIC4wSCAsgC4wTIAvUEywLKAqICywKiAp4CngKiAqwCngKsAqgCqAKsArYCqAK2ArICsgK2AsACsgLAArwCwgK4ArICwgKyArwCuALCAr4CuAK+ArQC1ALQArwC1AK8AsAC0ALUAt4C0ALeAtoCXQJYAtoCXQLaAt4CUgJNAlgCUgJYAl0CPAI4Ak0CPAJNAlICNAI+AjgCNAI4Ai4COAI8AjICOAIyAi4CMgI8AjUCMgI1AisCKAIkAi4CKAIuAjICHgIaAiQCHgIkAigCSAJBAhoCSAIaAh4CuQS4BN8BuQTfAUQC9wFJAkQC9wFEAt8BSQL3Ad4BSQLeAUcC2wHrAeYB2wHmAcYB5wHLAcYB5wHGAeYBvwHiAeQBvwHkAcIB4QG+AcEB4QHBAeMByQHoAeUByQHlAcUB7AHeAcUB7AHFAeUB3gHsAUYC3gFGAkcCRgLsAdwBRgLcAUUC1wSuBN0B1wTdAUICRwJGAh0CRwIdAhkCGQIdAicCGQInAiMCIwInAjECIwIxAi0CLQIxAjsCLQI7AjcCOwIxAiwCOwIsAjYC4gTUBCsC4gQrAjUCUQJMAjcCUQI3AjsCTAJRAlwCTAJcAlcCFAIQAlcCFAJXAlwCEAIUAgoCEAIKAgYCAAL8AQYCAAIGAgoC+wFlAZkB+wGZAf8B/wGZAWQB/wFkAfoBpAF4AWYBpAFmAZoBpgF8AXgBpgF4AaQBfAGmAaABfAGgAXUBsAGvAW8BsAFvAXYBdgFvAZ8BdgGfAaEBpwGBAXABpwFwAaIBaQGcAZ4BaQGeAWwBqQGUAWwBqQFsAZ4BjAJ5AmUCjAJlAocCYgKFAocCYgKHAmUCigJuAmkCigJpAokCfgKOAokCfgKJAmkCxQKbAoMCxQKDAsQCmwLFAsYCmwLGAn4CjgJ+AsYCjgLGAswCzALGAp8CzAKfAqMCowKfAqkCowKpAq0CrQKpArMCrQKzArcCxwS0Ar4CxwS+AgQFwwK5ArUCwwK1Ar8CuQLDAr0CuQK9ArMCwQK9AtECwQLRAtUC1QLRAtsC1QLbAt8CXANgA98CXAPfAtsCUgNWA2ADUgNgA1wDVgNSAz4DVgM+A0IDRQM7AzcDRQM3A0EDzARbA1EDzARRA8sEywRRAz0DywQ9A9IE/wQ2A0AD/wRAAwAFOgNEA0ADOgNAAzYDRAM6AzQDRAM0Az4DwwQoAzIDwwQyA8QEwgQeAygDwgQoA8ME/ARJAx4D/AQeA8IERwMdAwUDRwMFA0YDHQNHA0gDHQNIAwADAANIA04DAANOAxAD0QQBA+0C0QTtAtAEzwTvAuwCzwTsAtAE9ATiAukC9ATpAvME8wTpAv0C8wT9AvIEtwQOA/wCtwT8AvIE5gT7Ag4D5gQOA7cE5QQbA/sC5QT7AuYE5QQaA/4C5QT+AuQE5AT+AvMC5ATzAtME0wTzAvIC0wTyAsYExQT1AvQCxQT0Ar8EtgQFA/gCtgT4Ar8ETAMRAwEDTAMBA0sDEANOA0kDEANJAwID0QT8BEsD0QRLAwEDtQRKAyIDtQQiA7QEtAQiAywDtAQsA94E3gQsAzYD3gQ2A/8EOANCAz4DOAM+AzQDQgM4AzMDQgMzAz0DxATSBD0DxAQ9AzMDAQVVA0EDAQVBAwAFzQRfA1UDzQRVAwEFsQRzAnICsQRyArIE4wSDAnYC4wR2ArIEjgLMAscCjgLHAoACygKPAn8CygJ/AskCfAPpBMkCfAPJAn8C9QTIAqAC9QSgAvYE9gSgAqoC9gSqAvcE9wSqArQC9wS0AscEswK9AsECswLBArcCtwLBAroCtwK6ArACzgTKBLsCzgS7ArECAwXTAr8CAwW/AgQFAgXdAtMCAgXTAgMFvAGPA4sDvAGLA5gBuwGPA5IDuwGSA5MBJwEkAREBJwERARQBKgEpARYBKgEWARcBAwEEARcBAwEXARYB/gABARQB/gAUAREB6wDuAAEB6wABAf4A2ADbAO4A2ADuAOsA8ADxAAQB8AAEAQMB3QDeAPEA3QDxAPAAxQDIANsAxQDbANgAygDLAN4AygDeAN0AywDKALcAywC3ALgAsgC1AMgAsgDIAMUAnwCiALUAnwC1ALIApAClALgApAC4ALcApQCkAJEApQCRAJIAjACPAKIAjACiAJ8AeQB8AI8AeQCPAIwAZgBpAHwAZgB8AHkAkgCRAH4AkgB+AH8AfwB+AGsAfwBrAGwAbABrAFgAbABYAFkAWQBYAEUAWQBFAEYARgBFADIARgAyADMAUwBWAGkAUwBpAGYAQABDAFYAQABWAFMALQAwAEMALQBDAEAAMAAtABoAMAAaAB0AMwAyAB8AMwAfACAAqgGRA5ADqgGQA5YBbQGOA5ADbQGQA5UBagGMA44DagGOA20BggGNA4oDggGKA3IBfQGIA4kDfQGJA3QBewGIA5cDewGXA3cBdwGXA5UDdwGVA2QBAwKUA5YDAwKWA/kBDQKTA5QDDQKUAwMCZAGVA5YDZAGWA/oBcgGKA4kDcgGJA3MBPwLgAbgEPwK4BLkEPwK5BLoEPwK6BBwCgwLjBPUEgwL1BMQCjQIGBQcFjQIHBXsCGALWBNUEGALVBCICIgLVBNQEIgLUBCwC9gHrBOwE9gHsBNoBHAK6BLsEHAK7BCYCWgLxBPAEWgLwBE8C2gHsBO0E2gHtBNIBdQL7BLMEdQKzBHcCoQL2BPcEoQL3BKsCgALHAukEgALpBHwD/wLkBNME/wLTBPcC8QLPBNAE8QLQBO0C2ALIBMkE2ALJBM4CbwLBBMAEbwLABGsC5QL0BPME5QLzBOgC3AICBQMF3AIDBdICdAKxBLIEdAKyBHYCyQLpBOgEyQLoBJ0CsAK6AsoEsALKBM4EmAIFBfkEmAL5BHgCzgLJBMoEzgLKBLoCGwPlBOQEGwPkBP8CeQKMAgYFeQIGBfkERgO1BLQERgO0BCMDmQIFBfoEmQL6BH0CAgPRBNAEAgPQBOwCXgPNBAEFXgMBBVQDIwO0BN4EIwPeBC0DggLjBLIEggKyBHICLQPeBP8ELQP/BDcDfQL6BPsEfQL7BHUCqwL3BMcEqwLHBLUC0gIDBQQF0gIEBb4CtQLHBAQFtQIEBb8CZgIIBQcFZgIHBXoCnQLoBOcEnQLnBKcCKQPDBMQEKQPEBDMDSwP8BMIESwPCBB8D9gLFBL8E9gK/BPgCNwP/BAAFNwMABUEDAgNJA/wEAgP8BNEEWgPMBMsEWgPLBFADBQO2BLUEBQO1BEYDUAPLBNIEUAPSBDwDGgPlBOYEGgPmBPoCZwVrBWYDZwVmA5EF6ALzBPIE6ALyBPwCBAO2BL8EBAO/BPQCMgM8A9IEMgPSBMQEDwO3BPIEDwPyBP0CaAP9BPgEaAP4BHADjwVnBZEFjwWRBZIF3wJgA1sD3wJbA9gCXQLeAtkCXQLZAlUCFAJcAlYCFAJWAg0CkwUPAhMCkwUTApQFlgWhA54DlgWeA5cFlAUTAg4ClAUOApgFmQWZA9cDmQXXA5gFmQWTAw0CmQUNApoFmgUNAlYCmgVWApsFnAWmA6cDnAWnA5sFnAXgBFUCnAVVAp0FngWaA5sDngWbA50FngXZAsgEngXIBJ8FoAWkA6UDoAWlA58FoAXYAlsDoAVbA6EFoQVbA8wEoQXMBKIFogXMBFoDogVaA6MFpAXmA6IDpAWiA5UFpgUVAg8CpgUPApMFpgXZA/0DpgX9A6cFqAWHAxECqAURAqcFqAX2A/cDqAX3A6kFqQX3A/gDqQX4A6oFqwXpA+gDqwXoA6UFrAXnA+kDrAXpA6sFrAXNBF4DrAVeA60FrgX7A/wDrgX8A60FWwLxBAIFWwICBdwCrwX6A/sDrwX7A64FsAX5A/oDsAX6A68FsAXxBFoCsAVaAqoFMgUTBRYFMgUWBTMF6AHhAb0B6AG9AcwBOgUNBQoFOgUKBT0FyQG+AeEByQHhAegBLgUMBQ8FLgUPBTAF8gHxAb4B8gG+AckB8QHyAdAB8QHQAc0BPgUVBREFPgURBTsFNwUpBRMFNwUTBTIFvQS8BM0BvQTNAdABPAUdBR8FPAUfBUAFvAS9BNEBvATRAdQBPwUeBSAFPwUgBTkFMAUPBSMFMAUjBTUFPwUOBSIFPwUiBUIFQQUhBQ0FQQUNBToFOwURBSoFOwUqBUMFQAUfBSwFQAUsBUQFFAUxBTQFFAU0BRgF8AHtAdQB8AHUAdEBCQUtBS8FCQUvBRAF7QHwAcsB7QHLAb8BKAU4BTEFKAUxBRQFEAUvBTYFEAU2BSQFvwHLAecBvwHnAeIBGgU6BT0FGgU9BRkF4gHnAcoB4gHKAcABHAU+BTsFHAU7BRsFsATYBMABsATAAcoBFwU8BUAFFwVABRIF2ASwBMwB2ATMAb0BDgU/BTkFDgU5BQsFHgU/BUIFHgVCBSYFJQVBBToFJQU6BRoFGwU7BUMFGwVDBSsFEgVABUQFEgVEBScFbgVtBUoFbgVKBU4FcwVyBUYFcwVGBUsFdgV0BUcFdgVHBU0FXwVVBVAFXwVQBVoFYQVXBVEFYQVRBVsFVwVhBV0FVwVdBVMFYgVYBVQFYgVUBV4FWAViBVwFWAVcBVIFVgVgBVkFVgVZBU8FTgVYBVIFTgVSBUgFWAVOBUoFWAVKBVQFTQVXBVMFTQVTBUkFVwVNBUcFVwVHBVEFVQVLBUYFVQVGBVAFTAVWBU8FTAVPBUUFTgVIBW8FTgVvBW4FTAVFBXAFTAVwBXUFTQVJBXEFTQVxBXYFRgV8BX0FRgV9BVAFjAONA4IBjAOCAWcBHgWFBYAFHgWABSAFIQWJBXoFIQV6BTYFNQUiBQ4FNQUOBTAFCwUuBTAFCwUwBQ4FqAGbAWcBqAFnAYIBfwFoAZsBfwGbAagBMwUXBRIFMwUSBTIFJwU3BTIFJwUyBRIFKgU4BXMFKgVzBXQFdQVvBUgFdQVIBUwFTAVIBVIFTAVSBVYFVgVSBVwFVgVcBWAFYAVqBWMFYAVjBVkFLwUNBSEFLwUhBTYFLQUKBQ0FLQUNBS8FtQG0AWgBtQFoAX8BtAG1AYoBtAGKAYQBFQU0BTEFFQUxBREFOAUqBREFOAURBTEFdgVDBSoFdgUqBXQFQwV2BXEFQwVxBSsFeQUrBXEFeQVxBXgFdAVzBUsFdAVLBUcFRwVLBVUFRwVVBVEFUQVVBV8FUQVfBVsFYAVcBWYFYAVmBWoFYgVsBWYFYgVmBVwFbAViBV4FbAVeBWgFjgVdBWcFjgVnBY8FYQVrBWcFYQVnBV0FawVhBVsFawVbBWUFfQVPBVkFfQVZBX4FfAVFBU8FfAVPBX0FjQVwBUUFjQVFBXwFbgVEBSwFbgUsBW0FRAVuBW8FRAVvBScFJwVvBXUFJwV1BTcFgwUoBRQFgwUUBYIFgQUWBRMFgQUTBYIFfwN+A4QBfwOEAYoBfgN/A40BfgONAZIBjAUJBRAFjAUQBYsFiwUQBSQFiwUkBYoFegU1BSMFegUjBYoFiQUiBTUFiQU1BXoFiAVCBSIFiAUiBYkFiAVBBSUFiAUlBYcFhwUlBRoFhwUaBYUFhQUaBRkFhQUZBYAFswGsAZIBswGSAY0BrAGzAYEBrAGBAWkBfwUcBRsFfwUbBXsFeQUsBR8FeQUfBXsFcwU4BSgFcwUoBXIFNwV1BXAFNwVwBSkFgwWNBXIFgwVyBSgFeAVxBUkFeAVJBXcFdwVJBVMFdwVTBYYFhgVTBV0FhgVdBY4FXwVpBWUFXwVlBVsFaQVfBVoFaQVaBWQFfgWEBWQFfgVkBVoFJgWHBYUFJgWFBR4FGAWBBYIFGAWCBRQFDAWMBYsFDAWLBQ8FQgWIBYcFQgWHBSYFbQV4BXcFbQV3BUoFKQWDBYIFKQWCBRMFSgV3BYYFSgWGBVQFVAWGBY4FVAWOBV4FUAV9BX4FUAV+BVoFcgWNBXwFcgV8BUYFHQV/BXsFHQV7BR8FXgWOBY8FXgWPBWgFKQVwBY0FKQWNBYMFLAV5BXgFLAV4BW0FQQWIBYkFQQWJBSEFaQGBAacBaQGnAZwBnAGnAYABnAGAAWoBDwWLBYoFDwWKBSMFjQOMA2oBjQNqAYABKwV5BXsFKwV7BRsFWQVjBYQFWQWEBX4FNgV6BYoFNgWKBSQFhAX9BGgDhAVoA2QF/QSEBWMF/QRjBWkDZAVoA2QDZAVkA2kFagNlBWkFagNpBWQDZQVqA2YDZQVmA2sFaQNjBWoFaQNqBWUDZgVrA2UDZgVlA2oFawNmBWwFawNsBWcDaAX+BGcDaAVnA2wF+ARxA3kD+AR5A5AFcAP4BJAFcAOQBXgDsQWgA6MDsQWjA6MFsgWfA6ADsgWgA7EFlwWeA58DlwWfA7IFkgX+BGgFkgVoBY8F/gSSBZEF/gSRBWYDbgPdBP4EbgP+BGYDeAOQBbIFeAOyBbEFpQXoA+YDpQXmA6QF2gOTBZQF2gOUBdgD2AOUBZgF2AOYBdcDkwOZBZgFkwOYBQ4CmQOZBZoFmQOaBZgDmAOaBZsFmAObBacD4AScBZsF4ASbBVYCpgOcBZ0FpgOdBZsD2QKeBZ0F2QKdBVUCmgOeBZ8FmgOfBaUD2AKgBZ8F2AKfBcgEpAOgBaEFpAOhBZ0DnQOhBaIFnQOiBZwDnAOiBaMFnAOjBaMDoQOWBZUFoQOVBaID2QOmBZMF2QOTBdoDFQKmBacFFQKnBREC9gOoBacF9gOnBf0DhwOoBakFhwOpBRICEgKpBaoFEgKqBVoCdgNjA18DdgNfA9wEzQSsBasFzQSrBV8D5wOsBa0F5wOtBfwD3QKuBa0F3QKtBV4DAgWvBa4FAgWuBd0C8QSwBa8F8QSvBQIF+QOwBaoF+QOqBfgDYQN0A3gDYQN4A1oDsQWjBVoDsQVaA3gDdQOWBZcFdQOXBXkDewOVBZYFewOWBXUDlQV7A3cDlQV3A6QFdgPcBN0EdgPdBG4DbwPdBNwEbwPcBHcDXwOrBaUFXwOlBdwE3ASlBaQF3ASkBXcDmwSiBLMFmwSzBaMEoAScBKwEoASsBK0EqQSsBLMFqQSzBaIEnASjBLMFnASzBawEEAQTBBIEEAQSBA8EDwQSBBEEDwQRBA4EDgQRBDUEDgQ1BDsEOwQ1BDgEOwQ4BDwEPAQ4BDcEPAQ3BD0ENAQ6BD0ENAQ9BDcENgQ5BDoENgQ6BDQEUwRgBDkEUwQ5BDYEYARTBEwEYARMBEoESgRMBFgBSgRYAVoBWgFYAUYBWgFGAUgBdQRFAVcBdQRXAXYEIgF0BDwBIgE8AR8BdAQiASEBdAQhAT8BPwEhASsBPwErAT4BJgFHAT4BJgE+ASsBcgQWASkBcgQpAXMELAEqARcBLAEXARkBGQEXAQQBGQEEAQYBcQQDARYBcQQWAXIEcATwAAMBcAQDAXEEBgEEAfEABgHxAPMA8wDxAN4A8wDeAOAA4ADeAMsA4ADLAM0AuAC6AM0AuADNAMsAugC4AKUAugClAKcAkgCUAKcAkgCnAKUAlACSAH8AlAB/AIEAgQB/AGwAgQBsAG4AbgBsAFkAbgBZAFsARgBIAFsARgBbAFkASABGADMASAAzADUANQAzACAANQAgACIAZQQfADIAZQQyAGYERQBnBGYERQBmBDIAZwRFAFgAZwRYAGgEawBpBGgEawBoBFgAaQRrAH4AaQR+AGoEkQBrBGoEkQBqBH4AawSRAKQAawSkAGwEbASkALcAbAS3AG0EbQS3AMoAbQTKAG4EbgTKAN0AbgTdAG8EbwTdAPAAbwTwAHAE3wTBBG8C3wRvAmACwQTfBGMCwQRjAm0ChQKKAm0ChQJtAmMCiwKEAmACiwJgAm8CbAJhAoQCbAKEAosClQKUAmEClQJhAmwClAKVAnMClAJzAnACsQSzBHACsQRwAnMCswSxBHQCswR0AncCkwKQAncCkwJ3AnQCkAKTAm4CkAJuAmICYgJuAooCYgKKAoUC9ATPBPEC9ATxAuICzwT0BOUCzwTlAu8CBwMMA+8CBwPvAuUC5ALwAgwD5AIMAwcDEgMVA/ACEgPwAuQCFQMSA/kCFQP5AvYCxgTFBPYCxgT2AvkCxQTGBPICxQTyAvUCFgMXA/UCFgP1AvICFwMWA+MCFwPjAu4C7gLjAgYD7gIGAw0DDQMGA+ICDQPiAvECNAUtBQkFNAUJBRgFFQUKBS0FFQUtBTQFPgU9BQoFPgUKBRUFPQU+BRwFPQUcBRkFfwWABRkFfwUZBRwFgAV/BR0FgAUdBSAFPAU5BSAFPAUgBR0FOQU8BRcFOQUXBQsFCwUXBTMFCwUzBS4FLgUzBRYFLgUWBQwFgQWMBQwFgQUMBRYFjAWBBRgFjAUYBQkFAgASABkAAgAZAAYABgAZABsABgAbAAgAHAAJAAgAHAAIABsACQAcACEACQAhAA4AFwAEAA4AFwAOACEAGAAFAAQAGAAEABcAEAAAAAMAEAADABQAEQABAAAAEQAAABAAIgAPAAEAIgABABEAIAANAA8AIAAPACIADQAgAB8ADQAfAAwADAAfAGUEDABlBGQEZARlBB4AZAQeAAsACwAeAB0ACwAdAAoAGgAHAAoAGgAKAB0AEgACAAcAEgAHABoA",ka:"/////v/////////9/Pz9/v78//////////////r7+/r7/Pr////9//////7/9Pj5+fn79v/9+Pf//////v8uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi7t8vP3+Pnx/Prx7/f3//78++Tq7fP29+r18+vn8Oz5+fjt3uTm7fL13+fl3Nzk5O709ubN2dvj6vHQ09POydPU2+js2r/HytHX4L/Hxr/Cy9Di5ObWv7/AwMHBv7+/v7+/v8DDwL+/v7+/v7+/v7+/v7+/v7+/v7q6urq5ubq6urq6urq5ubm6tbW1tbW0tba1tbW1tbS0tLWsrKyrq6usrq2trK2rq6urraalpaSko6anp6empqSjo6OmmJiZnJybmZqampmZlZ2cnZSOjouKjI2NmJiYk5aTlZSYlX55en2AiXOJi4WEhoqRkYiLTUtQV19pUGljXllra4J5Z2syOC81NDMyMzY2Li4uLi4uNi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uSS4uQS4uLi4uLy4uLi4uLi4uLi4uLi4uLi4uLjY7RDhQS0s8/vz6+fWbintTQqT////99eTZ3L+/urWrpJiVjHQ2Li4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi7///8u//fp29+/v7m0qqOdl419LjYutau6v8DO3+rwaWN5eW9odXh2jl9gjW1igndlhIpKS0pIRkZEPzs9Oj9YYFxSWVdKRQ==",ba:"//////////////////////////7//v7+/v////7//////v////7+//z9/Pz//v78/v7///z//f3+/v/8/fv7/f77+v39/v/7//v8/f39+vz5+fr8+vn8/P79+f7z8vX29fH08vHy9/T09/b39vTy7Oju7ezq7Ozp6fHr7fHw8O7u5d3X5uLb2t/f2+To5OTo6Obk5NbTxN3W1tDS1tDa39nZ3eDVxtrDwbfHwsO+vcrEx8XHycXGubXKuLSxsLO0sbK4tbKwtLWwsbGwtrGurKyrrayrrqutq62tq6utra2tqqSloqekpKmjp6WnqKWkpqaoppyVl5GXl5WgmZiXmJqWmJqZnZiKioiHiYuHkI2HiIeJiYuNi4uLdHRwdXR1dHV2cG5xcnJyd3ZzdTMzMzMzbGplZlxwb2lsbG1samxoaWlqbHFwaXBtbWdsbEprZmllZmVnaHFwZXFeXWFdYF1gXDMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzQzMzQzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzNDMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzNTMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzQzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzQ0MzMzNDMzMzMzMzMzMzMzMzMzNDMzMzM0MzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzM1Mzg4Mzc3MzgzOTg4ODk7QEE+PkJJQzMzQT4+Q0MzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzNWMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzNDM2T0M0MzNvPjMzMzMzXzM0N0tJM1k3NVhHMzU3QzY0M0FRT2NnTWppa2dta0lLOFNFZFpaWVtdNFFNaUpJSmNMSz////7+/ffx6uHIsqylmYx2b29sMzMzMzMzMzMzNDpSR2heNDMzMzM4TTMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzM0MzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzNDMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzNDMzMzMzMzMzMzUzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzQzMzM=",od:"AAAAAAAAAAAAAAAAAAAAAAAAAAEAAgIDAwAAAAEAAAAAAgAAAAECAAUDBgYBAgIFAgIAAAYABAMDAgEHBAgIAwMHCQMDAQAIAAcGBQQDCwYMDAkGCwsFBgIDDAIXGhUTFBsWGhsaEBcWERIPEhYZJy4jJCYqJicrLBwpJRwfHyIiNENRMjtISj9ASTcuNTUuLjI2N1FYdkVSU15ZUl1KQU1MQz5Uc0t5e45veHeBg2p0b3JubHNxi5RqjpWam5WVmpeNkpiclZKcmpuckZqfoqKjoaKjn6OhoqCgoqKhoaChpK2qr6msrKatqauoqKysqamnqra/vMS9vcCxuru9u7i9u7q7tbzNztDSz8zRxcnQz9DNzszKzcvN6Ojs6enn6Obn7O/r6erq5+jo6PLy8vLy7e3t7vHs7fLy8e/x8e/y8vHv7+7u8e3p6uzt7fHt7e3t7e3s7Ozr7ent7u7t7Ozr7VlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVpZWVpZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWllZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVpZZFp0XWVthl7hy5plwY2+pql83eTnhtu0477imVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZ8llZWVlZWVtdWVnyWVldjVlZytt2afOitXJpjWJZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVphWVlZWVx1WVnjzWBmsLVgt2dzWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZW1paWllZWllZWVlZWVlZWVlgW1lbWllbWlpb4t5teJabwb9vk15ZclxZW2ZdWquVfKmwd7/P457Q5OJ33llZWVlZWVlZWVqnxFlZWVlZWVlZWVlZ4dNZWVny8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLz8vPz8vPz8vPy9PPz9PT09PPz8+vy8fLy8/T08vPy8vHy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vHy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLz7+/z8vLr7vLy8vLy6/Ly8+/y8u3z8+3y8vPz8vPz8vLw8urr8eno6unq6fT19PHo7fHw9PDv8vLz7PT09O305OwAAAICBBAcKzxtmKGru8vn7e7s8vLy8vLy8vLy8/Tv8evt8/Ly8vLz8PLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8llZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZ0pZaa9irWVlZWVlZWVlZWVlZWVmlaFlZyGlaWVlZWVlZWVlZWVlZWVnVWVlZWVlZsllZWVlbXFlaWeVZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWllZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWllZWVlZWVlaWVtZWVlZWVlZW1laWVtZWllZWVtbW1pcWVpZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVrqXlvf3Ojy8uPk5vDy8vLy8vLy8tvn3uLq6+zU6ODq6eXy8vI=",mel:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////AAAAAAD//////wAAAAAAAAAAAAAAAAAAAP////////////////////////////////////////////8AAAD/AAAAAAAAAAAAAAD/////////AAAAAAAAAAAA/////////////////////////////////////////////////////w==",E:{kol:{yatak:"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",koltuk:"eyGxQBvvNR4pQcjyoxzIQH3zLSDrQCLx8h7KPljoLyBsPzvpZiERQN7q2CF1QATteh02Pt7nFBytPb3npBoQPfTn5iKsPTDwtx8rPtPzIh7EPZD0SBukPDvzShrUO4LxlhnLOqHvgCEPPknysiCqOsrp5SFZO6zq6iI+PCjsSCM6PRzuhR8lOlfpER7VOWrpbhmRObLrKhnWOcHsLRk/OgfubRydOaPpEiQhO13xVCF1O+b00x/GOqr1OR2kOVv0HxwLOZ7yTRtFONHwAiORO1vzPiLWN/3qLiOkOOjrMCSBOW7teiRwOmTv4iA5N5HqsR/rNqHqSRsGN87s6xpLN9Pt0xqWNybvNR7CNtTqIiUPOWnyiyI5ObP1RSGWOE720R75Njv1qh03NqrzuxyMNdjxPyRvOUD0RSOVNTvsSCRuNjPtViVSN7vuniVBOKLwOCLsNMPr/yCNNLPrrhyNNLbtTxzCNLLuMBwKNRfwfR9vNOHrmSz1IRAh7y4EInshLC5yIhAiBi15IsshGS0hJMkgXi5CJAkhJC+VI68gsSx0I1Qg1ywcJBYfWy9kJDsfrC75JJYfkS1MJfke1y5hJfoery9gJJ8e9SyLJHAeXC3RJJgfpiwuIxggoCy/Icogzy8QJEEeWy8FJP0eKS8jI0Ig+S7OIRQhBS0MJCke2yy8I9cemSziHoYi4yziH8IisyxFHpoiOC7zHhYjNS5vHiwjcC28Hegivi3oHwMjSi3/H/Eibi3ZHRUjSy3WH+Yiwiw8HtEiFC5XHkEjvC22H/MiDy7THiMjrizJHq4iiC2XIhMivy1nJAchLS5+JRUfAS4VJbof6yytH7ki9C1hISYgCS6JIrEfoi6XI6wdUy4TI2Ie3iwiILcijyxOHzEidC49H8wiyC0WIAEjci7CHrIinCztHiEiTC0/IPEieS3UHTMiry0+H1QhWi3AIOcimCzrH5Mhqi7OHwoi4y2lIOgirC4RIFwiiCwkILsh1CyhIJMiOC8zJMQfdi6xJBYgQS2ZJPMfNi+/I4UfyyySI1YfySznI4of4S3hJCogIy7PIvketC0YJE4hGS/3ImogcS78I1YhHy9kI9UgCC40Is8frC20I48hoCy6Il0gEC/BIoIg1CwXIXAijCzBIJAhvi7AICci7C0oIcsiuC6WIMIhmyyjIF0hWy01IcQiuy1LIAUhCy4KItMfoixtIn0gBy0RI4shnSyRIsEgZy6eI48hBS2AI1UhGS8lI/4goiz0IqcgDC/NIikhVC4qI7ghmS0/I9IhDC92Iq8grSxXI+0fuiyfIx8gyS2WJLogGC6TIoUf/y1gIsgfoyzuIj4gqiw1I4kg/yzcIxUhLC/aI10gYy5uJKMgJS1KJIUgNy9mIwYg3iyZISoizi4wIQEixi7rIJYhYS29IXUixC2VIN0gjiwnIXQh/i2nIXsinCz7ID8h1yxRIVMiyS72IBgiwS7EIKwhWy1uIaQivS13IPggjCzxIIgh8S1fIaoinSzOIFIhkC1VHrIhoCyEH78h2y1WIPIikS5JH0simS6sH5IiVi18IOki1ixkIKQijiy+H+AhXi1lIS4gTC2oIrQf7y1+I8IdmS0YI3QeCy3VHcEiAi3kHe8iAi0LHh8iNS1jH0QhXy3pIgMfTS1LItQfUy0NIt0fQS1ZIAQhVS27IoIfRi12ItgfPC2uIM4gOS2KIPMgFy2uHpkhRi6FIC8hTS6eIAwhnS6bIvwfqi66IqEfKy6BHukhxy4NIyUfGC4KHoEi0C34HSwj3S5UI44eQy5bIDohoC5nIg4gOC5RH40hpi4xIiAgjC+VI5wdpC65ItkfmC5qIXUg6y3oHRYjTS3JH8YiYS34HSkj4iw+Htoi8y1THisjsi2jH9wi9y29HhAj0Sy3Hq8iBC2YH68iES0HHvsiwy0XHjkjWS23HhcjWy1GHikjuC5GIOMhtS6AID0iwS3/Hxgh2SzfIIIi6i3qINkiXy3+INcinyxaIHAhiiyGIJ4hVC0BIBQhQy4IIEghCDE2IQkiRDNpIdwhqjLLIX8igjGHIYoiOzG8I5IhiTIAJHohNTNoI9IgyTAyIx8hXzDvI2cf5jJEJD4fOjI6Jb0fxzCLJeIeUDL3JcweqDK4JBQeEDBjJHge+TDYJMwfxDD0Itwg/DD5IMAhyjI6JNYd7TLQI+8eOTMTI3sgPjMQIWMhMDANJC0efTCSIxMfnjFgHowj5zErH4EjrjHnHaIjIzObHmEjOzP9HXEjijI7HaEjzDJFH28jWTJdH4AjiTJkHcYjWDIwH3AjyDHmHbsjFzP0HZUjtTIeH2IjETN3HnkjsDFSHpUjGzLWIawi5zEIJKohiTHlJRIfjjFAJeAf8jECH3AjCTKiIP4g2zFyIgQgoDE+Iz0dtjH2IoUe3zFjH38jfDGvHlEjQjPaHjIj0zJ0H2wjTzNUHhcjejEUHkgjWTKKH4gjbzIvHfAiPjK+Ht4hUzL3H3ojVzFLH8AiPzNWH1wi1DLvH1MjTzOnH74iZTF8H/0iyjHYH18j9TIfJJkfQDLoJC8g/DCEJDogBTOsI1EfgTBoI5UfdzDMI9QfljHrJFggqzHAIvwe7jGgI/AhQTPcIqYgkTKMI8UhOTMpIwoh2jEAIi8gADLvIjEi0zBeIkAhQTN2ItwgqzE3IDUjTDEKIMkiSTM0IIYi2jJoICQjQzP7HxAiPDHuH4giSTJuIF4jKTKmH5Eh7zFEIYwg5zCyIWMhdDFDIiwi9zDZIawhjDL0IgIidTHFIv4hMjO8Ikgh6TCDIoIhNjMlIowhljJ2IjgiCzJ3Il0iMTO6IQghtDAbI7IguzBhI+Yg0jFZJEQh1jF2IuIf3DE+IhogyjDCIgsh1jDyIlMhUTFYI8QhKDOkI5cgeTJJJB8hKjHzIzUhKzM9I0sgkzHIIP4iRzOxIE0iRTNtINwhNjITIRwjJjIGIIwhMjGEIIoiyTIGIeciKTFaIE8imTF+IBsjSTNzIG4iQjM2IPwhRTLGIEgjJDLZH5AhQTFNIKoi1zK+IBAjMzEkIGgiUDLNHTwiaDG0Hvgi1zKWH10jSTOxHrAiTzMqH/wiVzKmH3wj0zGJH3EjcDEVHywjhzGfICghSzGKIlEglTB5I2IdDzEUI7MeCzJXHa0jJzJwHcsj1DFQHQwjszHVHhAiAzHcIjAfSTESImsgXzFUIb8gnzGwH8chOjGCIjkgQTFVImUglzETILshnzHjH8MhyDHqHWsiqzLmH5chqjIPIIohfTJZIhogeDKUIuMf2jINHkEiXjLzIgIf+zJlHeYi5TKJHbAjSDIwI4gerzK1H50hgzICIjUgwzLiHushjjJZIYcggTLLIzsdgzKLIgogkzK5IPkg9zJkHYUjVzIZH2cjiDKFHc8j7DHRHbcjADPsHZwjrjIVH1gj8zJeHn4j1zFBHpUj+zH1HmcjQjKIHcoj0DKUHbMjajJTHp0jdzLgHb8jQTPAHywiTTP9H5wiLjJhH6AhvTENIEoj1DIzIDojTDIqIGwjRDG4H6ciVjHTH+AipjFmH9YhtTJyH6whkTRQIpAgazZ0IvAfKza0In0gJzWhIs4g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dipPIGkbPivTHv0Z+ytnHgscUyu6HdcaiCqbH+4bait6H6oc/CrBH4wcTSpDH1Ybbyq9HusawyoXHs0a1SuJH8kZRSslHTIc1iofHWEclitkHdob+ytLHu4a3CviH3wZBSzsHlga9ytHHw4aAiwPHzga2SvQHWgbByxJIFUbAixvICwbuSsQH4IcgSukHtsc5yr7HTEdAywjIIAb5CuBHxocJSz8IJga9yvCIPsaPCs9HhAdiCrKHqcbtiqXHb8csypFHRIcoCpWHvschCoVHz0clyrcHqYcqyqoHaAbmCpPHksbtSpIHWgctCoOHgodeyoqHjcckCrHHZQcrystIA0cJitBIC0cMSxsHxcbSCoLH5safyr8H68bJCqKHx8bVitwHkkatiqUHlkaCyy7HoEa+ivsH7MbqywwIlshpi40Itgh0C71I+cgxiy4I40gbS/3JLAeMy36JMke/yx9JFkfAy/IJHUfnyyMH5EiEy54HwcjwSxRH6Ii9i1MH/4iNC6xH/oikyzNH1wi8CxCJLkf2C6EJPkf2C5hI0ghtiwvI/gghCxcIPwhgS78IIUihizfINIhyi4DI3AhsSzIIh0hZi5xILMi2i61IxYhwSx5I9Ig1SzlI1EgyS40JIwgkyxTIcQhii5wIU0iiSwXIc4hhS41IW4iWy4HIMwiiiwKICUi7i1BH+4izyxBH58iVC0SHwUjeC68IJ8iiSyvIN0hNTFbIUwiEjObIS4i8zLQIzUh9zB4I2EhmjJcJQ0eMTDxJGYejjBUJKYfojLLJHofpzHXHnsjCzP8HlkjvTG4Hncj7zLpHmIjHzMyH0ojmTEYH24jojAsJAggvDKYJOkf9DLbIqshIjGaIsUhizG3HzMjKDNUINciejEvIA0j/zJTIt4hKzERIvAhJzPMHwQj8zJ4I3ohDzEmI5Uh6zCvIxkh5DIBJOQgYDGwINQiGzPfIJ0iaDFnIO4iIjOXILwiKTNuHy4jkjFcH1Qj4jLUHmIjzTGuHngjYjK1HoMjKTMbIOoigDHwHxsj1TSFIrogUzaZIjkg9DVxJGofNjQ1JPcfFTUxJg0dGDM9JcsdkDP1JLAeWzVUJfgdijVFH7EhzzZOHzYhnjUiH7AhzTY4H1Eh0TaFHyIheTWLH6IhxTPTJAUfhTUNJWUeITbqI8gfVTTSIzogQzVkIGshuTYJIccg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8zTEI2cZ6jTgJkoaYDYoJsYZxza4JGQZwzaJJCsaozW+JtsZ9Cz7IZkWcy1FIpsX8TIfJnAdhS0WJzgZljaiJTAZ8jCaJx0bBi8aJ0QbKDRHJ9oZ3itzI7IUIS3AIikV2S1bIuwVTS6tIkMXZy5QIzMZ6S3RJkwbzzQNJ3sZNDZLJhIZxTaOJe4ZhTXgJi8Ziy3VIr0Yey1UI7QZfjT0Js0b1TFcJ+kaBjBaJzwbcjOJJ0QaHivnJHoVrCt8JTkYsTRLJ54YbDUGJ2gYFjTXI24aJzLMJjAdPi4uKPMVrjJXJ5waxzL4JsgbejNKJ1AbUzNKKM4VGjHAKPsVTy+AKA0WoTKKKNwV3jGvKOkVBi2WJ5sV8jMFKLoVZjV3JTgUBjUZJIMV+TRqJ5AVUCvTJEwYczJlJsIdRTC2KA0WejLLJzAZjDWgJPcUXja8JfoXNjDeJoQc9THuJjwcRzQfJ9saQTPaJwMZ0C+vJ3sZpDHZJ1cZSi+xJpocHDE+J4EcIS6pJrUc+jOPJ80YwS52J3IZVzBpJo0d6TSOJosc6CxNJMUefi0TJVAfyC4dJU8fcC9xJPkecC8WJKoe6izlI4EeFS5BJWcfay5OIx8ewy1SIxQe9y6eI0AeGi3AJAgfMy/UJC8fMS2ZI0AeTi/MI2wesDEzI70diTGjJVMfZDDUI5QeyzITJEUekzIEJfMebDClJCQfWzJ8I8gdGDFJI+IdfTfgJJAbGDezJREcnTLLIwQeszB+IzweeTPoI9kdRDU2JAgdZzWLJAwdSzMVJBUePzN+JEce1DN5JWwetTOgI5Ed/DTmI/scczMJJWYePzWgJaIdajbYJXEc3jXtJMAcXzTbJUweSjSUIycd2jTsJQkedTUGJTgdKjcLJFob4DU+JEMcbzbmI74bxTbZJUkcWzdgJdQbATaKJaEcyDKPJKIeMjKUJUMf3DAnJU8fQTAnJOMebTdkJGUbyjV4JKUcyzbiI4IbGjYFJPwb+yU9N2PzqCNGN1j2biKrNsP25R+mNPH1yx7KM3r0wh05M7TyQSWPNw31nSReM1jthSVpNFPuMyZqNeLvUyZrNq/xjiOUMu7scCIxMqvsAx5jMnfugB2JMmvvOB2yMs7wDSEmMqvsoybONUv0diTLNeT2QSMbNUD3qSAMM0P2hB89Muv0jh6UMULz7iUaNsb1/CVuMXvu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",otur:"Ix67P0ACnRnZPgQE7xd7PrQDHBwqP1UD2x7kQSr7jx/DQaX86x9JQbD+Xx9+QLAAxB3oQe75lhzGQQL5OhttQUz4Ax+1POgBmxrpO5oD4xiBO1QD8xarO6sA0Rb7O5/+BhcsPGj84BxIPAwD2R/DPb/6hSCtPTz8xCB/PTn+OiBDPVsAAh/DPa75sB22PQL5lRgkPc744BfiPKX5VBeXPNT6JByxPW74ox8ZOrQBnhsdOZAD9xl7OCsDQhiVOJUACxgOOZf+GBhmOZL8zx21OQIDwCDGOsD6LCHPOjv8ZCGWOjn+0yBZOi4AvB+3OpT5px6jOgP5yhleOgP5BBklOsj5YRi8Odn6QB2nOoH4NSAAOJMBZhz1NlMDARtaNv8CVBnmNXQAAhkqNnb++hiXNm78kh6WN+UCKSFKOOT6qSFMOGX8/yEeODn+ZiH8NzEAcSAsOMj5ZB8bOBL5rRrSN+z46hmRN6L5OBkeN7/6+R0qOI/49RA0HGgnJRNAHFUoSBK2HLcoORG+HDIoixFeHjEnuRJ8HrknjhPOHYwnPxGwHacmrBFjHnwlGBSnHjQmWBM7H2kmaBKTH5MlpROnH90ljRSmHrEl8BHXHuMkERIVHx0mQRFqHWomCxH7GycnwhRZHlolJhRKHvUlqhNaHSMnRRMGHPQnDxJaHp0kvhEFHj4ljBA1GQApzxA2GjopnBCZGCQpARJKGegp9hHHGAUqQBETGKIplhE+GqspKRFVGn0pNBEzGMwpLBEsGnYpnxCTGF0p0BGxGBQqlhELGp0p1hErGe4pmBAeGS0ppxHdHJQoHxKjHpQn+RLEH9IlqhJXH2Um1xABGjcpeRKUG9cmsBK/HFcmwBPmHXwkSBNeHRslzhB2GispmRCaGaQoTxKNGakpoRFrGqgpThIQGZcpphA5GZ8oLhGVGnopcREeGPMo4hF4GQ4oQREUG2spyhAtGgIosxIQGu0oxhH3GowppRJYGjopsxBoGiEo0BDxGv0o1xNyHq8mCBPvHtYm4hHZHm0m4xP+HW4mkhHXHbQlhREqHuglchIgH8gm9hITHaMlBRJUHtUnkRMtHUgnuhI3HggofxObHbEnphJnHHom7RHyHRQoKhH0HLAmghP2HF8n2xBlG9QoxRAEG+4nxxIEG/8o2BF2G2sp1xLVGp0o3xDjGsEnTRGFG0MpCBKCGrAnphI7HIMmIxGnHNMmSxFTHe4nDxHNHBUnoxLaHT4oVxG+HbYncBNcHdknGxEwHfgmWBMFHQMohRJpHWUoyhGBHVMochOsHI0nUhGVHUAmVBHdHXUmOxLSHkwnyxLNHCwmoRKVHGwmNREpHZAmLBFxHdomYREZHnUnqRMUHj8n1hKqHlgnphGIHvMmxhOeHesm+BDjG40o4hJyG9go8RInG3EoaBEJHPIoHBLOGoYn0BBpG84n/hHxGxwp6BA7G58n5hCdG7Yo1xI5G/Ao5RICG4goVhG8GyIpDxKvGqInyBA0G+Mn5hGrG0kp5BANG7QnqBGVGHIoxRDJGTUouhGqGpopiBKPGTApgxL3GXEpOxHRGnEpzRC2GhIprhAFGk0o5RGaG70m+RHgHC8mChPNHWokjhJjHQMl5hArGGQp1BA9GI4pAxFVGMEocBGdGeInNRIuHYEl7xGAHFQm8BFAHGQmkhGRGpQnDBL0HP8l6RGuHFEmnBHoGlknkBHEGn4nOhHuGDooiBK+GvQnmBLYGtInLxPPHMMmUxP1HGcmNRLEGMcojBNPHfQl/BFXGF8pkBFSGPcpxBOdHWclghKTGgIoLROaHNgmXBKMGWMoLRNjHPAmqBTlHZ8kPhPuHKEmBxOfG0knrhFBGOgpNREdGlgpJBFTGNopvBCVGG0ptBGsGPgpkRH3GYYpwREUGdcpuRAMGTcp8RDrGTUp4RBgGJspgRFyGP4pJhERGbspIBGiGNQpzRKGGsIouBLFGhYpBxI1Gson2xAtG+oo0hE6G3spSxFQG1kp3BCaGtknvhDJGv4nnhE4Gq4nfBI/GhYoHRVzG24pVBeqG8ApmRYTHDkqdhXMGwMqZxX0HeoosRY7Hh4pgBeiHaIoExVnHWEoDhUyHp4mjReKHgonxhZ8H2MnjhXRHzwmEBc/IIMmkxcGH94l9RSrHqElixUZHycnHhUpHR8oIhUyGycpxBeKHqclpxcWHrwmmBdKHU8oahdLG0wpJhVXHl0lPxXWHVEmWBW4GD4roRWDGTMrYxVCGGIr3Bb3GGgr8BZbGIorORabF6ArhRafGVMrERa2GUgrMBbHF8ErExaJGTwrdhVDGIArxRZVGKUrcRZ4GUUrxhbWGH4raBWsGEwrAxYeHEQqCBZCHigpPxYqIJomFhaBH18nsBVZGSgrVBbWGqwoXxajHI8nxhaQHcMkkRY/HQommhW6GSsrRBUCGfcqBRczGT0rjBbOGU4rGBesGC8rRBVnGPsqDxbkGUsrRxaAF+8qVRb3GLopDBZPGjQrQRWRGVQqMxeeGWAqkhZGGiwrLRf2GbwqQBXGGY4qjRUsGv0qhxdhHmUnshYoH9IndhXCHpEnqBftHSAnJhWpHdAmDRUMHg0nBBYpH9MnbRYFHXsmARbbHW8plxcUHX0oqRbJHWopdxdjHdsoVBYsHMMnBBYvHbgpFhWRHI0oiheuHLcoeBWGGsUqNBVQGkoqMxd/Gnkqoxa8GvYqSBc+GgkqNBUwGgkqCBbDGg4rUhbaGVQpVBZ0GzAoIhXoG8AofRWCHJwpIRUSHAgplxY1HaopiBUBHWkpYxf3HBspHBW5HNIoWBdjHGQplRa5HOcpBRa7HOwpcRfyG+goFxVSHfEnEhWZHSUoChaSHsIoYxasHGgnWxZtHKgnGRX1HE8oFBUnHZkochWQHSEpgBffHWQotRaEHsMoaxUrHowolRd2HRwobRUTG4EqPRf5GjkqVReuGs8pBBZiG8AqUBZAGkYpKRXHGv4poBZUG64qLhWZGsYpbBXLGqMqOBe9Gl0qSxd4GvEpChYYG/IqThYQGkwpMBWRGiUqpBYPG90qMhVkGuQpUhYPGCwqRRX/GJsqkxbvGT0rKhcAGcMqHhd+GQQrDxb/GT0rkhXeGRcrQRVkGccqzBXTGrgowRW8HLgnuBXLHaQk5BVcHRImuxW1F40r0BXRF64rqhWgF+UqwhUPGcgpvRUhHYgmuRU+HNwnvBWEG0AowBXlGWkptxW8HJcnsxWEHM4nuhVOGlIpwBUbGmApwxUtGDkqzxYgGnEp0hZMGmEp+BaJHMwn/xbLHI4n2BZRGEwqGRc5Haom0ha4FwErjxbsF70rHxd4HS8m0hbtGX0p+BYxHO4n1BYfGeEp8BaKG04ooRceHvkkARe+HLon3BbuGsUoqhbEF5srFBZyGTUrLRboF8YrmhUvGIUrrhZNGKcrbBZuGTsrpxa8GH4rjhWcGFcruxVLGSMr6hXpF7EreRb2F7orGxaxGH8rIBZBGKsrPxcFGigqMhdKGpMqVBaUGWwphRVeGuEqmBaIGg4rCBaBGiArNBX8GS0qORUbGmcqwxWbGYEp1RaqGZMp7hieHM0o3xrOHJ4ofxoSHRUpcBn5HCkpBBnGHjYoLRrpHhooshqIHrAnhRg4HuUnKxjWHo0meBpFHzkmyhn3H6QmahgRIB8mxBmXIA0mdhpWHwMlCxgWH9MlrBibH7wmhxjrHZon5xhjHHcomxrIHgIlkBrLHgsm0RotHlsn+xqBHDkoBBihHrMlRxhuHmImpxkmGX0q7xkjGlEqtBmiGHgqLhtIGTsqORvTGE8qfho5GEsqyBo1GjEqXxpVGlEqhRpHGJQqWxotGkgq4BmbGKEqHhvQGH8qvRoPGjcqJBsuGW0qvxkNGZQqBRopHUYppRn+Hj4oGBl3IDMmOBnpH8Im9Rn8GUsq+hkQHJcnvRlTHcsmVBkpHrokeRnSHZIl6BlWGkkqfxluGScqOxuiGf8p0RpcGi0qSRs0GeIpehkBGQgqXRqHGk8qZxptGKUpRxrqGasoWxoNGy8qNhlFGmcpMhtvGj8p0Br1GgQqMBukGpgpPhmHGrAp0hn2GhwqeRohH6gm4BmpHwgnyBhjHxonmBq3HmImUhhiHq8mQhjAHvEmVBmxHx4nixmzHdYlwBnDHoAo3xr5HXgnQhqsHlsoxhpSHuMnzhk1Hf4m0xlzHqoonhiWHeEn6Bq/HZonrxl4G/MpLBkkG38pHxtXG1YpwBqLG90pHxskG+ooGRn5GigpTBqVGwsqPBryGm0o0BkYHQYnsBhZHfsnSxkGHrsorBiUHUsoShpeHoAoOBlUHpsoyhoPHgsomhjaHSkozxrFHScoVxoNHqYo5BkkHs0o6hqQHbcneBgZHm8neRhpHrInixktH/UnvhleHaEmvBlRHeUmkhjLHbYnjBgQHgQoGxmZHnEokBq7HmknERobH88n9RjqHu0nvRpbHh4njhkLHJ8pBRv1GxopHRusG70oORpAHLgpKxpBGyUoHBm4G0gppho3HHkpAhmHG/Yomhm9G8kpERukGzwpHRthG9soOxrnG+IpNRoYG1MoJhlkG20ptBrTG6spERk3GxMpUxoLGREpXRmbGaopyhqhGiUqQxu0GZ0pOhsWGtgpXBrEGkEq3RmlGjUqYRn+GfEpbxkPHMInGBlyHQgncxhYHg8l1xjgHdMlGBo7GFQqNhpFGJYq9Bl+GMApvhnyGc0o8xjIHRgmMBk8HUInNxkRHVYnqhnlGpEoDhmFHdYmHxlsHSMnmhlKG0EoohkSG3ko0xkkGS0prhoxG2corhphGz0oZhqHHe0mWBqRHasm0xolGSopKhrsHfAl3hqKGKUp0RpZGJsqGBoRHqElvBoCG4YobhptHQ8nyRoCGsQoaxpOHRInOBpYHnskXRqeHccmkho1HK4n4BpSGFkqVhoOGi8qgRptGJwq8xm9GJ0q+hrTGJEqtxr6GTAqBRssGXYq2hkRGYkq+hnoGUEqPhptGJoqvBp7GJYqcxoaGZ0qeRrUGK4qJhvmGggpJhsQG24pRhqlGnsowxk7GwUqxhpAG/IpVxpQGyMqJRm1GjspMhnkGpUpshmaGqAoyRrIGpQoFBwyHacmmB1gHQwmXB2jHasmwhyAHfEmXxz5Hm4mDR0HHyMmWh16HpYlnhtbHkEmHBsZH2Ul9RweH8IkiBzSHzolZBuMINckJxxyII0kwBx6HyIkyhp0H/MkyhvaH3IllxsSHvgl8BsKHWMmtxzuHggk7ByzHockTB0pHksljR0zHcEl1RrsHvIkChvBHjQlzhzMGjcnGx1GGzIn0xx/GjUn8x3AGs4m+R2DGsomgB0LGgknsx05G/QmbR1SGxcniB0bGicnbB07Gxkn6hx6Gkkn8h2BGuomtB0vG/cm7h25Gusm6By+GkonFR2kHecmuxwZH1Mm0BuaIMEkKBzqH1olIR0vGzEnrRzSHHYlXhynHSYlrxtwHjYk7RszHoYkEx1yGzknqBwFGxgn/B3wGqcmth1mG+0m/R2uGpMmnxy6GgMnax17GxsnUx0GGpAm8BxdG9glYx0OHDEnVxycG70m3h27GyomuB0IHPgm8h3cG2gmcxzAG/omAR39G0cnCh34HvskrxyMH3cl+xuPH7wlBx2UHrokOhuOHmIlPxvjHpYlVByqH6glFxwOHq0kzxzQHoEmXB38HWklIB3AHk8mZx0+HrslfhxgHU8l4xx5HqkmwhujHSsmYh3OHX0l5xyrHDQnUxxhHOom2B2PHFYmmB3IHO8mxx1rHAkmORxFHK0mRR3MHCgn1xwcHMcljxwwHVcl2htcHUImpxz0Hc8m+huPHYwmLh1vHnUmjRxaHrUmcB0DHtIl2hvbHXQmgB29HeglSR0GHowm9RwYHscmbR2MHZQldxtEHtQlgBuUHhsmmBxJHyImThzCHQglcByDHT4lrRvaHRUmwBsbHl4mdxysHpgmSR2pHm8l9RwxH/MlOxwoHzUmPR1OHiIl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2xgrHa8nSBngGtgoqRjKHSInyBiUHXEnIRliG6MoOxkeG8QoFBtRGVIp4xlbGF8qhhlRGWop+BpDG58ouRrBHR0nphoBHtYmAhuMG34ofhpKHikm/xp5GJcqGRu9GLcp8xoMG7AoBhshGvQoxRpwHVonvBqZHTgnHhqKGJsq2BqTGJwqfBqeGKsqTRmbGvEoAhvOGscoCxzaHP0lyhvNHZAl6xrKHqQkTxtxHtsk7R1VGtAmDx1EGj4nWh0HHYklEB3jHRsldxyWHvwjsRxbHl4kuBxqGuMmYhxrG1kmgRs6HgYl3xt0HcMl8Rs2HdwlQhwnHE8mvRv1HW4l0humHbElNhyDHC0mQRxVHEMmzR3cGkEm9xxEGiMnkBzQGo0mix19HMolHx3BHTQl/Rz+HfgkgB2rHLklyRw4HoIk6B1ZGvMm6R11GokmmR1PHNQluR2XG/UlNR1lHV8lKR2dHU4lJh1UGkwn2h1pGgYniB1sGjEnSBzvG0smph0cHN0lcBLcHzcl4xMMIIclEBINH5wkLRKHHkckHRMTIHMl1BPlHUgkXhMBHkUkwhTjHUIkkxVdINYlERfFIPUlVBamIB8m4RawHTYk7RW4HTYkmBcBHkskShiOIJUlvBkbIXwlDBnzIMAlZhkuHlQkmhgfHlckRxpUHkwkABvXIFMkFBy0IAgkphymH8IjkxwJH7AjmhvhIEAkohuNHu4jAxuRHh4k8huBHuojRxKPH/8kRxxhIP0jChM3HvYjKBycHsEjxRI8INEk0hNjIB4lQRI3H+AjRxOHIOck4RPiHVEj6BIvHosj2xTEHTEj1BXbIFgl4xYhIXklXhZFITol0BYDHh8j8RXmHR0jvBc4HisjjBgFIfIkdhlfIeQk/xhdIdEkphk1Hk8juhg1HisjmBpEHk8jBRsSIbgj1hvTIJ4jiBzlH14jahsQIXwjZRztHlQjmRtoHiwjmRIpIFUkGhylICwjxBoxHrEiXhJxHwEjbBPdIFokAxM2HhUjtxP7HbkizhTcHX0iaRZ+IZEk0xZFHooi1xULHn4ivhd3HoYirRh4HnsivByOH6YgEhLNHeUbEBMlHVYcCBj8IJIkVxSIIM0kvRaDIhEhrhJQIC4joxMCHs4hUxywHoEgYxI9H58gqhQnHoIhrRaiHqQhxBVoHo8hmhfLHr8hnBmbHrQhihjRHr8h4BpTHrohmxpgIcEiKByvIIsiphxEHy8idxwIH+4iaRtEIX0iuRO0HBsd+RPwHDYe/BdyIFYlphOrIQ4gfxwyIP4hjRYRIrQiphSQIWQi9xnOIS8iGRNOHhQbOhSSHccbwhQgHaoc5BRdHRYeihTkHQggjxNIISYisBqaIfUhJRzcINQhghwRIMAicxtwIdEhzRNwHV4fhRPiHVAg2xldISEkdhfVIbEioBXQIZkiLRkLInAiMRK2H78bGRIkIJMexBrkIRshhxuiIQ0hzRlXHogiRBciIfEkExXyIhodWhjUIZciMBhiIbkj+Bi7IXMjDxoNIx4e2ReCI9AdFhZCI3YdXhlNIwcenBhyI+od+RNhInUcrxrJIioedxxRIOIc0hvhHvoduhswIjQevBF9H4Yebhe1IIslBhd4I7AdeRhdIjAhcxxwH5gdjxxeIMYghxU/IdojShdSIfsj2xmXIS0jRRluIjEh0BU/It0gnxdpIiYhnBQSIbgjZhafIREkdRMJIY8jBhomIiMhyhQHIpQgbBW7INwkGBruIO0kzxGXHjIlQhJYH+ElhBNhHysmPBS2HvklThRcHqol4RExHu4k0BKFHxsmbhOaHeEkzBKgHbAk8BPpHSMl8REIH4Il8xMYHyImNRLmHbskOxQVHmIluRaBHUYlMRbnH9gmQxUcHtElqxdgHhEmTBdMH7MmKBXpHmMmXBfLHXslHBaWHUcl2xxQH4EkWBweIOskjhcZHsYlpBXJHYslcRg6HtElXxqSHm8lfxroHn0lNhhlHgImHRjNHjEmoxjJH30mvRj1HZclHRpCHlAlRxhYH14mMRr5HwsmmBs+ICIlAhtQH0slMBksIH8mZxnsHVIlthlAIFomgRpiH60lnBx7HjUkJBujHs4kzxtQHmsk+RtBIBAlqBzOH70kKBvtHzglkhfaHm4m2RbaH+4mihVqH6kmDhVtHhcm2BzVHlEk9xraHiolNxxPHkUkbhtsHpUklCA9NnkBJB09NQMD3RusNKMC/xmoMywArxnAM0D+jRk7NEP8Ix/KNccC9SHJNQL7VyL/NZj8WiIDNj3+piEdNg4ASyFmNcf5biBeNfT4khuWNdz4tRpQNXP54xnINGr6Ih+nNXj4wSDiNIUBnB0MNMYCYRxhM1wCjho5Mtf/JhpBMg3+CxqTMiD8bB+FNKgCxiJxM1D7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XhKvHOscWhKkHiQgYhGUHrkeJxEMHiUduxIjHk0gYRN1HGMeAhOPHeMfZxUTHlMbqxWsHUAczBXFHeEdrBU5HvQfkhYyHsodkhawHvMfZxefHsodaBcZH/0fIBd1H7oZRhj9HtwdWhgcHwQgSRhgH+YZaxnDHhQeeBnfHgcgrxlmH2wayhqcHpke1BqUHiogBBtTHxQbzBtaHtEiChqdIr0fihjwIpIfmhx2II0fpBvjIdMf9xW9IiQf5xb/Il4fSxnlIqcflhkFHxwbRxzHHnEfwRcCI3oftBMNIhoevBpLIuMfhhHPHnQc5hSGIsQeoRyDH38fHByDHg4iTRNtIYIbYRY0HyQa7RoDINgZpRm9HzYZ/BuxIO4aZRjIH/EYihY5ICEZaRf5H/MYZRT5IAAawRZEPosCvxd3O2YC6hhMOD4CAxr7NQcCzRoVNLMBJRcCJjQTmhauJEYVUha/I9kWlxVtIq0YYxVKIH8Z2ReMJ3IQvhqSPUn45hulOm74nRwsOGz4px3fNXL47B5iM0z4FiDzMKD42yANL2v5BSGQLbv6JSGvK2z9eyD+KSUAbR8vKKYDUB5xJqkHch2vJBAMzxxxIw0QTBx2IhkTxxupIVYVfhsgIQgXURtsIOEYmRszIlkc7BXSHcIjghk5HtojvxgRHs0j4BPnHcwj5BbkHc0jrhcOHsUjOxtwHqsj9BuaHqAjYRKsHqIj0BTUHdgjUhphHtsjtRJ2HgohahKQH28hiBKSHu8hjBMYHh8hwBLxIEEfuRKEIMchpxI2IfUcUhNUINUaARvtHvgbyhqmHg4dixm3HkwcWBggH8waWRjhHuobahf4HssabRemHt4bfxaSHuYahRY5Hu8bfxJ5HtEilBlnPXD4uxqJOpn4gxsKOIr4YxzAIR0ebhzRNZf4xx1yM0T4+R46MV741B81LwH5ASCYLWf6MCCjK/T8VR8HKpX/aB4wKBQDYx1dJg8HjxyEJJsL9RssI20PeRsXImcS9xonIZYUsxqQIDEWhRrkH+kXORxuIaQfNhy3IesbKhwdIfMgZBnJK2cJnBiIKTAN3hkNLsUFhBoLMOICDhulMEkBmxu+MMYA1BsCMd4ArhupMRkBVRuoMl0BwxggJFEZ/hc9JCkZQhusIl4Z2hoRI3MZkRbwIQsXLhZWIlcXmhs0IhoZ0BuvIc0YAReEIc4WehkwIIkWORctJPEYixbvI6kYexiiIGYWjBnhI2cZBRZ4I1AYnRckIZIWTRp3I3kZ9hXxItQXXBu5IAoYhhoPIBoXuxuUIO4Z7huJIcsachsKIisb0xqiImQbOhoPI3EbjhlbI2cb2hicI04bGhjRIy0bVRfeIwIbeRa0I9AaqhVcI34aGhXOIhUawxr8H9kYkBnRHzwYeBgCICYYihc+IDIYvRawID4YBxYGIb8YZhV5ITQZBBUZIpMZ",ayakta:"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"},bac:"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iBTUIM9yshFFC+FkwhJlHwF0CxR1H25zrRIoIW9xhxTYIF5xeBL1H+lzdRQpIGFzyxXOI/FzjRUdJM100xb8I6d0dxbWI9ZzpxVaJI10xxZNJHd0bxbbIwx05RXlIwt0MxUKI8907xbNIr90ghaPI4NzvxWXI4lzVRWxIwh1fxasI6Jz+BZ0I+R0vhWtI6dz+RVBJDR1+RWQJNl0sRW+Inh1zBW1I3t1jhapI2d1eRaaJMx0fBabInF1hRZAJCB1zxVoJHN0mBZOJGZ0cxbfIxp09RXqIxh0+hWdJKZ0eRaTJJ103BZqInJ0vxViI11ziBZPI2FzORW4Ip50sxUZIi91ZRbyIRh1fxXEIzB01ha+Iyx0pxXpIy10whbdIzV0UhVKIyh0+RYeIyF09hZeIzZ0XhWkIyl0sRbpIyx0xhX+Iyx08xbnIvpzUxURIwp0vBYcJOt0uBVsJLN0TxXhIh511RaKIxt1phUcJA11dxWiIzh1thZuJJt0xxaxIgp12RV9JId0kRZsJHZ0VRVnIup0tBYmIrp0oRamIrRyixXYIqJyKxXwIcxzyhawIaNznxVGIV50KxYxIU90PBVtIjtzzxZBIixzSBWPIRl0nBZVIR50kBYgImdyehVgIkJyJRW+IZxzxBZ5IW1zmhUoITx0JRYOIS90NBUlIu1yxhb8IeFyPBVwIfpzlBYpIfxzUxbUIRZylhXtIQNyLRWDIXhztxY8IURzmhUSISJ0GxbuIBt0MRXCIaxyqRaVIZlyNhVQIedziBbvIOJzGRbaIJZxXxUQIYxxDhUPIT1ziBZwIOpyfxU/IPpz7hUvIOBzGRUiITJyXBa9IAJyHBXLIMpzUhYtIKRzKhZQIXN0oBaRIUJ0wxbfIdZzhBbnIvdypxVnIXl0tRUJI+hySBWXIntzOBUoIgh00hZoIl1zUhW1IUR0AhaQIGBxUBXKIENx+xTnIB5zkxY5INdyZhXZH+9z8BWSH71zDRX8IP9xUBZ7INpxHRWKIL5zWRbKH1lz7xXrH7pwEBU6IJRw0xTJIMZyfxYBIIJyBxU0H8Rz8BWfHnRz4RSwIGlxUBb8H0Nx8xQZIFlzZRZVHyVzVhdKIktzJxd/Iu5zUxhfIq5zABg+IkJzPxedIsNzQBh0IqFzAhhDImJzZRdPImdz4BanIeVzehhlIcJzFBj3IQFzOxcMIhBz7Bb/IR90EBgUIhtzhxjqIctzQRcmIiJzbhe1IkN0eBfIIgx0PhcDIbF0cxcjItN0QhgDIrJ0GRi1IgN0JBgDIZd0NRiSIj90VBedIrpzJRh2IqJz9hdVImxzaRdbInxzkBfEIuRz/xe7ItlzZRgWIaJzNRfsIe5yHBjdId9y5BZUIb5zRBeDIER0ERhzICh0IhdGIo1zOhg9ImVzPBdaIopzJxhJIndz7xbxIWVzdRi4IVRzYhjvIWtz8RYVIolzGRhmIo5zURdvIpJzaxiGIThz9hbRIUVzTBh+IvRzURe+Iulz8hZNIUN0iRgFIi50PhejIiV0JBchIoV0PxiWIttzahgzISh0XBe8ItBzLBifIrxzBhfGIB90WxjCIOlzHxgYIRhyFBdCIRNywxZ1IBFzXRhZIO5yNxfeH7pz8BfIH5hz5BbzIG1yQRjXIHty5xYMIHxzRhgSIDtzGRjWIM5xAhf4IK9xwRZNIP5yXhgdILlyPhe7H7Bz8hevH4hz1xamIEpyPBiKIDdy4hb4H2RzTxjYHwdz6BdzIJpxGxeZIJFxwBYnIOtyZBjjH5NyPBebH6Zz4ReOH4lz3xaEIApyJBhCIPVx4BbGH29zSBi6H/py2herH0NxEhf1HxlxwBbiH8VyRhhWH0RyHRcyH3ZzxhcAH0BzwhYVIKVxExh4H7Fx2hZYH1pzGhgcH99yAxgxIPRzShhuIKFzUBi7IE5zBRhiIWVyRBczIAN0NBd4IVly+BZaIc9y5hbLIGNzQhg9Ic5yAhdJINlz0hdJHxdxCResH81wuha+H8lyPBgSHzByARfRHmRzxxeRHkZzxBbqH45xFBgoH4px0RYwH1NzBBitHulyqhfxHkZw1BYyH25wlxbYH4NyLhjKHg9yoRZTHltzthfAHeRyrRbGHyFxCxjXHtpwjBYqHwJzABgYHt9yfhghH5BxwhltHkdxsxhFHtNyvhn3HV1yvxglH9twdRm/HtNweRjmHlBy4xkhHuJxbhjvHmtxzhn5Hf1whxgPHs9ykxl8HWZyoxjtHqtwhxlTHopwWBjAHixy7xmYHcVxVBizHsBwABpCHalwVRjtHdByWBnIHDZyhRhlHjFwmhmiHQpwRRi+Hg9y+hngHGdxHxZrI0RzORLEJbh1NRJnJSF2DRJ6JIh2yRHCI152cBFvIsB1SBH+IYR1MRHFITZ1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UhS7JEF0MRbBI5N1FRasInZ1RBZVJDp1lRfJH9BzoBcZIBR0qhd9IDV0sRd6Io1zLBSwIjl1+BPVIYd09BOqIXp05hN3IVZ0fBRyJcp1YxTNJEB2PhRXI9t1tRcBIat0FRaYI4RzFhavI6JzkhdIIfRxkhf2IJpxiReWIGhx1xccIuF00heeIk102xUBIR90dBXRH2xwrBWfIBhxvBXsIFZxZBd7H61wLxffHgVwHheqHQ1z6RXxId1xqxcxIgRzqBceIuRyqBcCIr9yfxfRHwZxyhe9Igh0/hOEIuxxFhQbIyZyJRSmI7ByKRTbIwJzYhTcJGR0YRTnJHl0aBTzJJR0bRQWJcJ0fhgWHYxy3xinHcRyjheiH8JzHRbQI+JzhBNhIB1wuhNKISZxzhO6IX9xDBYHIiF1yBfCIt1zvhevIsNztxeUIqxz9hVaIh9yCBbVIo5yEhYQI9NyexRtJQd1hBSUJTp1hxSOJWp1gxSbJZB11xNPIU50pxOIICN0lRMYIBN0fxOVHpFztBdcInFzrxddIlFzrRdTIjJz6BVaIXR05RU8IVp03hUcITd0GRmvHlpwNxZVJGZ0PhaZJKd0QhaUJOF0lReHIUxyIRkKH5pwHBnxHb1yjBeKH7hzZxcfH1JzYhedHnlzThV8HmtzqxW5H9RzuBU3IO1zOhZsJHt0MBYFJD10JRbhIxp0IBbYIw101BilINZyuBgGIU5zyxnWICBzjRmJIL9y1RgSIUNztxnsIBRzgxmUIMty3hisIN5yZBhXIDhz+RkqIABznhl/IHdy0RidIItyjhilIIZzlhmJIJJy6xlrICVz1BirIKFyBxlLIa5zGBlPIYZz2hioH9hzARmaIA10zRlyINVzlhk4IXlzyBm6H6JzpRkjIaFz6hgdITVznBn6IAlzeBmhINVy5BiyIOpyFxlGIWRzhBkrIVNz/hn/H/dyzxiSIGJynxlwIGNyaRgfIA9z4BiLH8tzyRmbH5BzwBjVIBJztxm1IORy0hjgIA5zoxnCIOlydRh9INFy2RlZILRy2Bl8INdylxiuIP1ylRnTIPFy5RjoIAdz3Bk6IJpydBhnILpyzhn3IFlz4xg4IWRzhBj2H3Nz9RluIH9z0hgqIYRzrhitIMBzvRkLIT1zABrkH19z+hg3IU1znBkNIThzhRjaH3Jz/Rm9H0dzjhlCIP5x0xhYIOVxdRjBH7Jy/BmyH5VyyxgpH4hzqhkqHzNzgxgNIDlyzRkJIDByhxhtHyJzDBp1H9dyrRkmIL9xvRgwIKJxfBh8H4hyBBqKH1NyuhjfHjFzmRnjHvJyiRjRHwpy0RncHwVyhhgwH+xyCRo1H6dyqBnQH39xwxjaH21xfRhiH3xyDxpYHz5yzRjAHjFzkxnGHuByhxivH91x1RmuH8txjBgSH9xyCRoeH59yhxmKHzJx1BiHHzdxfxhDH2ZyAxoSHxJy1hitHgxzlBm4HstyhRiCH8lx0xlbH5FxlhjuHtFyChrwHntyzRmDH3hzAhqxHy1z9xnnH9dymBleICdy4hhuH8Bzzhh4IC5ydxg8IIhycBj8H/Ny0xknIGZyhhi2H2tzTRkPH4RzRhlNH8xzQhlpH9dzLxnmIP9yRBmAH9lzLBleIOlxNxklILtxMRnZH2BxUhmSIAp0UxlLIcxzHxmjIHxyIRmeIF5yJBmCIFdyMRmTHxlxVBlGIY9zMhnBHjxzRxk6IWZzRRkmITtzQBkJIR9zKRmnINxyJhmcINNyIRmTIMNyLhlpIChyLhmtHiZzJBmcHhZzDRn1HcNv2BhWHthyDhk3Hs9y+A4hHhJxOQ9kHhpw8Rn0GtZw8BlHGwdwhBmqG51vjA+cHlBvchAeH6VuaxFOH2FucxJFH7FuOxMSH9Zu1hPjHt9ueBSuHtJu8RRoHtFudhUqHtxuKBasHa1uoBYVHZVuLhfBHLJuXRnmGqJxehgIGyhy3g6hHVVyWg9pHflyuRBKHVJz9hFPHWRz2RJUHTtzsxdTG1hyHBejG11yZxYHHLRy2BVgHJhyDxXBHMVymRMKHSdzHRgxHKdu4xjfGwJvshAwEDxs",mua:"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1gSjEEMENgSSDq8CHARKDqwCSwVnEu8F0QOFDX4CcgUVE0gGiAUHFA0GsgMzDW0C9gQMEYIERgTBDsICIgWwEVMFSQTbDuMCnQPoC3ACKARqDqQCmQTUD68DjgXNEy8G3AQDE7IENgUMFP0FpAQAFLgFpAXGE6IFPgX+EsEEpAWIE1wFgQTPE3QFhwQxE88E9AQUFP8FbwX4E/EFGwXHE2AFKAXyE5kFcgV+EWUEfAXKERYEiAQ5Ed8ELAR2ErgDKQU9ErYDwQRzEpYDgQMMEogElgNIEjkE+wN0Ed0ECwUxEbIEvgUfDt0CMAdXDdYC+QbXDWACaQY0Dm8C4QVIDUYBhwbrDEoBzgaHDP0BJQVgDfEBiwRvDHMBTQaZC5IB5wXpC8UAugSGCy8AcgUnC1gABgbrCmABMAQADDoBMAUzDLIAHAUxDU8CmQX0DR0D/gXwCu8BQwZ8CwcCvgZZDGQCJAckDR0DPwQfDL4BeARaDNQBxwaMD74EBAdMD00E1gaqDwUF5QcTD98E8gcpDxYFjQehD3EFmQcJD2YEUwcmD0cElAe1D1UFVQcyD1sE7wa8D/4E7gdIDwsFnAcQD28E4wcxD9kE5AahD8EEuAYVDkwCOAYcDS0BIQVeCycAigUNDKYADgdUD2IESgYbDZ4D1AVyDO4CAQVaC2ACSgW3C4UC+AY/DyUEmQZcD5wE5gfbDsMElgfvDkEE7gflDgcFmAZqD+kETAcYDyEEWQc7D64FwgYPDtEEMwfuDpcDMQbSDkMEpwcWDkYEhQe1Dq0Dugc/DgwESwb3DgYE1QYUD6QDaQbWC6gBFAYwDPkAaQWGDOUAYwazCxcCrASJDPoBswSkDJkBvgVhDNEAeAXgC54CVAZZDWQB1gaIDIYCoAYlDX8B4wa9DCkCBAa8DC0DcAaXDaYBVgWGDacC5AavDKoCpwa+DhQDFwanDn8DiQflDXYDTwdhDgkDeQewDbYD/AV9DrQDAAecDvQCjwasDSwEHgbaDFUDeAW2Dd8CQQbuDRMCmAXkDZQCtgZiDb4BHQa0DcMB9AbpDFYCcAW1DVkCDAcVDY4C3AaYDRMCiwbRDfEB9wbbDN0C+QQFDSgCAQUvDcUBEQbmDA0BvQVJDNUC7gWaDA8DOgVeDXwCTgWMDSUCAAaCDYEBtgZUDNsBaQa2DDABtwULDSkBqAYnDEoChAZ8DsECXwemDSEDVAd2DWQD2QZaDqMCeQZ7DeED6AVoDjQDIgcfDrUCzQU6DmgDlAacDugCcgfDDUsDYweQDYYD6QZ7DsYCigaWDQIEBAaKDlwDNwdDDtwC7AVgDowDCAeZDngFZgYhD6EElgfXDv8D3QeNDsME4AeYDn0ESQcND98D4AY7D98DcgYnD1cE8wVQDZgDkAWdDOECUwSTCx8C/QTkC2kCOgexD2cFSAfID0gF8QZZD5UFbwZHDsYEMQUNDIgCuAXpDCcD0wUMDVYDNwbqDSEEdwV3DMICogXHDAMDLAatDdMDNgbMDfgDrgbGDlsF6AZ1DfED0QZbDdEDOQZ7DAEDCgYqDMoCcAd8DmIFyQW8C5kCugcQD5UF1geJD0QFowWNC4kC9QaODSAEUAacDBwDKgfvDb4EbgbADDoDYAU8C28CJAZSDOMCpAYADYUD1QdvD18FWgc1D2wElwe5Dy8FEwe6DwEF2QdRDwAFmwcWD4ME1Ac8D94E8wacD88EEAdWD3EETwfGDy0FzQeQDysFbgd1D8wEgAeND/QEiAfSDeADmgcHDq8DlQbADVsEvAbdDlADZQeHDlMDFAfBDjkDCAaZDuoDKwbEDrIDPQYHDlAE/gadDUcE3/jSCOIGcfmdCiAFqfj3CWoFXvj4CIEGcPncCA0H+/lpClsFhvjDCnsIZfiCCrcHl/gnC/MIbPj/C7YGmvhoDCsHzvhYDFQIUfhQC70GTfi/ChcHW/hjDG8IW/jXCjUHQ/h0C+QIQPhzDHwHQ/hwC+MGNvj3C/MGZPjxCncIMPhgCesFZPibCsoHbfq6CUEGbPhcCpcHlvh6ClgIn/jqC34GZPg5C5kG5/g/DNoG3vjFCsgITPijCvoGNPkVDCgI9vkmC2UHRvhgCrgGRPkZCjUIcfmsC0oGh/jzCkgG/viRCwkGv/jtCesHZ/gACk0HXviuCQMH0PiDCYcHO/kyC68FmPioCvgFwPklC88FY/mSCboHNPgYCnQGSvp0CtMGmPpgCfwFh/mFCMIGg/iYCDMG+Ph+CJcGlfkxCssEy/iXCR8FUvgMCZ0FIvoPCgQFTPhCCcAGXPnNCmMF4fm2CowFH/ixCSQGaPoNCo4G0vgeCSUHpfhCCqoFbfkrCVkHT/h8CeoGT/kHC40F0vn0Cq0FHvjtCVcGXPo7CrIG0PhbCV0HmviBCtUFZvlnCZEHqvmgC8sHIvloCooIePgZC3MGK/n/C5QG0PjEC0UGS/iECtgGbPgxCm8Hrfg2CiEIHPouCewGwfjJC+oITPjhC9sIKfl8C8MI1/mOCg4INfrRCJUGGfrmCYQHKPqICS8HI/q+CWQHjvkMC3IIJfqxCgoGLvqACucFbvn0CwwHGPlMDGEHWfiWDOcHE/riCioGvfmKC7AGdvraCWcFNfpACpYFu/h+DLcHYfjsCkgHL/gqDFQIPviJC7wIK/hKDI0HTvh1C+kGRfjlCxUHWfgOC2sIbfikCtEHMPjeC64IMfhlDNQHI/iJC88HGPjzCycIp/leCwMGIPlgC9sFNfqaCvIGX/jSCSkHjPjQCh4GOPg/CpYGWvnICewHyPiyCbQHDfoXCrEH9/kaC1gGDfsnETgDBv2nEREDQf0qEMABOPvXDw4C7f3ZDTcBsfvZDS8Bevt/DosBff2cDjwB5fpaEyQFVvzWEw0FBPuEE1IFN/ziEzYFevyyE+EE3PoOEwAFaPvoDrMBT/0kD2cBQ/2yEDMCIvtqEHEC1Pp2EqkE1fy8Eu4D2/oYEkUEMv36EHsCGPu0EMMCtPwfE1cESP1pEPIBL/stEDgCSPuRD/ABPP3ED5cB7frbEd4D4/xbEpkD4fr8ERME2/yQEsMDpfxlE6kE1vrAEuEEMPzYE0gFEvuJE2EFlPv9E2MFyfztEh0E3Po1EmwEo/+xEqQDfgGMElwDWQHSEK8BXv/+EA4CIwFnDdgAtv6oDUgBCP8XD5YBGgHtDhkBHwDmFFoFgwHDFC8FNwDzFHYFZwHTFD0FlQGdFAYFDwC7FCkFF/+BD6gBMAFiDzYBWwGVEWwCjP+zEbgC/f87FLoEmAGvEzwE6f/gE2MEaQH4EdcCl/8TEiMDmgEWFKAEWAEvEewBdf9NEUwCVP+pEOkBTAF2EJUBzf90EwgEiAE+E9gD1v+qEz8EkAF5EwwEngFoFN4EBgCEFPoEWwHdFFAFSAD5FHwF2wAEFWYFmQHZE2cE8f8KFJQEUQMFEaIC2ASfEI4CZAQkDzcBoAKdD3ABnwNcDBIApgEzDfoADgIqDgYB4gOFDbAASQRrE/MElwULE/AEYQR8Ew8FlAUtE/YElAXeEskEMQQ7E8EEPQKGDhMBBQT9DeEAkQSrD5UBwAIBELcB5wOdEiwEVgXNEa0DvQM5EsEDnQTgD9cB6AJBEO8BcgVGEiUEgwRmD1gBqALLD5IBjAJVD1QBNQTSDhoBmAPIEVQDGwVPETADrQMHEo0DOAWUEXADgwWYEnMEBwTqEnoEgAU4EwAFdwR/Ew4FAQVyExMFagUAEuMD1ANoEu8DCwY4DqMCHQeeDYcCtgbHDIABdQVvDYgBuQUQC6kANQTMC3AA1QReDO8AKQbDCxYB0wZsD3YExgcCD5sE6AZ1D4kEwwcbD6MExwfaDngEugZTD1AECgWlDBwBTQYBDD8B3wYnDfoBwQXHDQgCgAYUD8EDdQczDjIDXAbEDkAD+wZfDUQC5AX4DU4Crwd2DtoDygYBDbsBmwWbDb0BWAUvDWABmgaSDGEBMwZ/DusCSQfqDeACRwahDhYDZAcMDg4D0AelDjsElQYzDxEEuwcfD6kE9gZzD50EWgdRD5oEhwdNDmsDcAbnDnkDOvuSECcEQPtvDw4D4fswDYgCk/v+DbwCUvyPFEAGEvtQFGoGPv3SEAQEY/2iDwIDSv5KDaACrv0fDncCBftvE2QGDvtDEoEFcPuVDtsCNPvOD1cDOvsCEI8DH/uoEdwETPs7D/YCOvugDzIDGvtdEZUEHPuHEbYEs/w+E/UFDfsbFH0GAvuzEtEF4/zQEbwET/3TDyMDcP1YD98C8fyrEacEj/3EDp4CPfyUFCgGmvz3EzUG2/z2EdkEwPynEpsFR/03EHoDUP0AEEgDKvtWFEgGHvyQFBoGmvt+FDAGIPvZERcF2vwpEhkFrf8hEo4EeP9xEBAD5P5MDbMCUP+EDsoCswF+FUMGZgDFFU0GlwHfEYIEdwE3EAMDRwE8DTcCTAF7DpACHQAnFY0G8//XE68FOf8XD9wCc//vEHwDhv94EQgE1f8+Ey0FZP88EAADcf+oEDUDxf/kEtEEzf8PE/cErQFRFEIGWwC5FW0GEAB0FE4GkwHQEvQEeQFpEDADcAH3D+UClQGiEswEagHsDq0ChgGgFS4GygEVFWgGlwH7EiQFpAGcE6cFkgE1EQoEhgG4EHsDhgDCFTwGbgGjFS8GBQHDFS0G3v90E1oFnQEvE1IFJgN6EIkDngIpD28CygEkDSMCMQLlDUQCxwW2EwIGxQQjFBEG6wT4D3ADigSNDlIC1QM2DCUCBwQ9DRICSwRoExwGvwMuEiQFRwIvDk0CwAJ/D6QC0wKtD9ECkwOaEYcEgwLzDmECsAJOD38CXAM6ESMEfwNvEVYEjQVwErYFlQTzEyoGBwS/ErYFLwX/EDoEjgSoDmwCbQRRDj8CLwXBEAEEKASZDRkCsgXwE/EFqgUHExEGMQUlEWYEYgXFESEFqAT9DqgClwTPDosC0gQOFOUFigXvE9gFMAUGFMoFogPMEb4ESAVREZYEsQWkDXADSgXeDLECSwTRC/EBtAQMDDkC7AdEDz4FGQfFDzAF8QYHDV4DggZGDLYCwAUDC0gCBwZxC2cCuAZtDz0FOwaMDpkE6wQ9DGUCbgUxDfcCigVjDSkDAwY0DvUDNgWwDJECWQUNDc4C6AXtDa0D+gUUDs8DsweNDgUF/wawDz4Ffwb4DgkFNQdzDcQDmQZvDNECZwYaDKACJAdSDaEDJAacC4IC6QdhDywF4Af2DkAFSgePDeoDhAf6DYAEwAbADBkDqwaXDOwCLwfIDxoF2gdtDxcFiwecDwgFEAZJDioEXgesDRQEBPyUDaEAf/2UDXQAhvs6DYgBkvv5DBwCufyjDWgANP29DMsCvfzQDK0CHv6HDNMCNf+PDSMAsABZDb7///+mDdD/OgA4DBkDR/9bDAsD9QAjDMoC1AHSDAoANwNdDIb/lgLDDJ7/wwLdC6IC+QEBDK8CoAOqC38CRgQLC///SwWbCjAA3gWBCk0BygWLCuoB2gTdCvr/6QQLC1YCUARMC0kCOgUDC2EC0Pt3DfUAfgWXCoUAW/yIDIECZQXBClECRPwQDVsAW/0jDTEAlPtoDH4Bx/wBDRIAFv2yC+MCLPwODIsCB/5rCwoDXv/yDMD/bADYDHr/3/+tDF7/8v/8CtoCFv8mC/QC3QDZCqsC+AEQDLP/2QLJC17/YgLMC2L/yQKpCrUC2AGsCrMCuwODCq8CMQRtCtn//AQ5Ch4AqAUGChsBigQjCuL/iQUsChMCuwQ6CpsCAfyjDIEAKgXFCVcAxwPZCdECi/t5C1kB0vxkDNT/MfyUC5EC0vwhC9oC2/24CgUDzP8DDDv/2v9eCqYC4P6FCtwCwAArCnkCqgH1CX8CVQVUB7YBBPrBBMgDDPsdBW0EZgHOC8j/zv26DBwAgv9xCJv+4vt7C3kAlfw+Cu4C5wRcB5UCIfsoCc4Biv3ACdcCjP95CWMCov6UCZsCeQBlCTwCcQIFCXgCZgE6CTsCsgPaCMYCnQOJCaD/GgUmCV4AiAXiCNYBgAWzCf8BXAQoCcf/0PvTBc0EQfzUBnAEfgGmDDIATPwYCH//VwWbCOwAnP8hCtr+r/03Cln/4QINCT7/4Pq6A2gDG/xOBBUEx/wkBXEEJ/17BgoEJv1gCEcDkvw1CqP/jQO6CH3/9gRvCEQAfwVdCfsARgR6CK7/SPztB80DLfzWCDsDHAP/Cnr/gQD8CRv/r/44Chn/JgJpCfb+H/pbBOcBhPoWByQBeQPZB03/NwSwB5T/xwLUCaQCtQBGDI//Kv3QBJj+XQG6CSX/ZwHnCnv/IAJ2Civ/QALqBHr+BgDzBAP+Ov7yBEP+jQHrBDn+ygDtBBT++vtxBDb/4ALiBMD+ZwSbA2IB9gP1BK0C6QPPBFz/JforB8YB+gDmDOT/MP/7BA3+PAFGCMb+gwRoBC0CLgViB+MAzv6DC4n/kABSC33/8wINClz/BAIiCLn+j/5xCN/+ZABiCLb+4f2RC7T/s/+GCyj/t/yfC7r/wQL6Bwb/gP1dCBr/4f6SDPH/ewPIC83/ZPv2DdYB+ftcDvwAQ/1jDvEA7v07DqwB8P0ADhUCZ/vIDUkCkPxvDsoA6vyODfMCQfx/De8Cd/2jDZ8ClvsjDlkBrv1XDj8Br/uVDaICzv3LDWoCSgB+DRAD//+LDloA7/4kDk8CWQHpDQsCEQFcDv4A6/6BDmYB8wCHDb4Crv+TDfkCLAZQC28BrgWQC5AAMAG2DWECRP/kDbMCFAKVDToC6gPVDPsBCATIDKQB4AHCDQQCzAHaDZQBUgLRDYwAWgJiDYoCqAPVDFEC9wHdDQEByAMbDXwA9gTXC2gAbgRPDEQB2wKmDS0A+AIHDaUCWQNpDSQADQTYDCIB7AVDC1ICiAT6CwsCJwWXC3ICVAW3C2gA+wVuC+gAjgQPDLIATgEpDn4BqQCGDmUAVv+UDtsAxv5cDu8BKAZCC/IBZARPDL8BiwVoC3oCygTEC0wCFPsG4M8DyP3W36IGYf+v39oGvQJX32IF8gPX3rYD4QQa3tQBGPzZ33EF6v0G38X81fwC3yT+uft23yIAPPu93wcCEP/t3nb8JwCb3ib8dARd3eb8CAVV3ef9YAWM3Zn/aQEh3sj78/on4o8DPP0O4koG5f7X4ZYGnQIS4SUF+wNz4JkD7ATS39YBzPv/4SkF0P1Q4TX9xPxM4WL+svuO4Q4AKPvR4dgBC/874d38VQAA4Rb9BQRv31b9uARO30j+KQVv39X/QwGN4Ob84vqu40wD+fyH4/YFnP5140kGYwKD4g4F5AO54boD2AQV4fYBcfvg47sE/P3b4o/92/zg4oT+tfs049f/EvuD44oBHf+34hr9KQCB4s38wwPv4An+eQTJ4JP+/ATF4O7/OQEZ4ij9h/ql5YcChvxR5WwFKv4n5eQFAQIM5BgFqwMb4/oDugRj4jQCAPvS5QkEYP7z44f9H/0n5Er+1vuI5F7/6fpC5cIAiP+04yb9oQBd4+T8sAMX4iL/PgQ14mb/qAQ24p4AfgE+4079TfpN54kByvt/54kEb/0q5z0FbAHv5SYFKAMe5V4EXgRH5OICkvrR5/YCsf5C5TD9Xv2B5cP9CPzw5Yf+8PqL5hUA2P8f5fn86ADv5Mr8sANC5Nf+NAQD5Lj/igTi4+0ApgHt5Fz9Yvqw6AYBcPsJ6dMD0fzA6MsE6wDX5zQFxAI555IE/wOL5oADn/oI6YACAv8p54H8iv1y5/b8Hvzl5wf+/fpP6H//UwDi5lr8jQGK5nj88QPK5eX/OgS/5ecASQT35S4CQQJJ5jz9k/qe6oIARPtm6psDj/w66rME+gCn6XAF0gIx6ckEKwS/6K0Dufqw6hwCOv/16SD8xP0k6nz8UPxv6ob9LPuW6vH+hgCq6Qf8oAFa6Wf8PASE6Pn/bAR36B4BbwSM6FECfAIA6QH9Dfue7ev/jvs17fYCufwR7RIE3wDh7DkFjAKm7M4EwgNf7PgDDvtz7XsBof9o7d37R/6m7TH8z/y97T/9tvvE7X/+4gAi7er76AHF7J/8PwQS7E8AXQQL7GMBJAQx7LgCvgKE7FH9uvt/8XT/Mvzt8CkCN/3C8CkDdwCY8JoE7QFw8GUE/QI58KoDtfs18eYA1f9B8Q38h/5+8WL8P/2a8SL9S/yp8Sz+HQH98Pj7CQKd8N78/QP475EA8QPu75gBkAMP8LQCsgJi8KT9U/yM9Sz/jfwL9ZsBWv3I9IYC3/9u9BIEDAFI9AUECAIe9H4DSvxb9WIAAAAi9TD8z/5r9X78rP2M9RP9zvye9Qr+CgH09E38/AG69Nn8kwMY9NMAOQP989QBygIJ9NUClgKE9Mv96/yR+An/2Pwt+CoBXf0W+BcCUv++930DWwCc94sDSgF99zMDtfxm+B8Avv9o+JT84P6H+ND8E/6d+Er9bf2n+Av+qwBO+J/8lgFc+AL9HQOi988AuAJ798EBJwJu95QCRQI0+MX9a/0V+/r+/vzM+r4AMf3M+qgByv6I+gIDtv9k+hkDngBP+ucCE/3y+tz/0f//+uH8Hf8P+yL9cv4d+5n95/0i+zT+nwDx+uf8hQHg+lP91gJz+sgAUQJU+q4BmwFH+mkCLALq+gL+uv0B/RP/Kv3c/IMAKP3Y/EgBNv6Y/GECA/90/IgC3v9r/HsCXv3w/Mb/xP/+/CP9Jf8D/XL9kf4J/ez9Jf4O/Xj+iwD4/Bf9XgHs/Gv9nwKI/OoA7gFw/LABFgFq/C8C/wHw/PT9+/2e/uH+L/2D/gcAEP2H/rQABv4d/uoBvP71/S4Cpv/s/UsCjP2Q/k3/MwCZ/nX9jv+c/qn9Bf+e/gP+cP6i/nr+8gCR/nj9lwGG/qz9dAL5/QMBrQHh/bgBkgDh/S0CJAKK/hf+lP4DAUb+P/3kAB7/zfy3AOP/hP0bAGgBKv7S/+YB7/6X/y4C2P34AKX+BQH9APL9bwAAAfr9yP8EARH+IP8EATL+qwHxAAb+SgLFAEn+KAJ3/1IBFgFm//sByv95/zkCwgKGAJ/+HP1IA6L+wft0AlcAS/y5Au8CQ/z3Alz/hABpA/r9xP9tA+799/5wA/79C/5pAzr+QAFlAxv+mQItA5H+u/47DakA8/1jDbIAGQIYC0n//ANHCxEAugNACsP/UASsCcz/9QFbA1T+1/rtCJ4FrPkkCG8GpPhACOYFJPkdCEcG1vnBCW4E5/gsCa8Ef/ipCEcFafqkCaoEX/pXCEIGtvpxCQsFAfunCGEF3/nCBygG5vjVB5IFXfm6B/QFF/poCRwEKPnbCE8Eufg9COUEpvpJCVcEffr9BwwG5fohCcMEIvt5CDMFBfpsB/IFJ/ljB08FkPlVB7QFUfohCdIDVvmFCPQD5fjCB40Ez/oKCQ8Em/rDB+MFD/vmCIYEQvtMCAgFNvolB7sFVPnzBvsEvvn4BnMFifrxCIUDgvk3CJEDCvlCBysEAPveCMkDyfqOB64FNfu0CFYEbPsZCMsEgfrSBncFfvlkBp0E//l6Bi8FsfrHCBoDr/nrBxsDKvnRBqkDOfvDCH0D5/paB4kFavuGCA4Ewvv3BzkEGftgBiAFqPmkBSIEbvrbBccE+PrDCG4CzfmFB50CUfkUBlQDYfvuCPICpPsvB+EEmPuMCJUDLv2YA6gDmv1/BPQDBP4PBqwDQv4MCPgCw/7HBUQDJP/UB4cClP+VBdwC+f+sByICTP/IAaECcwB0BYEC6QCIByMCPQC2AX0CnQF+BbsCAgJgB2UCOgHLAYYCDgPGBdkCXwNOB7MCrwI4AoIC1QTLCa0ChQKNBrn+BAGeBmT+AgUsBu8AHARxBnj/aP6sBpb+Xv+yBlL+xQGRBnH+QQGHAtECqwRSBp0COQCnBlH+AvwiBlj/OwOdBgr/lflDBbACSv2FBtL+BwU6BuMB+wTyCJcCJvu9A0MAL/4uAssCkwIJAacBdAHFAAICsAPGAdEAfADKAC4Cf/4tATICWv/sAEYCJfwnAlIBYAKc07kGBgLY1vgGtQF52gAHXgEs3bIGEAGR33UG3f2s+nkCjv3B/PEBbv1b/mcBBf1pAL0AQv2oASQCMP7o9+UCLwN51a/77QKh2ML7/AI228v7rQKj3fT7VgLV34r8OQJb4bP9YAK34uv9XAKx5Mz99wL55f79OQPO6MH9fgNa7Cb+bANG8ID+RgNx9NH+4AIP+Mr+rALL+uX+kgLo/OP+mAJ1/v/+8AIwAH//bwP5AjL/L//VC/sCwQI/C6MC/gFdC8oCKP07DNoCJwCxC+wC7gCDC8gCdATOCn8CLAWjClkCqPs6DBECGf4VDOwCkQMdC4ECg/ucCYoCT/vpCWYBg/uAClYCXPyWCe0CR/uNB0oArvsUCmsAyfpJBUkADvs1A3ABzQIhA9cCyAJEBP0CawG8A/sC+f9uArkCLQCNA9YCD/+cAtwCQ/+yAw4DLv7sAjsDYv75A3UDo/thC1UCMgRH1Ub86gNf2Fv88gMA21L8iwSnBNH/vQNp3U78RwOM39r8BQMY4cX9FgNp4mT+EgOJ5E3+hAPX5eX+zwOd6N7+9gMj7DP/3gMM8H7/jQNa9NH/LAPe99n/+AKg+tj/4AK2/Pj/yQIs/isA0wK//34ApwQ3BvX//gOHArj/0wSKBx4AjP6s8PkDQf6L9E8DnP777MkEsv7r6VcF1v5S6DoFbf+K5moFIQCn5K8FjgAX4+8FzACK4TUG3P7r/07+S/7o/4/+UQHb/8n9qgDk/8D9dv4H/wECvv0z/5wB/gG7/w7+cQKb/1D+OP/t/jsCYgLa/h8Bvv3h/+v+RP3O/4D/fwHI/s8BgP/o/w/+Bf23/0MATwDR/jMCCwDo/+D9Ov12//oAtQJo/xj/5AIZ/0QAZQPxAGsAbgOCATv/6gLUAdP+QAIFAm7+ogEXAi7+6wAbAgf+LwAfAvz9g/8jAvf9y/4lAgz+8P0ZAlL+LP0DAsL+nPzGAZD/qwJPABsBvgERAMABpwAVABgCdP8wADwCsP5RAB8C/f3EAOcBG/0mAUYBmPxtAYcA"},K:{kol:{yatak:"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",koltuk:"/CFoPULvdiArPkHy3B78PerynSHVPfbwTh7fOxbqux9APK/qDyGTPOzrziH6PI3t+ByNO8Hp2RttO+vp0RpAOxTqESMqOxbwiCGjOxrzACAuO9Dz4ByiOgrz2Bv+OcXx1BpPOfXvqCKCO9/xrR80OcjqEyGyOYLrVyI4OsDs/yK6Om7ubB7cOG/qWB22OJjqSBp+OIrsKBq6OHntKBrsOJHuRhyROMTqFSQGOdrwoiIPOfDzTSFbOKP0Yx6cN53zMR1uNzzyWBzQNq7wvyNGOZnyOCHFNpzrZCJZN1vspCPfN6XtJyR0OFHvAyBPNjvrAx8sNl3rEBwZNlTt1xs7Ni7uzBtSNj/v9h3/NYrr/CQLN5PxXiP8NpT0KiJ0NhP1rB8VNUT0ox6UNOryrx07NFbxhSRNNznzxCKZNJHswCM4NU7tyiTLNYbuHiVwNiHwsiEdNCPstyDcMyjsZR3EM/HtJh3gM73uDB31M+Xvkx/DM1XsVC3nIjceFC/4In4egi5QI/4eoC1OI80eti2qJP0dvS7FJDIeVy84JOUdbC0fJJ0dkC2tJJccki/hJLocAC9YJQUdGS6gJYIcJC+vJYEc4i/YJDocoC0CJQ8c9y0+JQQdZS3pI2wdXy21Ivsd9y+UJOwblC+NJIccYS/WI44dJC/LIikery2bJNUbli1bJGEcSi1XIGUfhy0qIZkfXi3UH3YfkS5qINwfli73H/Af+i1jH7cfMy4xIc0f1i1DIcEf9y16H94f2C0gIbgfai3LH6Mfey7lHwQgMy4FIcEfdS5NIOUfWy1AIIgfBC5rIwYfPi7jJDUemS7FJZkcdi5wJSAdjS38II8fYS5qInEdfC5ZIxgd/C4zJG4bvC7KIwYcgS1iIZEfRC2xICIfwC6oIJkfOy5VIcwfxi4/IIcfTi1hIBIf2C11Ib8fAS51HyMfJS6kIGge2i3mIbEfUy02IaIe5C4gIfgeRS7PIbAf3i5fITcfRC1iIb8edS3LIXQfdC+3JCgd2C4gJW0d4y0QJU0ddC9WJPYchS04JMschS1/JPMcXS5IJX0dmi6TI4AcNC6hJG0eVC+yI6sdzS6MJHMeUy8OJAUeeC4TIy8dKy5SJKAeYS2II6QdSi+KI8Mdey0tIlYfTS3lIZ8e4y7yIQcfTC47Ipof5S7KIbYeXC3PIXce3C1IIpYfNC6IISceey7yIjAdYi1JI7sdny3NI5seVy1kI/Udwy4/JKAeoS0kJHIeSi/cIyAeXC2zI+AdOi+aI0EerC7hI8AeFy7xI9UeQS9LI+AdbC0JJEgdci1CJHEdSC4NJfIdiS5gI/Qccy42IyodZS2xI4sdYy3uI8cdnS1wJD0eZS9vJKUdxi7pJOAdxC3OJMcdcy8MJF4djC2aIh4f8C5PIuYe9S4RIpIe7i22IlgfRC7DIQceUC06IokeYC6oIlgfXC0aIlwegS1dIj8f7S4fIvke8i7wIaQe4y11In8fOS6rIR0eTi0QIpgeTy5vIn8fWy3yIW0eEi7gH7YeVS3fIMYeRy6OIbwf1y6yIC8f1C4EIWYf2y2sIbkfey2VIYEfRS0MId8e8C1qInsd5S1xIxcdaC4iJIEbKi7QIxAcpi12H5kfni2DH70fnS2kHxIfyy3CIF8e/y2pI4Yc4y0pIzQd5i3zIjkd1y2QISce7i2GI/Ac3y1KIzQd3S3WIf0d1C28IR0esi0rIKUemi63IUMepS7NISwe8i5nI1QdAS+BIw4djS4JIOQeGi/FI6Qcgy6hH2UfSS6UH/IfLS/9IykclC6VIU0e8C48I2AdkS64IJIe8y4RI20dvy8vJGQb9y6AIzYd3y51Iq0dYC6HH94f3C0TIZof6y2SH+0fgy3OH60fYi7dH/EfLi72ILEfYS45INYfdi0zIIkfoC3rIIgfrS2dH8gfPi6uH/wf5C0wIOAf5y3TH+0f5i6JIdEe4S68IRkfMi5JITMeeC0BImQfRS4NIqQf2i0bIqUfWy2SIYUeSi21Iage4C1IITQelS5TIVkeCjEyIgMfvjJeIuceRjKvImkfZTF4Im4fIjFKJKweMzKCJJgevTIGJAwe1DDUI00ejTBzJOMcfzK8JL8c9jGIJSgdwzDNJXIcBTIkJl8cUzIfJckbOTDaJBoc/TAzJTYdzDClIxUeATEDIsYebDK1JJsbiDJdJHwcwjK9I8YdvDIWIoIeTTCSJN8bnzAmJJ4cbjHbH0MgqTF+ID0geTFzH1ggrTINICIgwTKFHzIgMTLnHlcgZzKXIC4gBzKsID0gMzIIH3cgCDKFIC8gkDFyH28gpTKAH1AgVDJ5ICYgnjLsHzggfDHPH0wg3DG3Io4frDGKJL0eYTETJpscbjGMJUQdsjFdIDAg0TG6ISceozE2I18ddDHhIxYbjDGkIyocojGwIDsgUTEaIBYgxjI/IP4fbDK8ICsg0zLNH+YfTzGYHw0gCDLPIEIgGzLbHscf8zEnIOEeAjInITYgOTGdIJwfxTKoIE0faTIkIRsgzzLoIJ8fQjHDIM8fkjEPISIgjjKaJAod/zFFJYgdBjHuJJAdmjI8JM4cpzABJAkdnzBUJD0dfTFEJagdizF6I4gcsTEzJPQexTKPI+cdNDIhJNUevTLOIzkenjHYIn8dvTGhIygf1jApI2AexDI8IxAefDFeIf8fNjE6IaQfyTJgIXMfbjKIIfUfxTIvIREfKzEkIW4f+DGMISMg5DHnIKceuDFBIswd6jCcInoeUzEQIyIf9TC7IrUeMzKjIwUfTjF9I/4eszJ1I2we7DBFI5MetDL6IqAeNTI4IzEfyTE/I08ftjKgIjgexDDDI/AdzzD+Ix0enDHMJGweoTE+I0YdojEMI3Ad0zB8Izce3zCjI3UeMTH2I9QeszI3JNwdJTK+JEseHDF3JF8euTLiI5odazHZIdEfxDLFIUIfxjKKIeYe6zEUIu4f4DE1IaAeJjGhIW4fXjIKIsEfIDF8IT8fcjGYIesfxTKSIV0fwjJeIQAf9jHYIQ8g4DEPIaYeLTFzIYofazLPIeEfJjFSIVQfADJeHzIfQTEdIM0fbzLdICAgzjIgIJMf0jKAINEfBzLlIDogmjHOIC8gSTFsIPgfbzG1IUweLjFLI58dmDAYJDQbDjG/I04cxzEAH2Mg3DESH3sgmjH5Ht8fgDE4IA0fCjGSI7UcLTHsIrEdRTFKIvYddTHwINAeIjFLI5AdJDEiI7EddDFDIcceeTEbIcoekTF1H1cfSzIaIa0eSjI8IaQeKDIkI28dJDJXI0YdcjKUHzUfFDKhI40cjzIHH78ffDIkH2Ug/zHXIywcUTLxILAeLDLcIoYdYjJFIO0eNTJPIsgdLzJYJBYbKjJNI2MdPDLLISUejDIIH0IgBDJxICggLjImH4AgrzFfH2sgkTJ4H1QgTjJtIBwghDLYHz0gnTHAH00guzFTICgg8zElH3ogazIvH2YgGDLNH1UgIDJwH3MgxjL+ICgfyjIwIYIf5TGsILEeiTE7IQ8gajJcIQcg/TFYISwgMTH4IIcfOTENIbYfeTG1INweUjK5IL4e7jMoI9YdZTVFI1YdNDV5I8kdYjRqIw4e8jPzJGYd1jQHJR8dJzW1JLIcgDODJDsd9zL6JDcctTRGJYkbQTTdJf4bDDP6JdQbITRiJoEbeDRRJZMatDIpJacbYTOaJUMccTNFJP0czzP7IpIdlTTYJI0avzTfJGMbMDVpJGUcYDULI/wcpDLIJJIbATOmJBEcoDQrINke3DT8ILkeojS8H8sezTVDIF8e0jXdH2UeODVkH3kehDUEIXYeODUfIaUeSTVoH7IeMzUBIZ4ezDSxH+IexDXYH5AefDXnIHkezTUqIIMetzQUIOce3TSNIw0edDQcJVEdnDNKJsAb0DPaJTIc3TTdIK8edTS5IqYcNzS5IyocgTNaJJQawTMXJD4b2DQkIboeczRuIKAezDWQIDEeijUpIXgezTU8IBAeZDQWIIQeNjVLIaoeCTWeH/0dyzTxIFcdNjXBIZ0eJjQwISIeoDVMIasdgjWtIV8esjV1IfQdQDRgIV8eyzSxIZ8eyzQsJekbZzSiJU0cjTNuJYwc1jTUJKobGDOdJE0cGzPrJIIc+jOtJXQc4TP9I3AbkDTqJIQdPjVBJHsc7zTTJFEdQTWFJNQcSTSlI0ocpDSmJJ8diDP+IzEdRjURJJMcrzQhIpAeMzTlIUgeoTUNItAdeTUuIlAeiDXoIXgdEjTGIQIeLTU1IogewzTIITsdRzSUI00clzPNI0MdOTRNJMYdqjP8I4Ed9zSSJG4dKTSTJLAdSjVPJPQcmzM3JGwdTjUWJAYdBjVNJIMdszRjJLsdUDXsI6YcXTNpJN8cbDOrJBQdUTREJRsdMjS+IwYcODS+Iz0cfTMrJBQdijNjJFQdDDTQJJEdAzXeJH8ctTQwJeYc3DMRJS0dFTWQJDwcjjScIlsejjWPIqkdhjVYIlwdFjXHIlAesjQKIgcdIDRhIigeXDXAIgwe+jM+IuYdnTRZIngemTVKIsMdiTUbIm0dHjV4Im8evDToISgdLDQbIj4ebzVrIi0eCTT7Ifkd4DQvIJQdRTSdIEcegzVnIXUeuzWsIOIdxjX3IBweNzWCIaUe0TRpIa8eXDTnIIYeEzS4IuMcwDPfI3Ec2TKGJAAbUzMnJIwb5zRqH5IeDDVuH8MesTSoHyceaTT0IIodcjMVJMEb2TOyI5wc3TONI6ccXDS8IW0dsjPtI0ocyDPZI4gcSzQSIjgdVTTiIWIdgzRBIMUdHDX8ISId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iitkIX4ZKyxAIGQYxSzWHwwaPCxXHxkZlCvMIOgZUyypIIYa9SviIGcaZiuKIHEZgCskIB4ZwiuiHwsZqizVIDUYLSzUHi4a0ivNHlMacSwIH+oZySzNHyoZrCwgIfMX0ixTILEYxCyaIHAYzyxxIJQYqixjH44Z1CxlIXQZ0yyHIVAZkSxYIGcaYiz/H7Ea4St6H/wa1CxCIZUZtSy7IA8a7SwBItwYxizLISkZKiysH+EamCsqILgZtCstH6AauivtHhQapyvFH80akitgIC0aoisrIIEasys+H7cZoivKH3IZuCvuHlYatyuIH90aiSuhHysamStSH3oajCxEIQIaGyxOIRca+SyzIEcZXytsIOIYjysgIbgZRSvMIEYZPyzuH6UYuCsNILAY0ywsINYYyiwSIb8ZYC0TI3Ie3C4fI8seGC+GJBUeeS1YJMwdpS9XJUYczi1eJVccrS38JMkcSS8vJescUS3kIHEfdy7WINAfai2wIH4fXy6vIMsfjy4FIcUfRS0YIUMfpS3HJB0dKS/7JFUdGC8KJGAeZS3mIyYeQS2SIfgeui4eIlkfRC0AItgeCC/FI4EeYC2RI0EeqS6oIYEfHC9QJDwecC0jJAQehi18JJgdGC+5JM8dUS1fIsoewi6AIiofSi0sItAevy5OIkUfqS5PIZcfPi1PIRcfWy6iIL0fdi2mIHsf4i2AINAfsy7tIWwfRC3WId4eKjFRIjwflzKGIikfhjJbJGAe8jAPJIEeRDKiJcUbSTBQJQ0crjDIJBcdSjIoJfAcdDE6IDggmjJbIB0ghjEgIDMghDJLICUgqjKIIBIgajFwIC0gxTCkJGkdYjIDJUwdgjKQI74eFDFYI80eXzHyIP8fqzJ4IbUfVjFYId0fijIeI+keGzHnIvAerjIHIdofhjITJJceBDHNI6we7TA/JEcefTKCJBseRzHEIasfnzLpIYUfSjGGIcUfqTKvIZ0frzK5IPsfZTGrIBogezI6ICUglzEXIDQgDTIgID4grTJIIcMfWzEjIesfIjRUI/sdUjVlI5MdCzXlJOkcqDO6JFAdVTRTJu8arzKKJZEbFzNVJUocjjSbJbgbqjSjIMgetjWmIGQeuTSFIMcetDWUIHoetzXUIFUemzTYIL8eRDM4JYwcsDRiJRIcLjV2JDMdvDNnJIwdeDSPIYsemzUcIgoeZjQHInUeMjUxJEod2TMmJKgdpzWUIS4eJDW5JBQdrDOXJG4dlzPcJCId4jQOJa0cUjSBIkkeezWqItodXTQ+ImIejjViIvUdrjU4IUgehzQ2IaIeozWJIIIezjSAIMUePDV0IK0eozXiIRUecjTTIYEeTDalI6gbHjfJIxkb4jbeJNMa6TXIJHkb+TXtJbYZxzQTJm8aVDWDJcYaWzZuJSYanTa8IbwbTTeoITwbqDapIb4bSTeWIUsbUTfQIS4bkTboIb0bhDVQJfIafjZAJUoa+TZlJPUaIDZLJJQbgzZuItIbUjcII0IbfDbvIswbCDcVJAUbMzb/I5sbXjdsIi0b8DafJO8aBzaRJIwbzzX4JFMbxzYGJbAaZzZNI8EbOjdmIzMbczYgI8gbSjcxIzobZzcQIh8bgjYlIsEbQjeRIVAbsDaZIbAb/jaXIYgbVTfQIj4bhTa2IssbiS2NIrMdhS2pIz4d+S1fJKAbxS0XJCwchS6qH+sfgC2WH68fEi+mIt4dNy+nI2Md5y9HJKQbci9GJE4ccS3qHwofci0GIYEerS3kI6YcfC1cI20dgS0lI4EdfS2yIVAejC3GIxwdfi2CI1gdei3+IS8efC3ZIUMewy5mIAYffC2aH34fbS2iILQezy7RIWgeJy+II3wdQy/RIzMd2i7pIVMeXy8SJM8cdC67H/gfuS7sH30fyi6sIXkevy7eILkeHi8zI50dJS9lI44dkC2tH74fWi7DH/kf7S24H+QffC16IV0exy5xIYceJjHUIYEe8TBqI9AdYjA4JJMb0DDpI2gcuDJIHzcgpzEvH3ogoDLgIT0ejzJ3I40dUzKOJGUbYjIUJFMcYTFAH/EfRTFqIFQfzzDAI9wc7DD8IgUeADFtIi8eOjECISAf6DB9I7Ud7TBEI+wdNTFlIf0eOTE3IRAfrDK/H1wfmjEdH2IgVzG5H4gfmjJBIc4ejzJMI6UdizKdI2MdnDJsIbkefjLzI6QclDJJH1sgxDJTH9sfnzIOId0epjJ0IBYfmDJvIuYdmDIAI8MdwjE8H3oggzJKH1wgKjJDH3sgOTHOIDMfoTLZIO0e1jPZIkcdhjMRJLocvzKcJE4bGzNeJNgbvTWbH28e7TR9H9AePjXtIsUcCjUtJCocYDSrJHIakjSLJDwbhDTNH1EeLzQOIeEdNTNPJA0coDPUI+4cqjOmI/8cIDS6IboddzMoJJgckzP8I9McATQhIp4dFzTrIa8dhTVdIKodwTSCH6geUjRkIAkeYDUFIkEdDTURJDgc9DREJAgcaTVBIisdsjR6JIMbrzWSH6MemTXWH+4dWjXWIU8dbTUWIW0dHTXSI2UcEjXxI04c/TSjH9EelDWpH68eTDWsH8weITR/IcgdaDWmIVod1jVJIwQbmDUSJMkaxDTZJDEaGjWQJE0aSjcTIScbsDYLIakbyDZkI2YaijYXJCoa4DWiJGEZIDZzJKkZXjY2IXAbFjYaIiQbSDVlJGcarzXMI+oawDWZI/MaCTa0Ii4bizUwJLEapDXxI98a/zUAIx8bDDbaIicbIDePIcYalzYPIZkbNjaSITkb+DbyIo8aljYCJDkadzYpJBUa7DYVI4caOTZVJMAZTjcVIUUbPDc0IfQaATfJIpEaETcxIpgaqja1I1IaoDbjI0kaxDYYIbIbSTcgIVgbEDcmIYwbCDaDIicbCTegIpEaDi7aJTMcRi8AJi8cqS0rJc8bty27JIsbpC4IJkMc/y4vJEcboi5JJFUbwS8oJBcbtDA+Jhoc7jGRJu0bXDF7JjEcbzH7I6garDABJNQaCTI6JJUa2DJdJmQb/TPPJgsbfjOtJmEbfjNbJEMa2TJQJGwaMTR2JA8azjSHJt4ZnTVjJnEZAjZ/JSYZ7zX9JCEZRTWJJrQZNDWgJIAZwDSjJMUZczWTJG4Z4y2YJREcxDUeJmAZUi5wJCcbmjWnJEQZPi4jJs8bIy9FJtsbqS1FJTAbrS5gJscb4C4bJIQaHi5iJNsaoS//IzsazzClJqQbsTHZJo4bOTH6Jm8bMDEvJNAZezAYJPgZ9DFXJKkZ8DK6JtIarTMCJ5caRTMBJ54ahzNQJGwZvjJRJH8ZRjRcJD8ZtjSxJl4ZWTV4JiYZ2DWyJeAY+jSpJhwZuDXiJOMYDzV5JO4YBi4QJnMbfDVKJr8YTjRGJLkYlS1oJXYasC6hJkobIC5jJHkany4rJA4aeC8JJK0ZJTEfJ+EaGTFaJFUZSzAvJHwZ1TGDJCMZlzKAJO4YhzVDJaUWCiy1I94U6ywvIw4VczKxJp4ahC9gJnwbxjDKJ/EX3y0gJoIaYy4mJFMZLTWMJKYWKi0dJYsYKy87JOQY0zCbJJwYEzBvJLkYljHAJIYYMjOPJCEYVjLBJFsYNzRRJO4XMzTlJqUYajVIJj0YvzUZJeoXtzX0JJIYzjTIJkoYnC3cIpAVBC4XI2gWjjJGJkIbEy4TJ78XlzXbJb4X6jCAJ1MZUi8YJ28ZkjM9J0sYuCwSJP0TxS1+I18UWi4qIwUVui5tIyMWzC73I7wXZC7eJncZHDQMJ/4XRjVnJqgXuTXKJV0YsjTiJr0XFy6OI1kXCi73IyQY2TP1JucZozFMJykZJjBNJ2wZ/jJzJ6EYGSxIJaEUjSzEJecWAzQ8J0UXoTQEJxUXfjNjJMYY5zHVJgkbry78JwcVWDJJJ+kYazL6JuEZADM+J34Z5zIQKOwUDzFzKBIVky89KCAVVTJDKPgUszFjKAIVri1+J8AUbTPVJ90UnzS3JZ0TTDSVJLEURjRVJ7wUQCw2JfkWJTKBJoUbXjBqKB8VLzKnJ7sXvTQFJT0UbDXyJbsWSzDoJnoavjHyJkIarDMaJx8Z1jK0J5QX+S+RJ/cXfjG0J9oXhi/DJowaDTE1J3caki69JqMabzN2J2oXGS9jJ+wXYzCHJlYbMTSiJoUaly3RJFQcDC5xJcgcGy93Jcccqi/oJIEcpi+bJEQcny17JBwchy6XJd4cyS76I9AbRy7/I8QbQC85JOkbwC0sJYwccS85JbEc1S0+JOcbiS9cJA0cgjHYI4EbYzHgJdEcgzBeJDUcazKSJPEbQDJZJYAciDALJaYcDjIXJI0bBjHsI6EbTzY7JbQZ+zXqJR4aQjJYJL0bvDAVJOsb/jJ0JJ0bejSuJPAalTT3JPUa3DKYJMwb1TLyJPEbSzO9JRUcMTM3JGAbPzRsJOca+jJiJQ0cdTTcJXEbbTULJm8a9jRLJbIavTMNJvsbqjMqJAobIzQZJsMboDRdJRgbCTaLJIoZ+DS5JEcabjVvJNoZtjUMJkoaMjaoJe4ZFDXOJZcaazL5JD8c7DHSJcEc2zB5JcwcbzChJHIcQTbVJJIZ5jTrJJkauDVpJKkZJTWKJA4asSVANUbyJyQxNeP0+yKmNEj1qiAFM6f0qx9rMmvzsx4eMvLxOyV2NcfzMCSEMljtACVKMybutiXxM0rv5SWrNNPwSCPaMd7sXiKSMaXspx7OMXnuRx7fMUTvIR7cMWHwKiGeMcXsYybqM/vyxyTVM031rSM4M6j1aiGQMdn0YCAAMbjzeB+aMFHy2iUdNFb0iiWfMBzuOiZ0MdnuzyZgMhbwvyY/M4jxwyTrL7bt6iNgL53t/h/qL6DubR8LMHLvJR8sMKbw7yJBL2Ht+SYOM7TzRSXvMrj1NiQzMgn29SF0MAf16iD5Lwf0ICCLL6byOyY5M+H0qSZNL9zuJydGMJjviidpMdTwXSdZMkzyEyaRLmjuWyX/LQbuMyFNLr7uaiC5Lrfv9x8XLwPxOCTjLRXuTid/MqD0miUtMkH2mSRkMXb2fCJ7L1j1eCHvLlz00CB+LhXzdyaXMpz1tid6LuXvDCiNL6PwLijKMMbx1ifVMUTzNiepLVvviCb8LMTukyLJLADvlSFPLRTw9CDNLVfxbCW7LNHurCcsMqb1zCW7MR731iTZMBr39SKKLuv1OSKQLd300SH3LKTzwCYxMqX2sSjnLXHx6igMLxXyzihkMB3zZyhsMVf0PSjqLOzwkScRLFLwpSO4K7PwwyISLETxDyKNLDbyjia/K1rwkiidMRH3VSZyMTn4ISW4MCD4RCPrLQL37CKDLA32BiNyK9v0jCe7Md/34SlELbvzGipzLkP06imzLy71WinaMCf2fSlMLE/z5ih7K97yXyW1KuTyayTMKhrzrCMAK73zBSgxK8XyoynZMBn5FycsMb350iWAMMf5wCNxLRT5gCP2K0P4uiPBKlz3cyggMaT5MStILMn2cCt4LTD3OyvHLuv3lyr8L4/4wSpWK1n2DCqrKgj2UCbOKfz1ZyX3KUT2jyQ/Krf2NSlCKsT1xiq8L3L8LigAMND8AydOL+D8HCU7LJz89iTaKhX8OiXMKW37iCkPMLf8wyxaK5/66CxxLBv7eizKLab7yCvqLib8USxtKjn6bivbKer50ifWKPn57SbxKDz6CyZSKdD6lypgKcb5Qiw+LsgA0SlNLtUAzCijLcsAGCcnK6QA+yb1KT8ATycPKaf//yqCLtcALC6FKg//Oi6TK47/4i2xLAwAPS2VLYYA7i2IKZL+9SwGKU/+fSn7J2H+rSgjKJ7+6SeHKCP/HiyYKC/+iC3cLGgFUyu9LG4FdSocLDoFAikCKswE+igOKWwEWilIKO0DdizqLIQFrS/hKYsDli/WKiQENi/AK58EeS53LBoFeS8XKTUD/C52KO8CgyscJ/MCpyplJyUD2CmzJ4cDDy7qJ9kCfy6sK9AIlCyPK+UIzisCK+gIuCo5KW8IuipjKBAIEyusJ6gHiC3CK+wIpDCcKXsHczBNKtcHDDDmKjkIYi9dK5QIoDDrKDUHeDA5KDAHTy2JJuYGcSy/JgIHqSsXJ0YHyy+AJwwHMy+cKsoLkS14KuML6SwVKv0LGSyWKIsLLizeJzALgyw0J9cKYC6lKt8LcDFFKbYKGzG/Kf8KnDAmKkwL9S9uKpcLkDG0KHsKeTEPKFUKsS4MJgwK2S0+JjAKDi2gJnMKMzFFJ1wKui/KKf0NWy6nKSwOti09KUoOOi36J94NYS1yJ4kNty3jJkUNCS/LKRoO8THMKAkNkjEvKUMNDjGDKYENcjCxKcwNIzJUKNkMIDK6J64MpS+bJXAM3C7ZJaAMFi5lJuoM5DH8Jp8MHjA8KckP1C4GKfIPUi6uKAkQ+i2LJ3cPHS4UJygPXC6qJusOaS8kKeUPVzJRKPsO9DGqKCMPYDH9KGMPwTAuKZkPkTL4J88OozJsJ5IOPjBZJRMObi+kJUQO1i4UJp0OkDLNJnQOVTC0KAcS/S5TKA8SeC7oJwASgC61JlYRuC5WJgARAC8IJqgQsi+eKB4SyjLUJ54RSzIqKMQRsTF0KOURETGkKP0RKzN4J3ARaTMDJyUR6jATJdIPIDBRJQsQiS+jJWMQfzOPJswQry4XKN8TgC3sJksT3S2EJCcT/S2WJ6wTmjF5KNkT8zCPKOUTPzCMKOoTfy9iKPkTOjJRKMoTTTPdJ4ATSDDgJc4bpS/WJfobAjMfJwcakTR0JhAaUjTCJj4ZxzTAJroYyzIZKLcTKy3sIRIYKyxCIXUXUCubIa4XuitWIYAXWiy9IuMYiiuIIoEYMisQIhUY0iyeIr0YwixtIZQXEi1YIoUYRS0lItcXSSyHISgXeivtIVcX3CulIS8XhCwLI5wYtCvjIj0YUytvIr0X9CzqIncY1CydIUoXMC2bIkgYVy1PIrQXXyy3Id8WoSswIvkW+yvmId8WpSxYI2kYzis5I/4XZyvEIl0XDy0yI0YY4yzFIR8XRi3VIhkYaS17IpAXgCzuIacWtSuBIqQWFCwkIpEWxyygI0MY4iuTI8YXdCshI/kWKy1wIycYAi35IfIWXi0EI/UXgi20Im0XriwxImYWxSveIi8WOCxrIiwW3yz/IyoY/CsAJIwXfiuaI6IWTi24IxMYEi0gIsYWfS1II9QXuS0zI1oXGy2JIgYW0StVI5gVfCzTIqwVFS2PJDAYAyx1JD0XiCv1IwkWZS0uJEUYli23IqsWiS2wI+kXoC7eI8cTAS+VI34UaS+7I8cVsS83JHUXBTARJIwVbDCWJEMXtDBoJGIVGzHpJB8X8y/iJHgSaDG0JEUV3THqJPoW2TDUJEESZDKEJDkVxzK0JMoW7DHeJDASlTNoJGcV5jNzJKsWITPSJH4SKDVjJKAYLzPGJ0AW7jEPKGQWPDX1JcAVfDQrJxMWyi/kJ4QWljAcKIQWjzIBKFMW+DGXJMoS8DSOJM0VSDEeKHUWxS1QJyIWxjOFJ0cWtSuQJF8V2S62J3AWPTUrJcEVRTV6JPUX9iypJikURi+3JLkS4DJXJX8RvDEXJVAR8jP2JR4SuDAZJXgRUS96JQ8S8i9AJbMRty0xJgITNB3APR/zcx7tOr7z6B/mN5v05CDBNf30zCHfM0H1YCxlKdYLVC2mKCsODS4dKNIPYy5FJ7ERci6UJYoSKCs6KrcIcht/OEvrHx0GNgTsjx7OM8ns/h/QMUjthCG0L4btDiP3Le7tYCStLLvudiWlK0bwJSfnKpzyYCjuKbn1vCn6KMH5TysiKDb+QS1gJ+cCBi/zJv4GcjCaJi4KVzFCJpUMFDIOJlsO9jKuJWAQ8TNNJz8TmDAQJHoagTNdJOIZ3zI+JPsZ8y4pJOAaZTEcJFcaBTI/JCka2DSDJGQZbDWlJDMZuy3PJPsaui8TJMIaJzR6JLsZhC17JN0YWS1pJSwZhy2hJJwZMi4uJMoYNC1yJkwXqS05JlkZtCyQJnUV3iy6JawTRzOGJDkTTDNcJCkUKTJlJMUT6TCsJMQSHTGGJKsTJjCPJO8SXTBZJNATby8+JDYTpy8CJA4UqS2XJFQayxqEOO7rdxwNNqHsyh3FM0/tyjT0JpAUJh/YMeTtnyDIL/HtEyIVLinuaiOyLNDukSSYK3XwQSbCKrDyRifRKcr1wyjWKML5ZirzJyv+ciwgJ/oCLy6bJu0Ghi8mJgYKdjC0JWwMMjFxJSAOAzIcJecP8TTFJtUVVTTdJs4SITWSJuwW6CelLMYAsylgKwUF/CXxLdH8nSQZL3/5DiRiL6r31CO3L5r2jCNmMAn2HCNFMbz1jCJeMoT17jDNKPkQSjDeKBMR4TKmJ0cQljL6J3YQii6kJkAQVi4HJ4kQFDM8JwoQJjPDJsoPyC5BJgAQkTAlJRQPpC/JKCYRBS+NKC4Rui94JU8PkTGeKM0Qhy4aKCURJi/oJbEPLDJOKJ8QVC6YJ+IQjTLZJXUPmDEjJSEPlDPZJVAR/DO5JuARsjMuJz0SQDOtJ4USxjIGKK0SOjJJKMkSnDF6KNcS8DCgKOASPDClKOcSjC+DKPcSzi4zKOISTS66J8YSiTJJJbQQbTESJZEQiDAxJdAQ0S9nJQ0RNy/DJVYR0C4cJt8RZC6GJj8SJS4WJ4ES",otur:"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FRdUHqci7xYQHrsjGRYpG+wn0RWPGsInQxe4Gvwn4RY3GwkoVRdGGvIn0hUNGsQnehZKGwcoqRZPGb4nthaGGromdxagG/Mn1hUHGzsnahcTG0Yn4hadG/AnYRdaG5Mn0xUyG2snDhaFG8gntRcBH9UkDBepHzMlGBZRHwElzxeiHpsk3BVnHmIkyBW5HpUkhhanHzQl2RbjHRYkcBaUHn8muhftHbkl9haDHn8mnxcuHggmsxYtHRwlcRYGHrsmvRWEHcYlsBeaHeYlARbRG5sn0hWlGzQnZRfOG10n7xb9G8UndxeWGwAn0xWMG/4mchYCHNYntRZCG2wmuxaZHHglyhX5HO4lChZ1HaQmyBUbHSgm6xYIHrMmDRbfHXkmihfVHTsmxxWiHfwlgBdcHXMm4xagHeMmcxanHegmmhf/HBMmxRUgHkslxRVcHnoleRYrH/YlwxabHdgkuxZjHQklxBXXHZYlwRX/HdUl+xVVHkQmqxeXHqclBhceH/UlABbWHswlwBdAHmol+xVIHGInaxcxHCYngxfwG9EmcRaGHJgnsxaWG10mzhUJHPYm6xZ8HIcn0xXhG8km/BUJHIAnZhf/G0QneRfGG+smdBZMHL4nsRZtG2YmzxXcGxUn8RZCHK0n1BW4G+EmsBbEGRwn0xWMGncn5hZXG/0nYxeSGpknWBf2Gs4nexZfG/0nExZGG9wn0RXeGpwnVxYRHOslPxalHRglOBaKHo4ibBYqHsMjMxZ+GT8oQxaTGVkoJRZsGbYnPBaYGskmUhb6HSUkORZBHTMlQRajHIYlPxZNG3smNxaqHQAlMhZ5HSolQBakG2kmRBZ5G3EmOxbdGSUnGBd7G4QmGRefG3gmPhd8HSUlQxe0HfYkHxf9GTUnXRcLHjskGxd8Gc0n4xalGWcoXhdCHtgjHBdQG40mOxczHUIlHxenGtwmNRepHJAlyxfMHtUiQhemHRclJxcnHPIl+xaHGUsofBbqGvUnkRapGW8oGRbdGTko/Bb4GVQoxxbnGvon8xZWGjMoEBY7GhAoNRbLGucnWRamGV0o0hawGWMohRZLGjMohhbxGVkocxdnGxonYxefG3AnsxYHG3wmChavG7An5xbTG9gndBbPG+Qn0xVhGx0n0RV5G0snQBYSG40mGhcYG6Am6RiXHQEmchq8HdslJxr0HTwmSxnhHVAm/BheH4Al6hl3H28lUxolHxglmRjrHj0lTBhoHyMkJhq+H+EjlxlSIDskdBhrIMwjkxnYIL0jIhrPH+MiKhiaH4gjrhgKIEokmhirHv4k3BhlHbolQRpWH+AiORpYH7wjbxrYHtAkhBp+HYUlIRg6H24jYBgVH/8jcBm1GmYnrBmGG0EneRlHGmQnsRrTGjMnuBpvGkQnIRrvGT4nXxqSGyYnCBqsG0AnJBr5GXknBxqNGzsnnRk/GoQnoBptGmonVhp0GyonqRq9GlgnhBmhGnsnwxkIHmkmfxmKH4slAxm9INsjHhlMIFQksBlmGzsntRkfHQEljRkmHlwkNBnUHqQiThmOHlsjphmuGz0nUBnxGh4nuBocG/8mYxq3GyYnxBrGGucmSxmWGgcnBRrYGz8nDhodGrYm7hldG+YlBBpMHCgnHRmkG38mpxrJG2AmXBo3HP8mphr5G6cmJhnaG7wmmxk3HBInJRqhH0IkqxkUII4kyRjcH5kkPxpKHwYkaRgLHz4kXxhYH3MkOBkeIJwkYhlzHpIjjxlZH8IleBqwHuok+BlEH6YlZRr2HkElmBkLHoUknRkXH+IlphhkHjklfBqAHgYlgRmiHPMmGxlcHJUmmRqNHHImUxq1HOMmlxphHBkmCxk3HEwm/Bm8HAcn5hk1HLMllxn3HYwkshgzHlElLhm8HvMltRhkHpEl+xkFH8clIxkBH9claBrAHmMlqhifHnYlahqHHnklBhrAHuElpxnWHgQmghpbHhwljBjQHtskjhgUHxIlaBmzH04lkBkuHjYkihkoHnEkoRiRHhglnRjKHlklDBk8H7ElOxpQH98k1xmgHzIl8xh8H0UlXRoAH6EkahkZHbAmjBoMHT4mlxrQHPUl7xlJHcIm3hl2HHclDBnWHGgmQxpBHZAm9xiuHCMmdBnYHNQmkhrJHF4mmRqUHAsm8hn8HOYm4hlUHJ0lFBmSHIYmUBrvHLomAxlsHD0m+xmhGjomNxkWG7kmWxrzGxwnuhowG6wmtRqAG98mBBoOHDUnnxnwGyonPBlmG/QmSRkeHSUlCBlHHogkdxj7Huki0BicHo0jzBn0GUQn5Rn9GXsnrxklGsomhBlfGwEm4xiHHsgjGRkYHrskGxnyHcokdxknHM0lAxlVHl0kCxk/HqIkcBl7HI4lcRlNHL0llRmzGlImQBprHKslRhqRHIolExpQHnUkDBpXHkMkZBq2Gk0m5RmiHqUjbxozGrYmZxoHGn8n1hnAHmYjShpCHMglGRo7HpIkVRpxG/slFhojHpQk7xn7HnMiDxpmHlokNBo6HRUlcBoCGksnAhp0GyUnIRocGoAnrhldGoInhhpuGnYnUBpgGyYnkBq6GmEnnRmiGnIntBlXGzQn7xkaGoAnVholGnwnFxqqGoEnHBpwGo8nnRowHC8mnxpSHIUm7Bn4G7oljRluHAQnVhp5HPIm/xmEHBonERkDHF0mHhknHKcmdxnrG9olUxoYHNAlehsMHjcktRwvHrsjhxxmHkAkBhxOHncksxuCHwgkRhyOH8wjhBwVH1gjGBsBH+cjrBqdHy4jMhyeH6ci2hszIAoj6RrMILsiiRu4IH8iBxzqHyMiZxroH9IiOhs/IDojEBvHHqkjYBvvHf8jABx2Hw0iLBxDH3gieBzVHhkjqRwLHnojcxp1H9EinRpUHwcjCxwOHLIkShx0HLEkERzTG64k/RwFHFokAR3QG1cknBxuG4wkyBxpHHkkixx/HJkkpRx9G6UkjBxtHJkkJRzOG8Ak+xzOG3MkyxxfHHsk+Rz+G3MkIxwCHMIkSxxoHnAkABydH/QjQxvbIKYiiRtJICUjTxxjHLEk9Ru/HT4jshttHvsiJBsQHzQiVxveHnciRRyaHLUk8Bs+HJYkBB0rHDkkyhyPHHYkBh30Gywk7RsBHIIkjRyeHJokeRxrGykkKxyFHI8jjBwcHaskthu7HEgk8BzVHNQj0RwSHXwk/hzwHAgkyxvcHHwkPhwMHb0kRRx9H9ki+hv7HzsjYxv+H3UjPxwrH6MiwBorHysjyhpwH1cjrBsTIGcjeBvAHpUiFBxgHxokhByxHjIjVhxTH/EjjhznHnUjzBswHhsjIhwYHzokNRtrHtEjjByJHkAjKxyeHawkshtgHW0k6xyCHfcjuByzHXUk3BxnHbgjnBtHHTokdBy4HaIkGhwmHXwj3hsHHiMjShsuHuMj7RuuHlskZBtbHh8kXxwOHxAk2Bv9HkUklBy4HoojRxuZHg8koxx6Hpkjdxy5HiEkMRzJHlIkkRxUHlcj9RrtHo8j/howH8Uj5hvCH8ojqBuAHuQiwRtLHg4jIxuVHsEjLxvMHv0jxxtEHywkdRxAHzcjMhyuH6QjmRuoH9wjbRzyHvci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QRmEHMomPhqkHrQl2RiRHsEljRocHNomOhoqH3cluBgAH3olsxhGHyolEBp/HwQlNBn6HJImbhopHWgmOxm5HLImfBrkHIwmkRrDG/4mXRm5GxEnfhoZG0QnnxkLG1UnEBoDG1gnjBpnHLomTBlRHN4muBsuHmIkpBxZHgYkbhxnH6cjVxtJHxAkyBt3IGMidBqTINMi6xoEIEQjEBz3H+MiHxxQHLMk6hxCHGMkKxw/HLkk5BwwHHIk7xxpHFIkERx7HKwkERvSH3kjKxzJHw0jghzwHtIjihvPHjok9RsAHa8k1xyfHUck6Bt/HZwkkRyjHukjnxuFHkkk8hwEHUMkeBwpH8cjcRsTHykkRRt5H+UjWxyOH4Aj0hvZHYUkvxz5HSsk3huuHZIkzxzGHTkkAx2pHEIk/hu3HKYk3BwrHHUkNxwvHK8kjBwwHJsk3xxoHUgk9BtHHaIkoBLqHGAkvhIHHt0jjhPQHmIiPBOEHt4iABMhGu8mDhINGnsmFRQAHeEkXBQCHmMkcRW1HtQi1hSvHmIjJxJWGtIlUBJoGzolCRNNHk8jqBK5HQ0kqBKCHSUkaxITHAAlzRIlHr0jsBLgHfcjchJeHNwkbhI6HPEkdhPMGhImFhIOGkomPRIIG3IlsBMuHGIlRhTjHXkkdBQuHjUkwRNHHE8lphR2Htoj7RIzGvcmThNbGosmphMLHHMlhxM+G70lMxSLHZ8kPxS+HY0kHBIlGowm1BI8GvEmbhIxGsUmZRLbGxAlnxPPG4UlBBYxHAwm+BXEHTkl7RWmHuIiKRZTHs8jKBfHGUUoDhauGUoogxc+HB8mmxfUHVYl3BcAHy4jthd/HhYk6RWzGbQn8hXPGvwmDhYnHj4k5xVUHXMl8RXHHK0l8xVkG7km9hXaHRol7hWeHVUl9xXGG48m9hWZG6UmThcsGmQnBxaaGTIo+BUjGkInXRekG7QmlReoHW8loBf6HSolZBfOG50mvxdYHmsk/BbKGV8oSBfLGe0nXhdyG8gmWBfaGhAnjxfLHMIllxdbHZUlKRa8GU8o6xbLGV0ojhbEGWgo7hUxG9AmXRc9G90m9RhAHXYlvhh2HsMkSxgQHzAjiBjPHswjoxosGk4nwxkLGoAncRpcHUolWRqbHo8kFRopH7kiGBoEH4ojeBlLGuQmNhl+G0UmlRi9HgUkzhg5Hv4k1BgKHhQlKhknHAsmtxiPHpwkxhhiHt4kDxmNHOAlIxlYHPkllRraGnEmohkMGk4nVBnYGoUmexp5HNglWRp+Hp4kShqzHmckhxq2HMAlJxrxHtYjiRonGn8nnBpbGsQmcxpLHOklhRqLGx4mYBo+HtEkWhpdHrYk0RkzGoAnbBo+GoInHxpAGo0nKhnsGx0mgBobHPolchvEHawjNhuNHlMjhBpbH5Ai0xoRH70i9hysG1wkQhyhG7YkgRzmHUsjRhyZHvAiyhsuHwMi+Rv+Hlgi/hvAG2ckvBuXHPYj/BrlHt8iShtFHn4jXBsRHpAjohsxHe0jLhutHjgjPxtrHm4jlxt9HdQjpBtYHeMj3RwbHOgjLhyhG6Ak3hsUHB8krBx3HYUjURyCHgUjOByvHtUioByZHXcjDRzeHnQi8hyxG3kk8xzHGyQktxxPHY0jzxy4HKgjZBw0HisjWhxhHhojUhywG8Mk6By8G4okpBzBG64kphv/HOsjwRwmHZMjgRNGIAIjshRrIEYjNhObH4MiVBMtH0AiEBRzIDUjpBSjHj8iRhS8HjsibBWeHjwiGhapIIkjVhf+IKgjuBblIMcjKhd0HjMiYhZ5HjAixBe0HkciWRjQIFYjiRlHIUUj+hghIXsjQxnYHk8imRjLHlAi/hn3HkcimRoNIUwifBvvIA8i9BsNINYh5BuLH8ghFxsSIT0iGhsoH/khmRooHyEiXRsdH/YhXxMGINUipxuqIAQiAhTmHv0hixszH9QhxhOSIK4ioxSzIO8iWhO8H+chNBTPIMIisxSeHnQh4xPfHqEhgRWFHlghTxYUISAjLxdKIUAjwRZsIQgjHRe5Hk0hYxagHkoh5BfjHlYhkBgzIdAiVRl+IcQi7hh9IbMiexndHnYhsxjeHlohQBrqHnghnho+Ic0hShsHIbgh2BtEIIgh8Bo6IZwhvBtzH3shFxsIH1ohpBODIEcihBvgIFkhZhrdHvQgcRPrHy8hUhQWIUwi+hPmHkIhjxS0HvUgeRWYHsQgzRaYIX0iIRfsHtIgUBbAHscg5BcXH88grBgXH8YgDBz5H0MfOhONHkwbCRQCHqgbIhgsIYEiFhXSIKsiGBdvIpcftROhIFYhfhS6HjEgtRtCHyQfdxO+HzUfWhXVHvMfBhc4HxIgRhYLHwAgyRdeHyogcRkyHyMgjhhhHy0gfBr1HikgSBp9If4gkBvnINcg+hu7H4kgzBuMHyoh9BpmIccglhSlHUwcyhTUHTgdGRi6ICIjhhS9Ib8e2huBIGAg7BYSIvMgWhWpIa0gvxnbIYggFRT2Hp4aBRVaHjIbchX9HfIbjRUuHiEdQBWhHroecRRwIXsgWBqvIVogjhsOIUAg1xtlIAEh+RqIITogpBQ9Hi0eaRScHvUeqBl6ISQiqxfgIfEgKBbdIdwgGxkNIr4gVRMjICobPxN+IIIdaBrpIaMfDRuzIZUflxn8HtIggRdMIcwitxXOIkwcahjfIdsgRRiBIcwh7BjKIZIh2RngIiYdBBhCI+YcjxYNI5scRxkTIxQdpxgzI/sczhRVIsUbXxqmIjMd1xuaICIcSxtpHwwdPBsnIj0d8BLxH3kdoxfyIE4jVRc6I8ochBhPIrIf0hvgH7oc6hunIFwfERZoIeQhhhd0IQMiqRmrIVkhMBldIrMfUBY3Imsf0RdbIqkfTRVCIcchzRa0IRIiWhQ8IaYhzxkhIqkfeBUKIiwf9xX6ILoi2xkgIcwiBxM+H/8iXhPZH5AjZhTeH80jAhVQH6UjDBUFH2cjGhPoHski0BP+H8IjTxRoHr4i0hNuHpUivRSlHvIiIROWH0IjvxSgH8kjWxOtHp8i/BTIHigjCxdIHhQjnBZIIGIk6RXJHo4j1BcBH7wjhxfFH0Ek0hVzHwEkkBeIHkIjihZaHhcjHxzHH3EishtyIMkitxfHHn4jMRaCHlEjeRjnHo0jERopHzwjKRpzH0cjTBgKH7IjPBhjH9cjoxguIBkkuRisHlsj2xnnHiQjVxjSH/0j6hlUIL0jFRuOIPgilhrLHxsjFhmAIBskQxmiHiMjhxmOIPwjKhrYH28j6RsXHzUisxo7H7EiQBv1Hl8iZRuRIOUi9BsyIKUitxpOIAojwBdmHwokJRc7IHAkGhbgHzskxxULH8YjHBxhH0sijRprH/0ilBvyHkAi7RoOH4Ii4yD3NLD/VB75MzcBGx15M+EATxuvMtj+8RrhMkX9shpxM6z7xR+ENOUAfSExNXP65SFDNbv7LyIMNfb8sCEANXz+/CDYNFb5RSDYNLH4Ahz/NPf4XBuwNHX50BoXNDL6EB8jNWz4MyGtM7D/sh7fMukAkB1JMo8A6BtoMXr+dhuMMQL9QRv4MXD7FSBUM7gAeyIBM3z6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dhOfHSIcdBM5H84epBIxH6EddRLBHlIcvxPUHvIeSxRwHV0d+RNaHpoe/BXDHtYaMhZvHpkbTBaCHvMcMBbmHqwe8RbcHuEc8BZHH6seoxc0H+UcohecH7QeZBfgH5YZWBiCH/UcZxieH7weWhjOH7oZURlSHyAdVhlrH78eixnZHxcacRoyH5AddxorH94epRrHH6YaQBv6Hg8h0xmDIn4ekhjKIlwe9Bu4IF0eJBvqIZQedRafIv0dOxfXIi4eMxm9Im4edBmJH6saqxtSH0Qe6xfZIkgelxQSIiAdZhpBIqIeyRJjH8EbjxV0IrAd9xvvH1IeghscH3AgQBSKIfwazBavH+QZjxpUIKoZfhkeICIZbBviIJQadBgnIOoY7haIIA8ZpxdRIOcYJxUqIcMZrBgNPFkCmxlxOaUBmRqKNiQBWBubNJ4AEBz6MhcA7xe9JfUSRRd7JCgV7BaZI8YWLxZhIpwY+BWZIFoZwBgxJxMQXxofPP34mhujOdH4mRxdN7r4vB1TNYf4LB8IMxf4mCCsMCD4ayHcLs/4iCGELQz6tCGBK+/89CDwKcf/zR9BKGsDmR6UJoUHkh3nJAcMwBynIwwQGRynIiYTghvbIWkVJBtQIRwX3BqhIO0YGhsiIsMbYhaOHtIhWxniHuohtxjCHt0hsRSjHtchMhedHt0h2BfBHtchxxoNH8QhYhsxH7gheBNJH7IheRWPHuQhBhoAH+0hvRMYH5AfgBMAIOEflhMxH0wgbBTKHqEfyRMlIRQewxPNICoguBNeIS4cRxSiIG4aohpxH2IbcRo5H0ocbBlJH6cbbRifH2kabRhsH1MbpxeBH2Yaqhc9H0kb5hYrH3wa7BbjHlgbjhMcHwchhRnrOz75wxp0OQ75sRswN9T4yBvJISodsRw9Nbr4LB4WMyL4kB/5MPn3iiAIL3b4qyCWLcH56yB/K338/x//KTn//B5FKN8C2x2OJvcG2hzGJJoLFBx1I3kPcxtiInwS3Bp5IbkUghrhIFgWPRo4IA4YpBuHIWwemxu7IWgblRtEIYMflBokK70IphkLKbIMPhs/LfIEARwKL+gBlByjL0EAER3PL4H/NR0qMF//Ah3MMHv/nxyzMbf/zhjGIyQZLhjhI/wY2RqIIkAZghrdIk8ZDxcIIhkXtxZdIl4XIhsmIgoZTxu1IckYbBewIeIWdhmNILkWjxfXI8sY/RapI4oYpRj0IIsWdBmPIzkZkhZHIzgY7RdhIbAWExo1I08ZiBbaIssX8RrrICAYShplIEYXMhvGIMsZXBuOIY0a9Br6Idoachp4IgYb9RnRIg8bZhkWIwYb1BhPI+gaORh9I8IalheJI5sa4hZpI3QaOBYhIyoavxWvItQZZxpNIOAYcRkvIFAYiRhXIDgYxheMID8YHBfuIEQYhBY4IbQY/RWTIRgZrBUYImUZ",ayakta:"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"},bac:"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0BSFHvNxIxIfDlFlgxPAHaNyvRQUHphyuhLNHhhxrBR6Hslw+BJWHr1y1BRBHpNy2xUfIcJytRVcIX5zuhYYIR1zXRYJIb1y0xWJITVzmBZFISZzVBYTIc5y7hUsIdRyfhWqIJhzEBd7IEFzXxbFIGZyyhXrIGlylRURIalzYBbqIJZyARfbID9z0RUSIahyKBZyIclzJRaPIY9z7BVSIAR0Dxb/IA90uRYAIeBzghZ8IWlzzBZaIO1zixZgIZVz6xWJIR5zdxZjIfRySxYxIdty/BVCIdxyHBakIUVzehaFIThzFxcxIBhzwxW0IC9yZxaBICpyeBVaIGVz3xXEH9Vzyha6H7RzrxVLIfRylxYUIdBywBVXIf9yhhYoIehyiRUHIZNyuBalIK5yrBbmIMpymhUwId5yZhY8IeNy3RVeIfdytRZMII5ydxXGID5yuhZCIWNz9RWJIZZznhVvINtz5RbkIJVz3RV6IcJzxhUYIfNzpBZdIV1z/xZlIKNzAhaoIThzgBZ/IRdzkhX5H7Bz+xbcH3NzVxbhH5xxphUYIINxYBWwH85y6RaOH6By4BUpH09zjRYrH0lzXhU2IJNxqxaUH/5xmRVrHyNz0xZWHxRzTBaJH0VxlxXEHzxxRBWKH7Vy1RZDH1xy3RUEHyZziRYAHxpzSxXwH2xxnBZCH89xhhVIH/5yyxYmH/FyORYJH/hwfRVoH/FwLxVgH4xyqxbIHutxyBXbHgBzfhbGHu9yOhWaHyhxiRbEHolxexUcH9tyuBbNHrlyHhaVHq5wZRXzHqBwBBUbHz9ymRZqHsVxqRWEHsRyWBZcHptyHhVIH+lwbhZqHkJxSBW1HrhynhZiHk5yrhZgH3tz1xaTHzZz/hbZH9ByZRY9IOpx6hVbH31ztRVpIM5xchV9IMdxdhXhHwNzuxb0H0VyphWLH1FzFxYnHpVwPhWgHlRw4BTqHg5yiRYpHpFxexVHHoByRRbrHSty/BSxHtZwYBYfHglxMxWdHp9yehYLHu5xExbPHdhv8hRhHv1vyBSjHuNxgxbxHVhxOBUEHlhyUhZIHc9x1hSKHspwVRbOHbFwAhVjHmNycRanHZxxbBcLINBxOBcbIEtyRhgeIBZyAhgIIMFxUhdJIChyKBg+IAVy8hcVINtxeBcNIOdxABeHH3ZyiBhyHy9yCxjiH5pxXhfgH6txFRfTH3RyBBj8H69xaBjTHypyZBf5H75xjRc7IJlyhhdrIFVykhcXHwtzmhe7H+5yRxi7H8xyAxhlIEhyYBgdH+VyHxglIHlybhdRIBZyBhhUIAhy6RcwIOJxgBcqIOxxkxdwIDly9xdtICpymBgiHyByYBe1H4dxCxi1H31x+hZAH2NyiRerHvByaRiYHsByOhcQIAhyKhgRIOJxURcnIP9xFRgsIOpxDxfBHwJyVxiuH+JxUBjmH+lxHxfnHw9y+Rc6IPNxcRczIANyVhh6H8hxFBeSH+VxQRgiIEFyYBdiIENyQBdCH9BybxjHH3lyURc5IHhyTRfGH7pyJxhSICpygxg9H5ByehdlICpyARhkIBlyNxfgHsJyoRjXHm5yGRg3HwlxQhc2HxBx4BazHhVykxiZHrhxjhcmHqhyQhgiHnpy+xb3HoBxYRjxHlFxJxdbHnhyihhaHhtyDhjUHspwOhf9HuFw2haEHgJygBhMHoxxjBcFHp5yNxgDHnFy+BbEHl1xQRiaHidxIBc2HmVyfhg0Hgly4xdrHq5wLRe0HsFw1xZjHvRxTBjpHXdxiheyHX5yExinHU5y8BaRHjxxGhgpHv1wIBcDHmVyVBjTHfJxtRf3HU5wDxdZHn5wxhYuHs9xEhhYHSZxWBeBHTdy8BdJHe5x4RZcHgpx8xegHbBwFhfFHUVyJxhJHatxYBhYHppyoBiQHkVynRjgHvBxDRh3H0RxfhdcHtByVRdxH0hxCxdEH69x8RbsHj1yWBg6H4hxMBeWHqByexdZHdFv2hbnHS9wtBYIHqNxARjvHMJwGBctHeRx0RekHJNxxRYtHstwxhccHS9w9BZ1HQlyABi7HEtxZhfAHEhvfhadHcJvlxbDHU9xyxdIHGtw1xbVHKZx2RfRGzxxghbHHYhwkRelHHZvpxZ5HYZx4Bf7G+9wERirHM9vHhlfHKZvTxgXHPNwJhn/G5twNRi/HFlvzhiGHF5v6RdrHGtwXxksHCJw/Bd9HKpvHRn8G3JvMRjzG/FwHxmrG4RwGxiTHCxvzhguHBtv6hdGHF1wShm3GwFw0BeIHERvGxmBGyhvCBjzG91wKBlLG3Fw0xdQHPNutxi4G8du3xc9HGlwcxlPG7RvDhamIB9yRhI1I51zZxLsIht0SRL9IYt0QxJCIap0/hGNIHp03RH9H010yxGjHyJ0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gRTZIcxyYhYEIQF0ThZMIAV0ZhZuIb1z5hcgHrBy9hdVHshy/RedHuZytRc9IPdxfxQYIOdzaxSSH49zWBRCH2hzRxQBH1xzrxRfIkB0thTFIXB0lRTEIEd0AhgGHwlzERbaIFxyEhb9IJNyrBdLH/JwpRcCH7hwlhecHpRw9xe7H+5y2BctII9yKRa8Hv1ymBXyHcpvqxVYHjxwxhW4HoNwNheWHeBvBBciHXFvXRc0HH9x2xUyH91wsRf8H5txsBfvH4RxrxfMH2dxbBcwHiVwxxdqIFVyEBQGIAZxKBRsIF1xORTSIKxxSxQcIe1xiBT1IftyjBQLIhxzjRQWIjpzjxRWImxzfBh9G/Nwrhi1G+Nw5hfzHaZyFhYOIbtyphN8HgJw0BPnHmFw8xN2H69wRhbBH9xzxhd0IDRyuhdnIB1yuRdUIA5y8RWsHzlxARYJIItxCxZbINhxlhR9IolzlhSgIrJzmhSeItNznhSTIgx0LxS/HktzGBR1HiRzIBQqHuxyhRSjHXVysxcuINxxsRcMINdxsBcGILZxRBZIH4ZzPhYVH1FzNxb0HipzeRhkHB1vKRZxIf5yUxajIT5zXBaIIYhzrheMHyxxghitHElvvxjpG/Bw3BeaHYJythdCHSNyehfFHMBxkxVwHQty3BXwHVdy9xVdHrJyPhaZIRtzIhZPIeVyHhY2IdlyHhYbIc1ylRjfHetwZBgIHk1xVxkJHitxHRnfHd5wehgxHkNxQRkrHiRxHBnkHe5wnRjqHfhwKxh4HS9xhhmFHQZxJRnMHbFwkBjKHb9wPxi/HVRxIBnXHclwcxm+HSFxjBjXHdRwoxgpHqZxsRhaHn9xlBj3HKhxnxiQHcBxSxmVHaRxHBlSHnNxTBkSHY9xLRkfHpNxmBg5HjdxHhk5Hh1xEhn0HfZwphj1HQBxtxhXHmRxDxlSHl1xixlkHfFwjRi1HaVwKhm5HaJwHxhIHRFxjhi9HKFxUhnhHH5xbxj6HRVxSxn4HfZwghgLHhtxOBkNHgBxThiwHexwahm3HdFwXBnWHepwWBjUHQhxHBkUHgZxmxgWHhlxZxmeHblwPxiQHcNwUhkZHltxiRhFHmJxRxgwHXJxdBmrHWZxeRgfHn1xXRitHZJxPRk8HlBxhBlPHU9xnhhOHlRxGRlJHkRxQhgDHV9xhhknHUFxKxmbHV9wjBiQHV9wCRgHHb9wjRk+Ha5wiBiGHGRxQhmoHC9xPBhTHYRwYRl5HXhwPRi8HCNxihn2HOpwJBmHHTlwfBh1HTFwBRjqHKhwiBkeHYFwhBhtHDVxLxmAHAhxRBg3HVdwXhlbHVRwNhiTHP1wfhnTHMVwBRlWHdhvYhhEHdpv8xfPHIhwgxn8HGZwhBhDHClxJBltHPRwORgVHSZwTxkyHQhwORiBHOlwehm3HK1w5xjuHJlvSxj5HIpv7RejHHJwfBm6HChwghgzHBBxCxlJHOlwIRjzHOtvMBnTHMVvPhhiHN1wYRl5HJVwShnLHGRxhxkLHRxxjhlTHdVwLRmtHX1wjRikHI5xlBiiHYJwQhhxHaRwEBgvHexwZhmMHZ5wQxjiHFBx2xhxHGhx4xiVHI9x6RiwHKdx2hgbHg1x6hjnHK9x1xikHVhw0hiIHS9wsxhUHclv7RiNHclx8BgoHqtx2hjfHb5w2xjTHaZw3BjEHZtwmBj2HIZv6BhYHolxzxhLHDtx4BhXHmVx3BhKHk9x2Bg9Hi1x1hj1Hfdw1hjlHelw1xjdHdxw2xisHXtwyBg+HCZxwBgiHBBxUxj6G7hugRglHAtxpRgCHBRxaQ80HQVxlQ+FHUtwkxnlGm9vBRnrGrhufRgJG0duKxC1HbBv/xAHHvNuEBIjHghvCBPXHSNvtBO0HRlvbxSFHfJuAhVOHQBvhRUZHfZu9RXOHM9ubBZ0HJ1u0xYdHGFuKhfKGz5uShnOGi1wqRjtGtNwpg81HaRxfRD3HDpy3RHPHEVyBBPYHDZy9hPTHBRyBhghGydxdBdsG1Zx7xbJG3NxZxYtHJNxvBVqHLRx2hStHOZxlBd+Gx1uBxg2GxFuPRHLEAVs",mua:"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dwLkDOkAXwOpDNUAvgNgDD4BEQLVDG0BmAGwCzUBYAMXC/EA2wJeC0sArAEYC1AAvwLCCuv/MgMUCh0BXgEWCyoB+gGfC44ADAKsDL0BfgLODbECUwMoCpMBcAMIC10B1AMuDJ8BGQRZDaUCVAEWC44BqQGfC48BfgNWEHgEowPVD8kDjwOAEN0EsgTtD2oEwwQkEL4EOARrEDgFUASeD8UD+wO3D6UDQQSbEBYF/APAD8MDtwObENUEsQRMELAESwSwD94DsQQZEG8ElgNuEIAEbwMUDtQB+ALODLsAOQL+Cv3/ZwKKC0oAqQPcD+gDQgMgDTAD6QIPDGcCRwI2CiMCgQIACzcCmQPCD6cDUAMBEGAErQSfDz4EUQSOD6QDvQSsD5YEUAMTEL0E9AOlD34DEQTgD0gFvQOkDn8E5wNgDyAD+wIuDwMEegTKDuUDOwQ3D0EDfgT1Dp0DBwNND7kDfgNkDz4DbgN5C/kA/AK4C3QAIALxC6gAggNSC10BuwHdC4oBtgH+CzEBjALUC2cAngI4C0YCEQMNDdkA4gNSDL0BdgPqDPUA2AOSDGABAANIDH0CJwM9DQwBJQL7DPAB7QN9DOQBVwMgD+oC7AL1DlIDXgSKDiwDJATrDtwCUwRLDngD1gLEDpID0gMWD8gCmgMYDswDAgNdDJACNwIhDRcCwQJ7DV4BQAJODdMBgQMcDSYBrgJMDScB4wPEDIkBLgIhDaQB6wPsDLcBkwNKDV0BOQNwDT4B+QOfDAAC+AGBDKMB/gGhDE8B2AKPDKQA5gLkC2YC6wInDGMCGALNDM4BGwL5DIQBjwIZDfsAnQMgDCIBQgNqDL0AZQKlDNwAuQP3C4QBMAO5DpcCQQQsDsoCRwT+DR4DswOkDmMChQPFDaIDzwKeDvMCAARtDnwCtAJxDjQDQgPwDsYCUARhDv0CUAQpDk4DvwPhDpsCkQP3DbgD3wLTDicDGASwDrcCyAKhDmcD5AM8DwUFKAOaD2sEQwRtD3MDowRMD08EnQRZD/ED7gOFD1EDiwOWD3MDLgOtDwkE2wJSDSUDbQJHDD8ClQGQCuwBCwI/Cx4C5QN6EDMFAwSkEBMFtQP8DzoFVwPKDnQEKAJ7CycCiAKKDGACjwKnDIECMQNGDtEDYAIZDDsCdQJlDEECGwPrDZkDJgMoDrMDgQNZD+0E7wPuDZwD7QO/DYIDcgMLDDsCYAPRCzgCTAQ1D+cEIQMrCxMCbwTJDzIFhASQEAUFCAPqCgUCAAQXDrYDfgMyDEoCJASfDmIEgANHDGUC9QLaCQgCaAPsCy4CwAMWDQ4DhgRiEB8F9gO3D+MDPQSTEPQExQOKELoEmQRaEKsERgS1D/MDmgQmEG8ErgNiEIMErQPdD/gDCwSbEPYEcASEEOwEJwRaEHMEMwR/EKAEYQRxDpwDawSyDlsDpwM4DgMEagNDDxIDLgQQDwsD3AM9D/MC4gLoDrsD9gIbD3wDOQNqDgQEDwQyDtsDuwSpC2EC6AUKC1wCvgV0C/oBRQW9CwMC0gT5ChEBXgWtChQBmQVcCq0BPAQOC54BuwNECjYBLgWUCVIB2wTXCakA5AOHCS4AegQ5CU4A8wQFCSkBbwPqCQYBQgQUCpMAMwTnCukBoASEC5IC7gQICaABJwV/CbUBiwU0Cv8B2wXcCpcCfgMDCnYBqwM0CocBjwXdDPADwQWqDJADnAXxDCYEewZ3DAoEhQaLDDoEMAbvDIQEOwZvDKcD/wWJDIsDOQb9DGoEAgaQDJsDsgUBDSEEgQalDDEEQAZ0DK8DeQaRDAUEqgXuDPIDhgWmC+oBGwXXCvwAOQRiCSMAjQT0CY0AyAWwDJ8DKwXVCv0CyARJCm4CGwRhCfsBWASuCRkCuAWeDG4DbQWyDNMDewZJDPUDOQZbDIcDggZVDCwEcAW7DBME/QV8DG8DCAaaDLQEjgWgCwAE7QVWDPgCHwU9DIkDSwaoC4oDLwYoDA8DWQbJC1oDMwVbDFQDowV1DAUDRwXLCWYBAQUPCtIAcQRXCsIAPwWtCcEB0gNaCqUB3QNxClYBtwQ7CrEAfATPCS0CNQUICykBngVcChoCdAXeCkABqAWHCs4B8ASFCqQCSgU7C2EBZAQrCzMCrAV6CjoCfgUsDIwCCAUYDOcCMwZ+C+ECBAbjC4UCIwZRCxMD8gT2CxQDxAURDHMCZgVJC3cDCQWgCscCgQRTC2QCIQWDC7gBmwR3CyMChAUQC3YBBAVVC3oBtQWsCvEBdwRTC/IBywXQCiQCpQU7C7wBYgVqC54BuAWiCmICFATGCsoBHQTkCnkB/QSpCuQAtwQpClsC3gRqCo0CTAQNCxECWQQzC8kB7AQpC0ABhAUwCowBRgWCCgEBswTJCvkAegULCuoBXAX4C0gCDgZIC50CBQYgC9ACogXZCy4CUwUjCzcD4ATkC6QC3wWsC0ICyAS+C9MCcAUODGoCIAZhC7wCEwY4C+4CsQX0C08CYgU3C1QD+gT/C8gC8AXIC2AC4wTeC/ICxAUSDIkERwV/DNgDOwZHDFMDdQYHDPUDeQYRDLcD+wVwDDUDqgWWDDgDTwWGDJUD5AQCC/wCkgRsCmYCjAOSCcgBGQTSCQIC7AX+DHoE+gUODV8EsgWyDKAETwXMC/UDQQT2CRwCsAStCp0CywTGCsUCIAV9C2wDfARMCkkCnwSPCoICFwVJCy8DHwVjC0gDfQU0DHAErgUhC0QDnAULCyoDHQVQCoEC9wQNClUCHQb8C3gEwASzCSsCVQZ2DKQEbQbaDF0EoASOCR8CvAU0C20DMgVrCpgC4wWGC/EDRgWICrACbQRKCQkCCQUvCmcCdAXACu4CagbFDHYECAaTDKwDOAYCDU0E0QUCDSUEcAavDCYEPAZ7DMADawaZDAkEtQXpDPwDygWzDK4D/gUODUoEZAbhDEoEGAbLDPwDJQbgDBgEMwZvCzgDQQaYCw0DbgVaC54DjgVIDL8CFgYBDMEC1QUvDK0C/gQLDD8DGAUuDBEDKAWTC5MDxAU+C4oDD/pBB68FjfqqCFEE5fknCIMEpfleB2AFifpMB9IF/vqGCHwExfnYCAUHq/mkCGQG0/kqCWcHsfnNCaoF1PkrCgUG/vkkCvAGmvlCCacFlvnQCOoFnPkuCgEHn/nmCAEGjflpCVwHivk4CkIGjvldCcYFhPnKCdQFqvn/CAUHgPmxB+kEqvm4CHUGW/v9BzAFsPmDCE0G0vmfCOUG2fm9CX4FqvksCYoFFvoGCsYFC/rfCEAHl/m1CNEFUvrvCcgG8/oqCSYGkfmBCJgFYvpTCMQGjPqLCU4FyfnzCEcFLPpxCR8F8fkuCIgGq/k3CAgGpvnzB84FA/rXBzQGXvoiCc8E2Pm1CAEFzvodCecEePrjB14GhflJCF4FPfuZCKoFfvuzB/UEnPoDB5YFw/kKBx8FJPr3BnEFq/pUCAgEAvraBz8En/lqB6cEH/s9CDEEl/mbB5MFfPrQCI4E6frCCKcEc/nyBxsFVvtCCHIFBvp+B+UF4fljCLsEg/qNBw0GmvnNB7kFcPoBCbAE2/r0CMcEc/kkCEIFTPtoCI8FAvq0BxEG2vmXCOYEffq/Bz0GtPqNCXwGRPqVCAsHufkSCWwFUPrUCY0FA/qeCU4Fl/meCLgFr/ldCCsG4vllCLYGF/uNB7gF8/mvCWEHk/nDCVcHSPp0CUEH3fqyCKcGKfs9B28FFPspCDUGH/vZB/IFG/sHCBoGnfoaCfwGIPvFCAsFKvubCO0EhvrMCekFPPoVCjAGnvlWCpcGE/vrCCkFx/pwCZkFY/sWCH0ELftnCKsE8flECnMGqfn3CBAGd/n9CeoGi/l+CT0HefkUCk0Gl/lhCckFkPm9CfMFoPkYCfsGsPnACHoGffm9CTMHffkuCogGc/l1CYQGaPnOCcgGuPpLCRAFSfpJCfYELvu4CMUFpfkUCOoFzPnZCCIFiPllCHoFdPoRCIgG+fn9B1kGBvtVCFcG+foaCVIF5PshDqICX/15Dn8Cqf1QDW4BCvwNDaoBQ/5sC/8Aa/xnC/QARvzsCzwB4v0ODAMBvPvzDzkE4fxXECUE0/sWEGIEx/xjEEkE+vw4EAIEs/uyDx4EPPxIDGIBv/19DCQBpf2/DdAB8vuJDfwBtfs3D9IDMv1cDzYDvfvrDnwDkv32DQMC6fvDDUACHP2zD44Dq/2FDZkB//tUDc0BGfzRDJMBq/0BDUwBzvu2DikDPv0LD+4CxfvQDlYDOf04DxIDGP3vD9MDrvtxDwAEwvxcEFsE3vsYEG0ER/x4EG0EKf2DD1sDu/sDD58DuP9sDwUDJAFRD8oCDgHmDWUBfP8KDrcB6QATC7YA6/5HCw0BR/96DFEB4gBTDO0ACQBCEXEELwEmEUwEHABLEYkEGQEzEVgEPQEHESkE/v8eEUgEWv/TDGIB9QC0DAABDAGGDgMCn/+bDkMC7/+3EO0DOQFDEIMD5P9pEKMDFQHZDlwCqP/qDpoCPwGZENUDDgEyDpcBjf9KDugBeP/DDZcBBwGZDVMB1P8MEFgDLAHmDzID2P89EIYDNwEWEFwDQgHbEAoE9//yEB4EEAE7EWcELgBREY8EowBaEXoEPQFlEKcD6v+OEMsDvAIPDioC8wO8DRkCmgOFDAEBMwLbDC0B/AI0ChQAWAHqCtEAsgGwC9UAMQMvC5cAewMMEBYEjgS/DxcEjgMaEC4EjATcDxwEjAScD/YDZwPpD/AD2gH4C+IATQORC70AvwPyDFABSAIyDWgBMwNfD3IDUAS2DgYDFgMQDxgDxgMhDYgBaAJmDZgBaQQZD2gDsgO8DB0BNwIDDUYBJAKkDBcBdQM+DOsA+QKxDsECJwRMDqACCQPmDvECPgSEDtMCeAReD6kDSwOgD7EDfATnDyUEowMcEDAEFAQSEDQEXgTdDjIDJgM1Dz4D+QS9Cy4C2AVACxoChQWPCkMBegQZC0gBtwQjCZMAdgO/CWEA9wM3CsoADwW6CewAmwW/DLIDYQZoDNEDqQXLDL8DXgZ9DNsDYAZIDLUDhwWoDJEDIwRxCu0ALwXrCQ4BpAXcCqYBuQRiC60BWwV1DBwDIga9C6cCPgUwDLQCvAUMC+IB1gSJC+kBTgb3CzEDlQXACnQBmgQ/C3MBYwTmCicBbAVjCikBHQX7C20C/gWCC2MCLgUWDI4CFQaiC4sCawYbDIIDbAWMDF8DVwaDDN8DtwXIDNADCgarDNADMAbUC9cCUQVMDOECDPyiDWYDFfy3DH4Cl/zgChACX/yBCzsC4fzzECYF3Pu/EEoFlP3MDUkDxv3lDHsCjf76CikCDP6kCwkC0/sGEEcF4fsMD4QEQ/wEDFUCCPwFDbwCC/wwDekC9fuMDvoDHvyLDGkCDPzfDJwC9vtODsAD9ftwDtsDKv3UD+QE2vuREFwF2PtnD8cER/2eDt4DtP0JDZMC1P2lDFwCVP2BDs4D9f0uDCcC0fz3EBEFGv10EB0FQf29DvkDLP1YD5sEp/1YDdwCsP0tDbEC7vvCEC8FuPzzEAgFS/zjEBgF8fuyDioEO/3nDiwExP/0DsMDif+UDYwCC//7CjkCd/8BDFACWAG/ETAFRAD9ETkFQAHADr8DKgFlDYICBgHwCtcBCQH2CyECBgB7EW8F5/9hELYEcP96DF8Chf/7DeYCnf9pDlUD1//lD0YEgP9qDXwChP/ADakC0P+WD/oD1f+8Dx0EVAHGEC8FOQDxEVUF/f/kEDcFOQGJDxoEKgGNDaUCJwEtDWoCOgFjD/oDIQFRDDoCMQHdESEFaQFpEVAFPwGwD0IESgEyELEEOQE1DlkDNAHQDeMCXgD4ESwFIAHeESAFxgD6ER4F2P8PEG0EQgHZD2oEkAKcDewCKgJ+DAICdQHbCsYBywF6C98BtgRNEPYE4QOnEAUFAQQyDdoCtwMFDO0BJQMUCsoBSwPyCroBfwMMEA4FEAMGDz4E4QGzC+UBRQLKDCwCUwLwDFIC7gKKDrsDHAJSDPQBNwKeDA4CxQI9DmsD4AJmDpMDfgRAD7cEugN/EBsFQwOCD7cELgQJDnsDuwMdDAUCogPYC98BMgTZDUsDZwM+C74BowR+EOgEmgS+DwcFLAQsDqADVgSsDjoEzgNlDDQCwQNADB4C7AOVEOAEhAR8ENMEOQSQEM4E9QKzDukDPwRODsUDsARFC9kCVASjCjsChgPDCZ8B2gP0CdsBfwafDFoE0wUJDUwEswXECs4CWAUkCkQCugQYCegB9AR3CQAChwW8DFcEJAUCDM0DCAQcCv4BdATnCnMCjwQOC50C9gS5C0cDRgR+CiACZATJClUC3wSBCwsD8gSdCycDUQYLDCoEvgX3DFYEWQVbDC4E7gUfCx4DagVFClcCRAUBCjIC3QUHCwQDDAWZCRoCfAa4DEkEdQZiDFkE/wU3Cz8DLAaQC7oDjAWMCpQCegVnCnAC4gUMDTcEcQbEDDgEMAbpDCoEAAXNC3YDDgZNC2ADrPwwC4AA5P0yC14ASfzlCj8BWPyxCrkBQv09C1IApP2CCk0CRv2OCjMCav5WClcCUv8vCx4AiwAHC8v/9/9EC9r/JQAWCpACXf8wCocCwgAHClECfQGUCgsAoAI3Cpv/HgKKCrT/QgLNCTECmQHqCTwC+gKiCRUChQMdCQIAXATCCC0A1gSwCBoBxQS3CJwB/gP5CAEACAQeCfIBjANUCesBTAQZCf0BgvwZC8YAhgS9CHMA9/xWChECcQTiCPAB3/zDCkoAxf3VCiYAUPw4CjkBT/23Cg8Akf2lCWQCzPzuCRkCV/5oCYQCcv+sCsr/UwCcCpT/3f90Cnn/6/8RCVwCNP8zCXMCsQDzCDcCmwH1CcP/WAK6CXz/8gG8CX//SgLMCEMCfgHTCD8CEAOwCD4CdAObCOP/HARxCB8ApgRMCO0AvANfCO3/jQRpCL8B5gN0CCwCq/xoCmkARAQRCE8AGwMiCFcCR/xyCRwBWP01Ctv/0vyLCR0CV/0rCVoCNf7WCIEC0f/nCV//2f+OCDQCCf+tCF0CmABkCA4CXAE4CBMCaQQLBnEBCvvhAyED4/stBKoDIgG/CdT/Kv57ChUAmP/zBtv+kfx2CWQAJP1uCGwCDgQSBigC8fuHB34B8f0HCFwCnP/OB/4B2/7kByoCYQDAB9oBAQJzBxACIwGfB9sBCQNRB1AC+wLdB7X/NwSQB1UAkwRWB40BhwQHCKwBmgONB9X/hvzEBPkD4vybBa4DNgFxCisA7PyoBpj/agQbB8kAq/9aCA//Ev5oCHf/XwJ4B2H/wvsHA9MCyPyBA2MDU/02BK0Dov1UBVkDnv3kBrYCJP1nCLH/7QI1B5X/GgT4Bj4AiAS9B9YAhgP/BsP/5/yEBicD0PxEB64CkAIUCZb/ZgA8CEX/5f5rCEL/xwHEByb/I/uLA5IBdPvOBfEA3QJ4BnH/fQNVBqv/RAIeCDICkAAfCqX/p/3tA9f+HgEECE7/JAH+CJT/vgGgCFL/4AEHBML+BgAPBF7+iv4OBJT+TAEIBI7+qgAJBG/+rPygA1v/ZQICBP3+pwPzAi0BRwMTBD4CQAP0A37/JPvhBXgByAClCur/Vf8TBGf+AwHRBgD/vQOeA9QBTAQVBsEA/f59CZ3/cgBXCZX/bgJMCHv/rQGyBvX+y/7xBhT/UgDlBvL+OP6HCcD/vv9/CU//Q/2TCcT/RwKTBjX/7P3fBkP/Cv9dCvL/3gK6Cdn/Mvx/C3wBpvzWC8wAtf3cC8UARv67C2ABQ/6PC7cBOvxaC9wBIP3oC6IAZv0vC2sC4/wgC2cC3v0+CyoCWvylCxkBC/7WCwYBcfwwCyMCJ/5gCwACNAAkC4wC+f8DDEkAKv+xC+oBFAF8C7QB3QDaC9UAJf/3CysBvwAtC0YCtf84C3cCFgVYCTYBrQSNCX4A7wBTC/oBaP96C0ACsgE5C9YBNwOdCqkBTQOSCl8BigFcC6sBfQFsC0sB5wFqC3YA7AEOCxoCAAOdCvABmgFxC9YAGgPWCmkAFgTICVkAowMsCg4BVgJHCycAbQLFCjMCwAIVCyIAUQOfCvMA4ARQCfEBuQPjCbQBPQSSCQsCYgSqCVoA7ARzCcMAvgP2CZQADQGyCz8BggD8C1YAdP8JDLYAEf/bC50BEgVOCaIBmwMpCnQBjgRtCRMC7QO4CekBNPyb4CACBP7S4HwEdf+s4L4EZQJB4KwDcAOz31gCPgTq3t4A2fyz4HwDnP6L32j8sv2e34H90fzy3xf/XvxK4KUArP9C3y78iwDy3vf79QMO3tj8ZwQS3rD9rwRQ3hH/igGT3sD7Mvxf4tkB0v2W4iQEQP9u4ncEWAK74V4DgAMb4SQCUQRp4L8Aw/x04jEDnv6D4Zj8u/2L4Yz93vzG4ev+Z/wJ4mgAr/9H4Vf8wQD84Iv8rgPH3wX9OwS839L9kgTt3x7/jQGO4HT8NPyu45sBvf3Q49cDHP/G4y8EPALr4jwDdwMv4jACRwSE4cUAl/zv49IC5P674tL89f3J4pv9A/0K47j+bfxp4yQA3P+G4nn8vwBJ4j/8lgP64Hj9FQT+4PX9dAQc4Rv/nAHs4Zf8Cvw65QYBhP055W0D2f4g5doD/gEm5EIDWQNR410COQSo4uoAYvxz5UoCYP+T49r8S/7L43b9O/0h5F3+cfzA5Iz/WQBS4478QgH44lv8sAPO4VD+/wMk4oz+RgRJ4pj/7AHn4rb89/uQ5kwAD/3p5swCYf6q5mIDowGe5VsDFQPj5LQCEAQv5HQBJvwO54EBtP/L5Kv8lv7/5CD9hf1P5c/9hvzo5RH/owCz5Hj8gwGF5FD8ngMC5AH+/QPT48X+NwTN48r/DwKO5MD8AvwA6Ov/z/xI6EkC7P0B6B0DUwEs54QD4gKh5gMD8wP95SQCKfxM6CoB/P+z5j/8v/7u5pf8iv1T53b9jfyt56n+EgF15if8FgIf5kT8BARS5SL/NwRF5fL/PwRr5QkBqwLc5ev8Hvz+6ZP/oPyz6SYCsP2B6RcDVQEA6ccD4wKa6EMDCgQ56F8CNfwD6ugAGACT6Qn82/636U78oP306ST9qPwF6kn+LgFP6fv7FQIB6Ur8LwQY6E3/UgQE6EEATAQR6EAByAKm6M78efwR7T//0/yQ7MEBxP1s7LMCLwFM7MEDmwIh7HIDoQPq68cCcfzc7IYAWQAb7fj7OP9M7Tv8+v1T7RL9CP1J7RX+ZwHd7Az8QAJ+7KT8HQS767v/MwSo66UA+gPF67oB6gI/7Dr98fwQ8QX/S/1o8EEBHP448BoCxwAe8F4DAAIG8DgD5wLZ76IC5fy08DUAagAH8Un8VP838Yj8Pv5F8SP9cP1G8fr9fQHJ8Dr8PgJr8AD9zgO07xgAvwOh7+8AaAO679oByQIs8KP9WP0z9fX+gP2f9PoAJ/5Z9LwBOgAI9BIDNQHt8w8DCALQ86ECS/359Pj/dgD69I38cv839cv8f/5L9UD9w/1P9Qb+VQHS9Kv8GwKa9CL9YQPo83UADwPC80gBrwLD8xoClwJj9Oz9wv1J+PX+qP3V97cAEv6894EBsP9t97ICjQBP98ICWAE+934Cj/0V+Nn/IwBJ+Pv8Z/9e+Cj9u/5t+In9L/5r+CX+6AA1+Aj9rAFJ+F795QKF94oAjAJR908BEAI79/0BOAIi+AL+EP7t+gT/s/2U+ngA3P2N+jkBLf9I+l4C9P8u+nMCswAi+k8CyP3C+r7/GAD2+k79hP8A+4L99f4F+9/9ff4D+2P+xgDt+ln9gQHm+rb9kQJk+pcAIAI4+lEBiQEf+uoBCgL1+kr+Qv7r/CT/x/25/FYAwP24/PkAof54/OcBTv9Y/AoCAgBT/AMC8f3T/Ln//f/5/JD9d//5/M79+/72/DD+nv77/KX+pAD4/Iv9UAHz/NH9UwKE/L4AvwFj/F8BCgFO/MQB1gH8/Ef+av6Q/gr/v/1s/vn/o/1q/okAb/4G/o0BBf/h/cUByP/U/d0BDP6G/mL/SwCh/t/9v/+a/gf+Sf+Y/lH+y/6T/rD+5QCd/uT9bQGT/hT+IwL7/dkAfAHY/WkBjADT/coB4wGX/m/+3P7SAJT+v/2vAEX/YP2JAOf/9v38/yoBgv66/5IBJP+C/84BPf7FAOL+4wDrAFP+ZgDoAFn+2v/hAGn+T//aAIL+agHnAGT+7QHEAJ7+1AF9/x8B8gBj/6kB2/9x/9kBUgKNAOf+nf2xAt/+fvwDAkkA8fw3AnAC6/xwAnn/cwDTAlr+0//UAk/+K//RAln+Y/7RAov+DAHSAnX+KQKoAtf+6/7qCosARf4KC5EAuAEmCW3/RQNOCREAEwN2CNT/jgP7B9n/ogHQAqT+tPtWB6kEuvqtBlAF4/nDBuIES/qoBjMF4Pr4B7YDGPqEB+UDw/kaB2EEWPvkB+EDUPvZBiwFmPu6BzEE2PsYB3gE5fpdBhUFG/prBp0Ee/pVBu8EF/uwB3IDT/o+B5UD8/m/Bg8EiPubB58DbPuMBgUFwvt6B/YD8vvzBlMEBvsTBu4EUfoMBmYEp/oDBrgERft6By8Dd/r6BkcDGPpaBsUDsPtnB18Dg/tgBuME4vtJB8MDDPzOBiwEMfvZBb8EdfqzBSAEzfqzBYUEcvtSB+8Cmfq9BvYCOPrxBXQD1vtGBygDq/sxBrUEBPwjB5sDL/yoBvkDbfuYBYcEmfo5BdIDA/tMBUsElPs0B5UCwvp+BpUCVfqSBQgDBvwvB+cCxPsFBpQEL/z/Bl4DePyNBoED7fs8BUAEv/qbBG4DX/vKBPYD0vsyBwgC2vopBisCdPr4BMECJvxXB3ACX/zmBQkEUvwGB/cCqv3uAgoDAf6uA0cDWP75BA0Dif6gBnUC9v6/BLgCR/9yBhgCp/+ZBGMC+P9RBscBav+CATMCXAB/BBgCuwA3BsgBMgByARYCWAGEBEgCpwEVBv8BCAFyAR0ChwLCBGECyAIIBkECPQLQARsC+gMYCD4CFgJiBff+1ABxBa3+KQQYBc4AZQNOBZP/r/55Bdj+ev+ABZ/+dgFpBbz+DAEQAloC3AM2BTMCLQB5BZ3+tPwFBXT/rQJ0BTj/svpLBDoCv/1bBQf/KgQlBZcBGQRmBysC/fsMAzoAgf7LAVUCJgLeAGgBNgGkAK8BDwOAAbYAaACqANQBw/74ANQBef/BAOgB0PzCARkBvABj1tcF0gBE2ZMF7QBw3FcFCQGS3uYE+QCG4IAEaP5s+ukBE/6e/IkB8f0+/h4BkP1CAJwAuv1bAcUBwv6Q9y4CGwPl1nL85wKe2TD8zAIR3BD8iwI03vv7XgII4EH8bwIy4Rj9qAJj4kL9mAJc5Bn9QwON5Yv9YwNy6G39iAMS7PH9YgMO8F/+IwNO9Mn+tgL99+H+dQLP+gr/TQL0/A//QwKG/i//ewI9AKH/2wKAAl7/S//CCXkCQQJLCTICnQFhCVECnf0TClwCGwCnCW0CvwCACU4CqgPvCBcCQwTICPcBY/wQCrMBZ/74CW4C7QIxCRgCRPzpBxsCGvwlCCkBQ/ykCO4B9vzlB20CFfwzBj4AavxJCFgAsftTBD4A7PucAjMBVQKQAmQCTQKCA38CMAEPA30C/f/7AUYCJgDmAl8COf8eAmECZP8EA4oCgP5hArECrP5AA+ACXfxeCe0BzQPK1gb9lgOA2b/8lwPq24X8xwPUA+H/YwMR3lX8HgPO35P8CAMF4TL9NAMd4qv9IwM35If9sgNj5VD+3QM26GP+6gPU69H+uQPO7zP/XgMw9KD/8gLF98H/sQKV+tL/igK5/PT/aQI5/igAZALO/3IA3QMdBf3/UQMiAs7//wM4Bh8ANP8n8NAC5P4g9GkCUf9c7FoDcf876aUDmv+b54ADBAAk5o4DcwCx5LYDtgBz4+oD2QAt4jEEGv/c/5f+ov7S/8z+KAHh/zD+nQDo/yf+x/72/qcBKv4g/1MBtgHI/2j+FwKu/6L+Zv/d/tgBCwLe/vAALv7J/xf/xP20/5L/SgHA/oEBpf/d/2X+kv2a/zQATQDF/tEBGgDk/zz+vv1e/8wAUQJ9/0n/eQIp/0AA0gLaAGMA3QJcAWb/bQKdAQ7/4gHDAbv+YAHQAYj+xgDSAWL+LADLAVr+nf/EAVX+BP/DAWj+UP67AZ7+rv2jAfz+Nf1xAaP/OQJOAPMAdwENAHoBjgALAMQBkf8eAN8B7f40AMUBVv6XAJIBnf3rABABMP0kAXEA"}};var Ch=(h,e)=>{let t=atob(h),i=new Uint8Array(t.length);for(let n=0;n<i.length;n++)i[n]=t.charCodeAt(n);return new e(i.buffer)},_r=new Map,Zt=(h,e,t)=>(_r.has(h)||_r.set(h,Ch(e,t)),_r.get(h));function _o(h,e,t){let i=h.length/3,n=new Float32Array(h.length);for(let o=0;o<i;o++)n[3*o]=h[3*o]*3e-5*t,n[3*o+1]=h[3*o+1]*3e-5,n[3*o+2]=h[3*o+2]*3e-5;let s=new Uint16Array(e);if(t<0)for(let o=0;o<s.length;o+=3){let a=s[o];s[o]=s[o+1],s[o+1]=a}let r=new Ze;return r.setAttribute("position",new Re(n,3)),r.setIndex(new Re(s,1)),r.computeVertexNormals(),r}var Uo=(h,e)=>{let t=h.attributes.position,i=h.attributes.normal;for(let n=0;n<t.count;n++){let s=e(n);t.setXYZ(n,t.getX(n)+i.getX(n)*s,t.getY(n)+i.getY(n)*s,t.getZ(n)+i.getZ(n)*s)}return h.computeVertexNormals(),h};function Ur(h,e,t,i,n,s,r){let o=_o(Zt(e+h,Ft[e].kol[h],Int16Array),Zt("kt",Ft.kt,Uint16Array),t),a=Zt("ka",Ft.ka,Uint8Array),c=Zt("mel",Ft.mel,Uint8Array);i!=1&&Uo(o,f=>(i-1)*.042*a[f]/255),s&&Lo(o,r,s);let l=o.attributes.position,u=[0,1].map(f=>{let d=new Float32Array(l.count*3);for(let g=0;g<l.count;g++)if(c[g]){let E=l.getX(g)-n[0],I=l.getY(g)-n[1],w=l.getZ(g)-n[2],D=Math.min(1,Math.hypot(E,I,w)/.05);f?(d[3*g]=-I*D,d[3*g+1]=E*D):(d[3*g+1]=-w*D,d[3*g+2]=I*D)}return new Re(d,3)});return o.morphAttributes.position=u,o.morphTargetsRelative=!0,o}function Lo(h,e,t){let i=B,n=(I,w)=>{let D=new i(...w).sub(new i(...I)).normalize(),C=new i(1,0,0).addScaledVector(D,-D.x).normalize(),M=new i().crossVectors(C,D);return new be().makeBasis(C,D,M)},s=I=>{let w=new i(...I.y);return[I.y,w.add(new i(...I.t)).toArray()]},r=(I,w,D,C)=>new be().makeTranslation(...C).multiply(w).multiply(I.clone().invert()).multiply(new be().makeTranslation(-D[0],-D[1],-D[2])),o=[r(n(e.k,e.z),n(t.k,t.z),e.z,t.z),r(n(e.z,e.y),n(t.z,t.y),e.z,t.z),r(n(...s(e)),n(...s(t)),e.y,t.y)],a=(I,w,D)=>{let C=Math.max(0,Math.min(1,(D-I)/(w-I)));return C*C*(3-2*C)},c=new i(...e.y).sub(new i(...e.k)).normalize(),l=new i(...e.y).sub(new i(...e.z)).normalize(),u=new i(...e.z),f=new i(...e.y),d=h.attributes.position,g=new i,E=new i;for(let I=0;I<d.count;I++){g.fromBufferAttribute(d,I);let w=a(-.075,.075,g.clone().sub(u).dot(c)),D=a(-.03,.035,g.clone().sub(f).dot(l)),C=new i;w<1&&C.addScaledVector(E.copy(g).applyMatrix4(o[0]),1-w),w>0&&D<1&&C.addScaledVector(E.copy(g).applyMatrix4(o[1]),w*(1-D)),D>0&&C.addScaledVector(E.copy(g).applyMatrix4(o[2]),w*D),d.setXYZ(I,C.x,C.y,C.z)}d.needsUpdate=!0,h.computeVertexNormals()}function Lr(h,e,t,i,n,s){let r=_o(Zt(h+"bac",Ft[h].bac,Int16Array),Zt("bt",Ft.bt,Uint16Array),e),o=Zt("ba",Ft.ba,Uint8Array),a=Zt("od",Ft.od,Uint8Array);return(t!=1||i)&&Uo(r,c=>(t-1)*.07*o[c]/255+i*.0165*a[c]/255),n&&Lo(r,s,n),r}var pe=B,Pr=dt,ve=(h,e,t)=>{let i=Math.max(0,Math.min(1,(t-h)/(e-h)));return i*i*(3-2*i)};function fn(h){let e=h>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var ee=(h,e,t)=>[h,e,t],ps=(h,e,t)=>h+(e-h)*t,$=(h,e,t,i)=>{let n=[e[0]-h[0],e[1]-h[1],e[2]-h[2]],s=n[0]*n[0]+n[1]*n[1]+n[2]*n[2]||1e-9;return(r,o,a)=>{let c=r-h[0],l=o-h[1],u=a-h[2],f=(c*n[0]+l*n[1]+u*n[2])/s;f=f<0?0:f>1?1:f;let d=c-n[0]*f,g=l-n[1]*f,E=u-n[2]*f;return Math.sqrt(d*d+g*g+E*E)-t-(i-t)*f}},qe=(h,e)=>(t,i,n)=>{let s=(t-h[0])/e[0],r=(i-h[1])/e[1],o=(n-h[2])/e[2],a=s/e[0],c=r/e[1],l=o/e[2],u=Math.sqrt(s*s+r*r+o*o),f=Math.sqrt(a*a+c*c+l*l);return f<1e-6?-Math.min(...e):u*(u-1)/f},Ee=(h,...e)=>(t,i,n)=>{let s=e[0](t,i,n);for(let r=1;r<e.length;r++){let o=e[r](t,i,n),a=Math.max(h-Math.abs(s-o),0)/h;s=Math.min(s,o)-a*a*h*.25}return s},Qi=(h,e,t=.006)=>(i,n,s)=>{let r=h(i,n,s),o=-e(i,n,s),a=Math.max(t-Math.abs(r-o),0)/t;return Math.max(r,o)+a*a*t*.25},Je=(h,e)=>{let t=Math.hypot(...e),i=e.map(n=>n/t);return(n,s,r)=>(n-h[0])*i[0]+(s-h[1])*i[1]+(r-h[2])*i[2]},Qe=(h,e,t=.009)=>(i,n,s)=>{let r=h(i,n,s),o=e(i,n,s),a=Math.max(t-Math.abs(r-o),0)/t;return Math.max(r,o)+a*a*t*.25},Mh=(h,e)=>(t,i,n)=>h(t,i,n)-e,Dh=null,An=null;var Ge=(h,e,t,i)=>{let n=Dh?.shift();if(n){let r=new Ze;return r.setAttribute("position",new Re(n[0].slice(),3)),r.setAttribute("normal",new Re(n[1].slice(),3)),r.setIndex(new Re(n[2].slice(),1)),r}let s=yh(h,e,t,i);return An&&An.push([s.attributes.position.array.slice(),s.attributes.normal.array.slice(),s.index.array.slice()]),s},ko=(h,e)=>{An=[];try{return Rh(h,e),An}finally{An=null}};function yh(h,e,t,i){let n=[0,1,2].map(D=>Math.ceil((t[D]-e[D])/i)+2),[s,r,o]=n,a=new Float32Array(s*r*o),c=new Int32Array(s*r*o).fill(-1),l=[],u=[],f=e.map(D=>D-i*.5),d=(D,C,M,F)=>{let S=Math.min(s,D+F),U=Math.min(r,C+F),z=Math.min(o,M+F);if(D>=s||C>=r||M>=o)return;let te=(F-1)/2,se=h(f[0]+(D+te)*i,f[1]+(C+te)*i,f[2]+(M+te)*i);if(Math.abs(se)>(te*1.992+1.9)*i){for(let L=M;L<z;L++)for(let k=C;k<U;k++){let P=s*(k+r*L);a.fill(se,P+D,P+S)}return}if(F>4){let L=F/2;for(let k=0;k<8;k++)d(D+(k&1)*L,C+(k>>1&1)*L,M+(k>>2)*L,L);return}for(let L=M;L<z;L++)for(let k=C;k<U;k++)for(let P=D;P<S;P++)a[P+s*(k+r*L)]=h(f[0]+P*i,f[1]+k*i,f[2]+L*i)};for(let D=0;D<o;D+=16)for(let C=0;C<r;C+=16)for(let M=0;M<s;M+=16)d(M,C,D,16);let g=[0,1,s,s+1,s*r,s*r+1,s*r+s,s*r+s+1],E=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let D=0;D<o-1;D++)for(let C=0;C<r-1;C++)for(let M=0;M<s-1;M++){let F=M+s*(C+r*D),S=0;for(let L=0;L<8;L++)a[F+g[L]]<0&&(S|=1<<L);if(!S||S==255)continue;let U=0,z=0,te=0,se=0;for(let[L,k]of E){if((S>>L&1)==(S>>k&1))continue;let P=a[F+g[L]],oe=P/(P-a[F+g[k]]);U+=ps(L&1,k&1,oe),z+=ps(L>>1&1,k>>1&1,oe),te+=ps(L>>2,k>>2,oe),se++}c[F]=l.length/3,l.push(f[0]+(M+U/se)*i,f[1]+(C+z/se)*i,f[2]+(D+te/se)*i)}let I=[1,s,s*r];for(let D=1;D<o-1;D++)for(let C=1;C<r-1;C++)for(let M=1;M<s-1;M++){let F=M+s*(C+r*D),S=a[F]<0;for(let U=0;U<3;U++){if(S==a[F+I[U]]<0)continue;let z=I[(U+1)%3],te=I[(U+2)%3],se=c[F],L=c[F-z],k=c[F-z-te],P=c[F-te];se<0||L<0||k<0||P<0||(S?u.push(se,L,k,se,k,P):u.push(se,k,L,se,P,k))}}let w=new Ze;return w.setAttribute("position",new De(l,3)),w.setIndex(u),w.computeVertexNormals(),w}var wt={yatak:{o:ee(.17,.425,-.45),d:ee(.262,.31,-.29),b:ee(.312,.172,-.06),e:ee(-.05,-.12,1),a:ee(0,-1,-.1),k:ee(.1,.165,-.055),z:ee(.125,.185,.35),y:ee(.14,.15,.775),t:ee(.12,1,.5),g:[ee(0,.165,-.06),ee(0,.24,-.21),ee(0,.37,-.39)],n:ee(0,.485,-.525),h:ee(0,.56,-.585),q:-.62},koltuk:{o:ee(.17,.585,-.17),d:ee(.29,.36,-.1),b:ee(.375,.3,.13),e:ee(.05,-.06,1),a:ee(0,-1,0),k:ee(.1,.14,-.01),z:ee(.15,.1,.395),y:ee(.17,-.26,.65),t:ee(.1,.28,1),g:[ee(0,.15,-.02),ee(0,.3,-.09),ee(0,.5,-.15)],n:ee(0,.655,-.17),h:ee(0,.75,-.165),q:-.05},otur:{o:ee(.17,.59,0),d:ee(.25,.365,-.02),b:ee(.19,.262,.19),e:ee(-.18,-.12,1),a:ee(0,-1,0),k:ee(.1,.12,0),z:ee(.15,.125,.4),y:ee(.155,-.32,.41),t:ee(.16,0,1),g:[ee(0,.13,0),ee(0,.3,-.02),ee(0,.5,-.02)],n:ee(0,.665,0),h:ee(0,.76,.02),q:.02},ayakta:{o:ee(.155,.465,.01),d:ee(.212,.235,-.01),b:ee(.135,.19,.2),e:ee(-.7,.16,.7),a:ee(-.3,.5,-.6),k:ee(.085,0,.015),z:ee(.092,-.38,.03),y:ee(.095,-.755,.01),t:ee(.14,0,1),g:[ee(0,.02,.01),ee(0,.18,.015),ee(0,.37,.01)],n:ee(0,.54,.005),h:ee(0,.635,.025),q:.03}};{let h=wt.yatak,e=.4,[,t,i]=h.g[0],n=C=>{let M=C[1]-t,F=C[2]-i;return[C[0],t+M*Math.cos(e)-F*Math.sin(e),i+F*Math.cos(e)+M*Math.sin(e)]},s=(C,M)=>Math.hypot(C[0]-M[0],C[1]-M[1],C[2]-M[2]),r=n(h.o),o=[.318,.176,-.1],a=s(h.o,h.d),c=s(h.d,h.b),l=s(r,o),u=Math.min(1,(a+c)*.985/l);for(let C=0;C<3;C++)o[C]=C==1?o[1]:r[C]+(o[C]-r[C])*u;l=s(r,o);let f=(a*a-c*c+l*l)/(2*l),d=Math.sqrt(Math.max(0,a*a-f*f)),g=o.map((C,M)=>(C-r[M])/l),E=[.75,-.35,-.55],I=E[0]*g[0]+E[1]*g[1]+E[2]*g[2],w=E.map((C,M)=>C-g[M]*I),D=Math.hypot(...w);wt.dik={...h,o:r,b:o,d:r.map((C,M)=>C+g[M]*f+w[M]/D*d),g:h.g.map(n),n:n(h.n),h:n(h.h),q:h.q+e*.9}}var Hh=[15648424,15317913,15053196,13867634,12156245,9723967,7292206],O=(h,e)=>[h[0]*e,h[1],h[2]],Be=(h,e,t)=>h.map((i,n)=>ps(i,e[n],t)),q=(h,e)=>h.map((t,i)=>t+e[i]),ce=(h,e)=>h.map(t=>t*e),$e=h=>ce(h,1/Math.hypot(...h)),dn=(h,e)=>[h[1]*e[2]-h[2]*e[1],h[2]*e[0]-h[0]*e[2],h[0]*e[1]-h[1]*e[0]],Sh=`varying vec3 vP;float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float gn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec3 kab(vec3 n,float h){vec3 a=dFdx(-vViewPosition),b=dFdy(-vViewPosition),r1=cross(b,n),r2=cross(n,a);float d=dot(a,r1);vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2);return normalize(abs(d)*n-g);}`;function gn(h,{renk:e="",kabar:t="",kenar:i=""}){let n=h.onBeforeCompile;h.onBeforeCompile=(r,o)=>{n?.call(h,r,o),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=position;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
`+Sh),e&&(r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+e)),t&&(r.fragmentShader=r.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=kab(normal,${t});`)),i&&(r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",i+`
#include <opaque_fragment>`))};let s=e+t+i;return h.customProgramCacheKey=()=>s+(n?n.toString().length:0),h}var zr="float ke=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),2.6);outgoingLight+=diffuseColor.rgb*vec3(1.,.5,.38)*ke*.26;",bt=(h,e="")=>gn(new Pe({color:h,roughness:.92}),{renk:`diffuseColor.rgb*=.965+.07*gn(vP*vec3(150.,210.,150.));${e}`,kabar:"(gn(vec3(vP.x*17.+vP.y*4.,vP.y*5.,vP.z*17.))*.0085+gn(vP*vec3(30.,12.,30.)+7.)*.0022)",kenar:"float kf=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.);outgoingLight+=diffuseColor.rgb*kf*.16;"});function Po(h,e){let t=new Pe({color:h,roughness:e.terli?.42:.72}),i={pu:{value:e.purpura||0},li:{value:Math.max(e.livedo||0,e.retiform||0)},ek:{value:e.ekimoz||0}};return i.pu.value||i.li.value||i.ek.value?(t.onBeforeCompile=n=>{Object.assign(n.uniforms,i),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;uniform float pu,li,ek;vec3 hs(vec3 p){p=fract(p*vec3(.1031,.103,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
vec3 wo(vec3 p){vec3 i=floor(p),f=fract(p);float a=9.,b=9.,k=0.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)for(int z=-1;z<2;z++){vec3 g=vec3(x,y,z),h=hs(i+g+40.);float d=length(g+h-f);if(d<a){b=a;a=d;k=h.x;}else if(d<b)b=d;}return vec3(a,b,k);}`).replace("#include <color_fragment>",`#include <color_fragment>
if(pu>0.){vec3 w=wo(vO*62.);float r=.12+.3*w.z*pu;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.33,.03,.05),(1.-smoothstep(r,r+.09,w.x))*step(1.-pu*.95,fract(w.z*7.3)));}
if(li>0.){vec3 w=wo(vO*27.+gn(vO*40.)*.5);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.72,.5,.66),(1.-smoothstep(.0,.26,w.y-w.x))*li*.55);}
if(ek>0.){vec3 w=wo(vO*8.);float r=.3*ek;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.09,.26),(1.-smoothstep(r*.5,r+.18,w.x))*step(.45,w.z)*.8);}`)},gn(t,{kenar:zr})):gn(t,{kenar:zr})}var Ce=(h,e)=>{let t=new Le(h,e);return t.castShadow=t.receiveShadow=!0,t},kr={};function vh(h){if(kr[+h])return kr[+h].clone();let e=document.createElement("canvas");e.width=144,e.height=200;let t=e.getContext("2d");t.fillStyle="#fff",t.fillRect(0,0,144,200),t.fillStyle=h?"#173f78":"#2a6fc4",t.fillRect(0,0,144,44),t.fillStyle="#fff",t.fillRect(58,14,28,9),t.fillRect(67,5,10,28),t.fillStyle="#d5e2f0",t.fillRect(42,58,60,70),t.fillStyle="#8aa3bd",t.beginPath(),t.arc(72,84,15,0,7),t.fill(),t.beginPath(),t.ellipse(72,128,26,22,0,Math.PI,0),t.fill(),t.fillStyle="#22384f",t.fillRect(24,142,96,11),t.fillStyle="#9fb2c4",t.fillRect(36,163,72,8);let i=new Gi(e);return i.colorSpace=We,kr[+h]=new Pe({map:i,roughness:.45})}function Rh(h,e){let t=fn(h.tohum*7+3),i=wt[e.poz],n=h.bulgu||{},s=h.c=="K",r=1+((h.kilo??.45)-.45)*.5,o=e.kiyafet,a=new At,c=o=="onluk",l=e.poz=="yatak"||e.poz=="dik",u=new le(Hh[[0,1,1,2,2,3,3,4,5,6][(A=>h.akraba==null?A:fn(h.akraba*7+3)())(t())*10|0]]),f=new le;u.getHSL(f.hsl={});let d=(A,x)=>u.lerp(f.set(A),x);n.solukluk&&d(15654344,n.solukluk*.46),n.sarilik&&d(14463306,n.sarilik*.36),n.uremik&&d(12101246,n.uremik*.38),n.siyanoz&&d(10131374,n.siyanoz*.26),n.kizarik&&d(14510677,n.kizarik*.28);let g=Po(u,n),E=Po(u,{...n,purpura:0}),I=[E,g],w=A=>new Pe({color:A,roughness:.9}),D=t()*5|0,C={1:"diffuseColor.rgb*=1.-.2*smoothstep(.42,.5,abs(fract(vP.y*21.)-.5));",2:"diffuseColor.rgb*=1.-.13*step(.5,fract(vP.x*27.))-.1*step(.5,fract(vP.y*27.));"}[D]||"",M=c?12901858:e.ustRenk||(o=="forma"?3108728:[7178915,11565146,6261366,12755804,9072531,10112842][t()*6|0]),F=e.altRenk||(o=="forma"?M:[4016732,5525578,3095366][t()*3|0]),[S,U,z]=i.g,te=s?.93:1,se=s?1.07:.97,L=$e(q(i.n,ce(S,-1))),k=$e(dn([1,0,0],L)),P=(A,x,H)=>q(A,q(ce(L,x),ce(k,H))),oe=(A,x,H=0,v=0)=>{let y=P(A,v,H);return[y[0]+x,y[1],y[2]]},ae=O(i.o,te),xe=(h.gebe?.55+1.1*h.gebe:0)+(h.asit||0)*.95+Math.max(0,r-1.05)*1.3,gt=s?.86:1,Te=A=>Ee(.07,$(oe(z,-.07*te),oe(z,.07*te),.098*r+A,.098*r+A),$(oe(U,-.054*gt),oe(U,.054*gt),(s?.083:.094)*r+A,(s?.083:.094)*r+A),$(oe(Be(S,U,.5),-.056),oe(Be(S,U,.5),.056),.098*r+A,.098*r+A),$(oe(Be(U,z,.5),-.06),oe(Be(U,z,.5),.06),.097*r+A,.097*r+A),$(oe(S,-.062*se),oe(S,.062*se),.098*r+A,.098*r+A),$(q(O(ae,-1),[.02,0,0]),q(ae,[-.02,0,0]),.047+A,.047+A),...[-1,1].map(x=>$(P(i.n,-.055,-.02),q(O(ae,x),[x*-.03,0,0]),.042+A,.03+A)),...xe>.05?[qe(P(U,-.05,.045+xe*.045),[.115+xe*.035,.1+xe*.045,.1+xe*.045])]:[],...s?[$(oe(z,-.058,.062,0),oe(z,.058,.062,0),.05*r+A,.05*r+A)]:[]),Me=$(P(i.n,-.05,-.005),i.h,.054*Math.sqrt(r),.05*Math.sqrt(r)),_e=[],Oe=A=>(A.userData.kol=1,A),Ye=A=>(a.add(A),A),ye=(A,x)=>{let H=[9,9,9],v=[-9,-9,-9];for(let y of A)for(let G=0;G<3;G++)H[G]=Math.min(H[G],y[G]-x),v[G]=Math.max(v[G],y[G]+x);return[H,v]},Ve=!!e.hekim,xt=c?qe(P(i.n,-.052,.05),[.062,.075,.07]):o=="forma"?Ee(.012,qe(P(i.n,-.004,.02),[.062,.05,.062]),$(P(i.n,-.02,.07),P(i.n,-.115,.125),.046,.012)):qe(P(i.n,-.008,.03),[.066,.062,.068]),Nr=Je(q(S,ce(L,e.poz=="ayakta"?-.115:.035)),ce(L,-1)),Es=(A,x)=>{let H=Te(.012),v=[];x&&(H=Ee(.008,Qe(H,Je(P(i.n,-x,0),ce(L,-1)),.006),(y,G,j)=>{let J=(G-i.n[1])*L[1]+(j-i.n[2])*L[2]+x-.009-.004*Math.sin(y*46+1),X=Math.abs(Te(.014)(y,G,j));return Math.hypot(X*.9,J*.62)-.0075}));for(let y of[-1,1]){let G=O(ae,y),j=O(i.d,y),J=O(i.b,y),X=o!="sivil",Y=A?Be(G,j,A):X?Be(G,j,.72):Be(j,J,.9);if(X||A){let T=Qe($(G,j,.054*r,.06*r),Je(Y,q(Y,ce(G,-1))),.004);v.push(T)}else v.push(Ee(.02,$(G,j,.057*r,.05*r),Qe($(j,J,.05*r,.038*r),Je(Y,q(J,ce(j,-1))))))}if(H=Ee(.028,H,...v),!x)if(c||o=="forma"){if(c){let G=Y=>q(Be(O(i.k,Y),O(i.z,Y),.95),[0,.008,0]),j=[0,(i.k[1]+i.g[0][1])/2,i.k[2]],J=q(G(1),[-G(1)[0],-.004,0]),X=Be(j,J,.8);H=Qe(Ee(.06,H,...[-1,1].map(Y=>$(q(O(i.k,Y),[0,.006,0]),G(Y),.1*r,.088*r)),$(j,J,.1*r,.082*r),$(q(J,[-.05,0,0]),q(J,[.05,0,0]),.083*r,.083*r)),Je(X,q(J,ce(j,-1))),.012)}}else H=Qe(H,Nr);return o=="forma"&&(H=Qe(Ee(.05,H,$(oe(q(S,[0,-.02,0]),-.055),oe(q(S,[0,-.02,0]),.055),.108*r,.108*r),$(oe(q(S,[0,-.12,0]),-.055),oe(q(S,[0,-.12,0]),.055),.113*r,.113*r)),Nr,.005)),H},Qt=Es(e.poz=="koltuk"&&o=="sivil"?.86:0),ms,Bs=[],Jr=[],Ti=A=>(Bs.push(A),Ye(A)),Is=A=>(Jr.push(A),Ye(A)),pn=Ti(Ce(Ge(Qi(Qt,xt),...ye([ae,O(ae,-1),...S&&i.g,i.d,O(i.d,-1),...c?[i.z,O(i.z,-1)]:[],...o=="sivil"?[i.b,O(i.b,-1)]:[],P(U,0,.1+xe*.1)],.135+(r-1)*.1),.0105),ms=bt(M,o=="sivil"?C:c?"diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.6,.68),.55*(1.-smoothstep(.1,.17,length((fract(vP.xy*26.)-.5)))));":"")));{let A=(y,G,j)=>{let J=Math.abs(xt(y,G,j))-.007;if(J>.014)return J;let X=Qt(y,G,j),Y=Math.abs(X+.003)-.0065,T=Math.max(.008-Math.abs(J-Y),0)/.008;return Math.max(J,Y)+T*T*.002},x=fn(h.tohum*13+5),H=new le(M).multiplyScalar(c?.74:o=="forma"?.8:.82),v=bt(H);if(Ve||Ti(Ce(Ge(A,...ye([i.n,P(i.n,-.1,.1)],.09),.0034),v)),o=="sivil"&&(s?x()<.35:x()<.5)){let y=T=>{for(let N=0;N<16;N++){let ie=Qt(...T);if(Math.abs(ie)<.001)break;T=q(T,ce(k,-ie))}return T},G=new Pe({color:15855074,roughness:.4}),j=new Pr().setFromUnitVectors(new pe(0,0,1),new pe(...k)),J=new le(M).multiplyScalar(1.08);Ti(Ce(Ge((T,N,ie)=>Math.max(Qt(T,N,ie)-.0042,-Qt(T,N,ie)-.01,Math.abs(T)-.0135,(N-i.n[1])*L[1]+(ie-i.n[2])*L[2]+.05,-((N-S[1])*L[1]+(ie-S[2])*L[2])+.04),...ye([S,U,z,i.n],.15),.0058),bt(J)));for(let T=.088;T<.4;T+=.066){let N=y(P(i.n,-T,.15));if((N[1]-S[1])*L[1]+(N[2]-S[2])*L[2]<.055)break;let ie=new Le(new li(.0052,.0052,.0028,14).rotateX(Math.PI/2),G);ie.position.set(...q(N,ce(k,.0052))),ie.quaternion.copy(j),Ti(ie)}Ti(Ce(Ge((T,N,ie)=>{let ne=xt(T,N,ie),m=(N-i.n[1])*L[1]+(ie-i.n[2])*L[2],b=(N-i.n[1])*k[1]+(ie-i.n[2])*k[2],Z=Math.max(-ne-.004,ne-.019-.03*Math.exp(-(((Math.abs(T)-.044)/.02)**2))*ve(.02,.09,b));if(Z>.016)return Z;let V=Qt(T,N,ie),Q=Math.abs(V-.004)-.0052,_=b>.03?.005+Math.max(0,-.045-m)*.55-Math.abs(T):-9,K=Math.max(Z,_),re=Math.max(.006-Math.abs(K-Q),0)/.006;return Math.max(K,Q)+re*re*.0015},...ye([i.n,P(i.n,-.12,.1)],.115),.0042),bt(J)))}}let ct=Qt;if(Ve){let A=y=>{let G=O(ae,y),j=O(i.d,y),J=O(i.b,y);return Ee(.02,$(G,j,.062*r,.061*r),Qe($(j,J,.059*r,.047*r),Je(Be(j,J,.92),q(J,ce(j,-1)))))},x=Ee(.02,$(P(i.n,0,.12),P(i.n,-.2,.16),.085,.036),$(P(i.n,-.2,.16),P(S,.02,.185),.036,.05),$(P(S,.02,.185),P(S,-.36,.185),.05,.085));ct=Qi(Qe(Ee(.03,Te(.021),A(-1),A(1),...[-1,1].map(y=>$(q(S,[y*.03,.02,0]),q(Be(O(i.k,y),O(i.z,y),.8),[y*.012,0,0]),(s?.128:.132)*r,.126*r))),Je(q(S,[0,-.3,0]),[0,-1,0]),.01),x,.01);let H=ye([ae,O(ae,-1),...i.g,i.d,O(i.d,-1),i.b,O(i.b,-1),i.z,O(i.z,-1)],.15);Ye(Ce(Ge(ct,...H,.0098),bt(16054262)));let v=[-1,1].map(y=>{let G=[P(i.n,-.02,.035),P(i.n,-.06,.1),P(i.n,-.12,.135),P(i.n,-.19,.15)].map((j,J)=>[y*[.072,.07,.062,.045][J],j[1],j[2]]).map(j=>{for(let J=0;J<14&&!(ct(...j)>.002);J++)j=q(j,ce(k,.004));return j});return Ee(.02,$(G[0],G[1],.012,.017),$(G[1],G[2],.017,.02),$(G[2],G[3],.02,.007))});for(let y of v)Ye(Ce(Ge(Qe(y,(G,j,J)=>ct(G,j,J)-.0085,.004),...ye([i.n,z,P(i.n,-.2,.16)],.1),.0048),bt(16777215)))}let Or=Ye(Ce(Ge(Qe(Ee(.03,Me,Te(-.002)),Je(P(i.n,-.17,0),ce(L,-1))),...ye([i.h,i.n,z],.17),.0095),E));Or.userData.gov=1;let Tt=h.odem||0,zo=o=="forma"?15330538:3814705,Yr={},En={},ws;for(let A of[-1,1]){let x=O(ae,A),H=O(i.d,A),v=O(i.b,A),y=Ee(.012,$(x,H,.046*r,.04*r),$(H,v,.041*r,.0275*r));{let Q=Oe(Ce(Ur(e.poz=="dik"?"yatak":e.poz,s?"K":"E",A,r,e.poz=="dik"?O(wt.yatak.b,A):v,...e.poz=="dik"?[wt.yatak,i].map(_=>({k:O(_.o,A),z:O(_.d,A),y:O(_.b,A),t:O(_.e,A)})).reverse():[]),E));Ye(Q),En[A>0?"L":"R"]=Q}let G=new At;G.position.set(...v);let j=$e(O(i.e,A)),J=O(i.a,A),X=$e(dn(j,J)),Y=dn(X,j);G.setRotationFromMatrix(new be().makeBasis(new pe(...X),new pe(...j),new pe(...Y))),a.add(G),Yr[A>0?"L":"R"]=G;let T=O(i.k,A),N=O(i.z,A),ie=O(i.y,A),ne=$e(O(i.t,A)),m=$e(q(ie,ce(N,-1))),b=q(ie,q(ce(m,.045),ce(ne,-.028))),Z=q(b,ce(ne,.155)),V=Ee(.03,$(T,N,.082*r*(1+Tt*.12),.054*r*(1+Tt*.22)),$(N,ie,.052*r*(1+Tt*.28),.034*(1+Tt*.75)),qe(q(Be(N,ie,.3),ce($e(O(dn([1,0,0],m),1)),.012)),[.048*r,.06,.05*r]),$(b,Z,.034*(1+Tt*.4),.026*(1+Tt*.45)));if(A>0&&(ws=V),c){let Q=Lr(s?"K":"E",A,r,Tt);if(e.poz=="dik"){let _=Q.attributes.position;for(let K=0;K<_.count;K++){let re=(_.getY(K)-S[1])*L[1]+(_.getZ(K)-S[2])*L[2],ge=.075*ve(-.035,.03,re);ge&&_.setXYZ(K,_.getX(K),_.getY(K)-k[1]*ge,_.getZ(K)-k[2]*ge)}Q.computeVertexNormals()}Ye(Ce(Q,g)).userData.bac=A}else{let Q=Ee(.03,$(T,N,(Ve?.074:.09)*r,.06*r),Qe($(N,ie,.06*r,.046),Je(Be(N,ie,.97),m)));Is(Ce(Ge(Ee(.05,Q,$(S,T,(Ve?.08:.096)*r,(Ve?.076:.096)*r),$(q(S,ce(L,.06)),oe(q(S,ce(L,.06)),.05*A),(Ve?.086:.102)*r,(Ve?.086:.102)*r)),...ye([S,T,N,ie],.11*r),.0105),bt(F)));{let _=$e(q(m,ce(ne,-(m[0]*ne[0]+m[1]*ne[1]+m[2]*ne[2])))),K=dn(_,ne),re=q(b,ce(ne,.012)),ge=q(Z,ce(ne,-.004)),He=ke=>(kt,zt,Cn)=>{let mi=[kt-re[0],zt-re[1],Cn-re[2]],Us=mi[0]*ne[0]+mi[1]*ne[1]+mi[2]*ne[2],ca=mi[0]*K[0]+mi[1]*K[1]+mi[2]*K[2],la=Math.max(0,Math.min(.135,Us)),ha=.036+.009*ve(.03,.1,Us)+ke;return Math.hypot(ca,Us-la)-ha},Ue=Ee(.022,$(re,ge,.043,.036),$(re,q(ie,ce(m,-.012)),.041,.043)),et=Qe(Qe(Ue,He(0),.012),Je(q(re,ce(_,.03)),_),.004),ti=Qe(He(.0015),Qe(Je(q(re,ce(_,.041)),_),Je(q(re,ce(_,.026)),ce(_,-1)),.003),.004),we=ye([b,Z,ie],.068);Is(Ce(Ge(et,...we,.0058),w(zo))),Is(Ce(Ge(ti,...we,.0058),w(o=="forma"?12174532:2038810)))}}}if(o=="forma"){let A=new At,x=new Le(new bi(.178,.245,.011,3,.005),new Pe({color:13884646,roughness:.5})),H=new Le(new ci(.158,.215,.004),w(16185073)),v=new Le(new bi(.066,.022,.018,2,.004),new Pe({color:12897492,metalness:.75,roughness:.3}));H.position.set(0,-.006,.006),v.position.set(0,.115,.002),A.add(x,H,v),A.traverse(Y=>{Y.isMesh&&(Y.castShadow=!0)}),A.position.set(0,.262,.262),A.rotation.x=-.5+Math.PI*0,A.rotation.y=Math.PI,A.rotation.order="YXZ",a.add(A);let y=new Le(new bi(.036,.05,.0035,2,.0016),vh(Ve)),G=P(z,.035,.118*r+.006);y.position.set(Ve?.09:.088,G[1]-(Ve?0:.012),G[2]+(Ve?.024:s?.016:-5e-4)),y.rotation.y=Ve?.34:.42,a.add(y);let j=[-1,1].map(Y=>P(i.n,-.17,.108).map((T,N)=>N?T:Y*.05)),J=new Le(new jt(new It(new It([j[0],P(i.n,-.06,.085).map((Y,T)=>T?Y:-.07),P(i.n,.012,-.02).map((Y,T)=>T?Y:-.066),P(i.n,.022,-.066),P(i.n,.012,-.02).map((Y,T)=>T?Y:.066),P(i.n,-.06,.085).map((Y,T)=>T?Y:.07),j[1],q(j[1],[.004,-.06,.004])].map(Y=>new pe(...Y))).getPoints(34).map(Y=>{let T=Y.toArray();for(let N=0;N<14;N++){let ie=ct(...T);if(ie>.0075)break;let ne=.004,m=$e([ct(T[0]+ne,T[1],T[2])-ct(T[0]-ne,T[1],T[2]),ct(T[0],T[1]+ne,T[2])-ct(T[0],T[1]-ne,T[2]),ct(T[0],T[1],T[2]+ne)-ct(T[0],T[1],T[2]-ne)]);T=q(T,ce(m,.009-ie))}return T}).map(Y=>new pe(...Y))),60,.0052,8),new Pe({color:2568252,roughness:.38})),X=new Le(new li(.017,.017,.01,20).rotateX(Math.PI/2),new Pe({color:14015197,metalness:.8,roughness:.3}));X.position.set(...q(j[1],[.004,-.07,.006]));{let Y=j[0],T=new Pe({color:13226199,metalness:.85,roughness:.28});for(let N of[-1,1]){let ie=new Le(new jt(new It([[0,.004,.022],[N*.01,-.016,.025],[N*.013,-.04,.028],[N*.006,-.058,.034]].map(m=>new pe(Y[0]+m[0],Y[1]+m[1],Y[2]+m[2]))),14,.0024,6),T),ne=new Le(new an(.0052,10,8),w(2568252));ne.position.set(Y[0]+N*.005,Y[1]-.061,Y[2]+.036),a.add(ie,ne)}}J.castShadow=!0,a.add(J,X)}let pt=new At;pt.position.set(...i.h),pt.userData.dunya=new pe(...i.h);let fi=new Pr().setFromEuler(new Bt(i.q,0,0)),_i=new At;pt.add(_i),a.add(pt);let di=[0,.052,.03],Ct=(1+(h.yuzodem||0)*.1)*(1+(r-1)*.3),mn=[.093*Ct,.116,.106],Vr=Ee(.03,qe([0,.02,0],[mn[0],.1,mn[2]]),qe([0,-.045,.018],[(s?.062:.068)*Ct,s?.072:.076,.078])),Wr=Ee(.012,Vr,$([0,.004,.1],[0,-.02,.1135],.0052,.0082),qe([0,-.0225,.108],[.0118,.0078,.0095]),qe([-.094*Ct,-.012,-.004],[.0105,.025,.017]),qe([.094*Ct,-.012,-.004],[.0105,.025,.017])),de=512,lt=640,Ai=2e3,gi=document.createElement("canvas");gi.width=de,gi.height=lt;let p=gi.getContext("2d"),Ui=new Gi(gi);Ui.colorSpace=We,Ui.anisotropy=4;let xs=Ge(Wr,[-.125,-.135,-.125],[.125,.135,.135],.0075),qt=xs.attributes.position,Cs=new Float32Array(qt.count*2);for(let A=0;A<qt.count;A++){let x=qt.getZ(A);Cs[2*A]=x>-.01?.5+qt.getX(A)*Ai/de:.02,Cs[2*A+1]=x>-.01?.5+qt.getY(A)*Ai/lt:.02}xs.setAttribute("uv",new Re(Cs,2));let Bn=Ce(xs,gn(new Pe({map:Ui,roughness:n.terli?.4:.66}),{kenar:zr}));I.push(Bn.material),Bn.position.set(...di),_i.add(Bn),_i.scale.setScalar(o=="forma"?.93:.955);let Li=h.yas,No=ve(50,82,Li+t()*10)**1.3,Ms=new le([3351580,2367266,5584677,7620906,10120252][t()*(u.getHSL({}).l<.5?2:5)|0]).lerp(new le(13223874),No*.9),Jo=gn(new Pe({color:Ms,roughness:.58}),{renk:"float sa=atan(vP.x,vP.z+.02),st=gn(vec3(sa*15.,vP.y*9.,vP.z*7.))*.65+gn(vec3(sa*46.,vP.y*12.,3.))*.35;diffuseColor.rgb*=.78+.46*st;",kabar:"(gn(vec3(atan(vP.x,vP.z+.02)*19.,vP.y*9.,vP.z*7.))*.0034)",kenar:"float kf=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),2.);outgoingLight+=diffuseColor.rgb*kf*.3;"}),Ds=!s&&Li>45&&t()<.45,Ie=s?h.topuz?(t(),1):o=="forma"?[2,0,1,2][t()*4|0]:t()*5|0:t()*4|0,Oo=s?Ie==4:Ie==3,Gh=Ds?.062:.056+t()*.01,ys=t()<.5?-1:1,_t=s?[.074,.07,.083,.078,.072][Ie]:[.08,.078,.076,.074][Ie],Yo=A=>{let x=A*ys;return s?Ie==0||Ie==3?_t+.012*Math.exp(-(((x+.03)/.02)**2))-.55*Math.max(0,x+.012)-.9*Math.max(0,-x-.045):Ie==2?_t-2.6*A*A:Ie==1?_t-.28*Math.max(0,x+.03)-1.6*A*A:_t-2*A*A:Ie==0?_t+.008-.22*Math.max(0,x+.045):Ie==1?_t+.005-.12*Math.abs(A):Ie==2?_t+.014*Math.cos(A*62)*.55:_t-.002},Vo=Ds?(A,x,H)=>Math.max(x-.036-.026*ve(.02,-.09,H)-.003*Math.sin(H*90),-(x+.052+.012*ve(0,-.08,H)),H-.024+Math.max(0,x)*.55+Math.max(0,-x)*.35):(A,x,H)=>{let v=s?Ie==2||Ie==1?-.052:-.07:-.062,y=H>.02?Yo(A)-x-(.105-H)*(H<.07?1.75:1)*.5:-9,G=Math.abs(A)>.06&&H>-.03&&H<.05?(s?Ie==2||Ie==1?.002:-.06:-.02)-x-(H>.012?(H-.012)*-1.6:0):-9;return H>.02?Math.max(y,G):Math.max(v-x-(H>-.03?(H+.03)*-1.1:0),G)},Wo=Ds?.0062:s?Ie==2||Ie==1?.0095:.0165:[.0125,.009,.0145,.019][Ie],jo=Oo?(A,x,H)=>Math.sin(A*150)*Math.sin(x*150)*Math.sin(H*150)*.0048:(A,x,H)=>{let v=Math.atan2(A-.02*ys,H+.03);return Math.sin(v*15+x*26*ys)*9e-4+Math.sin(v*31-x*14)*4e-4},$t=(A,x,H)=>{let v=Vo(A,x,H),y=Math.max(0,Math.min(1,-v/.02)),G=y*(2-y),j=s?.5+.5*ve(-.03,.06,x):Ie==0?.42+.95*ve(.02,.1,x)*(.75+.5*ve(-.02,.07,H)):Ie==1?.45+.5*ve(0,.09,x):.5+.6*ve(0,.08,x);return Math.max(Vr(A,x,H)-.001-Wo*G*j+jo(A,x,H)*G,v*.85)};s&&($t=Ie==1?Ee(.014,$t,qe([0,.118,-.062],[.036,.033,.036])):Ie==2?Ee(.014,$t,qe([0,.035,-.132],[.037,.036,.032])):Ie==3?Ee(.034,$t,...[-1,1].flatMap(A=>[$([A*.08,.014,-.036],[A*.088,-.075,-.03],.027,.029),$([A*.088,-.075,-.03],[A*.07,-.152,-.004],.029,.009)]),$([0,0,-.078],[0,-.085,-.076],.072,.06),$([0,-.085,-.076],[0,-.15,-.066],.06,.03)):Ie==0?Ee(.032,$t,...[-1,1].flatMap(A=>[$([A*.08,.014,-.032],[A*.084,-.05,-.02],.027,.026),$([A*.084,-.05,-.02],[A*.068,-.09,.012],.026,.008)]),$([0,0,-.076],[0,-.062,-.068],.068,.052)):Ee(.02,$t,qe([0,-.005,-.075],[.085,.055,.05])));let Ko=Ge($t,[-.135,-.185,-.185],[.135,.17,.13],.0056),jr=Ce(Ko,Jo);jr.position.set(...di),_i.add(jr);let Pi=A=>mn[0]*Math.sqrt(Math.max(.05,1-((A-.03)/.106)**2))+.0045,Xo=Li>40&&t()<.35,Zo=!s&&t()<.28,ki=new At;if(_i.add(ki),Xo){let A=new Pe({color:2895667,roughness:.35});for(let H of[-1,1]){let v=new Le(new cn(.0245,.0018,10,40),A);v.scale.y=.86,v.position.set(H*.036*Ct,.0605,.0315+.108),v.rotation.y=H*.26,ki.add(v);let y=new Le(new jt(new It([new pe(H*.06*Ct,.066,.138),new pe(H*Math.max(.063*Ct,Pi(.122)),.0665,.122),new pe(H*Pi(.09),.065,.09),new pe(H*Pi(.055),.062,.055),new pe(H*Pi(.03),.056,.03),new pe(H*(Pi(.01)-.002),.04,.008)]),24,.0018,6),A);ki.add(y)}let x=new Le(new li(.0017,.0017,.025,6),A);x.rotation.z=Math.PI/2,x.position.set(0,.065,.143),ki.add(x)}let zi=(A,x,H)=>"#"+u.clone().lerp(new le(A),x).getHexString(),Kr="#"+u.getHexString(),Ke=zi(5906456,.42),Hs="#"+Ms.clone().lerp(new le(2759702),.35).getHexString(),In="#"+u.clone().lerp(new le(n.siyanoz?5921942:n.solukluk>.5?14267298:11814975),n.siyanoz?.3+n.siyanoz*.5:.5).getHexString(),qo="#"+new le(16513782).lerp(new le(15781694),Math.min(1,(n.sarilik||0)*.95)).lerp(new le(14702156),(n.gozkan||0)*.55+(n.kizarik||0)*.08).getHexString(),Ss=["#4a2f1d","#33241a","#4f6472","#59683f"][u.getHSL({}).l<.5?t()*2|0:t()*4|0],$o="#"+new le(Ss).lerp(new le(14267530),.3).getHexString(),Xr="#241815",wn="",pi,Ut=null,Zr=1,ea=A=>{A!=Zr&&(Zr=A,gi.width=de*A,gi.height=lt*A,p.setTransform(A,0,0,A,0,0),Ui.dispose(),wn="")};function vs(A,x,H){let v=m=>de/2+m*Ai*Ct,y=m=>lt/2-m*Ai;p.fillStyle=Kr,p.fillRect(0,0,de,lt);let G=(m,b,Z,V,Q,_)=>{p.save(),p.translate(v(m),y(b)),p.scale(Z,V);let K=p.createRadialGradient(0,0,0,0,0,1);K.addColorStop(0,Q),K.addColorStop(1,Q+"00"),p.globalAlpha=_,p.fillStyle=K,p.beginPath(),p.arc(0,0,1,0,7),p.fill(),p.restore()};G(0,.012,13,60,"#fff1e2",.22),G(0,-.024,20,13,Ke,.2);for(let m of[-1,1])G(m*.036,.024,44,24,Ke,.2),G(m*.0125,-.03,8,7,Ke,.26),G(m*.092,-.05,34,90,Ke,.2);G(0,-.078,34,9,Ke,.2),G(0,.085,90,34,"#fff1e2",.13);let j=n.solukluk>.5?.06:.2,J=zi(13191228,.4);for(let m of[-1,1])G(m*.05,-.024,78,58,J,j),n.kizarik&&G(m*.05,-.024,60,46,"#d8594a",n.kizarik*.4),G(m*.056,-.004,34,14,"#fff1e2",.12);if(n.malar){G(0,-.008,34,26,"#c23f3b",.5);for(let m of[-1,1]){G(m*.02,-.008,34,34,"#c9534b",.4),G(m*.038,-.016,54,46,"#c9534b",.46),G(m*.056,-.026,46,42,"#c9534b",.3);for(let[b,Z,V]of[[.03,.002,13],[.047,-.036,15],[.063,-.012,12],[.038,-.03,11]])G(m*b,Z,V,V*.8,"#b83934",.3)}}if(Zo){if(!pi){pi=document.createElement("canvas"),pi.width=de,pi.height=lt;let m=pi.getContext("2d"),b=fn(h.tohum+77),Z=()=>{m.beginPath(),m.moveTo(0,y(-.006)),m.bezierCurveTo(v(-.074),y(-.02),v(-.056),y(-.043),v(-.03),y(-.0445)),m.quadraticCurveTo(v(0),y(-.036),v(.03),y(-.0445)),m.bezierCurveTo(v(.056),y(-.043),v(.074),y(-.02),de,y(-.006)),m.lineTo(de,lt),m.lineTo(0,lt),m.closePath()};m.save(),m.shadowColor=Hs,m.shadowBlur=20,m.shadowOffsetX=de*2,m.translate(-de*2,12),m.fillStyle="#000",Z(),m.fill(),m.restore(),m.strokeStyle=Hs,m.lineCap="round",Z(),m.save(),m.clip();for(let Q=0;Q<1500;Q++){let _=b()*de,K=y(-.004)+b()*(lt-y(-.004)),re=5+b()*8,ge=(_-de/2)/de;m.globalAlpha=.25+b()*.5,m.lineWidth=1.4+b()*1.6,m.beginPath(),m.moveTo(_,K),m.quadraticCurveTo(_+ge*re,K+re*.6,_+ge*re*1.6,K+re),m.stroke()}m.restore(),m.globalCompositeOperation="destination-out";let V=m.createRadialGradient(0,0,0,0,0,1);V.addColorStop(0,"rgba(0,0,0,.95)"),V.addColorStop(.45,"rgba(0,0,0,.72)"),V.addColorStop(.75,"rgba(0,0,0,.28)"),V.addColorStop(1,"rgba(0,0,0,0)"),m.save(),m.translate(de/2,y(-.0615)),m.scale(56,21),m.fillStyle=V,m.beginPath(),m.arc(0,0,1,0,7),m.fill(),m.restore()}p.globalAlpha=.9,p.drawImage(pi,0,0),p.globalAlpha=1}if(p.lineCap=p.lineJoin="round",Li>55){p.strokeStyle=Ke,p.globalAlpha=.28*ve(50,78,Li)+.1,p.lineWidth=4;for(let m of[.066,.078])p.beginPath(),p.moveTo(v(-.03),y(m)),p.quadraticCurveTo(v(0),y(m+.004),v(.03),y(m)),p.stroke();for(let m of[-1,1])p.beginPath(),p.moveTo(v(m*.022),y(-.034)),p.quadraticCurveTo(v(m*.034),y(-.045),v(m*.034),y(-.058)),p.stroke(),p.beginPath(),p.moveTo(v(m*.058),y(.004)),p.lineTo(v(m*.068),y(-.002)),p.stroke();p.globalAlpha=1}if(n.siyanoz&&(G(0,-.052,74,50,"#5c5f92",n.siyanoz*.5),G(0,-.02,24,26,"#5c5f92",n.siyanoz*.3)),(h.kilo??.45)<.25)for(let m of[-1,1])G(m*.05,-.04,30,46,Ke,.5),G(m*.037,-.004,40,20,Ke,.3);if(n.uremik||n.morluk||h.yuzodem)for(let m of[-1,1])G(m*.036,-.006,38,18,h.yuzodem?"#c98a72":"#5f4a55",.42);let X=A.gozkapa,Y=1-Math.min(1,A.gozkis*.5+A.aci*.75+Math.max(h.yuzodem||0,Ut?.kapak||0)*.42)*(Ut?.acik||1);for(let m of[-1,1]){let b=v(m*.036),Z=y(.008),V=33,Q=(s?21:19)*Y*(1-X),_=[b-m*V,Z+4],K=[b+m*V*1.02,Z-3],re=we=>p.bezierCurveTo(b-m*V*.55,Z-Q*1.2-we,b+m*V*.4,Z-Q*1.42-we,K[0],K[1]-we*.4),ge=()=>p.bezierCurveTo(b+m*V*.55,Z+Q*.95,b-m*V*.3,Z+Q*1.08,..._),He=b+x*12,Ue=Z-1-H*7;if(p.save(),Q>2.5){p.beginPath(),p.moveTo(..._),re(0),ge(),p.fillStyle=Ut?.skl?.[m]||qo,p.fill(),p.clip();{let we=p.createRadialGradient(He,Ue,3,He,Ue,17.5);we.addColorStop(0,Ss),we.addColorStop(.5,Ss),we.addColorStop(.82,$o),we.addColorStop(.93,"#2a1d17"),we.addColorStop(1,"rgba(42,29,23,0)"),p.fillStyle=we}p.beginPath(),p.arc(He,Ue,17.5,0,7),p.fill(),p.fillStyle="#120e0d",p.beginPath(),p.arc(He,Ue,7.6,0,7),p.fill(),Ut?.goz?.(p,{s:m,x:b,y:Z,a:V,h:Q,ix:He,iy:Ue});{let we=p.createLinearGradient(0,Z-Q*1.1,0,Z+2);we.addColorStop(0,"rgba(50,28,24,.6)"),we.addColorStop(1,"rgba(50,28,24,0)"),p.fillStyle=we,p.fillRect(b-V-4,Z-Q-6,V*2+8,Q+8)}G((_[0]-de/2)/Ai/Ct,(lt/2-_[1])/Ai,9,8,"#c4635a",.5),p.fillStyle="#fff",p.beginPath(),p.arc(He+5.5,Ue-6,3.6,0,7),p.fill(),p.globalAlpha=.5,p.beginPath(),p.arc(He-5,Ue+6,1.9,0,7),p.fill(),p.globalAlpha=1}if(p.restore(),p.strokeStyle=Xr,p.lineWidth=s?6:4.4,p.beginPath(),p.moveTo(..._),Q>2.5?re(0):p.quadraticCurveTo(b,Z+12,...K),p.stroke(),Q>2.5&&(p.strokeStyle=Ke,p.globalAlpha=.42,p.lineWidth=2.6,p.beginPath(),p.moveTo(...K),ge(),p.stroke(),p.lineWidth=3,p.beginPath(),p.moveTo(_[0]+m*5,_[1]-9),re(8.5),p.stroke(),p.globalAlpha=1),s){p.strokeStyle=Xr,p.lineWidth=3.6;for(let[we,ke]of[[.62,6],[.84,8],[1.02,9]]){let kt=b+m*V*we,zt=Z-3-Math.max(0,Q*(1.02-we)*1.5);p.beginPath(),p.moveTo(kt,zt),p.quadraticCurveTo(kt+m*ke*.7,zt-ke*.3,kt+m*ke,zt-ke),p.stroke()}}let et=y(.04+A.kascat*-.004+(A.kasic>0?.002:0)),ti=-A.kasic*13-A.aci*8+A.kascat*11;p.strokeStyle=Hs,p.lineWidth=s?5.5:8.5,p.globalAlpha=.34,p.beginPath(),p.moveTo(v(m*.02),et+ti+3),p.quadraticCurveTo(v(m*.04),et-11,v(m*.058),et+A.kasic*7),p.stroke(),p.lineWidth=2.6,p.globalAlpha=.85;for(let we=0;we<22;we++){let ke=we/21,kt=v(m*(.019+.04*ke)),zt=(et+ti+3)*(1-ke)**2+2*(et-11)*ke*(1-ke)+(et+1+A.kasic*7)*ke*ke,Cn=(s?5:8)*Math.sin(Math.PI*Math.min(1,ke*.8+.22));p.beginPath(),p.moveTo(kt-m*2,zt+Cn*.7),p.lineTo(kt+m*(4+ke*5),zt-Cn*(1-ke*.7)),p.stroke()}p.globalAlpha=1}p.strokeStyle=Ke,p.globalAlpha=.45,p.lineWidth=4,p.beginPath(),p.moveTo(v(-.009),y(-.0335)),p.quadraticCurveTo(v(0),y(-.0385),v(.009),y(-.0335)),p.stroke(),p.globalAlpha=1;let T=y(-.06),N=38+A.gulum*9-A.agizo*15+(A.agizg||0)*6,ie=A.gulum*25-(A.uzgun*1.1+A.aci*.7)*13,ne=Math.max(A.agizac,A.agizo*.6)*30;if(Ut?.agiz)Ut.agiz(p,{x:de/2,y:T,dud:In,koyu:Ke,ku:s?10:7.5});else if(A.gulum>.7&&ne<9){let m=T-7-ie*.35,b=15+A.gulum*12+ne,Z=new Path2D(`M${de/2-N} ${m}Q${de/2} ${m+9} ${de/2+N} ${m}Q${de/2+N*.55} ${m+b*1.25} ${de/2} ${m+b*1.25}Q${de/2-N*.55} ${m+b*1.25} ${de/2-N} ${m}Z`);p.fillStyle="#5a1c1f",p.fill(Z),p.save(),p.clip(Z),p.fillStyle="#fbf8f2",p.beginPath(),p.moveTo(de/2-N,m-3),p.quadraticCurveTo(de/2,m+6,de/2+N,m-3),p.lineTo(de/2+N*.8,m+b*.5),p.quadraticCurveTo(de/2,m+b*.95,de/2-N*.8,m+b*.5),p.fill(),p.fillStyle="#c9656a",p.beginPath(),p.ellipse(de/2,m+b*1.28,N*.5,b*.3,0,0,7),p.fill(),p.restore(),p.strokeStyle=In,p.lineJoin="round",p.lineWidth=s?6:4,p.stroke(Z),p.strokeStyle=Ke,p.globalAlpha=.4,p.lineWidth=4;for(let V of[-1,1])p.beginPath(),p.arc(de/2+V*(N+1),m-1,7,V>0?-1:2.1,V>0?1:4.2),p.stroke();p.globalAlpha=1}else if(ne>2.2){let m=de/2,b=N*(1-A.agizo*.1),Z=s?8.5:6,V=s?11:8,Q=T-ie*.45,_=T+ie*.15-ne*.32,K=T+ie*.3+ne*.78,re=new Path2D(`M${m-b*.9} ${Q}C${m-b*.5} ${_-1} ${m-b*.2} ${_-1} ${m} ${_}C${m+b*.2} ${_-1} ${m+b*.5} ${_-1} ${m+b*.9} ${Q}C${m+b*.55} ${K+1} ${m+b*.25} ${K+2} ${m} ${K+2}C${m-b*.25} ${K+2} ${m-b*.55} ${K+1} ${m-b*.9} ${Q}Z`),ge=new Path2D(`M${m-b} ${Q}C${m-b*.6} ${_-Z} ${m-16} ${_-Z*1.25} ${m-7} ${_-Z*1.15}Q${m} ${_-Z*.7} ${m+7} ${_-Z*1.15}C${m+16} ${_-Z*1.25} ${m+b*.6} ${_-Z} ${m+b} ${Q}C${m+b*.62} ${K+V} ${m+b*.3} ${K+V*1.2} ${m} ${K+V*1.2}C${m-b*.3} ${K+V*1.2} ${m-b*.62} ${K+V} ${m-b} ${Q}Z`);p.fillStyle=In,p.fill(ge),p.globalAlpha=.26,p.fillStyle="#fff",p.beginPath(),p.ellipse(m,K+V*.62,b*.36,2.6,0,0,7),p.fill(),p.globalAlpha=1,p.save(),p.clip(re);let He=Math.min(8,ne*.34);p.fillStyle="#f6f2ea",p.fillRect(m-N,_-40,N*2,K-_+90),p.save(),p.translate(0,He),p.fillStyle="#3f1114",p.fill(re),p.clip(re),p.fillStyle="#b9565a",p.beginPath(),p.ellipse(m,K+2,b*.5,Math.max(4,(K-_)*.4),0,0,7),p.fill(),p.restore(),p.restore(),p.strokeStyle=zi(5905436,.6),p.lineWidth=1.8,p.stroke(re)}else{let m=s?11:8,b=de/2,Z=T-ie*.6,V=T+ie*.35;p.fillStyle=In,p.beginPath(),p.moveTo(b-N,Z),p.quadraticCurveTo(b-N*.5,V-m*.9,b-7,V-m),p.quadraticCurveTo(b,V-m*.7,b+7,V-m),p.quadraticCurveTo(b+N*.5,V-m*.9,b+N,Z),p.quadraticCurveTo(b,V+m*2.3+Math.max(0,ie)*.55,b-N,Z),p.fill(),p.globalAlpha=.28,p.fillStyle="#fff",p.beginPath(),p.ellipse(b,V+m*.75,N*.42,2.6,0,0,7),p.fill(),p.globalAlpha=1,p.strokeStyle=zi(5905436,.72),p.lineWidth=3.4,p.beginPath(),p.moveTo(b-N*1.04,Z),p.quadraticCurveTo(b,V+ie*.7,b+N*1.04,Z),p.stroke()}if(n.kuru){G(0,-.0605,42,13,"#e8cdbb",.34*n.kuru),p.strokeStyle=zi(7221032,.75),p.lineWidth=2.2;for(let m of[-25,-17,-9,-2,6,13,21])p.beginPath(),p.moveTo(de/2+m,T-4),p.lineTo(de/2+m+2,T+6),p.stroke()}if(n.terli){let m=fn(h.tohum+31),b=[[-.06,.052,.06,.028],[-.02,-.046,.02,.006],[.06,.03,.012,.03],[-.06,.03,-.012,.03]],Z=Math.round(16+n.terli*34);for(let V=0;V<Z;V++){let[Q,_,K,re]=b[V%3==2?1:V%2?0:2+(V>>1&1)],ge=V%3==2?Q+m()*.04:V%2?-.058+m()*.116:Q+m()*K,He=V%3==2?_+m()*re:V%2?.048+m()*.034:_-m()*re*1.3,Ue=1.6+m()*2.2;p.globalAlpha=.34,p.fillStyle=Ke,p.beginPath(),p.arc(v(ge)+.6,y(He)+1.2,Ue,0,7),p.fill(),p.globalAlpha=.85,p.fillStyle="#e9f6fb",p.beginPath(),p.arc(v(ge),y(He),Ue*.82,0,7),p.fill()}p.globalAlpha=1,G(0,.06,74,22,"#ffffff",.2);for(let V of[-1,1])G(V*.05,-.008,24,12,"#ffffff",.22)}if(n.terli)for(let[m,b]of[[-.05,.058],[.044,.064],[-.066,.02],[.068,.014],[.008,.07]].slice(0,2+n.terli*3)){let Z=v(m),V=y(b);p.fillStyle="#cfeaf6",p.globalAlpha=.9,p.beginPath(),p.moveTo(Z,V-12),p.quadraticCurveTo(Z+9,V+3,Z,V+7),p.quadraticCurveTo(Z-9,V+3,Z,V-12),p.fill(),p.globalAlpha=1}Ut?.sonra?.(p,{X:v,Y:y,leke:G,koyu:Ke,tH:Kr,W:de,H:lt}),Ui.needsUpdate=!0}let Et=(A,x,H)=>{H=$e(H);let v=.3;for(let y=0;y<60;y++){let G=A(x[0]+H[0]*v,x[1]+H[1]*v,x[2]+H[2]*v);if(G<.001)break;v-=G*.8}return{p:new pe(...q(x,ce(H,v+.004))),n:new pe(...H)}},ta=Ee(.03,Me,Te(-.002)),Ni=o=="forma"?Qi(Qt,xt):ta,Ji=oe,ia=new pe(0,0,1).applyQuaternion(fi).toArray(),Rs=(A,x)=>({p:new pe(A,x+di[1],di[2]+.1).applyQuaternion(fi).add(pt.position),n:new pe(...ia)}),qr=A=>({p:Yr[A].localToWorld(new pe(0,.06,-.02)),n:new pe(0,1,0)}),na=Be(i.z,i.y,.45),$r=l?[0,1,0]:[0,.2,1];a.updateMatrixWorld(!0);let sa={goz:Rs(.036,.01),agiz:Rs(0,-.06),alin:Rs(0,.07),boyun:Et(Me,Be(i.n,i.h,.3),q(k,[-.8,0,0])),kalp:Et(Ni,Ji(z,.05,0,-.04),k),akcOn:Et(Ni,Ji(z,-.075,0,.02),k),akcTaban:Et(Ni,Ji(U,-.09,0,.1),q(k,[-.5,0,0])),karin:Et(Ni,Ji(U,0,0,-.05),k),kva:Et(Ni,Ji(U,.06,0,0),[1,0,0]),bacak:Et(ws,na,$r),ayak:Et(ws,i.y,q($r,[0,.3,0])),elL:qr("L"),elR:qr("R"),ta:(A=>{let x=O(ae,A),H=O(i.d,A),v=O(i.b,A),y=$e(q(ce($e(q(v,ce(H,-1))),.55),l?[0,1,.1]:[0,.45,1]));return Et(Ee(.012,$(x,H,.046*r,.04*r),$(H,v,.041*r,.0275*r)),Be(x,H,.95),y)})(1),taR:(A=>{let x=O(ae,A),H=O(i.d,A),v=O(i.b,A),y=$e(q(ce($e(q(v,ce(H,-1))),.55),l?[0,1,.1]:[0,.45,1]));return Et(Ee(.012,$(x,H,.046*r,.04*r),$(H,v,.041*r,.0275*r)),Be(x,H,.95),y)})(-1),kolL:{p:new pe(...Be(i.d,i.b,.5)).add(new pe(0,.04,0)),n:new pe(0,1,0)}},Lt=[];for(let A of a.children)if(A.isMesh&&!A.userData.kol){let x=A.geometry.attributes.position.array;for(let H=0;H<x.length;H+=3)Lt.push(x[H]*10,x[H+1]*10,x[H+2]*10)}{let A=new pe;for(let x=0;x<qt.count;x+=2)A.fromBufferAttribute(qt,x).add(Bn.position).applyQuaternion(fi).add(pt.position),Lt.push(A.x*10,A.y*10,A.z*10)}let eo=new mt;for(let A=0;A<Lt.length;A+=3)eo.expandByPoint(new pe(Lt[A],Lt[A+1],Lt[A+2]).multiplyScalar(.1));let Gs=[],Fs=(A,x,H)=>{let v=[A-S[0],x-S[1],H-S[2]],y=v[0]*L[0]+v[1]*L[1]+v[2]*L[2],G=v[0]*k[0]+v[1]*k[1]+v[2]*k[2];return(Math.exp(-(((y-.33)/.13)**2))*.011+Math.exp(-(((y-.13)/.08)**2))*.009)*ve(-.02,.07,G)*(1-ve(.13,.18,Math.abs(v[0])))},xn=A=>{if(!A.isMesh||A.userData.nef)return A;if(A.userData.nef=1,A.position.lengthSq()>1e-6){let y=Fs(A.position.x,A.position.y,A.position.z);return y>1e-4&&Gs.push([A,A.position.clone(),y]),A}let x=A.geometry.attributes.position,H=new Float32Array(x.count*3),v=0;for(let y=0;y<x.count;y++){let G=Fs(x.getX(y),x.getY(y),x.getZ(y));v=Math.max(v,G);for(let j=0;j<3;j++)H[3*y+j]=k[j]*G}return v<1e-4||(A.geometry.morphAttributes.position=[new Re(H,3)],A.geometry.morphTargetsRelative=!0,A.updateMorphTargets(),Gs.push([A])),A};Bs.forEach(xn),xn(pn);let Oi={},bs=(A,x)=>Oi[A]||=x().map(H=>(A!="bacak"&&xn(H),H.visible=!1,H.userData.kol=1,Ye(H))),Ei="";function ra(A=""){if(o=="forma"||A==Ei)return;Ei=A;let x=ye([ae,O(ae,-1),...i.g],.15+(r-1)*.1+xe*.05),H=(J,X)=>Je(P(i.n,J,0),ce(L,X)),v={},y=(J,X)=>{let Y=O(ae,J),T=O(i.d,J),N=q(T,ce(Y,-1)),ie=N[0]**2+N[1]**2+N[2]**2,ne=En[J>0?"L":"R"],m=ne.geometry.attributes.position,b=[],Z=[0,0,0];for(let Q=0;Q<m.count;Q++){let _=m.getX(Q)+ne.position.x,K=m.getY(Q)+ne.position.y,re=m.getZ(Q)+ne.position.z,ge=((_-Y[0])*N[0]+(K-Y[1])*N[1]+(re-Y[2])*N[2])/ie;Math.abs(ge-X)<.035&&Math.hypot(_-Y[0]-N[0]*ge,K-Y[1]-N[1]*ge,re-Y[2]-N[2]*ge)<.08&&b.push([_-N[0]*(ge-X),K-N[1]*(ge-X),re-N[2]*(ge-X)])}if(b.length<8)return null;let V=[0,1,2].map(Q=>{let _=b.map(K=>K[Q]);return(Math.min(..._)+Math.max(..._))/2});return{c:V,r:b.reduce((Q,_)=>Q+Math.hypot(_[0]-V[0],_[1]-V[1],_[2]-V[2]),0)/b.length,n:b.length}},G=J=>{if(v[J])return v[J];let X=y(J,.68),Y=y(J,.9),T=O(ae,J);return v[J]=X&&Y?Ee(.006,$(T,X.c,.0475*r,X.r+.0012),$(X.c,Y.c,X.r+.0012,Y.r-.005)):$(T,Be(T,O(i.d,J),.76),.0475*r,.0335*r)},j=()=>{let J=Ee(.045,...[-1,1].map(X=>{let Y=O(i.k,X),T=O(i.z,X);return Qe($(Y,T,.1*r,.078*r),Je(Be(Y,T,.4),q(T,ce(Y,-1))))}),$(oe(S,-.05),oe(S,.05),.1*r,.1*r),Qe(Te(.008),Je(q(S,ce(L,.004)),L),.004),...e.poz=="dik"?[-.055,0,.055].map(X=>$([X,i.k[1]+.004,i.k[2]],[X,i.k[1]+.012,i.k[2]-.085],.1*r+.004,.098*r+.004)):l?[Qe($(P(S,0,.016).map((X,Y)=>Y?X:-.05),P(S,0,.016).map((X,Y)=>Y?X:.05),.102*r,.102*r),Je(P(S,.034,0),L),.006)]:[]);return Ce(Ge(J,...ye([S,P(S,.02,.12+xe*.08),i.k,O(i.k,-1),Be(i.k,i.z,.5),O(Be(i.k,i.z,.5),-1)],.13*r),.0098),bt(c?M:F))};(A=="ust"||A=="karin")&&bs(A,()=>{let J=A=="karin"?.262:c?.6:.43,X=Te(5e-4),Y=Ee(.024,X,G(-1),G(1)),T=(()=>{let m=.32;for(let b=0;b<40;b++){let Z=Y(...P(U,-.03,m));if(Z<8e-4)break;m-=Z*.8}return m})(),N=Qi(Y,qe(P(U,-.03,T),[.0065,.01,.017]),.008),ie=ye([ae,O(ae,-1),Be(ae,i.d,.7),Be(O(ae,-1),O(i.d,-1),.7),...i.g],.13+(r-1)*.1+xe*.06),ne=[Ce(Ge(N,...ie,.0088),E)];if(c&&ne.push(j()),A=="karin")return ne.push(Ce(Ge(Qi(Es(e.poz=="koltuk"&&o=="sivil"?.86:0,.25),xt),...ye([ae,O(ae,-1),i.d,O(i.d,-1),...o=="sivil"?[i.b,O(i.b,-1)]:[],i.n,U,z],.135+(r-1)*.1),.0098),ms)),ne;{let m=(b,Z,V)=>{let Q=X(b,Z,V);if(Math.abs(Q)>.03)return Math.abs(Q)-.008;let _=(Z-i.n[1])*L[1]+(V-i.n[2])*L[2],K=Math.abs(b),re=Math.max(_+.128-.03*ve(.035,.068,K)+.1*ve(.082,.165,K),-J-_),ge=Math.max(Math.abs(K-.07)-.0115,-.15-_),He=Math.max(.02-Math.abs(re-ge),0)/.02,Ue=Math.min(re,ge)-He*He*.005,et=Math.abs(Q-.0012)-.0052,ti=Math.max(.005-Math.abs(Ue-et),0)/.005;return Math.max(Ue,et)+ti*ti*.00125};ne.push(Ce(Ge(m,...x,.0054),bt(c?M:new le(M).lerp(new le(16777215),.32).getHex())))}return ne}),A=="kol"&&bs("kol",()=>{let J=Qi(Es(.34),xt);return[Ce(Ge(J,...ye([ae,O(ae,-1),...i.g,...c?[i.z,O(i.z,-1)]:[],P(U,0,.1+xe*.1)],.135+(r-1)*.1),.0105),ms),...[-1,1].map(X=>Ce(Ge(G(X),...ye([O(ae,X),O(i.d,X)],.06),.0088),E))]}),A=="bacak"&&!c&&bs("bacak",()=>{let J=[-1,1].map(X=>Ce(Lr(s?"K":"E",X,r,Tt,{k:O(i.k,X),z:O(i.z,X),y:O(i.y,X),t:O(i.t,X)},{k:O(wt.yatak.k,X),z:O(wt.yatak.z,X),y:O(wt.yatak.y,X),t:O(wt.yatak.t,X)}),g));return J.forEach((X,Y)=>X.userData.bac=Y?1:-1),J.push(j()),J});for(let J in Oi)for(let X of Oi[J])X.visible=J==A;for(let J of Bs)J.visible=A!="ust"&&!(A=="kol"&&J==pn)&&A!="karin";for(let J of Jr)J.visible=A!="bacak"}let Qs=["gozkapa","gozkis","agizac","gulum","uzgun","kascat","kasic","agizo","aci","agizg"],R={mim:Object.fromEntries(Qs.map(A=>[A,0])),hedef:o=="forma"?{gulum:.62}:{},konus:0,kirp:2,sol:0,solHiz:h.ss||16,solGen:1,uyku:0,titre:0,yaw:0,pit:0},Mt=new pe,ei=new Pr,Ts=new Bt,Pt=null,oa={L:new pe(...O(ae,1)),R:new pe(...O(ae,-1))},_s=0,to=null,io=1,no=0,so=0,aa=(A,x,H)=>{R.sol+=A*R.solHiz/60;let v=R.sol%1,y=v<.4?ve(0,.4,v):1-ve(.4,.95,v);R.nefes=y;{let Q=y*R.solGen*(Ve?.1:1);for(let[_,K,re]of Gs)K?_.position.set(K.x+k[0]*re*Q,K.y+k[1]*re*Q,K.z+k[2]*re*Q):_.morphTargetInfluences[0]=Q}R.kirp-=A;let G=0,j=0,J=0;if(R.nobet){R.nbT=(R.nbT||0)+A;let Q=R.nbT%46;if(Q<1.8)j=ve(0,.5,Q)*.35,J=Math.sin(x*52);else if(Q<24){let _=4.2-(Q-1.8)*.1;R.nbF=(R.nbF||0)+A*_;let K=R.nbF%1;j=(1-ve(21,24,Q))*.95,J=K<.22?Math.sin(K/.22*Math.PI/2):Math.exp(-(K-.22)*5.5)}}else R.nbT=0;R.nbG=j,R.sars=j*J;let X=.16*(1+Math.min(.6,R.uyku)*3.2),Y=Math.max(0,Math.min(1,(R.solGen-1)/.9));if(Y&&!R.tup){if(!Pt){Pt=new At;for(let _ of[-1,1]){let K=[_*.062,i.h[1],i.h[2]],re=q(q(i.h,ce(L,-.028)),[_*.058,0,0]),ge=q(P(i.n,-.052,.052),[_*.016,0,0]),He=q(Be(re,ge,.5),q(ce(k,.014),[_*.004,0,0])),Ue=Ce(new jt(new It([re,He,ge].map(et=>new pe(...et))),18,.0085,8),E);Pt.add(Ue)}a.add(Pt)}Pt.visible=!0;let Q=Y*Math.max(0,1-Math.abs(v-.2)/.24);Pt.position.set(k[0]*(-.012+Q*.013),k[1]*(-.012+Q*.013),k[2]*(-.012+Q*.013))}else Pt&&(Pt.visible=!1);if(R.kirp<X&&(G=Math.sin(Math.max(0,Math.min(1,(X-R.kirp)/X))*Math.PI),R.kirp<0&&(R.kirp=1.6+Math.random()*3.6)),e.poz=="otur"&&(a.rotation.z=Math.sin(x*.33+h.tohum%7)*.0035),e.poz=="ayakta"){to??=[a.rotation.y,a.position.x],R.vurgu=(R.vurgu||0)+((R.konus>.12?1:0)-(R.vurgu||0))*Math.min(1,A*3);let Q=h.tohum%7;a.rotation.z=Math.sin(x*.42+Q)*.007,a.rotation.x=Math.sin(x*.31+Q*2)*.004+R.vurgu*.012*Math.sin(x*1.7),a.rotation.y=to[0]+Math.sin(x*.27+Q)*.022+R.vurgu*.03*Math.sin(x*1.1)+R.yaw*.1}(io-=A)<0&&(io=.7+Math.random()*2.2,no=(Math.random()-.5)*.34,so=(Math.random()-.5)*.2);let T={kascat:R.konus>.1?.16+.16*Math.sin(x*2.3):0,gozkapa:Math.max(G,R.uyku>.6?1:R.uyku*.8),agizac:Math.max(R.vis?R.vis[0]*Math.min(1,R.konus*2.2):R.konus*.75,R.tup?.2:0,Y*(.1+y*.26)),agizo:R.vis?R.vis[1]*Math.min(1,R.konus*3):R.konus*.5*(.5+.3*Math.sin(x*11)+.2*Math.sin(x*7.3+1)),agizg:R.vis?R.vis[2]*Math.min(1,R.konus*3):0};if(R.vis&&R.konus>.05&&!R.vis[0]&&(R.mim.agizac*=Math.max(0,1-A*26)),j&&Object.assign(T,{gozkapa:.4,agizac:.12,kasic:.55,gozkis:.25,aci:.2}),R.agri&&R.uyku<.6){R.agT=(R.agT??2.5)-A,R.agT<-1&&(R.agT=3.5+Math.random()*4.5);let Q=R.agT<0?Math.sin(-R.agT*Math.PI)*R.agri:0;T.aci=Q*.85,T.gozkis=Q*.7,T.kasic=Q*.6}for(let Q of Qs){let _=Math.max(T[Q]||0,R.hedef[Q]||0);R.mim[Q]+=(_-R.mim[Q])*Math.min(1,A*(Q=="gozkapa"?40:Q.startsWith("ag")?24:4))}let N=Math.sin(x*.23+h.tohum)*.06,ie=Math.sin(x*.31)*.025,ne=0,m=0;if(H&&R.uyku<.6){pt.getWorldPosition(Mt),Mt.sub(H.position).negate(),a.getWorldQuaternion(ei).invert(),Mt.applyQuaternion(ei).applyQuaternion(ei.copy(fi).invert()),ne=Math.max(-1.1,Math.min(1.1,Math.atan2(Mt.x,Mt.z))),m=Math.max(-.7,Math.min(.6,Math.atan2(-Mt.y,Math.hypot(Mt.x,Mt.z))));{let Q=Math.max(0,1-R.uyku*1.55);ne*=Q,m*=Q}N+=ne*.55,ie+=m*.4}R.uyku>.6&&(N=.35,ie=.1),j&&(N=.5,ie=-.16),R.sabit&&(N=.04,ie=-.02),R.cevir&&(N=R.cevir,ie=-.1),ie-=Y*y*.03,R.yaw+=(N-R.yaw)*Math.min(1,A*1.6),R.pit+=(ie-R.pit)*Math.min(1,A*1.6),Ts.set(R.pit+R.konus*.03*Math.sin(x*5)+R.sars*.085-Y*y*.05,R.yaw+R.sars*.11,Math.sin(x*.4)*.02,"YXZ"),pt.quaternion.copy(fi).multiply(ei.setFromEuler(Ts));let b=j?.9:R.uyku>.6?0:Math.max(-1,Math.min(1,(ne-R.yaw)*1.4+no)),Z=j?-.9:R.uyku>.6?0:Math.max(-1,Math.min(1,-(m-R.pit)*1.6+so));_s-=A;let V=Qs.map(Q=>Math.round(R.mim[Q]*14)).join()+Math.round(b*7)+"/"+Math.round(Z*6);V!=wn&&_s<=0&&(wn=V,_s=R.konus>.05?.03:.055,vs(R.mim,b,Z));for(let Q of"LR"){let _=En[Q],K=Q=="L"?1:-1,re=oa[Q];(R.sars||_.userData.oyn)&&(_.userData.oyn=R.sars?1:0,ei.setFromEuler(Ts.set(-R.sars*.13,0,K*R.sars*.07)),_.quaternion.copy(ei),_.position.copy(re).sub(Mt.copy(re).applyQuaternion(ei))),(R.sars||R.gvO)&&(R.gvO=R.sars?1:0,a.position.y=(R.gvY??=a.position.y)+Math.abs(R.sars)*.009,a.rotation.y=R.sars*.012);let ge=_.morphTargetInfluences;ge[0]=Math.sin(x*38+(Q=="L"?1:0))*.09*R.titre,ge[1]=Math.sin(x*31)*.06*R.titre}};o=="forma"&&(R.mim.gulum=.62),vs(R.mim,0,0),pt.quaternion.copy(fi);for(let A of I)A.userData.t=[A.color.clone(),A.roughness];return{renk:{ten:"#"+u.clone().lerp(new le("#ffd9b8"),.16).getHexString(),sac:"#"+new le(Ms).getHexString()},grup:a,ust:pn,nokta:sa,kutu:eo,durum:R,ton(A,x,H){let v={soluk:[1.02,1.1,1.17],mor:[.84,.92,1.1],kizar:[1.13,.88,.84]}[A]||[1,1,1],y=Math.min(1,x/2.4);for(let G of I){let[j,J]=G.userData.t;G.color.setRGB(j.r*(1+(v[0]-1)*y),j.g*(1+(v[1]-1)*y),j.b*(1+(v[2]-1)*y)),G.roughness=H?J+(.36-J)*y:J}},guncelle:aa,siyanoz:n.siyanoz||0,cins:h.c,tohum:h.tohum,yogur:(A,x,H,v,y,G)=>Ce(Ge(Ee(y,Mh(Ee(.03,Me,Te(-.002)),G),...A),x,H,v),E.clone()),koni:$,nefesli:xn,boyunM:Or,iskelet:{h:i.h,n:i.n,on:k,yuk:L,kalca:S,b:i.b,e:i.e,a:i.a,z:i.z,y:i.y,t:i.t},kolM:En,gozluk:ki,elGeo:A=>{let x=wt.koltuk;return{g:Ur("koltuk",s?"K":"E",A,1,O(x.b,A)),b:x.b,e:x.e,a:x.a}},yuzEk:(A,x)=>{Ut=A,ea(x||1),vs(R.mim,0,0),wn=""},bacaklar:()=>a.children.filter(A=>A.userData.bac&&(c||A.visible)),nef:A=>{let x=Fs(A.x,A.y,A.z);return new pe(k[0]*x,k[1]*x,k[2]*x)},soy:ra,yuzX:mn[0],yuzZ:(A,x)=>{let H=.2;for(let v=0;v<60;v++){let y=Wr(A,x,H);if(y<4e-4||(H-=y*.8,H<-.05))break}return new pe(A,x+di[1],H+di[2])},deri:()=>Ei&&Oi[Ei]?.[0].isMesh&&Ei!="bacak"?Oi[Ei][0]:pn,kalin:r,kolE:A=>[O(ae,A),O(i.d,A),O(i.b,A)],kemik:{kafa:pt},O:new Float32Array(Lt),n:Lt.length/3,kolMu:()=>!1,yokEt(){a.traverse(A=>{A.isMesh&&(A.geometry.dispose(),A.material.map?.dispose(),A.material.dispose())})}}}self.document={createElement:()=>new OffscreenCanvas(4,4),createElementNS:()=>new OffscreenCanvas(4,4)};onmessage=h=>{let{n:e,k:t,sec:i}=h.data;try{let n=ko(t,i);postMessage({n:e,v:n},n.flatMap(s=>s.map(r=>r.buffer)))}catch(n){postMessage({n:e,hata:String(n)})}};
